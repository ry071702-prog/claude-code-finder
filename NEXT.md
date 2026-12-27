# claude-code-finder — Next Actions

本番: https://claude-code-finder.pages.dev/ ・ repo: ry071702-prog/claude-code-finder
計画全体: `~/.claude/plans/github-skills-skills-skills-claudecode-mossy-wozniak.md`

## 要ユーザー（CI/cron 前提）
- [x] Cloudflare API トークン発行→CLOUDFLARE_API_TOKEN 設定済（CI自動デプロイ稼働）

## Phase 1 — GitHub高星Skills 取り込み（非LLM cron）✅ 稼働
- [x] `config/skill-sources.csv`（seed: anthropics/skills, vercel-labs/agent-skills, 自作, 検索lane）
- [x] `scripts/fetch_skills.py`（GitHub API・★取得・SKILL.md frontmatter抽出、初回60件）
- [x] `scripts/build_data.py` → `site/js/data-skills.js` ＋ main.js マージ拡張
- [x] `.github/workflows/ingest-skills.yml`（週次cron 火07:00 JST・非LLM）
- 運用メモ: 取り込み元を足す時は `config/skill-sources.csv` に1行。marketplace系(plugins内skill)は P4 で別レーン化予定

## Phase 2 — install コピペ導線 ✅ 稼働
- [x] カードに `npx skills add …` コピーボタン＋★バッジ＋モーダル導入手順

## Phase 3 — 投稿レジストリ（D1）✅ 稼働
- [x] `functions/api/submit-skill.ts`（POST検証+honeypot+dedupe→D1 pending / GET件数）
- [x] D1 `claude-code-finder-submissions` + `db/schema.sql` + `wrangler.toml` バインド
- [x] 投稿CTA+モーダル（サイト）／`scripts/review_submissions.py`（--list/--approve/--reject→CSV昇格）
- 運用: 投稿は `python scripts/review_submissions.py --list` で確認→ `--approve owner/repo` で採用（次回ingestで掲載）
- 注意: functions/ は**リポジトリ直下**（pages_build_output_dir=site の外）。deploy は `wrangler pages deploy`（引数なし=wrangler.toml参照）
- 残件: 投稿 API のレート制限（2026-12-27 本人が方針決定・**まだ実装していない**。入れる先は Cloudflare 側の設定か `functions/api/submit-skill.ts` の中。出典 `docs/SECURITY.md`「想定する脅威」）

## Phase 4 — プラグイン + MCP 常駐 ✅ 稼働
- [x] `.claude-plugin/marketplace.json` / `plugin/.claude-plugin/plugin.json`
- [x] `plugin/mcp/server.mjs`（依存なし最小MCP stdio・tool `lookup`・日本語曖昧一致）+ `mcp/data.json` 同梱
- [x] `plugin/.mcp.json` / `plugin/skills/cc-finder/SKILL.md` / `scripts/build_plugin_data.mjs`
- 導入: `/plugin marketplace add ry071702-prog/claude-code-finder` → `/plugin install claude-code-finder@claude-code-finder`
- 単体skill: `npx skills add ry071702-prog/claude-code-finder -g`

---
## 🎉 P0–P4 全完了（2026-07-10）
本番 https://claude-code-finder.pages.dev/ で全機能稼働。push→自動デプロイ / 週次で Skills+plugin data 自動更新 / 投稿→D1→人間モデレート / プラグインで lookup 常駐。

## Phase 5 — コンテンツ層＆多ページ化（2026-07-10〜11）✅ 稼働
- [x] KAWAI 痕跡を全除去し、本文データ(`data.js` 77件)を公式docs準拠で**オリジナル執筆**。git履歴も orphan squash で由来を消去
- [x] 多ページ化: `guide.html`(通読ガイド) / `academy.html`(講座) / `updates.html`(更新)。共通ヘッダにサイト内タブ＋テーマトグル
- [x] **Academy 3コース21レッスン**(入門/中級/上級)・進捗localStorage・コース切替チップ・中級/上級は実例つき本文
- [x] **Updates 非LLM自動更新**: `scripts/fetch_updates.py` が公式 `anthropics/claude-code` の CHANGELOG.md を純パース→ `data/changelog.js`(週次 ingest に組込　★2026-12-25 に site/js から移動　ページが描くのは手書きの日本語要点 `site/js/data-changelog-ja.js`)
- [x] index に BENTO クロスページ導線「辞典の先へ」／ヒーローのタイプライター演出
- [x] **Skill登録の常時導線**: 全ページヘッダに「＋Skill登録」CTA、他ページは `index.html#submit` で申請モーダル自動オープン

## Phase 6 — 品質・運用の締め（2026-07-11）✅ 完了
- [x] PR系クエリの検索精度向上 → **意図マップ**（口語→正規語展開）を site(main.js)/MCP(server.mjs)両方に。strong化は見出し一致のみ
- [x] marketplace系(plugin配下 skills/*/SKILL.md)の取り込みレーン → `is_skill_path`(誤検出dir除外)＋`id_of`(path一意・leaf衝突解消)
- [x] 掲載skillのstar自動再計測 → **既に実現**（fetch_skills は毎回 jsonl を全書き換え＋starをGitHubから再取得）
- [x] パーサ(fetch_updates/fetch_skills)の pytest（`tests/test_parsers.py` 13件・ingest 工程でも実行）
- [x] SEO: sitemap.xml / robots.txt
- [x] **ingest→deploy 断線の修正**: `GITHUB_TOKEN` push は deploy.yml の on:push を発火させない仕様のため、週次データ更新が本番に反映されていなかった。ingest ワークフロー自身が変更時に `wrangler pages deploy` するよう修正（`changed` 出力で分岐）

## Phase 7 — Chrome拡張 (omnibox 逆引き)（2026-07-29）✅ 稼働
- [x] `extension/` : アドレスバーで `cc` + Space → 候補表示 → Enter で詳細ページ（コマンドのコピー付き）。ポップアップ検索も同梱
- [x] **全件同梱でオフライン動作・通信ゼロ**。データは `build_plugin_data.mjs` が plugin/mcp と extension の両方へ配る（週次 ingest の commit 対象にも追加済み）
- [x] 検索ロジックの三重持ちを回避 → `plugin/mcp/search.mjs` を単一ソースに切り出し、server.mjs は薄いラッパー、extension へはビルドでコピー
- [x] `tests/test_extension.mjs`（manifest参照切れ / データ同期ズレ / omnibox description の XML エスケープ）を ingest CI に組込
- 導入: chrome://extensions → デベロッパーモード → 「パッケージ化されていない拡張機能を読み込む」→ `extension/`
- 注意: **拡張側の生成物 (`extension/data.json` / `extension/search.mjs`) を直接編集しない**。直すのは `plugin/mcp/search.mjs`

## 運用メモ
- 週次ingest(火07:00 JST)は tests→fetch_skills→fetch_updates→build→commit→deploy まで自己完結
- data-skills 件数は `ingest` の `--limit`（既定120）でキャップ。増やすなら workflow_dispatch の limit か cron の値を変更
