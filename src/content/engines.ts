/**
 * Homepage: one story, three engines, and the ventures (Asaf, 11.12.2026).
 * The three engine texts are Asaf's own words (11.12) and are the same on all four sites
 * (map: realization-studio strategy/brand-architecture/sites-engines-map.md, agreed with Codex).
 * [Asaf to approve: all text in this file before deploy]
 */
export type Engine = {
  name: string;
  text: string;
  image: { src: string; alt: string };
  links: { label: string; href: string; external?: boolean }[];
};
export type Venture = {
  name: string;
  logo?: { src: string; width: number; height: number };
  status?: string;
  text: string;
  link?: { label: string; href: string; external?: boolean };
};

export const engines = {
  eyebrow: "THREE ENGINES",
  title: "One story: | property that should move | and doesn't.",
  intro: "Three engines work on it, | and one door leads to all of them: | a 20-minute intro call.",
  items: [
    {
      name: "Deals and projects",
      text: "Our own projects, run as managing partner. Capital joins as partners; developers get an operating partner.",
      image: { src: "/work/arena-barreiro/facade.webp", alt: "Design render of the Arena building facade in Barreiro" },
      links: [{ label: "Real estate development", href: "/services/real-estate" }],
    },
    {
      name: "Ventures",
      text: "Companies that grew inside the Realization EcoSystem.",
      image: { src: "/media/venture-portugal.webp", alt: "Architectural plans, a house model and a key on a table" },
      links: [{ label: "Meet the ventures", href: "#ventures" }],
    },
    {
      name: "Knowledge, systems and AI",
      text: "The method that runs inside the other two. We use it on our own projects first. Other businesses in our fields can use it too.",
      image: { src: "/media/venture-realizeos.webp", alt: "RealizeOS, the AI system Realization runs its own operations on" },
      links: [
        { label: "AI and operations systems", href: "/services/ai-systems" },
        { label: "RealizeOS, our system", href: "/work/realizeos" },
      ],
    },
  ] satisfies Engine[],
};

export const ventures = {
  eyebrow: "VENTURES",
  title: "Companies that grew inside | the Realization EcoSystem.",
  tag: "A Realization venture",
  items: [
    {
      name: "Fluii",
      logo: { src: "/brand/ventures/fluii-wordmark.svg", width: 1873, height: 767 },
      status: "Pre-launch",
      text: "Family homes in Portugal stuck in an inheritance, a licence or the registry.",
      link: { label: "fluii.pt", href: "https://fluii.pt", external: true },
    },
    {
      name: "Worthii",
      text: "Untapped potential, this time in people.",
    },
  ] satisfies Venture[],
};
