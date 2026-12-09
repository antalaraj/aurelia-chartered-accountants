import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RevealText } from '../../components/animations/RevealText';
import { LineReveal } from '../../components/animations/LineReveal';
import { FadeUp } from '../../components/animations/FadeUp';
import { SectionTransition } from '../../components/animations/SectionTransition';
import { LineDraw } from '../../components/animations/LineDraw';
import { prefersReducedMotion } from '../../components/animations/svgUtils';
import type { FirmPublicConfig } from '../../config/firmConfig';
import { AboutPracticeGraphic } from './AboutPracticeGraphic';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  firmConfig: FirmPublicConfig;
}

const EVOLUTION_COLUMNS = [
  {
    index: '01',
    phase: 'Foundation',
    title: 'Statutory Audit & Direct Tax',
    detail:
      'Built around statutory audit independence, tax compliance rigour, and clear financial statement discipline.',
  },
  {
    index: '02',
    phase: 'Controls & Tax',
    title: 'Internal Audit & GST Governance',
    detail:
      'Extended into risk-based internal controls, Ind AS reporting opinions, and multi-state GST reconciliation.',
  },
  {
    index: '03',
    phase: 'Advisory',
    title: 'Transaction, Valuation & FEMA',
    detail:
      'Integrated financial due diligence, regulatory valuation standards, Virtual CFO reporting, and RBI / MCA compliance.',
  },
  {
    index: '04',
    phase: 'Coordination',
    title: 'Structured Mandate Delivery',
    detail:
      'Consistent review standards supporting closely held entities, corporate boards, and multi-unit operations across India.',
  },
];

export const AboutSection: React.FC<AboutSectionProps> = ({ firmConfig }) => {
  const railRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!railRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        railRef.current,
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: railRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, railRef);

    return () => ctx.revert();
  }, []);

  const confirmedOffices = firmConfig.officesConfirmed
    ? firmConfig.offices.map((o) => o.city).join(', ')
    : 'India Statutory Frameworks';

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-white border-b border-[#E2E4E9] overflow-x-clip"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-20">
        {/* Two-column asymmetric editorial introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionTransition index="02" label="WHO WE ARE" variant="eyebrow" />

            <RevealText
              variant="word"
              text="A Disciplined Practice. Clear Statutory Perspective."
              className="font-display font-semibold text-[34px] sm:text-[46px] text-[#090D16] leading-[1.06] tracking-[-0.035em]"
            />

            <div className="space-y-4 text-[15.5px] text-[#525866] leading-[1.74] max-w-xl">
              <LineReveal delay={0.05}>
                <p>
                  Aurelia &amp; Co. is a Chartered Accountancy practice serving companies,
                  partnerships, and business owners across{' '}
                  <strong className="font-medium text-[#090D16]">
                    audit and assurance, direct and indirect taxation, financial due diligence, and
                    corporate compliance
                  </strong>
                  .
                </p>
              </LineReveal>
              <LineReveal delay={0.14}>
                <p>
                  Each assignment begins with a clear definition of statutory scope, careful
                  examination of underlying accounting records, and timely working-paper review—so
                  management receives dependable reporting rather than last-minute filings.
                </p>
              </LineReveal>
              <LineReveal delay={0.22}>
                <p>
                  Professional independence, client confidentiality, and adherence to the Code of
                  Ethics of the Institute of Chartered Accountants of India (ICAI) guide every
                  matter we undertake.
                </p>
              </LineReveal>
            </div>

            <LineDraw accent="bronze" />

            <FadeUp y={14} delay={0.12}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-1">
                {firmConfig.establishedYearConfirmed && firmConfig.establishedYear ? (
                  <div>
                    <span className="font-mono-tech text-[#525866] block">ESTABLISHED</span>
                    <p className="mt-1 font-display text-[20px] font-semibold text-[#090D16]">
                      {firmConfig.establishedYear}
                    </p>
                  </div>
                ) : (
                  <div>
                    <span className="font-mono-tech text-[#525866] block">GOVERNANCE</span>
                    <p className="mt-1 text-[14px] font-medium text-[#090D16]">
                      ICAI Code of Ethics
                    </p>
                  </div>
                )}
                <div>
                  <span className="font-mono-tech text-[#525866] block">
                    {firmConfig.officesConfirmed ? 'CONFIRMED OFFICES' : 'JURISDICTION'}
                  </span>
                  <p className="mt-1 text-[14px] font-medium text-[#090D16]">{confirmedOffices}</p>
                </div>
                <div>
                  <span className="font-mono-tech text-[#525866] block">FOCUS</span>
                  <p className="mt-1 text-[14px] font-medium text-[#090D16]">
                    Assurance, Tax &amp; Advisory
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>

          <div className="lg:col-span-6">
            <AboutPracticeGraphic />
          </div>
        </div>

        {/* Open Architectural Ledger Continuum (Zero Repetitive Box Cards) */}
        <div className="pt-14 border-t border-[#E2E4E9]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
            <FadeUp y={16} className="lg:col-span-7">
              <span className="font-mono-tech text-[#9E7E43]">PRACTICE ARCHITECTURE</span>
              <h3 className="mt-2 font-display font-semibold text-[28px] sm:text-[34px] text-[#090D16]">
                Multi-Disciplinary Practice Evolution
              </h3>
            </FadeUp>
            <FadeUp y={16} delay={0.1} className="lg:col-span-5">
              <p className="text-[14px] text-[#525866] leading-relaxed">
                A coordinated progression across statutory assurance, direct and indirect taxation,
                valuation, and regulatory advisory.
              </p>
            </FadeUp>
          </div>

          <div className="relative pt-8">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-0 left-0 right-0 h-px bg-[#E2E4E9]"
            />
            <div
              ref={railRef}
              aria-hidden="true"
              className="hidden lg:block absolute top-0 left-0 right-0 h-[1.5px] bg-[#9E7E43]"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#E2E4E9]">
              {EVOLUTION_COLUMNS.map((step, idx) => (
                <FadeUp
                  key={step.index}
                  y={16}
                  delay={idx * 0.08}
                  className="py-6 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-4 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[#9E7E43]">
                      {step.index} // {step.phase.toUpperCase()}
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[#E2E4E9] group-hover:bg-[#9E7E43] transition-colors"
                    />
                  </div>
                  <div>
                    <h4 className="font-display font-medium text-[19px] text-[#090D16] leading-snug">
                      {step.title}
                    </h4>
                    <p className="mt-2.5 text-[13.5px] text-[#525866] leading-relaxed">
                      {step.detail}
                    </p>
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
