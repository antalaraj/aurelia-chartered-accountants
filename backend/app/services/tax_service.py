from typing import List, Tuple
from app.schemas.taxation import (
    RegimeResult,
    SlabBreakdownItem,
    TaxEstimateRequest,
    TaxEstimateResponse,
)

NEW_REGIME_SLABS: List[Tuple[float, float, str]] = [
    (400_000, 0.00, "Up to ₹4,00,000"),
    (800_000, 0.05, "₹4,00,001 – ₹8,00,000"),
    (1_200_000, 0.10, "₹8,00,001 – ₹12,00,000"),
    (1_600_000, 0.15, "₹12,00,001 – ₹16,00,000"),
    (2_000_000, 0.20, "₹16,00,001 – ₹20,00,000"),
    (2_400_000, 0.25, "₹20,00,001 – ₹24,00,000"),
    (float("inf"), 0.30, "Above ₹24,00,000"),
]


def _old_regime_slabs(age_category: str, residential_status: str) -> List[Tuple[float, float, str]]:
    if residential_status == "resident" and age_category == "super_senior_80_plus":
        return [
            (500_000, 0.00, "Up to ₹5,00,000"),
            (1_000_000, 0.20, "₹5,00,001 – ₹10,00,000"),
            (float("inf"), 0.30, "Above ₹10,00,000"),
        ]
    if residential_status == "resident" and age_category == "senior_60_80":
        return [
            (300_000, 0.00, "Up to ₹3,00,000"),
            (500_000, 0.05, "₹3,00,001 – ₹5,00,000"),
            (1_000_000, 0.20, "₹5,00,001 – ₹10,00,000"),
            (float("inf"), 0.30, "Above ₹10,00,000"),
        ]
    return [
        (250_000, 0.00, "Up to ₹2,50,000"),
        (500_000, 0.05, "₹2,50,001 – ₹5,00,000"),
        (1_000_000, 0.20, "₹5,00,001 – ₹10,00,000"),
        (float("inf"), 0.30, "Above ₹10,00,000"),
    ]


def _compute_slabs(
    taxable_income: float,
    slabs: List[Tuple[float, float, str]],
) -> Tuple[float, List[SlabBreakdownItem]]:
    total_tax = 0.0
    previous_limit = 0.0
    breakdown: List[SlabBreakdownItem] = []

    for upper_limit, rate, label in slabs:
        if taxable_income <= previous_limit:
            slice_amount = 0.0
        elif upper_limit == float("inf"):
            slice_amount = taxable_income - previous_limit
        else:
            slice_amount = min(taxable_income, upper_limit) - previous_limit

        slice_tax = slice_amount * rate
        total_tax += slice_tax
        breakdown.append(
            SlabBreakdownItem(
                label=label,
                rate_percent=round(rate * 100, 2),
                taxable_amount=round(slice_amount, 2),
                tax_amount=round(slice_tax, 2),
            )
        )
        previous_limit = upper_limit

    return total_tax, breakdown


def _compute_surcharge_with_marginal_relief(
    taxable_income: float,
    base_tax: float,
    slabs: List[Tuple[float, float, str]],
    max_surcharge_rate: float,
) -> float:
    if taxable_income <= 5_000_000 or base_tax <= 0:
        return 0.0

    if taxable_income <= 10_000_000:
        rate, threshold, prev_rate = 0.10, 5_000_000.0, 0.00
    elif taxable_income <= 20_000_000:
        rate, threshold, prev_rate = 0.15, 10_000_000.0, 0.10
    elif taxable_income <= 50_000_000 or max_surcharge_rate <= 0.25:
        rate, threshold, prev_rate = 0.25, 20_000_000.0, 0.15
    else:
        rate, threshold, prev_rate = 0.37, 50_000_000.0, 0.25

    raw_surcharge = base_tax * rate
    tax_at_threshold, _ = _compute_slabs(threshold, slabs)
    total_at_threshold = tax_at_threshold * (1.0 + prev_rate)
    max_allowed_total = total_at_threshold + (taxable_income - threshold)

    if base_tax + raw_surcharge > max_allowed_total:
        return max(0.0, max_allowed_total - base_tax)
    return raw_surcharge


