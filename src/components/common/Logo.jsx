import { Link } from "react-router-dom";

const EMBLEM_SRC = "/Hero%20Women%20Rising%20Rwanda%20Emblem.png";

export function LogoMark({ className = "h-12 w-auto" }) {
  return (
    <img
      src={EMBLEM_SRC}
      alt="Hero Women Rising Rwanda logo"
      className={`${className} object-contain`}
      loading="eager"
      decoding="async"
    />
  );
}

export default function Logo({ size = "md", className = "", onClick }) {
  const sizes = {
    sm: { mark: "h-11 w-auto sm:h-12 md:h-14" },
    md: { mark: "h-14 w-auto sm:h-16 md:h-20 lg:h-24" },
    lg: { mark: "h-20 w-auto sm:h-24 md:h-28 lg:h-32" },
  }[size];

  return (
    <Link
      to="/"
      onClick={onClick}
      className={`group inline-flex min-w-0 items-center ${className}`}
      aria-label="HERO WOMEN RISING RWANDA - home"
    >
      <LogoMark className={`${sizes.mark} max-w-[70vw] shrink-0 transition-transform duration-500 group-hover:scale-[1.02]`} />
    </Link>
  );
}
