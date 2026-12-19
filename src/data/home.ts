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
  | "hero-system"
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
  why: string;
  examples: string;
}

export interface DomainItem {
  num: string;
  icon: BlueprintIconName;
  title: string;
  description: string;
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
  icon: BlueprintIconName;
  text: string;
}

export const heroData = {
  eyebrow: site.role.toUpperCase(),
  titleStart: "Engineering clarity through",
  titleAccent: "durable systems.",
  lead: "I help agencies and founders build scalable web systems, automation, and AI-powered workflows that are maintainable, performant, and built for the long run.",
  primaryCta: { label: "LET'S TALK", href: site.calUrl, external: true },
  secondaryCta: { label: "EXPLORE WORK", href: "/lab/", external: false },
  motto: "TECHNOLOGY SHOULD CREATE CLARITY, NOT DEPENDENCY.",
  subLink: { label: "ENGINEERED FOR THE LONG RUN", href: "/about/" },
  callouts: [
    {
      label: "STRUCTURE",
      note: "Built on solid architecture.",
      position: "tl",
    },
    { label: "CLARITY", note: "Remove what isn't necessary.", position: "tr" },
    {
      label: "OWNERSHIP",
      note: "Systems that give you true control.",
      position: "bl",
    },
    {
      label: "DURABILITY",
      note: "Designed to evolve for years.",
      position: "br",
    },
  ] as const,
};

export const principlesData = {
  heading: "The principles behind everything I build.",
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
  eyebrow: "AREAS OF FOCUS",
  heading: "Where I Build Leverage",
  intro:
    "Technology is only part of the equation. The real challenge is creating platforms, workflows, and infrastructure that remain stable and adaptable as businesses, teams, and technology change. These are the areas where I focus my work.",
  items: [
    {
      num: "01",
      diagram: "focus-platforms",
      title: "WEB PLATFORMS",
      description:
        "Create digital platforms designed to grow with the business—not become technical debt.",
      why: "Your platform should become an advantage, not a limitation.",
      examples: "Webflow · Next.js · React · Headless CMS · API Integrations",
    },
    {
      num: "02",
      diagram: "focus-automation",
      title: "AUTOMATION & AI",
      description:
        "Design workflows that eliminate repetitive work and create leverage through automation and intelligent systems.",
      why: "Teams should spend more time solving problems—not repeating them.",
      examples:
        "Workflow Automation · AI Systems · Local-first AI · Process Integrations",
    },
    {
      num: "03",
      diagram: "focus-infra",
      title: "DEVELOPER INFRASTRUCTURE",
      description:
        "Create the tools that help teams move faster, stay consistent, and scale with confidence.",
      why: "The strongest teams invest in the systems behind the product—not just the product itself.",
      examples:
        "TokenOS · Swiss Knife Flow · Frameworks · SDKs · Internal Tooling",
    },
    {
      num: "04",
      diagram: "focus-strategy",
      title: "SYSTEMS STRATEGY",
      description: "Solve the right problems before writing more code.",
      why: "Strong architecture today prevents unnecessary complexity tomorrow.",
      examples:
        "Architecture Reviews · Technical Direction · Platform Selection · Scalability Planning",
    },
  ] satisfies FocusAreaItem[],
};

export const domainsData = {
  heading: "I work across these engineering domains.",
  subLink: { label: "EXPLORE ALL DOMAINS", href: "#" },
  footerHint: "SCROLL TO EXPLORE",
  items: [
    {
      num: "01",
      icon: "web-layers",
      title: "WEB SYSTEMS",
      description:
        "Scalable Webflow, Next.js, and headless systems engineered for performance.",
    },
    {
      num: "02",
      icon: "code-window",
      title: "AUTOMATION",
      description:
        "Workflow automation that eliminates manual work and reduces errors.",
    },
    {
      num: "03",
      icon: "ai-cluster",
      title: "AI INTEGRATION",
      description:
        "AI-powered features and intelligent workflows that add real value.",
    },
    {
      num: "04",
      icon: "database",
      title: "DATA & APIS",
      description:
        "Robust APIs, integrations, and data pipelines built for reliability.",
    },
    {
      num: "05",
      icon: "shield-check",
      title: "MAINTAINABILITY",
      description:
        "Clean architecture and documentation that future-proofs your product.",
    },
  ] satisfies DomainItem[],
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
  heading: "Built around clarity, communication, and trust.",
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
  heading: "Independent by choice. Focused on impact.",
  bio: "I'm Gaurang Vasava, an independent design engineer based in India. I help agencies and founders build durable digital systems that give teams true ownership of their technology.",
  cta: { label: "MORE ABOUT ME", href: "/about/" },
  bottomLink: { label: "LEARN MORE ABOUT MY JOURNEY", href: "/about/" },
  highlights: [
    {
      icon: "cube",
      text: "8+ years of experience in product design, development, and automation.",
    },
    {
      icon: "code-window",
      text: "Specialized in Webflow, AI integration, and scalable system architecture.",
    },
    {
      icon: "precision",
      text: "Open-source creator and knowledge sharer. Building in public since day one.",
    },
  ] satisfies AboutHighlight[],
  diagramLabels: ["FOCUS", "CRAFT", "IMPACT"],
};

export const finalCtaData = {
  heading: "Great systems begin with a great conversation.",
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
