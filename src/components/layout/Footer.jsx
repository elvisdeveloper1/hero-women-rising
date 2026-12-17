import { Link } from "react-router-dom";
import { footerNavigation } from "../../data/navigation";
import { organization } from "../../data/organization";
import Container from "../common/Container";
import Icon from "../common/Icon";
import Logo from "../common/Logo";
import NewsletterForm from "../forms/NewsletterForm";

function FooterLink({ item }) {
  return (
    <li>
      <Link
        to={item.to}
        className="text-sm leading-6 text-white/55 transition hover:text-brand-300"
      >
        {item.label}
      </Link>
    </li>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 pattern-dots opacity-10" />
      <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-brand-500/10 blur-3xl" />

      <Container className="relative">
        <div className="grid gap-12 py-16 lg:grid-cols-[1.45fr_0.75fr_1.05fr_1.2fr] lg:gap-10 lg:py-20">
          <div>
            <Logo variant="light" size="lg" />
            <p className="mt-6 max-w-sm text-sm leading-7 text-white/55">
              A women-led, women-focused organization in Kigali, Rwanda —
              advancing education, dignity and opportunity for women, orphans and
              children with disabilities.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 border border-white/10 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.18em] text-white/45">
              <Icon name="sun" className="h-3.5 w-3.5 text-brand-400" />
              Est. {organization.established}
            </div>
            <p className="mt-6 max-w-sm font-display text-sm italic leading-6 text-white/40">
              “{organization.founderStatement}”
            </p>
          </div>

          <nav aria-label="Explore">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand-300">
              Explore
            </h3>
            <ul className="mt-5 space-y-2.5">
              {footerNavigation.explore.map((item) => (
                <FooterLink key={item.to} item={item} />
              ))}
            </ul>
          </nav>

          <nav aria-label="Programs">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand-300">
              Programs
            </h3>
            <ul className="mt-5 space-y-2.5">
              {footerNavigation.programs.map((item) => (
                <FooterLink key={item.to} item={item} />
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand-300">
              Stay in the loop
            </h3>
            <p className="mt-5 text-sm leading-6 text-white/55">
              Join the family and receive confirmed updates from HWR-RW.
            </p>
            <div className="mt-4">
              <NewsletterForm />
            </div>

            <div className="mt-7 space-y-3 border-t border-white/10 pt-6 text-sm text-white/60">
              <a
                href={`tel:${organization.phoneHref}`}
                className="flex items-center gap-3 transition hover:text-brand-300"
              >
                <Icon name="phone" className="h-4 w-4 text-brand-400" />
                {organization.phone}
              </a>
              <a
                href={`mailto:${organization.email}`}
                className="flex items-center gap-3 break-all transition hover:text-brand-300"
              >
                <Icon name="mail" className="h-4 w-4 shrink-0 text-brand-400" />
                {organization.email}
              </a>
              <p className="flex items-center gap-3">
                <Icon name="mapPin" className="h-4 w-4 text-brand-400" />
                {organization.location}
              </p>
            </div>

            <Link
              to="/donate"
              className="mt-6 inline-flex items-center gap-2 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-brand-300 transition hover:text-white"
            >
              Donate to HWR-RW
              <Icon name="arrowRight" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-[10px] leading-5 tracking-[0.08em] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} HERO WOMEN RISING RWANDA. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/about" className="transition hover:text-white/70">
              Legal &amp; governance
            </Link>
            <span className="hidden h-3 w-px bg-white/15 sm:block" />
            <p>Kigali, Rwanda</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.14em] text-white/45 transition hover:text-brand-300"
            >
              Back to top
              <Icon name="arrowUpRight" className="h-3 w-3" />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
