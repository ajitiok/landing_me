export type NavItem = {
  label: string;
  href: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  technologies: string[];
};

export type Project = {
  slug: string;
  name: string;
  description: string;
  role: string;
  technologies: string[];
  outcomes: string[];
};

export type SkillGroup = {
  category: string;
  skills: string[];
};

export type SocialLink = {
  label: string;
  href: string;
  external?: boolean;
};
