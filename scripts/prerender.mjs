#!/usr/bin/env node
/* =====================================================================
 *  prerender.mjs — データを静的 HTML に焼き込む
 *
 *  なぜ要るか（2026-12-16）
 *  このサイトの本文（逆引き 106 件・講座・更新）は js/data*.js にあり、
 *  ブラウザが main.js / guide.js などで innerHTML に流し込んでいた
 *  そのため配信される HTML の本文は全ページ合わせて数千字しかなく、
 *  2026-12-12 に AdSense が「有用性の低いコンテンツ」で審査を通さなかった
 *  Search Console から見ても、本文の無い器が5枚あるだけに見える
 *
 *  何をするか
 *  ビルド時にデータを読み、各ページの器（#cards など）の中へ本文を書き込む
 *  クライアント側は今までどおり innerHTML で置き換えるので二重描画にならない
 *  出す中身は利用者が見るものと同じ　クローラ向けに別物を見せてはいない
 *
 *  使い方
 *    node scripts/prerender.mjs          焼き込む
 *    node scripts/prerender.mjs --check  焼き込み済みかを見るだけ（CI 用）
 *
 *  何度走らせても同じ結果になる（マーカーの間を入れ替えるだけ）
 * ===================================================================== */

import { readFileSync, writeFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = join(ROOT, "site");

const START = "<!--prerender:start-->";
const END = "<!--prerender:end-->";

const CHECK_ONLY = process.argv.includes("--check");

/* ---------- データの読み込み ---------- */

/**
 * site/js/data*.js は `window.X = [...]` を並べただけのファイル
 * DOM を触らないので、window だけ用意した隔離文脈でそのまま評価できる
 */
function loadData(files) {
  const sandbox = { window: {}, console };
  sandbox.globalThis = sandbox;
  const ctx = createContext(sandbox);
  for (const f of files) {
    const src = readFileSync(join(SITE, "js", f), "utf8");
    runInContext(src, ctx, { filename: f });
  }
  return sandbox.window;
}

const W = loadData([
  "data.js",
  "data-custom.js",
  "data-academy.js",
  "data-updates.js",
  "data-changelog-ja.js",
]);

const CATEGORIES = W.CCF_CATEGORIES ?? [];
const SOURCES = W.CCF_SOURCES ?? [];
const ENTRIES = [...(W.CCF_ENTRIES ?? []), ...(W.CCF_CUSTOM_ENTRIES ?? [])];
const ACADEMY = W.CCF_ACADEMY ?? [];
const UPDATES = W.CCF_UPDATES ?? [];
const CHANGELOG_JA = W.CCF_CHANGELOG_JA ?? {};

/* ---------- 下ごしらえ ---------- */

const esc = (v) =>
  String(v == null ? "" : v).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );

const TYPE_LABELS = {
  cli: "CLI",
  command: "コマンド",
  feature: "機能",
  tool: "ツール",
  setting: "設定",
  integration: "連携",
  removed: "廃止",
};

const sourceName = (id) => SOURCES.find((s) => s.id === id)?.name ?? id;

/** そのカテゴリのエントリを priority 順で */
const byCategory = (id) =>
  ENTRIES.filter((e) => e.category === id).sort((a, b) => (a.priority || 0) - (b.priority || 0));

const list = (items, tag, cls) =>
  items?.length
    ? `<${tag} class="${cls}">${items.map((x) => `<li>${esc(x)}</li>`).join("")}</${tag}>`
    : "";

/* ---------- 器ごとの描画 ---------- */

/** 逆引きトップの一覧　JS が差し替えるまでのあいだ、本文そのものを置いておく */
function renderCards() {
  return ENTRIES.map((e) => {
    const badge = `<span class="badge${e.type === "removed" ? " is-removed" : ""}">${esc(
      TYPE_LABELS[e.type] || e.type,
    )}</span>`;
    const cmds = (e.commands ?? [])
      .slice(0, 3)
      .map((c) => `<span class="command-chip">${esc(c)}</span>`)
      .join("");
    return (
      `<li class="feature-card" data-id="${esc(e.id)}">` +
      `<div class="card-top"><h3 class="want">${esc(e.want)}</h3>` +
      `<div class="card-top-right">${badge}</div></div>` +
      `<div class="feature"><div class="feature-label">Use</div>` +
      `<div class="feature-name">${esc(e.feature)}</div></div>` +
      `<p class="summary">${esc(e.summary)}</p>` +
      `<div class="commands">${cmds}</div>` +
      `<div class="card-footer"><span class="source-chip">${esc(sourceName(e.source))}</span>` +
      `<a class="detail-cue" href="/guide.html#${esc(e.id)}">詳しい手順</a></div>` +
      `</li>`
    );
  }).join("");
}

