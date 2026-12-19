/**
 * Single source of truth for site-wide values.
 * Never type the email, Cal link or role anywhere else.
 */
export const site = {
  name: "Gaurang Vasava",
  domain: "gaurang.pro",
  url: "https://gaurang.pro",
  siteTitle: "Personal Engineering Space",
  role: "Placeholder role", // TODO: final wording
  location: "Gujarat, India",
  description: "Placeholder site description.", // TODO: final wording
  email: "hello@gaurang.pro",
  calUrl: "https://cal.com/gaurang-vasava/talk",
  cvUrl: "https://gaurangv.cv/",
  githubUrl: "https://github.com/wripcode",
  year: 2026,
} as const;
