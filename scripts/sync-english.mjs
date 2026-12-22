import { syncDailyNotes, wikiLinks, dailyNoteFile } from "./lib/sync-daily-notes.mjs";

const folder = "English/每日語塊/";
const output = new URL("../src/content/dailyEnglish/", import.meta.url);

// Convert Obsidian's collapsible hint/answer callouts to accessible HTML.
function callouts(content) {
  return content.replace(/^> \[!(\w+)\](-)?\s*([^\n]*)\n((?:>[^\n]*(?:\n|$))*)/gm, (_, _kind, collapsed, title, quoted) => {
    const body = quoted.split("\n").map(line => line.replace(/^> ?/, "")).join("\n").trim();
    if (collapsed) return `<details class="lesson-answers">\n<summary>${title || "展開"}</summary>\n\n${body}\n\n</details>\n`;
    return `> **${title || "提示"}**\n>\n${quoted.trimEnd()}\n`;
  });
}

function convert(markdown, path, dates) {
  const source = markdown.replace(/\r\n/g, "\n");
  const title = source.match(/^# (.+)$/m)?.[1];
  const day = Number(title?.match(/^Day\s+(\d+)/i)?.[1]);
  const date = source.match(/^- \*\*課程日期[：:]\*\*\s*(\d{4}-\d{2}-\d{2})/m)?.[1];
  const duration = source.match(/^- \*\*學習時間[：:]\*\*\s*(.+)$/m)?.[1] ?? "";
  const chunks = [...source.matchAll(/^## \d+\.\s*(.+?)｜(.+)\n([\s\S]*?)(?=\n## |(?![\s\S]))/gm)].map(match => {
    const exampleLines = match[3].match(/^> (.+)\n> (.+)$/m);
    return { phrase: match[1].trim(), meaning: match[2].trim(), example: exampleLines?.[1].replace(/\*\*/g, "") ?? "", translation: exampleLines?.[2] ?? "" };
  });
  if (!title || !Number.isInteger(day) || day < 1 || date !== path.slice(folder.length, folder.length + 10)) {
    throw new Error(`Missing or inconsistent English lesson fields: ${path}`);
  }
  const data = { title, date, day, duration, chunks, sourcePath: path };
  let content = source.replace(/^# .+\n+/, "").trim();
  content = wikiLinks(content, dates);
  // Keep the reference title while avoiding publication of the private Drive file URL.
  content = content.replace(/\[([^\]]+)\]\(https:\/\/drive\.google\.com\/file\/[^)]+\)/g, "$1");
  content = callouts(content);
  return dailyNoteFile(data, content);
}

try {
  await syncDailyNotes({ folder, output, convert, label: "daily English" });
} catch (error) {
  console.error(error.status ? "Unable to read H10sBrain with gh. Check authentication." : error.message);
  process.exitCode = 1;
}
