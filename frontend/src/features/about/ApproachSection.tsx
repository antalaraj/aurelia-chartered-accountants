import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RevealText } from '../../components/animations/RevealText';
import { SectionTransition } from '../../components/animations/SectionTransition';
import { prefersReducedMotion, prepareSvgStrokes } from '../../components/animations/svgUtils';

gsap.registerPlugin(ScrollTrigger);

interface ApproachStage {
  number: string;
  beat: string;
  title: string;
  description: string;
  illustration: React.ReactNode;
}

const APPROACH_STAGES: ApproachStage[] = [
  {
    number: '01',
    beat: 'Understand',
    title: 'Understanding Requirements',
    description:
      'Understand the organisation, its operations, reporting requirements and engagement objectives.',
    illustration: (
      <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
        <circle cx="24" cy="24" r="18" stroke="#9E7E43" strokeWidth="1.2" />
        <circle cx="24" cy="24" r="6" stroke="#090D16" strokeWidth="1.3" />
        <line x1="24" y1="6" x2="24" y2="14" stroke="#090D16" strokeWidth="1.2" />
        <line x1="24" y1="34" x2="24" y2="42" stroke="#090D16" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    number: '02',
    beat: 'Analyse',
    title: 'Planning & Assessment',
    description:
      'Define the scope, identify relevant risks and establish an appropriate engagement plan.',
    illustration: (
      <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
        <rect x="8" y="8" width="32" height="32" stroke="#090D16" strokeWidth="1.2" />
        <path d="M14 32 L21 22 L28 27 L35 16" stroke="#9E7E43" strokeWidth="1.5" />
        <circle cx="35" cy="16" r="2.5" fill="#10B981" />
      </svg>
    ),
  },
  {
    number: '03',
    beat: 'Execute & Review',
    title: 'Execution & Review',
    description:
      'Carry out procedures with professional diligence, appropriate documentation and technical review.',
    illustration: (
      <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
        <rect x="10" y="10" width="22" height="28" stroke="#090D16" strokeWidth="1.2" />
        <rect x="16" y="14" width="22" height="24" fill="#FFFFFF" stroke="#9E7E43" strokeWidth="1.2" />
        <path d="M22 25 L26 29 L33 21" stroke="#10B981" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    number: '04',
    beat: 'Advise & Report',
    title: 'Communication & Reporting',
    description:
      'Communicate relevant findings, observations and deliverables within the agreed engagement scope.',
    illustration: (
      <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
        <line x1="8" y1="36" x2="40" y2="36" stroke="#090D16" strokeWidth="1.2" />
        <rect x="13" y="22" width="6" height="14" stroke="#9E7E43" strokeWidth="1.2" />
        <rect x="22" y="16" width="6" height="20" stroke="#090D16" strokeWidth="1.2" />
        <rect x="31" y="11" width="6" height="25" fill="#090D16" />
      </svg>
    ),
  },
];

export const ApproachSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGLineElement | null>(null);
  const mobilePathRef = useRef<SVGLineElement | null>(null);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      prepareSvgStrokes([pathRef.current, mobilePathRef.current]);
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 72%',
          once: true,
        },
      });

      tl.to([pathRef.current, mobilePathRef.current], {
        strokeDashoffset: 0,
        duration: 1.15,
        ease: 'power3.out',
      }).fromTo(
        '.approach-stage-card',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: 'power3.out',
        },
        '-=0.8'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="approach"
      ref={sectionRef}
      className="py-20 sm:py-28 bg-white border-b border-[#E2E4E9]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionTransition index="04" label="OUR PROFESSIONAL APPROACH" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14">
          <div className="lg:col-span-7">
            <RevealText
              variant="word"
              text="How We Approach Every Engagement"
              className="font-display font-semibold text-[32px] sm:text-[42px] text-[#090D16]"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] text-[#525866] leading-relaxed">
              While every assignment is tailored to the client&apos;s specific statutory obligations,
              industry context, and operational scale, our practice maintains a structured
              engagement discipline.
            </p>
          </div>
        </div>

        {/* Continuous Desktop Horizontal Pathway + Mobile Vertical Pathway */}
        <div className="relative">
          {/* Desktop horizontal SVG track */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 24"
            preserveAspectRatio="none"
            className="hidden lg:block w-full h-6 mb-4"
          >
            <line x1="0" y1="12" x2="1200" y2="12" stroke="#E2E4E9" strokeWidth="1" />
            <line
              ref={pathRef}
              x1="0"
              y1="12"
              x2="1200"
              y2="12"
              stroke="#9E7E43"
              strokeWidth="1.5"
            />
          </svg>

          {/* Mobile vertical SVG track */}
          <svg
            aria-hidden="true"
            viewBox="0 0 8 400"
            preserveAspectRatio="none"
            className="lg:hidden absolute left-3 top-2 bottom-2 w-2 h-[calc(100%-16px)]"
          >
            <line x1="4" y1="0" x2="4" y2="400" stroke="#E2E4E9" strokeWidth="1" />
            <line
              ref={mobilePathRef}
              x1="4"
              y1="0"
              x2="4"
              y2="400"
              stroke="#9E7E43"
              strokeWidth="1.5"
            />
          </svg>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {APPROACH_STAGES.map((stage, idx) => {
              const isSelected = idx === activeStage;
              return (
                <article
                  key={stage.number}
                  onMouseEnter={() => setActiveStage(idx)}
                  onClick={() => setActiveStage(idx)}
                  className={`approach-stage-card relative ml-8 lg:ml-0 border p-6 sm:p-7 transition-all duration-300 cursor-pointer flex flex-col justify-between gap-6 ${
                    isSelected
                      ? 'bg-[#F7F7F5] border-[#090D16]'
                      : 'bg-white border-[#E2E4E9] hover:border-[#9E7E43]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`lg:hidden absolute -left-[27px] top-7 w-2.5 h-2.5 rounded-full border ${
                      isSelected
                        ? 'bg-[#9E7E43] border-[#9E7E43]'
                        : 'bg-white border-[#090D16]'
                    }`}
                  />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E2E4E9]">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`inline-flex items-center justify-center w-7 h-7 font-mono-tech text-[11px] transition-colors ${
                            isSelected
                              ? 'bg-[#090D16] text-white'
                              : 'bg-[#F7F7F5] text-[#090D16] border border-[#E2E4E9]'
                          }`}
                        >
                          {stage.number}
                        </span>
                        <span className="font-mono-tech text-[#9E7E43]">{stage.beat}</span>
                      </div>
                      {stage.illustration}
                    </div>

                    <h3 className="font-display font-medium text-[20px] text-[#090D16]">
                      {stage.title}
                    </h3>
                    <p className="text-[14px] text-[#525866] leading-relaxed">
                      {stage.description}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-between font-mono-tech text-[10px] text-[#525866]">
                    <span>STAGE {stage.number} OF 04</span>
                    {idx < APPROACH_STAGES.length - 1 && (
                      <span className="hidden lg:inline text-[#9E7E43]">NEXT →</span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
