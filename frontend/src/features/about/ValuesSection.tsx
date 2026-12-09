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
  targetArea: string;
  renderArtwork: () => React.ReactNode;
}

const CORE_VALUES: ValueItem[] = [
  {
    number: '01',
    title: 'Integrity',
    description: 'Independent judgment, conflict screening, and honest reporting.',
    application:
      'Before accepting any audit or attestation assignment, we check for financial or personal relationships that could compromise independent professional judgment.',
    targetArea: 'Audit & Assurance Assignments',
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
    title: 'Technical Competence',
    description: 'Keeping work aligned with current Indian statutes and accounting standards.',
    application:
      'Accounting opinions, tax positions, and regulatory filings are checked against prevailing Companies Act rules, Ind AS, Income-tax Act, 2025 provisions, and GST circulars.',
    targetArea: 'Accounting, Tax & Compliance Work',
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
    description: 'Restricted internal access to client ledgers, tax records, and board files.',
    application:
      'Financial statements, bank reconciliations, assessment papers, and commercial terms are accessed only by assigned engagement staff and supervising partners.',
    targetArea: 'Client Records & Working Papers',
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
    description: 'Conclusions backed by underlying invoices, ledgers, and third-party confirmations.',
    application:
      'Audit observations, due diligence adjustments, and valuation ranges are documented strictly from verifiable accounting data rather than management estimates alone.',
    targetArea: 'Verification & Due Diligence',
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
    description: 'Defined partner supervision and timely escalation of compliance gaps.',
    application:
      'Every filing calendar and audit schedule has a named engagement lead tracking document receipt, reconciliation issues, and statutory deadlines.',
    targetArea: 'Partner Sign-Off & Filing Schedules',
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
    description: 'Upfront agreement on scope, fee basis, and realistic statutory timelines.',
    application:
      'Clients receive clear written terms explaining what work is included, what records must be provided by management, and where third-party experts or Registered Valuers apply.',
    targetArea: 'Engagement Terms & Fee Clarity',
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <FadeUp y={10} duration={0.55}>
              <span className="font-mono-tech text-[#9E7E43]">
                03 // DIRECTION &amp; STANDARDS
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
              The professional principles guiding audit independence, confidential handling of
              client records, and engagement management.
            </p>
          </FadeUp>
        </div>

        {/* Vision & Mission Band */}
        <div className="bg-white border border-[#E2E4E9] p-8 sm:p-12 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <FadeUp y={14} className="lg:col-span-3">
              <span className="font-mono-tech text-[#9E7E43] block">OUR VISION</span>
            </FadeUp>
            <FadeUp y={18} delay={0.08} className="lg:col-span-9">
              <p className="font-display text-[23px] sm:text-[29px] font-medium text-[#090D16] leading-[1.28] tracking-[-0.02em]">
                &ldquo;To support sound financial reporting, statutory compliance, and informed
                business decisions through dependable accounting and advisory work.&rdquo;
              </p>
            </FadeUp>
          </div>

          <LineDraw />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <FadeUp y={14} delay={0.06} className="lg:col-span-3">
              <span className="font-mono-tech text-[#9E7E43] block">OUR MISSION</span>
            </FadeUp>
            <FadeUp y={18} delay={0.14} className="lg:col-span-9">
              <p className="font-display text-[20px] sm:text-[23px] font-normal text-[#090D16]/90 leading-[1.38] tracking-[-0.015em]">
                &ldquo;To carry out audit, taxation, and compliance engagements with technical
                care, clear documentation, and direct communication tailored to each client&rsquo;s
                requirements.&rdquo;
              </p>
            </FadeUp>
          </div>
        </div>

        {/* Index Rail + Active Value Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E2E4E9] bg-white">
          <div className="lg:col-span-5 divide-y divide-[#E2E4E9] border-b lg:border-b-0 lg:border-r border-[#E2E4E9]">
            <div className="px-6 py-4 bg-[#F7F7F5] flex items-center justify-between">
              <span className="font-mono-tech text-[#525866]">PROFESSIONAL VALUES</span>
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

          <div className="lg:col-span-7 bg-[#090D16] text-white p-8 sm:p-11 flex flex-col justify-between gap-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono-tech text-[#9E7E43]">
                PRACTICE PRINCIPLE · {current.number}
              </span>
              <span className="font-mono-tech text-[10px] text-white/60">
                {current.targetArea}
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
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="pt-5 border-t border-white/10 text-[12px] text-white/60">
              Guided by the Code of Ethics and Statements on Standard Auditing Practices issued by
              ICAI.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