/** トップのカテゴリ一覧　クローラには通読ページの各節への内部リンクになる */
function renderCategoryNav() {
  return CATEGORIES.map((c) => {
    const n = byCategory(c.id).length;
    if (!n) return "";
    return (
      `<a class="cat-link" href="/guide.html#sec-${esc(c.id)}">` +
      `<span class="material-icons-outlined" aria-hidden="true">${esc(c.icon)}</span>` +
      `<span>${esc(c.name)}</span><span class="count">${n}</span></a>`
    );
  }).join("");
}

/** 通読ページ　ここが一番の本体　全エントリの手順と注意まで出す（guide.js と同じ組み立て） */
function renderGuideNav() {
  return CATEGORIES.map((c) => {
    const n = byCategory(c.id).length;
    if (!n) return "";
    return (
      `<a class="cat-link" href="#sec-${esc(c.id)}">` +
      `<span class="material-icons-outlined" aria-hidden="true">${esc(c.icon)}</span>` +
      `<span>${esc(c.name)}</span><span class="count">${n}</span></a>`
    );
  }).join("");
}

function renderGuideBody() {
  return CATEGORIES.map((c) => {
    const items = byCategory(c.id);
    if (!items.length) return "";
    const body = items
      .map((e) => {
        const cmds = (e.commands ?? [])
          .map((x) => `<code class="g-cmd">${esc(x)}</code>`)
          .join("");
        const detail = list(e.steps, "ol", "g-steps") + list(e.notes, "ul", "g-notes");
        return (
          `<article class="g-item" id="${esc(e.id)}">` +
          `<div class="g-item-head"><h3>${esc(e.want)}</h3>` +
          `<span class="g-feature">${esc(e.feature)}</span></div>` +
          `<p class="g-summary">${esc(e.summary)}</p>` +
          (cmds ? `<div class="g-cmds">${cmds}</div>` : "") +
          (detail ? `<div class="g-detail">${detail}</div>` : "") +
          `</article>`
        );
      })
      .join("");
    return (
      `<section class="guide-section" id="sec-${esc(c.id)}">` +
      `<div class="guide-sec-head"><span class="material-icons-outlined" aria-hidden="true">${esc(
        c.icon,
      )}</span>` +
      `<div><h2>${esc(c.name)}</h2><p>${esc(c.description)}</p></div></div>` +
      body +
      `</section>`
    );
  }).join("");
}

/** 更新ハイライト */
/**
 * 公式 CHANGELOG の各版の要点（手書きの日本語）
 * 2026-12-25 追加　それまでこの器は空のまま配られ、英語原文 711 項目を JS が流し込んでいた
 * site/js/updates.js の描き方と同じ形にしてある（reveal は付けない　JS が動かない相手にも見えるように）
 */
function renderChangelogJa() {
  return (CHANGELOG_JA.versions ?? [])
    .map((v, vi) => {
      const points = (v.points ?? [])
        .map((t) => `<li><span class="cl-text">${esc(t)}</span></li>`)
        .join("");
      return (
        `<details class="cl-ver"${vi === 0 ? " open" : ""}>` +
        `<summary><span class="cl-ver-n">v${esc(v.version)}</span>` +
        `<span class="cl-ver-c">${esc(v.breakdown ?? `${v.items ?? 0} 件`)}</span></summary>` +
        `<p class="cl-headline">${esc(v.headline)}</p>` +
        `<ul class="cl-items">${points}</ul></details>`
      );
    })
    .join("");
}

function renderUpdates() {
  return UPDATES.map((u) => {
    const links = (u.links ?? [])
      .map(
        (l) =>
          `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.name)} ↗</a>`,
      )
      .join("");
    return (
      `<article class="upd-item">` +
      `<div class="upd-head"><span class="upd-period">${esc(u.period)}</span>` +
      `<span class="upd-tag">${esc(u.tag)}</span></div>` +
      `<h3 class="upd-title">${esc(u.title)}</h3>` +
      `<p class="upd-summary">${esc(u.summary)}</p>` +
      (links ? `<p class="upd-links">${links}</p>` : "") +
      `</article>`
    );
  }).join("");
}

