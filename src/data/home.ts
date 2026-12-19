/**
 * Structured copy and specifications for the homepage sections (src/pages/index.astro).
 * Keeps section components pure, typed, and Stacki-editable via props.
 */
import { site } from "@/data/site";

export type BlueprintIconName =
  | "cube"
  | "grid"
  | "ownership"
  | "layers-cube"
  | "precision"
  | "web-layers"
  | "code-window"
  | "ai-cluster"
  | "database"
  | "shield-check"
  | "users"
  | "chat"
  | "blocks"
  | "calendar"
  | "mail"
  | "pin";

export type DiagramVariant =
  | "focus-platforms"
  | "focus-automation"
  | "focus-infra"
  | "focus-strategy"
  | "step-discover"
  | "step-design"
  | "step-engineer"
  | "step-automate"
  | "step-evolve"
  | "about-orbit";

export type CubeAssemblyState = "clarity" | "complexity";

export interface PrincipleItem {
  num: string;
  icon: BlueprintIconName;
  title: string;
  description: string;
}

export interface FocusAreaItem {
  num: string;
  diagram: DiagramVariant;
  title: string;
  description: string;
  examples: string[];
}

export interface ToolPracticeItem {
  num: string;
  title: string;
  image: string;
  imageAlt: string;
  summary: string;
  why: string;
  builtOn: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface PracticeStep {
  num: string;
  label: string;
  diagram: DiagramVariant;
  description: string;
}

export interface CollaborationItem {
  icon: BlueprintIconName;
  title: string;
  description: string;
}

export interface AboutHighlight {
  id: "1" | "2" | "3";
  icon: BlueprintIconName;
  text: string;
}

export const heroData = {
  titleStart: "Engineering clarity through",
  titleAccent: "durable systems.",
  lead: "I help agencies and founders engineer scalable platforms, automation, and digital products that remain easy to understand, maintain, and adapt.",
  leadPrinciplePrompt: "Every decision is guided by one principle:",
  leadPrincipleAccent: "Replace unnecessary complexity with lasting clarity.",
  primaryCta: { label: "LET'S TALK", href: site.calUrl, external: true },
  secondaryCta: { label: "EXPLORE WORK", href: "/lab/", external: false },
  motto: "TECHNOLOGY SHOULD CREATE CLARITY, NOT DEPENDENCY.",
  subLink: { label: "ENGINEERED FOR THE LONG RUN", href: "/about/" },
};

export const principlesData = {
  headingStart: "The principles behind",
  headingAccent: "everything I build.",
  intro:
    "Five core constraints that guide every system—from early architecture decisions to long-term handoff.",
  items: [
    {
      num: "01",
      icon: "cube",
      title: "SYSTEMS THINKING",
      description:
        "I design systems, not pages. Every decision considers the whole.",
    },
    {
      num: "02",
      icon: "grid",
      title: "SIMPLICITY",
      description:
        "Simplicity is not about doing less. It's about doing only what matters.",
    },
    {
      num: "03",
      icon: "ownership",
      title: "OWNERSHIP",
      description:
        "You own your data. You own your platform. You stay in control.",
    },
    {
      num: "04",
      icon: "layers-cube",
      title: "DURABILITY",
      description:
        "I build for change. Systems that remain understandable years later.",
    },
    {
      num: "05",
      icon: "precision",
      title: "PRECISION",
      description: "Details matter. Precision creates clarity and confidence.",
    },
  ] satisfies PrincipleItem[],
};

export const focusAreasData = {
  headingStart: "Where I",
  headingAccent: "Build Leverage",
  intro:
    "Technology changes fast. I focus on building the platforms, workflows, and infrastructure that remain reliable, adaptable, and easy to own as things grow.",
  items: [
    {
      num: "01",
      diagram: "focus-platforms",
      title: "WEB PLATFORMS",
      description:
        "Fast, modular sites and web apps built to scale without turning into messy tech debt.",
      examples: ["Astro", "Webflow", "Next.js", "Headless CMS", "API Sync"],
    },
    {
      num: "02",
      diagram: "focus-automation",
      title: "AUTOMATION & AI",
      description:
        "Reliable workflows and local-first AI that cut busywork and run without babysitting.",
      examples: ["n8n", "Cloudflare Workers", "Local AI", "MCP", "Webhooks"],
    },
    {
      num: "03",
      diagram: "focus-infra",
      title: "DEVELOPER INFRASTRUCTURE",
      description:
        "Internal tools, libraries, and guardrails that help teams ship faster with fewer bugs.",
      examples: [
        "TokenOS",
        "Swiss Knife Flow",
        "Custom SDKs",
        "Internal Tools",
      ],
    },
    {
      num: "04",
      diagram: "focus-strategy",
      title: "SYSTEMS STRATEGY",
      description:
        "Clear architecture and stack choices made upfront, so you avoid painful rebuilds later.",
      examples: [
        "Architecture Audits",
        "Stack Selection",
        "Migrations",
        "Scale Plans",
      ],
    },
  ] satisfies FocusAreaItem[],
};

export const ideasInPracticeData = {
  headingStart: "Where ideas",
  headingAccent: "become tools.",
  intro:
    "Principles only matter if they survive contact with reality. Every product starts with a recurring problem and grows into something that creates leverage beyond a single project.",
  items: [
    {
      num: "01",
      title: "TOKENOS",
      image: "/assets/tokenos-logo.svg",
      imageAlt: "TokenOS logo",
      summary:
        "A local-first memory layer built to give AI workflows ownership, context, and long-term memory.",
      why: "AI becomes more useful when it remembers what matters. Rather than repeatedly providing the same context, TokenOS treats memory as infrastructure—not prompt engineering.",
      builtOn: "Ownership · Leverage · Stewardship",
      ctaLabel: "EXPLORE TOKENOS",
      ctaHref: "#",
    },
    {
      num: "02",
      title: "SWISS KNIFE FLOW",
      image: "/assets/swiss-knife-flow-logo.svg",
      imageAlt: "Swiss Knife Flow logo",
      summary:
        "An open-source toolkit created to eliminate repetitive work inside Webflow.",
      why: "The same problem shouldn't require the same manual solution every time. Swiss Knife Flow turns recurring workflows into reusable tools.",
      builtOn: "Clarity · Leverage · Stewardship",
      ctaLabel: "EXPLORE SWISS KNIFE FLOW",
      ctaHref: "#",
    },
  ] satisfies ToolPracticeItem[],
};

export const practiceData = {
  headingStart: "From idea to system. Built",
  headingAccent: "with intention.",
  lead: "I combine design engineering, automation, and AI to build systems that are scalable, maintainable, and built for real-world use.",
  cta: { label: "SEE HOW I WORK", href: "#" },
  steps: [
    {
      num: "01",
      label: "DISCOVER",
      diagram: "step-discover",
      description: "Understand the problem, context, and constraints.",
    },
    {
      num: "02",
      label: "DESIGN",
      diagram: "step-design",
      description: "Design the right architecture and user experience.",
    },
    {
      num: "03",
      label: "ENGINEER",
      diagram: "step-engineer",
      description: "Build clean, modular systems with precision.",
    },
    {
      num: "04",
      label: "AUTOMATE",
      diagram: "step-automate",
      description: "Automate workflows and integrate the ecosystem.",
    },
    {
      num: "05",
      label: "EVOLVE",
      diagram: "step-evolve",
      description: "Ship, iterate, and evolve the system over time.",
    },
  ] satisfies PracticeStep[],
  pipeline: ["STRATEGY", "DESIGN", "ENGINEERING", "AUTOMATION", "GROWTH"],
};

export const workingTogetherData = {
  headingStart: "Built around clarity, communication,",
  headingAccent: "and trust.",
  lead: "Every project is different. My approach adapts to your needs, your team, and your goals.",
  cta: { label: "WORK TOGETHER", href: "/contact/" },
  items: [
    {
      icon: "users",
      title: "COLLABORATIVE",
      description:
        "We work as partners, not vendor and client. Your goals become our shared focus.",
    },
    {
      icon: "chat",
      title: "TRANSPARENT",
      description:
        "Clear communication, regular updates, and no surprises. Ever.",
    },
    {
      icon: "blocks",
      title: "FLEXIBLE",
      description:
        "Engagements that fit your stage, timeline, and requirements.",
    },
    {
      icon: "shield-check",
      title: "RELIABLE",
      description:
        "You can count on quality, consistency, and ownership from start to finish.",
    },
  ] satisfies CollaborationItem[],
};

export const aboutPreviewData = {
  headingStart: "Independent by choice.",
  headingAccent: "Focused on impact.",
  bio: "I'm Gaurang Vasava, an independent design engineer based in India. I help agencies and founders build durable digital systems that give teams true ownership of their technology.",
  cta: { label: "MORE ABOUT ME", href: "/about/" },
  highlights: [
    {
      id: "1",
      icon: "cube",
      text: "Started in visual design. Evolved into engineering digital products, platforms, and systems.",
    },
    {
      id: "2",
      icon: "precision",
      text: "Work across the full stack, connecting design, frontend, APIs, and automation into cohesive systems.",
    },
    {
      id: "3",
      icon: "code-window",
      text: "Developing open-source tools like TokenOS and Swiss Knife Flow to solve problems beyond client projects.",
    },
  ] satisfies AboutHighlight[],
  diagramLabels: [
    "01 · VISUAL DESIGN → SYSTEMS",
    "02 · COHESIVE FULL-STACK",
    "03 · OPEN-SOURCE TOOLS",
  ],
};

export const finalCtaData = {
  headingStart: "Great systems begin with",
  headingAccent: "a great conversation.",
  lead: "Let's build something that lasts.",
  primaryCard: {
    icon: "calendar" as BlueprintIconName,
    title: "BOOK A CALL",
    note: "Schedule time that works for you.",
    actionLabel: "SCHEDULE ON CAL.COM",
    href: site.calUrl,
    external: true,
  },
  secondaryCard: {
    icon: "mail" as BlueprintIconName,
    title: "SEND A MESSAGE",
    note: "Share your idea or challenge.",
    actionLabel: "FILL THE FORM",
    href: "/contact/",
    external: false,
  },
};
