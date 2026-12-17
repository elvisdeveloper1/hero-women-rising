import User from "../models/User.js";
import { SESSION_COOKIE } from "../utils/constants.js";
import { clearSessionCookie, verifySessionToken } from "../utils/session.js";

export default async function requireAuth(req, res, next) {
  const token = req.cookies?.[SESSION_COOKIE];

  if (!token) {
    return res.status(401).json({ message: "Authentication required." });
  }

  try {
    const payload = verifySessionToken(token);
    const user = await User.findById(payload.sub);

    if (!user) {
      clearSessionCookie(res);
      return res.status(401).json({ message: "Authentication required." });
    }

    req.user = user;
    return next();
  } catch {
    clearSessionCookie(res);
    return res.status(401).json({ message: "Your session is invalid or expired." });
  }
}
