import bcrypt from "bcryptjs";
import User from "../models/User.js";
import SiteContent from "../models/SiteContent.js";
import Photo from "../models/Photo.js";
import Message from "../models/Message.js";
import Donation from "../models/Donation.js";
import { cleanString, normalizeEmail, validateEmail, validateName, validatePassword } from "../utils/validation.js";

const contentFields = {
  home: ["eyebrow", "title", "subtitle", "description"],
  about: ["eyebrow", "title", "description", "intro"],
  organization: ["mission", "vision", "intro", "objective"],
  gallery: ["eyebrow", "title", "description"],
};

function textErrors(value, field, errors, max = 2000, required = false) {
  if (value === undefined) return "";
  if (typeof value !== "string") {
    errors[field] = "This must be text.";
    return "";
  }
  const clean = cleanString(value, max);
  if (required && !clean) errors[field] = "This field is required.";
  else if (value.length > max) errors[field] = `Use ${max} characters or fewer.`;
  return clean;
}

function isValidUrl(value) {
  if (typeof value !== "string" || !value) return false;
  if (value.startsWith("/") && !value.startsWith("//")) return true;
  if (value.startsWith("data:image/")) return true;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export async function listUsers(req, res) {
  try {
    const users = await User.listAll();
    return res.json({ users });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "We could not load users." });
  }
}

export async function updateUser(req, res) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid user id." });
    }

    const name = cleanString(req.body?.name, 120);
    const email = normalizeEmail(req.body?.email);
    const role = cleanString(req.body?.role, 20) || "user";
    const password = typeof req.body?.password === "string" ? req.body.password : "";

    const errors = {};
    const nameError = validateName(name);
    const emailError = validateEmail(email);
    if (nameError) errors.name = nameError;
    if (emailError) errors.email = emailError;
    if (!["user", "admin"].includes(role)) errors.role = "Invalid role.";
    if (password) {
      const passwordError = validatePassword(password);
      if (passwordError) errors.password = passwordError;
    }

    if (Object.keys(errors).length > 0) {
      return res.status(422).json({ message: "Please correct the highlighted fields.", errors });
    }

    const existing = await User.findByEmail(email);
    if (existing && existing.id !== id) {
      return res.status(409).json({ message: "Another account already uses this email.", errors: { email: "This email is already in use." } });
    }

    const passwordHash = password ? await bcrypt.hash(password, 12) : null;
    const updated = await User.updateByAdmin(id, { name, email, role, passwordHash });
    if (!updated) return res.status(404).json({ message: "User not found." });

    return res.json({ message: "User updated.", user: updated });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "We could not update this user." });
  }
}

export async function getContent(req, res) {
  try {
    const content = await SiteContent.all();
    return res.json({ content });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "We could not load site content." });
  }
}

export async function updateContent(req, res) {
  try {
    const submitted = req.body?.content;
    if (!submitted || typeof submitted !== "object" || Array.isArray(submitted)) {
      return res.status(422).json({ message: "Invalid content." });
    }

    const errors = {};
    const current = await SiteContent.all();
    const next = {};

    for (const [section, fields] of Object.entries(contentFields)) {
      const submittedSection = submitted[section];
      if (submittedSection === undefined) {
        next[section] = current[section] || {};
        continue;
      }
      if (typeof submittedSection !== "object" || Array.isArray(submittedSection)) {
        errors[section] = "This section must be an object.";
        next[section] = current[section] || {};
        continue;
      }

      next[section] = { ...(current[section] || {}) };
      for (const field of fields) {
        if (submittedSection[field] === undefined) continue;
        const clean = textErrors(submittedSection[field], `${section}.${field}`, errors);
        if (clean !== "") next[section][field] = clean;
      }
    }

    if (Object.keys(errors).length > 0) {
      return res.status(422).json({ message: "Please correct the highlighted fields.", errors });
    }

    const content = await SiteContent.update(next, req.user.id);
    return res.json({ message: "Site content updated.", content });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "We could not update site content." });
  }
}

export async function getPhotos(req, res) {
  try {
    const photos = await Photo.list();
    return res.json({ photos });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "We could not load photos." });
  }
}

export async function updatePhotos(req, res) {
  try {
    const submitted = req.body?.photos;
    if (!Array.isArray(submitted) || submitted.length > 20) {
      return res.status(422).json({ message: "Invalid photo list." });
    }

    const errors = {};
    const photos = submitted.map((photo, index) => {
      const rawUrl = typeof photo?.url === "string" ? photo.url.trim() : "";
      const clean = {
        id: Number.isInteger(photo?.id) && photo.id > 0 ? photo.id : null,
        label: cleanString(photo?.label, 180),
        caption: cleanString(photo?.caption, 500),
        url: rawUrl.startsWith("data:image/") ? rawUrl : cleanString(rawUrl, 5000),
        position: Number.isInteger(photo?.position) && photo.position >= 0 ? photo.position : index,
      };
      if (!clean.label) errors[`photos.${index}.label`] = "A label is required.";
      if (!clean.caption) errors[`photos.${index}.caption`] = "A caption is required.";
      if (!isValidUrl(clean.url)) {
        errors[`photos.${index}.url`] = "Use a valid image URL or path.";
      }
      return clean;
    });

    if (Object.keys(errors).length > 0) {
      return res.status(422).json({ message: "Please correct the highlighted fields.", errors });
    }

    const updated = await Photo.replace(photos);
    return res.json({ message: "Gallery photos updated.", photos: updated });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "We could not update gallery photos." });
  }
}

export async function getMessages(req, res) {
  try {
    const messages = await Message.listAll();
    return res.json({ messages });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "We could not load messages." });
  }
}

export async function updateMessageStatus(req, res) {
  try {
    const id = Number(req.params.id);
    const status = req.body?.status;
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid message id." });
    }
    if (!["new", "read"].includes(status)) {
      return res.status(422).json({ message: "Invalid status." });
    }
    const updated = await Message.updateStatus(id, status);
    if (!updated) return res.status(404).json({ message: "Message not found." });
    return res.json({ message: "Message status updated.", data: updated });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "We could not update message status." });
  }
}

export async function getDonations(req, res) {
  try {
    const donations = await Donation.listAll();
    return res.json({ donations });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "We could not load donations." });
  }
}

export async function updateDonationStatus(req, res) {
  try {
    const id = Number(req.params.id);
    const status = req.body?.status;
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid donation id." });
    }
    if (!["pending", "confirmed"].includes(status)) {
      return res.status(422).json({ message: "Invalid status." });
    }
    const updated = await Donation.updateStatus(id, status);
    if (!updated) return res.status(404).json({ message: "Donation not found." });
    return res.json({ message: "Donation status updated.", data: updated });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "We could not update donation status." });
  }
}

export async function getPublicContent(req, res) {
  try {
    const [content, photos] = await Promise.all([SiteContent.all(), Photo.list()]);
    return res.json({ content, photos });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "We could not load site content." });
  }
}
