import React from 'react';
import { ArrowRight } from 'lucide-react';
import { RevealText } from '../../components/animations/RevealText';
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14">
          <div className="lg:col-span-7">
            <span className="font-mono-tech text-[#9E7E43]">PRACTICE AREAS &amp; SERVICES</span>
            <RevealText className="mt-3">
              <h2 className="font-display font-semibold text-[32px] sm:text-[42px] text-[#090D16]">
                Core Chartered Accountancy &amp; Advisory Services
              </h2>
            </RevealText>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] text-[#525866] leading-relaxed">
              Four core service verticals supporting corporate governance, statutory compliance,
              taxation, and transaction diligence. Select any practice to review detailed scope,
              deliverables, and applicable regulatory frameworks.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[0, 1, 2, 3].map((idx) => (
              <div key={idx} className="h-80 bg-white border border-[#E2E4E9] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {practiceAreas.map((area) => (
              <article
                key={area.id}
                className="bg-white border border-[#E2E4E9] hover:border-[#9E7E43] transition-colors p-7 sm:p-9 flex flex-col justify-between gap-7"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E2E4E9]">
                    <span className="font-mono-tech text-[#9E7E43]">Practice {area.index}</span>
                    <span className="font-mono-tech text-[#525866]">
                      {area.services.length} Service Lines
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display font-semibold text-[24px] sm:text-[27px] text-[#090D16]">
                      {area.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] text-[#525866] leading-relaxed">
                      {area.overview}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <span className="font-mono-tech text-[#525866] block mb-2">
                        Scope of Assistance
                      </span>
                      <ul className="space-y-1.5 text-[13.5px] text-[#090D16]">
                        {area.services.map((service) => (
                          <li key={service} className="flex items-center gap-2">
                            <span className="w-1 h-1 bg-[#9E7E43] shrink-0" aria-hidden="true" />
                            <span>{service}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <span className="font-mono-tech text-[#525866] block mb-2">
                        Key Frameworks &amp; Deliverables
                      </span>
                      <ul className="space-y-1.5 text-[13px] text-[#525866]">
                        {area.applicableLawsAndStandards.slice(0, 2).map((law) => (
                          <li key={law}>{law}</li>
                        ))}
                        {area.typicalDeliverables.slice(0, 1).map((del) => (
                          <li key={del} className="text-[#090D16]">
                            Deliverable: {del}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#E2E4E9] flex items-center justify-between gap-4">
                  <span className="text-[12px] text-[#525866]">
                    Governed by formal engagement scope
                  </span>
                  <button
                    type="button"
                    aria-label={`View ${area.title} scope and deliverables`}
                    onClick={() => onSelectArea(area)}
                    className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#090D16] hover:text-[#9E7E43] transition-colors group"
                  >
                    <span>View Scope &amp; Deliverables</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