/**
 * 講座の全レッスン　クラス名は通読ページ（guide）のものに合わせる
 * style.css は1枚を全ページで共有しているので、そのまま体裁が付く
 */
function renderLessons() {
  return ACADEMY.map((c) => {
    const lessons = (c.lessons ?? [])
      .map((l) => {
        const cmds = (l.commands ?? [])
          .map((x) => `<code class="g-cmd">${esc(x)}</code>`)
          .join("");
        return (
          `<article class="g-item" id="all-${esc(l.id)}">` +
          `<div class="g-item-head"><h3>${esc(l.title)}</h3></div>` +
          `<p class="g-summary">${esc(l.summary)}</p>` +
          `<p class="g-body">${esc(l.body)}</p>` +
          (cmds ? `<div class="g-cmds">${cmds}</div>` : "") +
          (l.points?.length ? `<div class="g-detail">${list(l.points, "ul", "g-notes")}</div>` : "") +
          `</article>`
        );
      })
      .join("");
    return (
      `<section class="guide-section" id="all-${esc(c.id)}">` +
      `<div class="guide-sec-head"><div><h2>${esc(c.title)}</h2>` +
      `<p>${esc(c.subtitle)}　${esc(c.level)}　約 ${esc(c.minutes)} 分</p></div></div>` +
      lessons +
      `</section>`
    );
  }).join("");
}

/* ---------- 書き戻し ---------- */

/**
 * id で器を見つけて、その中身をマーカーごと入れ替える
 * 器が入れ子の同じタグを含むことがあるので、閉じタグ探しはせずマーカーで挟む
 */
function inject(html, id, content, where) {
  const open = new RegExp(`<(\\w+)([^>]*\\bid="${id}"[^>]*)>`);
  const m = html.match(open);
  if (!m) throw new Error(`器が見つからない: #${id}（${where}）`);

  const block = `${START}${content}${END}`;
  const head = m.index + m[0].length;
  const s = html.indexOf(START, head);
  const e = html.indexOf(END, head);
  if (s !== -1 && e !== -1 && s < e) {
    // 焼き込み済み　マーカーの間だけ入れ替える
    return html.slice(0, s) + block + html.slice(e + END.length);
  }
  return html.slice(0, head) + block + html.slice(head);
}

const PLAN = [
  { file: "index.html", parts: [["categoryNav", renderCategoryNav], ["cards", renderCards]] },
  { file: "guide.html", parts: [["guideNav", renderGuideNav], ["guideBody", renderGuideBody]] },
  { file: "updates.html", parts: [["updList", renderUpdates], ["changelogList", renderChangelogJa]] },
  // 講座は JS が #lessonView を「1レッスンずつ」に差し替えるので、そこへ焼いても消える
  // JS が触らない通し読みの節（#academyAllBody）へ入れる
  { file: "academy.html", parts: [["academyAllBody", renderLessons]] },
];

const textLen = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, "")
    .length;

let failed = false;
for (const { file, parts } of PLAN) {
  const path = join(SITE, file);
  const before = readFileSync(path, "utf8");
  let html = before;
  for (const [id, render] of parts) html = inject(html, id, render(), file);

  if (CHECK_ONLY) {
    if (html !== before) {
      console.error(`焼き込みが古い: ${file}　node scripts/prerender.mjs を走らせる`);
      failed = true;
    } else {
      console.log(`${file}  焼き込み済み（本文 ${textLen(html).toLocaleString()} 字）`);
    }
    continue;
  }

  if (html === before) {
    console.log(`${file}  変更なし（本文 ${textLen(html).toLocaleString()} 字）`);
  } else {
    writeFileSync(path, html);
    console.log(
      `${file}  本文 ${textLen(before).toLocaleString()} 字 → ${textLen(html).toLocaleString()} 字`,
    );
  }
}

console.log(
  `逆引き ${ENTRIES.length} 件 ／ 講座 ${ACADEMY.length} コース ／ 更新 ${UPDATES.length} 件`,
);
if (failed) process.exit(1);
