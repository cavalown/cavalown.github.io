import { getCollection, type CollectionEntry } from "astro:content";
import type { Locale } from "./i18n";

export type EntryCollection = "projects" | "studio" | "writing";

export type LocalizedEntry =
  | CollectionEntry<"projects">
  | CollectionEntry<"studio">
  | CollectionEntry<"writing">;

export async function getEntries(collection: EntryCollection, locale?: Locale) {
  const entries = await getCollection(collection);
  const localizedEntries = entries.filter(
    (entry) => entry.collection !== "projects" || !locale || entry.data.locale === locale,
  );
  return localizedEntries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getEntryPaths(collection: EntryCollection, locale?: Locale) {
  const entries = await getEntries(collection, locale);
  return entries.map((entry) => ({
    params: {
      slug: entry.collection === "projects" ? entry.data.projectSlug : entry.slug,
    },
    props: { entry },
  }));
}

export function getEntryTags(entry: LocalizedEntry) {
  if (entry.collection === "projects") {
    return [entry.data.category, entry.data.status, ...entry.data.tags];
  }

  return [entry.data.kind, ...entry.data.tags];
}

export function getEntryKind(entry: LocalizedEntry) {
  if (entry.collection === "projects") {
    return entry.data.category;
  }

  return entry.data.kind;
}
