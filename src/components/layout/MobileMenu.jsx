import { useEffect, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useAuthModal } from "../../context/authModalContext";
import { mainNavigation } from "../../data/navigation";
import { contact } from "../../data/organization";
import Button from "../common/Button";
import Icon from "../common/Icon";
import Logo from "../common/Logo";

export default function MobileMenu({ open, onClose }) {
  const closeRef = useRef(null);
  const navigate = useNavigate();
  const { user, loading, logout } = useAuth();
  const { openAuth } = useAuthModal();

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => closeRef.current?.focus(), 50);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  async function handleLogout() {
    await logout();
    onClose();
    navigate("/", { replace: true });
  }

  return (
    <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Site menu">
      <button
        type="button"
        className="absolute inset-0 h-full w-full cursor-default bg-ink/60 backdrop-blur-sm"
        aria-label="Close menu"
        onClick={onClose}
        tabIndex={-1}
      />
      <div
        className="absolute right-0 top-0 flex h-full w-full max-w-[22rem] flex-col overflow-y-auto bg-cream shadow-2xl"
        style={{ animation: "slide-in-right 0.35s cubic-bezier(0.22, 1, 0.36, 1) both" }}
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
          <Logo size="md" onClick={onClose} />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition hover:border-brand-500 hover:text-brand-600"
            aria-label="Close menu"
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 px-5 py-6" aria-label="Mobile navigation">
          <ul className="space-y-1">
            {mainNavigation.map((item, index) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center justify-between border-b border-ink/5 py-3.5 font-display text-lg font-medium transition ${
                      isActive ? "text-brand-600" : "text-ink hover:text-brand-600"
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-[10px] font-bold tracking-[0.2em] text-ink/25">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-7 space-y-3">
            <Button to="/donate" onClick={onClose} fullWidth icon="arrowRight">
              Donate
            </Button>
            <Button to="/get-involved" onClick={onClose} variant="outline" fullWidth>
              Get Involved
            </Button>
          </div>

          {!loading && (
            <div className="mt-5 space-y-3 border-t border-ink/10 pt-5">
              {user ? (
                <>
                  <Button to="/dashboard" onClick={onClose} variant="soft" fullWidth icon="user">
                    Dashboard
                  </Button>
                  {user.role === "admin" && (
                    <Button
                      to="/admin"
                      onClick={onClose}
                      variant="dark"
                      fullWidth
                      icon="shield"
                    >
                      Admin Console
                    </Button>
                  )}
                  <Button
                    type="button"
                    onClick={handleLogout}
                    variant="outline"
                    fullWidth
                    icon="logOut"
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    type="button"
                    onClick={() => {
                      onClose();
                      openAuth("login");
                    }}
                    variant="outline"
                    fullWidth
                    icon="user"
                  >
                    Login
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      onClose();
                      openAuth("signup");
                    }}
                    variant="dark"
                    fullWidth
                  >
                    Sign Up
                  </Button>
                </>
              )}
            </div>
          )}

          <div className="mt-8 border-t border-ink/10 pt-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">
              Contact
            </p>
            <div className="mt-4 space-y-3 text-sm text-ink/70">
              <a href={contact.phoneHref} className="flex items-center gap-3 hover:text-brand-600">
                <Icon name="phone" className="h-4 w-4 text-brand-500" />
                {contact.phone}
              </a>
              <a href={contact.emailHref} className="flex items-center gap-3 break-all hover:text-brand-600">
                <Icon name="mail" className="h-4 w-4 shrink-0 text-brand-500" />
                {contact.email}
              </a>
              <p className="flex items-center gap-3">
                <Icon name="mapPin" className="h-4 w-4 text-brand-500" />
                {contact.location}
              </p>
            </div>
          </div>

          <p className="mt-8 font-display text-sm italic text-ink/45">
            “I am one of the women I serve.”
          </p>
        </nav>

        <div className="border-t border-ink/10 px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/35">
          Est. 12 March 2025 · Kigali, Rwanda
        </div>
      </div>
    </div>
  );
}
