/* sponsors.js が本棚と広告枠の HTML を組むときに、値をエスケープしているかを見る
 *
 * 入力は本人が書く site/js/data-sponsors.js だけなので今すぐ悪用される口ではないが、
 * ほかの4ファイル (main.js / academy.js / updates.js / guide.js) は全部エスケープを
 * 通しているので、同じ作りに揃える。設定を書き間違えたときに表示が壊れる事故も防ぐ。
 */
import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import assert from "node:assert";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = readFileSync(join(ROOT, "site", "js", "sponsors.js"), "utf8");

// sponsors.js が触る DOM だけを持つ最小の替え玉
function runSponsors(config, items) {
  const node = () => ({ innerHTML: "", className: "", hidden: false, children: [],
                        textContent: "", appendChild(c){ this.children.push(c); } });
  const grid = node(), fine = node(), head = node();
  const section = Object.assign(node(), {
    querySelector: (sel) => (sel === ".bento-explore" ? grid : sel === ".shelf-fine" ? fine : null),
  });
  const sandbox = {
    SPONSOR_CONFIG: config,
    SHELF_ITEMS: items,
    window: {},                      // requestIdleCallback を持たせない → setTimeout 側へ
    document: { getElementById: (id) => (id === "shelf" ? section : null),
                createElement: () => node(), head },
    addEventListener(){}, setTimeout(){}, URL, URLSearchParams, console,
  };
  sandbox.globalThis = sandbox;
  createContext(sandbox);
  runInContext(SRC, sandbox);
  return { section, grid, fine };
}

const HOSTILE = '"><img src=x onerror=alert(1)>';
let fails = 0;
const check = (name, fn) => {
  try { fn(); console.log(`  ok   ${name}`); }
  catch (e) { fails++; console.log(`  NG   ${name}\n       ${e.message}`); }
};

console.log("本棚 (SHELF_ITEMS)");
{
  const { grid } = runSponsors({ AMAZON_TAG: "", ADSENSE: {} }, [
    { href: "https://example.com/" + HOSTILE, icon: HOSTILE, title: HOSTILE, desc: HOSTILE },
  ]);
  const html = grid.innerHTML;
  check("title のタグが文字として逃がされている", () =>
    assert.ok(!/<img\s+src=x/i.test(html), "生の <img src=x が HTML に出ている"));
  check("desc / icon も同じく逃がされている", () =>
    assert.ok(html.includes("&lt;img"), "&lt;img が1つも無い（どこもエスケープされていない）"));
  check("href の二重引用符が属性を抜け出していない", () =>
    assert.ok(!/href="[^"]*"[^>]*onerror/i.test(html), "href から属性を抜け出している"));
}

console.log("広告枠 (ADSENSE)");
{
  const { section } = runSponsors({ AMAZON_TAG: "", ADSENSE: { client: HOSTILE, slot: HOSTILE } }, [
    { href: "https://example.com/", icon: "book", title: "本", desc: "説明" },
  ]);
  const html = (section.children[0] || {}).innerHTML || "";
  check("data-ad-client の値が属性を抜け出していない", () =>
    assert.ok(!/<img\s+src=x/i.test(html), "生の <img src=x が広告枠の HTML に出ている"));
}

console.log("ふだんの設定で壊れていないこと");
{
  const sb = { window:{}, console };
  sb.globalThis = sb; createContext(sb);
  runInContext(readFileSync(join(ROOT, "site", "js", "data-sponsors.js"), "utf8"), sb);
  const { grid } = runSponsors(sb.SPONSOR_CONFIG, sb.SHELF_ITEMS);
  check(`本棚が ${sb.SHELF_ITEMS.length} 件ぶん描かれている`, () =>
    assert.strictEqual((grid.innerHTML.match(/class="bento-tile"/g) || []).length, sb.SHELF_ITEMS.length));
  check("アソシエイトのタグが amazon.co.jp のリンクに付いている", () =>
    assert.ok(grid.innerHTML.includes("tag=" + sb.SPONSOR_CONFIG.AMAZON_TAG), "tag= が付いていない"));
}

if (fails) { console.error(`\n★ ${fails} 件 落ちた`); process.exit(1); }
console.log("\nsponsors の描画 OK");
