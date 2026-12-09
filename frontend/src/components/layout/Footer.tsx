import React, { useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { Wordmark } from '../ui/Wordmark';

interface OfficeInfo {
  city: string;
  tag: string;
  address: string;
  phone: string;
  email: string;
  coordinates: string;
}

const OFFICES: OfficeInfo[] = [
  {
    city: 'Mumbai',
    tag: 'HEADQUARTERS (CONFIGURABLE PLACEHOLDER)',
    address: 'Configurable Office Address Line 1, Nariman Point / BKC, Mumbai — 400021',
    phone: '+91 (022) 0000-0000 (Placeholder)',
    email: 'mumbai-demo@aurelia-example.in',
    coordinates: '18.9256° N, 72.8242° E (Approx. City Ref)',
  },
  {
    city: 'Ahmedabad',
    tag: 'WEST REGIONAL OFFICE (CONFIGURABLE PLACEHOLDER)',
    address: 'Configurable Office Address Line 1, C.G. Road / Prahladnagar, Ahmedabad — 380015',
    phone: '+91 (079) 0000-0000 (Placeholder)',
    email: 'ahmedabad-demo@aurelia-example.in',
    coordinates: '23.0225° N, 72.5714° E (Approx. City Ref)',
  },
  {
    city: 'Bengaluru',
    tag: 'SOUTH ADVISORY DESK (CONFIGURABLE PLACEHOLDER)',
    address: 'Configurable Office Address Line 1, MG Road / Lavelle Road, Bengaluru — 560001',
    phone: '+91 (080) 0000-0000 (Placeholder)',
    email: 'bengaluru-demo@aurelia-example.in',
    coordinates: '12.9716° N, 77.5946° E (Approx. City Ref)',
  },
];

export const Footer: React.FC = () => {
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer className="bg-[#090D16] text-white pt-16 sm:pt-20 pb-10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/15">
          <div>
            <Wordmark inverted />
            <p className="mt-4 text-[13.5px] text-white/65 max-w-md">
              Demonstration Chartered Accountancy &amp; Financial Advisory web application. Office
              details below are configurable placeholders for demo purposes.
            </p>
          </div>
          <div className="flex flex-wrap gap-5 text-[13px] text-white/75">
            <a href="#practice-areas" className="hover:text-white transition-colors">
              Practice Areas
            </a>
            <a href="#framework" className="hover:text-white transition-colors">
              Framework
            </a>
            <a href="#partners" className="hover:text-white transition-colors">
              Partners
            </a>
            <a href="#insights" className="hover:text-white transition-colors">
              Insights
            </a>
            <button
              type="button"
              onClick={() => setLegalDoc('privacy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc('terms')}
              className="hover:text-white transition-colors"
            >
              Terms
            </button>
            <a
              href="https://www.icai.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#9E7E43] hover:text-white transition-colors"
            >
              <span>ICAI</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Three Office Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 border-b border-white/15">
          {OFFICES.map((office) => (
            <div key={office.city} className="py-8 md:px-6 first:md:pl-0 last:md:pr-0 space-y-2.5">
              <span className="font-mono-tech text-[#9E7E43] text-[10px] block">{office.tag}</span>
              <h3 className="font-display text-[20px] font-medium text-white">{office.city}</h3>
              <p className="text-[13px] text-white/70 leading-relaxed">{office.address}</p>
              <p className="text-[12.5px] text-white/65 font-mono">{office.phone}</p>
              <p className="text-[12.5px] text-white/65 font-mono">{office.email}</p>
              <p className="font-mono-tech text-[10px] text-white/45 pt-1">{office.coordinates}</p>
            </div>
          ))}
        </div>

        {/* ICAI Informational Disclaimer */}
        <div className="pt-8 space-y-4">
          <div className="bg-white/[0.04] border border-white/10 p-4 sm:p-5 text-[12px] text-white/65 leading-relaxed">
            <strong className="text-white/90 font-medium">
              ICAI-Oriented Informational &amp; Demonstration Disclaimer:
            </strong>{' '}
            In accordance with the guidelines of the Institute of Chartered Accountants of India
            (ICAI), Chartered Accountancy practices are not permitted to solicit work or advertise
            through public communications. This website is a technical demonstration prototype
            presenting general informational content, illustrative tax calculations, sample partner
            profiles, and sample statutory timelines. Nothing herein constitutes professional advice,
            solicitation, or a client-practitioner relationship. Final production deployment must be
            reviewed against applicable ICAI website guidelines before public release.
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11.5px] text-white/50 font-mono-tech">
            <span>© 2026 AURELIA &amp; CO. DEMONSTRATION PLATFORM</span>
            <span>LAST UPDATED: DECEMBER 2026</span>
          </div>
        </div>
      </div>

      {/* Privacy / Terms Informational Modal */}
      {legalDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={legalDoc === 'privacy' ? 'Demonstration Privacy Notice' : 'Terms of Use'}
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          onClick={() => setLegalDoc(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white text-[#090D16] border border-[#E2E4E9] p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#E2E4E9] pb-3">
              <h3 className="font-display text-[20px] font-semibold">
                {legalDoc === 'privacy'
                  ? 'Demonstration Privacy Notice'
                  : 'Demonstration Terms of Use'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label="Close legal notice"
                className="p-1 text-[#525866] hover:text-[#090D16]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {legalDoc === 'privacy' ? (
              <p className="text-[13.5px] text-[#525866] leading-relaxed">
                This application runs strictly as a demonstration environment. It does not persist
                submitted consultation forms to a database, does not collect confidential client
                documents, and uses in-memory sample data only. Do not submit PAN, Aadhaar, bank
                statements, or sensitive financial credentials.
              </p>
            ) : (
              <p className="text-[13.5px] text-[#525866] leading-relaxed">
                All tax estimates, compliance timelines, partner profiles, and workspace checklists
                displayed on this site are illustrative demonstration materials. Users must verify
                applicable notifications from CBDT, CBIC, MCA, and ICAI or consult a qualified
                Chartered Accountant prior to relying on any figures.
              </p>
            )}
          </div>
        </div>
      )}
    </footer>
  );
};
