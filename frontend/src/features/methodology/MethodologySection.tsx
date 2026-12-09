import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, FileSpreadsheet } from 'lucide-react';
import { RevealText } from '../../components/animations/RevealText';
import { FadeUp } from '../../components/animations/FadeUp';
import { SectionTransition } from '../../components/animations/SectionTransition';
import { prefersReducedMotion } from '../../components/animations/svgUtils';
import { AssuranceDiagram } from './AssuranceDiagram';

gsap.registerPlugin(ScrollTrigger);

interface MethodologyPhase {
  number: string;
  title: string;
  description: string;
  activities: string[];
  deliverable: string;
}

const PHASES: MethodologyPhase[] = [
  {
    number: '01',
    title: 'Audit Planning & Control Review',
    description:
      'Set materiality benchmarks, understand key accounting workflows, and note statutory reporting or tax risks before fieldwork begins.',
    activities: [
      'Entity scoping and Companies Act / Tax Audit applicability check',
      'Walkthroughs of revenue, purchasing, payroll, and bank controls',
      'Review of prior audit qualifications and pending tax matters',
    ],
    deliverable: 'Engagement Plan & Risk Control Summary',
  },
  {
    number: '02',
    title: 'Vouching, Ledger & Balance Verification',
    description:
      'Carry out ledger scrutiny, sample vouching of supporting invoices, and independent third-party bank and balance confirmations.',
    activities: [
      'Trial balance tie-out and period-end journal entry verification',
      'Bank, debtor, creditor, and inventory balance confirmations',
      'Review of AS / Ind AS accounting policies and provisions',
    ],
    deliverable: 'Indexed Audit Working Papers',
  },
  {
    number: '03',
    title: 'Tax & Statutory Portal Reconciliation',
    description:
      'Compare books of account against GST returns, Form 26AS/AIS, TDS quarterly statements, and MCA statutory registers.',
    activities: [
      'GSTR-2B vs. purchase register input credit verification',
      'Direct tax computation, advance tax, and deferred tax working review',
      'ROC event-based filing and FEMA register check',
    ],
    deliverable: 'Reconciliation Schedule & Compliance Summary',
  },
  {
    number: '04',
    title: 'Partner Quality Review & Reporting',
    description:
      'Complete supervising partner review of working papers, discuss audit or control findings with management, and issue final signed reports.',
    activities: [
      'Partner review of key judgments and working papers',
      'Management discussion on internal control observations',
      'Issuance of signed statutory reports and file archival',
    ],
    deliverable: 'Signed Auditor Report & Management Letter',
  },
];

