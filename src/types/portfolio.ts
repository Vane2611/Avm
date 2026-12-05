export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle?: string;
}

export interface Profile {
  name: string;
  role: string;
  headline: string;
  summary: string;
  githubUrl: string;
  email?: string;
  location?: string;
  socialLinks: SocialLink[];
}

export interface AboutPillar {
  index: string;
  title: string;
  description: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: 'github' | 'live' | 'case-study';
}

export type ProjectMotif = 'agrinuru' | 'solarflow' | 'grocerio';

export interface Project {
  id: string;
  index: string;
  name: string;
  title: string;
  domain: string;
  description: string;
  purpose: string;
  focus: string;
  technologies: string[];
  links: ProjectLink[];
  motif: ProjectMotif;
  linkStatusNote?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  credential: string;
  institution: string;
  period: string;
  focus?: string;
  details?: string[];
}

export interface ContactInfo {
  heading: string;
  prompt: string;
  email?: string;
  githubUrl: string;
  linkedinUrl?: string;
}
