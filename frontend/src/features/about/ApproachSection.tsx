import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RevealText } from '../../components/animations/RevealText';
import { FadeUp } from '../../components/animations/FadeUp';
import { SectionTransition } from '../../components/animations/SectionTransition';
import { prefersReducedMotion, prepareSvgStrokes } from '../../components/animations/svgUtils';

gsap.registerPlugin(ScrollTrigger);

interface ApproachStage {
  number: string;
  stepName: string;
  title: string;
  description: string;
  activities: string[];
  renderDiagram: () => React.ReactNode;
}

const APPROACH_STAGES: ApproachStage[] = [
  {
    number: '01',
    stepName: 'Initial Discussion',
    title: 'Initial Discussion & Scope Clarification',
    description:
      'Review the entity structure, business activity, prior filings, and specific compliance or audit questions raised in the initial enquiry.',
    activities: [
      'Clarify whether the requirement is statutory audit, tax filing, GST review, or advisory',
      'Identify applicable statutes (Companies Act, Income-tax Act, CGST Act, or FEMA)',
      'General enquiries at this stage do not constitute formal professional advice',
    ],
    renderDiagram: () => (
      <svg viewBox="0 0 220 150" fill="none" className="w-full max-w-[220px] h-auto" aria-hidden="true">
        <circle cx="110" cy="75" r="52" stroke="#9E7E43" strokeOpacity="0.45" strokeWidth="1.2" />
        <circle cx="110" cy="75" r="24" stroke="#090D16" strokeWidth="1.4" />
        <line x1="36" y1="75" x2="184" y2="75" stroke="#090D16" strokeOpacity="0.25" />
        <circle cx="110" cy="75" r="4" fill="#10B981" />
      </svg>
    ),
  },
  {
    number: '02',
    stepName: 'Information List',
    title: 'Information & Documentation Requirements',
    description:
      'Outline the accounting trial balances, bank statements, portal reconciliations, and prior-year reports needed to evaluate and size the assignment.',
    activities: [
      'List ledgers, GST returns, TRACES data, or incorporation files required',
      'Verify software exports and schedule readiness with finance personnel',
      'Identify missing third-party confirmations or unadjusted balances upfront',
    ],
    renderDiagram: () => (
      <svg viewBox="0 0 220 150" fill="none" className="w-full max-w-[220px] h-auto" aria-hidden="true">
        <rect x="38" y="24" width="144" height="102" fill="#FFFFFF" stroke="#E2E4E9" />
        <line x1="58" y1="50" x2="162" y2="50" stroke="#090D16" strokeWidth="1.4" />
        <line x1="58" y1="74" x2="148" y2="74" stroke="#9E7E43" strokeWidth="1.4" />
        <line x1="58" y1="98" x2="132" y2="98" stroke="#090D16" strokeOpacity="0.3" />
      </svg>
    ),
  },
  {
    number: '03',
    stepName: 'Acceptance',
    title: 'Engagement Acceptance & Terms',
    description:
      'Complete ethical and independence checks, confirm professional fee terms, and execute a formal engagement letter before work commences.',
    activities: [
      'Complete conflict-of-interest and independence screening',
      'Document scope, management responsibilities, and fee basis in writing',
      'Professional advice or filing responsibility starts strictly after formal acceptance',
    ],
    renderDiagram: () => (
      <svg viewBox="0 0 220 150" fill="none" className="w-full max-w-[220px] h-auto" aria-hidden="true">
        <rect x="44" y="26" width="84" height="96" fill="#FFFFFF" stroke="#090D16" strokeOpacity="0.25" />
        <rect x="92" y="34" width="84" height="92" fill="#F7F7F5" stroke="#9E7E43" strokeWidth="1.4" />
        <path d="M116 78 L128 90 L152 64" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: '04',
    stepName: 'Execution',
    title: 'Review, Verification & Execution',
    description:
      'Examine underlying books, perform GST/26AS reconciliations or sample vouching, prepare workings, and complete partner technical review.',
    activities: [
      'Cross-verify books against bank records, GSTR-2B, Form 26AS, and AIS',
      'Test material transactions, provisions, and statutory disclosures',
      'Document observations for senior partner review before drafting outputs',
    ],
    renderDiagram: () => (
      <svg viewBox="0 0 220 150" fill="none" className="w-full max-w-[220px] h-auto" aria-hidden="true">
        <rect x="34" y="25" width="152" height="100" fill="#FFFFFF" stroke="#E2E4E9" />
        <path d="M52 104 L88 68 L126 84 L168 42" stroke="#9E7E43" strokeWidth="1.8" />
        <circle cx="88" cy="68" r="4" fill="#090D16" />
        <circle cx="168" cy="42" r="4.5" fill="#10B981" />
      </svg>
    ),
  },
  {
    number: '05',
    stepName: 'Deliverables',
    title: 'Communication of Findings & Deliverables',
    description:
      'Discuss draft observations with management, finalise statutory reports, tax computations, or return filings, and issue partner-signed deliverables.',
    activities: [
      'Walk management through control gaps or tax adjustments in draft stage',
      'Issue final signed audit reports or submit client-approved statutory filings',
      'Retain indexed working papers and portal acknowledgements',
    ],
    renderDiagram: () => (
      <svg viewBox="0 0 220 150" fill="none" className="w-full max-w-[220px] h-auto" aria-hidden="true">
        <line x1="36" y1="116" x2="184" y2="116" stroke="#090D16" strokeWidth="1.3" />
        <rect x="58" y="76" width="20" height="40" stroke="#9E7E43" strokeWidth="1.3" />
        <rect x="100" y="54" width="20" height="62" stroke="#090D16" strokeWidth="1.3" />
        <rect x="142" y="34" width="20" height="82" fill="#090D16" />
        <circle cx="152" cy="34" r="3.5" fill="#10B981" />
      </svg>
    ),
  },
  {
    number: '06',
    stepName: 'Follow-Up',
    title: 'Follow-Up & Ongoing Compliance',
    description:
      'Address post-filing notices or management action items and schedule upcoming periodic compliance obligations where retained.',
    activities: [
      'Track resolution of control recommendations from prior audits',
      'Assist with post-filing queries or assessment notices under scope',
      'Update recurring compliance schedules when business rules change',
    ],
    renderDiagram: () => (
      <svg viewBox="0 0 220 150" fill="none" className="w-full max-w-[220px] h-auto" aria-hidden="true">
        <circle cx="110" cy="75" r="46" stroke="#9E7E43" strokeDasharray="4 4" strokeWidth="1.4" />
        <path d="M84 75 H136 M110 49 V101" stroke="#090D16" strokeWidth="1.3" />
        <circle cx="156" cy="75" r="4" fill="#10B981" />
      </svg>
    ),
  },
];

export const ApproachSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<SVGLineElement | null>(null);
  const [activeStage, setActiveStage] = useState(0);
  const current = APPROACH_STAGES[activeStage];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      prepareSvgStrokes([trackRef.current]);
      gsap.to(trackRef.current, {
        strokeDashoffset: 0,
        duration: 1.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="approach"
      ref={sectionRef}
      className="py-20 sm:py-28 bg-white border-b border-[#E2E4E9]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <SectionTransition index="04" label="Engagement Process" variant="eyebrow" />
            <RevealText
              variant="word"
              text="How Engagements Are Managed"
              className="mt-1 font-display font-semibold text-[34px] sm:text-[46px] text-[#090D16] leading-[1.06]"
            />
          </div>
          <FadeUp y={16} delay={0.1} className="lg:col-span-5">
            <p className="text-[14.5px] text-[#525866] leading-relaxed">
              An initial website enquiry helps clarify requirements only. Formal professional advice
              and statutory filings begin strictly after conflict checks, written scoping, and
              engagement acceptance.
            </p>
          </FadeUp>
        </div>

        {/* Interactive Stage Selector */}
        <div className="relative pt-2">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 16"
            preserveAspectRatio="none"
            className="hidden lg:block w-full h-4 mb-4"
          >
            <line x1="0" y1="8" x2="1200" y2="8" stroke="#E2E4E9" strokeWidth="1" />
            <line ref={trackRef} x1="0" y1="8" x2="1200" y2="8" stroke="#9E7E43" strokeWidth="1.5" />
          </svg>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border border-[#E2E4E9] divide-x divide-y lg:divide-y-0 divide-[#E2E4E9] bg-[#F7F7F5]/65">
            {APPROACH_STAGES.map((stage, idx) => {
              const selected = idx === activeStage;
              return (
                <button
                  key={stage.number}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  onMouseEnter={() => setActiveStage(idx)}
                  className={`text-left px-4 py-3.5 transition-colors flex items-start justify-between gap-2 ${
                    selected ? 'bg-[#090D16] text-white' : 'hover:bg-white text-[#090D16]'
                  }`}
                >
                  <div>
                    <span
                      className={`font-mono-tech text-[10px] block ${
                        selected ? 'text-[#9E7E43]' : 'text-[#525866]'
                      }`}
                    >
                      {stage.number} · {stage.stepName}
                    </span>
                    <span className="font-display font-medium text-[13.5px] block mt-1 leading-snug">
                      {stage.title}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`w-1.5 h-1.5 rounded-full shrink-0 mt-1 ${
                      selected ? 'bg-[#10B981]' : 'bg-[#E2E4E9]'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Detail + Process Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#E2E4E9] bg-[#F7F7F5]/45">
          <div className="lg:col-span-7 p-8 sm:p-11 border-b lg:border-b-0 lg:border-r border-[#E2E4E9] bg-white">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.number}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-center"
              >
                <div className="sm:col-span-5 flex items-center justify-center p-5 border border-[#E2E4E9] bg-[#F7F7F5]">
                  {current.renderDiagram()}
                </div>

                <div className="sm:col-span-7 space-y-4">
                  <span className="font-mono-tech text-[#9E7E43]">
                    Step {current.number} — {current.stepName}
                  </span>
                  <h3 className="font-display font-semibold text-[24px] sm:text-[28px] text-[#090D16] leading-tight">
                    {current.title}
                  </h3>
                  <p className="text-[14.5px] text-[#525866] leading-relaxed">
                    {current.description}
                  </p>
                  <ul className="space-y-1.5 pt-2 border-t border-[#E2E4E9] text-[13px] text-[#090D16]">
                    {current.activities.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-[#9E7E43] shrink-0 mt-1.5" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-5 p-7 sm:p-8 flex flex-col justify-between gap-3">
            <FadeUp y={10}>
              <span className="font-mono-tech text-[#525866]">Six-Stage Sequence</span>
            </FadeUp>
            <div className="divide-y divide-[#E2E4E9]">
              {APPROACH_STAGES.map((stage, idx) => (
                <FadeUp key={stage.number} y={12} delay={idx * 0.04} className="py-2.5">
                  <div
                    onClick={() => setActiveStage(idx)}
                    className="cursor-pointer flex items-start gap-3 group"
                  >
                    <span
                      className={`font-mono-tech mt-0.5 ${
                        idx === activeStage ? 'text-[#9E7E43]' : 'text-[#525866]'
                      }`}
                    >
                      {stage.number}
                    </span>
                    <div>
                      <p
                        className={`text-[13.5px] font-medium transition-colors ${
                          idx === activeStage
                            ? 'text-[#090D16]'
                            : 'text-[#525866] group-hover:text-[#090D16]'
                        }`}
                      >
                        {stage.title}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
