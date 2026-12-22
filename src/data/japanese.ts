import { getCollection, type CollectionEntry } from "astro:content";

export type JapaneseLesson = CollectionEntry<"dailyJapanese">;
export const lessonDate = (entry: JapaneseLesson) => entry.data.date.toISOString().slice(0, 10);
export const lessonTitle = (entry: JapaneseLesson) => entry.data.title.replace(/^Day\s+\d+\s*[｜|]\s*/i, "");
export async function getJapaneseLessons() {
  return (await getCollection("dailyJapanese")).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
export async function getJapanesePaths() {
  return (await getJapaneseLessons()).map(entry => ({ params: { date: lessonDate(entry) }, props: { entry } }));
}
