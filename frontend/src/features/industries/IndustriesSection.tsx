import React, { useState } from 'react';
import { RevealText } from '../../components/animations/RevealText';
import { SectionTransition } from '../../components/animations/SectionTransition';

interface IndustryItem {
  index: string;
  name: string;
  shortLabel: string;
  angleDeg: number;
  considerations: string;
  frameworks: string;
  glyph: React.ReactNode;
}

const INDUSTRIES: IndustryItem[] = [
  {
    index: '01',
    name: 'Manufacturing & Industrial Enterprises',
    shortLabel: 'Manufacturing',
    angleDeg: -90,
    considerations:
      'Costing and inventory valuation controls, multi-plant GST input tax credit reconciliation, fixed asset capitalisation, and statutory CARO reporting.',
    frameworks: 'CARO 2020 · Ind AS 2 · GST ITC Reconciliation',
    glyph: (
      <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
        <path d="M5 29 V15 L14 20 V15 L23 20 V10 H31 V29 Z" stroke="currentColor" strokeWidth="1.2" />
        <line x1="9" y1="24" x2="27" y2="24" stroke="#9E7E43" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    index: '02',
    name: 'Banking & Financial Services',
    shortLabel: 'BFSI',
    angleDeg: -45,
    considerations:
      'Internal control reviews, Ind AS financial instrument recognition, income recognition and provisioning norms, and regulatory compliance monitoring.',
    frameworks: 'Ind AS 109 · IFCoFR · Statutory Branch Checks',
    glyph: (
      <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
        <path d="M6 13 L18 6 L30 13 Z" stroke="currentColor" strokeWidth="1.2" />
        <line x1="10" y1="13" x2="10" y2="27" stroke="currentColor" strokeWidth="1.2" />
        <line x1="18" y1="13" x2="18" y2="27" stroke="#9E7E43" strokeWidth="1.2" />
        <line x1="26" y1="13" x2="26" y2="27" stroke="currentColor" strokeWidth="1.2" />
        <line x1="6" y1="28" x2="30" y2="28" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    index: '03',
    name: 'Information Technology & Technology Services',
    shortLabel: 'IT & SaaS',
    angleDeg: 0,
    considerations:
      'Export of services zero-rated GST procedures, cross-border withholding tax and DTAA documentation, transfer pricing support, and revenue recognition.',
    frameworks: 'LUT / Exports · DTAA & 15CA/15CB · Ind AS 115',
    glyph: (
      <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
        <rect x="6" y="7" width="24" height="10" stroke="currentColor" strokeWidth="1.2" />
        <rect x="6" y="20" width="24" height="10" stroke="#9E7E43" strokeWidth="1.2" />
        <circle cx="11" cy="12" r="1.3" fill="currentColor" />
        <circle cx="11" cy="25" r="1.3" fill="#10B981" />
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
    glyph: (
      <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
        <rect x="7" y="12" width="10" height="18" stroke="currentColor" strokeWidth="1.2" />
        <rect x="17" y="7" width="12" height="23" stroke="#9E7E43" strokeWidth="1.2" />
        <line x1="20" y1="13" x2="26" y2="13" stroke="currentColor" strokeWidth="1.1" />
        <line x1="20" y1="18" x2="26" y2="18" stroke="currentColor" strokeWidth="1.1" />
      </svg>
    ),
  },
  {
    index: '05',
    name: 'Trading & Distribution',
    shortLabel: 'Distribution',
    angleDeg: 90,
    considerations:
      'Working capital cycle reviews, e-way bill and GSTR-2B reconciliation, TDS/TCS compliance on merchandise transactions, and margin variance controls.',
    frameworks: 'GSTR-2B Tie-Out · E-Way Controls · Working Capital',
    glyph: (
      <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
        <rect x="6" y="10" width="11" height="11" stroke="currentColor" strokeWidth="1.2" />
        <rect x="19" y="16" width="11" height="11" stroke="#9E7E43" strokeWidth="1.2" />
        <path d="M17 15 H24 V16" stroke="currentColor" strokeWidth="1.2" />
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
    glyph: (
      <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
        <circle cx="18" cy="18" r="11" stroke="currentColor" strokeWidth="1.2" />
        <path d="M18 7 L24 18 L18 29 L12 18 Z" stroke="#9E7E43" strokeWidth="1.2" />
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
    glyph: (
      <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
        <path d="M8 26 L15 19 L21 22 L28 10" stroke="#9E7E43" strokeWidth="1.4" />
        <circle cx="28" cy="10" r="2.2" fill="#10B981" />
        <line x1="8" y1="29" x2="28" y2="29" stroke="currentColor" strokeWidth="1.2" />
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
    glyph: (
      <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
        <rect x="7" y="7" width="22" height="22" stroke="currentColor" strokeWidth="1.2" />
        <line x1="18" y1="12" x2="18" y2="24" stroke="#9E7E43" strokeWidth="1.4" />
        <line x1="12" y1="18" x2="24" y2="18" stroke="#9E7E43" strokeWidth="1.4" />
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
        <SectionTransition index="06" label="INDUSTRIES WE SERVE" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <RevealText
              variant="word"
              text="Industry Experience & Business Understanding"
              className="font-display font-semibold text-[32px] sm:text-[42px] text-[#090D16]"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] text-[#525866] leading-relaxed">
              Accounting standards, tax regulations, and internal control priorities vary
              significantly across sectors. Explore typical regulatory considerations mapped to
              each business environment.
            </p>
          </div>
        </div>

        {/* Interactive Sector Ecosystem Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E2E4E9] bg-[#F7F7F5]/60 mb-8">
          <div className="lg:col-span-5 p-6 sm:p-8 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-[#E2E4E9] bg-white">
            <svg
              viewBox="0 0 340 300"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full max-w-[320px] h-auto"
              role="img"
              aria-label="Connected sector ecosystem mapping regulatory focus areas"
            >
              <circle cx="170" cy="150" r="108" stroke="#E2E4E9" strokeWidth="1" />
              <circle cx="170" cy="150" r="56" stroke="#9E7E43" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="3 4" />

              {INDUSTRIES.map((ind, idx) => {
                const rad = (ind.angleDeg * Math.PI) / 180;
                const nx = 170 + 108 * Math.cos(rad);
                const ny = 150 + 108 * Math.sin(rad);
                const lx = 170 + 135 * Math.cos(rad);
                const ly = 150 + 135 * Math.sin(rad);
                const isSelected = idx === selectedIndex;

                return (
                  <g
                    key={ind.index}
                    onClick={() => setSelectedIndex(idx)}
                    className="cursor-pointer"
                  >
                    <line
                      x1="170"
                      y1="150"
                      x2={nx}
                      y2={ny}
                      stroke={isSelected ? '#9E7E43' : '#090D16'}
                      strokeOpacity={isSelected ? 0.95 : 0.14}
                      strokeWidth={isSelected ? 1.8 : 1}
                    />
                    <circle
                      cx={nx}
                      cy={ny}
                      r={isSelected ? 7 : 4.5}
                      fill={isSelected ? '#090D16' : '#FFFFFF'}
                      stroke={isSelected ? '#9E7E43' : '#090D16'}
                      strokeWidth="1.4"
                    />
                    {isSelected && <circle cx={nx} cy={ny} r="2.2" fill="#10B981" />}
                    <text
                      x={lx}
                      y={ly + 3}
                      textAnchor="middle"
                      fill={isSelected ? '#090D16' : '#525866'}
                      fontSize="8.5"
                      fontWeight={isSelected ? '600' : '400'}
                      fontFamily="Geist Mono, monospace"
                    >
                      {ind.index}
                    </text>
                  </g>
                );
              })}

              {/* Center Governance Hub */}
              <circle cx="170" cy="150" r="24" fill="#090D16" />
              <circle cx="170" cy="150" r="19" stroke="#9E7E43" strokeOpacity="0.55" strokeWidth="1" />
              <text
                x="170"
                y="147"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="8"
                letterSpacing="1"
                fontFamily="Geist Mono, monospace"
              >
                SECTOR
              </text>
              <text
                x="170"
                y="158"
                textAnchor="middle"
                fill="#9E7E43"
                fontSize="8"
                letterSpacing="1"
                fontFamily="Geist Mono, monospace"
              >
                SCOPE
              </text>
            </svg>
          </div>

          <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3 border-b border-[#E2E4E9] pb-4">
                <span className="font-mono-tech text-[#9E7E43]">
                  SELECTED SECTOR · {current.index}
                </span>
                <span className="font-mono-tech text-[10px] text-[#090D16]">
                  {current.frameworks}
                </span>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-white border border-[#E2E4E9] text-[#090D16] shrink-0">
                  {current.glyph}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-[23px] sm:text-[26px] text-[#090D16]">
                    {current.name}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] text-[#525866] leading-relaxed">
                    {current.considerations}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E4E9] flex flex-wrap gap-2">
              {INDUSTRIES.map((ind, idx) => (
                <button
                  key={ind.index}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`px-3 py-1.5 font-mono-tech text-[10.5px] border transition-colors ${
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

        {/* Interactive Sector Cards Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E2E4E9]">
          {INDUSTRIES.map((ind, idx) => {
            const active = idx === selectedIndex;
            return (
              <article
                key={ind.index}
                onMouseEnter={() => setSelectedIndex(idx)}
                onClick={() => setSelectedIndex(idx)}
                className={`p-6 border-r border-b border-[#E2E4E9] cursor-pointer transition-colors flex flex-col justify-between gap-4 ${
                  active ? 'bg-[#F7F7F5]' : 'bg-white hover:bg-[#F7F7F5]/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[#090D16]">
                    <span className="font-mono-tech text-[#9E7E43]">{ind.index}</span>
                    <div className="text-[#090D16]">{ind.glyph}</div>
                  </div>
                  <h3 className="mt-3 font-display font-medium text-[18.5px] text-[#090D16] leading-snug">
                    {ind.name}
                  </h3>
                </div>
                <p className="text-[13px] text-[#525866] leading-relaxed">{ind.considerations}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
