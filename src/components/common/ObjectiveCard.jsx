export default function ObjectiveCard({ objective }) {
  return (
    <article className="group relative overflow-hidden border border-white/10 bg-white/[0.03] p-6 transition-colors duration-500 hover:border-brand-400/60 hover:bg-white/[0.06] sm:p-7">
      <span className="absolute right-0 top-0 h-16 w-16 translate-x-6 -translate-y-6 rounded-full bg-brand-500/20 blur-xl transition-transform duration-500 group-hover:scale-150" />
      <div className="relative flex items-start justify-between gap-4">
        <span className="font-display text-xs font-semibold tracking-[0.22em] text-white/35">
          {objective.number}
        </span>
        <span className="inline-flex items-center gap-1.5 border border-brand-400/40 bg-brand-500/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-brand-200">
          Target
        </span>
      </div>
      <p className="relative mt-5 font-display text-xl font-semibold text-brand-300">
        {objective.target}
      </p>
      <p className="relative mt-2 text-sm leading-6 text-white/65">{objective.text}</p>
    </article>
  );
}
