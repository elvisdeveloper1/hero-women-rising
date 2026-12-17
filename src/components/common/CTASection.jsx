import Button from "./Button";
import Container from "./Container";
import Reveal from "./Reveal";

const tones = {
  orange: {
    section: "bg-brand-500 text-white",
    eyebrow: "text-white/75",
    title: "text-white",
    description: "text-white/80",
    overlay: "pattern-dots opacity-20",
    imageOverlay: "bg-brand-600/85",
    primary: "white",
    secondary: "outlineLight",
    mark: "border-white/15 text-white/10",
  },
  dark: {
    section: "bg-ink text-white",
    eyebrow: "text-brand-300",
    title: "text-white",
    description: "text-white/65",
    overlay: "pattern-dots opacity-20",
    imageOverlay: "bg-ink/80",
    primary: "primary",
    secondary: "outlineLight",
    mark: "border-white/10 text-white/[0.04]",
  },
  cream: {
    section: "bg-sand text-ink",
    eyebrow: "text-brand-600",
    title: "text-ink",
    description: "text-ink/65",
    overlay: "pattern-dots-dark opacity-30",
    imageOverlay: "bg-sand/90",
    primary: "primary",
    secondary: "outline",
    mark: "border-ink/10 text-ink/[0.04]",
  },
};

export default function CTASection({
  eyebrow = "Get involved",
  title,
  description,
  primary,
  secondary,
  tone = "orange",
  image,
  imagePosition = "center",
}) {
  const theme = tones[tone] ?? tones.orange;

  return (
    <section className={`relative overflow-hidden ${theme.section}`}>
      {image && (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover"
            style={{
              backgroundImage: `url(${image})`,
              backgroundPosition: imagePosition,
            }}
          />
          <div aria-hidden="true" className={`absolute inset-0 ${theme.imageOverlay}`} />
        </>
      )}
      <div className={`absolute inset-0 ${theme.overlay}`} />
      <div className="absolute -left-24 top-1/2 hidden h-72 w-72 -translate-y-1/2 rounded-full border border-current opacity-10 lg:block" />
      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-end">
          <Reveal>
            <span className={`eyebrow eyebrow-line ${theme.eyebrow}`}>{eyebrow}</span>
            <h2
              className={`mt-5 max-w-2xl font-display text-3xl font-semibold leading-[1.12] tracking-[-0.02em] sm:text-4xl lg:text-[44px] ${theme.title}`}
            >
              {title}
            </h2>
            {description && (
              <p className={`mt-5 max-w-xl text-[15px] leading-7 sm:text-base sm:leading-8 ${theme.description}`}>
                {description}
              </p>
            )}
          </Reveal>
          <Reveal delay={120} className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            {primary && (
              <Button to={primary.to} href={primary.href} variant={theme.primary} size="lg">
                {primary.label}
              </Button>
            )}
            {secondary && (
              <Button
                to={secondary.to}
                href={secondary.href}
                variant={theme.secondary}
                size="lg"
              >
                {secondary.label}
              </Button>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
