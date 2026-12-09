import React from 'react';
import { MapPin } from 'lucide-react';
import { RevealText } from '../../components/animations/RevealText';
import type { PartnerProfile } from '../../types';

interface PartnersSectionProps {
  partners: PartnerProfile[];
  loading: boolean;
}

export const PartnersSection: React.FC<PartnersSectionProps> = ({ partners, loading }) => {
  return (
    <section
      id="partners"
      className="py-20 sm:py-28 bg-[#F7F7F5] border-b border-[#E2E4E9]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <span className="font-mono-tech text-[#9E7E43]">
              SECTION 08 // PARTNERS &amp; LEADERSHIP
            </span>
            <RevealText className="mt-3">
              <h2 className="font-display font-semibold text-[32px] sm:text-[42px] text-[#090D16]">
                Practice Leadership
              </h2>
            </RevealText>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] text-[#525866]">
              Leadership directory across the firm&apos;s assurance, valuation, and regulatory
              verticals. Individual credentials and registration particulars are published upon
              firm confirmation.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-96 bg-white border border-[#E2E4E9] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {partners.map((partner, idx) => (
              <article
                key={partner.id}
                className="bg-white border border-[#E2E4E9] flex flex-col justify-between overflow-hidden group"
              >
                {/* Architectural editorial portrait placeholder (no invented emblems) */}
                <div className="relative h-56 bg-[#090D16] text-white p-6 flex flex-col justify-between overflow-hidden border-b border-[#E2E4E9]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-25"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
                      backgroundSize: '28px 28px',
                    }}
                  />
                  <div className="relative flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[#9E7E43]">
                      PARTNER // 0{idx + 1}
                    </span>
                    <span className="font-mono-tech text-[10px] text-white/75 border border-white/20 px-2 py-0.5">
                      FIRM LEADERSHIP
                    </span>
                  </div>

                  <div className="relative flex items-end justify-between gap-4">
                    <div className="w-16 h-16 border border-[#9E7E43]/60 bg-[#101624] flex items-center justify-center font-display text-[22px] font-semibold tracking-tight text-white">
                      {partner.initials}
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-white/75">
                      <MapPin className="w-3 h-3 text-[#9E7E43]" />
                      {partner.office}
                    </span>
                  </div>
                </div>

                {/* Partner details */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <p className="font-mono-tech text-[#9E7E43]">{partner.credentials}</p>
                    <h3 className="mt-1.5 font-display font-semibold text-[22px] text-[#090D16]">
                      {partner.name}
                    </h3>
                    <p className="text-[13px] font-medium text-[#525866] mt-0.5">{partner.role}</p>

                    <div className="mt-4 pt-4 border-t border-[#E2E4E9]">
                      <span className="font-mono-tech text-[#525866] block">DOMAIN FOCUS</span>
                      <p className="text-[13.5px] font-medium text-[#090D16] mt-1">
                        {partner.domain}
                      </p>
                    </div>

                    <p className="mt-3 text-[13.5px] text-[#525866] leading-relaxed">
                      {partner.bio}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E2E4E9] flex items-center justify-between text-[11px] text-[#525866]">
                    <span>{partner.experience}</span>
                    <span className="font-mono-tech text-[#525866]">SUBJECT TO CONFIRMATION</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
