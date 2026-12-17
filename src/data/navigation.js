import { programs } from "./programs";

export const mainNavigation = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Our Founder", to: "/founder" },
  { label: "Programs", to: "/programs" },
  { label: "Impact", to: "/impact" },
  { label: "News & Gallery", to: "/news" },
  { label: "Get Involved", to: "/get-involved" },
  { label: "Contact", to: "/contact" },
];

export const footerNavigation = {
  explore: [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Our Founder", to: "/founder" },
    { label: "Impact", to: "/impact" },
    { label: "News & Gallery", to: "/news" },
  ],
  programs: programs.map((program) => ({
    label: program.shortTitle,
    to: `/programs/${program.slug}`,
  })),
  connect: [
    { label: "Get Involved", to: "/get-involved" },
    { label: "Donate", to: "/donate" },
    { label: "Contact", to: "/contact" },
    { label: "Flagship Project", to: "/programs/education-of-orphans-and-children-with-disabilities" },
  ],
};
