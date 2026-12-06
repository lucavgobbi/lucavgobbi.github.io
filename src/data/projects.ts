import type { ImageMetadata } from "astro";
import retirePlanPreview from "../assets/projects/retire-plan.webp";
import vibePokerPreview from "../assets/projects/vibe-poker-planning.webp";

export interface Project {
  name: string;
  description: string;
  summary?: string;
  highlights?: string[];
  stack?: string[];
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
    description: "A retirement planning simulator for Ontario residents.",
    summary: "Enter your accounts, income, expenses, savings and mortgage, then see how your finances could change year by year. Charts and tables show net worth, income, taxes and cash flow over time. The simulation runs in your browser and saves your plan on that device without an account.",
    highlights: [
      "Compare retirement ages and account withdrawal strategies",
      "Estimate CPP and OAS benefits and model federal and Ontario taxes",
      "Test fixed returns, Monte Carlo runs or historical returns",
      "Trace income and spending through a cash-flow diagram",
      "Export and import your plan as JSON",
    ],
    stack: ["React", "TypeScript", "Web Workers", "IndexedDB"],
    url: "/retire-plan/",
    repo: "https://github.com/lucavgobbi/retire-plan",
    featured: true,
    image: retirePlanPreview,
    imageAlt: "RetirePlan’s Projection dashboard showing a sample retirement plan.",
  },
  {
    name: "Vibe Poker Planning",
    description: "Real-time planning poker for software teams.",
    summary: "Share a room link with your team and join with just a name. Voters pick a card in private, then the team reveals the estimates together and discusses where they differ.",
    highlights: [
      "Fibonacci, Base 2 and 1–12 decks",
      "Automatic average and confetti for unanimous estimates",
      "Spectator mode for teammates who want to watch",
      "Emoji reactions you can throw at teammates",
    ],
    stack: ["React", "TypeScript", "Vite", "Cloudflare Durable Objects"],
    url: "https://pokerplanning.gobbi.fyi/",
    repo: "https://github.com/lucavgobbi/vibe-poker-planning",
    featured: true,
    image: vibePokerPreview,
    imageAlt: "Vibe Poker Planning landing page with three deck choices and a room-link form.",
  },
];
