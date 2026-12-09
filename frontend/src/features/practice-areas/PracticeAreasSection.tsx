import React from 'react';
import { ArrowRight } from 'lucide-react';
import { RevealText } from '../../components/animations/RevealText';
import { FadeUp } from '../../components/animations/FadeUp';
import { SectionTransition } from '../../components/animations/SectionTransition';
import { PracticeGraphic } from './PracticeGraphic';
import type { PracticeArea } from '../../types';

interface PracticeAreasSectionProps {
  practiceAreas: PracticeArea[];
  loading: boolean;
  onSelectArea: (area: PracticeArea) => void;
}

export const PracticeAreasSection: React.FC<PracticeAreasSectionProps> = ({
  practiceAreas,
  loading,
  onSelectArea,
}) => {
  return (
    <section
      id="practice-areas"
      className="py-20 sm:py-28 border-b border-[#E2E4E9] bg-[#F7F7F5]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionTransition index="05" label="PRACTICE AREAS & SERVICES" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-16">
          <div className="lg:col-span-7">
            <RevealText
              variant="word"
              text="Audit, Tax, Valuation & Corporate Compliance"
              className="font-display font-semibold text-[34px] sm:text-[46px] text-[#090D16] leading-[1.06]"
            />
          </div>
          <FadeUp y={16} delay={0.1} className="lg:col-span-5">
            <p className="text-[15px] text-[#525866] leading-relaxed">
              Core Chartered Accountancy practices covering statutory audits, direct and indirect
              tax filings, transaction diligence, and MCA/FEMA compliance. Select any area to read
              the detailed scope and deliverables.
            </p>
          </FadeUp>
        </div>

        {loading ? (
          <div className="space-y-8">
            {[0, 1, 2, 3].map((idx) => (
              <div key={idx} className="h-72 bg-white border border-[#E2E4E9] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="border-t border-[#E2E4E9] divide-y divide-[#E2E4E9]">
            {practiceAreas.map((area, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={area.id}
                  className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center group"
                >
                  {/* Custom Graphic Showcase Column */}
                  <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
                    <PracticeGraphic areaId={area.id} />
                  </div>

                  {/* Editorial Narrative & Deliverables Column */}
                  <FadeUp
                    y={18}
                    delay={0.08}
                    className={`lg:col-span-6 space-y-6 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#E2E4E9]">
                      <span className="font-mono-tech text-[#9E7E43]">
                        PRACTICE {area.index}
                      </span>
                      <span className="font-mono-tech text-[#525866]">
                        {area.services.length} SERVICE LINES
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display font-semibold text-[28px] sm:text-[34px] text-[#090D16] leading-tight">
                        {area.title}
                      </h3>
                      <p className="mt-3 text-[15px] text-[#525866] leading-relaxed">
                        {area.overview}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                      <div>
                        <span className="font-mono-tech text-[#525866] block mb-2.5">
                          Scope of Assistance
                        </span>
                        <ul className="space-y-2 text-[13.5px] text-[#090D16]">
                          {area.services.map((service) => (
                            <li key={service} className="flex items-center gap-2.5">
                              <span
                                className="w-2 h-px bg-[#9E7E43] shrink-0 transition-all duration-300 group-hover:w-3.5"
                                aria-hidden="true"
                              />
                              <span>{service}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <span className="font-mono-tech text-[#525866] block mb-2.5">
                          Frameworks &amp; Outputs
                        </span>
                        <ul className="space-y-1.5 text-[13px] text-[#525866]">
                          {area.applicableLawsAndStandards.slice(0, 2).map((law) => (
                            <li key={law}>{law}</li>
                          ))}
                          {area.typicalDeliverables.slice(0, 1).map((del) => (
                            <li key={del} className="text-[#090D16] font-medium pt-1">
                              {del}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E4E9]">
                      <span className="text-[12px] text-[#525866]">
                        Scope confirmed by written engagement letter
                      </span>
                      <button
                        type="button"
                        aria-label={`View ${area.title} scope and deliverables`}
                        onClick={() => onSelectArea(area)}
                        className="inline-flex items-center gap-2.5 bg-[#090D16] text-white px-4 py-2.5 text-[13px] font-medium hover:bg-[#192134] transition-colors group/btn"
                      >
                        <span>View Scope &amp; Deliverables</span>
                        <ArrowRight className="w-4 h-4 text-[#9E7E43] transition-transform duration-300 group-hover/btn:translate-x-1" />
                      </button>
                    </div>
                  </FadeUp>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
