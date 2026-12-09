import React from 'react';
import { ArrowUpRight } from 'lucide-react';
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
  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="practice-areas"
      className="py-20 sm:py-28 border-b border-[#E2E4E9] bg-[#F7F7F5]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <span className="font-mono-tech text-[#9E7E43]">SECTION 04 // PRACTICE VERTICALS</span>
            <RevealText className="mt-3">
              <h2 className="font-display font-semibold text-[32px] sm:text-[42px] text-[#090D16]">
                Four Integrated Advisory &amp; Assurance Verticals
              </h2>
            </RevealText>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] text-[#525866]">
              Select any practice vertical to inspect illustrative scope of work, governing Indian
              statutory frameworks, deliverables, and engagement sequence.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className={`h-64 bg-white border border-[#E2E4E9] animate-pulse ${
                  idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5'
                }`}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {practiceAreas.map((area, idx) => {
              const isWide = idx === 0 || idx === 3;
              return (
                <button
                  key={area.id}
                  type="button"
                  onMouseMove={handleMouseMove}
                  onClick={() => onSelectArea(area)}
                  className={`spotlight-card text-left border border-[#E2E4E9] hover:border-[#9E7E43] p-7 sm:p-8 flex flex-col justify-between gap-7 group cursor-pointer ${
                    isWide ? 'md:col-span-7' : 'md:col-span-5'
                  }`}
                >
                  <div className="relative z-10 w-full">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono-tech text-[#9E7E43]">{area.code}</span>
                      <span className="inline-flex items-center justify-center w-9 h-9 border border-[#E2E4E9] group-hover:border-[#090D16] group-hover:bg-[#090D16] group-hover:text-white transition-colors">
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    <h3 className="mt-5 font-display font-medium text-[24px] sm:text-[28px] text-[#090D16]">
                      {area.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] text-[#525866] max-w-xl leading-relaxed">
                      {area.tagline}
                    </p>
                  </div>

                  <div className="relative z-10 w-full pt-5 border-t border-[#E2E4E9]">
                    <div className="flex flex-wrap gap-2">
                      {area.services.map((service) => (
                        <span
                          key={service}
                          className="text-[12.5px] font-medium text-[#090D16] bg-[#F7F7F5] border border-[#E2E4E9] px-3 py-1"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
