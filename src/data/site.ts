/**
 * Single source of truth for site-wide values.
 * Never type the email, Cal link or role anywhere else.
 */
export const site = {
  name: "Gaurang Vasava",
  domain: "gaurang.pro",
  url: "https://gaurang.pro",
  siteTitle: "Personal Engineering Space",
  role: "Independent Design Engineer",
  location: "Gujarat, India",
  description:
    "Independent design engineer building scalable web systems, automation, and AI-powered workflows.",
  email: "hello@gaurang.pro",
  calUrl: "https://cal.com/gaurang-vasava/talk",
  cvUrl: "https://gaurangv.cv/",
  githubUrl: "https://github.com/wripcode",
  linkedinUrl: "https://www.linkedin.com/in/gaurang-vasava/",
  year: 2026,
} as const;
