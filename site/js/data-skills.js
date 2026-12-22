// 生成物: scripts/build_data.py が skills.jsonl + overrides.ja.json から作成。手で編集しない。
// GitHub の Claude Code Skills を非LLMで取り込み、日本語化 28/77 件（週次 ingest-skills.yml）。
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
"stars": 210612,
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
"stars": 210612,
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
"stars": 210612,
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
"stars": 210612,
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
"stars": 210612,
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
"stars": 210612,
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
"stars": 210612,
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
"stars": 210612,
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
"stars": 210612,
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
"stars": 210612,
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
"stars": 210612,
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
"stars": 210612,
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
"stars": 210612,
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
"stars": 210612,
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
"stars": 210612,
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
"stars": 210612,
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
"stars": 210612,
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
"stars": 210612,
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
"stars": 210612,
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
"stars": 36205,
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
"stars": 36205,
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
"stars": 36205,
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
"stars": 36205,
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
"stars": 36205,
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
"stars": 36205,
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
"stars": 36205,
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
"stars": 36205,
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
"stars": 36205,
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
"id": "skill-op7418-claude-to-im-skill-claude-to-im-skill",
"priority": 428,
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
"id": "skill-butterbase-ai-butterbase-butterbase",
"priority": 429,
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
"stars": 2704,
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
"priority": 430,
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
"stars": 2496,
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
"id": "skill-liangdabiao-ecom-details-image-ecom-details-image",
"priority": 431,
"category": "community",
"type": "skill",
"want": "ecom-details-image",
"feature": "liangdabiao/ecom-details-image",
"summary": "Create visual concepts, image-generation prompts, and optional AI-generated images for product hero images, marketing creatives, social posts, ads, ecommerce PDP visuals, and general visual design tasks.",
"trigger": "Use when the user asks for visual strategy, image prompt writing, product/marketing image direction, or direct text-to-image generation. In Codex environments use the built-in imagegen tool; elsewhere use the bundled script, which prefers the dreamina-canvas CLI (Seedream 5.5) and falls back to the apiz CLI.",
"commands": [
"npx skills add liangdabiao/ecom-details-image -g"
],
"install": "npx skills add liangdabiao/ecom-details-image -g",
"stars": 2146,
"repoUrl": "https://github.com/liangdabiao/ecom-details-image",
"aliases": [
"ecom-details-image",
"liangdabiao",
"ecom-details-image",
"skill",
"スキル"
]
},
{
"id": "skill-adamlyttleapps-claude-skill-aso-appstore-screenshots-claude-skill-aso-appstore-screenshots",
"priority": 432,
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
"stars": 1869,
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
"id": "skill-shadcnspace-shadcnspace-.agents-skills-shadcnspace",
"priority": 433,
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
"stars": 917,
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
"priority": 434,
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
"stars": 917,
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
"priority": 435,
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
"stars": 917,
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
"priority": 436,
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
"stars": 917,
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
"id": "skill-denissergeevitch-repo-task-proof-loop-repo-task-proof-loop",
"priority": 437,
"category": "community",
"type": "skill",
"want": "repo-task-proof-loop",
"feature": "DenisSergeevitch/repo-task-proof-loop",
"summary": "Repo-local workflow skill for large coding tasks. Initializes .agent/tasks/TASK_ID artifacts, installs project-scoped Codex and Claude subagents, updates AGENTS.md plus the repo's Claude guide file with the workflow, and runs a spec-freeze → build → evidence → verify → fix loop with fresh-session verification.",
"trigger": "",
"commands": [
"npx skills add DenisSergeevitch/repo-task-proof-loop -g"
],
"install": "npx skills add DenisSergeevitch/repo-task-proof-loop -g",
"stars": 726,
"repoUrl": "https://github.com/DenisSergeevitch/repo-task-proof-loop",
"aliases": [
"repo-task-proof-loop",
"DenisSergeevitch",
"repo-task-proof-loop",
"skill",
"スキル"
]
},
{
"id": "skill-op7418-document-illustrator-skill-document-illustrator-skill",
"priority": 438,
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
"id": "skill-butterbase-ai-butterbase-skills-skills-agents",
"priority": 439,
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
"priority": 440,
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
"priority": 441,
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
"priority": 442,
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
"priority": 443,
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
"priority": 444,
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
"priority": 445,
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
"priority": 446,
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
"priority": 447,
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
"stars": 522,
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
"priority": 448,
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
"stars": 512,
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
"id": "skill-likaku-mck-ppt-design-skill-mck-ppt-design-skill",
"priority": 449,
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
"stars": 380,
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
"priority": 450,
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
"priority": 451,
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
"priority": 452,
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
"priority": 453,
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
"priority": 454,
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
"priority": 455,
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
"id": "skill-chenhg5-agencycli-skills-agency-messaging",
"priority": 456,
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
"priority": 457,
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
"priority": 458,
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
"priority": 459,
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
"priority": 460,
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
"stars": 241,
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
"id": "skill-xenitv1-claude-code-maestro-skills-backend-design",
"priority": 461,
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
"priority": 462,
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
"priority": 463,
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
"id": "skill-cslawyer1985-china-lawyer-analyst-china-lawyer-analyst",
"priority": 464,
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
"stars": 226,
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
"id": "skill-xenitv1-claude-code-maestro-skills-clean-code",
"priority": 465,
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
"priority": 466,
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
"priority": 467,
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
"priority": 468,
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
"priority": 469,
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
"id": "skill-noahnan-max-chanlun-trading-system-chanlun-trading-system",
"priority": 470,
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
"stars": 92,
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
"id": "skill-jjchen17-wps-cli-wps-cli",
"priority": 471,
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
"stars": 66,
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
"priority": 472,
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
"stars": 66,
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
"id": "skill-peixl-ifq-design-skills-.well-known-agent-skills-ifq-design-skills",
"priority": 473,
"category": "community",
"type": "skill",
"want": "ifq-design-skills",
"feature": "peixl/ifq-design-skills",
"summary": "Agent-native design engine that makes AI do more useful work: route the prompt, fork a template, weave IFQ ambient craft, verify the artifact, and only install export tooling when requested. One prompt -> shippable HTML, with optional MP4 / GIF / PPTX / PDF / SVG. Triggers include prototype, hi-fi mockup, slide deck, motion demo, infographic, dashboard, whitepaper, changelog, business card, social cover, brand from scratch, design critique, mp4/gif export, 60fps, keynote, PPTX, A-vs-B benchmark. Do not use for production web apps, SEO-critical sites, backend systems, or pure copy edits.",
"trigger": "",
"commands": [
"npx skills add peixl/ifq-design-skills@ifq-design-skills -g"
],
"install": "npx skills add peixl/ifq-design-skills@ifq-design-skills -g",
"stars": 28,
"repoUrl": "https://github.com/peixl/ifq-design-skills",
"aliases": [
"ifq-design-skills",
"peixl",
"ifq-design-skills",
"skill",
"スキル"
]
},
{
"id": "skill-peixl-ifq-design-skills-.well-known-skills-ifq-design-skills",
"priority": 474,
"category": "community",
"type": "skill",
"want": "ifq-design-skills",
"feature": "peixl/ifq-design-skills",
"summary": "Agent-native design engine that makes AI do more useful work: route the prompt, fork a template, weave IFQ ambient craft, verify the artifact, and only install export tooling when requested. One prompt -> shippable HTML, with optional MP4 / GIF / PPTX / PDF / SVG. Triggers include prototype, hi-fi mockup, slide deck, motion demo, infographic, dashboard, whitepaper, changelog, business card, social cover, brand from scratch, design critique, mp4/gif export, 60fps, keynote, PPTX, A-vs-B benchmark. Do not use for production web apps, SEO-critical sites, backend systems, or pure copy edits.",
"trigger": "",
"commands": [
"npx skills add peixl/ifq-design-skills@ifq-design-skills -g"
],
"install": "npx skills add peixl/ifq-design-skills@ifq-design-skills -g",
"stars": 28,
"repoUrl": "https://github.com/peixl/ifq-design-skills",
"aliases": [
"ifq-design-skills",
"peixl",
"ifq-design-skills",
"skill",
"スキル"
]
},
{
"id": "skill-peixl-ifq-design-skills-ifq-design-skills",
"priority": 475,
"category": "community",
"type": "skill",
"want": "ifq-design-skills",
"feature": "peixl/ifq-design-skills",
"summary": "Use this skill whenever the user asks for an HTML-first visual design deliverable or design judgment: interactive prototype, slide deck, motion demo, infographic, dashboard, landing page, whitepaper, changelog, business card, social cover, brand system, design critique, multi-variant exploration, or export to MP4, GIF, PPTX, PDF, or SVG. It is optimized to make AI agents do the routing, template selection, verification, and export prep so humans spend less time prompt-engineering. Do not use for production web apps, SEO sites, backend systems, or pure copy edits.",
"trigger": "",
"commands": [
"npx skills add peixl/ifq-design-skills@ifq-design-skills -g"
],
"install": "npx skills add peixl/ifq-design-skills@ifq-design-skills -g",
"stars": 28,
"repoUrl": "https://github.com/peixl/ifq-design-skills",
"aliases": [
"ifq-design-skills",
"peixl",
"ifq-design-skills",
"skill",
"スキル"
]
},
{
"id": "skill-ry071702-prog-web-design-playbook-skills-web-design-playbook",
"priority": 476,
"category": "community",
"type": "skill",
"want": "web-design-playbook",
"feature": "ry071702-prog/web-design-playbook",
"summary": "Webサイト/LP/HTMLモックのデザイン実装ワークフロー  新規作成・リデザイン・「おしゃれにして」等のデザイン依頼で使用し、参照レイヤー→方向決め→実装→実機検証→学びの還元 の型を強制する  ユーザーが「このサイトいいな/参考にして」とURLを共有したときの参考サイト蓄積にも使用.",
"trigger": "Use when building or redesigning websites, landing pages, or HTML mockups, or when the user shares a website they like",
"commands": [
"npx skills add ry071702-prog/web-design-playbook -g"
],
"install": "npx skills add ry071702-prog/web-design-playbook -g",
"stars": 0,
"repoUrl": "https://github.com/ry071702-prog/web-design-playbook",
"aliases": [
"web-design-playbook",
"ry071702-prog",
"web-design-playbook",
"skill",
"スキル"
]
}
];
