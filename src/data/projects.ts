import type { ImageMetadata } from "astro";
import retirePlanPreview from "../assets/projects/retire-plan.webp";

export interface Project {
  name: string;
  description: string;
  url: string;
  repo?: string;
  tags?: string[];
  featured?: boolean;
  image?: ImageMetadata;
  imageAlt?: string;
}

export const projects: Project[] = [
  {
    name: "RetirePlan",
    description: "Retirement planning simulator",
    url: "/retire-plan/",
    repo: "https://github.com/lucavgobbi/retire-plan",
    featured: true,
    image: retirePlanPreview,
    imageAlt: "RetirePlan’s Projection dashboard showing a sample retirement plan.",
  },
];
