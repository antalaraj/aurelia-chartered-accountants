import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RevealText } from '../../components/animations/RevealText';
import { SectionTransition } from '../../components/animations/SectionTransition';
import { LineDraw } from '../../components/animations/LineDraw';
import { prefersReducedMotion } from '../../components/animations/svgUtils';
import type { FirmPublicConfig } from '../../config/firmConfig';
import { AboutPracticeGraphic } from './AboutPracticeGraphic';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  firmConfig: FirmPublicConfig;
}

const EVOLUTION_NODES = [
  {
    index: '01',
    phase: 'Foundation Architecture',
    title: 'Statutory Audit & Direct Tax Practice',
    detail:
      'Structured around statutory audit discipline, direct tax compliance, and clear financial reporting standards.',
  },
  {
    index: '02',
    phase: 'Practice Expansion',
    title: 'Internal Controls & Indirect Taxation',
    detail:
      'Extended capabilities across risk-based internal audits, Ind AS reporting advisory, and multi-jurisdiction GST compliance.',
  },
  {
    index: '03',
    phase: 'Advisory Integration',
    title: 'Transaction Diligence, Valuation & FEMA',
    detail:
      'Integrated financial due diligence, regulatory valuation, Virtual CFO governance, and RBI FEMA / MCA corporate filings.',
  },
  {
    index: '04',
    phase: 'Regional Coordination',
    title: 'Multi-Desk Client Service Delivery',
    detail:
      'Coordinated practice desks aligning technical reviews across Mumbai, Ahmedabad, and Bengaluru.',
  },
];

export const AboutSection: React.FC<AboutSectionProps> = ({ firmConfig }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const graphicRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        if (graphicRef.current) {
          gsap.fromTo(
            graphicRef.current,
            { y: 20 },
            {
              y: -20,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.45,
              },
            }
          );
        }
      });

      if (railRef.current) {
        gsap.fromTo(
          railRef.current,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: railRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const confirmedOffices = firmConfig.officesConfirmed
    ? firmConfig.offices.map((o) => o.city).join(', ')
    : 'Mumbai, Ahmedabad & Bengaluru Desks';

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 sm:py-28 bg-white border-b border-[#E2E4E9] overflow-x-clip"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-16">
        <SectionTransition index="02" label="WHO WE ARE" />

        {/* Two-column editorial storytelling */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <RevealText
              variant="word"
              text="An Established Practice. A Disciplined Approach."
              className="font-display font-semibold text-[32px] sm:text-[42px] text-[#090D16] leading-[1.08] tracking-[-0.035em]"
            />

            <div className="space-y-4 text-[15.5px] text-[#525866] leading-[1.72]">
              <p>
                Aurelia &amp; Co. is an Indian Chartered Accountancy and financial advisory practice
                delivering structured engagements across statutory and internal audit, direct and
                indirect taxation, transaction advisory, valuation, and corporate regulatory
                compliance.
              </p>
              <p>
                Each mandate is approached through transparent scoping, methodical workpaper
                documentation, and independent partner-level review. Rather than treating statutory
                compliance as an isolated annual formality, we assist boards and finance leaders in
                building dependable controls and governance clarity.
              </p>
              <p>
                Professional independence, client confidentiality, and adherence to the ethical
                framework of the Institute of Chartered Accountants of India (ICAI) govern every
                aspect of our work.
              </p>
            </div>

            <LineDraw accent="bronze" />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-1">
              {firmConfig.establishedYearConfirmed && firmConfig.establishedYear ? (
                <div>
                  <span className="font-mono-tech text-[#525866] block">ESTABLISHED</span>
                  <p className="mt-1 font-display text-[20px] font-semibold text-[#090D16]">
                    {firmConfig.establishedYear}
                  </p>
                </div>
              ) : (
                <div>
                  <span className="font-mono-tech text-[#525866] block">STANDARDS</span>
                  <p className="mt-1 text-[14px] font-medium text-[#090D16]">
                    ICAI Ethical Code
                  </p>
                </div>
              )}
              <div>
                <span className="font-mono-tech text-[#525866] block">REGIONAL DESKS</span>
                <p className="mt-1 text-[14px] font-medium text-[#090D16]">{confirmedOffices}</p>
              </div>
              <div>
                <span className="font-mono-tech text-[#525866] block">PRACTICE SCOPE</span>
                <p className="mt-1 text-[14px] font-medium text-[#090D16]">
                  Assurance, Tax &amp; Advisory
                </p>
              </div>
            </div>
          </div>

          <div ref={graphicRef} className="lg:col-span-6">
            <AboutPracticeGraphic />
          </div>
        </div>

        {/* Practice Architecture & Evolution Timeline */}
        <div className="pt-12 border-t border-[#E2E4E9]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-mono-tech text-[#9E7E43]">PRACTICE ARCHITECTURE</span>
              <h3 className="mt-2 font-display font-semibold text-[26px] sm:text-[32px] text-[#090D16]">
                Multi-Disciplinary Practice Evolution
              </h3>
            </div>
            <p className="text-[13.5px] text-[#525866] max-w-md">
              A coordinated progression across statutory assurance, taxation, valuation, and
              corporate regulatory advisory.
            </p>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-4 left-0 right-0 h-px bg-[#E2E4E9]"
            />
            <div
              ref={railRef}
              aria-hidden="true"
              className="hidden lg:block absolute top-4 left-0 right-0 h-px bg-[#9E7E43]"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
              {EVOLUTION_NODES.map((step) => (
                <article
                  key={step.index}
                  className="group relative bg-[#F7F7F5]/65 border border-[#E2E4E9] hover:border-[#9E7E43] transition-colors p-6 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono-tech text-[#9E7E43]">
                      <span className="w-2 h-2 bg-[#090D16] group-hover:bg-[#9E7E43] transition-colors" />
                      {step.index} · {step.phase}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-display font-medium text-[18px] text-[#090D16] leading-snug">
                      {step.title}
                    </h4>
                    <p className="mt-2 text-[13.5px] text-[#525866] leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
