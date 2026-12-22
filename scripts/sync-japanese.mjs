import { syncDailyNotes, wikiLinks, dailyNoteFile } from "./lib/sync-daily-notes.mjs";

const folder = "日本語/每日一句/";
const output = new URL("../src/content/dailyJapanese/", import.meta.url);

function convert(markdown, path, dates) {
  const source = markdown.replace(/\r\n/g, "\n");
  const frontmatter = source.match(/^---\n([\s\S]*?)\n---\n/);
  if (!frontmatter) throw new Error(`Missing metadata: ${path}`);
  const metadata = frontmatter[1];
  const value = (key) => metadata.match(new RegExp(`^${key}:\\s*(.+)$`, "m"))?.[1].trim();
  const date = value("date");
  const day = Number(value("day"));
  const body = source.slice(frontmatter[0].length).trim();
  const title = body.match(/^# (.+)$/m)?.[1];
  const sentenceSection = body.match(/^## .*每日一句.*\n([\s\S]*?)(?=\n## |(?![\s\S]))/m)?.[1] ?? "";
  const sentence = sentenceSection.match(/^\*\*(.+?)\*\*\s*$/m)?.[1] ?? "";
  const kana = sentenceSection.match(/^- (?:假名|讀音)[：:]\s*(.+)$/m)?.[1] ?? "";
  const translation = sentenceSection.match(/^- 中文[：:]\s*(.+)$/m)?.[1] ?? "";
  const grammar = (metadata.match(/^grammar:\s*\n((?:[ \t]+- .+\n?)+)/m)?.[1] ?? "")
    .split("\n").map(line => line.match(/^\s+- (.+)$/)?.[1]).filter(Boolean);
  if (date !== path.slice(folder.length, folder.length + 10) || !Number.isInteger(day) || day < 1 || !title || !sentence) {
    throw new Error(`Missing or inconsistent daily lesson fields: ${path}`);
  }
  const data = { title, date, day, level: value("level") ?? "", stage: value("stage") ?? "", grammar, sentence, kana, translation, sourcePath: path };
  let content = body.replace(/^# .+\n+/, "");
  // Obsidian links within the selected folder become stable date routes.
  // Other vault notes remain readable labels, since they are outside this website's scope.
  content = wikiLinks(content, dates);
  content = content.replace(/^### 解答\s*\n([\s\S]*?)(?=\n## |\n### |(?![\s\S]))/m, (_, answer) => `<details class="lesson-answers">\n<summary>查看解答</summary>\n\n${answer.trim()}\n\n</details>\n`);
  return dailyNoteFile(data, content);
}

try {
  await syncDailyNotes({ folder, output, convert, label: "daily Japanese" });
} catch (error) {
  console.error(error.status ? "Unable to read H10sBrain with gh. Check authentication." : error.message);
  process.exitCode = 1;
}
