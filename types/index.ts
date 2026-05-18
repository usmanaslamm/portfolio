export interface Profile {
  name: string;
  title: string;
  tagline: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  googleBadge: string;
  cv: string;
  openToWork: boolean;
}

export interface SkillCategory {
  category: string;
  icon: string;
  skills: string[];
}

export interface Experience {
  title: string;
  subtitle?: string;
  company: string;
  period: string;
  type: string;
  tag: string;
  tagColor: "green" | "blue";
  summary: string;
  bullets: string[];
  techStack: string[];
}

export interface Project {
  title: string;
  domain: string;
  domainColor: "teal" | "navy" | "accent" | "purple" | "slate";
  description: string;
  techStack: string[];
  status: string;
}

export interface GoogleBadge {
  title: string;
  date: string;
  highlight: boolean;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
}

export interface ContactLink {
  label: string;
  value: string;
  href: string;
  icon: "Mail" | "Linkedin" | "Award" | "FileDown";
}

export interface Stat {
  value: string;
  label: string;
}
