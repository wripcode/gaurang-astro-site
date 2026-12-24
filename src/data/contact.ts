/**
 * Structured copy and specifications for the Contact page (src/pages/contact.astro).
 * Site-wide URLs and email come strictly from src/data/site.ts.
 */
import type { BlueprintIconName } from "@/data/home";
import { site } from "@/data/site";

export interface ReachMethodItem {
  num: string;
  icon: BlueprintIconName;
  title: string;
  bestForLabel: string;
  items: string[];
  ctaLabel: string;
  href: string;
  external: boolean;
}

export interface BeforeReachOutItem {
  title: string;
  note: string;
}

export interface AfterSendStep {
  icon: BlueprintIconName;
  text: string;
}

export interface ContactFaqItem {
  question: string;
  answer: string;
}

export interface ContactCtaCard {
  icon: BlueprintIconName;
  title: string;
  note: string;
  href: string;
  external: boolean;
  accent: boolean;
}

export const contactHeroData = {
  eyebrow: "START A CONVERSATION",
  titleLines: ["Every good project", "starts with a", "conversation."],
  leadPrimary:
    "You don't need a polished project brief.\nOr a perfectly defined roadmap.\nSometimes the best place to start is simply explaining the problem you're trying to solve.",
  leadSecondary:
    "Whether you're building something new, improving an existing platform, exploring an idea, or just looking for a second opinion, I'd be happy to talk.",
  primaryCta: {
    label: "SCHEDULE A CALL",
    href: site.calUrl,
    external: true,
  },
  secondaryCta: {
    label: "SEND A MESSAGE",
    href: "#start-conversation",
  },
};

export const reachMethodsData: ReachMethodItem[] = [
  {
    num: "01",
    icon: "calendar",
    title: "BOOK A CALL",
    bestForLabel: "Best for:",
    items: [
      "Projects",
      "Partnerships",
      "Architecture discussions",
      "Technical planning",
    ],
    ctaLabel: "SCHEDULE VIA CAL.COM",
    href: site.calUrl,
    external: true,
  },
  {
    num: "02",
    icon: "mail",
    title: "EMAIL",
    bestForLabel: "Best for:",
    items: ["Questions", "Ideas", "Introductions", "Speaking"],
    ctaLabel: "EMAIL ME",
    href: `mailto:${site.email}`,
    external: false,
  },
  {
    num: "03",
    icon: "chat",
    title: "LINKEDIN",
    bestForLabel: "Best for:",
    items: ["Quick conversations", "Networking", "Industry discussions"],
    ctaLabel: "CONNECT ON LINKEDIN",
    href: site.linkedinUrl,
    external: true,
  },
];

export const beforeReachOutData = {
  heading: "A FEW THINGS THAT MIGHT HELP.",
  items: [
    {
      title: "You don't need all the answers.",
      note: "We can figure those out together.",
    },
    {
      title: "You don't need technical language.",
      note: "Explain the problem in your own words.",
    },
    {
      title: "You don't need a finished design.",
      note: "Many good projects begin long before Figma.",
    },
    {
      title: "You don't need to know if I'm the right fit.",
      note: "That's exactly what the first conversation is for.",
    },
  ] satisfies BeforeReachOutItem[],
};

export const conversationFormData = {
  formHeading: "TELL ME WHAT'S ON YOUR MIND.",
  email: site.email,
  submitLabel: "START THE CONVERSATION",
  processHeading: "AFTER YOU PRESS SEND.",
  processSubheading: "Within one business day I'll:",
  steps: [
    { icon: "note", text: "Read everything." },
    { icon: "clock", text: "Think before replying." },
    { icon: "chat", text: "Reply personally." },
    {
      icon: "calendar",
      text: "If I think I can genuinely help, we'll schedule a conversation.",
    },
    {
      icon: "user",
      text: "If I don't think I'm the right person, I'll tell you honestly.",
    },
  ] satisfies AfterSendStep[],
};

export const contactFaqData: ContactFaqItem[] = [
  {
    question: "Do you work with agencies?",
    answer:
      "Yes. I partner directly with design studios and product agencies when they need dedicated engineering, technical architecture, or interactive front-end builds that match Figma craft line for line.",
  },
  {
    question: "Do you work with founders?",
    answer:
      "Yes — often from day zero through v1 and beyond. Whether you need a pragmatic technical partner to shape the first architecture or scale an existing product without accumulating rewrites, we can start there.",
  },
  {
    question: "Can we start with a small project?",
    answer:
      "Always. Architecture audits, focused design-system builds, workflow prototypes, or a short technical discovery sprint are often the best way to prove fit before committing to anything larger.",
  },
  {
    question: "Do you offer ongoing support?",
    answer:
      "Yes. After shipping a system, I can stay involved on a flexible advisory or engineering retainer for iterative features, performance tuning, automation workflows, and team handoff.",
  },
  {
    question: "Can I reach out without a project?",
    answer:
      "Of course. If you want a second opinion on an architecture decision, want to exchange notes on design systems or AI tooling, or just want to connect, drop a note or email anytime.",
  },
];

export const contactClosingData = {
  lines: [
    "Technology is rarely the hardest part.",
    "Understanding the problem usually is.",
  ],
  accentLine: "Let's start there.",
};

export const contactFinalCtaData: ContactCtaCard[] = [
  {
    icon: "calendar",
    title: "BOOK A CALL",
    note: "Schedule time that works for you.",
    href: site.calUrl,
    external: true,
    accent: true,
  },
  {
    icon: "mail",
    title: "SEND A MESSAGE",
    note: "Share what's on your mind.",
    href: "#start-conversation",
    external: false,
    accent: false,
  },
];
