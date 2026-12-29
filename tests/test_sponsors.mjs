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

// ブラウザと同じく「設定スクリプト → sponsors.js」を同じ文脈で順に流す
// (const 宣言はサンドボックスのプロパティにならないので、別文脈では見えない)
function runSponsors(preludeSource) {
  const node = () => ({ innerHTML: "", className: "", hidden: false, children: [],
                        textContent: "", appendChild(c){ this.children.push(c); } });
  const grid = node(), fine = node(), head = node();
  const section = Object.assign(node(), {
    querySelector: (sel) => (sel === ".bento-explore" ? grid : sel === ".shelf-fine" ? fine : null),
  });
  const sandbox = {
    window: {},                      // requestIdleCallback を持たせない → setTimeout 側へ
    document: { getElementById: (id) => (id === "shelf" ? section : null),
                createElement: () => node(), head },
    addEventListener(){}, setTimeout(){}, URL, URLSearchParams, console,
  };
  sandbox.globalThis = sandbox;
  createContext(sandbox);
  runInContext(preludeSource, sandbox);
  runInContext(SRC, sandbox);
  return { section, grid, fine };
}

const prelude = (config, items) =>
  `const SPONSOR_CONFIG = ${JSON.stringify(config)};\nconst SHELF_ITEMS = ${JSON.stringify(items)};`;

const HOSTILE = '"><img src=x onerror=alert(1)>';
let fails = 0;
const check = (name, fn) => {
  try { fn(); console.log(`  ok   ${name}`); }
  catch (e) { fails++; console.log(`  NG   ${name}\n       ${e.message}`); }
};

console.log("本棚 (SHELF_ITEMS)");
{
  const { grid } = runSponsors(prelude({ AMAZON_TAG: "", ADSENSE: {} }, [
    { href: "https://example.com/" + HOSTILE, icon: HOSTILE, title: HOSTILE, desc: HOSTILE },
  ]));
  const html = grid.innerHTML;
  check("タグが文字として逃がされている", () =>
    assert.ok(!/<img\s+src=x/i.test(html), "生の <img src=x が HTML に出ている"));
  check("エスケープした跡がある", () =>
    assert.ok(html.includes("&lt;img"), "&lt;img が1つも無い（どこもエスケープされていない）"));
  check("1件ぶんの <a> が1つだけ（属性を抜け出して増えていない）", () =>
    assert.strictEqual((html.match(/<a\s/g) || []).length, 1,
      `<a> が ${(html.match(/<a\s/g) || []).length} 個ある`));
}

console.log("title の <br> は意図して入れている（本棚のタイルを2行で組むため）");
{
  const { grid } = runSponsors(prelude({ AMAZON_TAG: "", ADSENSE: {} }, [
    { href: "https://example.com/", icon: "book", title: "前半<br>後半", desc: "説明" },
    { href: "https://example.com/", icon: "book", title: "悪意<br onload=alert(1)>あり", desc: "説明" },
  ]));
  const html = grid.innerHTML;
  check("素の <br> はタグとして残る", () =>
    assert.ok(/前半<br>後半/.test(html), "<br> が文字に化けている（&lt;br&gt; になっている）"));
  check("属性つきの <br ...> はタグとして残らない", () =>
    assert.ok(!/<br\s+onload/i.test(html), "<br onload=...> が生のタグで出ている"));
}

console.log("広告枠 (ADSENSE)");
{
  const { section } = runSponsors(prelude({ AMAZON_TAG: "", ADSENSE: { client: HOSTILE, slot: HOSTILE } }, [
    { href: "https://example.com/", icon: "book", title: "本", desc: "説明" },
  ]));
  const html = (section.children[0] || {}).innerHTML || "";
  check("data-ad-client の値が属性を抜け出していない", () =>
    assert.ok(!/<img\s+src=x/i.test(html), "生の <img src=x が広告枠の HTML に出ている"));
  check("ins は1つだけ", () =>
    assert.strictEqual((html.match(/<ins\s/g) || []).length, 1, "ins の数が 1 でない"));
}

console.log("ふだんの設定で壊れていないこと");
{
  const real = readFileSync(join(ROOT, "site", "js", "data-sponsors.js"), "utf8");
  const { grid } = runSponsors(real);
  const n = (grid.innerHTML.match(/class="bento-tile"/g) || []).length;
  check(`本棚が描かれている（${n} 件）`, () => assert.ok(n > 0, "1件も描かれていない"));
  check("アソシエイトのタグが amazon.co.jp のリンクに付いている", () =>
    assert.ok(/tag=leonardolabo7-22/.test(grid.innerHTML), "tag= が付いていない"));
  check("ふだんの値がエスケープで壊れていない", () =>
    assert.ok(!grid.innerHTML.includes("&amp;amp;"), "二重エスケープになっている"));
  check("本棚の表題の改行が文字に化けていない（data-sponsors.js の4件）", () => {
    const br = (grid.innerHTML.match(/<br>/g) || []).length;
    assert.ok(!grid.innerHTML.includes("&lt;br&gt;"), "&lt;br&gt; が出ている（改行が文字に化けた）");
    assert.strictEqual(br, 4, `<br> が ${br} 個（4 個のはず）`);
  });
}

if (fails) { console.error(`\n★ ${fails} 件 落ちた`); process.exit(1); }
console.log("\nsponsors の描画 OK");
