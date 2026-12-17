import Message from "../models/Message.js";
import Donation from "../models/Donation.js";
import { cleanString } from "../utils/validation.js";

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function createMessage(req, res) {
  try {
    const name = cleanString(req.body?.name, 120);
    const email = cleanString(req.body?.email, 255).toLowerCase();
    const subject = cleanString(req.body?.subject, 180);
    const message = cleanString(req.body?.message, 5000);

    const errors = {};
    if (!name) errors.name = "Name is required.";
    if (!email) errors.email = "Email is required.";
    else if (!isEmail(email)) errors.email = "Enter a valid email address.";
    if (!subject) errors.subject = "Subject is required.";
    if (!message) errors.message = "Message is required.";

    if (Object.keys(errors).length > 0) {
      return res.status(422).json({ message: "Please correct the highlighted fields.", errors });
    }

    const created = await Message.create({ name, email, subject, message });
    return res.status(201).json({ message: "Message sent successfully.", data: created });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "We could not send your message." });
  }
}

export async function createDonation(req, res) {
  try {
    const donorName = cleanString(req.body?.donorName, 120);
    const donorEmail = cleanString(req.body?.donorEmail, 255).toLowerCase();
    const method = cleanString(req.body?.method, 60);
    const reference = cleanString(req.body?.reference, 120);
    const note = cleanString(req.body?.message, 2000);
    const currency = cleanString(req.body?.currency || "USD", 10).toUpperCase();
    const amountRaw = req.body?.amount;
    const amount = amountRaw === "" || amountRaw === null || amountRaw === undefined
      ? null
      : Number(amountRaw);

    const errors = {};
    if (!donorName) errors.donorName = "Name is required.";
    if (!donorEmail) errors.donorEmail = "Email is required.";
    else if (!isEmail(donorEmail)) errors.donorEmail = "Enter a valid email address.";
    if (!method) errors.method = "Payment method is required.";
    if (amount !== null && (!Number.isFinite(amount) || amount < 0)) {
      errors.amount = "Enter a valid amount.";
    }

    if (Object.keys(errors).length > 0) {
      return res.status(422).json({ message: "Please correct the highlighted fields.", errors });
    }

    const created = await Donation.create({
      donorName,
      donorEmail,
      amount,
      currency: currency || "USD",
      method,
      reference: reference || null,
      message: note || null,
    });

    return res.status(201).json({ message: "Donation record submitted. Thank you.", data: created });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "We could not submit your donation record." });
  }
}
