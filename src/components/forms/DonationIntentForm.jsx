import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { publicApi } from "../../lib/api";

const initial = { amount: "", method: "Bank transfer", reference: "", message: "" };

export default function DonationIntentForm() {
  const { user } = useAuth();
  const [values, setValues] = useState(initial);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((c) => ({ ...c, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: "", text: "" });
    if (!user) {
      setStatus({ type: "error", text: "Please sign in to record a donation." });
      return;
    }
    setSubmitting(true);
    try {
      await publicApi.submitDonation({
        donorName: user.name,
        donorEmail: user.email,
        amount: values.amount,
        method: values.method,
        reference: values.reference,
        message: values.message,
        currency: "USD",
      });
      setStatus({ type: "success", text: "Donation record submitted. Admin will review it." });
      setValues(initial);
    } catch (err) {
      setStatus({ type: "error", text: err.message || "Could not submit donation record." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {status.text ? (
        <div className={`border px-4 py-3 text-sm ${status.type === "error" ? "border-red-200 bg-red-50 text-red-700" : "border-brand-200 bg-brand-50 text-brand-800"}`}>
          {status.text}
        </div>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">Amount (optional)</label>
          <input name="amount" type="number" min="0" step="0.01" value={values.amount} onChange={handleChange} className="block w-full border border-ink/15 bg-white px-4 py-3.5 text-sm text-ink outline-none focus:border-brand-500" placeholder="100.00" />
        </div>
        <div>
          <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">Method</label>
          <select name="method" value={values.method} onChange={handleChange} className="block w-full border border-ink/15 bg-white px-4 py-3.5 text-sm text-ink outline-none focus:border-brand-500">
            <option>Bank transfer</option>
            <option>Mobile money</option>
            <option>Online giving</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div>
        <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">Reference (optional)</label>
        <input name="reference" value={values.reference} onChange={handleChange} className="block w-full border border-ink/15 bg-white px-4 py-3.5 text-sm text-ink outline-none focus:border-brand-500" placeholder="Transaction reference / note" />
      </div>
      <div>
        <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-ink/60">Message (optional)</label>
        <textarea name="message" rows={3} value={values.message} onChange={handleChange} className="block w-full border border-ink/15 bg-white px-4 py-3.5 text-sm text-ink outline-none focus:border-brand-500" placeholder="Any note for the team" />
      </div>
      <button type="submit" disabled={submitting} className="btn-primary inline-flex items-center justify-center bg-brand-500 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white hover:bg-brand-600 disabled:opacity-60">
        {submitting ? "Submitting..." : "Record My Donation"}
      </button>
      <p className="text-[11px] leading-5 text-ink/45">This records your donation intent for admin review. Use official payment details to complete payment.</p>
    </form>
  );
}
