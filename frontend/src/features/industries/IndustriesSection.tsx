import React from 'react';
import { RevealText } from '../../components/animations/RevealText';

const INDUSTRIES = [
  {
    index: '01',
    name: 'Manufacturing & Industrial Enterprises',
    considerations:
      'Costing and inventory valuation controls, multi-plant GST input tax credit reconciliation, fixed asset capitalisation, and statutory CARO reporting.',
  },
  {
    index: '02',
    name: 'Banking & Financial Services',
    considerations:
      'Internal control reviews, Ind AS financial instrument recognition, income recognition and provisioning norms, and regulatory compliance monitoring.',
  },
  {
    index: '03',
    name: 'Information Technology & Technology Services',
    considerations:
      'Export of services zero-rated GST procedures, cross-border withholding tax and DTAA documentation, transfer pricing support, and revenue recognition.',
  },
  {
    index: '04',
    name: 'Real Estate & Infrastructure',
    considerations:
      'Percentage-of-completion revenue accounting, project-wise GST taxability and credit reversal rules, RERA financial disclosures, and SPV structuring.',
  },
  {
    index: '05',
    name: 'Trading & Distribution',
    considerations:
      'Working capital cycle reviews, e-way bill and GSTR-2B reconciliation, TDS/TCS compliance on merchandise transactions, and margin variance controls.',
  },
  {
    index: '06',
    name: 'Professional Services',
    considerations:
      'Partnership and LLP governance, unbilled revenue cut-off verification, retainer tax withholding reconciliations, and partner capital accounting.',
  },
  {
    index: '07',
    name: 'Startups & Emerging Businesses',
    considerations:
      'Entity structuring, RBI FIRMS filings for foreign equity inflows, statutory valuations, cap-table hygiene, and founder MIS reporting frameworks.',
  },
  {
    index: '08',
    name: 'Healthcare & Other Service Enterprises',
    considerations:
      'GST exemption vs. taxable service classification, equipment leasing accounting, vendor TDS compliance, and multi-location internal audit controls.',
  },
];

export const IndustriesSection: React.FC = () => {
  return (
    <section
      id="industries"
      className="py-20 sm:py-28 bg-white border-b border-[#E2E4E9]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <span className="font-mono-tech text-[#9E7E43]">INDUSTRIES WE SERVE</span>
            <RevealText className="mt-3">
              <h2 className="font-display font-semibold text-[32px] sm:text-[42px] text-[#090D16]">
                Industry Experience &amp; Business Understanding
              </h2>
            </RevealText>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] text-[#525866] leading-relaxed">
              Accounting standards, tax regulations, and internal control priorities vary
              significantly across sectors. Below is an overview of typical regulatory and
              financial considerations across industry verticals.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E2E4E9]">
          {INDUSTRIES.map((ind) => (
            <article
              key={ind.index}
              className="p-6 sm:p-7 border-r border-b border-[#E2E4E9] bg-[#F7F7F5]/35 hover:bg-[#F7F7F5] transition-colors flex flex-col justify-between gap-4"
            >
              <div>
                <span className="font-mono-tech text-[#9E7E43]">{ind.index}</span>
                <h3 className="mt-3 font-display font-medium text-[19px] text-[#090D16] leading-snug">
                  {ind.name}
                </h3>
              </div>
              <p className="text-[13.5px] text-[#525866] leading-relaxed">{ind.considerations}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
