import { useState } from "react";
import { publicApi } from "../../lib/api";

const initial = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.subject.trim()) errors.subject = "Please add a subject.";
  if (!values.message.trim()) errors.message = "Please write a message.";
  else if (values.message.trim().length < 10) {
    errors.message = "Please add a little more detail (at least 10 characters).";
  }
  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setServerError("");
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await publicApi.sendMessage(values);
      setSubmitted(true);
      setValues(initial);
    } catch (error) {
      setServerError(error.message || "We could not send your message.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="border border-brand-200 bg-brand-50 p-8 text-center" role="status" aria-live="polite">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-500 text-white">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <p className="mt-5 font-display text-xl font-semibold text-ink">
          Your message was sent
        </p>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-ink/60">
          Thank you for reaching out to HERO WOMEN RISING RWANDA. Our team will review your message.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-600 underline decoration-brand-300 underline-offset-4 transition hover:text-brand-700"
        >
          Send another message
        </button>
      </div>
    );
  }

  const fieldClass = (hasError) =>
    `block w-full border bg-white px-4 py-3.5 text-sm text-ink outline-none transition placeholder:text-ink/30 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 ${
      hasError ? "border-red-300 bg-red-50/30" : "border-ink/15"
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {serverError ? (
        <div className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {serverError}
        </div>
      ) : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
            Your name <span className="text-brand-500">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={fieldClass(Boolean(errors.name))}
            placeholder="Your full name"
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-2 text-xs text-red-600" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
            Email address <span className="text-brand-500">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={fieldClass(Boolean(errors.email))}
            placeholder="you@example.com"
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-2 text-xs text-red-600" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
          Subject <span className="text-brand-500">*</span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={values.subject}
          onChange={handleChange}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "contact-subject-error" : undefined}
          className={fieldClass(Boolean(errors.subject))}
          placeholder="How can we help?"
        />
        {errors.subject && (
          <p id="contact-subject-error" className="mt-2 text-xs text-red-600" role="alert">
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">
          Message <span className="text-brand-500">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={fieldClass(Boolean(errors.message))}
          placeholder="Tell us about your question, idea or how you would like to support HWR-RW."
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-2 text-xs text-red-600" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-4 border-t border-ink/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[11px] leading-5 text-ink/45">
          Your message is saved securely and sent to the admin panel.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="btn-primary inline-flex items-center justify-center gap-3 bg-brand-500 px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>{submitting ? "Sending..." : "Send Message"}</span>
          <svg viewBox="0 0 24 24" className="relative h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m5 12 14 0" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>
    </form>
  );
}
