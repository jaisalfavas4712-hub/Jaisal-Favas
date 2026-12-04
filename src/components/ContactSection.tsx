import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import {type FormEvent, useEffect, useState} from 'react';
import {CONTACT_INFO, SERVICES} from '../data/portfolioData';

interface ContactSectionProps {
  selectedService: string;
}

interface FormState {
  fullName: string;
  email: string;
  businessName: string;
  service: string;
  projectDescription: string;
}

interface SubmissionReceipt {
  inquiryId: string;
  submittedAt: string;
  message: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'General Brand Consultation',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({selectedService}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    businessName: '',
    service: selectedService || SERVICE_OPTIONS[0],
    projectDescription: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  useEffect(() => {
    if (selectedService && SERVICE_OPTIONS.includes(selectedService)) {
      setForm((prev) => ({...prev, service: selectedService}));
      setReceipt(null);
    }
  }, [selectedService]);

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!SERVICE_OPTIONS.includes(form.service)) {
      errors.service = 'Please select a service.';
    }
    if (form.projectDescription.trim().length < 15) {
      errors.projectDescription =
        'Please describe your project goals or brand needs (at least 15 characters).';
    }
    return errors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          businessName: form.businessName.trim(),
          service: form.service,
          projectDescription: form.projectDescription.trim(),
        }),
      });

      const payload = (await response.json()) as {
        success?: boolean;
        inquiryId?: string;
        submittedAt?: string;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !payload.success) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setSubmitError(
          payload.error || 'Could not submit your inquiry. Please try again.',
        );
        return;
      }

      setReceipt({
        inquiryId: payload.inquiryId || 'JF-RECEIVED',
        submittedAt: payload.submittedAt || new Date().toISOString(),
        message:
          payload.message ||
          'Thank you. Your project inquiry has been received by Jaisal Favas.',
      });

      setForm({
        fullName: '',
        email: '',
        businessName: '',
        service: SERVICE_OPTIONS[0],
        projectDescription: '',
      });
    } catch {
      setSubmitError(
        'Network error while sending your message. Please try again or reach out directly via WhatsApp or email.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#F2EBDD] text-[#292D29] py-20 sm:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#245747]">
              08 · Contact
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.14] text-[#173D32] text-balance">
              Let&apos;s Create Something Meaningful.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#292D29]/85">
              Have a business idea, a new brand or a project in mind? Let&apos;s connect and explore
              how we can build your digital future together.
            </p>

            <div className="mt-10 pt-8 border-t border-[#173D32]/15 space-y-5">
              <a
                href={CONTACT_INFO.emailHref}
                className="group flex items-start justify-between gap-4 py-2 border-b border-[#173D32]/10 hover:border-[#173D32]/40 transition-colors"
              >
                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#173D32] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs tracking-[0.12em] uppercase text-[#245747]">Email</p>
                    <p className="mt-0.5 text-sm sm:text-base font-medium text-[#173D32] break-all">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#245747] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 mt-1" />
              </a>

              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-4 py-2 border-b border-[#173D32]/10 hover:border-[#173D32]/40 transition-colors"
              >
                <div className="flex items-start gap-3.5">
                  <MessageCircle className="w-5 h-5 text-[#173D32] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs tracking-[0.12em] uppercase text-[#245747]">WhatsApp</p>
                    <p className="mt-0.5 text-sm sm:text-base font-medium text-[#173D32] tabular-nums">
                      {CONTACT_INFO.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#245747] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 mt-1" />
              </a>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={CONTACT_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#173D32] border border-[#173D32]/25 rounded-sm hover:bg-[#173D32] hover:text-[#F2EBDD] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Instagram</span>
                </a>
                <a
                  href={CONTACT_INFO.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#173D32] border border-[#173D32]/25 rounded-sm hover:bg-[#173D32] hover:text-[#F2EBDD] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Working Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#F7F2E8] border border-[#173D32]/15 p-6 sm:p-10 rounded-sm">
              {receipt ? (
                <div role="status" aria-live="polite" className="py-6 space-y-5">
                  <div className="w-12 h-12 rounded-sm bg-[#173D32] text-[#D6C8A9] flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs tracking-[0.14em] uppercase text-[#245747] font-medium">
                      Inquiry Confirmed · Ref {receipt.inquiryId}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#173D32]">
                      Thank You for Reaching Out.
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-[#292D29]/85 leading-relaxed">
                      {receipt.message} Your project brief has been recorded, and Jaisal will review
                      your details shortly.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#173D32]/12 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="px-5 py-2.5 text-xs sm:text-sm font-medium bg-[#173D32] text-[#F2EBDD] rounded-sm hover:bg-[#245747] transition-colors cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                    <a
                      href={CONTACT_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#173D32] border border-[#173D32]/30 rounded-sm hover:bg-[#173D32]/5 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Message on WhatsApp</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="border-b border-[#173D32]/12 pb-4">
                    <h3 className="font-serif text-2xl text-[#173D32]">Project Inquiry</h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#292D29]/70">
                      Share your goals below and receive a thoughtful response.
                    </p>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 p-4 bg-red-950/5 border border-red-800/30 rounded-sm text-sm text-red-900"
                    >
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-full-name"
                        className="block text-xs font-medium tracking-wide uppercase text-[#173D32] mb-2"
                      >
                        Full Name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-full-name"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm((prev) => ({...prev, fullName: e.target.value}));
                          if (fieldErrors.fullName) {
                            setFieldErrors((prev) => ({...prev, fullName: ''}));
                          }
                        }}
                        placeholder="Your full name"
                        aria-invalid={Boolean(fieldErrors.fullName)}
                        className="w-full px-4 py-3 text-sm bg-[#F2EBDD] text-[#292D29] border border-[#173D32]/20 rounded-sm placeholder:text-[#292D29]/45 focus:outline-none focus:border-[#173D32]"
                      />
                      {fieldErrors.fullName && (
                        <p className="mt-1.5 text-xs text-red-800">{fieldErrors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium tracking-wide uppercase text-[#173D32] mb-2"
                      >
                        Email Address <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({...prev, email: e.target.value}));
                          if (fieldErrors.email) {
                            setFieldErrors((prev) => ({...prev, email: ''}));
                          }
                        }}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(fieldErrors.email)}
                        className="w-full px-4 py-3 text-sm bg-[#F2EBDD] text-[#292D29] border border-[#173D32]/20 rounded-sm placeholder:text-[#292D29]/45 focus:outline-none focus:border-[#173D32]"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1.5 text-xs text-red-800">{fieldErrors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-business"
                        className="block text-xs font-medium tracking-wide uppercase text-[#173D32] mb-2"
                      >
                        Business Name
                      </label>
                      <input
                        id="contact-business"
                        name="businessName"
                        type="text"
                        autoComplete="organization"
                        value={form.businessName}
                        onChange={(e) =>
                          setForm((prev) => ({...prev, businessName: e.target.value}))
                        }
                        placeholder="Brand or company name"
                        className="w-full px-4 py-3 text-sm bg-[#F2EBDD] text-[#292D29] border border-[#173D32]/20 rounded-sm placeholder:text-[#292D29]/45 focus:outline-none focus:border-[#173D32]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-medium tracking-wide uppercase text-[#173D32] mb-2"
                      >
                        Service Interested In <span aria-hidden="true">*</span>
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        required
                        value={form.service}
                        onChange={(e) => {
                          setForm((prev) => ({...prev, service: e.target.value}));
                          if (fieldErrors.service) {
                            setFieldErrors((prev) => ({...prev, service: ''}));
                          }
                        }}
                        aria-invalid={Boolean(fieldErrors.service)}
                        className="w-full px-4 py-3 text-sm bg-[#F2EBDD] text-[#292D29] border border-[#173D32]/20 rounded-sm focus:outline-none focus:border-[#173D32]"
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.service && (
                        <p className="mt-1.5 text-xs text-red-800">{fieldErrors.service}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-description"
                      className="block text-xs font-medium tracking-wide uppercase text-[#173D32] mb-2"
                    >
                      Project Description <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="contact-description"
                      name="projectDescription"
                      rows={4}
                      required
                      value={form.projectDescription}
                      onChange={(e) => {
                        setForm((prev) => ({...prev, projectDescription: e.target.value}));
                        if (fieldErrors.projectDescription) {
                          setFieldErrors((prev) => ({...prev, projectDescription: ''}));
                        }
                      }}
                      placeholder="Tell me about your brand, website or marketing goals, and ideal timeline..."
                      aria-invalid={Boolean(fieldErrors.projectDescription)}
                      className="w-full px-4 py-3 text-sm bg-[#F2EBDD] text-[#292D29] border border-[#173D32]/20 rounded-sm placeholder:text-[#292D29]/45 focus:outline-none focus:border-[#173D32] resize-y"
                    />
                    {fieldErrors.projectDescription && (
                      <p className="mt-1.5 text-xs text-red-800">
                        {fieldErrors.projectDescription}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-sm font-medium bg-[#173D32] text-[#F2EBDD] rounded-sm hover:bg-[#245747] disabled:opacity-60 transition-colors duration-150 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Project Inquiry</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
