import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RevealText } from '../../components/animations/RevealText';
import { FadeUp } from '../../components/animations/FadeUp';
import { SectionTransition } from '../../components/animations/SectionTransition';
import { prefersReducedMotion } from '../../components/animations/svgUtils';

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
  const spineRef = useRef<HTMLDivElement | null>(null);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 65%',
              end: 'bottom 80%',
              scrub: 0.35,
            },
          }
        );
      }

      const nodes = gsap.utils.toArray<HTMLElement>('.lifecycle-node');
      nodes.forEach((node, idx) => {
        ScrollTrigger.create({
          trigger: node,
          start: 'top 65%',
          end: 'bottom 45%',
          onEnter: () => setActiveStage(idx),
          onEnterBack: () => setActiveStage(idx),
        });
      });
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
        <SectionTransition index="08" label="CLIENT RELATIONSHIP" variant="eyebrow" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-16">
          <div className="lg:col-span-7">
            <RevealText
              variant="word"
              text="Professional Support Across the Business Lifecycle"
              className="font-display font-semibold text-[34px] sm:text-[46px] text-[#090D16] leading-[1.06]"
            />
          </div>
          <FadeUp y={16} delay={0.1} className="lg:col-span-5">
            <p className="text-[14.5px] text-[#525866] leading-relaxed">
              As an enterprise progresses from incorporation to multi-entity governance, regulatory
              obligations expand in scope. Support is calibrated cleanly to each stage without
              unnecessary complexity.
            </p>
          </FadeUp>
        </div>

        {/* Continuous Alternating Stepped Pathway (Replaces repetitive 4x2 grid) */}
        <div className="relative">
          {/* Central Spine on Desktop / Left Spine on Mobile */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3.5 md:left-1/2 md:-translate-x-1/2 w-px bg-[#E2E4E9]"
          />
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3.5 md:left-1/2 md:-translate-x-1/2 w-[1.5px] bg-[#9E7E43]"
          />

          <div className="space-y-8 md:space-y-6">
            {LIFECYCLE_STAGES.map((stage, idx) => {
              const isRight = idx % 2 === 1;
              const active = idx === activeStage;
              return (
                <div
                  key={stage.step}
                  onMouseEnter={() => setActiveStage(idx)}
                  onClick={() => setActiveStage(idx)}
                  className="lifecycle-node relative grid grid-cols-1 md:grid-cols-2 items-center gap-6 cursor-pointer"
                >
                  {/* Milestone Diamond Marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-[9px] md:left-1/2 md:-translate-x-1/2 top-5 md:top-1/2 md:-translate-y-1/2 w-3 h-3 rotate-45 border transition-colors ${
                      active
                        ? 'bg-[#090D16] border-[#9E7E43]'
                        : 'bg-white border-[#9E7E43]/70'
                    }`}
                  />

                  <FadeUp
                    y={16}
                    delay={0.04}
                    className={`pl-10 md:pl-0 ${
                      isRight ? 'md:col-start-2 md:pl-12' : 'md:col-start-1 md:pr-12 md:text-right'
                    }`}
                  >
                    <div
                      className={`border-b pb-6 transition-colors ${
                        active ? 'border-[#9E7E43]' : 'border-[#E2E4E9]'
                      }`}
                    >
                      <div
                        className={`flex items-center gap-3 ${
                          isRight ? 'md:justify-start' : 'md:justify-end'
                        }`}
                      >
                        <span className="font-mono-tech text-[#9E7E43]">STAGE {stage.step}</span>
                        <span className="font-mono-tech text-[10px] px-2 py-0.5 bg-[#F7F7F5] border border-[#E2E4E9] text-[#525866]">
                          {stage.horizon}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display font-medium text-[21px] sm:text-[23px] text-[#090D16]">
                        {stage.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] text-[#525866] leading-relaxed">
                        {stage.detail}
                      </p>
                    </div>
                  </FadeUp>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
