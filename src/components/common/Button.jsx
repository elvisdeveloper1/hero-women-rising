import { Link } from "react-router-dom";
import Icon from "./Icon";

const variants = {
  primary:
    "bg-brand-500 text-white shadow-[0_12px_28px_-14px_rgba(235,94,48,0.9)] hover:bg-brand-600 hover:shadow-[0_18px_34px_-14px_rgba(235,94,48,0.8)]",
  dark: "bg-ink text-white hover:bg-ink-soft",
  outline: "border border-ink/20 text-ink hover:border-brand-500 hover:text-brand-600",
  outlineLight: "border border-white/35 text-white hover:bg-white hover:text-ink",
  white: "bg-white text-ink hover:bg-cream",
  soft: "bg-brand-50 text-brand-700 hover:bg-brand-100",
  ghost: "text-ink hover:text-brand-600",
};

const sizes = {
  sm: "px-5 py-2.5 text-[10px] tracking-[0.16em]",
  md: "px-6 py-3.5 text-[11px] tracking-[0.16em]",
  lg: "px-8 py-4 text-xs tracking-[0.16em]",
};

export default function Button({
  children,
  to,
  href,
  type = "button",
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "right",
  className = "",
  fullWidth = false,
  ...props
}) {
  const classes = [
    "group inline-flex items-center justify-center gap-2.5 font-display font-semibold uppercase transition-all duration-300 hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-50",
    variants[variant] ?? variants.primary,
    sizes[size] ?? sizes.md,
    fullWidth ? "w-full" : "",
    className,
  ].join(" ");

  const content = (
    <>
      {icon && iconPosition === "left" && (
        <Icon name={icon} className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-x-0.5" />
      )}
      <span>{children}</span>
      {icon && iconPosition === "right" && (
        <Icon name={icon} className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  );
}
