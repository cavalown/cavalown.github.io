import { getCollection, type CollectionEntry } from "astro:content";

export type EnglishLesson = CollectionEntry<"dailyEnglish">;
export const englishDate = (entry: EnglishLesson) => entry.data.date.toISOString().slice(0, 10);
export const englishTitle = (entry: EnglishLesson) => entry.data.title.replace(/^Day\s+\d+\s*[｜|]\s*/i, "");
export async function getEnglishLessons() {
  return (await getCollection("dailyEnglish")).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
export async function getEnglishPaths() {
  return (await getEnglishLessons()).map(entry => ({ params: { date: englishDate(entry) }, props: { entry } }));
}
