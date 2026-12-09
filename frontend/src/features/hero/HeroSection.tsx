import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowRight, Activity, AlertCircle } from 'lucide-react';
import { RevealText } from '../../components/animations/RevealText';

interface TelemetryRow {
  date: string;
  filing: string;
  tag: string;
  status: string;
  dotColor: string;
}

const TELEMETRY_ROWS: TelemetryRow[] = [
  {
    date: 'Dec 11',
    filing: 'GSTR-1 (Outward Supplies)',
    tag: 'GST',
    status: 'Scheduled (Demo)',
    dotColor: 'bg-[#10B981]',
  },
  {
    date: 'Dec 15',
    filing: 'Advance Tax Q3 Instalment',
    tag: 'DIRECT TAX',
    status: 'In Review (Demo)',
    dotColor: 'bg-[#9E7E43]',
  },
  {
    date: 'Dec 20',
    filing: 'GSTR-3B Monthly Summary',
    tag: 'GST',
    status: 'Awaiting Data (Demo)',
    dotColor: 'bg-[#9E7E43]',
  },
  {
    date: 'Dec 31',
    filing: 'GSTR-9 / 9C & Belated ITR',
    tag: 'ANNUAL / ITR',
    status: 'Needs Verification',
    dotColor: 'bg-[#525866]',
  },
];

interface HeroSectionProps {
  apiConnected: boolean | null;
  onJumpTo: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ apiConnected, onJumpTo }) => {
  return (
    <section
      id="top"
      className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 border-b border-[#E2E4E9] overflow-hidden"
    >
      {/* Subtle architectural ledger backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, #E2E4E9 1px, transparent 1px), linear-gradient(to bottom, #E2E4E9 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.45), transparent 88%)',
        }}
      />

      <div className="relative max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left editorial column */}
        <div className="lg:col-span-7 pt-2">
          <div className="flex flex-wrap items-center gap-3 mb-7">
            <span className="font-mono-tech text-[#525866] tracking-[0.12em]">
              CHARTERED ACCOUNTANTS • EST. 2004
            </span>
            <span className="h-3 w-px bg-[#E2E4E9]" aria-hidden="true" />
            <span className="font-mono-tech text-[#9E7E43]">
              MUMBAI · AHMEDABAD · BENGALURU
            </span>
          </div>

          <RevealText>
            <h1 className="font-display font-semibold text-[40px] sm:text-[56px] xl:text-[64px] text-[#090D16] leading-[1.06] tracking-[-0.035em] max-w-2xl">
              Precision in Assurance.
              <br />
              Clarity in Governance.
            </h1>
          </RevealText>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-[16px] sm:text-[17px] text-[#525866] max-w-xl leading-[1.65]"
          >
            Aurelia &amp; Co. is a Chartered Accountancy and financial advisory practice providing
            audit, taxation, transaction and corporate compliance services across Mumbai, Ahmedabad
            and Bengaluru.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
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
              onClick={() => onJumpTo('framework')}
              className="inline-flex items-center gap-2 border border-[#E2E4E9] bg-white text-[#090D16] px-5 py-3 text-[13.5px] font-medium hover:border-[#090D16] transition-colors"
            >
              <span>Our Framework</span>
              <ArrowDownRight className="w-4 h-4 text-[#525866]" />
            </button>
          </motion.div>

          <div className="mt-8 pt-6 border-t border-[#E2E4E9] flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px] text-[#525866]">
            <span className="inline-flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full ${
                  apiConnected === true
                    ? 'bg-[#10B981]'
                    : apiConnected === false
                      ? 'bg-[#9E7E43]'
                      : 'bg-[#525866]'
                }`}
              />
              {apiConnected === true
                ? 'FastAPI Backend Connected'
                : apiConnected === false
                  ? 'Demo Fallback Mode (Local Preview)'
                  : 'Checking API Status...'}
            </span>
            <span className="font-mono-tech text-[#525866]">
              DEMONSTRATION APPLICATION · ILLUSTRATIVE DATA
            </span>
          </div>
        </div>

        {/* Right column: Live Statutory Telemetry Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative bg-[#090D16] text-white border border-[#1E2536] p-6 sm:p-7 shadow-xl overflow-hidden">
            {/* Subtle animated coordinate grid inside dark card */}
            <motion.div
              aria-hidden="true"
              animate={{ opacity: [0.16, 0.28, 0.16] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
                backgroundSize: '32px 32px',
              }}
            />

            <div className="relative">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 text-[#10B981]" />
                  <span className="font-mono-tech text-[#10B981]">STATUTORY TELEMETRY</span>
                </div>
                <span className="font-mono-tech text-[#9E7E43] border border-[#9E7E43]/40 px-2 py-0.5">
                  DECEMBER 2026
                </span>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-2">
                <h2 className="font-display text-[20px] font-medium text-white tracking-[-0.02em]">
                  Compliance Overview
                </h2>
                <span className="font-mono-tech text-white/60">FY 2026–27</span>
              </div>
              <p className="text-[12.5px] text-white/65 mt-1">
                Upcoming illustrative statutory checkpoints across GST &amp; Direct Tax desks.
              </p>

              <div className="mt-5 divide-y divide-white/10 border-t border-b border-white/10">
                {TELEMETRY_ROWS.map((row) => (
                  <div
                    key={row.date + row.filing}
                    className="py-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="font-mono-tech text-[#9E7E43] shrink-0 pt-0.5 w-14">
                        {row.date}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[13.5px] font-medium text-white truncate">
                          {row.filing}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="font-mono-tech text-[10px] text-white/55">
                            {row.tag}
                          </span>
                        </div>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 shrink-0 text-[11.5px] text-white/80">
                      <span className={`w-1.5 h-1.5 rounded-full ${row.dotColor}`} />
                      <span className="hidden sm:inline">{row.status}</span>
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-white/60">
                <span className="inline-flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 text-[#9E7E43] shrink-0" />
                  Illustrative demonstration data — verify applicable statutory notifications.
                </span>
                <button
                  type="button"
                  onClick={() => onJumpTo('compliance')}
                  className="font-mono-tech text-[#9E7E43] hover:text-white transition-colors self-start sm:self-auto shrink-0"
                >
                  OPEN TRACKER →
                </button>
              </div>

              <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between font-mono-tech text-[10px] text-white/45">
                <span>LAST DEMO REFRESH: DEC 09, 2026</span>
                <span>4 SAMPLE FILINGS</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
