import "dotenv/config";
import bcrypt from "bcryptjs";
import pool from "../config/database.js";

const admin = {
  name: "HWR-RW System Administrator",
  email: "admin@herowomenrising.org",
  password: "HWR.Admin!2026",
};

const content = {
  home: {
    eyebrow: "HWR-RW · Kigali, Rwanda",
    title: "Rise with her.",
    subtitle: "Change everything.",
    description:
      "A women-led, women-focused organization advancing education, vocational training, mentoring and mobility support — so every woman and child can contribute to society according to their own inspiration.",
  },
  about: {
    eyebrow: "Who we are",
    title: "Women-led. Women-focused. Community-rooted.",
    description:
      "A non-profit, women-led and women-focused organization established in Kigali, Rwanda on 12th March 2025.",
    intro:
      "HERO WOMEN RISING RWANDA (HWR-RW) is a women-led, women-focused non-profit organization established on 12th March 2025 in Kigali, Rwanda.",
  },
  organization: {
    mission:
      "To enable and empower our beneficiaries through education, vocational training, mentoring, and various forms of support, such as mobility and accessibility devices for women with disabilities (WWDs).",
    vision:
      "Our vision is that women are empowered with the insight and capacity to contribute to society according to their own inspiration.",
    intro:
      "We work to improve the conditions in which women, adolescent girls and women with disabilities live through education, vocational training, mentoring and support that includes mobility and accessibility devices.",
    objective:
      "Hero Women Rising Rwanda aims to improve the conditions in which women, adolescent girls and women with disabilities in our society live.",
  },
  gallery: {
    eyebrow: "Launch gallery",
    title: "Five moments from the opening.",
    description:
      "Photographs supplied by HERO WOMEN RISING RWANDA from the Kigali launch and community activities.",
  },
};

const photos = [
  {
    label: "HWR-RW launch photograph 1",
    caption: "An approved photograph from the official launch in Kigali.",
    url: "/images/launch/01.jpg",
    position: 0,
  },
  {
    label: "HWR-RW launch photograph 2",
    caption: "An approved launch photograph from the HWR-RW community gathering.",
    url: "/images/launch/02.jpg",
    position: 1,
  },
  {
    label: "HWR-RW launch photograph 3",
    caption: "An approved photograph from the HWR-RW activity launch.",
    url: "/images/launch/03.jpg",
    position: 2,
  },
  {
    label: "HWR-RW launch photograph 4",
    caption: "An approved photograph showing the community spirit of HWR-RW.",
    url: "/images/launch/04.jpg",
    position: 3,
  },
  {
    label: "HWR-RW launch photograph 5",
    caption: "An approved photograph from the launch and beneficiary support activities.",
    url: "/images/launch/05.jpg",
    position: 4,
  },
];

async function seed() {
  const passwordHash = await bcrypt.hash(admin.password, 12);

  await pool.execute(
    `INSERT INTO users (name, email, password, role)
     VALUES (?, ?, ?, 'admin')
     ON DUPLICATE KEY UPDATE
       name = VALUES(name),
       password = VALUES(password),
       role = 'admin'`,
    [admin.name, admin.email, passwordHash],
  );

  const [rows] = await pool.execute(
    "SELECT id FROM users WHERE email = ? LIMIT 1",
    [admin.email],
  );
  const adminId = rows[0]?.id;

  for (const [section, payload] of Object.entries(content)) {
    await pool.execute(
      `INSERT INTO site_content (section, payload, updated_at, updated_by)
       VALUES (?, ?, CURRENT_TIMESTAMP, ?)
       ON DUPLICATE KEY UPDATE
         payload = VALUES(payload),
         updated_at = CURRENT_TIMESTAMP,
         updated_by = VALUES(updated_by)`,
      [section, JSON.stringify(payload), adminId || null],
    );
  }

  const [existing] = await pool.execute("SELECT COUNT(*) AS count FROM photos");
  if (existing[0].count === 0) {
    for (const photo of photos) {
      await pool.execute(
        `INSERT INTO photos (label, caption, url, position)
         VALUES (?, ?, ?, ?)`,
        [photo.label, photo.caption, photo.url, photo.position],
      );
    }
  }

  console.log("Admin seeded:", admin.email, "/", admin.password);
  await pool.end();
}

seed().catch(async (error) => {
  console.error(error);
  await pool.end();
  process.exit(1);
});
