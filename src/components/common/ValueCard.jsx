export default function ValueCard({ value, index }) {
  return (
    <article className="group relative border-t-2 border-ink/10 pt-6 transition-colors duration-500 hover:border-brand-500">
      <div className="flex items-start justify-between gap-4">
        <h3 className="max-w-[22rem] font-display text-lg font-semibold leading-snug text-ink">
          {value.title}
        </h3>
        <span className="font-display text-xs font-semibold tracking-[0.18em] text-brand-500/60">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <p className="mt-3 text-sm leading-6 text-ink/60">{value.description}</p>
    </article>
  );
}
