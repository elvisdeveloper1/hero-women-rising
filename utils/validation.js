import dns from "dns/promises";

export function cleanString(value, max = 2000) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export function normalizeEmail(value) {
  return cleanString(value, 255).toLowerCase();
}

export function isValidEmail(email) {
  return (
    email.length > 3 &&
    email.length <= 255 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
  );
}

export async function emailDomainExists(email) {
  const domain = String(email || "").split("@")[1];
  if (!domain) return false;
  try {
    const mx = await dns.resolveMx(domain);
    if (mx && mx.length > 0) return true;
  } catch {
    // fall through to A/AAAA
  }
  try {
    await dns.resolve4(domain);
    return true;
  } catch {
    try {
      await dns.resolve6(domain);
      return true;
    } catch {
      return false;
    }
  }
}

export function validateName(name) {
  if (!name) return "Please enter your full name.";
  if (name.length < 2) return "Your name must be at least 2 characters.";
  if (name.length > 120) return "Your name must be 120 characters or fewer.";
  return null;
}

export function validateEmail(email) {
  if (!email) return "Please enter your email address.";
  if (!isValidEmail(email)) return "Please enter a valid email address.";
  return null;
}

export function validatePassword(password) {
  if (typeof password !== "string" || !password) {
    return "Please enter a password.";
  }
  if (password.length < 8) {
    return "Your password must be at least 8 characters.";
  }
  if (Buffer.byteLength(password, "utf8") > 72) {
    return "Your password is too long. Please use 72 bytes or fewer.";
  }
  return null;
}
