import type {
  AgeCategory,
  RegimeResult,
  ResidentialStatus,
  SlabBreakdownItem,
  TaxEstimateInput,
  TaxEstimateResult,
} from '../../types';

interface SlabDef {
  limit: number;
  rate: number;
  label: string;
}

const NEW_REGIME_SLABS: SlabDef[] = [
  { limit: 400_000, rate: 0, label: 'Up to ₹4,00,000' },
  { limit: 800_000, rate: 0.05, label: '₹4,00,001 – ₹8,00,000' },
  { limit: 1_200_000, rate: 0.1, label: '₹8,00,001 – ₹12,00,000' },
  { limit: 1_600_000, rate: 0.15, label: '₹12,00,001 – ₹16,00,000' },
  { limit: 2_000_000, rate: 0.2, label: '₹16,00,001 – ₹20,00,000' },
  { limit: 2_400_000, rate: 0.25, label: '₹20,00,001 – ₹24,00,000' },
  { limit: Infinity, rate: 0.3, label: 'Above ₹24,00,000' },
];

function getOldRegimeSlabs(age: AgeCategory, status: ResidentialStatus): SlabDef[] {
  if (status === 'resident' && age === 'super_senior_80_plus') {
    return [
      { limit: 500_000, rate: 0, label: 'Up to ₹5,00,000' },
      { limit: 1_000_000, rate: 0.2, label: '₹5,00,001 – ₹10,00,000' },
      { limit: Infinity, rate: 0.3, label: 'Above ₹10,00,000' },
    ];
  }
  if (status === 'resident' && age === 'senior_60_80') {
    return [
      { limit: 300_000, rate: 0, label: 'Up to ₹3,00,000' },
      { limit: 500_000, rate: 0.05, label: '₹3,00,001 – ₹5,00,000' },
      { limit: 1_000_000, rate: 0.2, label: '₹5,00,001 – ₹10,00,000' },
      { limit: Infinity, rate: 0.3, label: 'Above ₹10,00,000' },
    ];
  }
  return [
    { limit: 250_000, rate: 0, label: 'Up to ₹2,50,000' },
    { limit: 500_000, rate: 0.05, label: '₹2,50,001 – ₹5,00,000' },
    { limit: 1_000_000, rate: 0.2, label: '₹5,00,001 – ₹10,00,000' },
    { limit: Infinity, rate: 0.3, label: 'Above ₹10,00,000' },
  ];
}

function computeSlabs(taxableIncome: number, slabs: SlabDef[]): {
  totalTax: number;
  breakdown: SlabBreakdownItem[];
} {
  let totalTax = 0;
  let prev = 0;
  const breakdown: SlabBreakdownItem[] = [];

  for (const slab of slabs) {
    let slice = 0;
    if (taxableIncome > prev) {
      slice = slab.limit === Infinity ? taxableIncome - prev : Math.min(taxableIncome, slab.limit) - prev;
    }
    const tax = slice * slab.rate;
    totalTax += tax;
    breakdown.push({
      label: slab.label,
      rate_percent: Math.round(slab.rate * 100),
      taxable_amount: Math.round(slice),
      tax_amount: Math.round(tax),
    });
    prev = slab.limit;
  }

  return { totalTax, breakdown };
}

function computeSurcharge(
  taxableIncome: number,
  baseTax: number,
  slabs: SlabDef[],
  maxRate: number
): number {
  if (taxableIncome <= 5_000_000 || baseTax <= 0) return 0;

  let rate = 0.1;
  let threshold = 5_000_000;
  let prevRate = 0;

  if (taxableIncome <= 10_000_000) {
    rate = 0.1;
    threshold = 5_000_000;
    prevRate = 0;
  } else if (taxableIncome <= 20_000_000) {
    rate = 0.15;
    threshold = 10_000_000;
    prevRate = 0.1;
  } else if (taxableIncome <= 50_000_000 || maxRate <= 0.25) {
    rate = 0.25;
    threshold = 20_000_000;
    prevRate = 0.15;
  } else {
    rate = 0.37;
    threshold = 50_000_000;
    prevRate = 0.25;
  }

  const rawSurcharge = baseTax * rate;
  const { totalTax: taxAtThreshold } = computeSlabs(threshold, slabs);
  const totalAtThreshold = taxAtThreshold * (1 + prevRate);
  const maxAllowed = totalAtThreshold + (taxableIncome - threshold);

  if (baseTax + rawSurcharge > maxAllowed) {
    return Math.max(0, maxAllowed - baseTax);
  }
  return rawSurcharge;
}

