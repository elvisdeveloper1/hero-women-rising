import bcrypt from "bcryptjs";
import crypto from "crypto";
import User from "../models/User.js";
import PasswordReset from "../models/PasswordReset.js";
import {
  cleanString,
  emailDomainExists,
  normalizeEmail,
  validateEmail,
  validateName,
  validatePassword,
} from "../utils/validation.js";
import { clearSessionCookie, setSessionCookie } from "../utils/session.js";

const GOOGLE_TOKENINFO_URL = "https://oauth2.googleapis.com/tokeninfo";

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    authProvider: user.auth_provider || "local",
    createdAt: user.created_at,
    updatedAt: user.updated_at,
  };
}

function registrationErrors({ name, email, password, confirmPassword }) {
  const errors = {};
  const nameError = validateName(name);
  const emailError = validateEmail(email);
  const passwordError = validatePassword(password);
  if (nameError) errors.name = nameError;
  if (emailError) errors.email = emailError;
  if (passwordError) errors.password = passwordError;
  if (password !== confirmPassword) errors.confirmPassword = "Passwords do not match.";
  return errors;
}

async function verifyGoogleCredential(credential) {
  const response = await fetch(`${GOOGLE_TOKENINFO_URL}?id_token=${encodeURIComponent(credential)}`);
  if (!response.ok) throw new Error("Invalid Google credential.");
  const payload = await response.json();
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (clientId && payload.aud !== clientId) throw new Error("Google credential is not for this app.");
  if (payload.email_verified !== "true" && payload.email_verified !== true) {
    throw new Error("Google email is not verified.");
  }
  if (!payload.email) throw new Error("Google account has no email.");
  return {
    email: normalizeEmail(payload.email),
    name: cleanString(payload.name, 120) || payload.email.split("@")[0],
    googleId: String(payload.sub || ""),
  };
}

export async function register(req, res) {
  try {
    const name = cleanString(req.body?.name);
    const email = normalizeEmail(req.body?.email);
    const password = typeof req.body?.password === "string" ? req.body.password : "";
    const confirmPassword = typeof req.body?.confirmPassword === "string" ? req.body.confirmPassword : "";

    const errors = registrationErrors({ name, email, password, confirmPassword });
    if (Object.keys(errors).length > 0) {
      return res.status(422).json({ message: "Please correct the highlighted fields.", errors });
    }
    if (!(await emailDomainExists(email))) {
      return res.status(422).json({ message: "Please use a real email address.", errors: { email: "This email domain does not appear to exist." } });
    }

    const existing = await User.findByEmail(email);
    if (existing) {
      return res.status(409).json({
        message: "An account with this email already exists.",
        errors: { email: "This email is already registered." },
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, passwordHash, authProvider: "local" });
    setSessionCookie(res, user.id);
    return res.status(201).json({ message: "Your account has been created.", user: publicUser(user) });
  } catch (error) {
    if (error?.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "An account with this email already exists.", errors: { email: "This email is already registered." } });
    }
    console.error("Registration failed:", error);
    return res.status(500).json({ message: "We could not create your account. Please try again." });
  }
}

export async function login(req, res) {
  try {
    const email = normalizeEmail(req.body?.email);
    const password = typeof req.body?.password === "string" ? req.body.password : "";

    const errors = {};
    const emailError = validateEmail(email);
    if (emailError) errors.email = emailError;
    if (!password) errors.password = "Please enter your password.";
    if (Object.keys(errors).length > 0) {
      return res.status(422).json({ message: "Please enter your email and password.", errors });
    }

    const user = await User.findByEmail(email);
    const passwordMatches = user ? await bcrypt.compare(password, user.password) : false;
    if (!user || !passwordMatches) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    setSessionCookie(res, user.id);
    return res.json({ message: "You are now logged in.", user: publicUser(user) });
  } catch (error) {
    console.error("Login failed:", error);
    return res.status(500).json({ message: "We could not sign you in. Please try again." });
  }
}

