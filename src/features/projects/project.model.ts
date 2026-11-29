export interface Project {
  slug: string;
  title: string;
  description: string;
  solution: string;
  technologies: string[];
  features: string[];
  architecture: string;
  image?: string;
  imageAlt?: string;
  repositoryUrl?: string;
  demoUrl?: string;
}
