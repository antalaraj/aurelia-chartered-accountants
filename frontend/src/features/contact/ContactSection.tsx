import React, { useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, CheckCircle2, Info, MapPin } from 'lucide-react';
import { RevealText } from '../../components/animations/RevealText';
import { FadeUp } from '../../components/animations/FadeUp';
import { SectionTransition } from '../../components/animations/SectionTransition';
import { submitContactEnquiryApi } from '../../services/api';
import type { ContactEnquiryConfirmation, ContactEnquiryPayload } from '../../types';
import type { FirmPublicConfig } from '../../config/firmConfig';
import { useToast } from '../../components/ui/ToastProvider';

interface ContactSectionProps {
  firmConfig: FirmPublicConfig;
}

const OfficeNetworkSvg: React.FC<{ confirmedOffices: boolean }> = ({ confirmedOffices }) => (
  <div className="border border-[#E2E4E9] bg-[#F7F7F5] p-4">
    <svg
      viewBox="0 0 380 120"
      fill="none"
      className="w-full h-auto"
      role="img"
      aria-label="Practice enquiry routing and partner engagement assessment pathway"
    >
      <line x1="20" y1="60" x2="360" y2="60" stroke="#E2E4E9" />
      <path d="M62 60 H318" stroke="#9E7E43" strokeWidth="1.4" />

      <circle cx="62" cy="60" r="5" fill="#FFFFFF" stroke="#090D16" strokeWidth="1.5" />
      <text x="62" y="34" textAnchor="middle" fill="#090D16" fontSize="8" fontFamily="Geist Mono, monospace">
        {confirmedOffices ? 'OFFICE DESK' : 'ENQUIRY'}
      </text>

      <circle cx="190" cy="60" r="6" fill="#090D16" />
      <circle cx="190" cy="60" r="2.2" fill="#10B981" />
      <text x="190" y="34" textAnchor="middle" fill="#9E7E43" fontSize="8" fontFamily="Geist Mono, monospace">
        PARTNER REVIEW
      </text>

      <circle cx="318" cy="60" r="5" fill="#FFFFFF" stroke="#090D16" strokeWidth="1.5" />
      <text x="318" y="34" textAnchor="middle" fill="#090D16" fontSize="8" fontFamily="Geist Mono, monospace">
        ENGAGEMENT SCOPE
      </text>

      <text x="190" y="96" textAnchor="middle" fill="#525866" fontSize="7.5" fontFamily="Geist Mono, monospace">
        {confirmedOffices
          ? 'CONFIRMED PRACTICE OFFICE CHANNELS ACTIVE'
          : 'CENTRALISED PRACTICE INTAKE · OFFICES PENDING CONFIRMATION'}
      </text>
    </svg>
  </div>
);

