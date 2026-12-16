/* =====================================================================
 *  test_prerender.mjs — 本文が静的 HTML に入っているか
 *
 *  なぜ要るか（2026-12-16）
 *  本文は js/data*.js にあり、ブラウザが innerHTML で流し込む作りだった
 *  配信される HTML の本文は4ページ合わせて 1,845 字しかなく、
 *  2026-12-12 に AdSense が「有用性の低いコンテンツ」で審査を通さなかった
 *  scripts/prerender.mjs で焼き込むようにしたので、それが外れたら落とす
 *
 *  SITE_DIR を渡すと別のフォルダを検査する（焼き込み前の退避と比べるとき用）
 *    SITE_DIR=/path/to/old node tests/test_prerender.mjs
 * ===================================================================== */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = process.env.SITE_DIR || join(ROOT, "site");

let pass = 0;
let fail = 0;

function ok(cond, label) {
  if (cond) {
    pass++;
    console.log("ok   " + label);
  } else {
    fail++;
    console.error("NG   " + label);
  }
}

const read = (f) => readFileSync(join(SITE, f), "utf8");

/** script を除いたうえでタグを外した本文の字数 */
const textLen = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, "").length;

/* ---------- ページごとの本文の下限 ----------
 * 焼き込み前は index 1,086 / guide 225 / updates 381 / academy 209 字だった
 * 下限はそのときの実測の数倍に置く　データが減れば落ちるので気づける */
const FLOORS = [
  ["index.html", 8000],
  ["guide.html", 10000],
  ["updates.html", 1200],
  ["academy.html", 6000],
];

for (const [file, floor] of FLOORS) {
  const n = textLen(read(file));
  ok(n >= floor, `${file} の本文が ${floor.toLocaleString()} 字以上（実測 ${n.toLocaleString()} 字）`);
}

/* ---------- 本文そのものが入っているか ----------
 * データ側の文面を直接探す　器だけ在って中身が空、を弾く */
ok(
  read("guide.html").includes("プロジェクトのフォルダに入って claude と打つと"),
  "guide.html に逆引きの本文（summary）が入っている",
);
ok(
  read("guide.html").includes("初回はブラウザまたはコンソールでログインを済ませる"),
  "guide.html に手順（steps）まで入っている",
);
ok(
  read("index.html").includes("プロジェクトのフォルダに入って claude と打つと"),
  "index.html に逆引きの本文が入っている",
);
ok(
  read("academy.html").includes("ターミナルで動く AI コーディングエージェント"),
  "academy.html に講座の本文が入っている",
);
ok(read("updates.html").includes("エージェントの並列・チーム実行が充実"), "updates.html に更新の見出しが入っている");

/* ---------- 焼き込みの印が壊れていないか ---------- */
for (const [file] of FLOORS) {
  const html = read(file);
  const s = (html.match(/<!--prerender:start-->/g) || []).length;
  const e = (html.match(/<!--prerender:end-->/g) || []).length;
  ok(s > 0 && s === e, `${file} の焼き込みの印が対になっている（start ${s} / end ${e}）`);
}

/* ---------- JS が上書きする器へ焼いていないか ----------
 * academy.js は #lessonView を「1レッスンずつ」に差し替えるので、
 * そこへ焼いても利用者にもクローラにも残らない　#academyAllBody に入れる */
ok(
  !/id="lessonView"[^>]*>\s*<!--prerender:start-->/.test(read("academy.html")),
  "academy.html は #lessonView へ焼き込んでいない（JS が消すため）",
);
ok(read("academy.html").includes('id="academyAllBody"'), "academy.html に通し読みの器がある");

console.log(`\n${pass}/${pass + fail} passed`);
if (fail) process.exit(1);
