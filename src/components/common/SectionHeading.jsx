export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className = "",
  as: Tag = "h2",
}) {
  const isLight = tone === "light";
  const alignment =
    align === "center" ? "mx-auto items-center text-center" : "items-start text-left";
  const eyebrowColor = isLight ? "text-brand-300" : "text-brand-600";
  const titleColor = isLight ? "text-white" : "text-ink";
  const descColor = isLight ? "text-white/65" : "text-ink/65";

  return (
    <div className={`flex max-w-3xl flex-col ${alignment} ${className}`}>
      {eyebrow && (
        <span className={`eyebrow eyebrow-line ${eyebrowColor}`}>
          {eyebrow}
        </span>
      )}
      {title && (
        <Tag
          className={`mt-5 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.02em] sm:text-4xl lg:text-[44px] ${titleColor}`}
        >
          {title}
        </Tag>
      )}
      {description && (
        <p className={`mt-5 max-w-2xl text-[15px] leading-7 sm:text-base sm:leading-8 ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
