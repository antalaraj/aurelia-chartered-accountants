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
    tag: 'MUMBAI OFFICE (DETAILS SUBJECT TO CONFIRMATION)',
    address: 'Office Address To Be Confirmed · Nariman Point / BKC, Mumbai — 400021',
    phone: 'Telephone — Published upon firm confirmation',
    email: 'mumbai@aurelia-ca.example',
    coordinates: '18.9256° N, 72.8242° E (City Reference)',
  },
  {
    city: 'Ahmedabad',
    tag: 'AHMEDABAD OFFICE (DETAILS SUBJECT TO CONFIRMATION)',
    address: 'Office Address To Be Confirmed · C.G. Road / Prahladnagar, Ahmedabad — 380015',
    phone: 'Telephone — Published upon firm confirmation',
    email: 'ahmedabad@aurelia-ca.example',
    coordinates: '23.0225° N, 72.5714° E (City Reference)',
  },
  {
    city: 'Bengaluru',
    tag: 'BENGALURU OFFICE (DETAILS SUBJECT TO CONFIRMATION)',
    address: 'Office Address To Be Confirmed · MG Road / Lavelle Road, Bengaluru — 560001',
    phone: 'Telephone — Published upon firm confirmation',
    email: 'bengaluru@aurelia-ca.example',
    coordinates: '12.9716° N, 77.5946° E (City Reference)',
  },
];

export const Footer: React.FC = () => {
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer className="bg-[#090D16] text-white pt-16 sm:pt-20 pb-10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-white/15">
          <div>
            <Wordmark inverted />
            <p className="mt-4 text-[13.5px] text-white/65 max-w-md">
              Established in 2004. Chartered Accountancy, Statutory &amp; Internal Audit, Direct
              &amp; Indirect Taxation, Valuation, and Corporate Compliance across Mumbai, Ahmedabad
              and Bengaluru.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-white/75">
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#practice-areas" className="hover:text-white transition-colors">
              Practice Areas
            </a>
            <a href="#industries" className="hover:text-white transition-colors">
              Industries
            </a>
            <a href="#partners" className="hover:text-white transition-colors">
              Leadership
            </a>
            <a href="#insights" className="hover:text-white transition-colors">
              Insights
            </a>
            <a href="#faqs" className="hover:text-white transition-colors">
              FAQs
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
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
              ICAI Informational Notice:
            </strong>{' '}
            In accordance with the guidelines of the Institute of Chartered Accountants of India
            (ICAI), Chartered Accountancy firms are not permitted to solicit work or advertise
            through public communications. This website is strictly informational in nature and
            provides general practice overviews, indicative tax calculations, and reference
            statutory calendars without constituting professional advice, solicitation, or a
            client-practitioner relationship. Firm particulars and configurable disclosures remain
            subject to official confirmation.
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11.5px] text-white/50 font-mono-tech">
            <span>© 2026 AURELIA &amp; CO. CHARTERED ACCOUNTANTS</span>
            <span>LAST UPDATED: DECEMBER 2026</span>
          </div>
        </div>
      </div>

      {/* Privacy / Terms Informational Modal */}
      {legalDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={legalDoc === 'privacy' ? 'Privacy Notice' : 'Terms of Use'}
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          onClick={() => setLegalDoc(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white text-[#090D16] border border-[#E2E4E9] p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#E2E4E9] pb-3">
              <h3 className="font-display text-[20px] font-semibold">
                {legalDoc === 'privacy' ? 'Privacy Notice' : 'Terms of Use'}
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
                This portal is an informational resource and scheduling inquiry preview. Please do
                not submit PAN, Aadhaar, bank statements, or confidential client financial records
                through public web forms. Formal engagement documentation is exchanged exclusively
                through designated partner channels.
              </p>
            ) : (
              <p className="text-[13.5px] text-[#525866] leading-relaxed">
                All tax estimates, compliance calendars, partner profiles, and portal schedules on
                this website are indicative reference materials. Users should verify applicable
                notifications from CBDT, CBIC, MCA, and ICAI or consult a Chartered Accountant
                prior to acting on any figures.
              </p>
            )}
          </div>
        </div>
      )}
    </footer>
  );
};
