export type Profile = {
  name: string;
  shortName: string;
  brand: string;
  title: string;
  greeting: string;
  bio: string;
  email: string;
  phone: string;
  yearsExperience: number;
  avatar: string;
  resumeUrl?: string;
};

export type ServiceSlug = "ui-ux" | "graphic" | "3d";

export type Service = {
  slug: ServiceSlug;
  title: string;
  description?: string;
};

export type Experience = {
  company: string;
  role: string;
  start: string;
  end: string;
  description: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  cover: string;
  summary: string;
  featured: boolean;
};

export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
};
