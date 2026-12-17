import { Link } from "react-router-dom";
import Container from "../common/Container";
import Icon from "../common/Icon";
import Reveal from "../common/Reveal";

export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
  image,
  imagePosition = "center",
  children,
}) {
  const crumbs = [{ label: "Home", to: "/" }, ...breadcrumbs];

  return (
    <section className="relative overflow-hidden bg-ink text-white">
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
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/55"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-ink/20" />
        </>
      )}
      <div className="absolute inset-0 pattern-dots opacity-20" />
      <div className="absolute -right-24 top-1/2 h-[26rem] w-[26rem] -translate-y-1/2 rounded-full border border-white/10" />
      <div className="absolute -right-10 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full border border-white/[0.06]" />
      <div className="absolute -right-8 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-brand-500/15 blur-3xl" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 right-0 hidden select-none font-display text-[13rem] font-extrabold leading-none tracking-tighter text-white/[0.03] lg:block"
      >
        HWR
      </span>

      <Container className="relative py-16 sm:py-20 lg:py-24">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
            {crumbs.map((crumb, index) => {
              const isLast = index === crumbs.length - 1;
              return (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
                  {index > 0 && <Icon name="chevronRight" className="h-3 w-3 text-white/20" />}
                  {isLast || !crumb.to ? (
                    <span className={isLast ? "text-brand-300" : ""}>{crumb.label}</span>
                  ) : (
                    <Link to={crumb.to} className="transition hover:text-white">
                      {crumb.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <Reveal>
            {eyebrow && <span className="eyebrow eyebrow-line text-brand-300">{eyebrow}</span>}
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-[60px]">
              {title}
            </h1>
            {description && (
              <p className="mt-6 max-w-2xl text-[15px] leading-7 text-white/60 sm:text-base sm:leading-8">
                {description}
              </p>
            )}
          </Reveal>
          {children && <Reveal delay={120}>{children}</Reveal>}
        </div>
      </Container>
    </section>
  );
}
