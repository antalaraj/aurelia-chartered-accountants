import React from 'react';
import { MapPin, ShieldCheck } from 'lucide-react';
import { RevealText } from '../../components/animations/RevealText';
import { FadeUp } from '../../components/animations/FadeUp';
import { SectionTransition } from '../../components/animations/SectionTransition';
import type { PartnerProfile } from '../../types';
import type { FirmPublicConfig } from '../../config/firmConfig';

interface PartnersSectionProps {
  partners: PartnerProfile[];
  firmConfig: FirmPublicConfig;
  loading: boolean;
}

const GovernanceCrestSvg: React.FC<{ variant: number }> = ({ variant }) => (
  <svg viewBox="0 0 96 48" fill="none" className="w-24 h-12 shrink-0" aria-hidden="true">
    <rect x="1" y="1" width="94" height="46" stroke="#E2E4E9" />
    {variant % 3 === 0 ? (
      <>
        <circle cx="24" cy="24" r="11" stroke="#9E7E43" strokeWidth="1.2" />
        <path d="M19 24 L22.5 27.5 L29.5 20.5" stroke="#10B981" strokeWidth="1.4" />
        <line x1="44" y1="19" x2="82" y2="19" stroke="#090D16" strokeOpacity="0.35" />
        <line x1="44" y1="29" x2="72" y2="29" stroke="#9E7E43" strokeOpacity="0.65" />
      </>
    ) : variant % 3 === 1 ? (
      <>
        <path d="M14 34 L22 20 L30 25 L38 14" stroke="#9E7E43" strokeWidth="1.4" />
        <circle cx="38" cy="14" r="2.5" fill="#10B981" />
        <line x1="48" y1="19" x2="84" y2="19" stroke="#090D16" strokeOpacity="0.35" />
        <line x1="48" y1="29" x2="74" y2="29" stroke="#9E7E43" strokeOpacity="0.65" />
      </>
    ) : (
      <>
        <rect x="14" y="14" width="20" height="20" stroke="#090D16" strokeOpacity="0.45" />
        <rect x="19" y="19" width="10" height="10" stroke="#9E7E43" strokeWidth="1.2" />
        <line x1="44" y1="19" x2="82" y2="19" stroke="#090D16" strokeOpacity="0.35" />
        <line x1="44" y1="29" x2="72" y2="29" stroke="#9E7E43" strokeOpacity="0.65" />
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
        <SectionTransition index="11" label="PRACTICE GOVERNANCE & LEADERSHIP" variant="eyebrow" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14">
          <div className="lg:col-span-7">
            <RevealText
              variant="word"
              text="Professional Leadership"
              className="font-display font-semibold text-[34px] sm:text-[46px] text-[#090D16] leading-[1.06]"
            />
          </div>
          <FadeUp y={16} delay={0.1} className="lg:col-span-5">
            <p className="text-[14.5px] text-[#525866] leading-relaxed">
              {showVerifiedProfiles
                ? 'Partner leadership across assurance, transaction advisory, and taxation verticals.'
                : firmConfig.leadershipGovernanceNote}
            </p>
          </FadeUp>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-32 bg-white border border-[#E2E4E9] animate-pulse" />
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
          /* Editorial Horizontal Practice Governance Ledger (Replaces 3 identical cards) */
          <div className="bg-white border border-[#E2E4E9] divide-y divide-[#E2E4E9]">
            {firmConfig.practiceVerticalLeads.map((vertical, idx) => (
              <FadeUp key={vertical.id} y={14} delay={idx * 0.08}>
                <article className="p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center hover:bg-[#F7F7F5]/65 transition-colors">
                  <div className="lg:col-span-4 flex items-center gap-5">
                    <GovernanceCrestSvg variant={idx} />
                    <div>
                      <span className="inline-flex items-center gap-1.5 font-mono-tech text-[#9E7E43]">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        PRACTICE VERTICAL
                      </span>
                      <h3 className="mt-1 font-display font-semibold text-[21px] text-[#090D16] leading-snug">
                        {vertical.vertical}
                      </h3>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <span className="font-mono-tech text-[#525866] block text-[10px]">
                      AREAS OF RESPONSIBILITY
                    </span>
                    <p className="text-[14px] text-[#090D16] mt-1 leading-relaxed">
                      {vertical.responsibilities}
                    </p>
                  </div>

                  <div className="lg:col-span-3 lg:text-right space-y-2">
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[#525866]">
                      <MapPin className="w-3 h-3 text-[#9E7E43]" />
                      {vertical.office}
                    </span>
                    <p className="text-[12px] text-[#525866] leading-relaxed">
                      {vertical.governanceNote}
                    </p>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
