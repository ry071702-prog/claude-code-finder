/**
 * サイトマップと robots メタの食い違いを見つける
 *
 * 2026-12-24 追加　/updates を検索の対象から外すときに、noindex を入れただけで
 * サイトマップに残すと、Google に「載せろと言いながら載せるなと言う」状態になる
 * Search Console はこれを「サイトマップ内のページがインデックスに登録されない」
 * として警告する（leonardo-labo.com で 12/20 に実際に出た）
 * 片方だけ直す事故をここで止める
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

// ★パスに日本語が入るので pathname は使わない（%E7%A8%BC… に化ける）
const SITE = fileURLToPath(new URL("../site/", import.meta.url));
const BASE = "https://claude-code-finder.pages.dev";

/** サイトマップの URL を、site/ の中のファイル名へ直す */
const fileOf = (loc) => {
  const path = loc.replace(BASE, "").replace(/^\//, "");
  return path === "" ? "index.html" : `${path}.html`;
};

const isNoindex = (file) =>
  /<meta\s+name="robots"\s+content="[^"]*noindex/i.test(
    readFileSync(join(SITE, file), "utf8"),
  );

const sitemap = readFileSync(join(SITE, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

assert.ok(locs.length > 0, "サイトマップが空");

// ① サイトマップに載っているページは noindex であってはならない
for (const loc of locs) {
  const file = fileOf(loc);
  assert.ok(
    !isNoindex(file),
    `${file} は noindex なのにサイトマップに載っている（${loc}）`,
  );
}

// ② index のページはサイトマップに載っていなければならない（404 は除く）
const pages = readdirSync(SITE).filter(
  (f) => f.endsWith(".html") && f !== "404.html",
);
for (const file of pages) {
  if (isNoindex(file)) continue;
  const want =
    file === "index.html" ? `${BASE}/` : `${BASE}/${file.replace(/\.html$/, "")}`;
  assert.ok(
    locs.includes(want),
    `${file} は index なのにサイトマップに無い（${want}）`,
  );
}

console.log(`サイトマップ ${locs.length} 件・ページ ${pages.length} 枚　食い違いなし`);
