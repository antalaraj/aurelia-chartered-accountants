import React from 'react';
import { RevealText } from '../../components/animations/RevealText';

const CORE_VALUES = [
  {
    number: '01',
    title: 'Integrity',
    description: 'Professional independence, ethical conduct and accountability.',
  },
  {
    number: '02',
    title: 'Technical Excellence',
    description: 'Continuous development of professional knowledge and technical competence.',
  },
  {
    number: '03',
    title: 'Confidentiality',
    description: 'Responsible handling of client information and professional matters.',
  },
  {
    number: '04',
    title: 'Objectivity',
    description: 'Evidence-based professional judgment and impartiality.',
  },
  {
    number: '05',
    title: 'Accountability',
    description: 'Disciplined processes and responsibility in professional engagements.',
  },
  {
    number: '06',
    title: 'Transparency',
    description: 'Clear communication about engagement scope, responsibilities and deliverables.',
  },
];

export const ValuesSection: React.FC = () => {
  return (
    <section
      id="values"
      className="py-20 sm:py-28 bg-[#F7F7F5] border-b border-[#E2E4E9]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-14">
        <div className="max-w-2xl">
          <span className="font-mono-tech text-[#9E7E43]">INSTITUTIONAL PRINCIPLES</span>
          <RevealText className="mt-3">
            <h2 className="font-display font-semibold text-[32px] sm:text-[42px] text-[#090D16]">
              Vision, Mission &amp; Core Values
            </h2>
          </RevealText>
        </div>

        {/* Vision & Mission Two-Column Panel */}
        <div className="grid grid-cols-1 md:grid-cols-2 border border-[#E2E4E9] bg-white divide-y md:divide-y-0 md:divide-x divide-[#E2E4E9]">
          <div className="p-8 sm:p-10 space-y-4">
            <span className="font-mono-tech text-[#9E7E43]">OUR VISION</span>
            <p className="font-display text-[22px] sm:text-[25px] font-medium text-[#090D16] leading-[1.32] tracking-[-0.02em]">
              &ldquo;To contribute to a business environment where informed financial decisions, sound
              governance and professional accountability support sustainable growth.&rdquo;
            </p>
          </div>

          <div className="p-8 sm:p-10 space-y-4">
            <span className="font-mono-tech text-[#9E7E43]">OUR MISSION</span>
            <p className="font-display text-[22px] sm:text-[25px] font-medium text-[#090D16] leading-[1.32] tracking-[-0.02em]">
              &ldquo;To provide structured accounting, assurance, taxation and advisory services
              through technical diligence, professional responsibility and a clear understanding of
              client requirements.&rdquo;
            </p>
          </div>
        </div>

        {/* Core Values Grid */}
        <div>
          <span className="font-mono-tech text-[#525866] block mb-5">OUR VALUES</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E2E4E9] bg-white">
            {CORE_VALUES.map((val) => (
              <div
                key={val.number}
                className="p-7 border-r border-b border-[#E2E4E9] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[#9E7E43]">{val.number}</span>
                  <span className="h-px w-8 bg-[#E2E4E9]" aria-hidden="true" />
                </div>
                <h3 className="font-display font-medium text-[20px] text-[#090D16]">{val.title}</h3>
                <p className="text-[14px] text-[#525866] leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
