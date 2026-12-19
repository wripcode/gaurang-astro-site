import type { CollectionEntry } from "astro:content";

/**
 * Sections never receive raw collection entries. Pages convert entries to this plain
 * shape, so a section can be fed from markdown, a CMS or hard-coded data.
 */
export interface EntryItem {
  href: string;
  title: string;
  summary: string;
  date: Date;
  tags: string[];
  status?: string;
}

export const labItem = (e: CollectionEntry<"lab">): EntryItem => ({
  href: `/lab/${e.id}/`,
  title: e.data.title,
  summary: e.data.summary,
  date: e.data.date,
  tags: e.data.tags,
  status: e.data.status,
});

export const writingItem = (e: CollectionEntry<"writing">): EntryItem => ({
  href: `/writing/${e.id}/`,
  title: e.data.title,
  summary: e.data.summary,
  date: e.data.date,
  tags: e.data.tags,
});
