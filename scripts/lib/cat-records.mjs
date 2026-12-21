export const cats = [
  { id: "huahua", name: "花花" },
  { id: "liuding", name: "柳丁" },
  { id: "juzi", name: "橘子" },
];
export const healthRoot = "我的寶貝貓咪們/健康紀錄/";

export function allowedPath(path) {
  return cats.some(({ name }) => {
    const root = `${healthRoot}${name}/`;
    return (
      path === `${root}${name}健康總覽.md` ||
      path === `${root}${name}檢驗趨勢.md` ||
      (path.startsWith(`${root}就醫紀錄/`) && path.endsWith(".md"))
    );
  });
}

// Only these notes are published. Raw reports and medical record identifiers stay in the vault.
export function publicNote(markdown) {
  return markdown.replace(
    /(?:病歷號|病歷編號|飼主姓名|飼主電話|飼主地址)[：: ]+[^；;，,。\n]+/g,
    "（個人識別資料已省略）",
  );
}

export function tableCells(line) {
  return line
    .trim()
    .replace(/^\||\|$/g, "")
    .split(/(?<!\\)\|/)
    .map((cell) => cell.trim().replace(/\\\|/g, "|"));
}

/** @returns {Array<{type: "table", headers: string[], rows: string[][]} | {type: "heading" | "paragraph" | "item", text: string}>} */
export function blocks(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  /** @type {Array<{type: "table", headers: string[], rows: string[][]} | {type: "heading" | "paragraph" | "item", text: string}>} */
  const result = [];
  let fence = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith("```")) {
      fence = !fence;
      continue;
    }
    if (fence || !line || /^# /.test(line)) continue;
    if (
      line.startsWith("|") &&
      /^\|?\s*:?-{3,}/.test(lines[i + 1]?.trim() ?? "")
    ) {
      const headers = tableCells(line);
      const rows = [];
      i += 2;
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const cells = tableCells(lines[i]);
        if (cells.length !== headers.length)
          throw new Error(
            `Markdown table has ${cells.length} cells; expected ${headers.length}`,
          );
        rows.push(cells);
        i++;
      }
      i--;
      result.push({ type: "table", headers, rows });
    } else if (/^#{2,6} /.test(line)) {
      result.push({ type: "heading", text: line.replace(/^#+ /, "") });
    } else if (/^[-*] /.test(line) || /^\d+\. /.test(line)) {
      result.push({ type: "item", text: line.replace(/^(?:[-*]|\d+\.) /, "") });
    } else {
      result.push({ type: "paragraph", text: line });
    }
  }
  return result;
}

export function plain(text) {
  return text
    .replace(/!?\[\[([^\]]+)\]\]/g, (_, target) =>
      target.split(/\\?\|/).at(-1).split("/").at(-1),
    )
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*|`/g, "");
}

export function summaryValue(markdown, label) {
  return (
    markdown
      .split("\n")
      .find((line) => line.startsWith(`- ${label}：`))
      ?.split("：")
      .slice(1)
      .join("：") ?? "尚未提供"
  );
}

export function assemble(documents) {
  return cats.map((cat) => {
    const root = `${healthRoot}${cat.name}/`;
    const overview = documents.find(
      (doc) => doc.path === `${root}${cat.name}健康總覽.md`,
    );
    const trend = documents.find(
      (doc) => doc.path === `${root}${cat.name}檢驗趨勢.md`,
    );
    if (!overview || !trend)
      throw new Error(`Missing required health notes for ${cat.name}`);
    const visits = documents
      .filter((doc) => doc.path.startsWith(`${root}就醫紀錄/`))
      .map((doc) => ({
        ...doc,
        title:
          doc.markdown.match(/^# (.+)/m)?.[1] ?? doc.path.split("/").at(-1),
        date:
          doc.path
            .split("/")
            .at(-1)
            .match(/^\d{4}-\d{2}-\d{2}/)?.[0] ?? null,
      }))
      .sort(
        (a, b) =>
          (b.date ?? "").localeCompare(a.date ?? "") ||
          a.path.localeCompare(b.path),
      );
    return { ...cat, overview, trend, visits };
  });
}
