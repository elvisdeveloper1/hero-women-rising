import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useAuthModal } from "../../context/authModalContext";
import { mainNavigation } from "../../data/navigation";
import { contact } from "../../data/organization";
import Button from "../common/Button";
import Icon from "../common/Icon";
import Logo from "../common/Logo";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const { user, loading } = useAuth();
  const { openAuth } = useAuthModal();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-brand-500 focus:px-5 focus:py-3 focus:font-display focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-white"
      >
        Skip to content
      </a>

      <div className="bg-ink text-white">
        <div className="container-x flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2.5 text-[10px] font-semibold tracking-[0.14em] text-white/65 sm:text-[11px]">
          <p className="flex items-center gap-2">
            <Icon name="mapPin" className="h-3.5 w-3.5 text-brand-400" />
            <span className="uppercase">{contact.location}</span>
          </p>
          <div className="flex items-center gap-5">
            <a
              href={contact.phoneHref}
              className="flex items-center gap-2 transition hover:text-white"
            >
              <Icon name="phone" className="h-3.5 w-3.5 text-brand-400" />
              {contact.phone}
            </a>
            <a
              href={contact.emailHref}
              className="hidden items-center gap-2 transition hover:text-white sm:flex"
            >
              <Icon name="mail" className="h-3.5 w-3.5 text-brand-400" />
              {contact.email}
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b border-ink/10 bg-cream/95 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? "shadow-[0_12px_30px_-24px_rgba(20,20,20,0.6)]" : ""
        }`}
      >
        <div className="container-x flex min-h-[5.25rem] items-center justify-between gap-3 py-2 sm:min-h-[6rem] lg:min-h-[7rem]">
          <Logo className="max-w-[58vw] sm:max-w-none" />

          <nav className="hidden items-center gap-3 lg:flex xl:gap-7" aria-label="Main navigation">
            {mainNavigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `relative border-b-2 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors xl:text-[13px] xl:tracking-[0.14em] ${
                    isActive
                      ? "border-brand-500 text-brand-600"
                      : "border-transparent text-ink/70 hover:border-brand-200 hover:text-brand-600"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {loading ? (
              <span className="hidden h-6 w-20 bg-ink/5 sm:block" aria-hidden="true" />
            ) : user ? (
              <div className="flex items-center gap-4">
                {user.role === "admin" && (
                  <Link
                    to="/admin"
                    className="font-display text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-600 transition hover:text-brand-700"
                  >
                    Admin
                  </Link>
                )}
                <Link
                  to="/dashboard"
                  className="font-display text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/70 transition hover:text-brand-600"
                >
                  Dashboard
                </Link>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => openAuth("login")}
                  className="px-1 py-2 font-display text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/70 transition hover:text-brand-600"
                >
                  Login
                </button>
                <Button
                  type="button"
                  onClick={() => openAuth("signup")}
                  variant="outline"
                  size="sm"
                  className="inline-flex lg:hidden xl:inline-flex"
                >
                  Sign Up
                </Button>
              </>
            )}
            <Button to="/donate" size="sm" className="hidden sm:inline-flex">
              Donate
            </Button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 items-center justify-center border border-ink/15 text-ink transition hover:border-brand-500 hover:text-brand-600 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open menu"
            >
              <Icon name="menu" className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
