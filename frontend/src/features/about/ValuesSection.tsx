import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RevealText } from '../../components/animations/RevealText';
import { SectionTransition } from '../../components/animations/SectionTransition';

interface ValueItem {
  number: string;
  title: string;
  description: string;
  application: string;
  targetVertical: string;
  renderSvg: (active: boolean) => React.ReactNode;
}

const CORE_VALUES: ValueItem[] = [
  {
    number: '01',
    title: 'Integrity',
    description: 'Professional independence, ethical conduct and accountability.',
    application:
      'Maintained through strict conflict-of-interest screening prior to accepting any audit or advisory mandate.',
    targetVertical: 'Audit & Assurance · Statutory Independence',
    renderSvg: (active) => (
      <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
        <circle
          cx="32"
          cy="32"
          r="24"
          stroke={active ? '#9E7E43' : '#090D16'}
          strokeOpacity={active ? 0.9 : 0.25}
          strokeWidth="1.2"
        />
        <path
          d="M32 14 L46 32 L32 50 L18 32 Z"
          stroke="#090D16"
          strokeWidth="1.3"
        />
        <circle cx="32" cy="32" r="4" fill={active ? '#9E7E43' : '#090D16'} />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Technical Excellence',
    description: 'Continuous development of professional knowledge and technical competence.',
    application:
      'Rooted in up-to-date review of Ind AS updates, ICAI Standards on Auditing, Direct Tax laws, and GST circulars.',
    targetVertical: 'Technical Desk · Accounting & Tax Positions',
    renderSvg: (active) => (
      <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
        <rect
          x="12"
          y="12"
          width="40"
          height="40"
          stroke="#090D16"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
        <line x1="12" y1="32" x2="52" y2="32" stroke="#9E7E43" strokeWidth="1.3" />
        <line x1="32" y1="12" x2="32" y2="52" stroke="#9E7E43" strokeWidth="1.3" />
        <circle
          cx="32"
          cy="32"
          r="11"
          stroke={active ? '#10B981' : '#090D16'}
          strokeWidth="1.3"
        />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Confidentiality',
    description: 'Responsible handling of client information and professional matters.',
    application:
      'Workpapers, board records, and financial schedules remain compartmentalised on need-to-know engagement rosters.',
    targetVertical: 'Data Governance · Privileged Workpapers',
    renderSvg: (active) => (
      <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
        <rect
          x="16"
          y="20"
          width="32"
          height="28"
          stroke="#090D16"
          strokeWidth="1.3"
        />
        <rect
          x="23"
          y="27"
          width="18"
          height="14"
          stroke={active ? '#9E7E43' : '#525866'}
          strokeWidth="1.2"
        />
        <circle cx="32" cy="34" r="2.5" fill={active ? '#9E7E43' : '#090D16'} />
        <line x1="20" y1="14" x2="44" y2="14" stroke="#9E7E43" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Objectivity',
    description: 'Evidence-based professional judgment and impartiality.',
    application:
      'Valuation assumptions, tax exposures, and audit qualifications are anchored in verifiable corroborating documentation.',
    targetVertical: 'Valuation & Diligence · Evidence-First',
    renderSvg: (active) => (
      <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
        <line x1="12" y1="42" x2="52" y2="42" stroke="#090D16" strokeWidth="1.3" />
        <line x1="32" y1="16" x2="32" y2="42" stroke="#9E7E43" strokeWidth="1.3" />
        <path
          d="M16 42 L24 22 L40 22 L48 42"
          stroke={active ? '#090D16' : '#525866'}
          strokeWidth="1.2"
        />
        <circle cx="32" cy="22" r="3" fill={active ? '#9E7E43' : '#090D16'} />
      </svg>
    ),
  },
  {
    number: '05',
    title: 'Accountability',
    description: 'Disciplined processes and responsibility in professional engagements.',
    application:
      'Clear engagement milestone ownership from initial trial balance walkthroughs through final partner sign-off.',
    targetVertical: 'Partner Oversight · EQCR Checkpoint',
    renderSvg: (active) => (
      <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
        <rect x="14" y="38" width="36" height="10" stroke="#090D16" strokeWidth="1.2" />
        <rect
          x="19"
          y="26"
          width="26"
          height="10"
          stroke={active ? '#9E7E43' : '#525866'}
          strokeWidth="1.2"
        />
        <rect x="24" y="14" width="16" height="10" stroke="#090D16" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    number: '06',
    title: 'Transparency',
    description: 'Clear communication about engagement scope, responsibilities and deliverables.',
    application:
      'Defined engagement letters setting out scope boundaries, statutory duties, management responsibilities, and outputs.',
    targetVertical: 'Client Charter · Clear Engagement Scope',
    renderSvg: (active) => (
      <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
        <circle cx="26" cy="32" r="14" stroke="#090D16" strokeWidth="1.3" />
        <circle
          cx="38"
          cy="32"
          r="14"
          stroke={active ? '#9E7E43' : '#525866'}
          strokeWidth="1.3"
        />
        <circle cx="32" cy="32" r="2.5" fill="#10B981" />
      </svg>
    ),
  },
];

export const ValuesSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = CORE_VALUES[activeIndex];

  return (
    <section
      id="values"
      className="py-20 sm:py-28 bg-[#F7F7F5] border-b border-[#E2E4E9]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-14">
        <div>
          <SectionTransition index="03" label="INSTITUTIONAL PRINCIPLES" />
          <RevealText
            variant="word"
            text="Vision, Mission & Core Values"
            className="font-display font-semibold text-[32px] sm:text-[42px] text-[#090D16]"
          />
        </div>

        {/* Vision & Mission Architectural Diptych */}
        <div className="grid grid-cols-1 md:grid-cols-2 border border-[#E2E4E9] bg-white divide-y md:divide-y-0 md:divide-x divide-[#E2E4E9]">
          <div className="p-8 sm:p-10 space-y-4 relative overflow-hidden">
            <span className="font-mono-tech text-[#9E7E43]">01 // OUR VISION</span>
            <p className="font-display text-[21px] sm:text-[24px] font-medium text-[#090D16] leading-[1.34] tracking-[-0.02em]">
              &ldquo;To contribute to a business environment where informed financial decisions, sound
              governance and professional accountability support sustainable growth.&rdquo;
            </p>
            <div className="pt-2 flex items-center gap-2 font-mono-tech text-[10px] text-[#525866]">
              <span className="w-6 h-px bg-[#9E7E43]" aria-hidden="true" />
              <span>LONG-TERM INSTITUTIONAL PERSPECTIVE</span>
            </div>
          </div>

          <div className="p-8 sm:p-10 space-y-4 relative overflow-hidden">
            <span className="font-mono-tech text-[#9E7E43]">02 // OUR MISSION</span>
            <p className="font-display text-[21px] sm:text-[24px] font-medium text-[#090D16] leading-[1.34] tracking-[-0.02em]">
              &ldquo;To provide structured accounting, assurance, taxation and advisory services
              through technical diligence, professional responsibility and a clear understanding of
              client requirements.&rdquo;
            </p>
            <div className="pt-2 flex items-center gap-2 font-mono-tech text-[10px] text-[#525866]">
              <span className="w-6 h-px bg-[#9E7E43]" aria-hidden="true" />
              <span>DISCIPLINED EXECUTION &amp; TECHNICAL CLARITY</span>
            </div>
          </div>
        </div>

        {/* Connected Interactive Core Values Framework */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-tech text-[#525866]">
              OUR VALUES — CONNECTED PRACTICE FRAMEWORK
            </span>
            <span className="font-mono-tech text-[10px] text-[#9E7E43]">
              SELECT A PRINCIPLE TO INSPECT PRACTICE ALIGNMENT
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E2E4E9] bg-white">
            {/* Left 7 cols: Interactive SVG Principle Selector Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 border-b lg:border-b-0 lg:border-r border-[#E2E4E9]">
              {CORE_VALUES.map((val, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={val.number}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`text-left p-6 border-b sm:border-r border-[#E2E4E9] transition-colors flex flex-col justify-between gap-4 focus-visible:outline-2 focus-visible:outline-[#9E7E43] ${
                      isActive ? 'bg-[#F7F7F5]' : 'bg-white hover:bg-[#F7F7F5]/60'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 w-full">
                      <span
                        className={`font-mono-tech ${
                          isActive ? 'text-[#9E7E43]' : 'text-[#525866]'
                        }`}
                      >
                        {val.number}
                      </span>
                      <div className="transition-transform duration-300 ease-editorial">
                        {val.renderSvg(isActive)}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-display font-medium text-[19px] text-[#090D16] flex items-center gap-2">
                        <span>{val.title}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-[#10B981]"
                          />
                        )}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] text-[#525866] leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right 5 cols: Active Principle Deep-Dive & Geometric Convergence Panel */}
            <div className="lg:col-span-5 bg-[#090D16] text-white p-8 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-mono-tech text-[#9E7E43]">
                    ACTIVE PRINCIPLE · {current.number}
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#10B981]">
                    ETHICAL STANDARD
                  </span>
                </div>

                {/* Connected Hub SVG showing how value links to engagement delivery */}
                <svg
                  viewBox="0 0 360 130"
                  fill="none"
                  className="w-full h-auto my-2"
                  aria-hidden="true"
                >
                  <line
                    x1="28"
                    y1="65"
                    x2="332"
                    y2="65"
                    stroke="#FFFFFF"
                    strokeOpacity="0.14"
                    strokeWidth="1"
                  />
                  {CORE_VALUES.map((item, idx) => {
                    const cx = 42 + idx * 55;
                    const isSelected = idx === activeIndex;
                    return (
                      <g key={item.number}>
                        <line
                          x1={cx}
                          y1="65"
                          x2="180"
                          y2="18"
                          stroke={isSelected ? '#9E7E43' : '#FFFFFF'}
                          strokeOpacity={isSelected ? 0.9 : 0.14}
                          strokeWidth={isSelected ? 1.5 : 1}
                        />
                        <circle
                          cx={cx}
                          cy="65"
                          r={isSelected ? 6 : 3.5}
                          fill={isSelected ? '#9E7E43' : '#090D16'}
                          stroke={isSelected ? '#FFFFFF' : '#525866'}
                          strokeWidth="1.2"
                        />
                        <text
                          x={cx}
                          y="92"
                          textAnchor="middle"
                          fill={isSelected ? '#FFFFFF' : '#8A93A5'}
                          fontSize="8.5"
                          fontFamily="Geist Mono, monospace"
                        >
                          {item.number}
                        </text>
                      </g>
                    );
                  })}
                  <rect
                    x="128"
                    y="6"
                    width="104"
                    height="22"
                    fill="#101726"
                    stroke="#9E7E43"
                    strokeOpacity="0.7"
                    strokeWidth="1"
                  />
                  <text
                    x="180"
                    y="20"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="8.5"
                    letterSpacing="1.2"
                    fontFamily="Geist Mono, monospace"
                  >
                    ENGAGEMENT QUALITY
                  </text>
                </svg>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.number}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-3"
                  >
                    <h3 className="font-display text-[26px] font-semibold text-white">
                      {current.title}
                    </h3>
                    <p className="text-[14.5px] text-white/80 leading-relaxed">
                      {current.application}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="pt-5 border-t border-white/10 space-y-1">
                <span className="font-mono-tech text-[10px] text-white/50 block">
                  PRACTICE APPLICATION
                </span>
                <p className="font-mono-tech text-[#9E7E43] text-[11px]">
                  {current.targetVertical}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
