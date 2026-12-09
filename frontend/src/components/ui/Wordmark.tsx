import React from 'react';

interface WordmarkProps {
  inverted?: boolean;
  size?: 'sm' | 'md';
}

export const Wordmark: React.FC<WordmarkProps> = ({ inverted = false, size = 'md' }) => {
  return (
    <div className="inline-flex flex-col select-none">
      <span
        className={`font-display font-semibold tracking-[-0.03em] leading-none ${
          size === 'sm' ? 'text-[17px]' : 'text-[20px]'
        } ${inverted ? 'text-white' : 'text-[#090D16]'}`}
      >
        Aurelia &amp; Co.
      </span>
      <span
        className={`font-mono-tech mt-1 text-[9.5px] tracking-[0.14em] leading-none ${
          inverted ? 'text-[#A0A8B8]' : 'text-[#525866]'
        }`}
      >
        CHARTERED ACCOUNTANTS
      </span>
    </div>
  );
};
