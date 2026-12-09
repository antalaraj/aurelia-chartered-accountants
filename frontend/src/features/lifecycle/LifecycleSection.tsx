import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RevealText } from '../../components/animations/RevealText';
import { SectionTransition } from '../../components/animations/SectionTransition';
import { prefersReducedMotion, prepareSvgStrokes } from '../../components/animations/svgUtils';

gsap.registerPlugin(ScrollTrigger);

const LIFECYCLE_STAGES = [
  {
    step: '01',
    horizon: 'Formation',
    title: 'Business Establishment',
    detail:
      'Entity structure evaluations across private companies, LLPs, and subsidiaries, alongside initial MCA and tax registrations.',
  },
  {
    step: '02',
    horizon: 'Controls',
    title: 'Financial Reporting',
    detail:
      'Alignment of chart of accounts, AS / Ind AS accounting policies, and monthly management reporting packs.',
  },
  {
    step: '03',
    horizon: 'Assurance',
    title: 'Statutory Audit Requirements',
    detail:
      'Independent audit examinations under the Companies Act, 2013, CARO reporting, and IFCoFR control assessments.',
  },
  {
    step: '04',
    horizon: 'Compliance',
    title: 'Tax Compliance',
    detail:
      'Corporate tax computations, advance tax projections, TDS return filings, and monthly/annual GST reconciliations.',
  },
  {
    step: '05',
    horizon: 'Evolution',
    title: 'Corporate Restructuring',
    detail:
      'Accounting, valuation, and regulatory compliance support during capital reorganisations, amalgamations, or entity transitions.',
  },
  {
    step: '06',
    horizon: 'Transactions',
    title: 'Financial Due Diligence',
    detail:
      'Historical earnings normalisation, working capital analysis, and diligence readiness during investment or acquisition processes.',
  },
  {
    step: '07',
    horizon: 'Filings',
    title: 'Regulatory Obligations',
    detail:
      'Ongoing MCA / ROC event-based filings and RBI FEMA reporting including FC-GPR, FC-TRS, and annual FLA returns.',
  },
  {
    step: '08',
    horizon: 'Continuity',
    title: 'Ongoing Advisory Requirements',
    detail:
      'Virtual CFO oversight, board pack preparation, budget variance tracking, and periodic governance consultations.',
  },
];

export const LifecycleSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathwayRef = useRef<SVGPathElement | null>(null);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (pathwayRef.current) {
        prepareSvgStrokes([pathwayRef.current]);
        gsap.to(pathwayRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
            end: 'center center',
            scrub: 0.4,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="lifecycle"
      ref={sectionRef}
      className="py-20 sm:py-28 bg-white border-b border-[#E2E4E9]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionTransition index="08" label="CLIENT RELATIONSHIP" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <RevealText
              variant="word"
              text="Professional Support Across the Business Lifecycle"
              className="font-display font-semibold text-[32px] sm:text-[42px] text-[#090D16]"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] text-[#525866] leading-relaxed">
              As an enterprise evolves from incorporation through expansion and institutional
              governance, financial reporting and statutory obligations grow in complexity.
              Services are scoped selectively to match each stage.
            </p>
          </div>
        </div>

        {/* Continuous Scroll-Drawn SVG Business Lifecycle Pathway (Desktop) */}
        <div className="hidden lg:block mb-10 border border-[#E2E4E9] bg-[#F7F7F5]/60 p-6">
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-[#E2E4E9]">
            <span className="font-mono-tech text-[#9E7E43]">
              LIFECYCLE CONTINUUM · 01 FORMATION TO 08 INSTITUTIONAL ADVISORY
            </span>
            <span className="font-mono-tech text-[10px] text-[#525866]">
              ACTIVE STAGE: {LIFECYCLE_STAGES[activeStage].title.toUpperCase()}
            </span>
          </div>

          <svg
            viewBox="0 0 1120 110"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
            role="img"
            aria-label="Continuous 8-stage client business lifecycle progression pathway"
          >
            {/* Base track */}
            <path
              d="M55 58 C160 22, 220 92, 345 58 C470 24, 530 92, 655 58 C780 24, 860 92, 1065 58"
              stroke="#E2E4E9"
              strokeWidth="2"
            />
            {/* Scroll-drawn bronze pathway */}
            <path
              ref={pathwayRef}
              d="M55 58 C160 22, 220 92, 345 58 C470 24, 530 92, 655 58 C780 24, 860 92, 1065 58"
              stroke="#9E7E43"
              strokeWidth="2"
            />

            {LIFECYCLE_STAGES.map((stage, idx) => {
              const cx = 55 + idx * 144.2;
              const cy = idx % 2 === 0 ? 58 : idx % 4 === 1 ? 45 : 70;
              const isSelected = idx === activeStage;
              return (
                <g
                  key={stage.step}
                  onClick={() => setActiveStage(idx)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 9 : 6}
                    fill={isSelected ? '#090D16' : '#FFFFFF'}
                    stroke={isSelected ? '#9E7E43' : '#090D16'}
                    strokeWidth="1.5"
                  />
                  {isSelected && <circle cx={cx} cy={cy} r="2.8" fill="#10B981" />}
                  <text
                    x={cx}
                    y="16"
                    textAnchor="middle"
                    fill={isSelected ? '#090D16' : '#525866'}
                    fontSize="9"
                    fontWeight={isSelected ? '600' : '400'}
                    fontFamily="Geist Mono, monospace"
                  >
                    {stage.step}
                  </text>
                  <text
                    x={cx}
                    y="102"
                    textAnchor="middle"
                    fill={isSelected ? '#9E7E43' : '#525866'}
                    fontSize="8.5"
                    fontFamily="Geist Mono, monospace"
                  >
                    {stage.horizon.toUpperCase()}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* 8-Stage Matrix (Responsive Horizontal/Grid Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E2E4E9]">
          {LIFECYCLE_STAGES.map((stage, idx) => {
            const active = idx === activeStage;
            return (
              <article
                key={stage.step}
                onMouseEnter={() => setActiveStage(idx)}
                onClick={() => setActiveStage(idx)}
                className={`p-6 border-r border-b border-[#E2E4E9] cursor-pointer transition-colors flex flex-col justify-between gap-4 ${
                  active ? 'bg-[#F7F7F5]' : 'bg-white hover:bg-[#F7F7F5]/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[#9E7E43]">Stage {stage.step}</span>
                  <span
                    className={`font-mono-tech text-[10px] px-2 py-0.5 border ${
                      active
                        ? 'bg-[#090D16] text-white border-[#090D16]'
                        : 'bg-[#F7F7F5] text-[#525866] border-[#E2E4E9]'
                    }`}
                  >
                    {stage.horizon}
                  </span>
                </div>
                <div>
                  <h3 className="font-display font-medium text-[18.5px] text-[#090D16] leading-snug">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] text-[#525866] leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
