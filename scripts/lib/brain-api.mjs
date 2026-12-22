import { execFileSync } from "node:child_process";

export const repository = "cavalown/H10sBrain";
const token = process.env.H10SBRAIN_TOKEN;
export async function api(path, raw = false) {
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
