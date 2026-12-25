import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2, Mail, Send } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Button } from './Button';

const initialValues = {
  fullName: '',
  businessName: '',
  email: '',
  country: 'United Arab Emirates',
  service: 'Web Development',
  budget: siteConfig.form.budgets[1],
  description: '',
  // Honeypot spam protection field — must remain empty
  website_url_check: '',
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values) {
  const errors = {};
  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.country) {
    errors.country = 'Please select your country.';
  }
  if (!values.service) {
    errors.service = 'Please select the service you need.';
  }
  if (!values.description.trim() || values.description.trim().length < 20) {
    errors.description = 'Please share a brief project overview (at least 20 characters).';
  }
  return errors;
}

/**
 * Validated, accessible, honeypot-protected contact form.
 * Connects to a configurable VITE_CONTACT_FORM_ENDPOINT.
 * Never fabricates a successful submission when no endpoint is configured.
 */
export function ContactForm({ preselectedService }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | unconfigured | error
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (!preselectedService) return;
    const matched = siteConfig.form.services.find((s) =>
      preselectedService.toLowerCase().includes(s.toLowerCase().split(' ')[0])
    );
    if (matched) {
      setValues((prev) => ({ ...prev, service: matched }));
    }
  }, [preselectedService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (status === 'error' || status === 'unconfigured') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `New Project Inquiry — ${values.service} (${values.businessName || values.fullName})`
    );
    const body = encodeURIComponent(
      [
        `Full Name: ${values.fullName}`,
        `Business Name: ${values.businessName || 'Not provided'}`,
        `Email: ${values.email}`,
        `Country: ${values.country}`,
        `Service Required: ${values.service}`,
        `Estimated Budget: ${values.budget}`,
        '',
        'Project Description:',
        values.description,
      ].join('\n')
    );
    return `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Silent honeypot drop for bots
    if (values.website_url_check.trim() !== '') {
      return;
    }

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstKey = Object.keys(validationErrors)[0];
      const el = document.getElementById(`contact-${firstKey}`);
      el?.focus();
      return;
    }

    setErrors({});

    // Transparent behavior when backend/form endpoint is not yet configured
    if (!siteConfig.form.endpoint) {
      setStatus('unconfigured');
      setFeedback(
        'Direct form submission is not yet connected to a live endpoint. Your inquiry details are validated and ready—send them directly via email below, or configure VITE_CONTACT_FORM_ENDPOINT to enable instant submission.'
      );
      return;
    }

    setStatus('loading');
    setFeedback('');

    try {
      const response = await fetch(siteConfig.form.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          businessName: values.businessName.trim(),
          email: values.email.trim(),
          country: values.country,
          service: values.service,
          budget: values.budget,
          description: values.description.trim(),
          _subject: `BEE Studio Inquiry — ${values.service}`,
        }),
      });

      if (!response.ok) {
        throw new Error('Submission request failed');
      }

      setStatus('success');
      setFeedback(
        'Thank you for reaching out. Your project inquiry has been received, and our team will respond shortly.'
      );
      setValues(initialValues);
    } catch {
      setStatus('error');
      setFeedback(
        'We could not send your message right now. Please try again in a moment or email us directly using the link below.'
      );
    }
  };

  const inputBase =
    'w-full border bg-[#020202] px-4 py-3.5 text-sm text-[#F4F1E8] placeholder:text-[#A6A298]/55 transition-colors duration-250 focus:border-[#1F9A54] focus:outline-none';
  const labelBase =
    'mb-2 block text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#A6A298]';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#F4F1E8]/12 bg-[#0B0B09] p-6 sm:p-9 lg:p-10"
      aria-label="Project inquiry form"
    >
      {/* Honeypot spam trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website_url_check">Leave this field empty</label>
        <input
          id="contact-website_url_check"
          name="website_url_check"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website_url_check}
          onChange={handleChange}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Full name */}
        <div>
          <label htmlFor="contact-fullName" className={labelBase}>
            Full Name <span className="text-[#E2B144]">*</span>
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            placeholder="Your full name"
            value={values.fullName}
            onChange={handleChange}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'error-fullName' : undefined}
            className={`${inputBase} ${errors.fullName ? 'border-[#E06C5A]' : 'border-[#F4F1E8]/14'}`}
          />
          {errors.fullName && (
            <p id="error-fullName" role="alert" className="mt-1.5 text-xs text-[#E06C5A]">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Business name */}
        <div>
          <label htmlFor="contact-businessName" className={labelBase}>
            Business Name
          </label>
          <input
            id="contact-businessName"
            name="businessName"
            type="text"
            autoComplete="organization"
            placeholder="Company or studio name"
            value={values.businessName}
            onChange={handleChange}
            className={`${inputBase} border-[#F4F1E8]/14`}
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="contact-email" className={labelBase}>
            Email Address <span className="text-[#E2B144]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="name@company.com"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            className={`${inputBase} ${errors.email ? 'border-[#E06C5A]' : 'border-[#F4F1E8]/14'}`}
          />
          {errors.email && (
            <p id="error-email" role="alert" className="mt-1.5 text-xs text-[#E06C5A]">
              {errors.email}
            </p>
          )}
        </div>

        {/* Country */}
        <div>
          <label htmlFor="contact-country" className={labelBase}>
            Country <span className="text-[#E2B144]">*</span>
          </label>
          <select
            id="contact-country"
            name="country"
            value={values.country}
            onChange={handleChange}
            aria-invalid={Boolean(errors.country)}
            className={`${inputBase} border-[#F4F1E8]/14 cursor-pointer`}
          >
            {siteConfig.form.countries.map((country) => (
              <option key={country} value={country} className="bg-[#020202] text-[#F4F1E8]">
                {country}
              </option>
            ))}
          </select>
        </div>

        {/* Service required */}
        <div>
          <label htmlFor="contact-service" className={labelBase}>
            Service Required <span className="text-[#E2B144]">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            value={values.service}
            onChange={handleChange}
            aria-invalid={Boolean(errors.service)}
            className={`${inputBase} border-[#F4F1E8]/14 cursor-pointer`}
          >
            {siteConfig.form.services.map((service) => (
              <option key={service} value={service} className="bg-[#020202] text-[#F4F1E8]">
                {service}
              </option>
            ))}
          </select>
        </div>

        {/* Budget in USD */}
        <div>
          <label htmlFor="contact-budget" className={labelBase}>
            Estimated Budget (USD)
          </label>
          <select
            id="contact-budget"
            name="budget"
            value={values.budget}
            onChange={handleChange}
            className={`${inputBase} border-[#F4F1E8]/14 cursor-pointer`}
          >
            {siteConfig.form.budgets.map((tier) => (
              <option key={tier} value={tier} className="bg-[#020202] text-[#F4F1E8]">
                {tier}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Project description */}
      <div className="mt-5">
        <label htmlFor="contact-description" className={labelBase}>
          Project Description <span className="text-[#E2B144]">*</span>
        </label>
        <textarea
          id="contact-description"
          name="description"
          rows={5}
          required
          placeholder="Tell us about your business, goals, preferred timeline, and what you would like to build..."
          value={values.description}
          onChange={handleChange}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'error-description' : undefined}
          className={`${inputBase} resize-y ${
            errors.description ? 'border-[#E06C5A]' : 'border-[#F4F1E8]/14'
          }`}
        />
        {errors.description && (
          <p id="error-description" role="alert" className="mt-1.5 text-xs text-[#E06C5A]">
            {errors.description}
          </p>
        )}
      </div>

      {/* Status feedback */}
      {status === 'success' && (
        <div
          role="status"
          className="mt-6 flex items-start gap-3 border border-[#1F9A54]/45 bg-[#1F9A54]/12 p-4 text-sm text-[#F4F1E8]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2BC16D]" aria-hidden="true" />
          <p>{feedback}</p>
        </div>
      )}

      {(status === 'unconfigured' || status === 'error') && (
        <div
          role="alert"
          className="mt-6 space-y-3 border border-[#E2B144]/40 bg-[#E2B144]/8 p-4 text-sm text-[#F4F1E8]"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#E2B144]" aria-hidden="true" />
            <p className="leading-relaxed text-[#F4F1E8]/90">{feedback}</p>
          </div>
          <a
            href={buildMailtoHref()}
            className="inline-flex items-center gap-2 border border-[#E2B144] bg-[#E2B144] px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#020202] transition-colors hover:bg-[#F2CE6D]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open pre-filled email</span>
          </a>
        </div>
      )}

      {/* Submit row */}
      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-[#A6A298]">
          All budgets are listed in USD. Your details are kept confidential.
        </p>

        <Button
          type="submit"
          variant="primary"
          disabled={status === 'loading'}
          icon={status === 'loading' ? Loader2 : Send}
          className={`w-full sm:w-auto ${status === 'loading' ? '[&_svg]:animate-spin' : ''}`}
        >
          {status === 'loading' ? 'Sending...' : 'Send Inquiry'}
        </Button>
      </div>
    </form>
  );
}
