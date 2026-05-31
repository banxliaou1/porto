import type { Project } from "@/lib/types";

export const caseStudiesIntro = {
  heading: "Dive into my design case studies",
  excellenceTitle: "Design Excellence",
  excellenceCopy:
    "A detailed exploration of how strategic design enhances user experience and effectively achieves business goals.",
};

export const projects: Project[] = [
  {
    slug: "volta",
    title: "Volta",
    category: "UI/UX",
    cover: "/images/project-volta.svg",
    summary:
      "End-to-end product design for an electric mobility app — onboarding, charging, and trip history flows.",
    featured: true,
  },
  {
    slug: "kloola",
    title: "Kloola",
    category: "UI/UX",
    cover: "/images/project-kloola.svg",
    summary:
      "Marketplace experience reimagined around discovery, with a refined catalog grid and lightweight checkout.",
    featured: true,
  },
];
