export type ProjectCategory =
  | "All"
  | "AI / ML"
  | "Cloud & RL"
  | "Cybersecurity"
  | "Robotics & Embedded"
  | "Web & Full-Stack";

export type ProjectVisualKey =
  | "drl-cloud"
  | "cyber-sentinel"
  | "prove-once"
  | "doc-verify"
  | "documentor"
  | "robotics"
  | "growth-engine"
  | "consensus"
  | "smart-car";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  categories: Exclude<ProjectCategory, "All">[];
  featured: boolean;
  visual: ProjectVisualKey;
  repoUrl: string;
  liveUrl?: string;
  demoLabel?: string;
  role?: string;
  context?: string;
  status: string;
  summary: string;
  problem: string;
  solution: string;
  technologies: string[];
  features: string[];
  metrics?: ProjectMetric[];
  architectureNote?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon:
    | "code"
    | "layout"
    | "server"
    | "database"
    | "brain"
    | "cloud"
    | "shield"
    | "wrench";
  skills: {
    name: string;
    note?: string;
  }[];
}

export interface ResearchItem {
  id: string;
  title: string;
  status: "Accepted" | "Ongoing" | "Published" | "Submitted";
  venue: string;
  year: string;
  context: string;
  summary: string;
  methodologies: string[];
  highlights: string[];
  repoUrl?: string;
  paperUrl?: string;
  paperPlaceholder?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  duration: string;
  scoreLabel: string;
  scoreValue: string;
  coursework?: string[];
  current?: boolean;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  kind: "Certification" | "Leadership" | "Honor";
  period?: string;
  description: string;
  url?: string;
  badgeText?: string;
}

export interface GitHubFallbackRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  homepage: string | null;
  pushed_at: string;
  fork: boolean;
}
