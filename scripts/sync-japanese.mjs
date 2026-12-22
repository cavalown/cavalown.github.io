import { mkdir, readdir, readFile, writeFile, unlink } from "node:fs/promises";
import { api, repository } from "./lib/brain-api.mjs";

const folder = "日本語/每日一句/";
const output = new URL("../src/content/dailyJapanese/", import.meta.url);
const dailyFile = /^\d{4}-\d{2}-\d{2} .+\.md$/;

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
  content = content.replace(/!?\[\[([^\]]+)\]\]/g, (_, target) => {
    const [name, label] = target.split(/\\?\|/);
    const referencedDate = name.split("/").at(-1).match(/^\d{4}-\d{2}-\d{2}/)?.[0];
    const display = label ?? name.split("/").at(-1);
    return referencedDate && dates.has(referencedDate) ? `[${display}](../${referencedDate}/)` : display;
  });
  content = content.replace(/^### 解答\s*\n([\s\S]*?)(?=\n## |\n### |(?![\s\S]))/m, (_, answer) => `<details class="lesson-answers">\n<summary>查看解答</summary>\n\n${answer.trim()}\n\n</details>\n`);
  return { name: `${date}.md`, content: `---\n${Object.entries(data).map(([key, val]) => `${key}: ${JSON.stringify(val)}`).join("\n")}\n---\n\n${content}\n` };
}

try {
  const revision = JSON.parse(await api("commits/HEAD")).sha;
  const tree = JSON.parse(await api(`git/trees/${revision}?recursive=1`));
  if (tree.truncated) throw new Error("Source tree truncated");
  const paths = tree.tree.filter(entry => entry.type === "blob" && entry.path.startsWith(folder) && dailyFile.test(entry.path.slice(folder.length))).map(entry => entry.path).sort();
  if (!paths.length) throw new Error("No daily Japanese notes found");
  const dates = new Set(paths.map(path => path.slice(folder.length, folder.length + 10)));
  if (dates.size !== paths.length) throw new Error("Duplicate daily lesson dates");
  const notes = [];
  for (const path of paths) {
    const markdown = await api(`contents/${path.split("/").map(encodeURIComponent).join("/")}?ref=${revision}`, true);
    notes.push(convert(markdown, path, dates));
  }
  await mkdir(output, { recursive: true });
  const previous = await readdir(output);
  for (const note of notes) {
    const target = new URL(note.name, output);
    let existing;
    try { existing = await readFile(target, "utf8"); } catch (error) { if (error.code !== "ENOENT") throw error; }
    if (existing !== note.content) await writeFile(target, note.content);
  }
  for (const file of previous) {
    if (/^\d{4}-\d{2}-\d{2}\.md$/.test(file) && !notes.some(note => note.name === file)) await unlink(new URL(file, output));
  }
  console.log(`Synced ${notes.length} daily Japanese lessons from ${repository}.`);
} catch (error) {
  console.error(error.status ? "Unable to read H10sBrain with gh. Check authentication." : error.message);
  process.exitCode = 1;
}
