import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useAuthModal } from "../../context/authModalContext";
import Button from "../common/Button";
import Container from "../common/Container";
import Icon from "../common/Icon";

export default function AdminRoute({ children }) {
  const { user, loading } = useAuth();
  const { openAuth } = useAuthModal();

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-cream">
        <div className="text-center">
          <span className="mx-auto block h-9 w-9 animate-spin rounded-full border-2 border-brand-200 border-t-brand-500" />
          <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">
            Checking admin access
          </p>
        </div>
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return (
      <section className="relative overflow-hidden bg-cream py-20 sm:py-28">
        <div className="absolute inset-0 pattern-dots opacity-40" />
        <Container className="relative">
          <div className="mx-auto max-w-xl border border-ink/10 bg-white p-8 text-center shadow-card sm:p-12">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-600">
              <Icon name="lock" className="h-7 w-7" />
            </span>
            <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-600">
              Admin console
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
              Administrator access required.
            </h1>
            <p className="mt-4 text-sm leading-7 text-ink/55">
              This area is limited to HWR-RW administrators. Sign in with an
              administrator account to manage users, site text and gallery
              photos.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button
                type="button"
                onClick={() => openAuth("login")}
                icon="user"
              >
                Admin Login
              </Button>
              <Button to="/" variant="outline">
                Back to Website
              </Button>
            </div>
            {user && (
              <Link
                to="/dashboard"
                className="mt-6 inline-flex items-center gap-2 font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/45 transition hover:text-brand-600"
              >
                <Icon name="arrowLeft" className="h-3.5 w-3.5" />
                Return to dashboard
              </Link>
            )}
          </div>
        </Container>
      </section>
    );
  }

  return children;
}
