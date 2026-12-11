/**
 * Homepage story: one problem, three engines, and the ventures (Asaf, 11.12.2026).
 * Source of truth: realization-studio brand/brand-architecture.md §1–§4.
 * [Asaf to approve: all text in this file before deploy]
 */
export type Engine = { name: string; title: string; text: string; link: { label: string; href: string } };
export type Venture = { name: string; text: string; link?: { label: string; href: string; external?: boolean } };

export const engines = {
  eyebrow: "ONE PROBLEM, THREE ENGINES",
  title: "Stuck on paper, | between people, | or halfway built.",
  intro: "We realize unrealized real estate.",
  items: [
    {
      name: "Deals and projects",
      title: "Our own projects, | run as managing partner.",
      text: "Arena in Barreiro first: eleven homes, construction planned for Q1 2027. Capital joins as partners; developers get an operating partner.",
      link: { label: "Real estate development", href: "/services/real-estate" },
    },
    {
      name: "Ventures",
      title: "Companies that each fix | one kind of stuck.",
      text: "When the same problem keeps coming back, it gets its own company.",
      link: { label: "Meet the ventures", href: "#ventures" },
    },
    {
      name: "Knowledge, systems and AI",
      title: "The method that runs | inside the other two.",
      text: "We use it on our own projects first. Firms in real estate and construction can use it too.",
      link: { label: "AI and operations systems", href: "/services/ai-systems" },
    },
  ] satisfies Engine[],
};

export const ventures = {
  eyebrow: "VENTURES",
  title: "Started inside | Realization.",
  tag: "A Realization venture",
  items: [
    {
      name: "Fluii",
      text: "Fluii helps families in Portugal untangle homes stuck in an inheritance, a licence or the registry.",
      link: { label: "fluii.pt", href: "https://fluii.pt", external: true },
    },
    {
      name: "Worthii",
      text: "Untapped potential, this time in people. Worthii helps people realize their own.",
    },
    {
      name: "RealizeOS",
      text: "The AI system we use in our own operations.",
      link: { label: "See the case study", href: "/work/realizeos" },
    },
  ] satisfies Venture[],
};
