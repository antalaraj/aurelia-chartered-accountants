import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, MapPin } from 'lucide-react';
import { RevealText } from '../../components/animations/RevealText';
import { submitContactEnquiryApi } from '../../services/api';
import type { ContactEnquiryConfirmation, ContactEnquiryPayload } from '../../types';
import { useToast } from '../../components/ui/ToastProvider';

const OFFICE_DIRECTORY = [
  {
    city: 'Mumbai',
    role: 'Principal Office',
    address: 'Configurable Office Address · Nariman Point / BKC, Mumbai — 400021',
    phone: 'Telephone — Published upon firm confirmation',
    email: 'mumbai@aurelia-ca.example',
  },
  {
    city: 'Ahmedabad',
    role: 'Regional Office',
    address: 'Configurable Office Address · C.G. Road / Prahladnagar, Ahmedabad — 380015',
    phone: 'Telephone — Published upon firm confirmation',
    email: 'ahmedabad@aurelia-ca.example',
  },
  {
    city: 'Bengaluru',
    role: 'Advisory Office',
    address: 'Configurable Office Address · MG Road / Lavelle Road, Bengaluru — 560001',
    phone: 'Telephone — Published upon firm confirmation',
    email: 'bengaluru@aurelia-ca.example',
  },
];

export const ContactSection: React.FC = () => {
  const { pushToast } = useToast();
  const [form, setForm] = useState<ContactEnquiryPayload>({
    name: '',
    organisation: '',
    email: '',
    contact_number: '',
    service_of_interest: 'Audit & Assurance',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<ContactEnquiryConfirmation | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (form.name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!form.email.includes('@') || !form.email.split('@')[1]?.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.contact_number.trim().length < 7) {
      setError('Please enter a valid contact number.');
      return;
    }
    if (form.message.trim().length < 10) {
      setError('Please include a brief summary of your requirements (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitContactEnquiryApi({
        ...form,
        name: form.name.trim(),
        organisation: form.organisation?.trim() || undefined,
        email: form.email.trim(),
        contact_number: form.contact_number.trim(),
        message: form.message.trim(),
      });
      setConfirmation(response);
      pushToast({
        tone: 'success',
        title: `Enquiry Recorded (${response.reference_id})`,
        description: 'Accepted by the practice enquiry service.',
      });
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'The enquiry service is currently unavailable. Please verify the backend service is running before submitting.';
      setError(msg);
      pushToast({
        tone: 'error',
        title: 'Enquiry Not Submitted',
        description: msg,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white border-b border-[#E2E4E9]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Heading + Office Directory */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <span className="font-mono-tech text-[#9E7E43]">CONTACT AURELIA &amp; CO.</span>
            <RevealText className="mt-3">
              <h2 className="font-display font-semibold text-[32px] sm:text-[40px] text-[#090D16]">
                Let&apos;s Discuss Your Professional Requirements.
              </h2>
            </RevealText>
            <p className="mt-4 text-[15px] text-[#525866] leading-relaxed">
              Connect with Aurelia &amp; Co. to discuss your accounting, audit, taxation or
              financial advisory requirements.
            </p>
          </div>

          <div className="border-t border-[#E2E4E9] divide-y divide-[#E2E4E9]">
            {OFFICE_DIRECTORY.map((office) => (
              <div key={office.city} className="py-5 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display font-medium text-[18px] text-[#090D16] flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#9E7E43]" />
                    <span>{office.city}</span>
                  </h3>
                  <span className="font-mono-tech text-[10px] text-[#525866]">{office.role}</span>
                </div>
                <p className="text-[13px] text-[#525866]">{office.address}</p>
                <p className="text-[12.5px] text-[#525866]">{office.phone}</p>
                <p className="text-[12.5px] font-mono text-[#090D16]">{office.email}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Contact Enquiry Form */}
        <div className="lg:col-span-7 bg-[#F7F7F5] border border-[#E2E4E9] p-6 sm:p-9">
          {confirmation ? (
            <div className="bg-white border border-[#10B981] p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono-tech text-[#047857] inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> ENQUIRY ACCEPTED
                </span>
                <span className="font-mono-tech text-[#090D16] border border-[#E2E4E9] px-2.5 py-1">
                  {confirmation.reference_id}
                </span>
              </div>
              <h3 className="font-display text-[22px] font-semibold text-[#090D16]">
                Thank You for Reaching Out
              </h3>
              <p className="text-[14.5px] text-[#525866] leading-relaxed">{confirmation.message}</p>
              <p className="text-[12px] text-[#525866]">
                Service of interest: <strong className="text-[#090D16]">{confirmation.service_of_interest}</strong>.
                Submitting an enquiry does not establish a client-practitioner relationship.
              </p>
              <button
                type="button"
                onClick={() => {
                  setConfirmation(null);
                  setForm({
                    name: '',
                    organisation: '',
                    email: '',
                    contact_number: '',
                    service_of_interest: 'Audit & Assurance',
                    message: '',
                  });
                }}
                className="bg-[#090D16] text-white px-5 py-2.5 text-[13px] font-medium"
              >
                Send Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="pb-4 border-b border-[#E2E4E9]">
                <h3 className="font-display text-[22px] font-semibold text-[#090D16]">
                  Enquiry Form
                </h3>
                <p className="text-[13px] text-[#525866] mt-1">
                  Please share high-level context only; refrain from attaching confidential
                  documents or tax identifiers.
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="border border-rose-300 bg-rose-50 px-4 py-3 text-[13px] text-rose-800 flex items-start gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-[13px] font-medium text-[#090D16] mb-1.5">
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#E2E4E9] focus:outline-none focus:border-[#9E7E43]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-org" className="block text-[13px] font-medium text-[#090D16] mb-1.5">
                    Organisation
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={form.organisation}
                    onChange={(e) => setForm((p) => ({ ...p, organisation: e.target.value }))}
                    placeholder="Company or entity name"
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#E2E4E9] focus:outline-none focus:border-[#9E7E43]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-email" className="block text-[13px] font-medium text-[#090D16] mb-1.5">
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="name@company.in"
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#E2E4E9] focus:outline-none focus:border-[#9E7E43]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-[13px] font-medium text-[#090D16] mb-1.5">
                    Contact Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={form.contact_number}
                    onChange={(e) => setForm((p) => ({ ...p, contact_number: e.target.value }))}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#E2E4E9] focus:outline-none focus:border-[#9E7E43]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-service" className="block text-[13px] font-medium text-[#090D16] mb-1.5">
                  Service of Interest
                </label>
                <select
                  id="contact-service"
                  value={form.service_of_interest}
                  onChange={(e) =>
                    setForm((p) => ({
                      ...p,
                      service_of_interest: e.target.value as ContactEnquiryPayload['service_of_interest'],
                    }))
                  }
                  className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#E2E4E9] focus:outline-none focus:border-[#9E7E43]"
                >
                  <option value="Audit & Assurance">Audit &amp; Assurance</option>
                  <option value="Direct & Indirect Tax">Direct &amp; Indirect Tax</option>
                  <option value="Transaction & Valuation">Transaction &amp; Valuation</option>
                  <option value="Corporate & FEMA">Corporate &amp; FEMA</option>
                  <option value="General Practice Enquiry">General Practice Enquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-[13px] font-medium text-[#090D16] mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                  placeholder="Briefly describe the scope, timeline, or enquiry area..."
                  className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#E2E4E9] focus:outline-none focus:border-[#9E7E43]"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[12px] text-[#525866]">
                  Enquiries are submitted directly to our advisory intake service.
                </span>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-[#090D16] text-white px-6 py-3 text-[13.5px] font-medium hover:bg-[#192134] disabled:opacity-50 transition-colors"
                >
                  {submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
