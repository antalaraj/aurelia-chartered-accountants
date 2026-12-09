import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RevealText } from '../../components/animations/RevealText';
import { FadeUp } from '../../components/animations/FadeUp';
import { SectionTransition } from '../../components/animations/SectionTransition';

interface IndustryItem {
  index: string;
  name: string;
  shortLabel: string;
  angleDeg: number;
  considerations: string;
  frameworks: string;
  renderIllustration: () => React.ReactNode;
}

const INDUSTRIES: IndustryItem[] = [
  {
    index: '01',
    name: 'Manufacturing & Industrial Enterprises',
    shortLabel: 'Manufacturing',
    angleDeg: -90,
    considerations:
      'Inventory valuation and physical verification controls, multi-plant GST input tax credit matching against purchase registers, fixed asset capitalisation, and CARO reporting.',
    frameworks: 'CARO 2020 · Ind AS 2 · GST ITC Controls',
    renderIllustration: () => (
      <svg viewBox="0 0 96 76" fill="none" className="w-24 h-20" aria-hidden="true">
        <path d="M12 64 V30 L34 42 V30 L56 42 V16 H82 V64 Z" stroke="#090D16" strokeWidth="1.4" />
        <line x1="22" y1="52" x2="72" y2="52" stroke="#9E7E43" strokeWidth="1.5" />
        <circle cx="69" cy="28" r="4" fill="#10B981" />
      </svg>
    ),
  },
  {
    index: '02',
    name: 'Banking & Financial Services',
    shortLabel: 'BFSI',
    angleDeg: -45,
    considerations:
      'Internal financial controls (IFCoFR), Ind AS financial instrument provisioning, payroll and vendor TDS compliance, and periodic regulatory reporting checks.',
    frameworks: 'Ind AS 109 · IFCoFR · Regulatory Reporting',
    renderIllustration: () => (
      <svg viewBox="0 0 96 76" fill="none" className="w-24 h-20" aria-hidden="true">
        <path d="M14 28 L48 10 L82 28 Z" stroke="#090D16" strokeWidth="1.4" />
        <line x1="26" y1="28" x2="26" y2="60" stroke="#090D16" strokeWidth="1.4" />
        <line x1="48" y1="28" x2="48" y2="60" stroke="#9E7E43" strokeWidth="1.5" />
        <line x1="70" y1="28" x2="70" y2="60" stroke="#090D16" strokeWidth="1.4" />
        <line x1="12" y1="62" x2="84" y2="62" stroke="#090D16" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    index: '03',
    name: 'Information Technology & Technology Services',
    shortLabel: 'IT & SaaS',
    angleDeg: 0,
    considerations:
      'Revenue cut-off verification, export of services LUT/GST compliance, payroll TDS and cross-border withholding documentation (Form 15CA/15CB), and receivable reconciliations.',
    frameworks: 'LUT / Exports · DTAA & 15CA/15CB · Ind AS 115',
    renderIllustration: () => (
      <svg viewBox="0 0 96 76" fill="none" className="w-24 h-20" aria-hidden="true">
        <rect x="14" y="14" width="68" height="20" stroke="#090D16" strokeWidth="1.4" />
        <rect x="14" y="42" width="68" height="20" stroke="#9E7E43" strokeWidth="1.4" />
        <circle cx="26" cy="24" r="3" fill="#090D16" />
        <circle cx="26" cy="52" r="3" fill="#10B981" />
        <line x1="38" y1="24" x2="70" y2="24" stroke="#090D16" strokeOpacity="0.25" />
        <line x1="38" y1="52" x2="70" y2="52" stroke="#9E7E43" strokeOpacity="0.4" />
      </svg>
    ),
  },
  {
    index: '04',
    name: 'Real Estate & Infrastructure',
    shortLabel: 'Infrastructure',
    angleDeg: 45,
    considerations:
      'Percentage-of-completion revenue accounting, project-wise GST taxability and credit reversal rules, RERA financial disclosures, and SPV structuring.',
    frameworks: 'RERA Disclosures · Project Costing · Rule 42/43 GST',
    renderIllustration: () => (
      <svg viewBox="0 0 96 76" fill="none" className="w-24 h-20" aria-hidden="true">
        <rect x="16" y="24" width="28" height="42" stroke="#090D16" strokeWidth="1.4" />
        <rect x="44" y="10" width="36" height="56" stroke="#9E7E43" strokeWidth="1.4" />
        <line x1="52" y1="24" x2="72" y2="24" stroke="#090D16" strokeOpacity="0.3" />
        <line x1="52" y1="36" x2="72" y2="36" stroke="#090D16" strokeOpacity="0.3" />
      </svg>
    ),
  },
  {
    index: '05',
    name: 'Trading & Distribution',
    shortLabel: 'Distribution',
    angleDeg: 90,
    considerations:
      'Working capital monitoring, vendor and customer balance confirmations, e-way bill and GSTR-2B reconciliation, and TDS/TCS compliance on merchandise turnover.',
    frameworks: 'GSTR-2B Tie-Out · Balance Confirmations · Working Capital',
    renderIllustration: () => (
      <svg viewBox="0 0 96 76" fill="none" className="w-24 h-20" aria-hidden="true">
        <rect x="14" y="16" width="28" height="28" stroke="#090D16" strokeWidth="1.4" />
        <rect x="52" y="34" width="28" height="28" stroke="#9E7E43" strokeWidth="1.4" />
        <path d="M42 30 H66 V34" stroke="#10B981" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    index: '06',
    name: 'Professional Services',
    shortLabel: 'Advisory / LLP',
    angleDeg: 135,
    considerations:
      'Partnership and LLP governance, unbilled revenue cut-off verification, retainer tax withholding reconciliations, and partner capital accounting.',
    frameworks: 'LLP Act Compliance · 26AS/AIS Reconciliation',
    renderIllustration: () => (
      <svg viewBox="0 0 96 76" fill="none" className="w-24 h-20" aria-hidden="true">
        <circle cx="48" cy="38" r="24" stroke="#090D16" strokeWidth="1.4" />
        <path d="M48 14 L64 38 L48 62 L32 38 Z" stroke="#9E7E43" strokeWidth="1.4" />
        <circle cx="48" cy="38" r="3" fill="#10B981" />
      </svg>
    ),
  },
  {
    index: '07',
    name: 'Startups & Emerging Businesses',
    shortLabel: 'Emerging',
    angleDeg: 180,
    considerations:
      'Entity structuring, RBI FIRMS filings for foreign equity inflows, statutory valuations, cap-table hygiene, and founder MIS reporting frameworks.',
    frameworks: 'RBI FC-GPR · Rule 11UA Valuations · Virtual CFO',
    renderIllustration: () => (
      <svg viewBox="0 0 96 76" fill="none" className="w-24 h-20" aria-hidden="true">
        <path d="M16 58 L36 38 L52 46 L76 16" stroke="#9E7E43" strokeWidth="1.6" />
        <circle cx="76" cy="16" r="4" fill="#10B981" />
        <line x1="16" y1="64" x2="80" y2="64" stroke="#090D16" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    index: '08',
    name: 'Healthcare & Other Service Enterprises',
    shortLabel: 'Healthcare',
    angleDeg: 225,
    considerations:
      'GST exemption vs. taxable service classification, equipment leasing accounting, vendor TDS compliance, and multi-location internal audit controls.',
    frameworks: 'Ind AS 116 Leases · Multi-Unit Internal Audit',
    renderIllustration: () => (
      <svg viewBox="0 0 96 76" fill="none" className="w-24 h-20" aria-hidden="true">
        <rect x="20" y="10" width="56" height="56" stroke="#090D16" strokeWidth="1.4" />
        <line x1="48" y1="22" x2="48" y2="54" stroke="#9E7E43" strokeWidth="1.8" />
        <line x1="32" y1="38" x2="64" y2="38" stroke="#9E7E43" strokeWidth="1.8" />
      </svg>
    ),
  },
];

export const IndustriesSection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = INDUSTRIES[selectedIndex];

  return (
    <section
      id="industries"
      className="py-20 sm:py-28 bg-white border-b border-[#E2E4E9]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionTransition index="06" label="Sector Considerations" variant="eyebrow" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14">
          <div className="lg:col-span-7">
            <RevealText
              variant="word"
              text="Sector & Regulatory Context"
              className="font-display font-semibold text-[34px] sm:text-[46px] text-[#090D16] leading-[1.06]"
            />
          </div>
          <FadeUp y={16} delay={0.1} className="lg:col-span-5">
            <p className="text-[14.5px] text-[#525866] leading-relaxed">
              Accounting, GST, TDS, and control requirements vary by industry structure. Select a
              sector for a general summary of financial and compliance matters; this section does
              not represent a client roster or sector endorsement.
            </p>
          </FadeUp>
        </div>

        {/* Unified Interactive Orbital Ecosystem (Eliminates redundant 8-box grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E2E4E9] bg-[#F7F7F5]/55">
          {/* Left: Interactive Orbital SVG Radar */}
          <div className="lg:col-span-6 p-6 sm:p-10 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-[#E2E4E9] bg-white">
            <svg
              viewBox="0 0 420 380"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full max-w-[400px] h-auto select-none"
              role="img"
              aria-label="Connected sector ecosystem mapping regulatory focus areas"
            >
              {/* Concentric rings */}
              <circle cx="210" cy="190" r="132" stroke="#E2E4E9" strokeWidth="1" />
              <circle
                cx="210"
                cy="190"
                r="76"
                stroke="#9E7E43"
                strokeOpacity="0.4"
                strokeWidth="1"
                strokeDasharray="3 4"
              />

              {/* Rotating selector needle pointing to active sector */}
              <line
                x1="210"
                y1="190"
                x2="342"
                y2="190"
                stroke="#9E7E43"
                strokeWidth="1.5"
                style={{
                  transform: `rotate(${current.angleDeg}deg)`,
                  transformOrigin: '210px 190px',
                  transition: 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />

              {INDUSTRIES.map((ind, idx) => {
                const rad = (ind.angleDeg * Math.PI) / 180;
                const nx = 210 + 132 * Math.cos(rad);
                const ny = 190 + 132 * Math.sin(rad);
                const isSelected = idx === selectedIndex;

                // Place label safely outward with side-aware anchor
                const labelDist = 158;
                const lx = 210 + labelDist * Math.cos(rad);
                const ly = 190 + labelDist * Math.sin(rad);
                const cos = Math.cos(rad);
                const anchor =
                  cos > 0.25 ? 'start' : cos < -0.25 ? 'end' : 'middle';

                return (
                  <g
                    key={ind.index}
                    onClick={() => setSelectedIndex(idx)}
                    className="cursor-pointer"
                  >
                    <line
                      x1="210"
                      y1="190"
                      x2={nx}
                      y2={ny}
                      stroke={isSelected ? '#9E7E43' : '#090D16'}
                      strokeOpacity={isSelected ? 0.5 : 0.1}
                      strokeWidth="1"
                    />
                    {/* Invisible comfortable touch hit target */}
                    <circle cx={nx} cy={ny} r="18" fill="transparent" />
                    <circle
                      cx={nx}
                      cy={ny}
                      r={isSelected ? 8.5 : 5.5}
                      fill={isSelected ? '#090D16' : '#FFFFFF'}
                      stroke={isSelected ? '#9E7E43' : '#090D16'}
                      strokeWidth="1.5"
                    />
                    {isSelected && <circle cx={nx} cy={ny} r="2.8" fill="#10B981" />}
                    <text
                      x={lx}
                      y={ly + 3}
                      textAnchor={anchor}
                      fill={isSelected ? '#090D16' : '#525866'}
                      fontSize="9.5"
                      fontWeight={isSelected ? '600' : '400'}
                      fontFamily="Geist Mono, monospace"
                    >
                      {ind.index} {ind.shortLabel.toUpperCase()}
                    </text>
                  </g>
                );
              })}

              {/* Center Hub */}
              <circle cx="210" cy="190" r="32" fill="#090D16" />
              <circle cx="210" cy="190" r="25" stroke="#9E7E43" strokeOpacity="0.6" strokeWidth="1" />
              <text
                x="210"
                y="187"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="8.5"
                letterSpacing="1.1"
                fontFamily="Geist Mono, monospace"
              >
                SECTOR
              </text>
              <text
                x="210"
                y="199"
                textAnchor="middle"
                fill="#9E7E43"
                fontSize="8.5"
                letterSpacing="1.1"
                fontFamily="Geist Mono, monospace"
              >
                RULES
              </text>
            </svg>
          </div>

          {/* Right: Editorial Sector Brief + Selector Pills */}
          <div className="lg:col-span-6 p-8 sm:p-11 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E4E9] pb-4">
                <span className="font-mono-tech text-[#9E7E43]">
                  SECTOR OVERVIEW · {current.index} / 08
                </span>
                <span className="font-mono-tech text-[10px] text-[#090D16]">
                  {current.frameworks}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  <div className="inline-flex p-4 bg-white border border-[#E2E4E9]">
                    {current.renderIllustration()}
                  </div>

                  <h3 className="font-display font-semibold text-[26px] sm:text-[32px] text-[#090D16] leading-tight">
                    {current.name}
                  </h3>
                  <p className="text-[15.5px] text-[#525866] leading-[1.7]">
                    {current.considerations}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="pt-6 border-t border-[#E2E4E9] space-y-3">
              <span className="font-mono-tech text-[10px] text-[#525866] block">
                SELECT INDUSTRY VERTICAL
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {INDUSTRIES.map((ind, idx) => (
                  <button
                    key={ind.index}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className={`text-left px-3 py-2 font-mono-tech text-[10px] border transition-colors ${
                      idx === selectedIndex
                        ? 'bg-[#090D16] text-white border-[#090D16]'
                        : 'bg-white text-[#525866] border-[#E2E4E9] hover:border-[#9E7E43]'
                    }`}
                  >
                    {ind.index} {ind.shortLabel}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
