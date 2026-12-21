import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  allowedPath,
  publicNote,
  blocks,
  tableCells,
  assemble,
} from "./lib/cat-records.mjs";

test("only approved health notes and future visits enter the website", () => {
  assert.ok(
    allowedPath(
      "我的寶貝貓咪們/健康紀錄/花花/就醫紀錄/2027-01-01 花花 複查.md",
    ),
  );
  for (const path of [
    "Resume/private.md",
    "我的寶貝貓咪們/花花.md",
    "我的寶貝貓咪們/健康紀錄/花花/原始報告/private.md",
    "我的寶貝貓咪們/健康紀錄/未知/未知健康總覽.md",
    ".obsidian/app.json",
  ])
    assert.equal(allowedPath(path), false);
});
test("Obsidian escaped table links preserve table alignment and original numeric strings", () => {
  assert.deepEqual(tableCells("| 6.10 | [[note\\|來源]] | <0.1 |"), [
    "6.10",
    "[[note|來源]]",
    "<0.1",
  ]);
  const [table] = blocks(
    "| 原始結果 | 來源 |\n| --- | --- |\n| 6.10 | [[note\\|來源]] |",
  );
  assert.deepEqual(table.rows, [["6.10", "[[note|來源]]"]]);
  assert.throws(() => blocks("| A | B |\n| --- | --- |\n| 1 |"));
});
test("medical record identifiers are excluded while hospital and lab values remain", () => {
  assert.equal(
    publicNote("醫院：宏力；病歷號 C263207；SAA 45.21 µg/mL"),
    "醫院：宏力；（個人識別資料已省略）；SAA 45.21 µg/mL",
  );
});
test("snapshot remains complete, valid and includes every source visit", () => {
  const snapshot = JSON.parse(
    readFileSync(new URL("../src/data/cats.generated.json", import.meta.url)),
  );
  assert.ok(snapshot.documents.every((doc) => allowedPath(doc.path)));
  for (const doc of snapshot.documents) blocks(doc.markdown);
  const cats = assemble(snapshot.documents);
  assert.equal(cats.length, 3);
  assert.equal(
    cats.reduce((sum, cat) => sum + cat.visits.length, 0),
    snapshot.documents.filter((doc) => doc.path.includes("/就醫紀錄/")).length,
  );
  assert.ok(cats.every((cat) => cat.overview && cat.trend));
});
