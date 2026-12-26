#!/usr/bin/env node
/** 文字と部品のコントラストが下限を割っていないかの検査（依存なし）
 *
 *  下限: 文字 4.5:1 ／ 大きな見出し・アイコン・押せるものの枠・フォーカスの輪 3:1
 *  site/css/style.css のトークンをライトとダークの両方で読み、使っている組をすべて計算する
 *
 *  node tests/test_contrast.mjs          … 検査
 *  node tests/test_contrast.mjs --table  … 全組の比を Markdown の表で出す
 */
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../site/css/style.css", import.meta.url), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

function tokens(selector) {
  const start = css.indexOf(selector + "{");
  if (start < 0) throw new Error(`${selector} が見つからない`);
  const body = css.slice(start + selector.length + 1, css.indexOf("}", start));
  return Object.fromEntries([...body.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
}
const light = tokens(":root");
const themes = { ライト: light, ダーク: { ...light, ...tokens(':root[data-theme="dark"]') } };

function rgb(value, theme) {
  const ref = value.match(/^var\(--([\w-]+)\)$/);
  if (ref) return rgb(theme[ref[1]], theme);
  if (theme[value]) return rgb(theme[value], theme);
  let hex = value.replace(/^#/, "");
  if (hex.length === 3) hex = [...hex].map((c) => c + c).join("");
  if (!/^[0-9a-f]{6}$/i.test(hex)) throw new Error(`色として読めない: ${value}`);
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
}
const mix = (a, b, ratio) => a.map((v, i) => v * ratio + b[i] * (1 - ratio));
function luminance(c) {
  const [r, g, b] = c.map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const PAGE = ["bg", "bg-tint", "surface", "surface2"];
const ALL = [...PAGE, "surface3", "accent-soft"];
/** [用途, 前景, 背景の一覧, 下限, 対象テーマ（省略時は両方）] */
const PAIRS = [
  ["見出し", "ink", ALL, 4.5],
  ["本文", "text", ALL, 4.5],
  ["補足の文字", "text2", ALL, 4.5],
  ["薄い文字", "text3", ALL, 4.5],
  ["赤土色の文字", "accent-text", ALL, 4.5],
  ["機能名の文字", "accent2", [...PAGE, "accent-soft"], 4.5],
  ["塗りの上の文字", "on-accent", ["accent-fill", "accent2"], 4.5],
  ["反転した文字", "bg", ["ink"], 4.5],
  ["お気に入りの文字", "gold", ALL, 4.5],
  ["選択中のお気に入り", "#3a2c07", ["#e0a92e"], 4.5],
  ["完了の文字", "ok", ["surface"], 4.5],
  ["完了の塗りの文字", "#fff", ["ok-fill"], 4.5],
  ["Skill バッジ", "#1a120c", ["accent"], 4.5, "ダーク"],
  ["回転する見出し（大）", "accent2", ["accent-line"], 3],
  ["アイコン・印・線", "accent", ALL, 3],
  ["押せるものの枠", "control", PAGE, 3],
  ["フォーカスの輪", "focus", ALL, 3],
  ["塗りボタンの面", "accent-fill", PAGE, 3],
];
// 更新ページの種別ラベル（文字色はライトが白・ダークが --on-accent）
for (const [name, dark] of [["ライト", false], ["ダーク", true]]) {
  for (const kind of ["add", "fix", "chg", "imp", "oth"]) {
    const find = (prefix) => css.match(new RegExp(`(?:^|[}\\n])${prefix}\\.cl-${kind}\\{background:([^}]+)\\}`))?.[1];
    const bg = (dark && find(':root\\[data-theme="dark"\\] ')) || find("");
    if (!bg) throw new Error(`.cl-${kind} の背景が見つからない`);
    PAIRS.push([`種別ラベル ${kind}`, dark ? "on-accent" : "#fff", [bg], 4.5, name]);
  }
}

const rows = [];
for (const [name, theme] of Object.entries(themes)) {
  for (const [use, fg, bgs, min, only] of PAIRS) {
    if (only && only !== name) continue;
    for (const bg of bgs) rows.push({ name, use, fg, bg, min, value: ratio(rgb(fg, theme), rgb(bg, theme)) });
  }
  // コピーボタン: 反転した帯（--ink）の上に --bg を 12%（ホバー 24%）重ねた面
  const ink = rgb("ink", theme), paper = rgb("bg", theme);
  rows.push({ name, use: "コピーのアイコン", fg: "bg", bg: "ink + bg 24%", min: 3, value: ratio(paper, mix(paper, ink, 0.24)) });
  rows.push({ name, use: "コピーボタンの枠", fg: "bg 60%", bg: "ink", min: 3, value: ratio(mix(paper, ink, 0.6), ink) });
  rows.push({ name, use: "トーストの補足", fg: "bg 72%", bg: "ink", min: 4.5, value: ratio(mix(paper, ink, 0.72), ink) });
}

if (process.argv.includes("--table")) {
  console.log("| テーマ | 用途 | 前景 | 背景 | 比 | 下限 |\n|---|---|---|---|---|---|");
  for (const r of rows) console.log(`| ${r.name} | ${r.use} | ${r.fg} | ${r.bg} | ${r.value.toFixed(2)} | ${r.min} |`);
}

const failures = rows.filter((r) => r.value < r.min).map((r) => `${r.name} ${r.use}: ${r.fg} / ${r.bg} = ${r.value.toFixed(2)}（下限 ${r.min}）`);

// --accent は 4.5:1 に届かないので、文字に使えるのはアイコンと大きな飾りの規則だけ
const ICON_ONLY = /material-icons-outlined$|^\.bento-ic$|^\.hero-arrow$|::before$/;
for (const [, selector, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  if (!/(?:^|;)\s*color:var\(--accent\)/.test(body)) continue;
  if (!ICON_ONLY.test(selector.trim())) failures.push(`${selector.trim()} が文字に --accent を使っている（--accent-text を使う）`);
}

if (failures.length) {
  console.error(failures.map((f) => "NG   " + f).join("\n"));
  process.exit(1);
}
console.log(`コントラスト ${rows.length} 組（ライトとダーク）　すべて下限以上`);
