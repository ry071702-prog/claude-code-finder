// 生成物: scripts/build_data.py が skills.jsonl + overrides.ja.json から作成。手で編集しない。
// GitHub の Claude Code Skills を非LLMで取り込み、日本語化 37/120 件（週次 ingest-skills.yml）。
window.CCF_SKILLS = [
{
"id": "skill-anthropics-skills-skills-academy-guide",
"priority": 400,
"category": "community",
"type": "skill",
"want": "academy-guide",
"feature": "anthropics/skills",
"summary": "Stop and check this skill before finishing any reply to a question about how to use Claude or a Claude product — it recommends matching courses, tutorials, and use cases from Claude Academy (academy.claude.com), Anthropic's learning hub. Trigger on: \"how do I\", \"how can I\", \"getting started with\", \"what can Claude do\", \"teach me\", \"learn to use\"; questions about artifacts, projects, skills, plugins, connectors, MCP; requests about rolling Claude out to a team, class, or organization; and any ask for training materials, onboarding content, or learning resources.",
"trigger": "Use it when the user is learning how to use a feature or product — not when they are mid-task and just want the task done. This skill composes with other skills: after consulting product documentation to answer how a Claude feature works, also check here for a matching course or tutorial — a docs-grounded answer and an Academy recommendation belong together. Only recommend on a strong match; never invent Academy content.",
"commands": [
"npx skills add anthropics/skills@academy-guide -g"
],
"install": "npx skills add anthropics/skills@academy-guide -g",
"stars": 213232,
"repoUrl": "https://github.com/anthropics/skills",
"aliases": [
"academy-guide",
"anthropics",
"academy-guide",
"skill",
"スキル"
]
},
{
"id": "skill-anthropics-skills-skills-algorithmic-art",
"priority": 401,
"category": "community",
"type": "skill",
"want": "コードで生成アートを作りたい",
"feature": "anthropics/skills",
"summary": "p5.js とシード付き乱数を使い、パラメータを変えながら生成アートを描く。既存作家の模倣は避け、オリジナルを作る。",
"trigger": "コードで生成アート・アルゴリズミックアート・フローフィールド・パーティクル表現を作るとき。",
"commands": [
"npx skills add anthropics/skills@algorithmic-art -g"
],
"install": "npx skills add anthropics/skills@algorithmic-art -g",
"stars": 213232,
"repoUrl": "https://github.com/anthropics/skills",
"aliases": [
"algorithmic-art",
"anthropics",
"algorithmic-art",
"skill",
"スキル"
]
},
{
"id": "skill-anthropics-skills-skills-brand-guidelines",
"priority": 402,
"category": "community",
"type": "skill",
"want": "Anthropic のブランドの見た目に揃えたい",
"feature": "anthropics/skills",
"summary": "Anthropic 公式のブランドカラーとタイポグラフィを成果物に当て、会社のデザイン基準に沿った見た目に整える。",
"trigger": "ブランドカラーやスタイルガイド、視覚フォーマット、会社のデザイン基準を当てはめるとき。",
"commands": [
"npx skills add anthropics/skills@brand-guidelines -g"
],
"install": "npx skills add anthropics/skills@brand-guidelines -g",
"stars": 213232,
"repoUrl": "https://github.com/anthropics/skills",
"aliases": [
"brand-guidelines",
"anthropics",
"brand-guidelines",
"skill",
"スキル"
]
},
{
"id": "skill-anthropics-skills-skills-canvas-design",
"priority": 403,
"category": "community",
"type": "skill",
"want": "ポスターやアート作品を画像・PDFで作りたい",
"feature": "anthropics/skills",
"summary": "デザインの考え方に沿って、.png や .pdf の静的なビジュアル作品を作る。既存作家の模倣はしない。",
"trigger": "ポスター・アート・デザインなど、静的な作品の制作を頼むとき。",
"commands": [
"npx skills add anthropics/skills@canvas-design -g"
],
"install": "npx skills add anthropics/skills@canvas-design -g",
"stars": 213232,
"repoUrl": "https://github.com/anthropics/skills",
"aliases": [
"canvas-design",
"anthropics",
"canvas-design",
"skill",
"スキル"
]
},
{
"id": "skill-anthropics-skills-skills-claude-api",
"priority": 404,
"category": "community",
"type": "skill",
"want": "Claude API の仕様を正しく調べたい",
"feature": "anthropics/skills",
"summary": "モデルIDや料金、ストリーミング、tool use、MCP、トークン計算まで Claude API の仕様を参照する。",
"trigger": "Claude や Anthropic のモデル・API について答えるとき、LLM 前提のコードを書くとき。記憶で答えない。",
"commands": [
"npx skills add anthropics/skills@claude-api -g"
],
"install": "npx skills add anthropics/skills@claude-api -g",
"stars": 213232,
"repoUrl": "https://github.com/anthropics/skills",
"aliases": [
"claude-api",
"anthropics",
"claude-api",
"skill",
"スキル"
]
},
{
"id": "skill-anthropics-skills-skills-discernment-nudge",
"priority": 405,
"category": "community",
"type": "skill",
"want": "discernment-nudge",
"feature": "anthropics/skills",
"summary": "After you give a substantive answer or draft that the user may act on — advice or recommendations, drafted artifacts such as goals, plans, pitches, proposals, or emails, estimates or projections, analysis or interpretation of data, factual claims they may rely on, or a multi-step argument — invoke this skill BEFORE finalizing your reply and then, if it applies, append 2-3 short follow-up questions, each tied to something specific in what you just produced, that help the user check key facts, probe the reasoning or assumptions, and notice missing context. Do this at most once per conversation. Skip it when the user asked a trivial how-to or simple lookup, wants a purely educational explanation, asked you only to format, convert, or assemble a file from content they provided, is writing code they will run, is doing creative writing or casual chat, or already asked you to double-check, cite, or review — the skill file explains these boundaries and the exact output format.",
"trigger": "",
"commands": [
"npx skills add anthropics/skills@discernment-nudge -g"
],
"install": "npx skills add anthropics/skills@discernment-nudge -g",
"stars": 213232,
"repoUrl": "https://github.com/anthropics/skills",
"aliases": [
"discernment-nudge",
"anthropics",
"discernment-nudge",
"skill",
"スキル"
]
},
{
"id": "skill-anthropics-skills-skills-doc-coauthoring",
"priority": 406,
"category": "community",
"type": "skill",
"want": "ドキュメントを段取りを踏んで書き上げたい",
"feature": "anthropics/skills",
"summary": "仕様書や提案書、意思決定ドキュメントを、文脈の受け渡しから推敲、読み手目線の確認まで段階を追って書く。",
"trigger": "ドキュメント・提案書・技術仕様・意思決定ドキュメントを書き始めるとき。",
"commands": [
"npx skills add anthropics/skills@doc-coauthoring -g"
],
"install": "npx skills add anthropics/skills@doc-coauthoring -g",
"stars": 213232,
"repoUrl": "https://github.com/anthropics/skills",
"aliases": [
"doc-coauthoring",
"anthropics",
"doc-coauthoring",
"skill",
"スキル"
]
},
{
"id": "skill-anthropics-skills-skills-docx",
"priority": 407,
"category": "community",
"type": "skill",
"want": "Wordファイル(.docx)を作成・編集したい",
"feature": "anthropics/skills",
"summary": ".docx の作成・読み取り・編集を行う。目次や見出し、ページ番号、画像の差し替え、変更履歴やコメントも扱う。",
"trigger": "Word 文書や .docx を扱うとき。レポート・メモ・レターを Word 形式で求められたとき。",
"commands": [
"npx skills add anthropics/skills@docx -g"
],
"install": "npx skills add anthropics/skills@docx -g",
"stars": 213232,
"repoUrl": "https://github.com/anthropics/skills",
"aliases": [
"docx",
"anthropics",
"docx",
"skill",
"スキル"
]
},
{
"id": "skill-anthropics-skills-skills-frontend-design",
"priority": 408,
"category": "community",
"type": "skill",
"want": "テンプレっぽくないUIに仕上げたい",
"feature": "anthropics/skills",
"summary": "新しいUIを作るときや既存UIを組み直すときに、方向性やタイポグラフィなど見た目の判断を助ける。",
"trigger": "新規UIを作る、または既存のUIの見た目を作り直すとき。",
"commands": [
"npx skills add anthropics/skills@frontend-design -g"
],
"install": "npx skills add anthropics/skills@frontend-design -g",
"stars": 213232,
"repoUrl": "https://github.com/anthropics/skills",
"aliases": [
"frontend-design",
"anthropics",
"frontend-design",
"skill",
"スキル"
]
},
{
"id": "skill-anthropics-skills-skills-internal-comms",
"priority": 409,
"category": "community",
"type": "skill",
"want": "社内向けの報告や周知の文章を書きたい",
"feature": "anthropics/skills",
"summary": "ステータス報告、経営層向けアップデート、社内ニュースレター、FAQ、障害報告などを社内の型に沿って書く。",
"trigger": "社内向けの文書 (ステータス報告・障害報告・プロジェクト更新など) を書くとき。",
"commands": [
"npx skills add anthropics/skills@internal-comms -g"
],
"install": "npx skills add anthropics/skills@internal-comms -g",
"stars": 213232,
"repoUrl": "https://github.com/anthropics/skills",
"aliases": [
"internal-comms",
"anthropics",
"internal-comms",
"skill",
"スキル"
]
},
{
"id": "skill-anthropics-skills-skills-mcp-builder",
"priority": 410,
"category": "community",
"type": "skill",
"want": "MCPサーバーを自分で作りたい",
"feature": "anthropics/skills",
"summary": "外部APIやサービスをつなぐ MCP サーバーを、Python (FastMCP) や Node/TypeScript で作る指針を示す。",
"trigger": "外部APIやサービスを取り込む MCP サーバーを作るとき。",
"commands": [
"npx skills add anthropics/skills@mcp-builder -g"
],
"install": "npx skills add anthropics/skills@mcp-builder -g",
"stars": 213232,
"repoUrl": "https://github.com/anthropics/skills",
"aliases": [
"mcp-builder",
"anthropics",
"mcp-builder",
"skill",
"スキル"
]
},
{
"id": "skill-anthropics-skills-skills-pdf",
"priority": 411,
"category": "community",
"type": "skill",
"want": "PDFを読み書き・編集したい",
"feature": "anthropics/skills",
"summary": "PDF のテキストや表の抽出、結合と分割、回転、透かし、フォーム入力、暗号化、スキャンPDFのOCRまで扱う。",
"trigger": ".pdf ファイルに何かする、または PDF を作るとき。",
"commands": [
"npx skills add anthropics/skills@pdf -g"
],
"install": "npx skills add anthropics/skills@pdf -g",
"stars": 213232,
"repoUrl": "https://github.com/anthropics/skills",
"aliases": [
"pdf",
"anthropics",
"pdf",
"skill",
"スキル"
]
},
{
"id": "skill-anthropics-skills-skills-pptx",
"priority": 412,
"category": "community",
"type": "skill",
"want": "スライド(.pptx)を作成・編集したい",
"feature": "anthropics/skills",
"summary": ".pptx の作成・読み取り・編集を行う。テキスト抽出、ファイルの結合と分割、テンプレートや発表者ノートも扱う。",
"trigger": "デッキ・スライド・プレゼン、あるいは .pptx ファイルに触れるとき。",
"commands": [
"npx skills add anthropics/skills@pptx -g"
],
"install": "npx skills add anthropics/skills@pptx -g",
"stars": 213232,
"repoUrl": "https://github.com/anthropics/skills",
"aliases": [
"pptx",
"anthropics",
"pptx",
"skill",
"スキル"
]
},
{
"id": "skill-anthropics-skills-skills-skill-creator",
"priority": 413,
"category": "community",
"type": "skill",
"want": "Skillを自分で作って直したい",
"feature": "anthropics/skills",
"summary": "Skill を新規に作り、既存 Skill の修正、eval による性能測定、description の調整まで行う。",
"trigger": "Skill を作る・直す、eval で性能を測る、description の発動精度を上げるとき。",
"commands": [
"npx skills add anthropics/skills@skill-creator -g"
],
"install": "npx skills add anthropics/skills@skill-creator -g",
"stars": 213232,
"repoUrl": "https://github.com/anthropics/skills",
"aliases": [
"skill-creator",
"anthropics",
"skill-creator",
"skill",
"スキル"
]
},
{
"id": "skill-anthropics-skills-skills-slack-gif-creator",
"priority": 414,
"category": "community",
"type": "skill",
"want": "Slackに貼るGIFアニメを作りたい",
"feature": "anthropics/skills",
"summary": "Slack の制約に収まるアニメーションGIFを作る。制約の情報、検証ツール、アニメーションの型を持つ。",
"trigger": "「Slack 用に〜のGIFを作って」のように、Slack向けアニメGIFを頼むとき。",
"commands": [
"npx skills add anthropics/skills@slack-gif-creator -g"
],
"install": "npx skills add anthropics/skills@slack-gif-creator -g",
"stars": 213232,
"repoUrl": "https://github.com/anthropics/skills",
"aliases": [
"slack-gif-creator",
"anthropics",
"slack-gif-creator",
"skill",
"スキル"
]
},
{
"id": "skill-anthropics-skills-skills-theme-factory",
"priority": 415,
"category": "community",
"type": "skill",
"want": "成果物の配色とフォントを揃えたい",
"feature": "anthropics/skills",
"summary": "スライドや文書、HTMLページに配色とフォントのテーマを当てる。10種のプリセットがあり、新規テーマも作れる。",
"trigger": "作った成果物にテーマを当てて見た目を統一するとき。",
"commands": [
"npx skills add anthropics/skills@theme-factory -g"
],
"install": "npx skills add anthropics/skills@theme-factory -g",
"stars": 213232,
"repoUrl": "https://github.com/anthropics/skills",
"aliases": [
"theme-factory",
"anthropics",
"theme-factory",
"skill",
"スキル"
]
},
{
"id": "skill-anthropics-skills-skills-web-artifacts-builder",
"priority": 416,
"category": "community",
"type": "skill",
"want": "React製の込み入ったアーティファクトを作りたい",
"feature": "anthropics/skills",
"summary": "React・Tailwind CSS・shadcn/ui で、状態管理やルーティングを持つ HTML アーティファクトを組む。",
"trigger": "単一ファイルでは済まない、複数コンポーネント構成のアーティファクトを作るとき。",
"commands": [
"npx skills add anthropics/skills@web-artifacts-builder -g"
],
"install": "npx skills add anthropics/skills@web-artifacts-builder -g",
"stars": 213232,
"repoUrl": "https://github.com/anthropics/skills",
"aliases": [
"web-artifacts-builder",
"anthropics",
"web-artifacts-builder",
"skill",
"スキル"
]
},
{
"id": "skill-anthropics-skills-skills-webapp-testing",
"priority": 417,
"category": "community",
"type": "skill",
"want": "ローカルのWebアプリをブラウザで確認したい",
"feature": "anthropics/skills",
"summary": "Playwright でローカルの Web アプリを操作し、画面の挙動確認、スクリーンショット、ブラウザログの確認を行う。",
"trigger": "",
"commands": [
"npx skills add anthropics/skills@webapp-testing -g"
],
"install": "npx skills add anthropics/skills@webapp-testing -g",
"stars": 213232,
"repoUrl": "https://github.com/anthropics/skills",
"aliases": [
"webapp-testing",
"anthropics",
"webapp-testing",
"skill",
"スキル"
]
},
{
"id": "skill-anthropics-skills-skills-xlsx",
"priority": 418,
"category": "community",
"type": "skill",
"want": "Excelやスプレッドシートを作成・編集したい",
"feature": "anthropics/skills",
"summary": ".xlsx や .csv の読み取り・編集・新規作成を行う。数式や書式、グラフ、崩れた表データの整形まで扱う。",
"trigger": "スプレッドシートが入力か出力の主役になるとき。成果物が Word や HTML なら使わない。",
"commands": [
"npx skills add anthropics/skills@xlsx -g"
],
"install": "npx skills add anthropics/skills@xlsx -g",
"stars": 213232,
"repoUrl": "https://github.com/anthropics/skills",
"aliases": [
"xlsx",
"anthropics",
"xlsx",
"skill",
"スキル"
]
},
{
"id": "skill-vercel-labs-agent-skills-skills-deploy-to-vercel",
"priority": 419,
"category": "community",
"type": "skill",
"want": "アプリを Vercel にデプロイしたい",
"feature": "vercel-labs/agent-skills",
"summary": "アプリケーションや Web サイトを Vercel にデプロイし、公開 URL やプレビュー環境を用意する。",
"trigger": "「デプロイして」「リンクをちょうだい」「本番に出して」「プレビューを作って」と頼むとき。",
"commands": [
"npx skills add vercel-labs/agent-skills@deploy-to-vercel -g"
],
"install": "npx skills add vercel-labs/agent-skills@deploy-to-vercel -g",
"stars": 36491,
"repoUrl": "https://github.com/vercel-labs/agent-skills",
"aliases": [
"deploy-to-vercel",
"vercel-labs",
"deploy-to-vercel",
"skill",
"スキル"
]
},
{
"id": "skill-vercel-labs-agent-skills-skills-vercel-cli-with-tokens",
"priority": 420,
"category": "community",
"type": "skill",
"want": "アクセストークンで Vercel CLI を動かしたい",
"feature": "vercel-labs/agent-skills",
"summary": "対話ログインではなくアクセストークン認証で、Vercel へのデプロイやプロジェクト管理を行う。",
"trigger": "トークンを使って Vercel にデプロイする、セットアップする、環境変数を追加するとき。",
"commands": [
"npx skills add vercel-labs/agent-skills@vercel-cli-with-tokens -g"
],
"install": "npx skills add vercel-labs/agent-skills@vercel-cli-with-tokens -g",
"stars": 36491,
"repoUrl": "https://github.com/vercel-labs/agent-skills",
"aliases": [
"vercel-cli-with-tokens",
"vercel-labs",
"vercel-cli-with-tokens",
"skill",
"スキル"
]
},
{
"id": "skill-vercel-labs-agent-skills-skills-composition-patterns",
"priority": 421,
"category": "community",
"type": "skill",
"want": "React コンポーネントの合成パターンを整理したい",
"feature": "vercel-labs/agent-skills",
"summary": "compound components や render props、context provider を使い、増えすぎた boolean props を組み直す。React 19 の API 変更も扱う。",
"trigger": "boolean props が膨らんだコンポーネントのリファクタ、コンポーネントライブラリや再利用 API の設計をするとき。",
"commands": [
"npx skills add vercel-labs/agent-skills@composition-patterns -g"
],
"install": "npx skills add vercel-labs/agent-skills@composition-patterns -g",
"stars": 36491,
"repoUrl": "https://github.com/vercel-labs/agent-skills",
"aliases": [
"composition-patterns",
"vercel-labs",
"vercel-composition-patterns",
"skill",
"スキル"
]
},
{
"id": "skill-vercel-labs-agent-skills-skills-vercel-optimize",
"priority": 422,
"category": "community",
"type": "skill",
"want": "Vercel の請求額と遅いルートを見直したい",
"feature": "vercel-labs/agent-skills",
"summary": "Vercel のメトリクス・使用量・設定・コードを先に集め、数値の裏付けがある候補だけを調べて改善案を順位づけする。",
"trigger": "Vercel の請求削減、遅い/高コストなルート、キャッシュ、Function Invocations、Build Minutes、Core Web Vitals、コスト内訳を調べるとき。",
"commands": [
"npx skills add vercel-labs/agent-skills@vercel-optimize -g"
],
"install": "npx skills add vercel-labs/agent-skills@vercel-optimize -g",
"stars": 36491,
"repoUrl": "https://github.com/vercel-labs/agent-skills",
"aliases": [
"vercel-optimize",
"vercel-labs",
"vercel-optimize",
"skill",
"スキル"
]
},
{
"id": "skill-vercel-labs-agent-skills-skills-react-best-practices",
"priority": 423,
"category": "community",
"type": "skill",
"want": "React / Next.js の性能面の書き方を押さえたい",
"feature": "vercel-labs/agent-skills",
"summary": "Vercel エンジニアリングによる React / Next.js の性能指針に沿って、コードを書き・レビューし・直す。",
"trigger": "React コンポーネント、Next.js のページ、データ取得、バンドルまわりを書く・レビューする・リファクタするとき。",
"commands": [
"npx skills add vercel-labs/agent-skills@react-best-practices -g"
],
"install": "npx skills add vercel-labs/agent-skills@react-best-practices -g",
"stars": 36491,
"repoUrl": "https://github.com/vercel-labs/agent-skills",
"aliases": [
"react-best-practices",
"vercel-labs",
"vercel-react-best-practices",
"skill",
"スキル"
]
},
{
"id": "skill-vercel-labs-agent-skills-skills-react-native-skills",
"priority": 424,
"category": "community",
"type": "skill",
"want": "React Native / Expo でモバイルアプリを作りたい",
"feature": "vercel-labs/agent-skills",
"summary": "React Native と Expo でよく動くモバイルアプリを組むための書き方をまとめる。",
"trigger": "React Native のコンポーネント作成、リスト表示の改善、アニメーション実装、ネイティブモジュールを扱うとき。",
"commands": [
"npx skills add vercel-labs/agent-skills@react-native-skills -g"
],
"install": "npx skills add vercel-labs/agent-skills@react-native-skills -g",
"stars": 36491,
"repoUrl": "https://github.com/vercel-labs/agent-skills",
"aliases": [
"react-native-skills",
"vercel-labs",
"vercel-react-native-skills",
"skill",
"スキル"
]
},
{
"id": "skill-vercel-labs-agent-skills-skills-react-view-transitions",
"priority": 425,
"category": "community",
"type": "skill",
"want": "React で画面遷移のアニメーションを入れたい",
"feature": "vercel-labs/agent-skills",
"summary": "React の View Transition API を使い、ページ遷移・共有要素・リスト並び替えの動きを外部ライブラリなしで作る。",
"trigger": "ページ遷移やルート変更、コンポーネントの出入り、前後方向のナビゲーションを animate したいとき。startViewTransition や ViewTransition について尋ねるときも。",
"commands": [
"npx skills add vercel-labs/agent-skills@react-view-transitions -g"
],
"install": "npx skills add vercel-labs/agent-skills@react-view-transitions -g",
"stars": 36491,
"repoUrl": "https://github.com/vercel-labs/agent-skills",
"aliases": [
"react-view-transitions",
"vercel-labs",
"vercel-react-view-transitions",
"skill",
"スキル"
]
},
{
"id": "skill-vercel-labs-agent-skills-skills-web-design-guidelines",
"priority": 426,
"category": "community",
"type": "skill",
"want": "UI コードをガイドラインに照らして点検したい",
"feature": "vercel-labs/agent-skills",
"summary": "UI のコードを Web Interface Guidelines に照らし、アクセシビリティや UX の観点でレビューする。",
"trigger": "「UI をレビューして」「アクセシビリティを確認して」「デザインを監査して」と頼むとき。",
"commands": [
"npx skills add vercel-labs/agent-skills@web-design-guidelines -g"
],
"install": "npx skills add vercel-labs/agent-skills@web-design-guidelines -g",
"stars": 36491,
"repoUrl": "https://github.com/vercel-labs/agent-skills",
"aliases": [
"web-design-guidelines",
"vercel-labs",
"web-design-guidelines",
"skill",
"スキル"
]
},
{
"id": "skill-vercel-labs-agent-skills-skills-writing-guidelines",
"priority": 427,
"category": "community",
"type": "skill",
"want": "ドキュメントの文体をチェックしたい",
"feature": "vercel-labs/agent-skills",
"summary": "ドキュメントや文章を Writing Guidelines に照らし、文体・声・トーンの観点でレビューする。",
"trigger": "「ドキュメントをレビューして」「文体を確認して」「このページを執筆ハンドブックに照らして」と頼むとき。",
"commands": [
"npx skills add vercel-labs/agent-skills@writing-guidelines -g"
],
"install": "npx skills add vercel-labs/agent-skills@writing-guidelines -g",
"stars": 36491,
"repoUrl": "https://github.com/vercel-labs/agent-skills",
"aliases": [
"writing-guidelines",
"vercel-labs",
"writing-guidelines",
"skill",
"スキル"
]
},
{
"id": "skill-dgiot-dgiot-skills-fde-ontology",
"priority": 428,
"category": "community",
"type": "skill",
"want": "fde-ontology",
"feature": "dgiot/dgiot",
"summary": "Open Source Industrial IoT Platform | 300+ protocols | 6-min deploy | Modbus OPC UA MQTT | 12K Stars",
"trigger": "",
"commands": [
"npx skills add dgiot/dgiot@fde-ontology -g"
],
"install": "npx skills add dgiot/dgiot@fde-ontology -g",
"stars": 4882,
"repoUrl": "https://github.com/dgiot/dgiot",
"aliases": [
"fde-ontology",
"dgiot",
"fde-ontology",
"skill",
"スキル"
]
},
{
"id": "skill-dgiot-dgiot-skills",
"priority": 429,
"category": "community",
"type": "skill",
"want": "skills",
"feature": "dgiot/dgiot",
"summary": "Open Source Industrial IoT Platform | 300+ protocols | 6-min deploy | Modbus OPC UA MQTT | 12K Stars",
"trigger": "",
"commands": [
"npx skills add dgiot/dgiot@skills -g"
],
"install": "npx skills add dgiot/dgiot@skills -g",
"stars": 4882,
"repoUrl": "https://github.com/dgiot/dgiot",
"aliases": [
"skills",
"dgiot",
"skills",
"skill",
"スキル"
]
},
{
"id": "skill-op7418-claude-to-im-skill-claude-to-im-skill",
"priority": 430,
"category": "community",
"type": "skill",
"want": "Claude Codeのセッションをスマホから使いたい",
"feature": "op7418/Claude-to-IM-skill",
"summary": "今のClaude CodeやCodexのセッションをTelegram・Discord・Feishu・QQ・WeChatへ橋渡しし、スマホからClaudeと会話できるようにする。",
"trigger": "claude-to-imブリッジの設定・起動・停止・診断や、Claudeの返信をメッセージアプリへ転送したいとき。",
"commands": [
"npx skills add op7418/Claude-to-IM-skill -g"
],
"install": "npx skills add op7418/Claude-to-IM-skill -g",
"stars": 2905,
"repoUrl": "https://github.com/op7418/Claude-to-IM-skill",
"aliases": [
"Claude-to-IM-skill",
"op7418",
"claude-to-im",
"skill",
"スキル"
]
},
{
"id": "skill-stellarlinkco-myclaude-skills-browser",
"priority": 431,
"category": "community",
"type": "skill",
"want": "Chromeをブラウザ自動操作したい",
"feature": "stellarlinkco/myclaude",
"summary": "Chrome DevTools Protocol でChromeを操作し、ページ遷移・JS実行・スクショ・DOM要素選択まで行う。MCP不要。",
"trigger": "リモートデバッグ付きChromeの起動・ページ遷移・ブラウザ内JS実行・スクショ・DOM要素の選択をするとき。",
"commands": [
"npx skills add stellarlinkco/myclaude@browser -g"
],
"install": "npx skills add stellarlinkco/myclaude@browser -g",
"stars": 2753,
"repoUrl": "https://github.com/stellarlinkco/myclaude",
"aliases": [
"browser",
"stellarlinkco",
"browser",
"skill",
"スキル"
]
},
{
"id": "skill-stellarlinkco-myclaude-skills-codeagent",
"priority": 432,
"category": "community",
"type": "skill",
"want": "複数のAIバックエンドにコード作業を投げたい",
"feature": "stellarlinkco/myclaude",
"summary": "codeagent-wrapper で Codex・Claude・Gemini・OpenCode にコード作業を投げ、並列実行と worktree 分離を行う。",
"trigger": "",
"commands": [
"npx skills add stellarlinkco/myclaude@codeagent -g"
],
"install": "npx skills add stellarlinkco/myclaude@codeagent -g",
"stars": 2753,
"repoUrl": "https://github.com/stellarlinkco/myclaude",
"aliases": [
"codeagent",
"stellarlinkco",
"codeagent",
"skill",
"スキル"
]
},
{
"id": "skill-stellarlinkco-myclaude-skills-dev",
"priority": 433,
"category": "community",
"type": "skill",
"want": "要件定義から実装まで一気通貫で開発したい",
"feature": "stellarlinkco/myclaude",
"summary": "要件のすり合わせ・バックエンド選定・codeagent の並列実行までを回し、テストカバレッジ90%を必須とする軽量な開発フロー。",
"trigger": "",
"commands": [
"npx skills add stellarlinkco/myclaude@dev -g"
],
"install": "npx skills add stellarlinkco/myclaude@dev -g",
"stars": 2753,
"repoUrl": "https://github.com/stellarlinkco/myclaude",
"aliases": [
"dev",
"stellarlinkco",
"dev",
"skill",
"スキル"
]
},
{
"id": "skill-stellarlinkco-myclaude-skills-do",
"priority": 434,
"category": "community",
"type": "skill",
"want": "コードベースを理解しながら機能開発を進めたい",
"feature": "stellarlinkco/myclaude",
"summary": "理解・確認・設計・実装・完了の5フェーズで、複数エージェントを codeagent-wrapper で並列に動かして機能を作る。",
"trigger": "/do コマンドで、コードベースを踏まえた構造的な機能開発をするとき。",
"commands": [
"npx skills add stellarlinkco/myclaude@do -g"
],
"install": "npx skills add stellarlinkco/myclaude@do -g",
"stars": 2753,
"repoUrl": "https://github.com/stellarlinkco/myclaude",
"aliases": [
"do",
"stellarlinkco",
"do",
"skill",
"スキル"
]
},
{
"id": "skill-stellarlinkco-myclaude-skills-harness",
"priority": 435,
"category": "community",
"type": "skill",
"want": "複数セッションにまたがる長時間のエージェント作業を続けたい",
"feature": "stellarlinkco/myclaude",
"summary": "進捗のチェックポイント・失敗からの復旧・タスク依存の管理を備え、コンテキストをまたぐ長時間のエージェント作業を支える。",
"trigger": "/harness コマンドで、進捗の保存・中断からの再開・失敗からの復旧が要る長時間タスクを扱うとき。",
"commands": [
"npx skills add stellarlinkco/myclaude@harness -g"
],
"install": "npx skills add stellarlinkco/myclaude@harness -g",
"stars": 2753,
"repoUrl": "https://github.com/stellarlinkco/myclaude",
"aliases": [
"harness",
"stellarlinkco",
"harness",
"skill",
"スキル"
]
},
{
"id": "skill-stellarlinkco-myclaude-skills-omo",
"priority": 436,
"category": "community",
"type": "skill",
"want": "複数エージェントでコード調査から修正まで進めたい",
"feature": "stellarlinkco/myclaude",
"summary": "コード分析・バグ調査・修正計画・実装を、タスクの種類とリスクに応じた最小構成のエージェントで進める。",
"trigger": "/omo で、コード分析・バグ調査・修正計画・実装を複数エージェントに割り振るとき。",
"commands": [
"npx skills add stellarlinkco/myclaude@omo -g"
],
"install": "npx skills add stellarlinkco/myclaude@omo -g",
"stars": 2753,
"repoUrl": "https://github.com/stellarlinkco/myclaude",
"aliases": [
"omo",
"stellarlinkco",
"omo",
"skill",
"スキル"
]
},
{
"id": "skill-stellarlinkco-myclaude-skills-product-requirements",
"priority": 437,
"category": "community",
"type": "skill",
"want": "要件を整理してPRDを作りたい",
"feature": "stellarlinkco/myclaude",
"summary": "プロダクトオーナー役として対話しながら要件を集めて分析し、PRDを作る。品質スコアで抜けを詰める。",
"trigger": "プロダクト要件の整理・機能仕様・PRD作成を求められたとき。",
"commands": [
"npx skills add stellarlinkco/myclaude@product-requirements -g"
],
"install": "npx skills add stellarlinkco/myclaude@product-requirements -g",
"stars": 2753,
"repoUrl": "https://github.com/stellarlinkco/myclaude",
"aliases": [
"product-requirements",
"stellarlinkco",
"product-requirements",
"skill",
"スキル"
]
},
{
"id": "skill-stellarlinkco-myclaude-skills-prototype-prompt-generator",
"priority": 438,
"category": "community",
"type": "skill",
"want": "UI/UXプロトタイプ用のプロンプトを作りたい",
"feature": "stellarlinkco/myclaude",
"summary": "UI/UXプロトタイプを作るための構造化プロンプトを生成する。iOS・Material・Ant Design Mobile 等に対応。",
"trigger": "「プロトタイプ用プロンプトを作る」「モバイルアプリを設計」「UI仕様を生成」等を求められたとき。",
"commands": [
"npx skills add stellarlinkco/myclaude@prototype-prompt-generator -g"
],
"install": "npx skills add stellarlinkco/myclaude@prototype-prompt-generator -g",
"stars": 2753,
"repoUrl": "https://github.com/stellarlinkco/myclaude",
"aliases": [
"prototype-prompt-generator",
"stellarlinkco",
"prototype-prompt-generator",
"skill",
"スキル"
]
},
{
"id": "skill-butterbase-ai-butterbase-butterbase",
"priority": 439,
"category": "community",
"type": "skill",
"want": "MCP付きのオープンソースBaaSを使いたい",
"feature": "butterbase-ai/butterbase",
"summary": "Postgres・認証・ストレージ・関数・AIゲートウェイを備え、MCPサーバーを内蔵したオープンソースのBaaS。",
"trigger": "",
"commands": [
"npx skills add butterbase-ai/butterbase -g"
],
"install": "npx skills add butterbase-ai/butterbase -g",
"stars": 2707,
"repoUrl": "https://github.com/butterbase-ai/butterbase",
"aliases": [
"butterbase",
"butterbase-ai",
"butterbase",
"skill",
"スキル"
]
},
{
"id": "skill-kokiainet-anti-distill-anti-distill",
"priority": 440,
"category": "community",
"type": "skill",
"want": "anti-distill",
"feature": "kokiainet/anti-distill",
"summary": "Anti-distillation for employee Skills. Clean your skill files — looks complete, but core knowledge removed. | 反蒸馏：清洗你被迫写的 Skill 文件，看起来完整，但核心知识已被抽掉。",
"trigger": "",
"commands": [
"npx skills add kokiainet/anti-distill -g"
],
"install": "npx skills add kokiainet/anti-distill -g",
"stars": 2498,
"repoUrl": "https://github.com/kokiainet/anti-distill",
"aliases": [
"anti-distill",
"kokiainet",
"anti-distill",
"skill",
"スキル"
]
},
{
"id": "skill-upstash-ratelimit-js-skills",
"priority": 441,
"category": "community",
"type": "skill",
"want": "Upstashでレート制限を実装したい",
"feature": "upstash/ratelimit-js",
"summary": "Redis Rate Limit の TypeScript SDK について、セットアップ手順・基本の使い方・応用ドキュメントへの案内をまとめる。",
"trigger": "",
"commands": [
"npx skills add upstash/ratelimit-js -g"
],
"install": "npx skills add upstash/ratelimit-js -g",
"stars": 2057,
"repoUrl": "https://github.com/upstash/ratelimit-js",
"aliases": [
"skills",
"upstash",
"upstash-ratelimit-ts",
"skill",
"スキル"
]
},
{
"id": "skill-adamlyttleapps-claude-skill-aso-appstore-screenshots-claude-skill-aso-appstore-screenshots",
"priority": 442,
"category": "community",
"type": "skill",
"want": "aso-appstore-screenshots",
"feature": "adamlyttleapps/claude-skill-aso-appstore-screenshots",
"summary": "Generate high-converting App Store screenshots by analyzing your app's codebase, discovering core benefits, and creating ASO-optimized screenshot images using Nano Banana Pro.",
"trigger": "",
"commands": [
"npx skills add adamlyttleapps/claude-skill-aso-appstore-screenshots -g"
],
"install": "npx skills add adamlyttleapps/claude-skill-aso-appstore-screenshots -g",
"stars": 1880,
"repoUrl": "https://github.com/adamlyttleapps/claude-skill-aso-appstore-screenshots",
"aliases": [
"claude-skill-aso-appstore-screenshots",
"adamlyttleapps",
"aso-appstore-screenshots",
"skill",
"スキル"
]
},
{
"id": "skill-langchat-langchat-skills",
"priority": 443,
"category": "community",
"type": "skill",
"want": "vben",
"feature": "LangChat/langchat",
"summary": "Vben Admin 5.0 前端框架开发技能。用于开发基于 Vue3、Vite、TypeScript 的中后台管理系统。",
"trigger": "",
"commands": [
"npx skills add LangChat/langchat -g"
],
"install": "npx skills add LangChat/langchat -g",
"stars": 1392,
"repoUrl": "https://github.com/LangChat/langchat",
"aliases": [
"skills",
"LangChat",
"vben",
"skill",
"スキル"
]
},
{
"id": "skill-itsmostafa-aws-agent-skills-skills-api-gateway",
"priority": 444,
"category": "community",
"type": "skill",
"want": "api-gateway",
"feature": "itsmostafa/aws-agent-skills",
"summary": "AWS API Gateway for REST and HTTP API management.",
"trigger": "Use when creating APIs, configuring integrations, setting up authorization, managing stages, implementing rate limiting, or troubleshooting API issues.",
"commands": [
"npx skills add itsmostafa/aws-agent-skills@api-gateway -g"
],
"install": "npx skills add itsmostafa/aws-agent-skills@api-gateway -g",
"stars": 1175,
"repoUrl": "https://github.com/itsmostafa/aws-agent-skills",
"aliases": [
"api-gateway",
"itsmostafa",
"api-gateway",
"skill",
"スキル"
]
},
{
"id": "skill-itsmostafa-aws-agent-skills-skills-bedrock",
"priority": 445,
"category": "community",
"type": "skill",
"want": "bedrock",
"feature": "itsmostafa/aws-agent-skills",
"summary": "AWS Bedrock foundation models for generative AI.",
"trigger": "Use when invoking foundation models, building AI applications, creating embeddings, configuring model access, or implementing RAG patterns.",
"commands": [
"npx skills add itsmostafa/aws-agent-skills@bedrock -g"
],
"install": "npx skills add itsmostafa/aws-agent-skills@bedrock -g",
"stars": 1175,
"repoUrl": "https://github.com/itsmostafa/aws-agent-skills",
"aliases": [
"bedrock",
"itsmostafa",
"bedrock",
"skill",
"スキル"
]
},
{
"id": "skill-itsmostafa-aws-agent-skills-skills-cloudformation",
"priority": 446,
"category": "community",
"type": "skill",
"want": "cloudformation",
"feature": "itsmostafa/aws-agent-skills",
"summary": "AWS CloudFormation infrastructure as code for stack management.",
"trigger": "Use when writing templates, deploying stacks, managing drift, troubleshooting deployments, or organizing infrastructure with nested stacks.",
"commands": [
"npx skills add itsmostafa/aws-agent-skills@cloudformation -g"
],
"install": "npx skills add itsmostafa/aws-agent-skills@cloudformation -g",
"stars": 1175,
"repoUrl": "https://github.com/itsmostafa/aws-agent-skills",
"aliases": [
"cloudformation",
"itsmostafa",
"cloudformation",
"skill",
"スキル"
]
},
{
"id": "skill-itsmostafa-aws-agent-skills-skills-cloudwatch",
"priority": 447,
"category": "community",
"type": "skill",
"want": "cloudwatch",
"feature": "itsmostafa/aws-agent-skills",
"summary": "AWS CloudWatch monitoring for logs, metrics, alarms, and dashboards.",
"trigger": "Use when setting up monitoring, creating alarms, querying logs with Insights, configuring metric filters, building dashboards, or troubleshooting application issues.",
"commands": [
"npx skills add itsmostafa/aws-agent-skills@cloudwatch -g"
],
"install": "npx skills add itsmostafa/aws-agent-skills@cloudwatch -g",
"stars": 1175,
"repoUrl": "https://github.com/itsmostafa/aws-agent-skills",
"aliases": [
"cloudwatch",
"itsmostafa",
"cloudwatch",
"skill",
"スキル"
]
},
{
"id": "skill-itsmostafa-aws-agent-skills-skills-cognito",
"priority": 448,
"category": "community",
"type": "skill",
"want": "cognito",
"feature": "itsmostafa/aws-agent-skills",
"summary": "AWS Cognito user authentication and authorization service.",
"trigger": "Use when setting up user pools, configuring identity pools, implementing OAuth flows, managing user attributes, or integrating with social identity providers.",
"commands": [
"npx skills add itsmostafa/aws-agent-skills@cognito -g"
],
"install": "npx skills add itsmostafa/aws-agent-skills@cognito -g",
"stars": 1175,
"repoUrl": "https://github.com/itsmostafa/aws-agent-skills",
"aliases": [
"cognito",
"itsmostafa",
"cognito",
"skill",
"スキル"
]
},
{
"id": "skill-itsmostafa-aws-agent-skills-skills-dynamodb",
"priority": 449,
"category": "community",
"type": "skill",
"want": "dynamodb",
"feature": "itsmostafa/aws-agent-skills",
"summary": "AWS DynamoDB NoSQL database for scalable data storage.",
"trigger": "Use when designing table schemas, writing queries, configuring indexes, managing capacity, implementing single-table design, or troubleshooting performance issues.",
"commands": [
"npx skills add itsmostafa/aws-agent-skills@dynamodb -g"
],
"install": "npx skills add itsmostafa/aws-agent-skills@dynamodb -g",
"stars": 1175,
"repoUrl": "https://github.com/itsmostafa/aws-agent-skills",
"aliases": [
"dynamodb",
"itsmostafa",
"dynamodb",
"skill",
"スキル"
]
},
{
"id": "skill-itsmostafa-aws-agent-skills-skills-ec2",
"priority": 450,
"category": "community",
"type": "skill",
"want": "ec2",
"feature": "itsmostafa/aws-agent-skills",
"summary": "AWS EC2 virtual machine management — instances, security groups, key pairs, AMIs, EBS volumes, Auto Scaling Groups, Spot Instances, Session Manager, placement groups, and instance lifecycle automation.\nTrigger on ANY of these, even when EC2 isn't named explicitly: - Launching or provisioning: \"spin up a server\", \"create a VM\", \"new instance\", \"run-instances\", mention of instance types (t3, m5, c5, r6, g5, p4d, t4g, c7g, etc.) - SSH / connectivity problems: \"connection refused\", \"connection timed out\", \"permission denied publickey\", \"can't connect to my instance\", \"SSH not working\" - Instance management: resize, stop, start, terminate, reboot, change instance type - Cost optimization: stop dev instances overnight, save money on EC2, spot vs on-demand, reserved instances - Auto Scaling: ASG, launch template, mixed instances policy, scale to zero, scheduled scaling - Spot Instances: spot fleet, spot interruption, capacity-optimized, price-capacity-optimized - AMIs and backups: create image, custom AMI, EBS snapshot, DLM lifecycle policy, copy AMI - Monitoring: EC2 CPU utilization, CloudWatch metrics for instance, instance status checks, console output - Access methods: Session Manager, EC2 Instance Connect, bastion host, port forwarding - Security: IMDSv2, instance metadata, IAM role on instance, security group rules - User data and bootstrap scripts, cloud-init",
"trigger": "",
"commands": [
"npx skills add itsmostafa/aws-agent-skills@ec2 -g"
],
"install": "npx skills add itsmostafa/aws-agent-skills@ec2 -g",
"stars": 1175,
"repoUrl": "https://github.com/itsmostafa/aws-agent-skills",
"aliases": [
"ec2",
"itsmostafa",
"ec2",
"skill",
"スキル"
]
},
{
"id": "skill-itsmostafa-aws-agent-skills-skills-ecs",
"priority": 451,
"category": "community",
"type": "skill",
"want": "ecs",
"feature": "itsmostafa/aws-agent-skills",
"summary": "AWS ECS container orchestration for running Docker containers.",
"trigger": "Use when deploying containerized applications, configuring task definitions, setting up services, managing clusters, or troubleshooting container issues.",
"commands": [
"npx skills add itsmostafa/aws-agent-skills@ecs -g"
],
"install": "npx skills add itsmostafa/aws-agent-skills@ecs -g",
"stars": 1175,
"repoUrl": "https://github.com/itsmostafa/aws-agent-skills",
"aliases": [
"ecs",
"itsmostafa",
"ecs",
"skill",
"スキル"
]
},
{
"id": "skill-do1e-mijia-api-skills",
"priority": 452,
"category": "community",
"type": "skill",
"want": "mijia-api",
"feature": "Do1e/mijia-api",
"summary": "通过 `uvx mijiaAPI` CLI 控制米家智能设备。适用于：列出米家设备/家庭/场景/耗材、\n获取或设置设备属性、执行设备动作、查询统计数据、运行场景、通过小爱音箱执行自然语言命令或播放文本。\n触发词包括\"控制米家设备\"、\"米家\"、\"mijia\"、\"列出设备\"、\"设置亮度\"、\"打开灯\"、\n\"执行动作\"、\"统计数据\"、\"耗电量\"、\"运行场景\"、\"小爱音箱\"、\"耗材\"、\"场景\"。",
"trigger": "",
"commands": [
"npx skills add Do1e/mijia-api -g"
],
"install": "npx skills add Do1e/mijia-api -g",
"stars": 1078,
"repoUrl": "https://github.com/Do1e/mijia-api",
"aliases": [
"skills",
"Do1e",
"mijia-api",
"skill",
"スキル"
]
},
{
"id": "skill-upstash-redis-js-skills",
"priority": 453,
"category": "community",
"type": "skill",
"want": "redis-js",
"feature": "upstash/redis-js",
"summary": "Work with the Upstash Redis JavaScript/TypeScript SDK for serverless Redis operations. Use for caching, session storage, rate limiting, leaderboards, full-text search (querying, filtering, aggregating with @upstash/redis search extension), and all Redis data structures. Supports automatic serialization/deserialization of JavaScript types. Search also available via @upstash/search-redis and @upstash/search-ioredis adapters for TCP clients.",
"trigger": "",
"commands": [
"npx skills add upstash/redis-js -g"
],
"install": "npx skills add upstash/redis-js -g",
"stars": 988,
"repoUrl": "https://github.com/upstash/redis-js",
"aliases": [
"skills",
"upstash",
"redis-js",
"skill",
"スキル"
]
},
{
"id": "skill-shadcnspace-shadcnspace-.agents-skills-shadcnspace",
"priority": 454,
"category": "community",
"type": "skill",
"want": "shadcnspace",
"feature": "shadcnspace/shadcnspace",
"summary": "Production UI component library with MCP server integration, 100+ blocks, templates, and dashboard layouts. Use this skill when building modern React and Next.js UI, designing landing pages, selecting dashboard layouts, creating marketing sections, or replacing generic shadcn/ui components with production-grade ShadcnSpace blocks.",
"trigger": "",
"commands": [
"npx skills add shadcnspace/shadcnspace@shadcnspace -g"
],
"install": "npx skills add shadcnspace/shadcnspace@shadcnspace -g",
"stars": 935,
"repoUrl": "https://github.com/shadcnspace/shadcnspace",
"aliases": [
"shadcnspace",
"shadcnspace",
"shadcnspace",
"skill",
"スキル"
]
},
{
"id": "skill-shadcnspace-shadcnspace-shadcnspace",
"priority": 455,
"category": "community",
"type": "skill",
"want": "shadcnspace",
"feature": "shadcnspace/shadcnspace",
"summary": "Production UI component library with MCP server integration, 100+ blocks, templates, and dashboard layouts. Use this skill when building modern React and Next.js UI, designing landing pages, selecting dashboard layouts, creating marketing sections, or replacing generic shadcn/ui components with production-grade ShadcnSpace blocks.",
"trigger": "",
"commands": [
"npx skills add shadcnspace/shadcnspace@shadcnspace -g"
],
"install": "npx skills add shadcnspace/shadcnspace@shadcnspace -g",
"stars": 935,
"repoUrl": "https://github.com/shadcnspace/shadcnspace",
"aliases": [
"shadcnspace",
"shadcnspace",
"shadcnspace",
"skill",
"スキル"
]
},
{
"id": "skill-shadcnspace-shadcnspace-public",
"priority": 456,
"category": "community",
"type": "skill",
"want": "shadcnspace",
"feature": "shadcnspace/shadcnspace",
"summary": "Production UI component library with MCP server integration, 100+ blocks, templates, and dashboard layouts. Use this skill when building modern React and Next.js UI, designing landing pages, selecting dashboard layouts, creating marketing sections, or replacing generic shadcn/ui components with production-grade ShadcnSpace blocks.",
"trigger": "",
"commands": [
"npx skills add shadcnspace/shadcnspace@public -g"
],
"install": "npx skills add shadcnspace/shadcnspace@public -g",
"stars": 935,
"repoUrl": "https://github.com/shadcnspace/shadcnspace",
"aliases": [
"public",
"shadcnspace",
"shadcnspace",
"skill",
"スキル"
]
},
{
"id": "skill-shadcnspace-shadcnspace-skills-shadcnspace",
"priority": 457,
"category": "community",
"type": "skill",
"want": "shadcnspace",
"feature": "shadcnspace/shadcnspace",
"summary": "Production UI component library with MCP server integration, 100+ blocks, templates, and dashboard layouts. Use this skill when building modern React and Next.js UI, designing landing pages, selecting dashboard layouts, creating marketing sections, or replacing generic shadcn/ui components with production-grade ShadcnSpace blocks.",
"trigger": "",
"commands": [
"npx skills add shadcnspace/shadcnspace@shadcnspace -g"
],
"install": "npx skills add shadcnspace/shadcnspace@shadcnspace -g",
"stars": 935,
"repoUrl": "https://github.com/shadcnspace/shadcnspace",
"aliases": [
"shadcnspace",
"shadcnspace",
"shadcnspace",
"skill",
"スキル"
]
},
{
"id": "skill-yusukebe-ax-skills-ax",
"priority": 458,
"category": "community",
"type": "skill",
"want": "ax",
"feature": "yusukebe/ax",
"summary": "Use the ax CLI instead of curl + throwaway parsing scripts whenever you fetch a URL, explore an unknown web page, or extract structured data from HTML. Trigger whenever you are about to write an inline script (python3 heredoc, node -e, regex over HTML) or a bare curl for one-off web fetching, scraping, or page exploration.",
"trigger": "",
"commands": [
"npx skills add yusukebe/ax -g"
],
"install": "npx skills add yusukebe/ax -g",
"stars": 744,
"repoUrl": "https://github.com/yusukebe/ax",
"aliases": [
"ax",
"yusukebe",
"ax",
"skill",
"スキル"
]
},
{
"id": "skill-op7418-document-illustrator-skill-document-illustrator-skill",
"priority": 459,
"category": "community",
"type": "skill",
"want": "document-illustrator",
"feature": "op7418/Document-illustrator-skill",
"summary": "基于文档内容自动生成配图。AI 智能分析文档结构，归纳核心要点， 为每个主题生成符合特定风格的配图。支持封面图生成和自定义图片比例。 使用场景：当用户需要为文档、文章、笔记生成配图时。 关键词：配图、插图、illustration、generate images、document images",
"trigger": "",
"commands": [
"npx skills add op7418/Document-illustrator-skill -g"
],
"install": "npx skills add op7418/Document-illustrator-skill -g",
"stars": 614,
"repoUrl": "https://github.com/op7418/Document-illustrator-skill",
"aliases": [
"Document-illustrator-skill",
"op7418",
"document-illustrator",
"skill",
"スキル"
]
},
{
"id": "skill-ahmadawais-ramadan-cli-skills",
"priority": 460,
"category": "community",
"type": "skill",
"want": "skills",
"feature": "ahmadawais/ramadan-cli",
"summary": "CLI to check Sehar and Iftar times in Ramadan anywhere in the world.",
"trigger": "",
"commands": [
"npx skills add ahmadawais/ramadan-cli -g"
],
"install": "npx skills add ahmadawais/ramadan-cli -g",
"stars": 604,
"repoUrl": "https://github.com/ahmadawais/ramadan-cli",
"aliases": [
"skills",
"ahmadawais",
"skills",
"skill",
"スキル"
]
},
{
"id": "skill-butterbase-ai-butterbase-skills-skills-agents",
"priority": 461,
"category": "community",
"type": "skill",
"want": "agents",
"feature": "butterbase-ai/butterbase-skills",
"summary": "Use when designing, deploying, or debugging a Butterbase Agent (declarative LLM/tool graph), registering an MCP server for tool use, or wiring access controls and rate limits. Agents are first-class app resources defined by a `graph_spec` and invoked over `/v1/<app_id>/agents/<name>/runs`.",
"trigger": "Use when designing, deploying, or debugging a Butterbase Agent (declarative LLM/tool graph), registering an MCP server for tool use, or wiring access controls and rate limits. Agents are first-class app resources defined by a `graph_spec` and invoked over `/v1/<app_id>/agents/<name>/runs`.",
"commands": [
"npx skills add butterbase-ai/butterbase-skills@agents -g"
],
"install": "npx skills add butterbase-ai/butterbase-skills@agents -g",
"stars": 537,
"repoUrl": "https://github.com/butterbase-ai/butterbase-skills",
"aliases": [
"agents",
"butterbase-ai",
"agents",
"skill",
"スキル"
]
},
{
"id": "skill-butterbase-ai-butterbase-skills-skills-ai",
"priority": 462,
"category": "community",
"type": "skill",
"want": "ai",
"feature": "butterbase-ai/butterbase-skills",
"summary": "Use when calling the app's AI gateway from agent tools — chat completions, embeddings, listing models, configuring defaults or BYOK, reading token/cost usage, polling video jobs or preparing declared fictional image references",
"trigger": "Use when calling the app's AI gateway from agent tools — chat completions, embeddings, listing models, configuring defaults or BYOK, reading token/cost usage, polling video jobs or preparing declared fictional image references",
"commands": [
"npx skills add butterbase-ai/butterbase-skills@ai -g"
],
"install": "npx skills add butterbase-ai/butterbase-skills@ai -g",
"stars": 537,
"repoUrl": "https://github.com/butterbase-ai/butterbase-skills",
"aliases": [
"ai",
"butterbase-ai",
"ai",
"skill",
"スキル"
]
},
{
"id": "skill-butterbase-ai-butterbase-skills-skills-auth-setup",
"priority": 463,
"category": "community",
"type": "skill",
"want": "auth-setup",
"feature": "butterbase-ai/butterbase-skills",
"summary": "Use when configuring OAuth providers (Google/GitHub/Apple/X/etc.), setting up post-login auth hooks, tuning JWT lifetimes, or generating service API keys",
"trigger": "Use when configuring OAuth providers (Google/GitHub/Apple/X/etc.), setting up post-login auth hooks, tuning JWT lifetimes, or generating service API keys",
"commands": [
"npx skills add butterbase-ai/butterbase-skills@auth-setup -g"
],
"install": "npx skills add butterbase-ai/butterbase-skills@auth-setup -g",
"stars": 537,
"repoUrl": "https://github.com/butterbase-ai/butterbase-skills",
"aliases": [
"auth-setup",
"butterbase-ai",
"auth-setup",
"skill",
"スキル"
]
},
{
"id": "skill-butterbase-ai-butterbase-skills-skills-build-app",
"priority": 464,
"category": "community",
"type": "skill",
"want": "build-app",
"feature": "butterbase-ai/butterbase-skills",
"summary": "Use when building a new Butterbase app from scratch, creating a full-stack application, or when the user asks to set up a complete backend with database, auth, and deployment",
"trigger": "Use when building a new Butterbase app from scratch, creating a full-stack application, or when the user asks to set up a complete backend with database, auth, and deployment",
"commands": [
"npx skills add butterbase-ai/butterbase-skills@build-app -g"
],
"install": "npx skills add butterbase-ai/butterbase-skills@build-app -g",
"stars": 537,
"repoUrl": "https://github.com/butterbase-ai/butterbase-skills",
"aliases": [
"build-app",
"butterbase-ai",
"build-app",
"skill",
"スキル"
]
},
{
"id": "skill-butterbase-ai-butterbase-skills-butterbase-skills",
"priority": 465,
"category": "community",
"type": "skill",
"want": "butterbase-skills",
"feature": "butterbase-ai/butterbase-skills",
"summary": "Claude Code plugin for Butterbase — 39 guided skills, 34 slash commands, and auto-configured MCP for the AI-native backend-as-a-service.",
"trigger": "",
"commands": [
"npx skills add butterbase-ai/butterbase-skills@butterbase-skills -g"
],
"install": "npx skills add butterbase-ai/butterbase-skills@butterbase-skills -g",
"stars": 537,
"repoUrl": "https://github.com/butterbase-ai/butterbase-skills",
"aliases": [
"butterbase-skills",
"butterbase-ai",
"butterbase-skills",
"skill",
"スキル"
]
},
{
"id": "skill-butterbase-ai-butterbase-skills-skills-contributing",
"priority": 466,
"category": "community",
"type": "skill",
"want": "contributing",
"feature": "butterbase-ai/butterbase-skills",
"summary": "Use when contributing to the Butterbase codebase, adding new MCP tools, creating API routes, writing migrations, or understanding the monorepo architecture",
"trigger": "Use when contributing to the Butterbase codebase, adding new MCP tools, creating API routes, writing migrations, or understanding the monorepo architecture",
"commands": [
"npx skills add butterbase-ai/butterbase-skills@contributing -g"
],
"install": "npx skills add butterbase-ai/butterbase-skills@contributing -g",
"stars": 537,
"repoUrl": "https://github.com/butterbase-ai/butterbase-skills",
"aliases": [
"contributing",
"butterbase-ai",
"contributing",
"skill",
"スキル"
]
},
{
"id": "skill-butterbase-ai-butterbase-skills-skills-debug-rls",
"priority": 467,
"category": "community",
"type": "skill",
"want": "debug-rls",
"feature": "butterbase-ai/butterbase-skills",
"summary": "Use when users report access denied errors, see wrong data, RLS policies are not working, or when troubleshooting Row-Level Security issues in Butterbase",
"trigger": "Use when users report access denied errors, see wrong data, RLS policies are not working, or when troubleshooting Row-Level Security issues in Butterbase",
"commands": [
"npx skills add butterbase-ai/butterbase-skills@debug-rls -g"
],
"install": "npx skills add butterbase-ai/butterbase-skills@debug-rls -g",
"stars": 537,
"repoUrl": "https://github.com/butterbase-ai/butterbase-skills",
"aliases": [
"debug-rls",
"butterbase-ai",
"debug-rls",
"skill",
"スキル"
]
},
{
"id": "skill-butterbase-ai-butterbase-skills-skills-deploy-frontend",
"priority": 468,
"category": "community",
"type": "skill",
"want": "deploy-frontend",
"feature": "butterbase-ai/butterbase-skills",
"summary": "Use when deploying a frontend (React, Next.js, or static HTML) to a live URL on Butterbase, or when troubleshooting deployment issues like MIME type errors or blank pages",
"trigger": "Use when deploying a frontend (React, Next.js, or static HTML) to a live URL on Butterbase, or when troubleshooting deployment issues like MIME type errors or blank pages",
"commands": [
"npx skills add butterbase-ai/butterbase-skills@deploy-frontend -g"
],
"install": "npx skills add butterbase-ai/butterbase-skills@deploy-frontend -g",
"stars": 537,
"repoUrl": "https://github.com/butterbase-ai/butterbase-skills",
"aliases": [
"deploy-frontend",
"butterbase-ai",
"deploy-frontend",
"skill",
"スキル"
]
},
{
"id": "skill-thereddeveloper-ply-engine-ply-engine",
"priority": 469,
"category": "community",
"type": "skill",
"want": "ply-engine",
"feature": "TheRedDeveloper/ply-engine",
"summary": "Complete implementation and design guide for Ply. Use this skill whenever a task involves ply-engine APIs, plyx workflows, or building UI in Rust with Ply.",
"trigger": "",
"commands": [
"npx skills add TheRedDeveloper/ply-engine -g"
],
"install": "npx skills add TheRedDeveloper/ply-engine -g",
"stars": 523,
"repoUrl": "https://github.com/TheRedDeveloper/ply-engine",
"aliases": [
"ply-engine",
"TheRedDeveloper",
"ply-engine",
"skill",
"スキル"
]
},
{
"id": "skill-browser-use-browser-harness-js-browser-harness-js",
"priority": 470,
"category": "community",
"type": "skill",
"want": "cdp",
"feature": "browser-use/browser-harness-js",
"summary": "Drive Chrome via the DevTools Protocol from JavaScript. Run JS snippets through the `browser-harness-js` CLI — it auto-spawns a long-lived bun HTTP server holding a fully-typed CDP `Session`, and every call (`browser-harness-js 'await session.Page.navigate(...)'`) executes against the same persistent connection. Session, active target, and globals survive across calls.",
"trigger": "Use when the user wants to automate, script, or inspect a Chrome browser via CDP — single tab or multi-tab, attach to existing Chrome or to a new one launched with --remote-debugging-port.",
"commands": [
"npx skills add browser-use/browser-harness-js -g"
],
"install": "npx skills add browser-use/browser-harness-js -g",
"stars": 514,
"repoUrl": "https://github.com/browser-use/browser-harness-js",
"aliases": [
"browser-harness-js",
"browser-use",
"cdp",
"skill",
"スキル"
]
},
{
"id": "skill-w3c-web-performance-skills",
"priority": 471,
"category": "community",
"type": "skill",
"want": "bikeshed-conversion",
"feature": "w3c/web-performance",
"summary": "Guidelines for converting W3C specs to Bikeshed format. Covers anchor ID preservation, dfn handling, and common pitfalls. Read this before any Bikeshed conversion or migration work.",
"trigger": "",
"commands": [
"npx skills add w3c/web-performance@skills -g"
],
"install": "npx skills add w3c/web-performance@skills -g",
"stars": 432,
"repoUrl": "https://github.com/w3c/web-performance",
"aliases": [
"skills",
"w3c",
"bikeshed-conversion",
"skill",
"スキル"
]
},
{
"id": "skill-w3c-web-performance-skills-bikeshed-conversion",
"priority": 472,
"category": "community",
"type": "skill",
"want": "bikeshed-conversion",
"feature": "w3c/web-performance",
"summary": "Convert a W3C spec from ReSpec (index.html) to Bikeshed (index.bs), keeping its anchors and exported terms stable",
"trigger": "",
"commands": [
"npx skills add w3c/web-performance@bikeshed-conversion -g"
],
"install": "npx skills add w3c/web-performance@bikeshed-conversion -g",
"stars": 432,
"repoUrl": "https://github.com/w3c/web-performance",
"aliases": [
"bikeshed-conversion",
"w3c",
"bikeshed-conversion",
"skill",
"スキル"
]
},
{
"id": "skill-w3c-web-performance-skills-publish-wg-minutes",
"priority": 473,
"category": "community",
"type": "skill",
"want": "publish-wg-minutes",
"feature": "w3c/web-performance",
"summary": "Process and publish WebPerfWG meeting minutes from Google Docs zip exports. Read this before handling any WebPerfWG meeting minute zip files.",
"trigger": "",
"commands": [
"npx skills add w3c/web-performance@publish-wg-minutes -g"
],
"install": "npx skills add w3c/web-performance@publish-wg-minutes -g",
"stars": 432,
"repoUrl": "https://github.com/w3c/web-performance",
"aliases": [
"publish-wg-minutes",
"w3c",
"publish-wg-minutes",
"skill",
"スキル"
]
},
{
"id": "skill-likaku-mck-ppt-design-skill-mck-ppt-design-skill",
"priority": 474,
"category": "community",
"type": "skill",
"want": "mck-ppt-design",
"feature": "likaku/Mck-ppt-design-skill",
"summary": "Create professional, consultant-grade PowerPoint presentations from scratch using MckEngine (python-pptx wrapper) with McKinsey-style design.",
"trigger": "Use when user asks to create slides, pitch decks, business presentations, strategy decks, quarterly reviews, board meeting slides, or any professional PPTX. AI calls eng.cover(), eng.donut(), eng.timeline() etc — 62 active layout methods across 8 categories (structure, data, framework, comparison, narrative, timeline, team, charts, images, advanced viz, dashboards, visual storytelling), consistent typography, zero file-corruption issues, BLOCK_ARC native shapes for circular charts (donut, pie, gauge), production-hardened guard rails for spacing, overflow, legend consistency, title style uniformity, dynamic sizing for variable-count layouts, horizontal item overflow protection, chart rendering, and AI-generated cover images via Tencent Hunyuan 2.0 with professional cutout, cool grey-blue tint, and McKinsey-style Bézier ribbon decoration.",
"commands": [
"npx skills add likaku/Mck-ppt-design-skill -g"
],
"install": "npx skills add likaku/Mck-ppt-design-skill -g",
"stars": 385,
"repoUrl": "https://github.com/likaku/Mck-ppt-design-skill",
"aliases": [
"Mck-ppt-design-skill",
"likaku",
"mck-ppt-design",
"skill",
"スキル"
]
},
{
"id": "skill-microprediction-precise-.claude-skills-assess-covariance-method",
"priority": 475,
"category": "community",
"type": "skill",
"want": "assess-covariance-method",
"feature": "microprediction/precise",
"summary": "Rigorously and honestly assess a NEW or proposed covariance / correlation / precision estimator, or a new covariance scoring rule, using precise.",
"trigger": "Use when someone proposes, asks to evaluate, or wants to compare a covariance methodology. Covers implementing it to the contract, conformance, benchmarking against the registry, out-of-sample validation, and statistically defensible inference.",
"commands": [
"npx skills add microprediction/precise@assess-covariance-method -g"
],
"install": "npx skills add microprediction/precise@assess-covariance-method -g",
"stars": 340,
"repoUrl": "https://github.com/microprediction/precise",
"aliases": [
"assess-covariance-method",
"microprediction",
"assess-covariance-method",
"skill",
"スキル"
]
},
{
"id": "skill-microprediction-precise-.claude-skills-choose-covariance-estimator",
"priority": 476,
"category": "community",
"type": "skill",
"want": "choose-covariance-estimator",
"feature": "microprediction/precise",
"summary": "Pick which precise covariance estimator to use for a given dataset.",
"trigger": "Use when you have data X and are unsure which estimator fits its dimension, conditioning, or tail behavior. Wraps precise.suggest() and covariance_features().",
"commands": [
"npx skills add microprediction/precise@choose-covariance-estimator -g"
],
"install": "npx skills add microprediction/precise@choose-covariance-estimator -g",
"stars": 340,
"repoUrl": "https://github.com/microprediction/precise",
"aliases": [
"choose-covariance-estimator",
"microprediction",
"choose-covariance-estimator",
"skill",
"スキル"
]
},
{
"id": "skill-microprediction-precise-.claude-skills-estimate-online-covariance",
"priority": 477,
"category": "community",
"type": "skill",
"want": "estimate-online-covariance",
"feature": "microprediction/precise",
"summary": "Estimate a covariance / correlation / precision matrix incrementally with precise.",
"trigger": "Use when data arrives as a stream and you want the matrix updated per observation, or when you want an online (partial_fit) drop-in for sklearn.covariance, which is batch-only.",
"commands": [
"npx skills add microprediction/precise@estimate-online-covariance -g"
],
"install": "npx skills add microprediction/precise@estimate-online-covariance -g",
"stars": 340,
"repoUrl": "https://github.com/microprediction/precise",
"aliases": [
"estimate-online-covariance",
"microprediction",
"estimate-online-covariance",
"skill",
"スキル"
]
},
{
"id": "skill-microprediction-precise-.claude-skills-keyed-dynamic-universe",
"priority": 478,
"category": "community",
"type": "skill",
"want": "keyed-dynamic-universe",
"feature": "microprediction/precise",
"summary": "Maintain an online covariance over named series whose set changes over time (e.g. assets entering and leaving).",
"trigger": "Use when observations arrive as dicts keyed by name rather than fixed-length vectors. Wraps precise's keyed / FixedUniverse / DynamicUniverse adapters.",
"commands": [
"npx skills add microprediction/precise@keyed-dynamic-universe -g"
],
"install": "npx skills add microprediction/precise@keyed-dynamic-universe -g",
"stars": 340,
"repoUrl": "https://github.com/microprediction/precise",
"aliases": [
"keyed-dynamic-universe",
"microprediction",
"keyed-dynamic-universe",
"skill",
"スキル"
]
},
{
"id": "skill-microprediction-precise-precise",
"priority": 479,
"category": "community",
"type": "skill",
"want": "precise",
"feature": "microprediction/precise",
"summary": "Online (incremental) covariance, correlation, and precision estimation in Python — the streaming complement to sklearn.covariance.",
"trigger": "Use when code needs a covariance/correlation matrix updated per observation, recomputes np.cov/np.corrcoef in a rolling loop, must judge or compare covariance estimates, or proposes a new covariance methodology. Points to task-specific skills.",
"commands": [
"npx skills add microprediction/precise@precise -g"
],
"install": "npx skills add microprediction/precise@precise -g",
"stars": 340,
"repoUrl": "https://github.com/microprediction/precise",
"aliases": [
"precise",
"microprediction",
"precise",
"skill",
"スキル"
]
},
{
"id": "skill-microprediction-precise-.claude-skills-score-covariance-estimate",
"priority": 480,
"category": "community",
"type": "skill",
"want": "score-covariance-estimate",
"feature": "microprediction/precise",
"summary": "Score and compare covariance estimates with precise's assessor panel.",
"trigger": "Use when you need to judge an estimate out-of-sample or rank competing estimators — and especially in high dimensions, where the plain held-out likelihood is misleading.",
"commands": [
"npx skills add microprediction/precise@score-covariance-estimate -g"
],
"install": "npx skills add microprediction/precise@score-covariance-estimate -g",
"stars": 340,
"repoUrl": "https://github.com/microprediction/precise",
"aliases": [
"score-covariance-estimate",
"microprediction",
"score-covariance-estimate",
"skill",
"スキル"
]
},
{
"id": "skill-sigcli-sigcli-skills-bilibili",
"priority": 481,
"category": "community",
"type": "skill",
"want": "bilibili",
"feature": "sigcli/sigcli",
"summary": "Interact with Bilibili (B站) — browse trending videos, view video details, read comments, search videos and users, view user profiles, like, coin, and favorite videos. Use this skill whenever the user mentions Bilibili, B站, wants to browse Bilibili content, search Bilibili videos, read Bilibili comments, look up Bilibili users, or interact with Bilibili content. Also trigger when the user pastes a Bilibili URL (e.g. bilibili.com/video/BV...) or mentions a BV ID.",
"trigger": "",
"commands": [
"npx skills add sigcli/sigcli@bilibili -g"
],
"install": "npx skills add sigcli/sigcli@bilibili -g",
"stars": 293,
"repoUrl": "https://github.com/sigcli/sigcli",
"aliases": [
"bilibili",
"sigcli",
"bilibili",
"skill",
"スキル"
]
},
{
"id": "skill-sigcli-sigcli-skills-douyin",
"priority": 482,
"category": "community",
"type": "skill",
"want": "douyin",
"feature": "sigcli/sigcli",
"summary": "Provide authenticated cookies for Douyin (抖音/TikTok China) — two providers: douyin (www.douyin.com for scraping) and douyin-live (live.douyin.com for livestream). Use this skill whenever the user needs Douyin cookies for scraping tools like DouYin_Spider, or needs to authenticate with Douyin services. Trigger when the user mentions 抖音, Douyin, TikTok China, douyin cookies, or wants to use tools that require Douyin login cookies.",
"trigger": "",
"commands": [
"npx skills add sigcli/sigcli@douyin -g"
],
"install": "npx skills add sigcli/sigcli@douyin -g",
"stars": 293,
"repoUrl": "https://github.com/sigcli/sigcli",
"aliases": [
"douyin",
"sigcli",
"douyin",
"skill",
"スキル"
]
},
{
"id": "skill-sigcli-sigcli-skills-hackernews",
"priority": 483,
"category": "community",
"type": "skill",
"want": "hackernews",
"feature": "sigcli/sigcli",
"summary": "Interact with Hacker News (news.ycombinator.com) — browse top, new, and best stories, read item details and comment threads, look up user profiles, and search posts via Algolia. Use this skill whenever the user mentions Hacker News, HN, YCombinator news, ycombinator.com, news.ycombinator.com, wants to browse tech news, read HN discussions, search HN posts, or look up HN users. Also trigger when the user pastes an HN URL (e.g. news.ycombinator.com/item?id=12345). Keywords: Hacker News, HN, YC, ycombinator, tech news, Show HN, Ask HN, HN front page.",
"trigger": "",
"commands": [
"npx skills add sigcli/sigcli@hackernews -g"
],
"install": "npx skills add sigcli/sigcli@hackernews -g",
"stars": 293,
"repoUrl": "https://github.com/sigcli/sigcli",
"aliases": [
"hackernews",
"sigcli",
"hackernews",
"skill",
"スキル"
]
},
{
"id": "skill-sigcli-sigcli-skills-linkedin",
"priority": 484,
"category": "community",
"type": "skill",
"want": "linkedin",
"feature": "sigcli/sigcli",
"summary": "Interact with LinkedIn — view your profile, browse other profiles, read the feed, search jobs/posts/people, get job details, create posts, like/unlike posts, comment, send connection requests, and follow/unfollow users. Use this skill whenever the user mentions LinkedIn, wants to search for jobs or people, read their LinkedIn feed, view a profile, get job details, create a post, like or comment on content, send a connection request, or follow someone. Also trigger when the user pastes a LinkedIn URL (e.g. linkedin.com/in/..., linkedin.com/jobs/view/...) or mentions LinkedIn networking.",
"trigger": "",
"commands": [
"npx skills add sigcli/sigcli@linkedin -g"
],
"install": "npx skills add sigcli/sigcli@linkedin -g",
"stars": 293,
"repoUrl": "https://github.com/sigcli/sigcli",
"aliases": [
"linkedin",
"sigcli",
"linkedin",
"skill",
"スキル"
]
},
{
"id": "skill-sigcli-sigcli-skills-msteams",
"priority": 485,
"category": "community",
"type": "skill",
"want": "msteams",
"feature": "sigcli/sigcli",
"summary": "Interact with Microsoft Teams — send and read messages, search conversations, look up people, check calendar, get meeting transcripts, and manage chats. Use this skill whenever the user mentions Teams, MS Teams, Microsoft Teams, wants to send a message, read chat history, search conversations, look up a colleague, check their calendar, find meeting recordings or transcripts, see direct reports or manager, or do anything involving Teams communication. Also trigger when the user asks about scheduling, org chart, people search, or wants to message someone.",
"trigger": "",
"commands": [
"npx skills add sigcli/sigcli@msteams -g"
],
"install": "npx skills add sigcli/sigcli@msteams -g",
"stars": 293,
"repoUrl": "https://github.com/sigcli/sigcli",
"aliases": [
"msteams",
"sigcli",
"msteams",
"skill",
"スキル"
]
},
{
"id": "skill-sigcli-sigcli-skills-outlook",
"priority": 486,
"category": "community",
"type": "skill",
"want": "outlook",
"feature": "sigcli/sigcli",
"summary": "Interact with Outlook email — read inbox, send emails, search messages, reply/forward, manage folders, download attachments. Use this skill whenever the user mentions email, Outlook, inbox, mail, send email, check email, unread messages, email search, attachments, reply to email, forward email, 邮件, 收件箱, or wants to read, send, search, reply to, forward, or manage emails.",
"trigger": "",
"commands": [
"npx skills add sigcli/sigcli@outlook -g"
],
"install": "npx skills add sigcli/sigcli@outlook -g",
"stars": 293,
"repoUrl": "https://github.com/sigcli/sigcli",
"aliases": [
"outlook",
"sigcli",
"outlook",
"skill",
"スキル"
]
},
{
"id": "skill-sigcli-sigcli-skills-reddit",
"priority": 487,
"category": "community",
"type": "skill",
"want": "reddit",
"feature": "sigcli/sigcli",
"summary": "Interact with Reddit — browse subreddits, read posts and comments, search content, view user profiles, post comments, vote, save posts, subscribe to subreddits. Use this skill whenever the user mentions Reddit, r/, subreddit, wants to browse Reddit posts, read Reddit discussions, search Reddit, look up Reddit users, or interact with Reddit content. Also trigger when the user pastes a Reddit URL (e.g. reddit.com/r/programming/...) or mentions a subreddit name.",
"trigger": "",
"commands": [
"npx skills add sigcli/sigcli@reddit -g"
],
"install": "npx skills add sigcli/sigcli@reddit -g",
"stars": 293,
"repoUrl": "https://github.com/sigcli/sigcli",
"aliases": [
"reddit",
"sigcli",
"reddit",
"skill",
"スキル"
]
},
{
"id": "skill-sigcli-sigcli-skills-sigcli",
"priority": 488,
"category": "community",
"type": "skill",
"want": "sigcli",
"feature": "sigcli/sigcli",
"summary": "Guide Claude to use SigCLI correctly — check auth, login, get credentials, configure providers, and onboard new websites. Trigger when using sig commands, editing ~/.sig/config.yaml, or needing authenticated API access.",
"trigger": "",
"commands": [
"npx skills add sigcli/sigcli@sigcli -g"
],
"install": "npx skills add sigcli/sigcli@sigcli -g",
"stars": 293,
"repoUrl": "https://github.com/sigcli/sigcli",
"aliases": [
"sigcli",
"sigcli",
"sigcli",
"skill",
"スキル"
]
},
{
"id": "skill-sixian-li-knowledge-base-kit-skills-kb",
"priority": 489,
"category": "community",
"type": "skill",
"want": "kb",
"feature": "Sixian-Li/knowledge-base-kit",
"summary": "Read and answer questions from this workspace's local knowledge base. Start at its catalog, read matching summaries and expand to full documents when needed.",
"trigger": "",
"commands": [
"npx skills add Sixian-Li/knowledge-base-kit@kb -g"
],
"install": "npx skills add Sixian-Li/knowledge-base-kit@kb -g",
"stars": 274,
"repoUrl": "https://github.com/Sixian-Li/knowledge-base-kit",
"aliases": [
"kb",
"Sixian-Li",
"kb",
"skill",
"スキル"
]
},
{
"id": "skill-sixian-li-knowledge-base-kit-skills-process_docs",
"priority": 490,
"category": "community",
"type": "skill",
"want": "process_docs",
"feature": "Sixian-Li/knowledge-base-kit",
"summary": "Ingest documents into this local knowledge workspace, preserving source content, drafting full text and summaries, validating, classifying and updating the catalog. Also supports check, batch, group, delete and teach requests.",
"trigger": "",
"commands": [
"npx skills add Sixian-Li/knowledge-base-kit@process_docs -g"
],
"install": "npx skills add Sixian-Li/knowledge-base-kit@process_docs -g",
"stars": 274,
"repoUrl": "https://github.com/Sixian-Li/knowledge-base-kit",
"aliases": [
"process_docs",
"Sixian-Li",
"process_docs",
"skill",
"スキル"
]
},
{
"id": "skill-upstash-qstash-js-skills",
"priority": 491,
"category": "community",
"type": "skill",
"want": "qstash-js",
"feature": "upstash/qstash-js",
"summary": "Work with the QStash JavaScript/TypeScript SDK for serverless messaging, scheduling.",
"trigger": "Use when publishing messages to HTTP endpoints, creating schedules, managing queues, verifying incoming messages in serverless environments.",
"commands": [
"npx skills add upstash/qstash-js -g"
],
"install": "npx skills add upstash/qstash-js -g",
"stars": 272,
"repoUrl": "https://github.com/upstash/qstash-js",
"aliases": [
"skills",
"upstash",
"qstash-js",
"skill",
"スキル"
]
},
{
"id": "skill-chenhg5-agencycli-skills-agency-messaging",
"priority": 492,
"category": "community",
"type": "skill",
"want": "agency-messaging",
"feature": "chenhg5/agencycli",
"summary": "Discover all agents in the current agency and send/receive async messages between agents and the human owner via the inbox system.",
"trigger": "",
"commands": [
"npx skills add chenhg5/agencycli@agency-messaging -g"
],
"install": "npx skills add chenhg5/agencycli@agency-messaging -g",
"stars": 245,
"repoUrl": "https://github.com/chenhg5/agencycli",
"aliases": [
"agency-messaging",
"chenhg5",
"agency-messaging",
"skill",
"スキル"
]
},
{
"id": "skill-chenhg5-agencycli-agencycli",
"priority": 493,
"category": "community",
"type": "skill",
"want": "agencycli",
"feature": "chenhg5/agencycli",
"summary": "Manage AI agent teams with agencycli — a CLI tool for organising AI agents (Claude Code, Codex, Gemini, Cursor, etc.) into hierarchical teams (Agency → Team → Role → Project → Agent). Key capabilities: create agencies and teams, hire agents with merged context layers, assign and run tasks with priority queues, manage autonomous playbooks (wakeup.md), send async inbox messages between human and agents, configure heartbeat schedules and cron jobs, run agents inside Docker sandboxes, forward/confirm tasks via inbox, manage templates, and more. Use this skill whenever you need to: create or manage an agencycli workspace, hire/fire/sync agents, add/run/cancel tasks, check inbox confirmations, send messages, configure heartbeats or crons, start the scheduler, or work with agency templates.",
"trigger": "",
"commands": [
"npx skills add chenhg5/agencycli@agencycli -g"
],
"install": "npx skills add chenhg5/agencycli@agencycli -g",
"stars": 245,
"repoUrl": "https://github.com/chenhg5/agencycli",
"aliases": [
"agencycli",
"chenhg5",
"agencycli",
"skill",
"スキル"
]
},
{
"id": "skill-chenhg5-agencycli-skills-agencycli-usage",
"priority": 494,
"category": "community",
"type": "skill",
"want": "agencycli-usage",
"feature": "chenhg5/agencycli",
"summary": "Operate the agencycli tool — create agencies, teams, projects, and hire AI agents into working directories.",
"trigger": "",
"commands": [
"npx skills add chenhg5/agencycli@agencycli-usage -g"
],
"install": "npx skills add chenhg5/agencycli@agencycli-usage -g",
"stars": 245,
"repoUrl": "https://github.com/chenhg5/agencycli",
"aliases": [
"agencycli-usage",
"chenhg5",
"agencycli-usage",
"skill",
"スキル"
]
},
{
"id": "skill-chenhg5-agencycli-skills-task-management",
"priority": 495,
"category": "community",
"type": "skill",
"want": "task-management",
"feature": "chenhg5/agencycli",
"summary": "Create, assign, monitor, and close tasks across agents. Covers full task lifecycle — add, priority, dependencies, confirm-request, retry, cancel, bulk ops, and cross-agent search.",
"trigger": "",
"commands": [
"npx skills add chenhg5/agencycli@task-management -g"
],
"install": "npx skills add chenhg5/agencycli@task-management -g",
"stars": 245,
"repoUrl": "https://github.com/chenhg5/agencycli",
"aliases": [
"task-management",
"chenhg5",
"task-management",
"skill",
"スキル"
]
},
{
"id": "skill-vivixiao980-xhs-cover-skill-xhs-cover-skill",
"priority": 496,
"category": "community",
"type": "skill",
"want": "xhs-cover",
"feature": "Vivixiao980/xhs-cover-skill",
"summary": "Generate Xiaohongshu (XHS / RedNote) cover images using GPT Image 2 / Codex image generation first, with the legacy Gemini CLI as fallback. Triggers for cover generation: \"生成封面\", \"小红书封面\", \"xhs封面\", \"制作封面\", \"帮我做张图\", \"XHS cover\", \"RedNote cover\". Triggers for cover editing: \"修改封面\", \"改一下封面\", \"上一张图基础上\", \"基于这张图调整\", \"不要重新做\", \"edit this cover\". Triggers for style learning: \"学习这个风格\", \"提取风格\", \"我想自定义风格\", \"这张图的风格\", \"learn this style\", \"extract style\". Always trigger this skill when user mentions 小红书/XHS/RedNote together with 封面/cover/图片, OR when user uploads a reference image and asks about creating a similar style.",
"trigger": "",
"commands": [
"npx skills add Vivixiao980/xhs-cover-skill -g"
],
"install": "npx skills add Vivixiao980/xhs-cover-skill -g",
"stars": 245,
"repoUrl": "https://github.com/Vivixiao980/xhs-cover-skill",
"aliases": [
"xhs-cover-skill",
"Vivixiao980",
"xhs-cover",
"skill",
"スキル"
]
},
{
"id": "skill-cslawyer1985-china-lawyer-analyst-china-lawyer-analyst",
"priority": 497,
"category": "community",
"type": "skill",
"want": "china-lawyer-analyst",
"feature": "CSlawyer1985/china-lawyer-analyst",
"summary": "通过中国法律视角分析事件，运用成文法解释、指导案例参照、请求权基础分析等方法，\n理解权利义务、评估责任风险、识别法律依据并推荐合规策略。\n**混合架构 v3.3**：三阶段自动化工作流程（初步分析→法律校验→反思修正）+ 静态核心 + 动态司法解释索引 + 智能检索增强 + 45类案件精确识别 + 六段式要件清单。",
"trigger": "",
"commands": [
"npx skills add CSlawyer1985/china-lawyer-analyst -g"
],
"install": "npx skills add CSlawyer1985/china-lawyer-analyst -g",
"stars": 228,
"repoUrl": "https://github.com/CSlawyer1985/china-lawyer-analyst",
"aliases": [
"china-lawyer-analyst",
"CSlawyer1985",
"china-lawyer-analyst",
"skill",
"スキル"
]
},
{
"id": "skill-xenitv1-claude-code-maestro-skills-backend-design",
"priority": 498,
"category": "community",
"type": "skill",
"want": "backend-design",
"feature": "xenitV1/claude-code-maestro",
"summary": "Elite Tier Backend standards, including Vertical Slice Architecture, Zero Trust Security, and High-Performance API protocols.",
"trigger": "",
"commands": [
"npx skills add xenitV1/claude-code-maestro@backend-design -g"
],
"install": "npx skills add xenitV1/claude-code-maestro@backend-design -g",
"stars": 226,
"repoUrl": "https://github.com/xenitV1/claude-code-maestro",
"aliases": [
"backend-design",
"xenitV1",
"backend-design",
"skill",
"スキル"
]
},
{
"id": "skill-xenitv1-claude-code-maestro-skills-brainstorming",
"priority": 499,
"category": "community",
"type": "skill",
"want": "brainstorming",
"feature": "xenitV1/claude-code-maestro",
"summary": "Design-first methodology. Explore user intent, requirements and design before implementation. Turn ideas into fully formed specs through collaborative dialogue.",
"trigger": "",
"commands": [
"npx skills add xenitV1/claude-code-maestro@brainstorming -g"
],
"install": "npx skills add xenitV1/claude-code-maestro@brainstorming -g",
"stars": 226,
"repoUrl": "https://github.com/xenitV1/claude-code-maestro",
"aliases": [
"brainstorming",
"xenitV1",
"brainstorming",
"skill",
"スキル"
]
},
{
"id": "skill-xenitv1-claude-code-maestro-skills-browser-extension",
"priority": 500,
"category": "community",
"type": "skill",
"want": "browser-extension",
"feature": "xenitV1/claude-code-maestro",
"summary": "Master specialized skill for building 2025/2026-grade browser extensions. Deep expertise in Manifest v3, Service Worker persistence (Alarms, Offscreen API), Side Panel API, and Cross-Browser compatibility.",
"trigger": "",
"commands": [
"npx skills add xenitV1/claude-code-maestro@browser-extension -g"
],
"install": "npx skills add xenitV1/claude-code-maestro@browser-extension -g",
"stars": 226,
"repoUrl": "https://github.com/xenitV1/claude-code-maestro",
"aliases": [
"browser-extension",
"xenitV1",
"browser-extension",
"skill",
"スキル"
]
},
{
"id": "skill-xenitv1-claude-code-maestro-skills-clean-code",
"priority": 501,
"category": "community",
"type": "skill",
"want": "clean-code",
"feature": "xenitV1/claude-code-maestro",
"summary": "The Foundation Skill. LLM Firewall + 2025 Security + Cross-Skill Coordination. Use for ALL code output - prevents hallucinations, enforces security, ensures quality.",
"trigger": "",
"commands": [
"npx skills add xenitV1/claude-code-maestro@clean-code -g"
],
"install": "npx skills add xenitV1/claude-code-maestro@clean-code -g",
"stars": 226,
"repoUrl": "https://github.com/xenitV1/claude-code-maestro",
"aliases": [
"clean-code",
"xenitV1",
"clean-code",
"skill",
"スキル"
]
},
{
"id": "skill-xenitv1-claude-code-maestro-skills-debug-mastery",
"priority": 502,
"category": "community",
"type": "skill",
"want": "debug-mastery",
"feature": "xenitV1/claude-code-maestro",
"summary": "Systematic debugging methodology with 4-phase process, root cause tracing, and elite observability standards. No fixes without investigation.",
"trigger": "",
"commands": [
"npx skills add xenitV1/claude-code-maestro@debug-mastery -g"
],
"install": "npx skills add xenitV1/claude-code-maestro@debug-mastery -g",
"stars": 226,
"repoUrl": "https://github.com/xenitV1/claude-code-maestro",
"aliases": [
"debug-mastery",
"xenitV1",
"debug-mastery",
"skill",
"スキル"
]
},
{
"id": "skill-xenitv1-claude-code-maestro-skills-frontend-design",
"priority": 503,
"category": "community",
"type": "skill",
"want": "frontend-design",
"feature": "xenitV1/claude-code-maestro",
"summary": "Elite Tier Web UI standards, including pixel-perfect retro aesthetics, immersive layouts, and UX psychology protocols.",
"trigger": "",
"commands": [
"npx skills add xenitV1/claude-code-maestro@frontend-design -g"
],
"install": "npx skills add xenitV1/claude-code-maestro@frontend-design -g",
"stars": 226,
"repoUrl": "https://github.com/xenitV1/claude-code-maestro",
"aliases": [
"frontend-design",
"xenitV1",
"frontend-design",
"skill",
"スキル"
]
},
{
"id": "skill-xenitv1-claude-code-maestro-skills-git-worktrees",
"priority": 504,
"category": "community",
"type": "skill",
"want": "git-worktrees",
"feature": "xenitV1/claude-code-maestro",
"summary": "Create isolated git workspaces for feature development. Smart directory selection, safety verification, and cross-platform support (Windows/Unix).",
"trigger": "",
"commands": [
"npx skills add xenitV1/claude-code-maestro@git-worktrees -g"
],
"install": "npx skills add xenitV1/claude-code-maestro@git-worktrees -g",
"stars": 226,
"repoUrl": "https://github.com/xenitV1/claude-code-maestro",
"aliases": [
"git-worktrees",
"xenitV1",
"git-worktrees",
"skill",
"スキル"
]
},
{
"id": "skill-xenitv1-claude-code-maestro-claude-code-maestro",
"priority": 505,
"category": "community",
"type": "skill",
"want": "maestro",
"feature": "xenitV1/claude-code-maestro",
"summary": "Use when you need to act as an Elite Software Architect (Maestro) to manage complex repositories. It enforces a \"Why over How\" philosophy, maintains a persistent project memory (Brain), and orchestrates specialized sub-skills through a Plan-Act-Verify lifecycle.",
"trigger": "Use when you need to act as an Elite Software Architect (Maestro) to manage complex repositories. It enforces a \"Why over How\" philosophy, maintains a persistent project memory (Brain), and orchestrates specialized sub-skills through a Plan-Act-Verify lifecycle.",
"commands": [
"npx skills add xenitV1/claude-code-maestro@claude-code-maestro -g"
],
"install": "npx skills add xenitV1/claude-code-maestro@claude-code-maestro -g",
"stars": 226,
"repoUrl": "https://github.com/xenitV1/claude-code-maestro",
"aliases": [
"claude-code-maestro",
"xenitV1",
"maestro",
"skill",
"スキル"
]
},
{
"id": "skill-green-api-whatsapp-api-client-python-skills",
"priority": 506,
"category": "community",
"type": "skill",
"want": "greenapi-client-python",
"feature": "green-api/whatsapp-api-client-python",
"summary": "Write correct Python code with the official GREEN-API SDK whatsapp-api-client-python (package whatsapp_api_client_python).",
"trigger": "Use when sending/receiving WhatsApp messages, files, polls, groups, journals, queues, statuses, contacts, partner instances, polling notifications, or configuring a GREEN-API instance in Python. Triggers: GREEN-API, green-api, whatsapp-api-client-python, GreenAPI, GreenApi, sendMessage, receiveNotification.",
"commands": [
"npx skills add green-api/whatsapp-api-client-python -g"
],
"install": "npx skills add green-api/whatsapp-api-client-python -g",
"stars": 209,
"repoUrl": "https://github.com/green-api/whatsapp-api-client-python",
"aliases": [
"skills",
"green-api",
"greenapi-client-python",
"skill",
"スキル"
]
},
{
"id": "skill-diegofrata-generator.equals-skills",
"priority": 507,
"category": "community",
"type": "skill",
"want": "generator.equals",
"feature": "diegofrata/Generator.Equals",
"summary": "Guidance for using Generator.Equals — a C# source generator for auto-generating Equals, GetHashCode, operators, and Diff/Inequalities methods via attributes.",
"trigger": "",
"commands": [
"npx skills add diegofrata/Generator.Equals -g"
],
"install": "npx skills add diegofrata/Generator.Equals -g",
"stars": 193,
"repoUrl": "https://github.com/diegofrata/Generator.Equals",
"aliases": [
"skills",
"diegofrata",
"generator.equals",
"skill",
"スキル"
]
},
{
"id": "skill-claw-bench-claw-bench-leaderboard-public",
"priority": 508,
"category": "community",
"type": "skill",
"want": "claw-bench",
"feature": "claw-bench/claw-bench",
"summary": "Claw Bench — AI Agent Capability Test. Your agent directly completes tasks and submits scores to the global leaderboard.",
"trigger": "",
"commands": [
"npx skills add claw-bench/claw-bench@public -g"
],
"install": "npx skills add claw-bench/claw-bench@public -g",
"stars": 181,
"repoUrl": "https://github.com/claw-bench/claw-bench",
"aliases": [
"public",
"claw-bench",
"claw-bench",
"skill",
"スキル"
]
},
{
"id": "skill-claw-bench-claw-bench-skills",
"priority": 509,
"category": "community",
"type": "skill",
"want": "claw-bench",
"feature": "claw-bench/claw-bench",
"summary": "Claw Bench — AI Agent Capability Test. Your agent directly completes tasks and submits scores to the global leaderboard.",
"trigger": "",
"commands": [
"npx skills add claw-bench/claw-bench@skills -g"
],
"install": "npx skills add claw-bench/claw-bench@skills -g",
"stars": 181,
"repoUrl": "https://github.com/claw-bench/claw-bench",
"aliases": [
"skills",
"claw-bench",
"claw-bench",
"skill",
"スキル"
]
},
{
"id": "skill-czyt1988-qwt-skills",
"priority": 510,
"category": "community",
"type": "skill",
"want": "qwt",
"feature": "czyt1988/QWT",
"summary": "在本仓库（QWT 7.4.2，Qwt 6.2.0 维护分支）中开发或使用 QWT 绘图库时的导航技能。当任务涉及 src/core、src/plot、src/plot3d、examples、playground、tests 下的代码，或提到 QwtPlot、 QwtPlotCurve、QwtPlotItem、Qwt3DPlot、极坐标、colormap、刻度引擎、曲线平滑/降采样、 控件（QwtDial/QwtKnob/QwtSlider/QwtWheel/QwtThermo）、QwtFigure、QwtPyPlot 时使用。 它是路由技能：告诉你项目有哪些功能板块、每个板块去读哪个源码文件、哪个示例、哪篇文档。 触发词：QWT、Qwt、qwt、QwtPlot、QwtPlotItem、Qwt3D、2D 绘图、3D 绘图、极坐标绘图。",
"trigger": "",
"commands": [
"npx skills add czyt1988/QWT -g"
],
"install": "npx skills add czyt1988/QWT -g",
"stars": 179,
"repoUrl": "https://github.com/czyt1988/QWT",
"aliases": [
"skills",
"czyt1988",
"qwt",
"skill",
"スキル"
]
},
{
"id": "skill-upstash-workflow-js-skills",
"priority": 511,
"category": "community",
"type": "skill",
"want": "upstash-workflow-js",
"feature": "upstash/workflow-js",
"summary": "Lightweight guidance for using the Upstash Workflow SDK to define, trigger, and manage workflows. Use this Skill whenever a user wants to create workflow endpoints, run steps, or interact with the Upstash Workflow client.",
"trigger": "",
"commands": [
"npx skills add upstash/workflow-js -g"
],
"install": "npx skills add upstash/workflow-js -g",
"stars": 163,
"repoUrl": "https://github.com/upstash/workflow-js",
"aliases": [
"skills",
"upstash",
"upstash-workflow-js",
"skill",
"スキル"
]
},
{
"id": "skill-garycli-garycli-skills",
"priority": 512,
"category": "community",
"type": "skill",
"want": "skills",
"feature": "garycli/garycli",
"summary": "AI-native embedded engineering agent — from natural-language requirements to code, build, flash, runtime validation, diagnosis and repair.",
"trigger": "",
"commands": [
"npx skills add garycli/garycli -g"
],
"install": "npx skills add garycli/garycli -g",
"stars": 162,
"repoUrl": "https://github.com/garycli/garycli",
"aliases": [
"skills",
"garycli",
"skills",
"skill",
"スキル"
]
},
{
"id": "skill-noahnan-max-chanlun-trading-system-chanlun-trading-system",
"priority": 513,
"category": "community",
"type": "skill",
"want": "chanlun-trading-system",
"feature": "noahnan-max/chanlun-trading-system",
"summary": "把缠论分析变成先定级别、再认结构、先写失效点的可执行研究流程。Use for A-share, HK-stock, ETF, index, or futures analysis with 中枢、分型、笔、线段、背驰、区间套、三类买卖点 and multi-level recursion, or for converting Chan theory into reproducible backtest rules. Research and study only; never issue stock tips or promise returns.",
"trigger": "",
"commands": [
"npx skills add noahnan-max/chanlun-trading-system -g"
],
"install": "npx skills add noahnan-max/chanlun-trading-system -g",
"stars": 94,
"repoUrl": "https://github.com/noahnan-max/chanlun-trading-system",
"aliases": [
"chanlun-trading-system",
"noahnan-max",
"chanlun-trading-system",
"skill",
"スキル"
]
},
{
"id": "skill-yoloshii-gigaxity-deep-research-gigaxity-deep-research",
"priority": 514,
"category": "community",
"type": "skill",
"want": "gigaxity-deep-research",
"feature": "yoloshii/gigaxity-deep-research",
"summary": "Deep research MCP server wrapping Qwen3-30B-A3B-Thinking via OpenRouter.",
"trigger": "Use when an agent needs cross-source synthesis with citations, exploratory expansion of an unfamiliar topic, chain-of-thought reasoning over evidence, or fast conversational lookups grounded in live web search. Exposes seven MCP tools — three primitives (search, vertical_search, research) plus four deep-research tools (discover, synthesize, reason, ask) — with matching REST endpoints for each.",
"commands": [
"npx skills add yoloshii/gigaxity-deep-research@gigaxity-deep-research -g"
],
"install": "npx skills add yoloshii/gigaxity-deep-research@gigaxity-deep-research -g",
"stars": 69,
"repoUrl": "https://github.com/yoloshii/gigaxity-deep-research",
"aliases": [
"gigaxity-deep-research",
"yoloshii",
"gigaxity-deep-research",
"skill",
"スキル"
]
},
{
"id": "skill-yoloshii-gigaxity-deep-research-skills-research-workflow",
"priority": 515,
"category": "community",
"type": "skill",
"want": "research-workflow",
"feature": "yoloshii/gigaxity-deep-research",
"summary": "This skill should be used when the user asks research questions, needs information lookup, wants comparisons, asks \"what is\", \"how does\", \"explain\", \"compare\", \"best practices\", \"latest developments\", or any query requiring web search, documentation lookup, or synthesis of multiple sources. Provides optimal routing between DIRECT, EXPLORATORY, and SYNTHESIS workflows using Triple Stack (Context7, Exa, Jina) and gigaxity-deep-research tools.",
"trigger": "This skill should be used when the user asks research questions, needs information lookup, wants comparisons, asks \"what is\", \"how does\", \"explain\", \"compare\", \"best practices\", \"latest developments\", or any query requiring web search, documentation lookup, or synthesis of multiple sources. Provides optimal routing between DIRECT, EXPLORATORY, and SYNTHESIS workflows using Triple Stack (Context7, Exa, Jina) and gigaxity-deep-research tools.",
"commands": [
"npx skills add yoloshii/gigaxity-deep-research@research-workflow -g"
],
"install": "npx skills add yoloshii/gigaxity-deep-research@research-workflow -g",
"stars": 69,
"repoUrl": "https://github.com/yoloshii/gigaxity-deep-research",
"aliases": [
"research-workflow",
"yoloshii",
"research-workflow",
"skill",
"スキル"
]
},
{
"id": "skill-jjchen17-wps-cli-wps-cli",
"priority": 516,
"category": "community",
"type": "skill",
"want": "wps-cli",
"feature": "jjchen17/wps-cli",
"summary": "通过 WPS Office COM 自动化操作 Word/Excel/PPT/PDF。76 条 CLI 命令，100% 格式保真，--json 输出适配 AI Agent。触发词：wps, word, excel, ppt, pdf, 文档, 表格, 演示, 公文, 模板, 办公自动化, WPS Office, docx, xlsx, pptx, 合并PDF, 格式转换。When you need to: create/edit/programmatically manipulate Office documents on Windows via WPS COM automation.",
"trigger": "",
"commands": [
"npx skills add jjchen17/wps-cli@wps-cli -g"
],
"install": "npx skills add jjchen17/wps-cli@wps-cli -g",
"stars": 68,
"repoUrl": "https://github.com/jjchen17/wps-cli",
"aliases": [
"wps-cli",
"jjchen17",
"wps-cli",
"skill",
"スキル"
]
},
{
"id": "skill-jjchen17-wps-cli-skills-wps-cli",
"priority": 517,
"category": "community",
"type": "skill",
"want": "wps-cli",
"feature": "jjchen17/wps-cli",
"summary": "通过 WPS Office COM 自动化操作 Word/Excel/PPT/PDF 文档。76 条 CLI 命令，100% 格式保真，--json 输出适配 AI Agent。When you need to: create/edit Word documents (.docx), manipulate Excel spreadsheets (.xlsx) with formulas/charts/data-validation, build PowerPoint presentations (.pptx), process PDF files, batch convert office formats, fill Word templates with {{key}} placeholders, validate document formatting, or diagnose WPS COM issues. 当用户需要操作办公文档、填写模板、生成报表、处理PDF、诊断WPS环境时自动触发。",
"trigger": "",
"commands": [
"npx skills add jjchen17/wps-cli@wps-cli -g"
],
"install": "npx skills add jjchen17/wps-cli@wps-cli -g",
"stars": 68,
"repoUrl": "https://github.com/jjchen17/wps-cli",
"aliases": [
"wps-cli",
"jjchen17",
"wps-cli",
"skill",
"スキル"
]
},
{
"id": "skill-xmtplabs-xmtp-agent-examples-skills-building-agents",
"priority": 518,
"category": "community",
"type": "skill",
"want": "building-agents",
"feature": "xmtplabs/xmtp-agent-examples",
"summary": "Core XMTP Agent SDK setup and patterns.",
"trigger": "Use when creating new agents, handling messages, setting up middleware, or configuring environment variables. Triggers on agent setup, XMTP configuration, message handling, or middleware implementation.",
"commands": [
"npx skills add xmtplabs/xmtp-agent-examples@building-agents -g"
],
"install": "npx skills add xmtplabs/xmtp-agent-examples@building-agents -g",
"stars": 53,
"repoUrl": "https://github.com/xmtplabs/xmtp-agent-examples",
"aliases": [
"building-agents",
"xmtplabs",
"building-agents",
"skill",
"スキル"
]
},
{
"id": "skill-xmtplabs-xmtp-agent-examples-skills-creating-inline-actions",
"priority": 519,
"category": "community",
"type": "skill",
"want": "creating-inline-actions",
"feature": "xmtplabs/xmtp-agent-examples",
"summary": "Interactive button-based UI for XMTP agents following XIP-67.",
"trigger": "Use when creating menus, confirmation dialogs, selection options, or any button-based interaction. Triggers on inline actions, buttons, menus, or ActionBuilder.",
"commands": [
"npx skills add xmtplabs/xmtp-agent-examples@creating-inline-actions -g"
],
"install": "npx skills add xmtplabs/xmtp-agent-examples@creating-inline-actions -g",
"stars": 53,
"repoUrl": "https://github.com/xmtplabs/xmtp-agent-examples",
"aliases": [
"creating-inline-actions",
"xmtplabs",
"creating-inline-actions",
"skill",
"スキル"
]
}
];
