import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { RevealText } from '../../components/animations/RevealText';
import { FadeUp } from '../../components/animations/FadeUp';
import type { FirmPublicConfig } from '../../config/firmConfig';
import { HeroFinancialIllustration } from './HeroFinancialIllustration';

interface HeroSectionProps {
  firmConfig: FirmPublicConfig;
  onJumpTo: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ firmConfig, onJumpTo }) => {
  const eyebrowParts = [
    firmConfig.firmName.toUpperCase(),
    firmConfig.designation.toUpperCase(),
  ];
  if (firmConfig.establishedYearConfirmed && firmConfig.establishedYear) {
    eyebrowParts.push(`EST. ${firmConfig.establishedYear}`);
  }

  const confirmedOffices = firmConfig.officesConfirmed
    ? firmConfig.offices.map((o) => o.city).join(' · ')
    : null;

  return (
    <section
      id="top"
      className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 bg-[#F7F7F5] border-b border-[#E2E4E9] overflow-x-clip"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left editorial column */}
        <div className="lg:col-span-6">
          <FadeUp y={10} duration={0.55}>
            <p className="font-mono-tech text-[#9E7E43] tracking-[0.12em] mb-5">
              {eyebrowParts.join(' | ')}
              {confirmedOffices ? ` · ${confirmedOffices.toUpperCase()}` : ''}
            </p>
          </FadeUp>

          <RevealText>
            <h1 className="font-display font-semibold text-[32px] sm:text-[42px] xl:text-[48px] text-[#090D16] leading-[1.1] tracking-[-0.03em]">
              Financial Clarity.
              <br />
              Professional Integrity.
              <br />
              Long-Term Perspective.
            </h1>
          </RevealText>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-[15.5px] sm:text-[16.5px] text-[#525866] max-w-lg leading-[1.68]"
          >
            Aurelia &amp; Co. is an Indian Chartered Accountancy practice working with corporate
            entities, partnerships, and individual taxpayers on statutory audits, direct tax and
            GST filings, financial due diligence, and regulatory reporting. Review our practice
            scope below or submit an initial enquiry to clarify assignment requirements.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => onJumpTo('practice-areas')}
              className="inline-flex items-center gap-2.5 bg-[#090D16] text-white px-5 py-3 text-[13.5px] font-medium hover:bg-[#1A2233] transition-colors group"
            >
              <span>Explore Practice Areas</span>
              <ArrowRight className="w-4 h-4 text-[#9E7E43] transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onJumpTo('contact')}
              className="inline-flex items-center gap-2 border border-[#E2E4E9] bg-white text-[#090D16] px-5 py-3 text-[13.5px] font-medium hover:border-[#090D16] transition-colors"
            >
              <span>Enquire About Scope</span>
              <ArrowDownRight className="w-4 h-4 text-[#525866]" />
            </button>
          </motion.div>
        </div>

        {/* Right column: Original editorial SVG financial illustration */}
        <div className="lg:col-span-6 flex items-center justify-center lg:justify-end">
          <HeroFinancialIllustration />
        </div>
      </div>
    </section>
  );
};
