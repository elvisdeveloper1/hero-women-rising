import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/toast";
import { authApi } from "../../lib/api";
import Button from "../common/Button";
import Icon from "../common/Icon";
import Logo from "../common/Logo";
import FormField from "./FormField";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

function validate(mode, values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();

  if (mode === "signup") {
    if (!name) errors.name = "Please enter your full name.";
    else if (name.length < 2) errors.name = "Your name must be at least 2 characters.";
    else if (name.length > 120) errors.name = "Your name must be 120 characters or fewer.";
  }
  if (mode !== "reset") {
    if (!email) errors.email = "Please enter your email address.";
    else if (!EMAIL_PATTERN.test(email)) errors.email = "Please enter a valid email address.";
  }
  if (mode === "login" || mode === "signup" || mode === "reset") {
    if ((mode !== "forgot") && !values.password) {
      errors.password = mode === "signup" || mode === "reset" ? "Please choose a password." : "Please enter your password.";
    } else if ((mode === "signup" || mode === "reset") && values.password.length < 8) {
      errors.password = "Your password must be at least 8 characters.";
    }
  }
  if ((mode === "signup" || mode === "reset") && values.password !== values.confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }
  return errors;
}

export default function AuthModal({ mode, onClose, onSwitch }) {
  const { login, register, loginWithGoogle, user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const panelRef = useRef(null);
  const firstFieldRef = useRef(null);
  const closeTimerRef = useRef(null);
  const closingRef = useRef(false);
  const onCloseRef = useRef(onClose);
  const googleBtnRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [values, setValues] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [infoMessage, setInfoMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const resetToken = searchParams.get("reset") || "";

  const isLogin = mode === "login";
  const isSignup = mode === "signup";
  const isForgot = mode === "forgot";
  const isReset = mode === "reset";

  useEffect(() => { onCloseRef.current = onClose; }, [onClose]);
  useEffect(() => { const frame = window.requestAnimationFrame(() => setVisible(true)); return () => window.cancelAnimationFrame(frame); }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function handleKeyDown(event) { if (event.key === "Escape") requestClose(); }
    document.addEventListener("keydown", handleKeyDown);
    const t = window.setTimeout(() => firstFieldRef.current?.focus(), 220);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(t);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID || (!isLogin && !isSignup) || !googleBtnRef.current) return;
    let cancelled = false;
    function renderGoogle() {
      if (cancelled || !window.google?.accounts?.id || !googleBtnRef.current) return;
      googleBtnRef.current.innerHTML = "";
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: async (response) => {
          try {
            setSubmitting(true);
            const data = await loginWithGoogle(response.credential);
            showToast({ title: "Welcome", message: `Signed in as ${data.user?.email || "your Google account"}.`, tone: "success" });
            setVisible(false);
            window.setTimeout(() => { onClose(); navigate("/dashboard", { replace: true }); }, 200);
          } catch (error) {
            setServerError(error.message || "Google sign-in failed.");
            showToast({ title: "Google sign-in failed", message: error.message, tone: "error" });
          } finally {
            setSubmitting(false);
          }
        },
      });
      window.google.accounts.id.renderButton(googleBtnRef.current, { theme: "outline", size: "large", width: 320, text: isSignup ? "signup_with" : "signin_with" });
    }
    if (window.google?.accounts?.id) { renderGoogle(); return () => { cancelled = true; }; }
    const existing = document.querySelector('script[data-google-gsi="1"]');
    if (existing) { existing.addEventListener("load", renderGoogle); return () => { cancelled = true; existing.removeEventListener("load", renderGoogle); }; }
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true; script.defer = true; script.dataset.googleGsi = "1";
    script.onload = renderGoogle;
    document.head.appendChild(script);
    return () => { cancelled = true; };
  }, [isLogin, isSignup, loginWithGoogle, navigate, onClose, showToast]);

  function requestClose() {
    if (closingRef.current) return;
    closingRef.current = true;
    setVisible(false);
    closeTimerRef.current = window.setTimeout(() => { onCloseRef.current(); }, 220);
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setServerError("");
    setInfoMessage("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if ((isLogin || isSignup) && user) {
      showToast({ title: "Already signed in", message: "Opening your dashboard.", tone: "info" });
      requestClose(); window.setTimeout(() => navigate("/dashboard"), 220); return;
    }
    const nextErrors = validate(mode, values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      showToast({ title: "Check your details", message: "Please fix the highlighted fields and try again.", tone: "error" });
      return;
    }
    setSubmitting(true); setServerError(""); setInfoMessage("");
    try {
      if (isLogin) {
        const data = await login({ email: values.email.trim(), password: values.password });
        showToast({ title: "Welcome back", message: `Signed in as ${data.user?.name || data.user?.email || "your account"}.`, tone: "success" });
        setVisible(false); window.setTimeout(() => { onClose(); navigate("/dashboard", { replace: true }); }, 200);
      } else if (isSignup) {
        await register({ name: values.name.trim(), email: values.email.trim(), password: values.password, confirmPassword: values.confirmPassword });
        showToast({ title: "Welcome to HWR-RW", message: "Your account has been created.", tone: "success" });
        setVisible(false); window.setTimeout(() => { onClose(); navigate("/dashboard", { replace: true }); }, 200);
      } else if (isForgot) {
        const data = await authApi.forgotPassword(values.email.trim());
        const msg = data.resetLink ? `Reset link (dev): ${data.resetLink}` : (data.message || "If that email exists, a reset link was generated.");
        setInfoMessage(msg);
        showToast({ title: "Password reset", message: "If the email exists, a reset link was generated.", tone: "success" });
      } else if (isReset) {
        await authApi.resetPassword({ token: resetToken, password: values.password, confirmPassword: values.confirmPassword });
        showToast({ title: "Password updated", message: "You can now log in.", tone: "success" });
        const next = new URLSearchParams(searchParams); next.delete("reset"); setSearchParams(next, { replace: true });
        onSwitch("login");
      }
    } catch (error) {
      setErrors(error.errors || {});
      const message = error.message || "We could not complete that request. Please try again.";
      setServerError(message);
      showToast({ title: "Request failed", message, tone: "error" });
    } finally {
      setSubmitting(false);
    }
  }

  function handleBackdrop(event) { if (event.target === event.currentTarget) requestClose(); }

  const title = isLogin ? "Sign in to your account." : isSignup ? "Create your account." : isForgot ? "Reset your password." : "Set a new password.";
  const eyebrow = isLogin ? "Welcome back" : isSignup ? "Join the community" : isForgot ? "Forgot password" : "Password reset";

  return (
    <div className={`auth-modal-overlay fixed inset-0 z-[90] flex items-center justify-center bg-ink/70 px-4 py-6 backdrop-blur-sm ${visible ? "is-open" : "is-closing"}`} onMouseDown={handleBackdrop} role="presentation">
      <div ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="auth-modal-title" className={`auth-modal-panel relative max-h-[92vh] w-full max-w-md overflow-y-auto bg-cream shadow-2xl ${visible ? "is-open" : "is-closing"}`}>
        <div className="relative overflow-hidden bg-ink px-6 py-6 text-white sm:px-8">
          <div className="absolute inset-0 pattern-dots opacity-15" />
          <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-500/20 blur-2xl" />
          <div className="auth-modal-hero relative flex items-start justify-between gap-4">
            <div>
              <Logo variant="light" size="sm" />
              <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.18em] text-brand-300">{eyebrow}</p>
              <h2 id="auth-modal-title" className="mt-2 font-display text-2xl font-semibold leading-tight">{title}</h2>
            </div>
            <button type="button" onClick={requestClose} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/70 transition duration-200 hover:rotate-90 hover:border-white/50 hover:bg-white/5 hover:text-white" aria-label="Close authentication dialog">
              <Icon name="close" className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          {(isLogin || isSignup) && (
            <div className="grid grid-cols-2 border border-ink/10 bg-sand p-1">
              <button type="button" onClick={() => onSwitch("login")} className={`px-4 py-2.5 font-display text-[10px] font-semibold uppercase tracking-[0.14em] transition-all duration-200 ${isLogin ? "bg-white text-brand-600 shadow-sm" : "text-ink/50 hover:text-ink"}`}>Login</button>
              <button type="button" onClick={() => onSwitch("signup")} className={`px-4 py-2.5 font-display text-[10px] font-semibold uppercase tracking-[0.14em] transition-all duration-200 ${isSignup ? "bg-white text-brand-600 shadow-sm" : "text-ink/50 hover:text-ink"}`}>Sign Up</button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-modal-form mt-6 space-y-4" noValidate>
            {serverError && (
              <div className="auth-modal-alert flex items-start gap-3 border border-brand-200 bg-brand-50 p-4">
                <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <p className="text-sm leading-6 text-brand-700">{serverError}</p>
              </div>
            )}
            {infoMessage && (
              <div className="flex items-start gap-3 border border-green-200 bg-green-50 p-4">
                <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0 text-green-700" />
                <p className="break-all text-sm leading-6 text-green-800">{infoMessage}</p>
              </div>
            )}

            {isSignup && (
              <div className="auth-field-anim" style={{ animationDelay: "40ms" }}>
                <FormField ref={firstFieldRef} label="Full name" id="auth-name" name="name" autoComplete="name" placeholder="Your full name" value={values.name} onChange={handleChange} error={errors.name} />
              </div>
            )}

            {!isReset && (
              <div className="auth-field-anim" style={{ animationDelay: isLogin ? "40ms" : "80ms" }}>
                <FormField ref={isLogin || isForgot ? firstFieldRef : undefined} label="Email address" id="auth-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={handleChange} error={errors.email} />
              </div>
            )}

            {(isLogin || isSignup || isReset) && (
              <div className="auth-field-anim" style={{ animationDelay: isLogin ? "80ms" : "120ms" }}>
                <FormField label={isReset ? "New password" : "Password"} id="auth-password" name="password" type="password" autoComplete={isLogin ? "current-password" : "new-password"} placeholder={isLogin ? "Enter your password" : "At least 8 characters"} value={values.password} onChange={handleChange} error={errors.password} />
              </div>
            )}

            {(isSignup || isReset) && (
              <div className="auth-field-anim" style={{ animationDelay: "160ms" }}>
                <FormField label="Confirm password" id="auth-confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" placeholder="Re-enter your password" value={values.confirmPassword} onChange={handleChange} error={errors.confirmPassword} />
              </div>
            )}

            {isLogin && (
              <div className="text-right">
                <button type="button" onClick={() => onSwitch("forgot")} className="text-xs font-semibold text-brand-600 hover:text-brand-700">Forgot password?</button>
              </div>
            )}

            <div className="auth-field-anim" style={{ animationDelay: isLogin ? "120ms" : "200ms" }}>
              <Button type="submit" fullWidth disabled={submitting} icon={submitting ? undefined : "arrowRight"}>
                {submitting ? "Please wait..." : isLogin ? "Login" : isSignup ? "Sign Up" : isForgot ? "Send reset link" : "Update password"}
              </Button>
            </div>
          </form>

          {(isLogin || isSignup) && (
            <div className="mt-5">
              <div className="my-4 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.14em] text-ink/35">
                <span className="h-px flex-1 bg-ink/10" /><span>or</span><span className="h-px flex-1 bg-ink/10" />
              </div>
              {GOOGLE_CLIENT_ID ? (
                <div className="flex justify-center"><div ref={googleBtnRef} /></div>
              ) : (
                <p className="border border-ink/10 bg-sand px-4 py-3 text-center text-xs leading-5 text-ink/55">Google sign-in izakora umaze gushyiraho <code>VITE_GOOGLE_CLIENT_ID</code> na <code>GOOGLE_CLIENT_ID</code>.</p>
              )}
            </div>
          )}

          <p className="mt-5 text-center text-xs leading-6 text-ink/45 auth-field-anim" style={{ animationDelay: "240ms" }}>
            {isLogin ? <>New to HWR-RW? <button type="button" onClick={() => onSwitch("signup")} className="font-semibold text-brand-600 hover:text-brand-700">Create an account</button></>
              : isSignup ? <>Already have an account? <button type="button" onClick={() => onSwitch("login")} className="font-semibold text-brand-600 hover:text-brand-700">Login instead</button></>
              : <button type="button" onClick={() => onSwitch("login")} className="font-semibold text-brand-600 hover:text-brand-700">Back to login</button>}
          </p>
        </div>
      </div>
    </div>
  );
}
