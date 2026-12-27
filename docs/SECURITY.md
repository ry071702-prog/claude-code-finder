> (2026-12-26 Codex が一次情報で確認  2026-12-27 に残っていた【要確認】3つを埋めた: innerHTML は 26 箇所を実際に点検・他の2つは本人が方針を決めた  推測のまま残した行は無い)

# SECURITY: claude-code-finder (PUBLIC リポジトリ  公開されて困らない粒度で書く)

## 守るもの
- 利用者のブラウザ・Claude Code・Chrome (拡張とプラグインは同梱データを読むだけで通信しない)  (出典: NEXT.md Phase 7  plugin/mcp/server.mjs)
- 辞典と Skill 一覧の信頼性 (誤った導入コマンドを載せない)  (出典: README.md)
- 運営側の認証情報 (Cloudflare・GitHub・通知用 Webhook)  (出典: .github/workflows/*.yml の secrets 参照)
- 投稿フォームで集まる連絡先 (任意入力)  (出典: db/schema.sql の submissions)

## 入力がどこから来るか (信頼の境界)
- 信頼しない: 投稿 API `POST /api/submit-skill` の本文  形式検査 (owner/repo の正規表現・長さ上限・カテゴリ許可リスト・honeypot)  (出典: functions/api/submit-skill.ts)
- 信頼しない: 空振り検索 `POST /api/miss` の検索語  60 文字で切り、同一オリジンのみ受け付ける  (出典: functions/api/miss.ts)
- 信頼しない: GitHub から取り込む Skill の SKILL.md・説明文・star 数  サイトでは escapeHtml を通して描画する  (出典: scripts/fetch_skills.py  site/js/main.js:68)
- 信頼しない: 公式 CHANGELOG の本文 (純パースして表示)  (出典: scripts/fetch_updates.py)
- 信頼する: 本人が書いた site/js/data*.js のオリジナル本文と config/skill-sources.csv  (出典: README.md)
- SQL は bind 変数で組み立てている  (出典: functions/api/*.ts)

## 想定する脅威
- XSS  検索結果の文字列を escapeHtml で処理してから検索語に一致する部分を強調する  (site/js/main.js:68-79,359-363)
- innerHTML を使う 26 箇所を全部点検した (2026-12-27 Claude Code  main.js 13・academy.js 5・updates.js 4・sponsors.js 2・guide.js 2  静的解析ツールではなく1箇所ずつ目視)
  - 外から来るデータ (GitHub の SKILL.md の name と description) が届くのは main.js だけで、いずれも escapeHtml か highlight を通る  highlight は先にエスケープしてから検索語に一致する部分を <mark> で囲むだけなので、入るタグは固定の1種類  (site/js/main.js:68-80)
  - href に入る URL は scheme を検査していないが、生成物の repoUrl と install は owner/repo からの組み立てなので任意の URL は入らない  (scripts/fetch_skills.py:146,178-180  実値 77 件はすべて https://github.com/ で始まる  リポジトリは 23 種)
  - sponsors.js の 2 箇所だけエスケープを通していない (it.href・it.icon・it.title・it.desc と ads.client・ads.slot)  入力は本人が書く site/js/data-sponsors.js だけなので今は当たらないが、ほかのファイルと作りが違う  (site/js/sponsors.js:33,54)
  - main.js:172,506 の s.url も素のまま href に入る  入力は本人が書く site/js/data.js だけ
- 投稿フォームのスパムと水増し  honeypot とリポジトリ名・Skill 名の組み合わせの一意制約を使い、人が採否を決める  投稿 API の処理内にレート制限はない  (functions/api/submit-skill.ts:58-99、db/schema.sql:14、NEXT.md:23)
  - 方針: レート制限を足す (2026-12-27 本人が決めた)  ★まだ実装していない  入れる先は Cloudflare 側の設定か functions/api/submit-skill.ts の中
- 悪意ある Skill の掲載  取り込み元には指定リポジトリと GitHub 検索結果がある  投稿分は人が一覧を確認して承認し、次回の取り込みで掲載する  導入コマンドは利用者が実行する  (config/skill-sources.csv:2-3,11-14、scripts/fetch_skills.py:186-187,234-235、NEXT.md:23、site/js/main.js:533)
  - 方針: 投稿分は承認のときに SKILL.md 本文まで読む (2026-12-27 本人が決めた)
  - ただし承認の単位はリポジトリで (review_submissions.py --approve owner/repo → config/skill-sources.csv)、次回の取り込みはそのリポジトリの SKILL.md を cap 件まで拾う  承認時に読んだ1本と、実際に載る全部は一致しない  (NEXT.md:21、scripts/fetch_skills.py:152-182)
- 空振り検索の水増し  対策: 同一オリジン限定  ブラウザ外からの偽装は防げない  (出典: functions/api/miss.ts)
- 週次自動処理の乗っ取り  対策: ワークフローの権限は contents: write のみ  (出典: .github/workflows/ingest-skills.yml:12)
- サプライチェーン  Python 依存は PyYAML のみ  Node は標準ライブラリのみ  プラグインは依存なし  (出典: requirements.txt  plugin/mcp/server.mjs)

## 気にしなくてよいこと (過剰に保守的にならない線引き)
- 辞典本文・Skill 一覧・件数 (GET /api/submit-skill の total / pending) が公開されていること  元々公開用  (出典: functions/api/submit-skill.ts)
- 同梱データ (data.json) が誰でも読めること
- ログイン・認可を持たないこと  利用者のアカウントを扱わない

## 秘密の扱い (変数名のみ  値は書かない)
- GitHub Actions の secrets 名: CLOUDFLARE_API_TOKEN・CLOUDFLARE_ACCOUNT_ID・SLACK_WEBHOOK_URL・GITHUB_TOKEN (自動)  (出典: .github/workflows/ingest-skills.yml)
- ローカルの秘密ファイルは gitignore 済み  AI エージェントは開かない  (出典: .gitignore)
- 値をコード・ログ・Issue・PR に書かない  見つけたらコミットせず本人へ報告する
- 全履歴 (118 コミット) の追加行を、よくある秘密の形 (Anthropic・OpenAI・GitHub・Slack・Google API・AWS・秘密鍵・Stripe) で検査して一致は0件 (2026-12-26 Claude Code が正規表現で検査  gitleaks などの専用ツールではないので、形の決まっていない秘密は拾えない)

## 外へ送るときの決まり
- 週次ジョブは GitHub API・公式 CHANGELOG の取得と Cloudflare Pages への反映、差分があるときだけ Slack へ通知する  (出典: README.md「Slack 週次通知」  ingest-skills.yml)
- Skill 投稿時に保存する任意の連絡先はプライバシーページに記載があるが、国と User-Agent の保存は記載されていない  (functions/api/submit-skill.ts:82-95、site/privacy.html:67)  記載を足す案を 2026-12-26 に下書きの PR #7 で出した
- 空振り検索は語と回数のみ保存し、IP・UA・識別子は保存しない  (出典: functions/api/miss.ts 冒頭)
- テストと検証は外へ送らない  デプロイ・通知・本番 D1 の操作は本人が承認した分だけ  (出典: ~/.claude/CLAUDE.md「判断の原則」)
