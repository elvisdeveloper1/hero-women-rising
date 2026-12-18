import jwt from "jsonwebtoken";
import { SESSION_COOKIE, SESSION_MAX_AGE_MS } from "./constants.js";

function cookieOptions() {
  const isHosted =
    process.env.NODE_ENV === "production" ||
    process.env.RENDER === "true" ||
    Boolean(process.env.RENDER_EXTERNAL_URL);

  return {
    httpOnly: true,
    secure: isHosted,
    sameSite: isHosted ? "none" : "lax",
    path: "/",
  };
}

export function setSessionCookie(res, userId) {
  const token = jwt.sign({ sub: String(userId) }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

  res.cookie(SESSION_COOKIE, token, {
    ...cookieOptions(),
    maxAge: SESSION_MAX_AGE_MS,
  });
}

export function clearSessionCookie(res) {
  res.clearCookie(SESSION_COOKIE, cookieOptions());
}

export function verifySessionToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}
