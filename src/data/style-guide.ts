/**
 * Design token reference data for /style-guide/.
 * Mirrors src/styles/tokens.css, src/styles/base.css, and src/scripts/core/motion.ts.
 */

export interface ColorToken {
  name: string;
  role: string;
  dark: string;
  light: string;
}

export interface ContrastPair {
  id: string;
  label: string;
  sample: string;
  surfaceToken: string;
  inkToken: string;
}

export interface FontFamilyToken {
  name: string;
  label: string;
  stack: string;
  sample: string;
  usage: string;
}

export type TypeVariant =
  | "display"
  | "section"
  | "h2"
  | "card"
  | "h3"
  | "lead"
  | "body"
  | "note"
  | "kicker"
  | "micro";

export interface TypeSpec {
  name: string;
  variant: TypeVariant;
  size: string;
  meta: string;
  sample: string;
}

export interface SpaceToken {
  name: string;
  value: string;
  responsive: string;
  role: string;
}

export interface SizeSpec {
  category: string;
  name: string;
  value: string;
  note: string;
}

export interface BreakpointSpec {
  token: string;
  width: string;
  changes: string;
}

export interface MotionSpec {
  name: string;
  value: string;
  role: string;
}

export const colorTokens: ColorToken[] = [
  {
    name: "--bg",
    role: "Page canvas background",
    dark: "#080808",
    light: "#F4F1EA",
  },
  {
    name: "--surface",
    role: "Elevated surface, footer, hover row, code block",
    dark: "#0E0E0E",
    light: "#EBE7DE",
  },
  {
    name: "--surface-hover",
    role: "Secondary hover state",
    dark: "#141414",
    light: "#E2DDD1",
  },
  {
    name: "--text-primary",
    role: "Headings and high-emphasis copy",
    dark: "#F2F0EB",
    light: "#141412",
  },
  {
    name: "--text-secondary",
    role: "Body copy, summaries, mono labels",
    dark: "#929292",
    light: "#5F5B52",
  },
  {
    name: "--border",
    role: "Blueprint grid hairlines and frames",
    dark: "#292929",
    light: "#D6D1C4",
  },
  {
    name: "--border-strong",
    role: "Emphasized hairlines and signal bars",
    dark: "#3D3D3D",
    light: "#BCB6A6",
  },
  {
    name: "--crosshair",
    role: "Registration crosshairs and rail ticks",
    dark: "#555555",
    light: "#8D8778",
  },
  {
    name: "--accent",
    role: "Signal orange, active nav, focus ring, primary CTA",
    dark: "#FE6A01",
    light: "#B84A00",
  },
  {
    name: "--accent-ink",
    role: "Foreground text on top of --accent",
    dark: "#080808",
    light: "#FFFFFF",
  },
];

export const contrastPairs: ContrastPair[] = [
  {
    id: "primary-bg",
    label: "--text-primary on --bg",
    sample: "Primary heading & body ink",
    surfaceToken: "--bg",
    inkToken: "--text-primary",
  },
  {
    id: "secondary-bg",
    label: "--text-secondary on --bg",
    sample: "Secondary lead & metadata ink",
    surfaceToken: "--bg",
    inkToken: "--text-secondary",
  },
  {
    id: "primary-surface",
    label: "--text-primary on --surface",
    sample: "Elevated card & footer ink",
    surfaceToken: "--surface",
    inkToken: "--text-primary",
  },
  {
    id: "accent-ink",
    label: "--accent-ink on --accent",
    sample: "PRIMARY ACTION CTA",
    surfaceToken: "--accent",
    inkToken: "--accent-ink",
  },
];

export const fontFamilies: FontFamilyToken[] = [
  {
    name: "--font-sans",
    label: "SANS / DISPLAY & BODY",
    stack:
      '"Geist", "Inter", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif',
    sample: "Architecture & systems engineering — 0123456789",
    usage: "Headings, lead paragraphs, card titles, prose copy",
  },
  {
    name: "--font-mono",
    label: "MONO / LABELS & METADATA",
    stack:
      '"Geist Mono", "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
    sample: "00 INTRO · IST 18:36 · STATUS SHIPPED → ↗ +",
    usage: "Rail indices, navbar modules, buttons, tags, timestamps, code",
  },
];

