export type ExternalLink = {
  label: string;
  href: string;
};

export type Profile = {
  name: string;
  tagline: string;
  bio: string;
  availability?: string;
  location?: string;
  email?: string;
  whatsapp?: string;
  contact?: {
    linkedin: string;
    instagram: string;
    github: string;
    portfolio: string;
  };
  socialLinks: ExternalLink[];
};

export type Skill = {
  name: string;
  category: string;
  mark: string;
  description: string;
  usageContext: string;
  relatedWork: string;
};

export type ProjectStatus = "context-only" | "pending-content" | "published";
export type ProjectSlug = "rw-kita" | "stagepass";

export type ProjectGalleryFrame = {
  label: string;
  note: string;
  src?: string;
  alt?: string;
};

export type ProjectFeatureGroup = {
  status: "implemented" | "in-progress" | "planned";
  items: readonly string[];
  note?: string;
};

export type ProjectCaseStudy = {
  overview: string;
  need: string;
  approach: string;
  contribution: string;
  knownContext: readonly string[];
  featureGroups: readonly ProjectFeatureGroup[];
  stack: readonly string[];
  developmentProcess: readonly string[];
  gallery: readonly ProjectGalleryFrame[];
  links: readonly ExternalLink[];
};

export type Project = {
  slug: ProjectSlug;
  name: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  caseStudy: ProjectCaseStudy;
};

export type ExperienceCategory = "education" | "internship" | "development";
export type ExperienceVisualReference =
  | "education"
  | "internship"
  | ProjectSlug
  | "qa-testing"
  | "my-portfolio";

export type Experience = {
  id: string;
  category: ExperienceCategory;
  title: string;
  organization: string;
  description: string;
  period: string | null;
  status?: string;
  details: readonly string[];
  relatedProjects: readonly ProjectSlug[];
  visualReference: ExperienceVisualReference;
};
