import raw from "./projects.json";

export type Project = {
  id: number;
  title: string;
  eyebrow: string;
  description: string;
  longDescription: string;
  role: string;
  stack: string[];
  features: string[];
  images: string[];
  github: string;
  demo: string;
  year: number;
};

export const projects = raw as Project[];
