import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, FileSpreadsheet } from 'lucide-react';
import { RevealText } from '../../components/animations/RevealText';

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
    title: 'Risk & Control Architecture',
    description:
      'Establish materiality benchmarks, map entity-level governance controls, and identify statutory exposure points across ERP and financial workflows.',
    activities: [
      'Entity scoping & regulatory applicability matrix',
      'Walkthroughs of revenue, procurement & treasury controls',
      'IFCoFR & tax risk register calibration',
    ],
    deliverable: 'Engagement Charter & Risk Control Matrix (RCM)',
  },
  {
    number: '02',
    title: 'Substantive Verification',
    description:
      'Execute ledger-level analytical procedures, third-party balance confirmations, and sampling across high-value balances and cut-off periods.',
    activities: [
      'Trial balance tie-out & journal entry anomaly screening',
      'Debtors, creditors & bank confirmation reconciliation',
      'Ind AS / AS accounting policy & estimate testing',
    ],
    deliverable: 'Substantive Audit Workpapers & Variance Pack',
  },
  {
    number: '03',
    title: 'Regulatory & Tax Reconciliation',
    description:
      'Cross-verify books of account against GST portals, Form 26AS/AIS, TDS statements, MCA registers, and cross-border FEMA filings.',
    activities: [
      'GSTR-2B vs. purchase register ITC eligibility check',
      'Direct tax computation & deferred tax schedule review',
      'ROC / FEMA event-based filing completeness check',
    ],
    deliverable: 'Multi-Portal Reconciliation & Compliance Dossier',
  },
  {
    number: '04',
    title: 'Partner Sign-Off & Reporting',
    description:
      'Conclude with independent partner-level quality review, management letter remediation tracking, and structured board/audit committee reporting.',
    activities: [
      'Engagement Quality Control Review (EQCR) checkpoint',
      'Management observation debrief & timeline sign-off',
      'Archival of final signed reports & statutory packs',
    ],
    deliverable: 'Final Signed Report & Governance Summary',
  },
];

export const MethodologySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const leftColRef = useRef<HTMLDivElement | null>(null);
  const rightColRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [activePhase, setActivePhase] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Architectural ledger grid lines drawing on scroll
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

      // Phase activation and vertical progress rail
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

      // Pin left column only on desktop viewports (>= 1024px)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        if (leftColRef.current && rightColRef.current) {
          ScrollTrigger.create({
            trigger: rightColRef.current,
            start: 'top 110px',
            end: 'bottom bottom',
            pin: leftColRef.current,
            pinSpacing: false,
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="framework"
      ref={sectionRef}
      className="relative bg-[#090D16] text-white py-20 sm:py-28 border-b border-white/10 overflow-hidden"
    >
      {/* Subtle architectural ledger grid lines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 max-w-[1320px] mx-auto">
        <div className="ledger-line-v absolute top-0 bottom-0 left-[8%] w-px bg-white/[0.06]" />
        <div className="ledger-line-v absolute top-0 bottom-0 left-[46%] w-px bg-white/[0.06]" />
        <div className="ledger-line-v absolute top-0 bottom-0 right-[6%] w-px bg-white/[0.06]" />
        <div className="ledger-line-h absolute left-0 right-0 top-[18%] h-px bg-white/[0.05]" />
        <div className="ledger-line-h absolute left-0 right-0 top-[54%] h-px bg-white/[0.05]" />
        <div className="ledger-line-h absolute left-0 right-0 bottom-[14%] h-px bg-white/[0.05]" />
      </div>

      <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* Left pinned column on desktop */}
        <div ref={leftColRef} className="lg:col-span-5">
          <span className="font-mono-tech text-[#9E7E43]">
            SECTION 05 // ASSURANCE &amp; ADVISORY FRAMEWORK
          </span>

          <RevealText className="mt-3">
            <h2 className="font-display font-semibold text-[32px] sm:text-[42px] text-white leading-[1.08]">
              Four-Stage Engagement Architecture
            </h2>
          </RevealText>

          <p className="mt-5 text-[15px] text-white/70 leading-relaxed max-w-md">
            Every assurance, tax reconciliation, and transaction advisory mandate follows a
            documented four-phase methodology engineered for audit defensibility and executive
            clarity.
          </p>

          {/* Vertical progress rail + phase index */}
          <div className="mt-9 hidden sm:flex items-stretch gap-5">
            <div className="relative w-[2px] bg-white/15">
              <div
                ref={progressBarRef}
                style={{ transformOrigin: 'top center' }}
                className="absolute inset-0 bg-[#9E7E43]"
              />
            </div>

            <div className="space-y-3 py-1">
              {PHASES.map((phase, idx) => {
                const isActive = idx === activePhase;
                return (
                  <div
                    key={phase.number}
                    className={`flex items-center gap-3 transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-white/45'
                    }`}
                  >
                    <span className="font-mono-tech text-[#9E7E43]">{phase.number}</span>
                    <span className="text-[13.5px] font-medium">{phase.title}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right sequential phases */}
        <div ref={rightColRef} className="lg:col-span-7 space-y-6 relative">
          {/* Mobile vertical timeline spine */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute left-4 top-6 bottom-6 w-px bg-white/15"
          />

          {PHASES.map((phase, idx) => {
            const isActive = idx === activePhase;
            return (
              <article
                key={phase.number}
                className={`methodology-phase-card relative pl-10 lg:pl-0 transition-colors duration-500`}
              >
                {/* Mobile timeline node */}
                <span
                  aria-hidden="true"
                  className={`lg:hidden absolute left-2.5 top-7 w-3 h-3 rounded-full border ${
                    isActive
                      ? 'bg-[#9E7E43] border-[#9E7E43]'
                      : 'bg-[#090D16] border-white/30'
                  }`}
                />

                <div
                  className={`border p-6 sm:p-8 transition-colors duration-500 ${
                    isActive
                      ? 'bg-[#101624] border-[#9E7E43]/70'
                      : 'bg-[#0D121E] border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono-tech text-[#9E7E43]">
                      PHASE {phase.number} // 04
                    </span>
                    <span className="font-mono-tech text-white/45">
                      STAGE {idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display font-medium text-[22px] sm:text-[26px] text-white">
                    {phase.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] text-white/70 leading-relaxed">
                    {phase.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-5">
                    {phase.activities.map((activity) => (
                      <li
                        key={activity}
                        className="flex items-start gap-2.5 text-[13.5px] text-white/80"
                      >
                        <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2.5 text-[12.5px] text-white/75">
                    <FileSpreadsheet className="w-4 h-4 text-[#9E7E43] shrink-0" />
                    <span>
                      <strong className="font-medium text-white">Deliverable:</strong>{' '}
                      {phase.deliverable}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