function computeNewRegime(input: TaxEstimateInput): RegimeResult {
  const adjustedIncome = Math.max(0, input.gross_income + input.other_taxable_adjustments);
  const standardDeduction = input.is_salaried ? Math.min(75_000, adjustedIncome) : 0;
  const taxableIncome = Math.max(0, adjustedIncome - standardDeduction);

  const { totalTax: slabTax, breakdown } = computeSlabs(taxableIncome, NEW_REGIME_SLABS);

  let rebate87a = 0;
  let marginalRelief = 0;

  if (input.residential_status === 'resident') {
    if (taxableIncome <= 1_200_000) {
      rebate87a = Math.min(slabTax, 60_000);
    } else {
      const excess = taxableIncome - 1_200_000;
      if (slabTax > excess) {
        marginalRelief = slabTax - excess;
      }
    }
  }

  const taxAfterRebate = Math.max(0, slabTax - rebate87a - marginalRelief);
  const surcharge = computeSurcharge(taxableIncome, taxAfterRebate, NEW_REGIME_SLABS, 0.25);
  const cess = (taxAfterRebate + surcharge) * 0.04;
  const totalTax = Math.round(taxAfterRebate + surcharge + cess);
  const effectiveRate = adjustedIncome > 0 ? (totalTax / adjustedIncome) * 100 : 0;

  return {
    regime: 'new',
    regime_label: 'New Tax Regime (Default — FY 2026–27)',
    gross_adjusted_income: Math.round(adjustedIncome),
    standard_deduction: Math.round(standardDeduction),
    other_deductions: 0,
    taxable_income: Math.round(taxableIncome),
    slab_tax: Math.round(slabTax),
    rebate_87a: Math.round(rebate87a),
    marginal_relief: Math.round(marginalRelief),
    tax_after_rebate: Math.round(taxAfterRebate),
    surcharge: Math.round(surcharge),
    health_education_cess: Math.round(cess),
    total_annual_tax: totalTax,
    monthly_equivalent: Math.round(totalTax / 12),
    effective_tax_rate_percent: Number(effectiveRate.toFixed(2)),
    slabs: breakdown,
  };
}

function computeOldRegime(input: TaxEstimateInput): RegimeResult {
  const adjustedIncome = Math.max(0, input.gross_income + input.other_taxable_adjustments);
  const standardDeduction = input.is_salaried ? Math.min(50_000, adjustedIncome) : 0;
  const otherDeductions = Math.min(
    Math.max(0, input.old_regime_deductions),
    Math.max(0, adjustedIncome - standardDeduction)
  );
  const taxableIncome = Math.max(0, adjustedIncome - standardDeduction - otherDeductions);

  const slabsDef = getOldRegimeSlabs(input.age_category, input.residential_status);
  const { totalTax: slabTax, breakdown } = computeSlabs(taxableIncome, slabsDef);

  let rebate87a = 0;
  if (input.residential_status === 'resident' && taxableIncome <= 500_000) {
    rebate87a = Math.min(slabTax, 12_500);
  }

  const taxAfterRebate = Math.max(0, slabTax - rebate87a);
  const surcharge = computeSurcharge(taxableIncome, taxAfterRebate, slabsDef, 0.37);
  const cess = (taxAfterRebate + surcharge) * 0.04;
  const totalTax = Math.round(taxAfterRebate + surcharge + cess);
  const effectiveRate = adjustedIncome > 0 ? (totalTax / adjustedIncome) * 100 : 0;

  return {
    regime: 'old',
    regime_label: 'Old Tax Regime (With Deductions)',
    gross_adjusted_income: Math.round(adjustedIncome),
    standard_deduction: Math.round(standardDeduction),
    other_deductions: Math.round(otherDeductions),
    taxable_income: Math.round(taxableIncome),
    slab_tax: Math.round(slabTax),
    rebate_87a: Math.round(rebate87a),
    marginal_relief: 0,
    tax_after_rebate: Math.round(taxAfterRebate),
    surcharge: Math.round(surcharge),
    health_education_cess: Math.round(cess),
    total_annual_tax: totalTax,
    monthly_equivalent: Math.round(totalTax / 12),
    effective_tax_rate_percent: Number(effectiveRate.toFixed(2)),
    slabs: breakdown,
  };
}

export function calculateTaxEstimateLocally(input: TaxEstimateInput): TaxEstimateResult {
  const newRegime = computeNewRegime(input);
  const oldRegime = computeOldRegime(input);
  const diff = Math.abs(newRegime.total_annual_tax - oldRegime.total_annual_tax);

  let recommended: 'new' | 'old' | 'equal' = 'equal';
  let lowerLabel =
    'Based on the information entered, both regimes produce the same estimated liability.';

  if (newRegime.total_annual_tax < oldRegime.total_annual_tax) {
    recommended = 'new';
    lowerLabel =
      'Based on the information entered, the estimated liability is lower under the new regime.';
  } else if (oldRegime.total_annual_tax < newRegime.total_annual_tax) {
    recommended = 'old';
    lowerLabel =
      'Based on the information entered, the estimated liability is lower under the old regime.';
  }

  return {
    financial_year: 'FY 2026–27',
    assessment_year: 'AY 2027–28',
    legal_reference:
      'Indicative comparison using Income-tax Act, 2025 & Finance Act, 2026 slab rules (pending CA review)',
    new_regime: newRegime,
    old_regime: oldRegime,
    recommended_regime: recommended,
    lower_liability_label: lowerLabel,
    tax_difference: diff,
    disclaimer:
      'Indicative calculation based only on the figures entered. Special-rate incomes (capital gains, VDA, winnings), presumptive tax regimes (44AD/44ADA), employer NPS contributions, and individual factual exemptions are excluded. Confirm actual tax computation with a Chartered Accountant before filing.',
  };
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
