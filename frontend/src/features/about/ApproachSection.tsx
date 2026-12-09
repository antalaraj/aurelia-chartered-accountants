import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RevealText } from '../../components/animations/RevealText';
import { FadeUp } from '../../components/animations/FadeUp';
import { prefersReducedMotion, prepareSvgStrokes } from '../../components/animations/svgUtils';

gsap.registerPlugin(ScrollTrigger);

interface ApproachStage {
  number: string;
  beat: string;
  title: string;
  description: string;
  focusPoints: string[];
  renderDiagram: () => React.ReactNode;
}

const APPROACH_STAGES: ApproachStage[] = [
  {
    number: '01',
    beat: 'Understand',
    title: 'Understanding Requirements',
    description:
      'Understand the organisation, its operations, reporting requirements and engagement objectives before defining technical scope.',
    focusPoints: [
      'Entity governance structure & industry dynamics',
      'Statutory deadlines and reporting obligations',
      'Engagement objectives & independence screening',
    ],
    renderDiagram: () => (
      <svg viewBox="0 0 220 150" fill="none" className="w-full max-w-[220px] h-auto" aria-hidden="true">
        <circle cx="110" cy="75" r="52" stroke="#9E7E43" strokeOpacity="0.45" strokeWidth="1.2" />
        <circle cx="110" cy="75" r="24" stroke="#090D16" strokeWidth="1.4" />
        <line x1="36" y1="75" x2="184" y2="75" stroke="#090D16" strokeOpacity="0.25" />
        <line x1="110" y1="15" x2="110" y2="135" stroke="#9E7E43" strokeOpacity="0.4" />
        <circle cx="110" cy="75" r="4" fill="#10B981" />
      </svg>
    ),
  },
  {
    number: '02',
    beat: 'Analyse',
    title: 'Planning & Assessment',
    description:
      'Define the engagement scope, calibrate risk thresholds, and establish a disciplined execution timeline.',
    focusPoints: [
      'Risk identification across accounting and tax streams',
      'Materiality calibration & sampling design',
      'Clear engagement letter & milestone charter',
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
    number: '03',
    beat: 'Execute & Review',
    title: 'Execution & Review',
    description:
      'Carry out substantive and analytical procedures with thorough documentation and senior technical oversight.',
    focusPoints: [
      'Workpaper verification against statutory records',
      'Cross-portal tax & compliance reconciliation',
      'Layered technical quality review',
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
    beat: 'Advise & Report',
    title: 'Communication & Reporting',
    description:
      'Communicate relevant observations, statutory conclusions, and formal deliverables clearly to management and boards.',
    focusPoints: [
      'Structured management letter & findings summary',
      'Signed statutory reports & compliance packs',
      'Ongoing remedial governance dialogue',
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
            <FadeUp y={10} duration={0.55}>
              <span className="font-mono-tech text-[#9E7E43]">
                04 // OUR PROFESSIONAL APPROACH
              </span>
            </FadeUp>
            <RevealText
              variant="word"
              text="How We Approach Every Engagement"
              className="mt-3 font-display font-semibold text-[34px] sm:text-[46px] text-[#090D16] leading-[1.06]"
            />
          </div>
          <FadeUp y={16} delay={0.1} className="lg:col-span-5">
            <p className="text-[14.5px] text-[#525866] leading-relaxed">
              While every assignment is tailored to client context, statutory obligations, and scale,
              our practice follows a disciplined four-beat progression from scoping to reporting.
            </p>
          </FadeUp>
        </div>

        {/* Continuous Horizontal SVG Pathway Selector */}
        <div className="relative pt-4">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 16"
            preserveAspectRatio="none"
            className="hidden lg:block w-full h-4 mb-5"
          >
            <line x1="0" y1="8" x2="1200" y2="8" stroke="#E2E4E9" strokeWidth="1" />
            <line ref={trackRef} x1="0" y1="8" x2="1200" y2="8" stroke="#9E7E43" strokeWidth="1.5" />
          </svg>

          <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#E2E4E9] divide-x divide-y lg:divide-y-0 divide-[#E2E4E9] bg-[#F7F7F5]/65">
            {APPROACH_STAGES.map((stage, idx) => {
              const selected = idx === activeStage;
              return (
                <button
                  key={stage.number}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  onMouseEnter={() => setActiveStage(idx)}
                  className={`text-left px-5 py-4 transition-colors flex items-center justify-between gap-2 ${
                    selected ? 'bg-[#090D16] text-white' : 'hover:bg-white text-[#090D16]'
                  }`}
                >
                  <div>
                    <span
                      className={`font-mono-tech text-[10px] block ${
                        selected ? 'text-[#9E7E43]' : 'text-[#525866]'
                      }`}
                    >
                      {stage.number} · {stage.beat.toUpperCase()}
                    </span>
                    <span className="font-display font-medium text-[15px] block mt-0.5">
                      {stage.title}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      selected ? 'bg-[#10B981]' : 'bg-[#E2E4E9]'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Asymmetric Active Stage Stage + Quick Overview List */}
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
                    STAGE {current.number} — {current.beat.toUpperCase()}
                  </span>
                  <h3 className="font-display font-semibold text-[26px] sm:text-[30px] text-[#090D16] leading-tight">
                    {current.title}
                  </h3>
                  <p className="text-[14.5px] text-[#525866] leading-relaxed">
                    {current.description}
                  </p>
                  <ul className="space-y-1.5 pt-2 border-t border-[#E2E4E9] text-[13px] text-[#090D16]">
                    {current.focusPoints.map((pt) => (
                      <li key={pt} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#9E7E43] shrink-0" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between gap-4">
            <FadeUp y={10}>
              <span className="font-mono-tech text-[#525866]">ENGAGEMENT CONTINUUM</span>
            </FadeUp>
            <div className="divide-y divide-[#E2E4E9]">
              {APPROACH_STAGES.map((stage, idx) => (
                <FadeUp
                  key={stage.number}
                  y={14}
                  delay={idx * 0.06}
                  className="py-3.5"
                >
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
                        className={`text-[14px] font-medium transition-colors ${
                          idx === activeStage
                            ? 'text-[#090D16]'
                            : 'text-[#525866] group-hover:text-[#090D16]'
                        }`}
                      >
                        {stage.title}
                      </p>
                      <p className="text-[12.5px] text-[#525866] leading-snug mt-0.5">
                        {stage.description}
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
