import { describe, expect, it } from 'vitest';
import { calculateTaxEstimateLocally } from '../features/taxation/taxCalculator';

describe('FY 2026-27 Tax Calculator (Income-tax Act, 2025 & Finance Act, 2026)', () => {
  it('computes zero tax for resident salaried up to ₹12,75,000 under New Regime', () => {
    const res = calculateTaxEstimateLocally({
      gross_income: 1_275_000,
      old_regime_deductions: 150_000,
      is_salaried: true,
      residential_status: 'resident',
      age_category: 'below_60',
      other_taxable_adjustments: 0,
    });
    expect(res.new_regime.taxable_income).toBe(1_200_000);
    expect(res.new_regime.rebate_87a).toBe(60_000);
    expect(res.new_regime.total_annual_tax).toBe(0);
  });

  it('applies marginal relief just above ₹12,00,000 taxable income', () => {
    const res = calculateTaxEstimateLocally({
      gross_income: 1_285_000,
      old_regime_deductions: 0,
      is_salaried: true,
      residential_status: 'resident',
      age_category: 'below_60',
      other_taxable_adjustments: 0,
    });
    expect(res.new_regime.taxable_income).toBe(1_210_000);
    expect(res.new_regime.tax_after_rebate).toBe(10_000);
    expect(res.new_regime.marginal_relief).toBeGreaterThan(0);
  });

  it('does not apply Section 87A rebate to non-residents', () => {
    const res = calculateTaxEstimateLocally({
      gross_income: 1_000_000,
      old_regime_deductions: 0,
      is_salaried: true,
      residential_status: 'non_resident',
      age_category: 'below_60',
      other_taxable_adjustments: 0,
    });
    expect(res.new_regime.rebate_87a).toBe(0);
    expect(res.new_regime.total_annual_tax).toBeGreaterThan(0);
  });

  it('favours Old Regime when high eligible deductions are claimed', () => {
    const res = calculateTaxEstimateLocally({
      gross_income: 1_500_000,
      old_regime_deductions: 650_000,
      is_salaried: true,
      residential_status: 'resident',
      age_category: 'below_60',
      other_taxable_adjustments: 0,
    });
    expect(res.old_regime.total_annual_tax).toBeLessThan(res.new_regime.total_annual_tax);
    expect(res.recommended_regime).toBe('old');
  });
});
