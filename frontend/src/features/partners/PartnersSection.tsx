import React from 'react';
import { MapPin, ShieldCheck } from 'lucide-react';
import { RevealText } from '../../components/animations/RevealText';
import type { PartnerProfile } from '../../types';
import type { FirmPublicConfig } from '../../config/firmConfig';

interface PartnersSectionProps {
  partners: PartnerProfile[];
  firmConfig: FirmPublicConfig;
  loading: boolean;
}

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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <span className="font-mono-tech text-[#9E7E43]">PRACTICE GOVERNANCE &amp; LEADERSHIP</span>
            <RevealText className="mt-3">
              <h2 className="font-display font-semibold text-[32px] sm:text-[42px] text-[#090D16]">
                Professional Leadership
              </h2>
            </RevealText>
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
            {partners.map((partner) => (
              <article
                key={partner.id}
                className="bg-white border border-[#E2E4E9] flex flex-col justify-between overflow-hidden"
              >
                <div className="bg-[#EFEFE9] border-b border-[#E2E4E9] px-6 py-7 flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[#9E7E43]">{partner.credentials}</span>
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[#525866]">
                    <MapPin className="w-3 h-3 text-[#9E7E43]" />
                    {partner.office}
                  </span>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                  <div>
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
            {firmConfig.practiceVerticalLeads.map((vertical) => (
              <article
                key={vertical.id}
                className="bg-white border border-[#E2E4E9] p-7 flex flex-col justify-between gap-6"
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
