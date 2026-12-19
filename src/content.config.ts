import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** Optional per-entry SEO overrides. Used by the layout `title` / `description` props. */
const seo = z
  .object({
    title: z.string().optional(),
    description: z.string().optional(),
  })
  .optional();

/** Lab = what I'm building. One markdown file per experiment, in src/content/lab/. */
const lab = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/lab" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      status: z.enum(["idea", "building", "shipped", "archived"]).default("building"),
      tags: z.array(z.string()).default([]),
      repoUrl: z.url().optional(),
      liveUrl: z.url().optional(),
      cover: image().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
      related: z.array(reference("writing")).default([]),
      seo,
    }),
});

/** Writing = what I'm learning. One markdown file per article, in src/content/writing/. */
const writing = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/writing" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    seo,
  }),
});

/** Long-form copy for static pages (About, Contact). The file name is the page id. */
const pages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
  }),
});

export const collections = { lab, writing, pages };