def _calculate_new_regime(req: TaxEstimateRequest) -> RegimeResult:
    adjusted_income = max(0.0, req.gross_income + req.other_taxable_adjustments)
    standard_deduction = min(75_000.0, adjusted_income) if req.is_salaried else 0.0
    taxable_income = max(0.0, adjusted_income - standard_deduction)

    slab_tax, slabs = _compute_slabs(taxable_income, NEW_REGIME_SLABS)

    rebate_87a = 0.0
    marginal_relief = 0.0

    if req.residential_status == "resident":
        if taxable_income <= 1_200_000:
            rebate_87a = min(slab_tax, 60_000.0)
        else:
            excess_income = taxable_income - 1_200_000.0
            if slab_tax > excess_income:
                marginal_relief = slab_tax - excess_income

    tax_after_rebate = max(0.0, slab_tax - rebate_87a - marginal_relief)
    surcharge = _compute_surcharge_with_marginal_relief(
        taxable_income=taxable_income,
        base_tax=tax_after_rebate,
        slabs=NEW_REGIME_SLABS,
        max_surcharge_rate=0.25,
    )
    cess = (tax_after_rebate + surcharge) * 0.04
    total_tax = round(tax_after_rebate + surcharge + cess, 0)
    effective_rate = (total_tax / adjusted_income * 100.0) if adjusted_income > 0 else 0.0

    return RegimeResult(
        regime="new",
        regime_label="New Tax Regime (Default — FY 2026–27)",
        gross_adjusted_income=round(adjusted_income, 2),
        standard_deduction=round(standard_deduction, 2),
        other_deductions=0.0,
        taxable_income=round(taxable_income, 2),
        slab_tax=round(slab_tax, 2),
        rebate_87a=round(rebate_87a, 2),
        marginal_relief=round(marginal_relief, 2),
        tax_after_rebate=round(tax_after_rebate, 2),
        surcharge=round(surcharge, 2),
        health_education_cess=round(cess, 2),
        total_annual_tax=total_tax,
        monthly_equivalent=round(total_tax / 12.0, 2),
        effective_tax_rate_percent=round(effective_rate, 2),
        slabs=slabs,
    )


def _calculate_old_regime(req: TaxEstimateRequest) -> RegimeResult:
    adjusted_income = max(0.0, req.gross_income + req.other_taxable_adjustments)
    standard_deduction = min(50_000.0, adjusted_income) if req.is_salaried else 0.0
    other_deductions = min(req.old_regime_deductions, max(0.0, adjusted_income - standard_deduction))
    taxable_income = max(0.0, adjusted_income - standard_deduction - other_deductions)

    slabs_def = _old_regime_slabs(req.age_category, req.residential_status)
    slab_tax, slabs = _compute_slabs(taxable_income, slabs_def)

    rebate_87a = 0.0
    if req.residential_status == "resident" and taxable_income <= 500_000:
        rebate_87a = min(slab_tax, 12_500.0)

    tax_after_rebate = max(0.0, slab_tax - rebate_87a)
    surcharge = _compute_surcharge_with_marginal_relief(
        taxable_income=taxable_income,
        base_tax=tax_after_rebate,
        slabs=slabs_def,
        max_surcharge_rate=0.37,
    )
    cess = (tax_after_rebate + surcharge) * 0.04
    total_tax = round(tax_after_rebate + surcharge + cess, 0)
    effective_rate = (total_tax / adjusted_income * 100.0) if adjusted_income > 0 else 0.0

    return RegimeResult(
        regime="old",
        regime_label="Old Tax Regime (With Deductions)",
        gross_adjusted_income=round(adjusted_income, 2),
        standard_deduction=round(standard_deduction, 2),
        other_deductions=round(other_deductions, 2),
        taxable_income=round(taxable_income, 2),
        slab_tax=round(slab_tax, 2),
        rebate_87a=round(rebate_87a, 2),
        marginal_relief=0.0,
        tax_after_rebate=round(tax_after_rebate, 2),
        surcharge=round(surcharge, 2),
        health_education_cess=round(cess, 2),
        total_annual_tax=total_tax,
        monthly_equivalent=round(total_tax / 12.0, 2),
        effective_tax_rate_percent=round(effective_rate, 2),
        slabs=slabs,
    )


def estimate_tax(req: TaxEstimateRequest) -> TaxEstimateResponse:
    new_res = _calculate_new_regime(req)
    old_res = _calculate_old_regime(req)

    diff = abs(new_res.total_annual_tax - old_res.total_annual_tax)
    if new_res.total_annual_tax < old_res.total_annual_tax:
        recommended = "new"
        lower_label = "Based on the information entered, the estimated liability is lower under the new regime."
    elif old_res.total_annual_tax < new_res.total_annual_tax:
        recommended = "old"
        lower_label = "Based on the information entered, the estimated liability is lower under the old regime."
    else:
        recommended = "equal"
        lower_label = "Based on the information entered, both regimes produce the same estimated liability."

    return TaxEstimateResponse(
        financial_year="FY 2026–27",
        assessment_year="AY 2027–28",
        legal_reference="Indicative comparison using Income-tax Act, 2025 & Finance Act, 2026 slab rules (pending CA review)",
        new_regime=new_res,
        old_regime=old_res,
        recommended_regime=recommended,
        lower_liability_label=lower_label,
        tax_difference=round(diff, 2),
        disclaimer=(
            "Indicative calculation based only on the figures entered. Special-rate incomes "
            "(capital gains, VDA, winnings), presumptive tax regimes (44AD/44ADA), employer NPS "
            "contributions, and individual factual exemptions are excluded. Confirm actual tax "
            "computation with a Chartered Accountant before filing."
        ),
    )
