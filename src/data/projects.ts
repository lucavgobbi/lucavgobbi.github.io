export interface Project {
  name: string;
  description: string;
  url: string;
  repo?: string;
  tags?: string[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    name: "RetirePlan",
    description: "Retirement planning simulator",
    url: "/retire-plan/",
    repo: "https://github.com/lucavgobbi/retire-plan",
    featured: true,
  },
];
