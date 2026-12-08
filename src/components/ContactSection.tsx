import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { FORMSPREE_ENDPOINT, siteContent } from '../content/siteContent';
import { SectionHeader } from './SectionHeader';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  preselectedEnquiryType: string;
}

interface FormValues {
  fullName: string;
  email: string;
  organisation: string;
  enquiryType: string;
  message: string;
  consent: boolean;
  honeypot: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  enquiryType?: string;
  message?: string;
  consent?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({ preselectedEnquiryType }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    organisation: '',
    enquiryType: preselectedEnquiryType,
    message: '',
    consent: false,
    honeypot: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusDetail, setStatusDetail] = useState<string>('');

  useEffect(() => {
    if (preselectedEnquiryType) {
      setValues((prev) => ({ ...prev, enquiryType: preselectedEnquiryType }));
      setErrors((prev) => ({ ...prev, enquiryType: undefined }));
    }
  }, [preselectedEnquiryType]);

  const enquiryOptions = [
    ...siteContent.services.items.map((item) => item.title),
    ...siteContent.contact.form.extraEnquiryOptions,
  ];

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.enquiryType.trim()) {
      nextErrors.enquiryType = 'Please select an enquiry type.';
    }
    if (!values.message.trim()) {
      nextErrors.message = 'Please enter a message describing your enquiry.';
    }
    if (!values.consent) {
      nextErrors.consent = 'Please confirm your consent before submitting.';
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('idle');
    setStatusDetail('');

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Quietly ignore bot submissions caught by hidden anti-spam field
    if (values.honeypot.trim() !== '') {
      setStatus('success');
      setStatusDetail(siteContent.contact.form.successMessage);
      return;
    }

    setErrors({});
    setStatus('submitting');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          organisation: values.organisation.trim(),
          enquiryType: values.enquiryType,
          message: values.message.trim(),
          consent: values.consent,
          _gotcha: values.honeypot,
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setStatus('success');
      setStatusDetail(siteContent.contact.form.successMessage);
      setValues({
        fullName: '',
        email: '',
        organisation: '',
        enquiryType: '',
        message: '',
        consent: false,
        honeypot: '',
      });
    } catch {
      setStatus('error');
      setStatusDetail(siteContent.contact.form.errorMessage);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#0A1628] text-white border-b border-white/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <Reveal className="mb-12 sm:mb-16">
          <div id="contact-heading">
            <SectionHeader
              kicker={siteContent.contact.kicker}
              heading={siteContent.contact.heading}
              theme="dark"
            />
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Contact Details */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              <div className="border border-white/15 bg-[#0F203A]">
                <dl className="divide-y divide-white/15">
                  {siteContent.contact.details.map((detail) => (
                    <div key={detail.label} className="p-6">
                      <dt className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C8F930] mb-1.5">
                        {detail.label}
                      </dt>
                      <dd className="text-base sm:text-lg font-medium text-white break-words">
                        {detail.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Right Column: Formspree Enquiry Form */}
            <div className="lg:col-span-7 bg-white text-[#0A1628] p-6 sm:p-10 border border-slate-200">
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Hidden anti-spam honeypot field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-gotcha">Leave this field blank</label>
                  <input
                    id="contact-gotcha"
                    type="text"
                    name="_gotcha"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.honeypot}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, honeypot: e.target.value }))
                    }
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="full-name"
                      className="block text-sm font-semibold text-[#0A1628] mb-2"
                    >
                      {siteContent.contact.form.fullNameLabel}{' '}
                      <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="full-name"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={values.fullName}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, fullName: e.target.value }));
                        if (errors.fullName) {
                          setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'full-name-error' : undefined}
                      className="w-full px-4 py-3 text-base text-[#0A1628] bg-white border border-slate-300 focus:outline-none focus:border-[#0A1628] focus:ring-2 focus:ring-[#0A1628]/20"
                    />
                    {errors.fullName && (
                      <p
                        id="full-name-error"
                        className="mt-2 text-xs font-medium text-red-700"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-[#0A1628] mb-2"
                    >
                      {siteContent.contact.form.emailLabel}{' '}
                      <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className="w-full px-4 py-3 text-base text-[#0A1628] bg-white border border-slate-300 focus:outline-none focus:border-[#0A1628] focus:ring-2 focus:ring-[#0A1628]/20"
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-2 text-xs font-medium text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Organisation */}
                  <div>
                    <label
                      htmlFor="organisation"
                      className="block text-sm font-semibold text-[#0A1628] mb-2"
                    >
                      {siteContent.contact.form.organisationLabel}
                    </label>
                    <input
                      id="organisation"
                      name="organisation"
                      type="text"
                      autoComplete="organization"
                      value={values.organisation}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, organisation: e.target.value }))
                      }
                      className="w-full px-4 py-3 text-base text-[#0A1628] bg-white border border-slate-300 focus:outline-none focus:border-[#0A1628] focus:ring-2 focus:ring-[#0A1628]/20"
                    />
                  </div>

                  {/* Enquiry Type */}
                  <div>
                    <label
                      htmlFor="enquiry-type"
                      className="block text-sm font-semibold text-[#0A1628] mb-2"
                    >
                      {siteContent.contact.form.enquiryTypeLabel}{' '}
                      <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="enquiry-type"
                      name="enquiryType"
                      required
                      value={values.enquiryType}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, enquiryType: e.target.value }));
                        if (errors.enquiryType) {
                          setErrors((prev) => ({ ...prev, enquiryType: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.enquiryType)}
                      aria-describedby={
                        errors.enquiryType ? 'enquiry-type-error' : undefined
                      }
                      className="w-full px-4 py-3 text-base text-[#0A1628] bg-white border border-slate-300 focus:outline-none focus:border-[#0A1628] focus:ring-2 focus:ring-[#0A1628]/20"
                    >
                      <option value="">
                        {siteContent.contact.form.enquiryTypePlaceholder}
                      </option>
                      {enquiryOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.enquiryType && (
                      <p
                        id="enquiry-type-error"
                        className="mt-2 text-xs font-medium text-red-700"
                      >
                        {errors.enquiryType}
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-[#0A1628] mb-2"
                  >
                    {siteContent.contact.form.messageLabel}{' '}
                    <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className="w-full px-4 py-3 text-base text-[#0A1628] bg-white border border-slate-300 focus:outline-none focus:border-[#0A1628] focus:ring-2 focus:ring-[#0A1628]/20 resize-y"
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-2 text-xs font-medium text-red-700">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Consent Checkbox */}
                <div>
                  <div className="flex items-start gap-3">
                    <input
                      id="consent"
                      name="consent"
                      type="checkbox"
                      required
                      checked={values.consent}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, consent: e.target.checked }));
                        if (errors.consent) {
                          setErrors((prev) => ({ ...prev, consent: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? 'consent-error' : undefined}
                      className="mt-1 w-5 h-5 accent-[#0A1628] border border-slate-400 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A1628]"
                    />
                    <label
                      htmlFor="consent"
                      className="text-sm text-slate-700 leading-relaxed cursor-pointer"
                    >
                      {siteContent.contact.form.consentLabel}{' '}
                      <span aria-hidden="true">*</span>
                    </label>
                  </div>
                  {errors.consent && (
                    <p id="consent-error" className="mt-2 text-xs font-medium text-red-700">
                      {errors.consent}
                    </p>
                  )}
                </div>

                {/* Status Banners */}
                {status === 'success' && (
                  <div
                    role="status"
                    className="p-4 border border-emerald-700 bg-emerald-50 text-emerald-900 flex items-start gap-3"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-sm font-medium">{statusDetail}</p>
                  </div>
                )}

                {status === 'error' && (
                  <div
                    role="alert"
                    className="p-4 border border-red-700 bg-red-50 text-red-900 flex items-start gap-3"
                  >
                    <AlertCircle
                      className="w-5 h-5 text-red-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-sm font-medium">{statusDetail}</p>
                  </div>
                )}

                {/* Submit Button */}
                <div>
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full sm:w-auto px-8 py-4 text-sm sm:text-base font-semibold bg-[#0A1628] text-white hover:bg-[#162C4E] disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A1628]"
                  >
                    {status === 'submitting'
                      ? siteContent.contact.form.submittingLabel
                      : siteContent.contact.form.submitLabel}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
