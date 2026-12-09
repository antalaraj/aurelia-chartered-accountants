import React from 'react';
import { RevealText } from '../../components/animations/RevealText';

const APPROACH_STAGES = [
  {
    number: '01',
    title: 'Understanding Requirements',
    description:
      'Understand the organisation, its operations, reporting requirements and engagement objectives.',
  },
  {
    number: '02',
    title: 'Planning & Assessment',
    description:
      'Define the scope, identify relevant risks and establish an appropriate engagement plan.',
  },
  {
    number: '03',
    title: 'Execution & Review',
    description:
      'Carry out procedures with professional diligence, appropriate documentation and technical review.',
  },
  {
    number: '04',
    title: 'Communication & Reporting',
    description:
      'Communicate relevant findings, observations and deliverables within the agreed engagement scope.',
  },
];

export const ApproachSection: React.FC = () => {
  return (
    <section
      id="approach"
      className="py-20 sm:py-28 bg-white border-b border-[#E2E4E9]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14">
          <div className="lg:col-span-7">
            <span className="font-mono-tech text-[#9E7E43]">OUR PROFESSIONAL APPROACH</span>
            <RevealText className="mt-3">
              <h2 className="font-display font-semibold text-[32px] sm:text-[42px] text-[#090D16]">
                How We Approach Every Engagement
              </h2>
            </RevealText>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] text-[#525866] leading-relaxed">
              While every assignment is tailored to the client&apos;s specific statutory obligations,
              industry context, and operational scale, our practice maintains a structured
              four-stage engagement discipline.
            </p>
          </div>
        </div>

        {/* Desktop horizontal 4-column process; Mobile vertical timeline */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-5 left-0 right-0 h-px bg-[#E2E4E9]"
          />
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-3 bottom-3 left-3.5 w-px bg-[#E2E4E9]"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
            {APPROACH_STAGES.map((stage) => (
              <div key={stage.number} className="relative pl-10 lg:pl-0">
                <div className="lg:mb-6 flex items-center gap-3">
                  <span className="absolute left-0 top-1 lg:static inline-flex items-center justify-center w-7 h-7 lg:w-10 lg:h-10 bg-[#090D16] text-white font-mono-tech text-[11px] border border-[#090D16]">
                    {stage.number}
                  </span>
                </div>

                <h3 className="font-display font-medium text-[20px] text-[#090D16]">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-[14px] text-[#525866] leading-relaxed">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
