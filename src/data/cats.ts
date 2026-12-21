import snapshot from "./cats.generated.json";
import {
  assemble,
  blocks,
  plain,
  summaryValue,
} from "../../scripts/lib/cat-records.mjs";

export interface HealthNote {
  path: string;
  markdown: string;
}
export interface Visit extends HealthNote {
  title: string;
  date: string | null;
}
export interface Cat {
  id: string;
  name: string;
  overview: HealthNote;
  trend: HealthNote;
  visits: Visit[];
}
export type NoteBlock =
  | { type: "heading" | "paragraph" | "item"; text: string }
  | { type: "table"; headers: string[]; rows: string[][] };
export const cats: Cat[] = assemble(snapshot.documents);
export const syncedAt = new Date(snapshot.syncedAt).toLocaleString("zh-TW", {
  timeZone: "Asia/Taipei",
  hour12: false,
});
export const noteBlocks = (markdown: string): NoteBlock[] => blocks(markdown);
export const textOnly = (text: string): string => plain(text);
export const field = (markdown: string, label: string): string =>
  summaryValue(markdown, label);
export function weight(cat: Cat) {
  return field(cat.overview.markdown, "最新報告體重") !== "尚未提供"
    ? field(cat.overview.markdown, "最新報告體重")
    : field(cat.overview.markdown, "最新回報體重");
}
export function sourceHref(path: string) {
  return `https://github.com/${snapshot.repository}/blob/${snapshot.revision}/${path.split("/").map(encodeURIComponent).join("/")}`;
}
export function resolveNote(target: string, base: string): string | undefined {
  const clean = target.replace(/\\/g, "").split("#")[0].replace(/\.md$/, "");
  for (const cat of cats) {
    for (const [note, suffix] of [
      [cat.overview, "#overview"],
      [cat.trend, "#labs"],
      ...cat.visits.map((visit, i) => [visit, `#visit-${i}`]),
    ] as [HealthNote, string][]) {
      const path = note.path.replace(/\.md$/, "");
      if (path === clean || path.split("/").at(-1) === clean)
        return `${base}${cat.id}/${suffix}`;
    }
  }
}
export function labGroups(cat: Cat) {
  const groups = new Map<
    string,
    {
      date: string;
      result: string;
      value: number;
      unit: string;
      range: string;
      flag: string;
      method: string;
    }[]
  >();
  for (const block of noteBlocks(cat.trend.markdown)) {
    if (block.type !== "table") continue;
    const index = (text: string) =>
      block.headers.findIndex((header) => header.includes(text));
    const item = index("項目"),
      result = index("原始結果"),
      unit = index("單位"),
      range = index("參考區間"),
      flag = index("標記"),
      method = index("醫院");
    if ([item, result, unit, range].some((value) => value < 0)) continue;
    for (const row of block.rows) {
      if (
        !/^\d{4}-\d{2}-\d{2}/.test(row[0]) ||
        !/^-?\d+(?:\.\d+)?$/.test(row[result])
      )
        continue;
      const key = `${row[item]} · ${row[unit]}`;
      const readings = groups.get(key) ?? [];
      readings.push({
        date: row[0],
        result: row[result],
        value: Number(row[result]),
        unit: row[unit],
        range: row[range],
        flag: row[flag] ?? "未提供",
        method: row[method] ?? "未提供",
      });
      groups.set(key, readings);
    }
  }
  return Object.fromEntries([...groups].sort(([a], [b]) => a.localeCompare(b)));
}