export const ContactSection: React.FC<ContactSectionProps> = ({ firmConfig }) => {
  const { pushToast } = useToast();
  const [form, setForm] = useState<ContactEnquiryPayload>({
    name: '',
    organisation: '',
    email: '',
    contact_number: '',
    service_of_interest: 'Audit & Assurance',
    message: '',
    website: '',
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
      const isStoredOnly =
        response.delivery_channel === 'durable_file_store' ||
        response.delivery_channel === 'neon_postgres';
      setConfirmation(response);
      pushToast({
        tone: 'success',
        title: isStoredOnly
          ? `Enquiry Stored (${response.reference_id})`
          : `Enquiry Delivered (${response.reference_id})`,
        description:
          response.delivery_channel === 'neon_postgres'
            ? 'Saved to the Neon PostgreSQL intake store (no email sent).'
            : isStoredOnly
              ? 'Saved to the configured intake store.'
              : `Delivered via ${response.delivery_channel === 'email' ? 'transactional email' : 'CRM intake'}.`,
      });
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to deliver enquiry at this time. Please retry later or connect directly with your regional office.';
      setError(msg);
      pushToast({
        tone: 'error',
        title: 'Enquiry Not Delivered',
        description: msg,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white border-b border-[#E2E4E9]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <SectionTransition index="14" label="Enquiries" variant="eyebrow" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Heading + Regional Desk Vector Map + Office Presence */}
          <div className="lg:col-span-5 space-y-7">
            <div>
              <RevealText
                variant="word"
                text="Contact & Engagement Enquiries"
                className="font-display font-semibold text-[32px] sm:text-[40px] text-[#090D16]"
              />
              <FadeUp y={14} delay={0.1}>
                <p className="mt-4 text-[15px] text-[#525866] leading-relaxed">
                  {firmConfig.enquiryDeliveryConfigured
                    ? 'Submit high-level scope context to route an initial enquiry to the relevant practice group.'
                    : 'Online enquiry delivery is currently unavailable while verified firm email or CRM intake channels are being configured.'}
                </p>
              </FadeUp>
            </div>

            <OfficeNetworkSvg confirmedOffices={firmConfig.officesConfirmed} />

            {firmConfig.officesConfirmed ? (
              <div className="border-t border-[#E2E4E9] divide-y divide-[#E2E4E9]">
                {firmConfig.offices.map((office) => (
                  <div key={office.id} className="py-4 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-medium text-[18px] text-[#090D16] flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#9E7E43]" />
                        <span>
                          {office.city}, {office.state}
                        </span>
                      </h3>
                      <span className="font-mono-tech text-[10px] text-[#525866]">
                        {office.deskFocus}
                      </span>
                    </div>

                    {office.verifiedAddress ? (
                      <p className="text-[13px] text-[#525866]">{office.verifiedAddress}</p>
                    ) : null}
                    {office.verifiedTelephone ? (
                      <p className="text-[12.5px] text-[#525866]">{office.verifiedTelephone}</p>
                    ) : null}
                    {office.verifiedEmail ? (
                      <p className="text-[12.5px] font-mono text-[#090D16]">{office.verifiedEmail}</p>
                    ) : null}

                    {!office.verifiedAddress && !office.verifiedTelephone && !office.verifiedEmail && (
                      <p className="text-[12.5px] text-[#525866]">
                        Direct office address and telephone numbers are shared upon formal engagement
                        onboarding.
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="border-t border-[#E2E4E9] pt-5 space-y-3">
                <h3 className="font-display font-medium text-[18px] text-[#090D16] flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#9E7E43]" />
                  <span>Office Particulars Status</span>
                </h3>
                <p className="text-[13.5px] text-[#525866] leading-relaxed">
                  Verified street addresses, telephone lines, and official firm email contacts are
                  withheld from public display until confirmed by the practice in{' '}
                  <code className="font-mono text-[12px] text-[#090D16]">firm_config.json</code>.
                </p>
              </div>
            )}
          </div>

          {/* Right: Contact Enquiry Form */}
          <div className="lg:col-span-7 bg-[#F7F7F5] border border-[#E2E4E9] p-6 sm:p-9">
            {confirmation ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white border border-[#10B981] p-6 sm:p-8 space-y-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono-tech text-[#047857] inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />{' '}
                    {confirmation.delivery_channel === 'durable_file_store' ||
                    confirmation.delivery_channel === 'neon_postgres'
                      ? 'ENQUIRY STORED'
                      : 'ENQUIRY DELIVERED'}
                  </span>
                  <span className="font-mono-tech text-[#090D16] border border-[#E2E4E9] px-2.5 py-1">
                    {confirmation.reference_id}
                  </span>
                </div>
                <h3 className="font-display text-[22px] font-semibold text-[#090D16]">
                  {confirmation.delivery_channel === 'neon_postgres'
                    ? 'Enquiry Saved to Database'
                    : confirmation.delivery_channel === 'durable_file_store'
                      ? 'Enquiry Saved to Intake Store'
                      : 'Thank You for Reaching Out'}
                </h3>
                <p className="text-[14.5px] text-[#525866] leading-relaxed">{confirmation.message}</p>
                <p className="text-[12px] text-[#525866]">
                  Service of interest:{' '}
                  <strong className="text-[#090D16]">{confirmation.service_of_interest}</strong> ·{' '}
                  {confirmation.delivery_channel === 'neon_postgres'
                    ? 'Storage channel: Neon PostgreSQL database (no email sent).'
                    : confirmation.delivery_channel === 'durable_file_store'
                      ? 'Storage channel: durable intake store (no email sent).'
                      : `Delivery channel: ${
                          confirmation.delivery_channel === 'email'
                            ? 'transactional email'
                            : 'CRM webhook'
                        }.`}{' '}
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
                      website: '',
                    });
                  }}
                  className="bg-[#090D16] text-white px-5 py-2.5 text-[13px] font-medium"
                >
                  Send Another Enquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="pb-4 border-b border-[#E2E4E9]">
                  <h3 className="font-display text-[22px] font-semibold text-[#090D16]">
                    Enquiry Form
                  </h3>
                  <p className="text-[13px] text-[#525866] mt-1">
                    Do not submit PAN, Aadhaar, bank statements, or confidential tax records via
                    public web forms.
                  </p>
                </div>

                {!firmConfig.enquiryDeliveryConfigured && (
                  <div className="border border-amber-300 bg-amber-50 px-4 py-3 text-[12.5px] text-amber-900 flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <span>
                      <strong>Online delivery is not currently available:</strong> Transactional
                      email and CRM intake have not yet been configured for this environment. Please
                      do not enter personal contact numbers or sensitive particulars here until an
                      authorised delivery channel is active.
                    </span>
                  </div>
                )}

                {error && (
                  <motion.div
                    role="alert"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="border border-rose-300 bg-rose-50 px-4 py-3 text-[13px] text-rose-800 space-y-1.5"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span className="font-medium">{error}</span>
                    </div>
                    <p className="text-[12px] text-rose-700 pl-6">
                      Online delivery could not be completed. No enquiry was stored or transmitted,
                      and no follow-up is scheduled from this attempt.
                    </p>
                  </motion.div>
                )}

                {/* Honeypot field for bot protection */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website ?? ''}
                    onChange={(e) => setForm((p) => ({ ...p, website: e.target.value }))}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] font-medium text-[#090D16] mb-1.5"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#E2E4E9] transition-colors focus:outline-none focus:border-[#9E7E43]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-[13px] font-medium text-[#090D16] mb-1.5"
                    >
                      Organisation
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={form.organisation}
                      onChange={(e) => setForm((p) => ({ ...p, organisation: e.target.value }))}
                      placeholder="Company or entity name"
                      className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#E2E4E9] transition-colors focus:outline-none focus:border-[#9E7E43]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[13px] font-medium text-[#090D16] mb-1.5"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="Your work email address"
                      className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#E2E4E9] transition-colors focus:outline-none focus:border-[#9E7E43]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[13px] font-medium text-[#090D16] mb-1.5"
                    >
                      Contact Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={form.contact_number}
                      onChange={(e) => setForm((p) => ({ ...p, contact_number: e.target.value }))}
                      placeholder="Primary telephone number"
                      className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#E2E4E9] transition-colors focus:outline-none focus:border-[#9E7E43]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-[13px] font-medium text-[#090D16] mb-1.5"
                  >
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
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#E2E4E9] transition-colors focus:outline-none focus:border-[#9E7E43]"
                  >
                    <option value="Audit & Assurance">Audit &amp; Assurance</option>
                    <option value="Direct & Indirect Tax">Direct &amp; Indirect Tax</option>
                    <option value="Transaction & Valuation">Transaction &amp; Valuation</option>
                    <option value="Corporate & FEMA">Corporate &amp; FEMA</option>
                    <option value="General Practice Enquiry">General Practice Enquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-medium text-[#090D16] mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    placeholder="Briefly describe the scope, timeline, or enquiry area..."
                    className="w-full px-3.5 py-2.5 text-[14px] bg-white border border-[#E2E4E9] transition-colors focus:outline-none focus:border-[#9E7E43]"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[12px] text-[#525866]">
                    {firmConfig.enquiryDeliveryConfigured
                      ? 'Delivered via the configured intake channel without creating an engagement.'
                      : 'Delivery unavailable until a verified firm email or CRM channel is active.'}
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
      </div>
    </section>
  );
};
