import { readFile, writeFile, mkdir, rename } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import {
  allowedPath,
  publicNote,
  blocks,
  assemble,
} from "./lib/cat-records.mjs";

const repository = "cavalown/H10sBrain";
const token = process.env.H10SBRAIN_TOKEN;
const target = new URL("../src/data/cats.generated.json", import.meta.url);
async function api(path, raw = false) {
  if (!token) {
    // Local use reuses gh's login. No credentials are written into source or browser code.
    return execFileSync(
      "gh",
      [
        "api",
        `repos/${repository}/${path}`,
        "-H",
        `Accept: ${raw ? "application/vnd.github.raw+json" : "application/vnd.github+json"}`,
      ],
      {
        encoding: "utf8",
        maxBuffer: 8 * 1024 * 1024,
        stdio: ["ignore", "pipe", "pipe"],
      },
    );
  }
  const response = await fetch(
    `https://api.github.com/repos/${repository}/${path}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: raw
          ? "application/vnd.github.raw+json"
          : "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
      signal: AbortSignal.timeout(30000),
    },
  );
  if (!response.ok)
    throw new Error(
      `H10sBrain read failed (${response.status}); check repository Contents: read access`,
    );
  return response.text();
}
try {
  const commit = JSON.parse(await api("commits/HEAD")).sha;
  const tree = JSON.parse(await api(`git/trees/${commit}?recursive=1`));
  if (tree.truncated)
    throw new Error("Source tree was truncated; refusing incomplete sync");
  const paths = tree.tree
    .filter((entry) => entry.type === "blob" && allowedPath(entry.path))
    .map((entry) => entry.path)
    .sort();
  const documents = [];
  for (const path of paths) {
    const markdown = publicNote(
      await api(
        `contents/${path.split("/").map(encodeURIComponent).join("/")}?ref=${commit}`,
        true,
      ),
    );
    blocks(markdown); // Validate tables before replacing the last good snapshot.
    documents.push({ path, markdown });
  }
  assemble(documents);
  let previous;
  try {
    previous = JSON.parse(await readFile(target, "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  if (JSON.stringify(previous?.documents) === JSON.stringify(documents)) {
    console.log(`Cat health notes unchanged (${documents.length} notes).`);
  } else {
    const snapshot = {
      repository,
      revision: commit,
      syncedAt: new Date().toISOString(),
      documents,
    };
    await mkdir(new URL("../src/data/", import.meta.url), { recursive: true });
    const temporary = `${fileURLToPath(target)}.tmp`;
    await writeFile(temporary, JSON.stringify(snapshot, null, 2) + "\n");
    await rename(temporary, target);
    console.log(
      `Synced ${documents.length} cat health notes. Raw reports excluded.`,
    );
  }
} catch (error) {
  // Avoid printing child-process output or request headers that might contain credentials.
  console.error(
    error.status
      ? "Unable to read H10sBrain with gh. Check gh authentication and repository access."
      : error.message,
  );
  process.exitCode = 1;
}
