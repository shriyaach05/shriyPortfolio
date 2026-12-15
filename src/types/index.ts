import type { ReactNode } from "react";

export interface HeroProps {
  name: string;
  role: string;
  tagline: string;
}

export interface AboutData {
  heading: string;
  paragraphs: string[];
  highlights: { label: string; value: string }[];
}

export interface SkillCategoryData {
  category: string;
  skills: string[];
}

export interface SkillCategoryProps {
  category: string;
  skills: string[];
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface RevealProps {
  children: ReactNode;
  delay?: number;
}

export type Theme = "dark" | "light";

export interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}