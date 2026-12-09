import React, { useEffect, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Calculator, CheckCircle2, Info } from 'lucide-react';
import { RevealText } from '../../components/animations/RevealText';
import { FadeUp } from '../../components/animations/FadeUp';
import { SectionTransition } from '../../components/animations/SectionTransition';
import { AnimatedCounter } from '../../components/animations/AnimatedCounter';
import type { AgeCategory, ResidentialStatus, TaxEstimateInput, TaxEstimateResult } from '../../types';
import { calculateTaxEstimateLocally, formatINR } from './taxCalculator';
import { estimateTaxApi } from '../../services/api';

export const TaxEstimatorSection: React.FC = () => {
  const [input, setInput] = useState<TaxEstimateInput>({
    gross_income: 1_800_000,
    old_regime_deductions: 250_000,
    is_salaried: true,
    residential_status: 'resident',
    age_category: 'below_60',
    other_taxable_adjustments: 0,
  });

  const [result, setResult] = useState<TaxEstimateResult>(() =>
    calculateTaxEstimateLocally(input)
  );
  const [sourceLabel, setSourceLabel] = useState<'api' | 'demo-fallback'>('demo-fallback');

  // Instant real-time local computation + debounced FastAPI sync
  useEffect(() => {
    setResult(calculateTaxEstimateLocally(input));
    const timer = window.setTimeout(async () => {
      const res = await estimateTaxApi(input);
      setResult(res.data);
      setSourceLabel(res.source);
    }, 280);
    return () => window.clearTimeout(timer);
  }, [input]);

  const chartData = [
    {
      name: 'New Regime',
      tax: result.new_regime.total_annual_tax,
      fill: result.recommended_regime === 'new' ? '#10B981' : '#090D16',
    },
    {
      name: 'Old Regime',
      tax: result.old_regime.total_annual_tax,
      fill: result.recommended_regime === 'old' ? '#10B981' : '#9E7E43',
    },
  ];

  const handleNumberChange = (field: keyof TaxEstimateInput, raw: string) => {
    const cleaned = Number(raw.replace(/[^\d-]/g, ''));
    if (Number.isNaN(cleaned)) return;
    if (field === 'gross_income') {
      setInput((prev) => ({ ...prev, gross_income: Math.min(100_000_000, Math.max(0, cleaned)) }));
    } else if (field === 'old_regime_deductions') {
      setInput((prev) => ({
        ...prev,
        old_regime_deductions: Math.min(10_000_000, Math.max(0, cleaned)),
      }));
    } else if (field === 'other_taxable_adjustments') {
      setInput((prev) => ({
        ...prev,
        other_taxable_adjustments: Math.min(20_000_000, Math.max(-5_000_000, cleaned)),
      }));
    }
  };

  // Proportional allocation metrics for visual breakdown bar
  const lowerRegime =
    result.recommended_regime === 'old' ? result.old_regime : result.new_regime;
  const grossAdjusted = Math.max(1, lowerRegime.gross_adjusted_income);
  const taxSharePct = Math.min(100, Math.round((lowerRegime.total_annual_tax / grossAdjusted) * 100));
  const netRetentionPct = Math.max(0, 100 - taxSharePct);

  return (
    <section
      id="tax-estimator"
      className="py-20 sm:py-28 bg-white border-b border-[#E2E4E9]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionTransition index="10" label="Tax Comparison Utility" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <RevealText
              variant="word"
              text="Indicative Income-tax Comparison"
              className="font-display font-semibold text-[32px] sm:text-[42px] text-[#090D16]"
            />
          </div>
          <FadeUp y={14} delay={0.1} className="lg:col-span-5">
            <div className="bg-[#F7F7F5] border border-[#E2E4E9] p-3.5 text-[12px] text-[#525866] flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#9E7E43] shrink-0 mt-0.5" />
              <span>
                {result.financial_year} ({result.assessment_year}) · {result.legal_reference}.
              </span>
            </div>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Inputs Panel */}
          <div className="lg:col-span-5 bg-[#F7F7F5] border border-[#E2E4E9] p-6 sm:p-7 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#E2E4E9]">
              <div className="flex items-center gap-2">
                <Calculator className="w-4 h-4 text-[#9E7E43]" />
                <span className="font-mono-tech text-[#090D16]">ASSESSMENT PARAMETERS</span>
              </div>
              <span className="font-mono-tech text-[#525866]">
                {sourceLabel === 'api'
                  ? 'FY 2026–27 · LIVE COMPUTATION'
                  : 'FY 2026–27 · INCOME-TAX ACT, 2025'}
              </span>
            </div>

            {/* Gross Annual Income */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div>
                  <label htmlFor="gross-income-input" className="text-[13.5px] font-medium text-[#090D16] block">
                    Gross Annual Income (INR)
                  </label>
                  <span className="font-mono-tech text-[10px] text-[#9E7E43]">
                    {(input.gross_income / 100_000).toFixed(2)} LAKHS
                  </span>
                </div>
                <input
                  id="gross-income-input"
                  type="number"
                  min={0}
                  max={100_000_000}
                  step={25_000}
                  value={input.gross_income}
                  onChange={(e) => handleNumberChange('gross_income', e.target.value)}
                  className="w-36 px-2.5 py-1.5 text-right text-[13.5px] font-medium tabular-nums bg-white border border-[#E2E4E9] focus:outline-none focus:border-[#9E7E43]"
                />
              </div>
              <input
                aria-label="Gross Annual Income Slider"
                type="range"
                min={300_000}
                max={10_000_000}
                step={25_000}
                value={Math.min(10_000_000, input.gross_income)}
                onChange={(e) =>
                  setInput((prev) => ({ ...prev, gross_income: Number(e.target.value) }))
                }
                className="aurelia-slider"
              />
              <div className="flex justify-between font-mono-tech text-[10px] text-[#525866] mt-1.5">
                <span>₹3L</span>
                <span>₹25L</span>
                <span>₹50L</span>
                <span>₹1 Cr+</span>
              </div>
            </div>

            {/* Eligible Old-Regime Deductions */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <label htmlFor="old-deductions-input" className="text-[13.5px] font-medium text-[#090D16]">
                  Eligible Old-Regime Deductions (80C, 80D, HRA)
                </label>
                <input
                  id="old-deductions-input"
                  type="number"
                  min={0}
                  max={5_000_000}
                  step={10_000}
                  value={input.old_regime_deductions}
                  onChange={(e) => handleNumberChange('old_regime_deductions', e.target.value)}
                  className="w-36 px-2.5 py-1.5 text-right text-[13.5px] font-medium tabular-nums bg-white border border-[#E2E4E9] focus:outline-none focus:border-[#9E7E43]"
                />
              </div>
              <input
                aria-label="Old Regime Deductions Slider"
                type="range"
                min={0}
                max={1_500_000}
                step={10_000}
                value={Math.min(1_500_000, input.old_regime_deductions)}
                onChange={(e) =>
                  setInput((prev) => ({ ...prev, old_regime_deductions: Number(e.target.value) }))
                }
                className="aurelia-slider"
              />
            </div>

            {/* Standard Deduction Eligibility */}
            <div className="flex items-center justify-between gap-4 py-3 border-t border-b border-[#E2E4E9]">
              <div>
                <p className="text-[13.5px] font-medium text-[#090D16]">
                  Salaried Standard Deduction
                </p>
                <p className="text-[12px] text-[#525866]">
                  ₹75,000 under New Regime · ₹50,000 under Old Regime
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={input.is_salaried}
                onClick={() => setInput((prev) => ({ ...prev, is_salaried: !prev.is_salaried }))}
                className={`px-3.5 py-1.5 text-[12px] font-medium border transition-colors ${
                  input.is_salaried
                    ? 'bg-[#090D16] text-white border-[#090D16]'
                    : 'bg-white text-[#525866] border-[#E2E4E9]'
                }`}
              >
                {input.is_salaried ? 'Eligible' : 'Not Eligible'}
              </button>
            </div>

            {/* Residential Status & Age Category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="res-status" className="block text-[12.5px] font-medium text-[#090D16] mb-1.5">
                  Residential Status
                </label>
                <select
                  id="res-status"
                  value={input.residential_status}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      residential_status: e.target.value as ResidentialStatus,
                    }))
                  }
                  className="w-full px-3 py-2 text-[13px] bg-white border border-[#E2E4E9] focus:outline-none focus:border-[#9E7E43]"
                >
                  <option value="resident">Resident Individual</option>
                  <option value="non_resident">Non-Resident (NRI)</option>
                </select>
              </div>

              <div>
                <label htmlFor="age-category" className="block text-[12.5px] font-medium text-[#090D16] mb-1.5">
                  Age Category (Old Regime)
                </label>
                <select
                  id="age-category"
                  value={input.age_category}
                  onChange={(e) =>
                    setInput((prev) => ({
                      ...prev,
                      age_category: e.target.value as AgeCategory,
                    }))
                  }
                  className="w-full px-3 py-2 text-[13px] bg-white border border-[#E2E4E9] focus:outline-none focus:border-[#9E7E43]"
                >
                  <option value="below_60">Below 60 Years</option>
                  <option value="senior_60_80">Senior Citizen (60–80)</option>
                  <option value="super_senior_80_plus">Super Senior (80+)</option>
                </select>
              </div>
            </div>

            {/* Other Taxable Adjustments */}
            <div>
              <label htmlFor="other-adjustments" className="block text-[13px] font-medium text-[#090D16] mb-1.5">
                Other Taxable Income Adjustments (INR)
              </label>
              <input
                id="other-adjustments"
                type="number"
                step={5_000}
                value={input.other_taxable_adjustments}
                onChange={(e) => handleNumberChange('other_taxable_adjustments', e.target.value)}
                className="w-full px-3 py-2 text-[13.5px] tabular-nums bg-white border border-[#E2E4E9] focus:outline-none focus:border-[#9E7E43]"
              />
              <p className="text-[11.5px] text-[#525866] mt-1">
                E.g. interest income (+) or eligible house property set-off (-).
              </p>
            </div>
          </div>

          {/* Right Comparison & Breakdown Panel */}
          <div className="lg:col-span-7 space-y-6">
            {/* Recommendation Callout with Subtle Ledger Line Overlay */}
            <div className="relative overflow-hidden bg-[#090D16] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#090D16]">
              <svg
                aria-hidden="true"
                viewBox="0 0 600 120"
                className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
                preserveAspectRatio="none"
              >
                <line x1="0" y1="36" x2="600" y2="36" stroke="#FFFFFF" strokeOpacity="0.18" />
                <line x1="0" y1="84" x2="600" y2="84" stroke="#FFFFFF" strokeOpacity="0.12" />
                <line x1="420" y1="0" x2="420" y2="120" stroke="#9E7E43" strokeOpacity="0.45" />
              </svg>

              <div className="relative">
                <span className="font-mono-tech text-[#10B981] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" /> ESTIMATED TAX BASED ON THE INFORMATION ENTERED ({result.financial_year})
                </span>
                <p className="mt-1.5 font-display text-[19px] sm:text-[21px] font-medium">
                  {result.lower_liability_label}
                </p>
              </div>
              <div className="relative sm:text-right shrink-0">
                <span className="font-mono-tech text-white/60">ESTIMATED DIFFERENCE</span>
                <p className="font-display text-[26px] font-semibold text-[#9E7E43] tabular-nums">
                  <AnimatedCounter target={result.tax_difference} format={formatINR} />
                </p>
              </div>
            </div>

            {/* Proportional Visual Income-vs-Tax Strip */}
            <div className="border border-[#E2E4E9] bg-[#F7F7F5] p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-tech text-[#525866]">
                <span>TAX VS. INCOME SHARE (LOWER-LIABILITY REGIME)</span>
                <span>
                  AFTER ESTIMATED TAX: {netRetentionPct}% · ESTIMATED TAX SHARE: {taxSharePct}%
                </span>
              </div>
              <div className="w-full h-2.5 bg-white border border-[#E2E4E9] flex overflow-hidden">
                <div
                  className="h-full bg-[#090D16] transition-all duration-500 ease-editorial"
                  style={{ width: `${netRetentionPct}%` }}
                />
                <div
                  className="h-full bg-[#9E7E43] transition-all duration-500 ease-editorial"
                  style={{ width: `${taxSharePct}%` }}
                />
              </div>
            </div>

            {/* Two Regime Summary Cards + Bar Chart */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[result.new_regime, result.old_regime].map((reg) => {
                  const isBetter =
                    result.recommended_regime === reg.regime ||
                    result.recommended_regime === 'equal';
                  return (
                    <div
                      key={reg.regime}
                      className={`border p-5 flex flex-col justify-between transition-colors duration-300 ${
                        isBetter ? 'border-[#10B981] bg-[#10B981]/[0.03]' : 'border-[#E2E4E9] bg-white'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-tech text-[#9E7E43]">
                            {reg.regime === 'new' ? 'NEW REGIME' : 'OLD REGIME'}
                          </span>
                          {result.recommended_regime === reg.regime && (
                            <span className="font-mono-tech text-[10px] text-[#047857] bg-[#10B981]/15 px-2 py-0.5">
                              LOWER ESTIMATE
                            </span>
                          )}
                        </div>
                        <p className="mt-3 font-display text-[28px] font-semibold text-[#090D16] tabular-nums">
                          <AnimatedCounter target={reg.total_annual_tax} format={formatINR} />
                        </p>
                        <p className="text-[12px] text-[#525866] tabular-nums">
                          Monthly: {formatINR(reg.monthly_equivalent)} · Eff. Rate:{' '}
                          {reg.effective_tax_rate_percent}%
                        </p>
                      </div>

                      <dl className="mt-4 pt-4 border-t border-[#E2E4E9] space-y-1.5 text-[12px]">
                        <div className="flex justify-between">
                          <dt className="text-[#525866]">Taxable Income</dt>
                          <dd className="font-medium tabular-nums text-[#090D16]">
                            {formatINR(reg.taxable_income)}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-[#525866]">Rebate (156 / 87A) &amp; Relief</dt>
                          <dd className="font-medium tabular-nums text-[#047857]">
                            -{formatINR(reg.rebate_87a + reg.marginal_relief)}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-[#525866]">Surcharge + 4% Cess</dt>
                          <dd className="font-medium tabular-nums text-[#090D16]">
                            {formatINR(reg.surcharge + reg.health_education_cess)}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  );
                })}
              </div>

              {/* Comparison Chart */}
              <div className="md:col-span-5 border border-[#E2E4E9] bg-[#F7F7F5] p-4 flex flex-col">
                <span className="font-mono-tech text-[#525866] mb-2">LIABILITY COMPARISON</span>
                <div className="h-44 w-full min-h-[176px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E4E9" vertical={false} />
                      <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#525866' }} />
                      <YAxis
                        tickFormatter={(v) => `₹${Math.round(Number(v) / 1000)}k`}
                        tick={{ fontSize: 11, fill: '#525866' }}
                      />
                      <Tooltip
                        formatter={(val) => formatINR(Number(val))}
                        contentStyle={{
                          backgroundColor: '#090D16',
                          border: 'none',
                          color: '#FFFFFF',
                          fontSize: '12px',
                        }}
                      />
                      <Bar dataKey="tax" radius={[2, 2, 0, 0]}>
                        {chartData.map((entry) => (
                          <Cell key={entry.name} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Tabular Breakdown */}
            <div className="border border-[#E2E4E9] overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13px]">
                <thead>
                  <tr className="bg-[#F7F7F5] border-b border-[#E2E4E9]">
                    <th className="py-3 px-4 font-mono-tech text-[#525866]">Component</th>
                    <th className="py-3 px-4 font-mono-tech text-[#525866] text-right">
                      New Regime
                    </th>
                    <th className="py-3 px-4 font-mono-tech text-[#525866] text-right">
                      Old Regime
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E4E9] tabular-nums">
                  <tr>
                    <td className="py-2.5 px-4 text-[#525866]">Gross Annual Income Entered</td>
                    <td className="py-2.5 px-4 text-right">{formatINR(input.gross_income)}</td>
                    <td className="py-2.5 px-4 text-right">{formatINR(input.gross_income)}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 text-[#525866]">Other Taxable Adjustments</td>
                    <td className="py-2.5 px-4 text-right">{formatINR(input.other_taxable_adjustments)}</td>
                    <td className="py-2.5 px-4 text-right">{formatINR(input.other_taxable_adjustments)}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 text-[#525866]">Adjusted Gross Income</td>
                    <td className="py-2.5 px-4 text-right font-medium">
                      {formatINR(result.new_regime.gross_adjusted_income)}
                    </td>
                    <td className="py-2.5 px-4 text-right font-medium">
                      {formatINR(result.old_regime.gross_adjusted_income)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 text-[#525866]">Standard Deduction</td>
                    <td className="py-2.5 px-4 text-right">
                      -{formatINR(result.new_regime.standard_deduction)}
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      -{formatINR(result.old_regime.standard_deduction)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 text-[#525866]">Chapter VI-A / Other Deductions</td>
                    <td className="py-2.5 px-4 text-right">₹0</td>
                    <td className="py-2.5 px-4 text-right">
                      -{formatINR(result.old_regime.other_deductions)}
                    </td>
                  </tr>
                  <tr className="bg-[#F7F7F5]/60 font-medium">
                    <td className="py-2.5 px-4 text-[#090D16]">Net Taxable Income</td>
                    <td className="py-2.5 px-4 text-right">
                      {formatINR(result.new_regime.taxable_income)}
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      {formatINR(result.old_regime.taxable_income)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 text-[#525866]">Slab Tax (Before Rebate)</td>
                    <td className="py-2.5 px-4 text-right">
                      {formatINR(result.new_regime.slab_tax)}
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      {formatINR(result.old_regime.slab_tax)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 text-[#525866]">
                      Tax Rebate (Sec. 156, IT Act 2025 / 87A) &amp; Marginal Relief
                    </td>
                    <td className="py-2.5 px-4 text-right text-[#047857]">
                      -{formatINR(result.new_regime.rebate_87a + result.new_regime.marginal_relief)}
                    </td>
                    <td className="py-2.5 px-4 text-right text-[#047857]">
                      -{formatINR(result.old_regime.rebate_87a)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 text-[#525866]">Surcharge</td>
                    <td className="py-2.5 px-4 text-right">
                      {formatINR(result.new_regime.surcharge)}
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      {formatINR(result.old_regime.surcharge)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-4 text-[#525866]">Health &amp; Education Cess (4%)</td>
                    <td className="py-2.5 px-4 text-right">
                      {formatINR(result.new_regime.health_education_cess)}
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      {formatINR(result.old_regime.health_education_cess)}
                    </td>
                  </tr>
                  <tr className="bg-[#090D16] text-white font-semibold">
                    <td className="py-3 px-4">Total Estimated Annual Tax</td>
                    <td className="py-3 px-4 text-right">
                      {formatINR(result.new_regime.total_annual_tax)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {formatINR(result.old_regime.total_annual_tax)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <FadeUp y={10} delay={0.08} className="space-y-3">
              <div className="bg-[#F7F7F5] border border-[#E2E4E9] p-4 sm:p-5 space-y-2.5">
                <h3 className="font-mono-tech text-[#090D16] text-[11px]">
                  Calculation assumptions and exclusions
                </h3>
                <ul className="space-y-1.5 text-[12px] text-[#525866] leading-relaxed list-disc pl-4">
                  <li>
                    <strong>Applicable period &amp; rules:</strong> Modelled for{' '}
                    {result.financial_year} ({result.assessment_year}) under Income-tax Act, 2025
                    (Section 202 default regime and Section 156 rebate provisions) and Finance Act,
                    2026 slab structure, pending independent professional review.
                  </li>
                  <li>
                    <strong>Taxpayer &amp; residential scope:</strong> Applies strictly to
                    individual taxpayers. Senior and super-senior Old Regime exemption thresholds
                    apply only when Resident Individual is selected; Non-Resident Individuals do not
                    qualify for Section 156 / 87A rebate.
                  </li>
                  <li>
                    <strong>Rounding &amp; boundary handling:</strong> Final annual estimated tax is
                    rounded to the nearest rupee, with marginal relief tested immediately above
                    ₹12,00,000 normal-rate taxable income for eligible residents under the New
                    Regime and surcharge marginal relief tested above ₹50,00,000, ₹1 Cr, ₹2 Cr, and
                    ₹5 Cr thresholds.
                  </li>
                  <li>
                    <strong>Excluded provisions:</strong> Capital gains (Sections 111A, 112, 112A),
                    virtual digital assets, lottery or gaming income, presumptive business schemes
                    (Sections 44AD/44ADA), employer NPS contributions (80CCD(2)), agricultural income
                    rate aggregation, and foreign tax credits are excluded.
                  </li>
                </ul>
              </div>
              <p className="text-[12px] text-[#525866] leading-relaxed">{result.disclaimer}</p>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
};
