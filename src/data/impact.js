import { flagship } from "./programs";

export const longTermGoals = [
  {
    title: "Inclusive Education Access",
    timeframe: "3–5 years",
    icon: "book",
    description:
      "Ensure children with disabilities and orphans enroll in, remain in, and complete quality mainstream or specialized education.",
  },
  {
    title: "Rehabilitation and Independence",
    timeframe: "3–5 years",
    icon: "health",
    description:
      "Improve the physical, cognitive and emotional well-being of people with disabilities through early intervention, therapy and assistive technology.",
  },
  {
    title: "Economic Empowerment and Livelihoods",
    timeframe: "3–5 years",
    icon: "store",
    description:
      "Equip youth with disabilities, orphans aging out of care and caregivers with vocational skills and income-generating opportunities.",
  },
  {
    title: "Stigma Reduction and Advocacy",
    timeframe: "3–5 years",
    icon: "megaphone",
    description:
      "Shift community attitudes and partner with local leaders to enforce disability rights and inclusive policies.",
  },
];

export const smartObjectives = flagship.objectives.map((objective, index) => ({
  ...objective,
  number: String(index + 1).padStart(2, "0"),
}));

export const measurementAreas = [
  "Enrollment, retention and completion of quality mainstream or specialized education.",
  "Inclusive teaching capacity in mainstream classrooms.",
  "Family-based care placements and quarterly case-management follow-ups.",
  "Reach of after-school tutoring and psychosocial mentorship.",
  "Access to physiotherapy, occupational therapy, rehabilitation and mobility aids.",
  "Caregiver support groups and small-business savings cooperatives.",
  "Community attitudes, awareness and school enrollment.",
];

export const impactNote =
  "The objectives shown here are project targets and organizational goals. They are not verified achievements. HWR-RW will publish verified results only when they have been measured and authorized for release.";
