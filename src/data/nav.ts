import type { NavLink } from "@/lib/types";

export const headerNav: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Resume", href: "#experience" },
  { label: "Project", href: "#case-studies", external: false },
];

export const headerChips = ["UI/UX", "3D Design", "Graphic"] as const;

export const footerNav: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#why-hire-me" },
  { label: "Service", href: "#services" },
  { label: "Resume", href: "#experience" },
  { label: "Project", href: "#case-studies" },
];
