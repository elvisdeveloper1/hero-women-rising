import Icon from "./Icon";

export default function PhotoPlaceholder({
  label = "Photograph to be supplied",
  caption,
  className = "",
  aspect = "aspect-[4/3]",
  tone = "dark",
}) {
  const isLight = tone === "light";
  return (
    <figure
      className={`group relative overflow-hidden ${
        isLight ? "bg-sand" : "bg-ink"
      } ${aspect} ${className}`}
      aria-label={`${label}. ${caption ?? ""}`}
    >
      <div
        className={`absolute inset-0 ${
          isLight ? "pattern-dots-dark opacity-40" : "pattern-dots opacity-25"
        }`}
      />
      <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-500/25 blur-3xl transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute -bottom-20 -left-12 h-48 w-48 rounded-full bg-brand-500/10 blur-2xl" />
      <div
        className={`relative flex h-full flex-col justify-between p-6 sm:p-7 ${
          isLight ? "text-ink" : "text-white"
        }`}
      >
        <span
          className={`inline-flex w-fit items-center gap-2 border px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] ${
            isLight
              ? "border-ink/15 bg-white/60 text-ink/60"
              : "border-white/20 bg-white/5 text-white/60"
          }`}
        >
          <Icon name="camera" className="h-3.5 w-3.5" />
          Photo to be supplied
        </span>
        <figcaption className="max-w-[26rem]">
          <p className={`font-display text-lg font-semibold leading-snug ${isLight ? "text-ink" : "text-white"}`}>
            {label}
          </p>
          {caption && (
            <p className={`mt-2 text-xs leading-5 ${isLight ? "text-ink/55" : "text-white/55"}`}>
              {caption}
            </p>
          )}
        </figcaption>
      </div>
    </figure>
  );
}
