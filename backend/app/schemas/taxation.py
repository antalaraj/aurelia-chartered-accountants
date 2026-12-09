from typing import List, Literal
from pydantic import BaseModel, Field


class TaxEstimateRequest(BaseModel):
    gross_income: float = Field(..., ge=0, le=1_000_000_000, description="Gross annual income in INR")
    old_regime_deductions: float = Field(
        default=150_000,
        ge=0,
        le=50_000_000,
        description="Eligible Chapter VI-A / HRA / home-loan deductions for Old Regime",
    )
    is_salaried: bool = Field(
        default=True,
        description="Whether eligible for salaried standard deduction",
    )
    residential_status: Literal["resident", "non_resident"] = Field(
        default="resident",
        description="Residential status under Income-tax Act, 2025",
    )
    age_category: Literal["below_60", "senior_60_80", "super_senior_80_plus"] = Field(
        default="below_60",
        description="Age bracket for Old Regime basic exemption determination",
    )
    other_taxable_adjustments: float = Field(
        default=0,
        ge=-50_000_000,
        le=500_000_000,
        description="Additional net taxable income or allowable business/loss adjustment in INR",
    )


class SlabBreakdownItem(BaseModel):
    label: str
    rate_percent: float
    taxable_amount: float
    tax_amount: float


class RegimeResult(BaseModel):
    regime: Literal["new", "old"]
    regime_label: str
    gross_adjusted_income: float
    standard_deduction: float
    other_deductions: float
    taxable_income: float
    slab_tax: float
    rebate_87a: float
    marginal_relief: float
    tax_after_rebate: float
    surcharge: float
    health_education_cess: float
    total_annual_tax: float
    monthly_equivalent: float
    effective_tax_rate_percent: float
    slabs: List[SlabBreakdownItem]


class TaxEstimateResponse(BaseModel):
    financial_year: str
    assessment_year: str
    legal_reference: str
    new_regime: RegimeResult
    old_regime: RegimeResult
    recommended_regime: Literal["new", "old", "equal"]
    lower_liability_label: str
    tax_difference: float
    disclaimer: str
