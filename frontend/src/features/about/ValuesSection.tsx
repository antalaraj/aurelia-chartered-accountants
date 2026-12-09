import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RevealText } from '../../components/animations/RevealText';
import { FadeUp } from '../../components/animations/FadeUp';
import { LineDraw } from '../../components/animations/LineDraw';

interface ValueItem {
  number: string;
  title: string;
  description: string;
  application: string;
  targetVertical: string;
  connectedTo: string[];
  renderArtwork: () => React.ReactNode;
}

const CORE_VALUES: ValueItem[] = [
  {
    number: '01',
    title: 'Integrity',
    description: 'Professional independence, ethical conduct and accountability.',
    application:
      'Maintained through strict conflict-of-interest screening prior to accepting any statutory audit or advisory mandate.',
    targetVertical: 'Audit & Assurance · Statutory Independence',
    connectedTo: ['Objectivity', 'Accountability'],
    renderArtwork: () => (
      <svg viewBox="0 0 180 140" fill="none" className="w-40 h-32" aria-hidden="true">
        <circle cx="90" cy="70" r="54" stroke="#9E7E43" strokeOpacity="0.45" strokeWidth="1" />
        <circle cx="90" cy="70" r="36" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" />
        <path d="M90 24 L126 70 L90 116 L54 70 Z" stroke="#FFFFFF" strokeWidth="1.4" />
        <line x1="30" y1="70" x2="150" y2="70" stroke="#9E7E43" strokeOpacity="0.6" strokeWidth="1" />
        <circle cx="90" cy="70" r="5" fill="#10B981" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Technical Excellence',
    description: 'Continuous development of professional knowledge and technical competence.',
    application:
      'Grounded in continuous review of Ind AS updates, ICAI Standards on Auditing, Income-tax Act, 2025, and GST circulars.',
    targetVertical: 'Technical Desk · Accounting & Tax Positions',
    connectedTo: ['Objectivity', 'Transparency'],
    renderArtwork: () => (
      <svg viewBox="0 0 180 140" fill="none" className="w-40 h-32" aria-hidden="true">
        <rect x="42" y="22" width="96" height="96" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1.2" />
        <line x1="42" y1="70" x2="138" y2="70" stroke="#9E7E43" strokeWidth="1.3" />
        <line x1="90" y1="22" x2="90" y2="118" stroke="#9E7E43" strokeWidth="1.3" />
        <circle cx="90" cy="70" r="24" stroke="#10B981" strokeWidth="1.4" />
        <circle cx="90" cy="70" r="3.5" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Confidentiality',
    description: 'Responsible handling of client information and professional matters.',
    application:
      'Audit workpapers, board resolutions, and tax computations remain strictly compartmentalised within authorised engagement teams.',
    targetVertical: 'Information Governance · Privileged Workpapers',
    connectedTo: ['Integrity', 'Accountability'],
    renderArtwork: () => (
      <svg viewBox="0 0 180 140" fill="none" className="w-40 h-32" aria-hidden="true">
        <rect x="46" y="34" width="88" height="72" stroke="#FFFFFF" strokeWidth="1.3" />
        <rect x="64" y="48" width="52" height="44" stroke="#9E7E43" strokeWidth="1.3" />
        <line x1="56" y1="22" x2="124" y2="22" stroke="#9E7E43" strokeWidth="1.4" />
        <circle cx="90" cy="70" r="5" fill="#10B981" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Objectivity',
    description: 'Evidence-based professional judgment and impartiality.',
    application:
      'Valuation ranges, contingent tax assessments, and audit conclusions rely on documented corroborating financial evidence.',
    targetVertical: 'Valuation & Diligence · Evidence-First',
    connectedTo: ['Integrity', 'Technical Excellence'],
    renderArtwork: () => (
      <svg viewBox="0 0 180 140" fill="none" className="w-40 h-32" aria-hidden="true">
        <line x1="36" y1="102" x2="144" y2="102" stroke="#FFFFFF" strokeWidth="1.3" />
        <line x1="90" y1="30" x2="90" y2="102" stroke="#9E7E43" strokeWidth="1.4" />
        <path d="M48 102 L68 48 L112 48 L132 102" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.2" />
        <circle cx="68" cy="48" r="4" fill="#9E7E43" />
        <circle cx="112" cy="48" r="4" fill="#10B981" />
      </svg>
    ),
  },
  {
    number: '05',
    title: 'Accountability',
    description: 'Disciplined processes and responsibility in professional engagements.',
    application:
      'Clear engagement milestone tracking from scoping walkthroughs through partner-level EQCR sign-off.',
    targetVertical: 'Partner Oversight · EQCR Checkpoint',
    connectedTo: ['Confidentiality', 'Transparency'],
    renderArtwork: () => (
      <svg viewBox="0 0 180 140" fill="none" className="w-40 h-32" aria-hidden="true">
        <rect x="44" y="88" width="92" height="20" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.2" />
        <rect x="56" y="60" width="68" height="20" stroke="#9E7E43" strokeWidth="1.3" />
        <rect x="68" y="32" width="44" height="20" stroke="#FFFFFF" strokeWidth="1.3" />
        <circle cx="90" cy="42" r="3" fill="#10B981" />
      </svg>
    ),
  },
  {
    number: '06',
    title: 'Transparency',
    description: 'Clear communication about engagement scope, responsibilities and deliverables.',
    application:
      'Structured engagement letters defining statutory scope, management responsibilities, timelines, and outputs upfront.',
    targetVertical: 'Client Charter · Scope Clarity',
    connectedTo: ['Technical Excellence', 'Accountability'],
    renderArtwork: () => (
      <svg viewBox="0 0 180 140" fill="none" className="w-40 h-32" aria-hidden="true">
        <circle cx="72" cy="70" r="34" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.3" />
        <circle cx="108" cy="70" r="34" stroke="#9E7E43" strokeWidth="1.3" />
        <circle cx="90" cy="70" r="5" fill="#10B981" />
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
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-16">
        {/* Asymmetric Manifesto Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <FadeUp y={10} duration={0.55}>
              <span className="font-mono-tech text-[#9E7E43]">
                03 // PRACTICE PRINCIPLES
              </span>
            </FadeUp>
            <RevealText
              variant="word"
              text="Vision, Mission & Core Values"
              className="mt-3 font-display font-semibold text-[34px] sm:text-[46px] text-[#090D16] leading-[1.06]"
            />
          </div>
          <FadeUp y={16} delay={0.1} className="lg:col-span-5">
            <p className="text-[14.5px] text-[#525866] leading-relaxed">
              Six foundational ethical principles operating as an interconnected standard across every
              audit, taxation, and financial advisory engagement.
            </p>
          </FadeUp>
        </div>

        {/* Asymmetric Editorial Vision & Mission Statement Band */}
        <div className="bg-white border border-[#E2E4E9] p-8 sm:p-12 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <FadeUp y={14} className="lg:col-span-3">
              <span className="font-mono-tech text-[#9E7E43] block">OUR VISION</span>
              <span className="mt-1 text-[12px] text-[#525866] block">
                Long-Term Institutional Purpose
              </span>
            </FadeUp>
            <FadeUp y={18} delay={0.08} className="lg:col-span-9">
              <p className="font-display text-[23px] sm:text-[30px] font-medium text-[#090D16] leading-[1.26] tracking-[-0.025em]">
                &ldquo;To contribute to a business environment where informed financial decisions,
                sound governance and professional accountability support sustainable growth.&rdquo;
              </p>
            </FadeUp>
          </div>

          <LineDraw />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <FadeUp y={14} delay={0.06} className="lg:col-span-3">
              <span className="font-mono-tech text-[#9E7E43] block">OUR MISSION</span>
              <span className="mt-1 text-[12px] text-[#525866] block">
                Technical Execution Standard
              </span>
            </FadeUp>
            <FadeUp y={18} delay={0.14} className="lg:col-span-9">
              <p className="font-display text-[20px] sm:text-[24px] font-normal text-[#090D16]/90 leading-[1.35] tracking-[-0.02em]">
                &ldquo;To provide structured accounting, assurance, taxation and advisory services
                through technical diligence, professional responsibility and a clear understanding
                of client requirements.&rdquo;
              </p>
            </FadeUp>
          </div>
        </div>

        {/* Connected Index Rail + Obsidian Principle Showcase (Replaces 6-card grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E2E4E9] bg-white">
          {/* Left 5 cols: Architectural Typographic Index Selector */}
          <div className="lg:col-span-5 divide-y divide-[#E2E4E9] border-b lg:border-b-0 lg:border-r border-[#E2E4E9]">
            <div className="px-6 py-4 bg-[#F7F7F5] flex items-center justify-between">
              <span className="font-mono-tech text-[#525866]">OUR VALUES</span>
              <span className="font-mono-tech text-[10px] text-[#9E7E43]">01 — 06</span>
            </div>

            {CORE_VALUES.map((val, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={val.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`w-full text-left px-6 py-5 transition-colors flex items-center justify-between gap-4 border-l-2 focus-visible:outline-2 focus-visible:outline-[#9E7E43] ${
                    isActive
                      ? 'bg-[#F7F7F5] border-l-[#9E7E43]'
                      : 'bg-white border-l-transparent hover:bg-[#F7F7F5]/60'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`font-mono-tech mt-1 ${
                        isActive ? 'text-[#9E7E43]' : 'text-[#525866]'
                      }`}
                    >
                      {val.number}
                    </span>
                    <div>
                      <h3 className="font-display font-medium text-[19px] text-[#090D16]">
                        {val.title}
                      </h3>
                      <p className="mt-1 text-[13px] text-[#525866] leading-snug">
                        {val.description}
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                      isActive ? 'bg-[#10B981]' : 'bg-[#E2E4E9]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right 7 cols: Obsidian Bespoke SVG Stage & Interconnected Practice Panel */}
          <div className="lg:col-span-7 bg-[#090D16] text-white p-8 sm:p-11 flex flex-col justify-between gap-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono-tech text-[#9E7E43]">
                ACTIVE PRINCIPLE · {current.number}
              </span>
              <span className="font-mono-tech text-[10px] text-[#10B981]">
                CONNECTED ETHICAL STANDARD
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.number}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-center"
              >
                <div className="sm:col-span-5 flex items-center justify-center p-4 border border-white/10 bg-white/[0.02]">
                  {current.renderArtwork()}
                </div>

                <div className="sm:col-span-7 space-y-4">
                  <h3 className="font-display text-[30px] sm:text-[34px] font-semibold text-white leading-none">
                    {current.title}
                  </h3>
                  <p className="text-[15px] text-white/80 leading-relaxed">
                    {current.application}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-2">
                    <span className="font-mono-tech text-[10px] text-white/50">INTERLINKS:</span>
                    {current.connectedTo.map((peer) => (
                      <span
                        key={peer}
                        className="font-mono-tech text-[10px] px-2.5 py-1 border border-white/15 text-[#9E7E43]"
                      >
                        {peer}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-mono-tech text-[10px] text-white/50 block">
                  PRACTICE APPLICATION
                </span>
                <p className="font-mono-tech text-[#9E7E43] text-[11px] mt-0.5">
                  {current.targetVertical}
                </p>
              </div>
              <span className="font-mono-tech text-[10px] text-white/50">
                GOVERNANCE FOUNDATION
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