export const typeScale: TypeSpec[] = [
  {
    name: "Display / Page Title",
    variant: "display",
    size: "clamp(2.1rem, min(4.2vw, 6.2vh), 3.85rem)",
    meta: "600 · line 1.08 · -0.035em",
    sample: "Swiss blueprint engineering space.",
  },
  {
    name: "Section Title",
    variant: "section",
    size: "clamp(1.375rem, 2.2vw, 1.875rem)",
    meta: "600 · line 1.15 · -0.025em",
    sample: "Featured experiments",
  },
  {
    name: "Prose H2",
    variant: "h2",
    size: "1.5rem (24px)",
    meta: "600 · line 1.2 · -0.02em",
    sample: "Architecture notes",
  },
  {
    name: "Card / Spec / Entry Title",
    variant: "card",
    size: "clamp(1.0625rem, 1.5vw, 1.35rem)",
    meta: "600 · line 1.2 · -0.02em",
    sample: "Distributed state verification",
  },
  {
    name: "Prose H3",
    variant: "h3",
    size: "1.2rem (19.2px)",
    meta: "600 · line 1.2 · -0.02em",
    sample: "Module lifecycle",
  },
  {
    name: "Lead Copy",
    variant: "lead",
    size: "clamp(0.95rem, 1.15vw, 1.0625rem)",
    meta: "400 · line 1.68 · max 64ch",
    sample:
      "Every horizontal band is a BlueprintRow with a hairline rail and live registration marks.",
  },
  {
    name: "Body / Prose",
    variant: "body",
    size: "1rem (16px)",
    meta: "400 · line 1.72 · max 68ch",
    sample:
      "Content lives in typed markdown collections and renders inside the global blueprint grid.",
  },
  {
    name: "Summary / Note",
    variant: "note",
    size: "0.8125rem (13px)",
    meta: "400 · line 1.58",
    sample:
      "Concise metadata description shown inside cards, entry rows, and spec cells.",
  },
  {
    name: "Mono Kicker / Nav",
    variant: "kicker",
    size: "0.75rem (12px)",
    meta: "mono · 0.08em · uppercase",
    sample: "LAB · WRITING · ABOUT · CONTACT",
  },
  {
    name: "Micro / Tag / Rail Label",
    variant: "micro",
    size: "0.6875rem (11px)",
    meta: "mono · 0.08em–0.1em · uppercase",
    sample: "01 LAB · SHIPPED · GUJARAT, IN",
  },
];

export const spaceTokens: SpaceToken[] = [
  {
    name: "--shell-pad",
    value: "clamp(0.875rem, 0.35rem + 1.8vw, 2rem)",
    responsive: "14px → 32px",
    role: "Outer horizontal page gutter",
  },
  {
    name: "--shell-pad-y",
    value: "clamp(0.875rem, 0.5rem + 1vw, 1.75rem)",
    responsive: "14px → 28px",
    role: "Outer vertical page padding",
  },
  {
    name: "--cell-pad-x",
    value: "clamp(1.375rem, 0.85rem + 2vw, 3rem)",
    responsive: "22px → 48px",
    role: "Section & cell horizontal inset",
  },
  {
    name: "--cell-pad-y",
    value: "clamp(3rem, 1.75rem + 4vw, 6rem)",
    responsive: "48px → 96px",
    role: "Section & cell vertical breathing inset",
  },
  {
    name: "--space-head-gap",
    value: "clamp(2.5rem, 1.5rem + 2.4vw, 4.25rem)",
    responsive: "40px → 68px",
    role: "Section heading to content matrix separation",
  },
  {
    name: "--space-foot-gap",
    value: "clamp(2.25rem, 1.5rem + 2vw, 3.5rem)",
    responsive: "36px → 56px",
    role: "Content matrix to section footer CTA gap",
  },
  {
    name: "--space-grid-gap",
    value: "clamp(1.5rem, 1rem + 1.4vw, 2.5rem)",
    responsive: "24px → 40px",
    role: "Gap between separated cards and CTA blocks",
  },
  {
    name: "--card-pad-y",
    value: "clamp(1.75rem, 1.35rem + 1vw, 2.375rem)",
    responsive: "28px → 38px",
    role: "Card & spec cell vertical padding",
  },
  {
    name: "--card-pad-x",
    value: "clamp(1.25rem, 0.9rem + 0.8vw, 1.75rem)",
    responsive: "20px → 28px",
    role: "Card & spec cell horizontal padding",
  },
  {
    name: "--rail-width",
    value: "112px",
    responsive: "88px ≤ 1120px · 1fr ≤ 820px",
    role: "Left blueprint index rail column",
  },
  {
    name: "--aside-width",
    value: "220px",
    responsive: "280px ≤ 1120px · auto ≤ 820px",
    role: "Navbar right-hand CTA column",
  },
  {
    name: "--max-width",
    value: "1320px",
    responsive: "Centered .site-frame cap",
    role: "Maximum blueprint frame width",
  },
];

