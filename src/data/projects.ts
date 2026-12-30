import type { ImageMetadata } from "astro";
import retirePlanPreview from "../assets/projects/retire-plan.webp";
import bikeTrainerPreview from "../assets/projects/bike-trainer.webp";
import virtualConciergePreview from "../assets/projects/virtual-concierge.webp";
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
  {
    name: "Bike Trainer",
    description: "A browser-based indoor cycling app for smart trainers.",
    summary: "Pair a smart trainer, a power meter and a heart-rate strap over Web Bluetooth, then ride GPX routes in a 3D world or follow structured workouts. Everything stays in your browser, and simulated devices let you try it without hardware.",
    highlights: [
      "Ride GPX routes with the grade sent to your trainer",
      "Follow structured workouts in ERG mode",
      "Record rides and export them as FIT files",
      "Low-poly 3D world generated from your route",
    ],
    stack: ["React", "TypeScript", "Three.js", "Web Bluetooth"],
    url: "/bike-trainer/",
    repo: "https://github.com/lucavgobbi/bike-trainer",
    featured: true,
    image: bikeTrainerPreview,
    imageAlt: "Bike Trainer’s ride screen with simulated sensors, showing a low-poly 3D road, a route elevation profile and power, cadence, speed and heart-rate readouts.",
  },
  {
    name: "Virtual Concierge",
    description: "A cloud-based virtual concierge that replaces intercom keypads.",
    summary: "Tenants call a phone number and enter a 5-digit code, and the system sends a DTMF tone to open the door. An admin dashboard manages intercoms, access codes, schedules and access logs.",
    highlights: [
      "Voice IVR flow built on Twilio",
      "Access codes checked against per-code schedules",
      "Database-backed rate limiting on attempts",
      "Row-level security so users only see their own intercoms",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Twilio"],
    url: "https://concierge.gobbi.fyi/",
    repo: "https://github.com/lucavgobbi/virtual-concierge",
    featured: true,
    image: virtualConciergePreview,
    imageAlt: "Virtual Concierge sign-in page asking for an email and password.",
  },
  {
    name: "Oh My Captain",
    description: "A Claude Code plugin that coordinates a fleet of agents to execute a plan.",
    summary: "The captain doesn't write or review code itself. It hands the work to sub-agents or to harnesses it starts in herdr (Claude, Codex, opencode), has the results reviewed and validated by different models, and keeps a record of everything in the repo.",
    highlights: [
      "Runs a plan through coding, review and validation",
      "Reviews and validates work with different models",
      "Consolidates lessons from every repo into one central memory",
      "Optional terminal app for browsing lessons, memories and plans",
    ],
    stack: ["Python", "Claude Code", "Codex", "Textual"],
    url: "https://github.com/lucavgobbi/oh-my-captain",
    repo: "https://github.com/lucavgobbi/oh-my-captain",
    featured: true,
  },
];
