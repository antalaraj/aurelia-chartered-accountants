import React from 'react';
import { AnimatedCounter } from '../../components/animations/AnimatedCounter';

interface MetricItem {
  id: string;
  index: string;
  numericValue?: number;
  suffix?: string;
  displayText?: string;
  label: string;
  sublabel: string;
}

const METRICS: MetricItem[] = [
  {
    id: 'years',
    index: '01',
    numericValue: 22,
    suffix: '+',
    label: 'Years of Practice',
    sublabel: 'Established 2004 (Firm Overview)',
  },
  {
    id: 'offices',
    index: '02',
    numericValue: 3,
    label: 'Metro Offices',
    sublabel: 'Mumbai · Ahmedabad · Bengaluru',
  },
  {
    id: 'verticals',
    index: '03',
    numericValue: 4,
    label: 'Core Advisory Verticals',
    sublabel: 'Audit, Tax, Valuation & Corporate FEMA',
  },
  {
    id: 'standards',
    index: '04',
    displayText: 'Audit Quality',
    label: 'Standards-Aligned Audit Practice',
    sublabel: 'Quality control aligned with ICAI Auditing Standards (subject to credential confirmation)',
  },
];

export const BentoMetrics: React.FC = () => {
  return (
    <section aria-label="Practice Overview Metrics" className="bg-white border-b border-[#E2E4E9]">
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E4E9]">
        {METRICS.map((metric) => (
          <div
            key={metric.id}
            className="px-6 sm:px-8 py-8 flex flex-col justify-between gap-4 border-b sm:border-b-0 lg:border-b-0 border-[#E2E4E9] last:border-b-0"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[#9E7E43]">METRIC // {metric.index}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#E2E4E9]" aria-hidden="true" />
            </div>

            <div>
              <div className="font-display font-semibold text-[34px] sm:text-[40px] text-[#090D16] tracking-[-0.03em] leading-none">
                {metric.numericValue !== undefined ? (
                  <AnimatedCounter target={metric.numericValue} suffix={metric.suffix ?? ''} />
                ) : (
                  <span className="text-[28px] sm:text-[30px]">{metric.displayText}</span>
                )}
              </div>
              <p className="mt-2.5 text-[14.5px] font-medium text-[#090D16]">{metric.label}</p>
              <p className="mt-1 text-[12px] text-[#525866] leading-snug">{metric.sublabel}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