export const sizeSpecs: SizeSpec[] = [
  {
    category: "CONTROLS",
    name: "Nav link / Copy button",
    value: "44px min-height",
    note: "Touch-safe interactive row target",
  },
  {
    category: "CONTROLS",
    name: "Navbar CTA button",
    value: "40px min-height",
    note: "Header action button in aside column",
  },
  {
    category: "CONTROLS",
    name: "Section CTA link",
    value: "46px min-height",
    note: "Primary full-accent closing button",
  },
  {
    category: "CONTROLS",
    name: "Email copy bar",
    value: "34px min-height",
    note: "Inline bar inside SpecCell slot",
  },
  {
    category: "SURFACES",
    name: "Card min-height",
    value: "160px",
    note: "Uniform height inside 3-up .card-grid",
  },
  {
    category: "SURFACES",
    name: "Border hairline",
    value: "1px solid var(--border)",
    note: "All frames, rows, cards, and chips",
  },
  {
    category: "SURFACES",
    name: "Corner radius",
    value: "0px (sharp)",
    note: "Rounded only on theme-toggle circle (50%)",
  },
  {
    category: "MARKS",
    name: "Crosshair mark",
    value: "9px × 9px",
    note: "1px axis lines at rail junctions",
  },
  {
    category: "MARKS",
    name: "Status indicator dot",
    value: "6px / 7px",
    note: "Navbar status pulse & hero eyebrow",
  },
  {
    category: "LAYERS",
    name: "--z-crosshair",
    value: "2",
    note: "Registration marks above hairlines",
  },
  {
    category: "LAYERS",
    name: "--z-header",
    value: "30",
    note: "Topbar stacking context",
  },
  {
    category: "LAYERS",
    name: "--z-skip",
    value: "100",
    note: "Skip-to-content accessibility link",
  },
];

export const breakpoints: BreakpointSpec[] = [
  {
    token: "lg",
    width: "1120px",
    changes:
      "Rail narrows to 88px; header status & clock hide; footer stacks to 1 column.",
  },
  {
    token: "md",
    width: "820px",
    changes:
      "Rail collapses into top strip; crosshairs & ticks hide; 3-up grids collapse to 1 column.",
  },
  {
    token: "sm",
    width: "640px",
    changes:
      "Brand subtitle & theme label hide; navbar padding & link gaps tighten.",
  },
];

export const motionTokens: MotionSpec[] = [
  {
    name: "--ease-swiss",
    value: "cubic-bezier(0.22, 1, 0.36, 1)",
    role: "CSS transitions (GSAP equivalent: expo.out)",
  },
  {
    name: "--dur-fast",
    value: "0.28s",
    role: "Link/button hover color & ClientRouter page leave fade",
  },
  {
    name: "--dur-med",
    value: "0.42s",
    role: "Card, entry-row, spec-cell surface and CTA transitions",
  },
  {
    name: "DUR.slow (JS)",
    value: "0.8s",
    role: "ScrollTrigger [data-reveal] entrance (opacity + translateY)",
  },
];
