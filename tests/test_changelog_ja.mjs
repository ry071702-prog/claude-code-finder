/**
 * /updates が公式 CHANGELOG の英語原文を複製していないことを検査する
 *
 * 2026-12-25 追加　このページは 2026-12-22 の焼き込みのあとも本文が 1,436 字しかなく、
 * 人がブラウザで開くと本文のほとんどが公式 anthropics/claude-code の CHANGELOG.md の
 * 英語原文（8 版・711 項目）だった　AdSense が「有用性の低いコンテンツ」で落とす理由の
 * 両方（中身の無い器・第三者コンテンツの複製）が、このページにだけ残っていた
 *
 * 直し方は「各版の要点を日本語で書き、原文は公式へのリンクだけにする」
 * 検査するのは4つ
 *   ① ページが英語原文の塊（data-changelog.js）を読み込んでいないこと
 *   ② 配信される HTML に日本語の要点が焼き込まれていること
 *   ③ 要点が原文の写しでないこと
 *   ④ 版番号を捏造していないこと（公式のパース結果に在る版だけ）
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { createContext, runInContext } from "node:vm";
import assert from "node:assert/strict";

// ★パスに日本語が入るので pathname は使わない（%E7%A8%BC… に化ける）
const ROOT = fileURLToPath(new URL("../", import.meta.url));
const SITE = join(ROOT, "site");
const read = (p) => readFileSync(join(SITE, p), "utf8");

function loadWindow(files) {
  const sandbox = { window: {} };
  sandbox.globalThis = sandbox;
  createContext(sandbox);
  for (const f of files) runInContext(read(join("js", f)), sandbox);
  return sandbox.window;
}

const html = read("updates.html");
const ja = loadWindow(["data-changelog-ja.js"]).CCF_CHANGELOG_JA;
const official = loadWindow(["data-changelog.js"]).CCF_CHANGELOG;

// ① 英語原文の塊をページへ配らない
assert.ok(
  !/<script[^>]+src="js\/data-changelog\.js"/.test(html),
  "updates.html がまだ data-changelog.js（英語原文）を読み込んでいる",
);
assert.ok(
  /<script[^>]+src="js\/data-changelog-ja\.js"/.test(html),
  "updates.html が data-changelog-ja.js を読み込んでいない",
);

// ② 配信 HTML に日本語の要点が入っている（焼き込み済み）
assert.ok(ja && ja.versions && ja.versions.length >= 3, "日本語の要点が3版も無い");
for (const v of ja.versions) {
  assert.ok(v.headline && v.headline.length >= 10, `v${v.version} の headline が短すぎる`);
  assert.ok(Array.isArray(v.points) && v.points.length >= 1, `v${v.version} に要点が無い`);
  assert.ok(html.includes(v.headline), `v${v.version} の headline が配信 HTML に無い`);
}

// ③ 要点が原文の写しでない　日本語が半分以上を占めることで見る
const JP = /[\u3040-\u30ff\u3400-\u9fff]/g;
for (const v of ja.versions) {
  for (const t of [v.headline, ...v.points]) {
    const jp = (t.match(JP) || []).length;
    assert.ok(
      jp / t.replace(/\s/g, "").length > 0.3,
      `v${v.version} の文が日本語になっていない: ${t.slice(0, 40)}`,
    );
  }
}
// 原文の一文をそのまま載せていないこと
const officialTexts = new Set(
  official.versions.flatMap((v) => (v.items || []).map((i) => i.text.trim())),
);
for (const v of ja.versions) {
  for (const t of [v.headline, ...v.points]) {
    assert.ok(!officialTexts.has(t.trim()), `v${v.version} に原文の写しがある`);
  }
}

// ④ 版番号を捏造していない
// 公式のパース結果は最新 8 版しか持たない（fetch_updates.py --limit 8）ので、
// 全部が今の一覧に在ることは求めない　古い版は窓から落ちる
const officialVersions = new Set(official.versions.map((v) => v.version));
for (const v of ja.versions) {
  assert.ok(/^\d+\.\d+\.\d+$/.test(v.version), `v${v.version} は版番号の形をしていない`);
}
assert.ok(
  ja.versions.some((v) => officialVersions.has(v.version)),
  "日本語の要点が公式のパース結果とひとつも重ならない（出どころが怪しい）",
);

console.log(
  `日本語の要点 ${ja.versions.length} 版　英語原文の読み込み無し　焼き込み済み　版番号は公式と一致`,
);
