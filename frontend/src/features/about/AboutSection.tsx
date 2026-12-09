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

const PRACTICE_STANDARDS = [
  {
    index: '01',
    area: 'Scope',
    title: 'Clear Engagement Letters',
    detail:
      'Every assignment starts with a written scope setting out statutory obligations, management responsibilities, and deliverables.',
  },
  {
    index: '02',
    area: 'Documentation',
    title: 'Structured Working Papers',
    detail:
      'Audit evidence, tax workings, and reconciliations are indexed to ledger schedules and supporting records before conclusions are drawn.',
  },
  {
    index: '03',
    area: 'Statutory Focus',
    title: 'Reconciliation Against Portals',
    detail:
      'Accounting records are cross-checked against GST returns, Form 26AS, AIS, and ROC filings to address discrepancies early.',
  },
  {
    index: '04',
    area: 'Communication',
    title: 'Practical Issue Reporting',
    detail:
      'Management teams and partners receive plain summaries of accounting, tax, or control matters needing timely attention.',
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
    : 'Companies Act, Income-tax Act & GST';

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-white border-b border-[#E2E4E9] overflow-x-clip"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-20">
        {/* Two-column firm overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionTransition index="02" label="ABOUT THE FIRM" variant="eyebrow" />

            <RevealText
              variant="word"
              text="About Aurelia & Co."
              className="font-display font-semibold text-[34px] sm:text-[46px] text-[#090D16] leading-[1.06] tracking-[-0.035em]"
            />

            <div className="space-y-4 text-[15.5px] text-[#525866] leading-[1.74] max-w-xl">
              <LineReveal delay={0.05}>
                <p>
                  Aurelia &amp; Co. is an Indian Chartered Accountancy firm working with corporate
                  entities, LLPs, partnership firms, and individual taxpayers. Our day-to-day work
                  covers{' '}
                  <strong className="font-medium text-[#090D16]">
                    financial audits, tax return preparation and representation, due diligence, and
                    regulatory compliance filings
                  </strong>
                  .
                </p>
              </LineReveal>
              <LineReveal delay={0.14}>
                <p>
                  Rather than treating compliance as an isolated year-end task, we review ledgers,
                  tax credits, and statutory registers on a structured schedule. Clients work
                  directly with the engagement team and supervising Chartered Accountant so queries
                  are addressed clearly.
                </p>
              </LineReveal>
              <LineReveal delay={0.22}>
                <p>
                  All professional work is conducted in accordance with the auditing standards,
                  confidentiality rules, and Code of Ethics prescribed by the Institute of
                  Chartered Accountants of India (ICAI).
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
                    <span className="font-mono-tech text-[#525866] block">PROFESSIONAL BODY</span>
                    <p className="mt-1 text-[14px] font-medium text-[#090D16]">
                      ICAI Standards &amp; Ethics
                    </p>
                  </div>
                )}
                <div>
                  <span className="font-mono-tech text-[#525866] block">
                    {firmConfig.officesConfirmed ? 'CONFIRMED OFFICES' : 'APPLICABLE LAWS'}
                  </span>
                  <p className="mt-1 text-[14px] font-medium text-[#090D16]">{confirmedOffices}</p>
                </div>
                <div>
                  <span className="font-mono-tech text-[#525866] block">CLIENT PROFILE</span>
                  <p className="mt-1 text-[14px] font-medium text-[#090D16]">
                    Companies, LLPs &amp; Individuals
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>

          <div className="lg:col-span-6">
            <AboutPracticeGraphic />
          </div>
        </div>

        {/* Working Standards Strip (Factual practice discipline without invented history) */}
        <div className="pt-14 border-t border-[#E2E4E9]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
            <FadeUp y={16} className="lg:col-span-7">
              <span className="font-mono-tech text-[#9E7E43]">WORKING STANDARDS</span>
              <h3 className="mt-2 font-display font-semibold text-[28px] sm:text-[34px] text-[#090D16]">
                How Engagements Are Organised
              </h3>
            </FadeUp>
            <FadeUp y={16} delay={0.1} className="lg:col-span-5">
              <p className="text-[14px] text-[#525866] leading-relaxed">
                Consistent procedures followed across audit, tax, and compliance assignments.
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
              {PRACTICE_STANDARDS.map((step, idx) => (
                <FadeUp
                  key={step.index}
                  y={16}
                  delay={idx * 0.08}
                  className="py-6 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-4 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[#9E7E43]">
                      {step.index} · {step.area.toUpperCase()}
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
