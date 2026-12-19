import { getCollection } from "astro:content";

/** In production, hide drafts. In dev, show everything so you can preview. */
const visible = ({ data }: { data: { draft: boolean } }) =>
  import.meta.env.PROD ? !data.draft : true;

const newestFirst = <T extends { data: { date: Date } }>(a: T, b: T) =>
  b.data.date.getTime() - a.data.date.getTime();

export async function getLab() {
  return (await getCollection("lab", visible)).sort(newestFirst);
}

export async function getWriting() {
  return (await getCollection("writing", visible)).sort(newestFirst);
}
