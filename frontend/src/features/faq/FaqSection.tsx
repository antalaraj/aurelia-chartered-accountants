import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RevealText } from '../../components/animations/RevealText';
import { FadeUp } from '../../components/animations/FadeUp';
import { SectionTransition } from '../../components/animations/SectionTransition';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-services',
    question: 'What services does a Chartered Accountancy firm provide?',
    answer:
      'A Chartered Accountancy firm typically provides statutory and internal audit, tax audit, direct and indirect tax advisory and return compliance, GST reconciliation and representation, financial due diligence, business valuation, Virtual CFO support, and corporate or foreign exchange regulatory filings.',
  },
  {
    id: 'faq-audit-diff',
    question: 'What is the difference between statutory audit and internal audit?',
    answer:
      'A statutory audit is a legally mandated examination of an entity’s financial statements to express an independent opinion on whether they present a true and fair view under applicable accounting and auditing standards. An internal audit is a risk-focused review of internal controls, operational processes, and governance practices designed to assist management and the Audit Committee.',
  },
  {
    id: 'faq-tax-audit',
    question: 'When might a business require a tax audit?',
    answer:
      'Tax audit applicability depends on turnover, gross receipts, presumptive taxation elections, and profit thresholds prescribed under Indian income-tax legislation as amended from time to time. Entities approaching applicable thresholds should have their turnover and transaction records reviewed against prevailing statutory provisions.',
  },
  {
    id: 'faq-gst-support',
    question: 'What support is available for GST compliance?',
    answer:
      'GST assistance generally covers monthly and quarterly return preparation (such as GSTR-1 and GSTR-3B), reconciliation of purchase registers with auto-drafted GSTR-2B input tax credit statements, annual GSTR-9 and GSTR-9C reconciliations, and preparation of factual submissions in response to departmental scrutiny notices.',
  },
  {
    id: 'faq-fdd',
    question: 'What is financial due diligence?',
    answer:
      'Financial due diligence is an independent review of a target business’s historical financial performance, quality of earnings, net working capital requirements, indebtedness, and contingent tax or regulatory exposures prior to an investment, acquisition, or restructuring.',
  },
  {
    id: 'faq-initiate',
    question: 'How can a business initiate an engagement?',
    answer:
      'Prospective engagements begin with an introductory conversation to understand the entity’s structure, statutory timelines, and scope requirements, followed by independence checks and the issuance of a formal engagement letter defining scope, responsibilities, and deliverables.',
  },
  {
    id: 'faq-consultation-info',
    question: 'What information is generally required for an initial consultation?',
    answer:
      'An initial discussion generally requires only high-level context such as the nature of the entity (company, LLP, partnership, or individual), industry sector, relevant financial year or transaction timeline, and the specific compliance or advisory areas under consideration. Confidential financial records should only be shared after formal onboarding.',
  },
];

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faqs" className="py-20 sm:py-28 bg-[#F7F7F5] border-b border-[#E2E4E9] overflow-x-clip">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionTransition index="13" label="FREQUENTLY ASKED QUESTIONS" variant="eyebrow" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <RevealText
              variant="word"
              text="Common Practice & Engagement Questions"
              className="font-display font-semibold text-[32px] sm:text-[40px] text-[#090D16]"
            />
            <FadeUp y={14} delay={0.1}>
              <p className="text-[14.5px] text-[#525866] leading-relaxed">
                General informational overview regarding assurance, taxation, diligence, and how
                engagements are structured. Responses below do not constitute personalised legal or
                tax advice.
              </p>
            </FadeUp>

            {/* Left Column Architectural Reference Diagram */}
            <FadeUp y={16} delay={0.16}>
              <div className="hidden lg:block bg-white border border-[#E2E4E9] p-5">
                <svg viewBox="0 0 320 110" fill="none" className="w-full h-auto" aria-hidden="true">
                  <line x1="16" y1="24" x2="304" y2="24" stroke="#E2E4E9" />
                  <line x1="16" y1="56" x2="304" y2="56" stroke="#E2E4E9" />
                  <line x1="16" y1="88" x2="304" y2="88" stroke="#E2E4E9" />
                  <circle cx="48" cy="24" r="4" fill="#090D16" />
                  <circle cx="156" cy="56" r="4" fill="#9E7E43" />
                  <circle cx="256" cy="88" r="4" fill="#10B981" />
                  <path d="M48 24 L156 56 L256 88" stroke="#9E7E43" strokeOpacity="0.6" strokeWidth="1.2" />
                </svg>
                <p className="mt-2 font-mono-tech text-[10px] text-[#525866]">
                  SCOPE CLARITY · INDEPENDENCE · ENGAGEMENT CHARTER
                </p>
              </div>
            </FadeUp>
          </div>

          <div className="lg:col-span-7 border-t border-[#E2E4E9] bg-white border-x">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `${item.id}-panel`;
              return (
                <FadeUp
                  key={item.id}
                  y={12}
                  delay={idx * 0.04}
                  className={`border-b border-[#E2E4E9] transition-colors ${
                    isOpen ? 'border-l-2 border-l-[#9E7E43]' : ''
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(item.id)}
                      className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-[#F7F7F5]/60 transition-colors"
                    >
                      <div className="flex items-start gap-3.5">
                        <span className="font-mono-tech text-[#9E7E43] mt-1 shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="font-display font-medium text-[17px] sm:text-[18px] text-[#090D16] leading-snug">
                          {item.question}
                        </span>
                      </div>
                      {/* Animated Plus / Minus SVG */}
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                        className="w-4 h-4 shrink-0 text-[#9E7E43]"
                      >
                        <line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="1.5" />
                        <line
                          x1="8"
                          y1="2"
                          x2="8"
                          y2="14"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          style={{
                            transform: isOpen ? 'rotate(90deg) scaleY(0)' : 'rotate(0deg) scaleY(1)',
                            transformOrigin: '8px 8px',
                            transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
                          }}
                        />
                      </svg>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pl-14 pb-6 text-[14.5px] text-[#525866] leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