export async function googleAuth(req, res) {
  try {
    const credential = typeof req.body?.credential === "string" ? req.body.credential : "";
    if (!credential) return res.status(400).json({ message: "Missing Google credential." });
    if (!process.env.GOOGLE_CLIENT_ID) {
      return res.status(503).json({ message: "Google sign-in is not configured on the server yet." });
    }

    const profile = await verifyGoogleCredential(credential);
    let user = await User.findByEmail(profile.email);

    if (!user) {
      const randomPassword = crypto.randomBytes(24).toString("hex");
      const passwordHash = await bcrypt.hash(randomPassword, 12);
      user = await User.create({
        name: profile.name,
        email: profile.email,
        passwordHash,
        authProvider: "google",
        googleId: profile.googleId,
      });
    } else if (!user.google_id) {
      await User.setGoogleId(user.id, profile.googleId);
      user = await User.findById(user.id);
    }

    setSessionCookie(res, user.id);
    return res.json({ message: "Signed in with Google.", user: publicUser(user) });
  } catch (error) {
    console.error("Google auth failed:", error);
    return res.status(401).json({ message: "Google sign-in failed. Please try again." });
  }
}

export async function forgotPassword(req, res) {
  try {
    const email = normalizeEmail(req.body?.email);
    const emailError = validateEmail(email);
    if (emailError) return res.status(422).json({ message: "Please enter a valid email.", errors: { email: emailError } });

    const user = await User.findByEmail(email);
    if (user) {
      const reset = await PasswordReset.create(user.id);
      const appUrl = (process.env.APP_URL || "http://localhost:5173").replace(/\/$/, "");
      const resetLink = `${appUrl}/?reset=${reset.token}`;
      // Email delivery is not configured in this project; log link for local/dev use.
      console.log(`[password-reset] ${email}: ${resetLink}`);
      return res.json({ message: "If that email exists, a reset link was generated.", resetLink: process.env.NODE_ENV === "production" ? undefined : resetLink });
    }

    return res.json({ message: "If that email exists, a reset link was generated." });
  } catch (error) {
    console.error("Forgot password failed:", error);
    return res.status(500).json({ message: "Could not process password reset request." });
  }
}

export async function resetPassword(req, res) {
  try {
    const token = cleanString(req.body?.token, 500);
    const password = typeof req.body?.password === "string" ? req.body.password : "";
    const confirmPassword = typeof req.body?.confirmPassword === "string" ? req.body.confirmPassword : "";

    const errors = {};
    if (!token) errors.token = "Reset token is required.";
    const passwordError = validatePassword(password);
    if (passwordError) errors.password = passwordError;
    if (password !== confirmPassword) errors.confirmPassword = "Passwords do not match.";
    if (Object.keys(errors).length > 0) return res.status(422).json({ message: "Please correct the highlighted fields.", errors });

    const reset = await PasswordReset.findValid(token);
    if (!reset) return res.status(400).json({ message: "This reset link is invalid or expired." });

    const passwordHash = await bcrypt.hash(password, 12);
    await User.updatePassword(reset.user_id, passwordHash);
    await PasswordReset.markUsed(reset.id);
    return res.json({ message: "Password updated. You can now log in." });
  } catch (error) {
    console.error("Reset password failed:", error);
    return res.status(500).json({ message: "Could not reset password." });
  }
}

export async function getMe(req, res) {
  return res.json({ user: publicUser(req.user) });
}

export async function updateProfile(req, res) {
  try {
    const name = cleanString(req.body?.name);
    const nameError = validateName(name);
    if (nameError) {
      return res.status(422).json({ message: "Please correct the highlighted field.", errors: { name: nameError } });
    }
    const user = await User.updateName(req.user.id, name);
    return res.json({ message: "Your profile has been updated.", user: publicUser(user) });
  } catch (error) {
    console.error("Profile update failed:", error);
    return res.status(500).json({ message: "We could not update your profile. Please try again." });
  }
}

export function logout(req, res) {
  clearSessionCookie(res);
  return res.json({ message: "You have been logged out." });
}
