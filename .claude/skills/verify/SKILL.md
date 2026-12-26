---
name: verify
description: claude-code-finder の変更を動かして確かめる手順  コードやデータを変えたあと完了と言う前に使う  node テスト5本・prerender --check・pytest(パーサ)・ローカルで site/ を開いて見る
---
# claude-code-finder を動かして確かめる

前提: 依存のインストールは不要  テストは素の node と python3 で走る (Python は PyYAML のみ  requirements.txt)  CI の実体は .github/workflows/ingest-skills.yml (週次) と deploy.yml (push)

## 1. 速い確認 (毎回)
| 何を | コマンド | 状態 |
| --- | --- | --- |
| 検索ロジック (site と MCP の一致) | `node tests/test_search.mjs` | 実行して確認 (2026-12-25  7/7 passed  exit 0) |
| MeetS 向け公開データ | `node tests/test_export.mjs` | 実行して確認 (2026-12-25  "export OK"  exit 0) |
| Chrome 拡張の同梱データ整合 | `node tests/test_extension.mjs` | 実行して確認 (2026-12-25  5/5 passed  exit 0) |
| 本文が HTML に焼き込まれているか | `node tests/test_prerender.mjs` | 実行して確認 (2026-12-25  15/15 passed  exit 0) |
| sitemap と実ページの一致 | `node tests/test_sitemap.mjs` | 実行して確認 (2026-12-25  4件・5枚  食い違いなし  exit 0) |
| /updates の日本語の要点 (a5e2b70 で追加  deploy.yml:39 のゲート) | `node tests/test_changelog_ja.mjs` | 実行して確認 (2026-12-25 12:3x  exit 0) |
| 焼き込みが古くないか (deploy.yml と同じ) | `node scripts/prerender.mjs --check` | 実行して確認 (2026-12-25  exit 0) |
| パーサ (fetch_updates / fetch_skills) | `python3 tests/test_parsers.py` (CI は pytest 優先・無ければこれ) | 実行して確認 (2026-12-25  18/18 passed  exit 0  `scripts/__pycache__/` が出来るので消す) |

## 2. 端から端まで (挙動を変えたとき)
1. データを変えたら生成の順に: `python scripts/build_data.py` → `node scripts/build_plugin_data.mjs` → `node scripts/prerender.mjs` (README「手動更新」)  `fetch_skills.py` / `fetch_updates.py` は GitHub API を叩くので、検証では走らせない
2. 静的サイトを起動: `python3 -m http.server 8000 -d site` → http://localhost:8000
3. 見るもの: `/` で検索語「PRを直したい」→ 候補が出る  カードのコピーボタン  モーダルの導入手順  `guide.html` `academy.html` `updates.html` が表示される  ライト既定とダーク切替  console にエラーが無い
4. `functions/api/*` (投稿・空振り検索) は D1 が要る  ローカルで試すなら `npx wrangler pages dev site` と `--local` の D1 のみ  【要確認】手順は未検証
5. MCP: `plugin/mcp/server.mjs` は stdio  tests/test_search.mjs が起動して `lookup` を確認している
6. 拡張: `extension/` を chrome://extensions に読み込み `cc` + Space  生成物 (extension/data.json・extension/search.mjs) は直接編集せず plugin/mcp/search.mjs を直す (NEXT.md Phase 7)
7. 起動したサーバは確認後に自分で止める (起動した PID だけ)

## 3. 触ってはいけないもの
- `npx wrangler pages deploy ...` と main への push (deploy.yml が本番へ反映する)
- `python scripts/notify_slack.py` を --dry-run 無しで (Slack へ投稿)  --dry-run も GitHub 側の取得が混じるか【要確認】のため検証では走らせない
- `scripts/fetch_skills.py` `fetch_updates.py` `pull_skills.py` (GitHub API へ通信・data/ を書き換える)
- `scripts/review_submissions.py` `review_misses.py` (本番 D1 を読む)
- `gh workflow run ingest-skills.yml`
- 秘密ファイルを開く  Webhook や API トークンの値を出力する

## 4. 合格の条件
- 1 の表の 7 本がすべて exit 0
- データやページを変えたときは 2 の順で再生成し、`prerender.mjs --check` が通る
- 変えた画面をブラウザで見て、結果を報告に書いた
- 本番・Slack・GitHub API に何も送っていない

## 5. 人に渡す前
このリポジトリで `/verify` と打つとこの skill が動く (同名の command より skill が先)　出典の突き合わせと敵対的検証まで要るときは、全体の検証ゲート `~/.claude/commands/verify.md` も通す
