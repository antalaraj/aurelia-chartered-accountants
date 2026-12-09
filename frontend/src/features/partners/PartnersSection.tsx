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
            <span className="font-mono-tech text-[#9E7E43]">LEADERSHIP DIRECTORY</span>
            <RevealText className="mt-3">
              <h2 className="font-display font-semibold text-[32px] sm:text-[42px] text-[#090D16]">
                Professional Leadership
              </h2>
            </RevealText>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[14.5px] text-[#525866] leading-relaxed">
              Leadership profiles across our assurance, transaction advisory, and taxation
              verticals. Individual ICAI registration particulars and authorised partner photographs
              are published upon formal firm confirmation.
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
            {partners.map((partner) => (
              <article
                key={partner.id}
                className="bg-white border border-[#E2E4E9] flex flex-col justify-between overflow-hidden"
              >
                {/* Restrained portrait reservation area (no artificial initial boxes) */}
                <div className="bg-[#EFEFE9] border-b border-[#E2E4E9] px-6 py-8 flex flex-col justify-between min-h-[168px]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[#9E7E43]">{partner.credentials}</span>
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[#525866]">
                      <MapPin className="w-3 h-3 text-[#9E7E43]" />
                      {partner.office}
                    </span>
                  </div>

                  <div className="pt-8 border-t border-[#E2E4E9]/80 mt-6 flex items-center justify-between">
                    <span className="text-[12px] text-[#525866]">
                      Executive portrait pending firm authorisation
                    </span>
                  </div>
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
                    <span className="font-mono-tech text-[#525866]">UNVERIFIED PROFILE</span>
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
