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
    question: 'What types of entities and taxpayers does the firm assist?',
    answer:
      'Engagements cover private and unlisted companies, LLPs, partnership firms, and individual assessees. Work typically involves statutory or internal audits, annual income-tax computations and return preparation, GST reconciliations, financial due diligence, and MCA or FEMA compliance.',
  },
  {
    id: 'faq-audit-diff',
    question: 'What is the difference between statutory audit and internal audit?',
    answer:
      'A statutory audit is mandated under legislation such as the Companies Act, 2013 or income-tax audit thresholds to examine financial statements and issue an independent report. An internal audit evaluates internal controls, procurement and payment approvals, inventory handling, and compliance gaps to assist management.',
  },
  {
    id: 'faq-docs',
    question: 'What information is generally needed before starting an audit or tax assignment?',
    answer:
      'Depending on the scope, engagements typically begin with the trial balance, bank statements and loan balance confirmations, purchase and sales registers, GST returns (GSTR-1, GSTR-2B, GSTR-3B), Form 26AS/AIS/TIS statements, TDS challans, and prior-year tax returns or audit reports.',
  },
  {
    id: 'faq-gst-support',
    question: 'How are monthly GST reconciliation and return preparation handled?',
    answer:
      'Purchase and sales ledgers are checked each month against Form GSTR-2B so eligible matched Input Tax Credit, pending supplier invoices, and restricted credits are identified prior to preparing GSTR-1 and GSTR-3B. Annual GSTR-9 and Form GSTR-9C reconciliations build on those monthly schedules.',
  },
  {
    id: 'faq-fees',
    question: 'How are engagement scope and professional fees determined?',
    answer:
      'Professional fees reflect the agreed scope of work, volume of accounting transactions or reconciliations, regulatory complexity, and statutory reporting obligations. Written scope, management responsibilities, and fee terms are documented in an engagement letter before work commences.',
  },
  {
    id: 'faq-confidentiality',
    question: 'How are client financial records and confidentiality handled?',
    answer:
      'In accordance with ICAI confidentiality rules, financial records and working papers are restricted to the engagement team and supervising partner. Visitors should not upload PAN, Aadhaar, bank statements, or confidential files to public web forms or the non-authenticated preview workspace.',
  },
  {
    id: 'faq-initiate',
    question: 'How is an initial enquiry handled, and what happens once an engagement is accepted?',
    answer:
      'Where an authorised contact channel is active, an initial enquiry is reviewed for scope and potential conflicts of interest. Formal professional work begins only after conflict screening, a written engagement letter, and agreed document schedules are put in place.',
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
        <SectionTransition index="13" label="Frequently Asked Questions" variant="eyebrow" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <RevealText
              variant="word"
              text="Common Practice & Engagement Questions"
              className="font-display font-semibold text-[32px] sm:text-[40px] text-[#090D16]"
            />
            <FadeUp y={14} delay={0.1}>
              <p className="text-[14.5px] text-[#525866] leading-relaxed">
                Practical answers on documentation requirements, fee basis, confidentiality rules, and
                how assignments proceed from initial scoping to reporting.
              </p>
            </FadeUp>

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
                  Scope · Documentation · Confidentiality · Acceptance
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
