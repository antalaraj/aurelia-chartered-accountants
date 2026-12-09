from app.schemas.taxation import TaxEstimateRequest
from app.services.tax_service import estimate_tax


def test_new_regime_salaried_zero_tax_up_to_1275000():
    req = TaxEstimateRequest(
        gross_income=1_275_000,
        old_regime_deductions=150_000,
        is_salaried=True,
        residential_status="resident",
        age_category="below_60",
    )
    res = estimate_tax(req)
    assert res.new_regime.taxable_income == 1_200_000
    assert res.new_regime.rebate_87a == 60_000
    assert res.new_regime.total_annual_tax == 0


def test_new_regime_marginal_relief_above_12_lakh_taxable():
    req = TaxEstimateRequest(
        gross_income=1_285_000,
        old_regime_deductions=0,
        is_salaried=True,
        residential_status="resident",
        age_category="below_60",
    )
    res = estimate_tax(req)
    # Taxable = 12,10,000 -> excess over 12L = 10,000 -> marginal relief caps tax_after_rebate at 10,000
    assert res.new_regime.taxable_income == 1_210_000
    assert res.new_regime.tax_after_rebate == 10_000
    assert res.new_regime.marginal_relief > 0


def test_non_resident_no_87a_rebate():
    req = TaxEstimateRequest(
        gross_income=1_000_000,
        old_regime_deductions=0,
        is_salaried=True,
        residential_status="non_resident",
        age_category="below_60",
    )
    res = estimate_tax(req)
    assert res.new_regime.rebate_87a == 0
    assert res.new_regime.total_annual_tax > 0


def test_old_regime_senior_citizen_exemption():
    req = TaxEstimateRequest(
        gross_income=500_000,
        old_regime_deductions=0,
        is_salaried=False,
        residential_status="resident",
        age_category="super_senior_80_plus",
    )
    res = estimate_tax(req)
    assert res.old_regime.slab_tax == 0
    assert res.old_regime.total_annual_tax == 0


def test_new_regime_surcharge_capped_at_25_percent():
    req = TaxEstimateRequest(
        gross_income=60_000_000,
        old_regime_deductions=0,
        is_salaried=False,
        residential_status="resident",
        age_category="below_60",
    )
    res = estimate_tax(req)
    assert res.new_regime.surcharge == round(res.new_regime.tax_after_rebate * 0.25, 2)
    assert res.old_regime.surcharge > res.new_regime.surcharge
