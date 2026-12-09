import React from 'react';
import { MapPin, ShieldCheck } from 'lucide-react';
import { RevealText } from '../../components/animations/RevealText';
import { SectionTransition } from '../../components/animations/SectionTransition';
import type { PartnerProfile } from '../../types';
import type { FirmPublicConfig } from '../../config/firmConfig';

interface PartnersSectionProps {
  partners: PartnerProfile[];
  firmConfig: FirmPublicConfig;
  loading: boolean;
}

const GovernanceCrestSvg: React.FC<{ variant: number }> = ({ variant }) => (
  <svg viewBox="0 0 120 56" fill="none" className="w-24 h-12" aria-hidden="true">
    <rect x="2" y="2" width="116" height="52" stroke="#E2E4E9" />
    {variant % 3 === 0 ? (
      <>
        <circle cx="30" cy="28" r="14" stroke="#9E7E43" strokeWidth="1.2" />
        <path d="M24 28 L28 32 L36 24" stroke="#10B981" strokeWidth="1.4" />
        <line x1="54" y1="22" x2="102" y2="22" stroke="#090D16" strokeOpacity="0.35" />
        <line x1="54" y1="34" x2="90" y2="34" stroke="#9E7E43" strokeOpacity="0.6" />
      </>
    ) : variant % 3 === 1 ? (
      <>
        <path d="M18 40 L28 24 L38 30 L48 16" stroke="#9E7E43" strokeWidth="1.4" />
        <circle cx="48" cy="16" r="2.5" fill="#10B981" />
        <line x1="60" y1="22" x2="104" y2="22" stroke="#090D16" strokeOpacity="0.35" />
        <line x1="60" y1="34" x2="92" y2="34" stroke="#9E7E43" strokeOpacity="0.6" />
      </>
    ) : (
      <>
        <rect x="18" y="16" width="24" height="24" stroke="#090D16" strokeOpacity="0.45" />
        <rect x="24" y="22" width="12" height="12" stroke="#9E7E43" strokeWidth="1.2" />
        <line x1="54" y1="22" x2="102" y2="22" stroke="#090D16" strokeOpacity="0.35" />
        <line x1="54" y1="34" x2="90" y2="34" stroke="#9E7E43" strokeOpacity="0.6" />
      </>
    )}
  </svg>
);

export const PartnersSection: React.FC<PartnersSectionProps> = ({
  partners,
  firmConfig,
  loading,
}) => {
  const showVerifiedProfiles = firmConfig.leadershipPublished && partners.length > 0;

  return (
    <section
      id="partners"
      className="py-20 sm:py-28 bg-[#F7F7F5] border-b border-[#E2E4E9]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionTransition index="11" label="PRACTICE GOVERNANCE & LEADERSHIP" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <RevealText
              variant="word"
              text="Professional Leadership"
              className="font-display font-semibold text-[32px] sm:text-[42px] text-[#090D16]"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] text-[#525866] leading-relaxed">
              {showVerifiedProfiles
                ? 'Partner leadership across assurance, transaction advisory, and taxation verticals.'
                : firmConfig.leadershipGovernanceNote}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-72 bg-white border border-[#E2E4E9] animate-pulse" />
            ))}
          </div>
        ) : showVerifiedProfiles ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {partners.map((partner, idx) => (
              <article
                key={partner.id}
                className="group bg-white border border-[#E2E4E9] hover:border-[#9E7E43] transition-colors flex flex-col justify-between overflow-hidden"
              >
                <div className="bg-[#EFEFE9] border-b border-[#E2E4E9] px-6 py-5 flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[#9E7E43]">{partner.credentials}</span>
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[#525866]">
                    <MapPin className="w-3 h-3 text-[#9E7E43]" />
                    {partner.office}
                  </span>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <div className="mb-4">
                      <GovernanceCrestSvg variant={idx} />
                    </div>
                    <h3 className="font-display font-semibold text-[22px] text-[#090D16]">
                      {partner.name}
                    </h3>
                    <p className="text-[13.5px] font-medium text-[#525866] mt-0.5">
                      {partner.role}
                    </p>

                    <div className="mt-4 pt-4 border-t border-[#E2E4E9]">
                      <span className="font-mono-tech text-[#525866] block">
                        AREAS OF RESPONSIBILITY
                      </span>
                      <p className="text-[13.5px] font-medium text-[#090D16] mt-1">
                        {partner.domain}
                      </p>
                    </div>

                    <p className="mt-3 text-[13.5px] text-[#525866] leading-relaxed">
                      {partner.bio}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E2E4E9] flex items-center justify-between text-[11.5px] text-[#525866]">
                    <span>{partner.experience}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {firmConfig.practiceVerticalLeads.map((vertical, idx) => (
              <article
                key={vertical.id}
                className="group relative bg-white border border-[#E2E4E9] hover:border-[#9E7E43] transition-colors p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E2E4E9]">
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[#9E7E43]">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      PRACTICE VERTICAL
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[#525866]">
                      <MapPin className="w-3 h-3 text-[#9E7E43]" />
                      {vertical.office}
                    </span>
                  </div>

                  <div className="pt-1">
                    <GovernanceCrestSvg variant={idx} />
                  </div>

                  <h3 className="font-display font-semibold text-[21px] text-[#090D16] leading-snug">
                    {vertical.vertical}
                  </h3>

                  <div>
                    <span className="font-mono-tech text-[#525866] block">
                      AREAS OF RESPONSIBILITY
                    </span>
                    <p className="text-[14px] text-[#090D16] mt-1 leading-relaxed">
                      {vertical.responsibilities}
                    </p>
                  </div>
                </div>

                <p className="pt-4 border-t border-[#E2E4E9] text-[12.5px] text-[#525866] leading-relaxed">
                  {vertical.governanceNote}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