export const MethodologySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const rightColRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [activePhase, setActivePhase] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ledger-line-h',
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          stagger: 0.08,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.ledger-line-v',
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          stagger: 0.08,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            once: true,
          },
        }
      );

      const cards = gsap.utils.toArray<HTMLElement>('.methodology-phase-card');
      cards.forEach((card, index) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 58%',
          end: 'bottom 45%',
          onEnter: () => setActivePhase(index),
          onEnterBack: () => setActivePhase(index),
        });
      });

      if (progressBarRef.current && rightColRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: rightColRef.current,
              start: 'top 55%',
              end: 'bottom 70%',
              scrub: 0.3,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSelectPhase = (idx: number) => {
    setActivePhase(idx);
    const card = sectionRef.current?.querySelectorAll<HTMLElement>('.methodology-phase-card')?.[idx];
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="framework"
      ref={sectionRef}
      className="relative bg-[#090D16] text-white py-20 sm:py-28 border-b border-white/10 overflow-x-clip"
    >
      {/* Subtle architectural ledger lines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 max-w-[1320px] mx-auto">
        <div className="ledger-line-v absolute top-0 bottom-0 left-[8%] w-px bg-white/[0.05]" />
        <div className="ledger-line-v absolute top-0 bottom-0 left-[46%] w-px bg-white/[0.05]" />
        <div className="ledger-line-v absolute top-0 bottom-0 right-[6%] w-px bg-white/[0.05]" />
        <div className="ledger-line-h absolute left-0 right-0 top-[18%] h-px bg-white/[0.04]" />
        <div className="ledger-line-h absolute left-0 right-0 top-[54%] h-px bg-white/[0.04]" />
        <div className="ledger-line-h absolute left-0 right-0 bottom-[14%] h-px bg-white/[0.04]" />
      </div>

      <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionTransition index="07" label="ASSURANCE & ADVISORY FRAMEWORK" dark />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky left overview */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <RevealText
              variant="word"
              text="Audit Quality Across Review Stages"
              className="font-display font-semibold text-[30px] sm:text-[40px] text-white leading-[1.08]"
            />

            <FadeUp y={14} delay={0.1}>
              <p className="mt-3.5 text-[14.5px] text-white/70 leading-relaxed max-w-md">
                Audit and assurance engagements move from scoping and control checks through ledger
                verification, tax reconciliations, and final partner review.
              </p>
            </FadeUp>

            {/* Circular Assurance Process Engine SVG */}
            <AssuranceDiagram activePhase={activePhase} onSelectPhase={handleSelectPhase} />

            {/* Vertical phase progress selector */}
            <div className="mt-5 hidden sm:flex items-stretch gap-4">
              <div className="relative w-[2px] bg-white/15">
                <div
                  ref={progressBarRef}
                  style={{ transformOrigin: 'top center' }}
                  className="absolute inset-0 bg-[#9E7E43]"
                />
              </div>

              <div className="space-y-2 py-0.5">
                {PHASES.map((phase, idx) => {
                  const isActive = idx === activePhase;
                  return (
                    <button
                      key={phase.number}
                      type="button"
                      onClick={() => handleSelectPhase(idx)}
                      className={`flex items-center gap-3 text-left transition-colors duration-300 ${
                        isActive ? 'text-white' : 'text-white/45 hover:text-white/80'
                      }`}
                    >
                      <span className="font-mono-tech text-[#9E7E43]">{phase.number}</span>
                      <span className="text-[13px] font-medium">{phase.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div ref={rightColRef} className="lg:col-span-7 space-y-6 relative">
            <div
              aria-hidden="true"
              className="lg:hidden absolute left-4 top-6 bottom-6 w-px bg-white/15"
            />

            {PHASES.map((phase, idx) => {
              const isActive = idx === activePhase;
              return (
                <article
                  key={phase.number}
                  onMouseEnter={() => setActivePhase(idx)}
                  className={`methodology-phase-card relative pl-10 lg:pl-0 transition-opacity duration-400 ${
                    isActive ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`lg:hidden absolute left-2.5 top-7 w-3 h-3 rounded-full border ${
                      isActive
                        ? 'bg-[#9E7E43] border-[#9E7E43]'
                        : 'bg-[#090D16] border-white/30'
                    }`}
                  />

                  <div
                    className={`border p-6 sm:p-8 transition-all duration-500 ${
                      isActive
                        ? 'bg-[#11192C] border-[#9E7E43]/80 border-l-2 border-l-[#9E7E43]'
                        : 'bg-[#0D121E] border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono-tech text-[#9E7E43]">Stage {phase.number}</span>
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isActive ? 'bg-[#10B981]' : 'bg-white/20'
                        }`}
                      />
                    </div>

                    <FadeUp y={16} delay={0.05}>
                      <h3 className="mt-3 font-display font-medium text-[22px] sm:text-[26px] text-white">
                        {phase.title}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] text-white/75 leading-relaxed">
                        {phase.description}
                      </p>
                    </FadeUp>

                    <ul className="mt-5 space-y-2 border-t border-white/10 pt-5">
                      {phase.activities.map((activity) => (
                        <li
                          key={activity}
                          className="flex items-start gap-2.5 text-[13.5px] text-white/85"
                        >
                          <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2.5 text-[12.5px] text-white/80">
                      <FileSpreadsheet className="w-4 h-4 text-[#9E7E43] shrink-0" />
                      <span>
                        <strong className="font-medium text-white">Typical Output:</strong>{' '}
                        {phase.deliverable}
                      </span>
                    </div>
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
