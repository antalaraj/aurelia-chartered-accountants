import React from 'react';

interface SectionTransitionProps {
  index: string;
  label: string;
  dark?: boolean;
}

/**
 * Editorial architectural seam header displaying section coordinates with crisp registration ticks.
 */
export const SectionTransition: React.FC<SectionTransitionProps> = ({
  index,
  label,
  dark = false,
}) => {
  return (
    <div
      className={`flex items-center justify-between gap-4 pb-6 mb-10 border-b ${
        dark ? 'border-white/10' : 'border-[#E2E4E9]'
      }`}
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center w-6 h-6 border border-[#9E7E43]/50 font-mono-tech text-[10px] text-[#9E7E43]"
        >
          {index}
        </span>
        <span className="font-mono-tech text-[#9E7E43]">{label}</span>
      </div>

      <div aria-hidden="true" className="hidden sm:flex items-center gap-1.5">
        <span className={`w-10 h-px ${dark ? 'bg-white/15' : 'bg-[#E2E4E9]'}`} />
        <span className="w-1.5 h-1.5 rotate-45 border border-[#9E7E43]" />
        <span className={`w-3 h-px ${dark ? 'bg-white/15' : 'bg-[#E2E4E9]'}`} />
      </div>
    </div>
  );
};
