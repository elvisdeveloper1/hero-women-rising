import { useId, useState } from "react";
import { organization } from "../../data/organization";
import Icon from "../common/Icon";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function NewsletterForm({ tone = "dark" }) {
  const inputId = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  const isDark = tone === "dark";

  const handleSubmit = (event) => {
    event.preventDefault();
    const value = email.trim();
    if (!emailPattern.test(value)) {
      setError("Please enter a valid email address.");
      setStatus("");
      return;
    }
    setError("");
    const subject = encodeURIComponent("Newsletter signup — HERO WOMEN RISING RWANDA");
    const body = encodeURIComponent(
      `Hello HWR-RW,\n\nPlease add this email address to the HERO WOMEN RISING RWANDA mailing list:\n${value}\n\nThank you.`,
    );
    window.location.href = `mailto:${organization.email}?subject=${subject}&body=${body}`;
    setStatus("Your email app has been opened to complete the signup.");
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor={inputId} className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id={inputId}
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError("");
            if (status) setStatus("");
          }}
          placeholder="Your email address"
          autoComplete="email"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={`min-w-0 flex-1 border px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-brand-500/30 ${
            isDark
              ? "border-white/15 bg-white/5 text-white placeholder:text-white/35 focus:border-brand-400"
              : "border-ink/15 bg-white text-ink placeholder:text-ink/35 focus:border-brand-500"
          }`}
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 bg-brand-500 px-5 py-3 font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-brand-600"
        >
          Join
          <Icon name="send" className="h-3.5 w-3.5" />
        </button>
      </div>
      {error && (
        <p id={`${inputId}-error`} className="mt-2 text-xs font-semibold text-brand-300">
          {error}
        </p>
      )}
      {status && (
        <p className={`mt-2 text-xs ${isDark ? "text-white/60" : "text-ink/60"}`}>{status}</p>
      )}
      <p className={`mt-2.5 text-[10px] leading-4 ${isDark ? "text-white/35" : "text-ink/40"}`}>
        Opens your email app — no data is stored on this site.
      </p>
    </form>
  );
}
