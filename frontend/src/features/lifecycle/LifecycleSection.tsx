import React from 'react';
import { RevealText } from '../../components/animations/RevealText';

const LIFECYCLE_STAGES = [
  {
    step: '01',
    title: 'Business Establishment',
    detail:
      'Entity structure evaluations across private companies, LLPs, and subsidiaries, alongside initial MCA and tax registrations.',
  },
  {
    step: '02',
    title: 'Financial Reporting',
    detail:
      'Alignment of chart of accounts, AS / Ind AS accounting policies, and monthly management reporting packs.',
  },
  {
    step: '03',
    title: 'Statutory Audit Requirements',
    detail:
      'Independent audit examinations under the Companies Act, 2013, CARO reporting, and IFCoFR control assessments.',
  },
  {
    step: '04',
    title: 'Tax Compliance',
    detail:
      'Corporate tax computations, advance tax projections, TDS return filings, and monthly/annual GST reconciliations.',
  },
  {
    step: '05',
    title: 'Corporate Restructuring',
    detail:
      'Accounting, valuation, and regulatory compliance support during capital reorganisations, amalgamations, or entity transitions.',
  },
  {
    step: '06',
    title: 'Financial Due Diligence',
    detail:
      'Historical earnings normalisation, working capital analysis, and diligence readiness during investment or acquisition processes.',
  },
  {
    step: '07',
    title: 'Regulatory Obligations',
    detail:
      'Ongoing MCA / ROC event-based filings and RBI FEMA reporting including FC-GPR, FC-TRS, and annual FLA returns.',
  },
  {
    step: '08',
    title: 'Ongoing Advisory Requirements',
    detail:
      'Virtual CFO oversight, board pack preparation, budget variance tracking, and periodic governance consultations.',
  },
];

export const LifecycleSection: React.FC = () => {
  return (
    <section
      id="lifecycle"
      className="py-20 sm:py-28 bg-white border-b border-[#E2E4E9]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <span className="font-mono-tech text-[#9E7E43]">CLIENT RELATIONSHIP</span>
            <RevealText className="mt-3">
              <h2 className="font-display font-semibold text-[32px] sm:text-[42px] text-[#090D16]">
                Professional Support Across the Business Lifecycle
              </h2>
            </RevealText>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] text-[#525866] leading-relaxed">
              As an enterprise evolves from incorporation through expansion and institutional
              governance, financial reporting and statutory obligations grow in complexity.
              Services are scoped selectively to match each stage of growth.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E2E4E9]">
          {LIFECYCLE_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="p-6 border-r border-b border-[#E2E4E9] bg-[#F7F7F5]/35 flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[#9E7E43]">Stage {stage.step}</span>
                <span className="h-px w-6 bg-[#E2E4E9]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display font-medium text-[18.5px] text-[#090D16] leading-snug">
                  {stage.title}
                </h3>
                <p className="mt-2 text-[13.5px] text-[#525866] leading-relaxed">{stage.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
