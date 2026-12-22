import { mkdir, readdir, readFile, writeFile, unlink } from "node:fs/promises";
import { api, repository } from "./brain-api.mjs";

const dailyFile = /^\d{4}-\d{2}-\d{2} .+\.md$/;

export function wikiLinks(content, dates) {
  return content.replace(/!?\[\[([^\]]+)\]\]/g, (_, target) => {
    const [name, label] = target.split(/\\?\|/);
    const referencedDate = name.split("/").at(-1).match(/^\d{4}-\d{2}-\d{2}/)?.[0];
    const display = label ?? name.split("/").at(-1);
    return referencedDate && dates.has(referencedDate) ? `[${display}](../${referencedDate}/)` : display;
  });
}

export function dailyNoteFile(data, content) {
  return { name: `${data.date}.md`, content: `---\n${Object.entries(data).map(([key, val]) => `${key}: ${JSON.stringify(val)}`).join("\n")}\n---\n\n${content}\n` };
}

export async function syncDailyNotes({ folder, output, convert, label }) {
  const revision = JSON.parse(await api("commits/HEAD")).sha;
  const tree = JSON.parse(await api(`git/trees/${revision}?recursive=1`));
  if (tree.truncated) throw new Error("Source tree truncated");
  const paths = tree.tree.filter(entry => entry.type === "blob" && entry.path.startsWith(folder) && dailyFile.test(entry.path.slice(folder.length))).map(entry => entry.path).sort();
  if (!paths.length) throw new Error("No matching daily notes found");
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
  console.log(`Synced ${notes.length} ${label} lessons from ${repository}.`);
}
