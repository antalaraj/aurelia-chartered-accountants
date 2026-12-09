import React from 'react';
import { FadeUp } from './FadeUp';

interface SectionTransitionProps {
  index?: string;
  label: string;
  dark?: boolean;
  variant?: 'seam' | 'eyebrow';
}

/**
 * Architectural section marker supporting either full-width registration seams
 * between contrasting bands or restrained inline editorial eyebrows, with subtle fade-up entry.
 */
export const SectionTransition: React.FC<SectionTransitionProps> = ({
  index,
  label,
  dark = false,
  variant = 'seam',
}) => {
  if (variant === 'eyebrow') {
    return (
      <FadeUp y={10} duration={0.56} className="mb-4">
        <div className="flex items-center gap-3">
          {index && (
            <span className="font-mono-tech text-[10.5px] text-[#9E7E43]">{index}</span>
          )}
          <span aria-hidden="true" className="w-6 h-px bg-[#9E7E43]/70" />
          <span
            className={`font-mono-tech text-[10.5px] ${
              dark ? 'text-white/70' : 'text-[#525866]'
            }`}
          >
            {label}
          </span>
        </div>
      </FadeUp>
    );
  }

  return (
    <FadeUp y={12} duration={0.6}>
      <div
        className={`flex items-center justify-between gap-4 pb-6 mb-10 border-b ${
          dark ? 'border-white/10' : 'border-[#E2E4E9]'
        }`}
      >
        <div className="flex items-center gap-3">
          {index && (
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center w-6 h-6 border border-[#9E7E43]/50 font-mono-tech text-[10px] text-[#9E7E43]"
            >
              {index}
            </span>
          )}
          <span className="font-mono-tech text-[#9E7E43]">{label}</span>
        </div>

        <div aria-hidden="true" className="hidden sm:flex items-center gap-1.5">
          <span className={`w-10 h-px ${dark ? 'bg-white/15' : 'bg-[#E2E4E9]'}`} />
          <span className="w-1.5 h-1.5 rotate-45 border border-[#9E7E43]" />
          <span className={`w-3 h-px ${dark ? 'bg-white/15' : 'bg-[#E2E4E9]'}`} />
        </div>
      </div>
    </FadeUp>
  );
};
