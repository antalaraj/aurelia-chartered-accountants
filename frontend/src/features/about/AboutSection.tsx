import React from 'react';
import { RevealText } from '../../components/animations/RevealText';

const JOURNEY_STEPS = [
  {
    year: '2004',
    title: 'Establishment of Aurelia & Co.',
    detail:
      'Founded as a Chartered Accountancy practice built around statutory audit discipline, direct tax advisory, and structured financial reporting.',
  },
  {
    year: 'Practice Evolution',
    title: 'Expansion of Core Assurance & Tax Desks',
    detail:
      'Strengthened internal audit, Ind AS reporting advisory, corporate taxation, and indirect tax administration capabilities to serve growing corporate mandates.',
  },
  {
    year: 'Advisory Integration',
    title: 'Transaction, Valuation & FEMA Capabilities',
    detail:
      'Integrated financial due diligence, regulatory valuation, Virtual CFO support, and RBI FEMA / MCA corporate compliance under a unified practice structure.',
  },
  {
    year: 'Present',
    title: 'Multi-Office Presence Across Three Metro Centres',
    detail:
      'Serving domestic enterprises, promoter-led groups, and Indian subsidiaries from offices in Mumbai, Ahmedabad, and Bengaluru.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 bg-white border-b border-[#E2E4E9]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-16">
        {/* Two-column firm introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6 space-y-6">
            <span className="font-mono-tech text-[#9E7E43]">WHO WE ARE</span>
            <RevealText>
              <h2 className="font-display font-semibold text-[32px] sm:text-[42px] text-[#090D16]">
                An Established Practice. A Disciplined Approach.
              </h2>
            </RevealText>

            <div className="space-y-4 text-[15.5px] text-[#525866] leading-[1.72]">
              <p>
                Established in 2004, Aurelia &amp; Co. is an Indian Chartered Accountancy and
                financial advisory practice serving businesses across Mumbai, Ahmedabad, and
                Bengaluru. Our work encompasses statutory and internal audit, direct and indirect
                taxation, transaction advisory, valuation, and corporate regulatory compliance.
              </p>
              <p>
                Each engagement is approached through clear scoping, thorough documentation, and
                rigorous partner-level review. Rather than treating statutory compliance as an
                isolated annual exercise, we assist management teams and boards in building
                dependable financial reporting controls and clear regulatory governance.
              </p>
              <p>
                Professional independence, confidentiality, and adherence to the ethical standards
                of the Institute of Chartered Accountants of India (ICAI) guide every aspect of
                our practice.
              </p>
            </div>

            <div className="pt-4 border-t border-[#E2E4E9] grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <span className="font-mono-tech text-[#525866] block">ESTABLISHED</span>
                <p className="mt-1 font-display text-[20px] font-semibold text-[#090D16]">2004</p>
              </div>
              <div>
                <span className="font-mono-tech text-[#525866] block">OFFICES</span>
                <p className="mt-1 text-[14px] font-medium text-[#090D16]">
                  Mumbai, Ahmedabad &amp; Bengaluru
                </p>
              </div>
              <div>
                <span className="font-mono-tech text-[#525866] block">FOCUS</span>
                <p className="mt-1 text-[14px] font-medium text-[#090D16]">
                  Assurance, Tax &amp; Advisory
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="bg-[#F7F7F5] border border-[#E2E4E9] p-2.5 sm:p-3">
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#ECECE7]">
                <img
                  src="/images/about-practice.jpg"
                  alt="Advisory boardroom and statutory reference library at Aurelia & Co."
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="pt-3 pb-1 px-1 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[#525866]">
                <span>Technical diligence across reporting and regulatory obligations</span>
                <span className="font-mono-tech text-[#9E7E43]">FOUNDED 2004</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Secondary sub-section: Our Journey */}
        <div className="pt-12 border-t border-[#E2E4E9]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-mono-tech text-[#9E7E43]">FIRM PROFILE TIMELINE</span>
              <h3 className="mt-2 font-display font-semibold text-[26px] sm:text-[32px] text-[#090D16]">
                Our Journey
              </h3>
            </div>
            <p className="text-[13.5px] text-[#525866] max-w-md">
              A steady progression from foundational assurance and tax practice to integrated
              multi-city corporate advisory.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E2E4E9]">
            {JOURNEY_STEPS.map((step) => (
              <div
                key={step.year}
                className="p-6 border-r border-b border-[#E2E4E9] bg-[#F7F7F5]/45 flex flex-col justify-between gap-4"
              >
                <span className="font-mono-tech text-[#9E7E43]">{step.year}</span>
                <div>
                  <h4 className="font-display font-medium text-[18px] text-[#090D16] leading-snug">
                    {step.title}
                  </h4>
                  <p className="mt-2 text-[13.5px] text-[#525866] leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
