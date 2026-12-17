import { flagship } from "../../data/programs";
import Icon from "./Icon";

const labels = {
  book: "Learn",
  graduation: "Include",
  users: "Mentor",
  home: "Family",
  health: "Support",
  megaphone: "Mobilize",
};

export default function FlagshipVisual({ className = "" }) {
  return (
    <div className={`relative overflow-hidden bg-brand-500 ${className}`}>
      <div className="absolute inset-0 pattern-dots opacity-20" />
      <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/20" />
      <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
      <div className="absolute inset-5 border border-white/15" />

      <div className="relative flex h-full flex-col justify-between p-8 text-white sm:p-10">
        <div className="flex items-center justify-between gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10">
            <Icon name="book" className="h-5 w-5" />
          </span>
          <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/60">
            Flagship project
          </span>
        </div>

        <div className="my-10">
          <p className="font-display text-2xl font-semibold leading-[1.15] tracking-[-0.02em] sm:text-3xl">
            Education is the heart of HERO WOMEN RISING RWANDA.
          </p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">
            Every child — regardless of disability or orphanhood — has the right
            to learn, grow and contribute to society.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {flagship.deliverables.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center gap-2 border border-white/15 bg-white/[0.06] px-2 py-3 text-center backdrop-blur-sm"
            >
              <Icon name={item.icon} className="h-4 w-4 text-white/85" />
              <span className="text-[8px] font-bold uppercase tracking-[0.12em] text-white/65">
                {labels[item.icon] ?? "Support"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
