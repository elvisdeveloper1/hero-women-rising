import Icon from "./Icon";

export default function ImpactCard({ goal, index = 0 }) {
  return (
    <article className="group relative flex h-full flex-col border border-ink/10 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card">
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-colors duration-500 group-hover:bg-brand-500 group-hover:text-white">
          <Icon name={goal.icon} className="h-5 w-5" />
        </span>
        <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-ink/35">
          {goal.timeframe}
        </span>
      </div>
      <h3 className="mt-6 font-display text-lg font-semibold leading-snug text-ink">
        {goal.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-ink/60">{goal.description}</p>
      <span className="mt-6 font-display text-[11px] font-bold tracking-[0.2em] text-brand-500/70">
        {String(index + 1).padStart(2, "0")}
      </span>
    </article>
  );
}
