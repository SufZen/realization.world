/**
 * Homepage story: one problem, three engines, and the ventures (Asaf, 11.12.2026).
 * Source of truth: realization-studio brand/brand-architecture.md §1–§4.
 * Organized by who comes in and where they go next, not by what we offer (Asaf, 11.12: the copy
 * has to move the visitor forward). Facts: Arena from src/content/work.ts and the real-estate page.
 * [Asaf to approve: all text in this file before deploy]
 */
export type Engine = {
  engine: string;
  reader: string;
  text: string;
  image: { src: string; alt: string };
  cta: { label: string; href: string; external?: boolean };
};
export type Venture = {
  name: string;
  logo?: { src: string; width: number; height: number };
  /** Show the name beside the logo (when the logo is only a mark). */
  showName?: boolean;
  text: string;
  link?: { label: string; href: string; external?: boolean };
};

export const engines = {
  eyebrow: "WHERE DO YOU COME IN?",
  title: "Property that should move | and doesn't.",
  intro: "That is the one problem we work on. | Three ways in. Pick yours.",
  items: [
    {
      engine: "Deals and projects",
      reader: "You have capital, | or a project in Portugal.",
      text: "We run our own developments as managing partner. Arena in Barreiro comes first: eleven homes, construction planned for Q1 2027. Investors join as partners. Developers get an operating partner on site.",
      image: { src: "/work/arena-barreiro/facade.webp", alt: "Design render of the Arena building facade in Barreiro" },
      cta: { label: "How we work with capital", href: "/services/real-estate" },
    },
    {
      engine: "Ventures",
      reader: "Your family home | is stuck.",
      text: "An inheritance, a licence or the registry. The problem kept coming back, so it got its own company in Portugal: Fluii.",
      image: { src: "/media/venture-portugal.webp", alt: "Architectural plans, a house model and a key inside a Portuguese property" },
      cta: { label: "Go to fluii.pt", href: "https://fluii.pt", external: true },
    },
    {
      engine: "Knowledge, systems and AI",
      reader: "Your firm wants AI | people actually use.",
      text: "We built it for our own projects first. Firms in real estate and construction start with one process, and measure it before anything else.",
      image: { src: "/media/venture-realizeos.webp", alt: "RealizeOS, the AI system Realization runs its own operations on" },
      cta: { label: "AI and operations systems", href: "/services/ai-systems" },
    },
  ] satisfies Engine[],
};

export const ventures = {
  eyebrow: "VENTURES",
  title: "When a problem keeps coming back, | it gets its own company.",
  tag: "A Realization venture",
  items: [
    {
      name: "Fluii",
      logo: { src: "/brand/ventures/fluii-wordmark.svg", width: 1873, height: 767 },
      text: "Family homes in Portugal stuck in an inheritance, a licence or the registry, and the way out.",
      link: { label: "fluii.pt", href: "https://fluii.pt", external: true },
    },
    {
      name: "RealizeOS",
      logo: { src: "/brand/ventures/realizeos-logo-mark.svg", width: 120, height: 120 },
      showName: true,
      text: "The AI system we run our own operations on.",
      link: { label: "Read the case", href: "/work/realizeos" },
    },
    {
      name: "Worthii",
      text: "Untapped potential, this time in people.",
    },
  ] satisfies Venture[],
};
