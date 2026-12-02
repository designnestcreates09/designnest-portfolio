import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, ArrowUpRight, Check, Copy, Loader2, Mail, Phone, Send } from 'lucide-react';
import { studioProfile } from '../data/portfolio';

interface ContactProps {
  presetSubject: string;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface SubmitSuccess {
  referenceId: string;
  message: string;
  deliveredVia: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const Contact: React.FC<ContactProps> = ({ presetSubject }) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: presetSubject,
    message: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<SubmitSuccess | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'handle' | null>(null);

  useEffect(() => {
    if (presetSubject) {
      setForm((prev) => ({ ...prev, subject: presetSubject }));
      setSuccessInfo(null);
    }
  }, [presetSubject]);

  const validateClient = (values: FormState): FieldErrors => {
    const nextErrors: FieldErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (values.subject.trim().length < 2) {
      nextErrors.subject = 'Please provide a brief subject or package name.';
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);
    setSuccessInfo(null);

    const clientErrors = validateClient(form);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: FieldErrors;
        referenceId?: string;
        message?: string;
        deliveredVia?: string;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setServerError(data.error || 'Unable to submit your message. Please try again.');
        return;
      }

      setSuccessInfo({
        referenceId: data.referenceId || 'CONFIRMED',
        message: data.message || 'Your message was received by the server.',
        deliveredVia: data.deliveredVia || 'server-inbox',
      });
      setForm({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch {
      setServerError('Network error while connecting to the contact server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async (field: 'email' | 'phone' | 'handle', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2500);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#080808] pt-24 pb-28 sm:pt-32 sm:pb-36 overflow-hidden border-b border-white/12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -bottom-44 sm:-bottom-56 h-[360px] w-[360px] sm:h-[540px] sm:w-[540px] -translate-x-1/2 rounded-full opacity-90"
        style={{
          background:
            'radial-gradient(circle at 50% 30%, #F2E8DC 0%, #FF5722 36%, rgba(255, 87, 34, 0.16) 68%, rgba(8, 8, 8, 0) 80%)',
          filter: 'blur(2px)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 sm:mb-20"
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF5722] mb-4">
            08 · {studioProfile.brandName} Creative Studio
          </p>
          <h2
            className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.92] text-white"
            style={{
              fontSize: 'clamp(2.5rem, 6.4vw, 5.5rem)',
              textWrap: 'balance',
            }}
          >
            LET&apos;S CREATE SOMETHING
            <br />
            BEAUTIFUL TOGETHER<span className="text-[#FF5722]">!</span>
          </h2>
          <p className="mt-5 max-w-xl text-base sm:text-lg text-[#A0A0A0]">
            Ready to elevate your brand presence or launch a website? Send us a direct message for
            orders and project discussions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Direct Studio Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="border border-white/12 bg-[#111111]/90 backdrop-blur-sm p-6 sm:p-8 space-y-6">
              {/* Direct Email */}
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                  Email
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${studioProfile.email}`}
                    className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-white hover:text-[#FF5722] transition-colors break-all"
                  >
                    <Mail className="h-4 w-4 text-[#FF5722] shrink-0" />
                    <span>{studioProfile.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', studioProfile.email)}
                    className="inline-flex items-center gap-1.5 border border-white/15 bg-[#080808] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#F2E8DC] hover:border-[#FF5722] transition-colors cursor-pointer shrink-0"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#FF5722]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Direct Phone */}
              <div className="border-t border-white/10 pt-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                  Contact Number
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`tel:${studioProfile.phone}`}
                    className="inline-flex items-center gap-2 font-mono text-sm sm:text-base text-white hover:text-[#FF5722] transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#FF5722] shrink-0" />
                    <span>{studioProfile.phone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', studioProfile.phone)}
                    className="inline-flex items-center gap-1.5 border border-white/15 bg-[#080808] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#F2E8DC] hover:border-[#FF5722] transition-colors cursor-pointer shrink-0"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#FF5722]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Instagram Direct */}
              <div className="border-t border-white/10 pt-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                  Instagram Direct
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={studioProfile.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm text-white hover:text-[#FF5722] transition-colors"
                  >
                    {studioProfile.instagramHandle}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('handle', studioProfile.instagramHandle)}
                    className="inline-flex items-center gap-1.5 border border-white/15 bg-[#080808] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#F2E8DC] hover:border-[#FF5722] transition-colors cursor-pointer shrink-0"
                  >
                    {copiedField === 'handle' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#FF5722]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="border-t border-white/10 pt-5 space-y-3">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                    Languages
                  </div>
                  <div className="mt-1 text-sm text-[#F2E8DC]">{studioProfile.languages}</div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                    Location &amp; Reach
                  </div>
                  <div className="mt-1 text-sm text-white">{studioProfile.location}</div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-5">
                <a
                  href={studioProfile.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-between bg-[#F2E8DC] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#080808] hover:bg-[#FF5722] hover:text-white transition-colors"
                >
                  <span>DM {studioProfile.instagramHandle}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Validated Project Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-white/12 bg-[#111111]/95 backdrop-blur-md p-6 sm:p-10 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0] mb-2"
                  >
                    Name <span className="text-[#FF5722]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your name or brand"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-[#666666] focus:border-[#FF5722] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#FF5722]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0] mb-2"
                  >
                    Email <span className="text-[#FF5722]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@brand.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-[#666666] focus:border-[#FF5722] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#FF5722]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0] mb-2"
                >
                  Package / Subject <span className="text-[#FF5722]">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Design Package, Website Layers, or Custom Brief"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-[#666666] focus:border-[#FF5722] focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 font-mono text-[11px] text-[#FF5722]">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0] mb-2"
                >
                  Project Details <span className="text-[#FF5722]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Share your brand, deliverables or website layers needed, preferred language (English / Hindi / Marathi), and timeline..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-[#666666] focus:border-[#FF5722] focus:outline-none resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 font-mono text-[11px] text-[#FF5722]">{errors.message}</p>
                )}
              </div>

              {serverError && (
                <div
                  role="alert"
                  className="flex items-start gap-3 border border-[#FF5722]/60 bg-[#FF5722]/10 p-4 text-sm text-white"
                >
                  <AlertCircle className="h-4 w-4 text-[#FF5722] shrink-0 mt-0.5" />
                  <span>{serverError}</span>
                </div>
              )}

              {successInfo && (
                <div
                  role="status"
                  className="border border-[#F2E8DC]/40 bg-[#080808] p-4 text-sm text-[#F2E8DC]"
                >
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#FF5722]">
                    <Check className="h-4 w-4" />
                    <span>Enquiry Received · {successInfo.referenceId}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-white">{successInfo.message}</p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="font-mono text-[11px] text-[#666666]">
                  Support in {studioProfile.languagesShort}
                </span>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2.5 bg-[#FF5722] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#e54b19] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Enquiry</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
