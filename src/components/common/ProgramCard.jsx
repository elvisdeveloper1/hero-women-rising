import { Link } from "react-router-dom";
import Icon from "./Icon";

export default function ProgramCard({ program }) {
  return (
    <Link
      to={`/programs/${program.slug}`}
      className="group relative flex h-full flex-col overflow-hidden border border-ink/10 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card"
    >
      <span className="absolute left-0 top-0 h-1 w-0 bg-brand-500 transition-all duration-500 group-hover:w-full" />
      <div className="flex items-start justify-between gap-4">
        <span className="font-display text-xs font-semibold tracking-[0.22em] text-ink/25">
          {program.number}
        </span>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-colors duration-500 group-hover:bg-brand-500 group-hover:text-white">
          <Icon name={program.icon} className="h-5 w-5" />
        </span>
      </div>
      <h3 className="mt-6 font-display text-[17px] font-semibold leading-snug text-ink">
        {program.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-ink/60">{program.summary}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-brand-600">
        Explore program
        <Icon
          name="arrowRight"
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}
