/**
 * Sample data and component inventory for /components/.
 */
import type { EntryItem } from "@/lib/entry";

export interface ComponentInventoryItem {
  name: string;
  group: string;
  path: string;
  role: string;
}

export const sampleCards: EntryItem[] = [
  {
    href: "/lab/experiment-one/",
    title: "Blueprint Card (with badge)",
    summary:
      "Linked card inside a 3-up .card-grid with an accent status badge and tag chips.",
    date: new Date("2026-11-18T00:00:00Z"),
    status: "shipped",
    tags: ["astro", "css"],
  },
  {
    href: "/lab/experiment-two/",
    title: "Active Build Card",
    summary:
      "Demonstrates how multi-line summaries align tag lists cleanly to the bottom edge.",
    date: new Date("2026-10-04T00:00:00Z"),
    status: "building",
    tags: ["typescript", "gsap"],
  },
  {
    href: "/writing/note-one/",
    title: "Minimal Card (no badge)",
    summary:
      "Card without an accent badge or tags—useful for clean link summaries.",
    date: new Date("2026-09-12T00:00:00Z"),
    tags: [],
  },
];

export const sampleRows: EntryItem[] = [
  {
    href: "/lab/experiment-one/",
    title: "Ledger row with status & tags",
    summary:
      "Four-column grid: date, title + summary, tag chips, and diagonal hover arrow.",
    date: new Date("2026-12-01T00:00:00Z"),
    status: "shipped",
    tags: ["astro", "router"],
  },
  {
    href: "/writing/note-two/",
    title: "Writing ledger row",
    summary:
      "Omits status badge and renders tags only, collapsing cleanly under 820px.",
    date: new Date("2026-10-20T00:00:00Z"),
    tags: ["architecture", "css"],
  },
];

export const sectionInventory: ComponentInventoryItem[] = [
  {
    name: "Hero",
    group: "SECTION · HOME",
    path: "src/components/sections/home/Hero.astro",
    role: "Primary home banner with display h1, editorial copy, dual CTAs, interactive cube assembly, and motto bar.",
  },
  {
    name: "FeaturedLab",
    group: "SECTION · HOME",
    path: "src/components/sections/home/FeaturedLab.astro",
    role: "3-up Card grid showcasing featured lab entries passed from index.astro.",
  },
  {
    name: "PageIntro",
    group: "SECTION · SHARED",
    path: "src/components/sections/shared/PageIntro.astro",
    role: "Opening BlueprintRow on inner pages with page h1, optional lead, and default slot.",
  },
  {
    name: "EntryListSection",
    group: "SECTION · SHARED",
    path: "src/components/sections/shared/EntryListSection.astro",
    role: "Reusable ledger section rendering EntryRow items with an empty-state fallback.",
  },
  {
    name: "Cta",
    group: "SECTION · SHARED",
    path: "src/components/sections/shared/Cta.astro",
    role: "Closing BlueprintRow band pairing an h2 prompt with a full-accent .cta-link.",
  },
  {
    name: "EntryBody",
    group: "SECTION · ENTRY",
    path: "src/components/sections/entry/EntryBody.astro",
    role: "Wraps rendered markdown <Content /> inside .prose within a BlueprintRow.",
  },
  {
    name: "Methods",
    group: "SECTION · CONTACT",
    path: "src/components/sections/contact/Methods.astro",
    role: "Dedicated BlueprintRow wrapper rendering ContactSpecs on /contact/.",
  },
  {
    name: "BaseHead & ThemeInit",
    group: "LAYOUT · HEAD",
    path: "src/components/layout/BaseHead.astro",
    role: "Head primitives handling SEO/OG metadata, theme-color, and pre-paint theme restoration.",
  },
];
