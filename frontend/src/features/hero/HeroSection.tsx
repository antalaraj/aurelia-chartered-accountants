import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { RevealText } from '../../components/animations/RevealText';

interface HeroSectionProps {
  onJumpTo: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onJumpTo }) => {
  return (
    <section
      id="top"
      className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 bg-[#F7F7F5] border-b border-[#E2E4E9]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left editorial column */}
        <div className="lg:col-span-6">
          <p className="font-mono-tech text-[#9E7E43] tracking-[0.12em] mb-6">
            AURELIA &amp; CO. | CHARTERED ACCOUNTANTS | EST. 2004
          </p>

          <RevealText>
            <h1 className="font-display font-semibold text-[38px] sm:text-[52px] xl:text-[58px] text-[#090D16] leading-[1.06] tracking-[-0.035em]">
              Financial Clarity.
              <br />
              Professional Integrity.
              <br />
              Long-Term Perspective.
            </h1>
          </RevealText>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-[16px] sm:text-[17px] text-[#525866] max-w-xl leading-[1.68]"
          >
            Aurelia &amp; Co. provides professional services across audit and assurance, taxation,
            transaction advisory and corporate compliance. Our approach combines technical
            knowledge, structured processes and a commitment to professional responsibility.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => onJumpTo('practice-areas')}
              className="inline-flex items-center gap-2.5 bg-[#090D16] text-white px-6 py-3.5 text-[13.5px] font-medium hover:bg-[#1A2233] transition-colors group"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4 text-[#9E7E43] transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onJumpTo('about')}
              className="inline-flex items-center gap-2 border border-[#E2E4E9] bg-white text-[#090D16] px-6 py-3.5 text-[13.5px] font-medium hover:border-[#090D16] transition-colors"
            >
              <span>Discover Our Firm</span>
              <ArrowDownRight className="w-4 h-4 text-[#525866]" />
            </button>
          </motion.div>

          <div className="mt-10 pt-6 border-t border-[#E2E4E9] flex flex-wrap items-center gap-x-8 gap-y-2 text-[12.5px] text-[#525866]">
            <span>Audit &amp; Assurance</span>
            <span className="text-[#E2E4E9]" aria-hidden="true">/</span>
            <span>Direct &amp; Indirect Tax</span>
            <span className="text-[#E2E4E9]" aria-hidden="true">/</span>
            <span>Transaction &amp; Valuation</span>
            <span className="text-[#E2E4E9]" aria-hidden="true">/</span>
            <span>Corporate &amp; FEMA</span>
          </div>
        </div>

        {/* Right column: Editorial architectural office photography */}
        <motion.div
          initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.2 }}
          animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
          transition={{ duration: 0.95, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <figure className="bg-white border border-[#E2E4E9] p-2.5 sm:p-3">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECECE7]">
              <img
                src="/images/hero-office.jpg"
                alt="Minimalist architectural conference and advisory office interior at Aurelia & Co."
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="pt-3 pb-1 px-1 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[#525866]">
              <span>Mumbai · Ahmedabad · Bengaluru</span>
              <span className="font-mono-tech text-[#9E7E43]">
                CHARTERED ACCOUNTANCY &amp; ADVISORY
              </span>
            </figcaption>
          </figure>
        </motion.div>
      </div>
    </section>
  );
};
