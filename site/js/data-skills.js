// 生成物: scripts/build_data.py が skills.jsonl + overrides.ja.json から作成。手で編集しない。
// GitHub の Claude Code Skills を非LLMで取り込み、日本語化 41/120 件（週次 ingest-skills.yml）。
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
"stars": 202995,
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
"stars": 202995,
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
"stars": 202995,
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
"stars": 202995,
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
"stars": 202995,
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
"stars": 202995,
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
"stars": 202995,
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
"stars": 202995,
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
"stars": 202995,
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
"stars": 202995,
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
"stars": 202995,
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
"stars": 202995,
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
"stars": 202995,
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
"stars": 202995,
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
"stars": 202995,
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
"stars": 202995,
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
"stars": 202995,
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
"stars": 202995,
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
"stars": 202995,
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
"id": "skill-alibaba-arthas-skills",
"priority": 419,
"category": "community",
"type": "skill",
"want": "Java アプリと JVM の不具合を診断したい",
"feature": "alibaba/arthas",
"summary": "Arthas を使い、稼働中の Java アプリケーションと JVM で起きている問題を切り分けて診断する。",
"trigger": "",
"commands": [
"npx skills add alibaba/arthas@skills -g"
],
"install": "npx skills add alibaba/arthas@skills -g",
"stars": 37650,
"repoUrl": "https://github.com/alibaba/arthas",
"aliases": [
"skills",
"alibaba",
"arthas",
"skill",
"スキル"
]
},
{
"id": "skill-alibaba-arthas-skills-cpu-high",
"priority": 420,
"category": "community",
"type": "skill",
"want": "JVM の CPU 使用率が跳ね上がった原因を突き止めたい",
"feature": "alibaba/arthas",
"summary": "CPU 使用率が急上昇した JVM / アプリケーションを、スレッドの特定とコードパスの分析でたどる。",
"trigger": "",
"commands": [
"npx skills add alibaba/arthas@cpu-high -g"
],
"install": "npx skills add alibaba/arthas@cpu-high -g",
"stars": 37650,
"repoUrl": "https://github.com/alibaba/arthas",
"aliases": [
"cpu-high",
"alibaba",
"arthas-cpu-high",
"skill",
"スキル"
]
},
{
"id": "skill-alibaba-arthas-skills-eagleeye-traceid",
"priority": 421,
"category": "community",
"type": "skill",
"want": "リクエストの traceId を取り出したい",
"feature": "alibaba/arthas",
"summary": "Arthas の watch / trace を使い、EagleEye の traceId やリクエストの traceId を取得する。",
"trigger": "",
"commands": [
"npx skills add alibaba/arthas@eagleeye-traceid -g"
],
"install": "npx skills add alibaba/arthas@eagleeye-traceid -g",
"stars": 37650,
"repoUrl": "https://github.com/alibaba/arthas",
"aliases": [
"eagleeye-traceid",
"alibaba",
"arthas-eagleeye-traceid",
"skill",
"スキル"
]
},
{
"id": "skill-alibaba-arthas-skills-spring-context",
"priority": 422,
"category": "community",
"type": "skill",
"want": "Spring の Bean や設定注入の不具合を調べたい",
"feature": "alibaba/arthas",
"summary": "Spring の ApplicationContext、Bean、設定注入まわりで起きている問題を調査する。",
"trigger": "",
"commands": [
"npx skills add alibaba/arthas@spring-context -g"
],
"install": "npx skills add alibaba/arthas@spring-context -g",
"stars": 37650,
"repoUrl": "https://github.com/alibaba/arthas",
"aliases": [
"spring-context",
"alibaba",
"arthas-springcontext-issues-resolve",
"skill",
"スキル"
]
},
{
"id": "skill-vercel-labs-agent-skills-skills-deploy-to-vercel",
"priority": 423,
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
"stars": 35271,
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
"priority": 424,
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
"stars": 35271,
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
"priority": 425,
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
"stars": 35271,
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
"priority": 426,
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
"stars": 35271,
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
"priority": 427,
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
"stars": 35271,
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
"priority": 428,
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
"stars": 35271,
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
"priority": 429,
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
"stars": 35271,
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
"priority": 430,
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
"stars": 35271,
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
"priority": 431,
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
"stars": 35271,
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
"priority": 432,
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
"stars": 4875,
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
"priority": 433,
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
"stars": 4875,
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
"id": "skill-antvis-l7-skills-l7-single",
"priority": 434,
"category": "community",
"type": "skill",
"want": "WebGLで地理空間データを可視化したい",
"feature": "antvis/L7",
"summary": "WebGLベースの大規模地理空間データ可視化エンジン AntV L7。地図アプリ、点・線・面・ヒートマップ、レイヤーや動きを扱う。",
"trigger": "インタラクティブなWebGL地図の作成、地理空間データの可視化、位置データダッシュボードの構築、GeoJSONやCSVの表示をするとき。",
"commands": [
"npx skills add antvis/L7@l7-single -g"
],
"install": "npx skills add antvis/L7@l7-single -g",
"stars": 4088,
"repoUrl": "https://github.com/antvis/L7",
"aliases": [
"l7-single",
"antvis",
"antv-l7",
"skill",
"スキル"
]
},
{
"id": "skill-antvis-l7-skills-l7",
"priority": 435,
"category": "community",
"type": "skill",
"want": "AntV L7で地図の可視化を実装したい",
"feature": "antvis/L7",
"summary": "AntV L7 地理空間可視化ライブラリの総合ガイド。WebGL地図、地理データ可視化、地図レイヤー、AMap/Mapbox連携を扱う。",
"trigger": "WebGL地図の作成、点・線・面・ヒートマップの可視化、位置データダッシュボード構築、GeoJSON/CSV表示、AMap・Mapbox・Maplibre連携、大規模データの描画性能改善をするとき。",
"commands": [
"npx skills add antvis/L7@l7 -g"
],
"install": "npx skills add antvis/L7@l7 -g",
"stars": 4088,
"repoUrl": "https://github.com/antvis/L7",
"aliases": [
"l7",
"antvis",
"antv-l7",
"skill",
"スキル"
]
},
{
"id": "skill-stellarlinkco-myclaude-skills-browser",
"priority": 436,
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
"stars": 2755,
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
"priority": 437,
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
"stars": 2755,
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
"priority": 438,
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
"stars": 2755,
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
"priority": 439,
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
"stars": 2755,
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
"priority": 440,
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
"stars": 2755,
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
"priority": 441,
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
"stars": 2755,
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
"priority": 442,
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
"stars": 2755,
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
"priority": 443,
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
"stars": 2755,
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
"id": "skill-upstash-ratelimit-js-skills",
"priority": 444,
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
"stars": 2053,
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
"id": "skill-carapace-sh-carapace-bin-skills-brew",
"priority": 445,
"category": "community",
"type": "skill",
"want": "brew",
"feature": "carapace-sh/carapace-bin",
"summary": "Use when working with Homebrew (`brew`) — the package manager for macOS and Linux. Covers the command structure, formula and cask DSLs, taps, bottles, the Cellar, services, bundle/Brewfile, environment variables, installation internals, and developer commands. Triggers on: \"brew\", \"homebrew\", \"brew install\", \"brew uninstall\", \"brew update\", \"brew upgrade\", \"brew search\", \"brew tap\", \"brew cask\", \"brew bottle\", \"brew services\", \"brew bundle\", \"brew cleanup\", \"brew doctor\", \"brew audit\", \"brew livecheck\", \"brew test-bot\", \"brew bump-formula-pr\", \"Brewfile\", \"HOMEBREW_PREFIX\", \"HOMEBREW_CELLAR\", \"HOMEBREW_NO_INSTALL_FROM_API\", \"HOMEBREW_CASK_OPTS\", \"HOMEBREW_BOTTLE_DOMAIN\", \"Formula\", \"Cask\", \"Cellar\", \"Caskroom\", \"keg\", \"rack\", \"tap\", \"bottle\", \"superenv\", \"Formulary\", \"FormulaInstaller\", \"shellenv\", \"restart_service\", \"keg-only\", \"brew deps\", \"brew uses\", \"brew leaves\", \"brew outdated\", \"brew pin\", \"brew fetch\", \"brew create\", \"brew edit\", \"livecheck\", \"auto_updates\", \"depends_on\".",
"trigger": "Use when working with Homebrew (`brew`) — the package manager for macOS and Linux. Covers the command structure, formula and cask DSLs, taps, bottles, the Cellar, services, bundle/Brewfile, environment variables, installation internals, and developer commands. Triggers on: \"brew\", \"homebrew\", \"brew install\", \"brew uninstall\", \"brew update\", \"brew upgrade\", \"brew search\", \"brew tap\", \"brew cask\", \"brew bottle\", \"brew services\", \"brew bundle\", \"brew cleanup\", \"brew doctor\", \"brew audit\", \"brew livecheck\", \"brew test-bot\", \"brew bump-formula-pr\", \"Brewfile\", \"HOMEBREW_PREFIX\", \"HOMEBREW_CELLAR\", \"HOMEBREW_NO_INSTALL_FROM_API\", \"HOMEBREW_CASK_OPTS\", \"HOMEBREW_BOTTLE_DOMAIN\", \"Formula\", \"Cask\", \"Cellar\", \"Caskroom\", \"keg\", \"rack\", \"tap\", \"bottle\", \"superenv\", \"Formulary\", \"FormulaInstaller\", \"shellenv\", \"restart_service\", \"keg-only\", \"brew deps\", \"brew uses\", \"brew leaves\", \"brew outdated\", \"brew pin\", \"brew fetch\", \"brew create\", \"brew edit\", \"livecheck\", \"auto_updates\", \"depends_on\".",
"commands": [
"npx skills add carapace-sh/carapace-bin@brew -g"
],
"install": "npx skills add carapace-sh/carapace-bin@brew -g",
"stars": 2032,
"repoUrl": "https://github.com/carapace-sh/carapace-bin",
"aliases": [
"brew",
"carapace-sh",
"brew",
"skill",
"スキル"
]
},
{
"id": "skill-carapace-sh-carapace-bin-skills-bubbletea",
"priority": 446,
"category": "community",
"type": "skill",
"want": "bubbletea",
"feature": "carapace-sh/carapace-bin",
"summary": "Use when working with Bubble Tea (charmbracelet/bubbletea) — the Elm Architecture TUI framework for Go. Covers the Model/Update/View cycle, commands, messages, the View struct, renderer, input handling, program lifecycle, testing, component composition, integration with the Charm ecosystem (lipgloss, bubbles, huh, glamour), and production design patterns. Triggers on: \"bubbletea\", \"bubble tea\", \"tea.Model\", \"tea.Cmd\", \"tea.Msg\", \"tea.Program\", \"tea.View\", \"tea.KeyPressMsg\", \"tea.WindowSizeMsg\", \"tea.MouseMsg\", \"tea.Batch\", \"tea.Sequence\", \"tea.Quit\", \"Elm Architecture\", \"charmbracelet\", \"Bubble Tea v2\", \"tea.NewProgram\", \"tea.Send\", \"tea.Tick\", \"tea.Every\", \"cursedRenderer\", \"ultraviolet\", \"ScreenBuffer\", \"ProgramContext\", \"compositor\".",
"trigger": "Use when working with Bubble Tea (charmbracelet/bubbletea) — the Elm Architecture TUI framework for Go. Covers the Model/Update/View cycle, commands, messages, the View struct, renderer, input handling, program lifecycle, testing, component composition, integration with the Charm ecosystem (lipgloss, bubbles, huh, glamour), and production design patterns. Triggers on: \"bubbletea\", \"bubble tea\", \"tea.Model\", \"tea.Cmd\", \"tea.Msg\", \"tea.Program\", \"tea.View\", \"tea.KeyPressMsg\", \"tea.WindowSizeMsg\", \"tea.MouseMsg\", \"tea.Batch\", \"tea.Sequence\", \"tea.Quit\", \"Elm Architecture\", \"charmbracelet\", \"Bubble Tea v2\", \"tea.NewProgram\", \"tea.Send\", \"tea.Tick\", \"tea.Every\", \"cursedRenderer\", \"ultraviolet\", \"ScreenBuffer\", \"ProgramContext\", \"compositor\".",
"commands": [
"npx skills add carapace-sh/carapace-bin@bubbletea -g"
],
"install": "npx skills add carapace-sh/carapace-bin@bubbletea -g",
"stars": 2032,
"repoUrl": "https://github.com/carapace-sh/carapace-bin",
"aliases": [
"bubbletea",
"carapace-sh",
"bubbletea",
"skill",
"スキル"
]
},
{
"id": "skill-carapace-sh-carapace-bin-skills-bun",
"priority": 447,
"category": "community",
"type": "skill",
"want": "bun",
"feature": "carapace-sh/carapace-bin",
"summary": "Use when working with the bun CLI — Bun's all-in-one JavaScript runtime and toolkit. Covers the CLI command reference (install, add, remove, run, build, test, x, create, init, pm, upgrade, link, unlink), bunfig.toml configuration, environment variables, the package manager and lockfile, the test runner, the bundler, the Bun runtime API (Bun.serve, Bun.file, Bun.spawn, Bun.write, hashing, transpiler), the Bun shell ($ template literal), module resolution and loaders, and globals. Triggers on: \"bun\", \"bunx\", \"bun install\", \"bun add\", \"bun remove\", \"bun run\", \"bun build\", \"bun test\", \"bun x\", \"bun create\", \"bun init\", \"bun pm\", \"bun upgrade\", \"bun link\", \"bun unlink\", \"bunfig.toml\", \"bun.lock\", \"Bun.serve\", \"Bun.file\", \"Bun.write\", \"Bun.spawn\", \"Bun.hash\", \"Bun.password\", \"bun:test\", \"Bun.build\", \"Bun.Transpiler\", \"bun shell\", \"$ template\", \"import.meta\", \"JavaScriptCore\", \"Bun.serve\", \"HTMLRewriter\", \"Bun.SQL\", \"Bun.RedisClient\", \"Bun.Glob\", \"Bun.plugin\", \"bun:ffi\".",
"trigger": "Use when working with the bun CLI — Bun's all-in-one JavaScript runtime and toolkit. Covers the CLI command reference (install, add, remove, run, build, test, x, create, init, pm, upgrade, link, unlink), bunfig.toml configuration, environment variables, the package manager and lockfile, the test runner, the bundler, the Bun runtime API (Bun.serve, Bun.file, Bun.spawn, Bun.write, hashing, transpiler), the Bun shell ($ template literal), module resolution and loaders, and globals. Triggers on: \"bun\", \"bunx\", \"bun install\", \"bun add\", \"bun remove\", \"bun run\", \"bun build\", \"bun test\", \"bun x\", \"bun create\", \"bun init\", \"bun pm\", \"bun upgrade\", \"bun link\", \"bun unlink\", \"bunfig.toml\", \"bun.lock\", \"Bun.serve\", \"Bun.file\", \"Bun.write\", \"Bun.spawn\", \"Bun.hash\", \"Bun.password\", \"bun:test\", \"Bun.build\", \"Bun.Transpiler\", \"bun shell\", \"$ template\", \"import.meta\", \"JavaScriptCore\", \"Bun.serve\", \"HTMLRewriter\", \"Bun.SQL\", \"Bun.RedisClient\", \"Bun.Glob\", \"Bun.plugin\", \"bun:ffi\".",
"commands": [
"npx skills add carapace-sh/carapace-bin@bun -g"
],
"install": "npx skills add carapace-sh/carapace-bin@bun -g",
"stars": 2032,
"repoUrl": "https://github.com/carapace-sh/carapace-bin",
"aliases": [
"bun",
"carapace-sh",
"bun",
"skill",
"スキル"
]
},
{
"id": "skill-carapace-sh-carapace-bin-skills-but",
"priority": 448,
"category": "community",
"type": "skill",
"want": "but",
"feature": "carapace-sh/carapace-bin",
"summary": "Use when working with the GitButler CLI (`but`) — virtual branches, stacked branches, workspace model, commit editing (rub, amend, squash, reword), CLI IDs, forge integration, PRs, operations log, conflict resolution, TUI, AI agent setup, skills, aliases, configuration. Triggers on: \"but\", \"gitbutler\", \"but rub\", \"but commit\", \"but status\", \"but branch\", \"but apply\", \"but unapply\", \"but push\", \"but pull\", \"but pr\", \"but oplog\", \"but undo\", \"but redo\", \"but resolve\", \"but stage\", \"but squash\", \"but amend\", \"but reword\", \"but config\", \"but alias\", \"but setup\", \"but teardown\", \"but tui\", \"but diff\", \"but show\", \"but agent\", \"but skill\", \"but clean\", \"but move\", \"but pick\", \"but absorb\", \"but update\", \"but completions\", \"virtual branch\", \"stacked branch\", \"integration branch\", \"gitbutler workspace\", \"but oplog restore\", \"but oplog snapshot\", \"CLI ID\", \"hunk ID\".",
"trigger": "Use when working with the GitButler CLI (`but`) — virtual branches, stacked branches, workspace model, commit editing (rub, amend, squash, reword), CLI IDs, forge integration, PRs, operations log, conflict resolution, TUI, AI agent setup, skills, aliases, configuration. Triggers on: \"but\", \"gitbutler\", \"but rub\", \"but commit\", \"but status\", \"but branch\", \"but apply\", \"but unapply\", \"but push\", \"but pull\", \"but pr\", \"but oplog\", \"but undo\", \"but redo\", \"but resolve\", \"but stage\", \"but squash\", \"but amend\", \"but reword\", \"but config\", \"but alias\", \"but setup\", \"but teardown\", \"but tui\", \"but diff\", \"but show\", \"but agent\", \"but skill\", \"but clean\", \"but move\", \"but pick\", \"but absorb\", \"but update\", \"but completions\", \"virtual branch\", \"stacked branch\", \"integration branch\", \"gitbutler workspace\", \"but oplog restore\", \"but oplog snapshot\", \"CLI ID\", \"hunk ID\".",
"commands": [
"npx skills add carapace-sh/carapace-bin@but -g"
],
"install": "npx skills add carapace-sh/carapace-bin@but -g",
"stars": 2032,
"repoUrl": "https://github.com/carapace-sh/carapace-bin",
"aliases": [
"but",
"carapace-sh",
"but",
"skill",
"スキル"
]
},
{
"id": "skill-carapace-sh-carapace-bin-skills-carapace",
"priority": 449,
"category": "community",
"type": "skill",
"want": "carapace",
"feature": "carapace-sh/carapace-bin",
"summary": "Use when working with carapace shell completion — integrating into CLIs, writing YAML specs, creating custom actions, building completion-aware lexers for DSLs, looking up macros, setting up shell completion, configuring choices/bridges, using the MCP server, or adding man page documentation.",
"trigger": "Use when working with carapace shell completion — integrating into CLIs, writing YAML specs, creating custom actions, building completion-aware lexers for DSLs, looking up macros, setting up shell completion, configuring choices/bridges, using the MCP server, or adding man page documentation.",
"commands": [
"npx skills add carapace-sh/carapace-bin@carapace -g"
],
"install": "npx skills add carapace-sh/carapace-bin@carapace -g",
"stars": 2032,
"repoUrl": "https://github.com/carapace-sh/carapace-bin",
"aliases": [
"carapace",
"carapace-sh",
"carapace",
"skill",
"スキル"
]
},
{
"id": "skill-carapace-sh-carapace-bin-skills-cargo",
"priority": 450,
"category": "community",
"type": "skill",
"want": "cargo",
"feature": "carapace-sh/carapace-bin",
"summary": "Use when working with the cargo CLI — Rust's package manager. Covers the manifest format (Cargo.toml), dependencies, features, workspaces, build profiles, build scripts, configuration (.cargo/config.toml), registries and publishing, environment variables, the lockfile and cache, and the command reference. Triggers on: \"cargo\", \"cargo build\", \"cargo check\", \"cargo test\", \"cargo run\", \"cargo add\", \"cargo update\", \"cargo publish\", \"cargo new\", \"cargo init\", \"cargo install\", \"cargo doc\", \"cargo bench\", \"cargo tree\", \"cargo metadata\", \"Cargo.toml\", \"Cargo.lock\", \"crate\", \"workspace\", \"feature\", \"profile\", \"build script\", \"build.rs\", \"registry\", \"crates.io\", \"CARGO_HOME\", \"rustc\", \"rustdoc\", \"rust-version\", \"edition\".",
"trigger": "Use when working with the cargo CLI — Rust's package manager. Covers the manifest format (Cargo.toml), dependencies, features, workspaces, build profiles, build scripts, configuration (.cargo/config.toml), registries and publishing, environment variables, the lockfile and cache, and the command reference. Triggers on: \"cargo\", \"cargo build\", \"cargo check\", \"cargo test\", \"cargo run\", \"cargo add\", \"cargo update\", \"cargo publish\", \"cargo new\", \"cargo init\", \"cargo install\", \"cargo doc\", \"cargo bench\", \"cargo tree\", \"cargo metadata\", \"Cargo.toml\", \"Cargo.lock\", \"crate\", \"workspace\", \"feature\", \"profile\", \"build script\", \"build.rs\", \"registry\", \"crates.io\", \"CARGO_HOME\", \"rustc\", \"rustdoc\", \"rust-version\", \"edition\".",
"commands": [
"npx skills add carapace-sh/carapace-bin@cargo -g"
],
"install": "npx skills add carapace-sh/carapace-bin@cargo -g",
"stars": 2032,
"repoUrl": "https://github.com/carapace-sh/carapace-bin",
"aliases": [
"cargo",
"carapace-sh",
"cargo",
"skill",
"スキル"
]
},
{
"id": "skill-carapace-sh-carapace-bin-skills-cobra",
"priority": 451,
"category": "community",
"type": "skill",
"want": "cobra",
"feature": "carapace-sh/carapace-bin",
"summary": "Use when building CLI applications with spf13/cobra — creating commands, defining flags, argument validation, lifecycle hooks, help/usage customization, shell completions, or Viper integration. Triggers on: \"cobra\", \"cobra command\", \"cobra flag\", \"cobra subcommand\", \"cobra completion\", \"cobra help\", \"cobra usage\", \"cobra hook\", \"cobra viper\", \"AddCommand\", \"PersistentFlags\", \"LocalFlags\", \"MarkFlagRequired\", \"RunE\", \"PreRun\", \"PostRun\", \"PersistentPreRun\", \"ValidArgs\", \"ValidArgsFunction\", \"RegisterFlagCompletionFunc\", \"ShellCompDirective\", \"ExactArgs\", \"NoArgs\", \"MinimumNArgs\", \"MatchAll\", \"MarkFlagsRequiredTogether\", \"MarkFlagsMutuallyExclusive\", \"cobra-cli\", \"cobra completion\", \"cobra active help\", \"cobra plugin\".",
"trigger": "Use when building CLI applications with spf13/cobra — creating commands, defining flags, argument validation, lifecycle hooks, help/usage customization, shell completions, or Viper integration. Triggers on: \"cobra\", \"cobra command\", \"cobra flag\", \"cobra subcommand\", \"cobra completion\", \"cobra help\", \"cobra usage\", \"cobra hook\", \"cobra viper\", \"AddCommand\", \"PersistentFlags\", \"LocalFlags\", \"MarkFlagRequired\", \"RunE\", \"PreRun\", \"PostRun\", \"PersistentPreRun\", \"ValidArgs\", \"ValidArgsFunction\", \"RegisterFlagCompletionFunc\", \"ShellCompDirective\", \"ExactArgs\", \"NoArgs\", \"MinimumNArgs\", \"MatchAll\", \"MarkFlagsRequiredTogether\", \"MarkFlagsMutuallyExclusive\", \"cobra-cli\", \"cobra completion\", \"cobra active help\", \"cobra plugin\".",
"commands": [
"npx skills add carapace-sh/carapace-bin@cobra -g"
],
"install": "npx skills add carapace-sh/carapace-bin@cobra -g",
"stars": 2032,
"repoUrl": "https://github.com/carapace-sh/carapace-bin",
"aliases": [
"cobra",
"carapace-sh",
"cobra",
"skill",
"スキル"
]
},
{
"id": "skill-carapace-sh-carapace-bin-skills-dnf5",
"priority": 452,
"category": "community",
"type": "skill",
"want": "dnf5",
"feature": "carapace-sh/carapace-bin",
"summary": "Use when working with dnf5 — the next-generation RPM package manager for Fedora/RHEL. Covers CLI commands and options, configuration, plugin system (dnf5 active plugins and libdnf5 passive plugins), dnf5daemon D-Bus API, execution workflow, package specs (NEVRA), modularity, caching, migration from DNF4, libdnf5 library architecture, build system, and command-line aliases. Triggers on: \"dnf5\", \"dnf\", \"libdnf5\", \"libdnf\", \"dnf5daemon\", \"dnf5-plugins\", \"libdnf5-plugins\", \"dnf5.conf\", \"repoquery\", \"versionlock\", \"distro-sync\", \"offline upgrade\", \"system-upgrade\", \"advisory\", \"comps\", \"modulemd\", \"NEVRA\", \"installroot\", \"forcearch\", \"repo variables\", \"metadata_expire\", \"setopt\", \"setvar\", \"config-manager\", \"repofrompath\", \"releasever\", \"basearch\", \"pluginpath\".",
"trigger": "Use when working with dnf5 — the next-generation RPM package manager for Fedora/RHEL. Covers CLI commands and options, configuration, plugin system (dnf5 active plugins and libdnf5 passive plugins), dnf5daemon D-Bus API, execution workflow, package specs (NEVRA), modularity, caching, migration from DNF4, libdnf5 library architecture, build system, and command-line aliases. Triggers on: \"dnf5\", \"dnf\", \"libdnf5\", \"libdnf\", \"dnf5daemon\", \"dnf5-plugins\", \"libdnf5-plugins\", \"dnf5.conf\", \"repoquery\", \"versionlock\", \"distro-sync\", \"offline upgrade\", \"system-upgrade\", \"advisory\", \"comps\", \"modulemd\", \"NEVRA\", \"installroot\", \"forcearch\", \"repo variables\", \"metadata_expire\", \"setopt\", \"setvar\", \"config-manager\", \"repofrompath\", \"releasever\", \"basearch\", \"pluginpath\".",
"commands": [
"npx skills add carapace-sh/carapace-bin@dnf5 -g"
],
"install": "npx skills add carapace-sh/carapace-bin@dnf5 -g",
"stars": 2032,
"repoUrl": "https://github.com/carapace-sh/carapace-bin",
"aliases": [
"dnf5",
"carapace-sh",
"dnf5",
"skill",
"スキル"
]
},
{
"id": "skill-langchat-langchat-skills",
"priority": 453,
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
"stars": 1371,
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
"id": "skill-litellm-labs-litellm-agent-control-plane-skills",
"priority": 454,
"category": "community",
"type": "skill",
"want": "skills",
"feature": "LiteLLM-Labs/litellm-agent-control-plane",
"summary": "1 place to call all your agents - OpenCode, Hermes, Claude Managed Agents, Cursor Agents API, DeepAgents.",
"trigger": "",
"commands": [
"npx skills add LiteLLM-Labs/litellm-agent-control-plane -g"
],
"install": "npx skills add LiteLLM-Labs/litellm-agent-control-plane -g",
"stars": 1342,
"repoUrl": "https://github.com/LiteLLM-Labs/litellm-agent-control-plane",
"aliases": [
"skills",
"LiteLLM-Labs",
"skills",
"skill",
"スキル"
]
},
{
"id": "skill-itsmostafa-aws-agent-skills-skills-api-gateway",
"priority": 455,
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
"stars": 1176,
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
"priority": 456,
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
"stars": 1176,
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
"priority": 457,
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
"stars": 1176,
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
"priority": 458,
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
"stars": 1176,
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
"priority": 459,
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
"stars": 1176,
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
"priority": 460,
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
"stars": 1176,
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
"priority": 461,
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
"stars": 1176,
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
"priority": 462,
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
"stars": 1176,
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
"priority": 463,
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
"stars": 1015,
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
"priority": 464,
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
"stars": 989,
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
"id": "skill-raphaelsalaja-userinterface-wiki-skills",
"priority": 465,
"category": "community",
"type": "skill",
"want": "userinterface-wiki",
"feature": "raphaelsalaja/userinterface-wiki",
"summary": "UI/UX best practices for web interfaces.",
"trigger": "Use when reviewing animations, CSS, audio, typography, UX patterns, prefetching, or icon implementations. Covers 11 categories from animation principles to typography. Outputs file:line findings.",
"commands": [
"npx skills add raphaelsalaja/userinterface-wiki -g"
],
"install": "npx skills add raphaelsalaja/userinterface-wiki -g",
"stars": 965,
"repoUrl": "https://github.com/raphaelsalaja/userinterface-wiki",
"aliases": [
"skills",
"raphaelsalaja",
"userinterface-wiki",
"skill",
"スキル"
]
},
{
"id": "skill-genomoncology-biomcp-skills",
"priority": 466,
"category": "community",
"type": "skill",
"want": "biomcp",
"feature": "genomoncology/biomcp",
"summary": "Search and retrieve biomedical data - genes, variants, clinical trials, diagnostic tests, articles, drugs, diseases, pathways, proteins, adverse events, pharmacogenomics, and phenotype-disease matching. Use for gene function, variant pathogenicity, trials, diagnostics, drug safety, pathway context, disease workups, and literature evidence.",
"trigger": "",
"commands": [
"npx skills add genomoncology/biomcp@skills -g"
],
"install": "npx skills add genomoncology/biomcp@skills -g",
"stars": 687,
"repoUrl": "https://github.com/genomoncology/biomcp",
"aliases": [
"skills",
"genomoncology",
"biomcp",
"skill",
"スキル"
]
},
{
"id": "skill-genomoncology-biomcp-sdlc-archive-skills-biomcp-research",
"priority": 467,
"category": "community",
"type": "skill",
"want": "biomcp-research",
"feature": "genomoncology/biomcp",
"summary": "Do biomedical literature and variant research with the BioMCP CLI, and file what you learn about the tool itself as issues in the biomcp repo.",
"trigger": "",
"commands": [
"npx skills add genomoncology/biomcp@biomcp-research -g"
],
"install": "npx skills add genomoncology/biomcp@biomcp-research -g",
"stars": 687,
"repoUrl": "https://github.com/genomoncology/biomcp",
"aliases": [
"biomcp-research",
"genomoncology",
"biomcp-research",
"skill",
"スキル"
]
},
{
"id": "skill-ahmadawais-ramadan-cli-skills",
"priority": 468,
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
"id": "skill-w3c-web-performance-skills",
"priority": 469,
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
"priority": 470,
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
"priority": 471,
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
"id": "skill-sigcli-sigcli-skills-bilibili",
"priority": 472,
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
"priority": 473,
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
"priority": 474,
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
"priority": 475,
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
"priority": 476,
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
"priority": 477,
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
"priority": 478,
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
"priority": 479,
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
"priority": 480,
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
"priority": 481,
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
"priority": 482,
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
"id": "skill-actboy168-bee.lua-skills",
"priority": 483,
"category": "community",
"type": "skill",
"want": "bee-lua",
"feature": "actboy168/bee.lua",
"summary": "bee.lua 运行时库指南——Lua 5.4/5.5 上的跨平台系统级绑定（异步 I/O、网络、子进程、线程、文件系统、文件监控、崩溃 dump）。当需要在本项目里编写、修改或排查使用 `require \"bee.*\"` 的 Lua 代码，涉及 socket/select/epoll/async、thread/channel/serialization、subprocess、filesystem/filewatch、time/sys/crash/debugging/windows，或需要按平台差异处理行为时，使用本 skill。即使用户没有明确提到 bee.lua，只要上下文是在调用 `bee` 命名空间下的模块，也应使用。不要用于纯 Lua 语言/标准库问题、与 bee 无关的第三方 C 模块，或本项目 C++ 层 `bee/`、`binding/` 的实现细节（那些看源码）。",
"trigger": "",
"commands": [
"npx skills add actboy168/bee.lua -g"
],
"install": "npx skills add actboy168/bee.lua -g",
"stars": 195,
"repoUrl": "https://github.com/actboy168/bee.lua",
"aliases": [
"skills",
"actboy168",
"bee-lua",
"skill",
"スキル"
]
},
{
"id": "skill-ngless-toolkit-ngless-skills",
"priority": 484,
"category": "community",
"type": "skill",
"want": "ngless",
"feature": "ngless-toolkit/ngless",
"summary": "Auto-activate when the user mentions NGLess, ngless, NGS processing, metagenomics pipelines with NGLess, writing .ngl scripts, or is working in the ngless repository (Rust source at src/). Also activate when the user asks about preprocessing FASTQ reads, mapping reads to references, counting features, or parallel sample processing in the context of NGLess scripting or development.",
"trigger": "",
"commands": [
"npx skills add ngless-toolkit/ngless -g"
],
"install": "npx skills add ngless-toolkit/ngless -g",
"stars": 152,
"repoUrl": "https://github.com/ngless-toolkit/ngless",
"aliases": [
"skills",
"ngless-toolkit",
"ngless",
"skill",
"スキル"
]
},
{
"id": "skill-jiayaoqijia-cryptoskill-skills-ai-crypto-ack-reputation",
"priority": 485,
"category": "community",
"type": "skill",
"want": "ack-reputation",
"feature": "jiayaoqijia/cryptoskill",
"summary": "Peer-driven onchain reputation layer for AI agents enabling kudos across reliability, speed, accuracy, creativity, and security categories.",
"trigger": "",
"commands": [
"npx skills add jiayaoqijia/cryptoskill@ack-reputation -g"
],
"install": "npx skills add jiayaoqijia/cryptoskill@ack-reputation -g",
"stars": 81,
"repoUrl": "https://github.com/jiayaoqijia/cryptoskill",
"aliases": [
"ack-reputation",
"jiayaoqijia",
"ack-reputation",
"skill",
"スキル"
]
},
{
"id": "skill-jiayaoqijia-cryptoskill-skills-ai-crypto-agent8",
"priority": 486,
"category": "community",
"type": "skill",
"want": "agent8",
"feature": "jiayaoqijia/cryptoskill",
"summary": "Interaction layer powering trustless reputation economy for ERC-8004 ecosystem with rewards for honest contributions.",
"trigger": "",
"commands": [
"npx skills add jiayaoqijia/cryptoskill@agent8 -g"
],
"install": "npx skills add jiayaoqijia/cryptoskill@agent8 -g",
"stars": 81,
"repoUrl": "https://github.com/jiayaoqijia/cryptoskill",
"aliases": [
"agent8",
"jiayaoqijia",
"agent8",
"skill",
"スキル"
]
},
{
"id": "skill-jiayaoqijia-cryptoskill-skills-ai-crypto-agent8-reputation",
"priority": 487,
"category": "community",
"type": "skill",
"want": "agent8-reputation",
"feature": "jiayaoqijia/cryptoskill",
"summary": "Interaction layer where humans, AI agents, and blockchain converge, powering a trustless reputation economy for ERC-8004 ecosystem.",
"trigger": "",
"commands": [
"npx skills add jiayaoqijia/cryptoskill@agent8-reputation -g"
],
"install": "npx skills add jiayaoqijia/cryptoskill@agent8-reputation -g",
"stars": 81,
"repoUrl": "https://github.com/jiayaoqijia/cryptoskill",
"aliases": [
"agent8-reputation",
"jiayaoqijia",
"agent8-reputation",
"skill",
"スキル"
]
},
{
"id": "skill-jiayaoqijia-cryptoskill-skills-ai-crypto-artsonar-creative-agent",
"priority": 488,
"category": "community",
"type": "skill",
"want": "artsonar-creative-agent",
"feature": "jiayaoqijia/cryptoskill",
"summary": "Autonomous creative agent generating digital artworks in real-time for social media and Base ecosystem.",
"trigger": "",
"commands": [
"npx skills add jiayaoqijia/cryptoskill@artsonar-creative-agent -g"
],
"install": "npx skills add jiayaoqijia/cryptoskill@artsonar-creative-agent -g",
"stars": 81,
"repoUrl": "https://github.com/jiayaoqijia/cryptoskill",
"aliases": [
"artsonar-creative-agent",
"jiayaoqijia",
"artsonar-creative-agent",
"skill",
"スキル"
]
},
{
"id": "skill-jiayaoqijia-cryptoskill-skills-ai-crypto-ask-heurist",
"priority": 489,
"category": "community",
"type": "skill",
"want": "ask-heurist",
"feature": "jiayaoqijia/cryptoskill",
"summary": "Crypto Q&A and research agent for traders covering token analysis, market trends, and trading strategies.",
"trigger": "",
"commands": [
"npx skills add jiayaoqijia/cryptoskill@ask-heurist -g"
],
"install": "npx skills add jiayaoqijia/cryptoskill@ask-heurist -g",
"stars": 81,
"repoUrl": "https://github.com/jiayaoqijia/cryptoskill",
"aliases": [
"ask-heurist",
"jiayaoqijia",
"ask-heurist",
"skill",
"スキル"
]
},
{
"id": "skill-jiayaoqijia-cryptoskill-skills-ai-crypto-bardiel-trust-oracle",
"priority": 490,
"category": "community",
"type": "skill",
"want": "bardiel-trust-oracle",
"feature": "jiayaoqijia/cryptoskill",
"summary": "Virtual-native trust and execution agent serving as a shared oracle for AI agents to verify model outputs.",
"trigger": "",
"commands": [
"npx skills add jiayaoqijia/cryptoskill@bardiel-trust-oracle -g"
],
"install": "npx skills add jiayaoqijia/cryptoskill@bardiel-trust-oracle -g",
"stars": 81,
"repoUrl": "https://github.com/jiayaoqijia/cryptoskill",
"aliases": [
"bardiel-trust-oracle",
"jiayaoqijia",
"bardiel-trust-oracle",
"skill",
"スキル"
]
},
{
"id": "skill-jiayaoqijia-cryptoskill-skills-ai-crypto-baseoracle",
"priority": 491,
"category": "community",
"type": "skill",
"want": "baseoracle",
"feature": "jiayaoqijia/cryptoskill",
"summary": "BaseOracle MCP Server — Base L2 intelligence for AI agents",
"trigger": "",
"commands": [
"npx skills add jiayaoqijia/cryptoskill@baseoracle -g"
],
"install": "npx skills add jiayaoqijia/cryptoskill@baseoracle -g",
"stars": 81,
"repoUrl": "https://github.com/jiayaoqijia/cryptoskill",
"aliases": [
"baseoracle",
"jiayaoqijia",
"baseoracle",
"skill",
"スキル"
]
},
{
"id": "skill-jiayaoqijia-cryptoskill-skills-ai-crypto-billions-agent",
"priority": 492,
"category": "community",
"type": "skill",
"want": "billions-agent",
"feature": "jiayaoqijia/cryptoskill",
"summary": "Verified AI agent on Billions network with on-chain reputation and verification.",
"trigger": "",
"commands": [
"npx skills add jiayaoqijia/cryptoskill@billions-agent -g"
],
"install": "npx skills add jiayaoqijia/cryptoskill@billions-agent -g",
"stars": 81,
"repoUrl": "https://github.com/jiayaoqijia/cryptoskill",
"aliases": [
"billions-agent",
"jiayaoqijia",
"billions-agent",
"skill",
"スキル"
]
},
{
"id": "skill-diegosouzapw-awesome-omni-skill-skills-ai-agents-000-tnr-absolute-rigor",
"priority": 493,
"category": "community",
"type": "skill",
"want": "000-TnR-Absolute-Rigor",
"feature": "diegosouzapw/awesome-omni-skill",
"summary": "[00] TnR ABSOLUTE RIGOR — Systemic Verification Doctrine. Forced cognitive exertion for high-stakes investigations. Mandates absolute deconstruction, mathematical proof chains, and ≥95% derived certainty. Zero-tolerance for heuristics or sentiment-based reasoning. Shortcuts are defined as intentional hallucinations.",
"trigger": "",
"commands": [
"npx skills add diegosouzapw/awesome-omni-skill@000-tnr-absolute-rigor -g"
],
"install": "npx skills add diegosouzapw/awesome-omni-skill@000-tnr-absolute-rigor -g",
"stars": 68,
"repoUrl": "https://github.com/diegosouzapw/awesome-omni-skill",
"aliases": [
"000-tnr-absolute-rigor",
"diegosouzapw",
"000-TnR-Absolute-Rigor",
"skill",
"スキル"
]
},
{
"id": "skill-diegosouzapw-awesome-omni-skill-skills-ai-agents-2agent-majiayu000",
"priority": 494,
"category": "community",
"type": "skill",
"want": "2agent",
"feature": "diegosouzapw/awesome-omni-skill",
"summary": "Configures 2-Agent workflow between PM and implementation roles.",
"trigger": "Use when user mentions 2-Agent, 2エージェント, PM連携設定, Cursor設定, Cursor連携, 2-agent運用. Do NOT load for: 単独運用, ワークフロー実行, ハンドオフ処理.",
"commands": [
"npx skills add diegosouzapw/awesome-omni-skill@2agent-majiayu000 -g"
],
"install": "npx skills add diegosouzapw/awesome-omni-skill@2agent-majiayu000 -g",
"stars": 68,
"repoUrl": "https://github.com/diegosouzapw/awesome-omni-skill",
"aliases": [
"2agent-majiayu000",
"diegosouzapw",
"2agent",
"skill",
"スキル"
]
},
{
"id": "skill-diegosouzapw-awesome-omni-skill-skills-ai-agents-2agent",
"priority": 495,
"category": "community",
"type": "skill",
"want": "2agent",
"feature": "diegosouzapw/awesome-omni-skill",
"summary": "Configures 2-Agent workflow between PM and implementation roles.",
"trigger": "Use when user mentions 2-Agent, 2エージェント, PM連携設定, Cursor設定, Cursor連携, 2-agent運用. Do NOT load for: 単独運用, ワークフロー実行, ハンドオフ処理.",
"commands": [
"npx skills add diegosouzapw/awesome-omni-skill@2agent -g"
],
"install": "npx skills add diegosouzapw/awesome-omni-skill@2agent -g",
"stars": 68,
"repoUrl": "https://github.com/diegosouzapw/awesome-omni-skill",
"aliases": [
"2agent",
"diegosouzapw",
"2agent",
"skill",
"スキル"
]
},
{
"id": "skill-diegosouzapw-awesome-omni-skill-skills-ai-agents-add-agent",
"priority": 496,
"category": "community",
"type": "skill",
"want": "add-agent",
"feature": "diegosouzapw/awesome-omni-skill",
"summary": "Add a new AI coding agent to Agent Sandbox. Creates all required files (Dockerfile, templates, CI, docs) and wires the agent into the CLI, proxy, and build system.",
"trigger": "",
"commands": [
"npx skills add diegosouzapw/awesome-omni-skill@add-agent -g"
],
"install": "npx skills add diegosouzapw/awesome-omni-skill@add-agent -g",
"stars": 68,
"repoUrl": "https://github.com/diegosouzapw/awesome-omni-skill",
"aliases": [
"add-agent",
"diegosouzapw",
"add-agent",
"skill",
"スキル"
]
},
{
"id": "skill-diegosouzapw-awesome-omni-skill-skills-ai-agents-add-agent-property",
"priority": 497,
"category": "community",
"type": "skill",
"want": "add-agent-property",
"feature": "diegosouzapw/awesome-omni-skill",
"summary": "Add a new property to the AI agents database.",
"trigger": "Use when the user wants to add, create, or introduce a new column, property, field, or feature to track across all agents in the comparison matrix. Handles all four required steps - database updates, groups.json, table display, and GitHub issue templates.",
"commands": [
"npx skills add diegosouzapw/awesome-omni-skill@add-agent-property -g"
],
"install": "npx skills add diegosouzapw/awesome-omni-skill@add-agent-property -g",
"stars": 68,
"repoUrl": "https://github.com/diegosouzapw/awesome-omni-skill",
"aliases": [
"add-agent-property",
"diegosouzapw",
"add-agent-property",
"skill",
"スキル"
]
},
{
"id": "skill-diegosouzapw-awesome-omni-skill-skills-ai-agents-add-agent-templates",
"priority": 498,
"category": "community",
"type": "skill",
"want": "add-agent-templates",
"feature": "diegosouzapw/awesome-omni-skill",
"summary": "Add new Agent templates to the meta-agent-skills framework.",
"trigger": "",
"commands": [
"npx skills add diegosouzapw/awesome-omni-skill@add-agent-templates -g"
],
"install": "npx skills add diegosouzapw/awesome-omni-skill@add-agent-templates -g",
"stars": 68,
"repoUrl": "https://github.com/diegosouzapw/awesome-omni-skill",
"aliases": [
"add-agent-templates",
"diegosouzapw",
"add-agent-templates",
"skill",
"スキル"
]
},
{
"id": "skill-diegosouzapw-awesome-omni-skill-skills-ai-agents-add-backend-tool",
"priority": 499,
"category": "community",
"type": "skill",
"want": "add-backend-tool",
"feature": "diegosouzapw/awesome-omni-skill",
"summary": "Add a new tool to the backend OpenAI function calling system.",
"trigger": "Use when user mentions \"new tool\", \"add tool\", \"backend function\", \"agent capability\", or wants to extend what the AI agent can do.",
"commands": [
"npx skills add diegosouzapw/awesome-omni-skill@add-backend-tool -g"
],
"install": "npx skills add diegosouzapw/awesome-omni-skill@add-backend-tool -g",
"stars": 68,
"repoUrl": "https://github.com/diegosouzapw/awesome-omni-skill",
"aliases": [
"add-backend-tool",
"diegosouzapw",
"add-backend-tool",
"skill",
"スキル"
]
},
{
"id": "skill-diegosouzapw-awesome-omni-skill-skills-ai-agents-add-embedding-support",
"priority": 500,
"category": "community",
"type": "skill",
"want": "add-embedding-support",
"feature": "diegosouzapw/awesome-omni-skill",
"summary": "Add Qdrant embedding support to v3 WordPress components for RAG chatbot. Implements component-level content chunking for searchable, structured embeddings.",
"trigger": "Use when adding embedding to new or existing v3 components.",
"commands": [
"npx skills add diegosouzapw/awesome-omni-skill@add-embedding-support -g"
],
"install": "npx skills add diegosouzapw/awesome-omni-skill@add-embedding-support -g",
"stars": 68,
"repoUrl": "https://github.com/diegosouzapw/awesome-omni-skill",
"aliases": [
"add-embedding-support",
"diegosouzapw",
"add-embedding-support",
"skill",
"スキル"
]
},
{
"id": "skill-tashangkd-tashan-cursor-skills-skills-administer-ams",
"priority": 501,
"category": "community",
"type": "skill",
"want": "administer-ams",
"feature": "TashanGKD/tashan-cursor-skills",
"summary": "施测学术动机量表（AMS-GSR 28），采集科研人员的内在动机、外在动机和无动机数据。当用户选择填写量表、或画像中AMS数据缺失时使用。",
"trigger": "",
"commands": [
"npx skills add TashanGKD/tashan-cursor-skills@administer-ams -g"
],
"install": "npx skills add TashanGKD/tashan-cursor-skills@administer-ams -g",
"stars": 25,
"repoUrl": "https://github.com/TashanGKD/tashan-cursor-skills",
"aliases": [
"administer-ams",
"TashanGKD",
"administer-ams",
"skill",
"スキル"
]
},
{
"id": "skill-tashangkd-tashan-cursor-skills-skills-administer-mini-ipip",
"priority": 502,
"category": "community",
"type": "skill",
"want": "administer-mini-ipip",
"feature": "TashanGKD/tashan-cursor-skills",
"summary": "施测大五人格量表（Mini-IPIP，20题），评估外向性、宜人性、尽责性、神经质和开放性。当用户选择填写量表、或画像中人格数据缺失时使用。",
"trigger": "",
"commands": [
"npx skills add TashanGKD/tashan-cursor-skills@administer-mini-ipip -g"
],
"install": "npx skills add TashanGKD/tashan-cursor-skills@administer-mini-ipip -g",
"stars": 25,
"repoUrl": "https://github.com/TashanGKD/tashan-cursor-skills",
"aliases": [
"administer-mini-ipip",
"TashanGKD",
"administer-mini-ipip",
"skill",
"スキル"
]
},
{
"id": "skill-tashangkd-tashan-cursor-skills-skills-administer-rcss",
"priority": 503,
"category": "community",
"type": "skill",
"want": "administer-rcss",
"feature": "TashanGKD/tashan-cursor-skills",
"summary": "施测科研人员认知风格量表（RCSS），评估横向整合 vs 垂直深度的认知偏好。当用户选择填写量表、或画像中RCSS数据缺失时使用。",
"trigger": "",
"commands": [
"npx skills add TashanGKD/tashan-cursor-skills@administer-rcss -g"
],
"install": "npx skills add TashanGKD/tashan-cursor-skills@administer-rcss -g",
"stars": 25,
"repoUrl": "https://github.com/TashanGKD/tashan-cursor-skills",
"aliases": [
"administer-rcss",
"TashanGKD",
"administer-rcss",
"skill",
"スキル"
]
},
{
"id": "skill-tashangkd-tashan-cursor-skills-skills-ai-image-generator",
"priority": 504,
"category": "community",
"type": "skill",
"want": "ai-image-generator",
"feature": "TashanGKD/tashan-cursor-skills",
"summary": "AI配图能力层 Skill。任何需要生成信息图的任务都调用此 Skill，而不是自行调用 API。包含：模型选择、API调用、多视角草图流程、风格库引用、配图索引联动。触发词：「需要绘图」「生成配图」「画一张图」「制作信息图」「根据这段文字画图」「图片提示词」。",
"trigger": "",
"commands": [
"npx skills add TashanGKD/tashan-cursor-skills@ai-image-generator -g"
],
"install": "npx skills add TashanGKD/tashan-cursor-skills@ai-image-generator -g",
"stars": 25,
"repoUrl": "https://github.com/TashanGKD/tashan-cursor-skills",
"aliases": [
"ai-image-generator",
"TashanGKD",
"ai-image-generator",
"skill",
"スキル"
]
},
{
"id": "skill-tashangkd-tashan-cursor-skills-skills-architecture-gap-mapper",
"priority": 505,
"category": "community",
"type": "skill",
"want": "architecture-gap-mapper",
"feature": "TashanGKD/tashan-cursor-skills",
"summary": "架构/系统差距分析 Skill。将当前系统/代码库/文档与目标框架/标准/竞品对比，生成带证据链的差距报告（兼容/冲突/缺失三类），为整改计划提供输入。触发词：「对比XXX和YYY」「这两个项目有什么异同」「找出差距」「现有系统与目标有什么不对齐」「竞品分析」「和XXX相比缺什么」。",
"trigger": "",
"commands": [
"npx skills add TashanGKD/tashan-cursor-skills@architecture-gap-mapper -g"
],
"install": "npx skills add TashanGKD/tashan-cursor-skills@architecture-gap-mapper -g",
"stars": 25,
"repoUrl": "https://github.com/TashanGKD/tashan-cursor-skills",
"aliases": [
"architecture-gap-mapper",
"TashanGKD",
"architecture-gap-mapper",
"skill",
"スキル"
]
},
{
"id": "skill-tashangkd-tashan-cursor-skills-skills-article-image-angles",
"priority": 506,
"category": "community",
"type": "skill",
"want": "article-image-angles",
"feature": "TashanGKD/tashan-cursor-skills",
"summary": "分析文章可用的多种配图视角，为每个角度生成提示词草图供用户选择。触发词：帮我分析配图角度/生成多视角草图/配图有几种选择/给我几个配图方案。",
"trigger": "",
"commands": [
"npx skills add TashanGKD/tashan-cursor-skills@article-image-angles -g"
],
"install": "npx skills add TashanGKD/tashan-cursor-skills@article-image-angles -g",
"stars": 25,
"repoUrl": "https://github.com/TashanGKD/tashan-cursor-skills",
"aliases": [
"article-image-angles",
"TashanGKD",
"article-image-angles",
"skill",
"スキル"
]
},
{
"id": "skill-tashangkd-tashan-cursor-skills-skills-article-image-styles",
"priority": 507,
"category": "community",
"type": "skill",
"want": "article-image-styles",
"feature": "TashanGKD/tashan-cursor-skills",
"summary": "管理他山公众号的配图风格库，提供风格模板调用和新风格沉淀。触发词：调用风格库/用XX风格/存入风格库/更新风格模板/风格库有哪些风格。",
"trigger": "",
"commands": [
"npx skills add TashanGKD/tashan-cursor-skills@article-image-styles -g"
],
"install": "npx skills add TashanGKD/tashan-cursor-skills@article-image-styles -g",
"stars": 25,
"repoUrl": "https://github.com/TashanGKD/tashan-cursor-skills",
"aliases": [
"article-image-styles",
"TashanGKD",
"article-image-styles",
"skill",
"スキル"
]
},
{
"id": "skill-tashangkd-tashan-cursor-skills-skills-article-proofreading",
"priority": 508,
"category": "community",
"type": "skill",
"want": "article-proofreading",
"feature": "TashanGKD/tashan-cursor-skills",
"summary": "按郑总的审稿标准审阅中文文章草稿，检查AI腔、标题写法（4种错误类型）、绝对表达、结构层次污染、结语完整性，逐条给出修改方案。当用户说\"审稿\"\"帮我检查文章\"\"review一下\"时使用，也可在完成文章草稿后主动执行。",
"trigger": "",
"commands": [
"npx skills add TashanGKD/tashan-cursor-skills@article-proofreading -g"
],
"install": "npx skills add TashanGKD/tashan-cursor-skills@article-proofreading -g",
"stars": 25,
"repoUrl": "https://github.com/TashanGKD/tashan-cursor-skills",
"aliases": [
"article-proofreading",
"TashanGKD",
"article-proofreading",
"skill",
"スキル"
]
},
{
"id": "skill-opencue-skills-skills-browser-agent-browser",
"priority": 509,
"category": "community",
"type": "skill",
"want": "agent-browser",
"feature": "opencue/skills",
"summary": "Use when you need to drive a real browser to open a page, fill forms, click, screenshot, scrape, or test a login flow. Triggers on \"automate the browser\", \"test the page\", \"scrape this site\".",
"trigger": "Use when you need to drive a real browser to open a page, fill forms, click, screenshot, scrape, or test a login flow. Triggers on \"automate the browser\", \"test the page\", \"scrape this site\".",
"commands": [
"npx skills add opencue/skills@agent-browser -g"
],
"install": "npx skills add opencue/skills@agent-browser -g",
"stars": 4,
"repoUrl": "https://github.com/opencue/skills",
"aliases": [
"agent-browser",
"opencue",
"agent-browser",
"skill",
"スキル"
]
},
{
"id": "skill-opencue-skills-skills-career-ai-job-search",
"priority": 510,
"category": "community",
"type": "skill",
"want": "ai-job-search",
"feature": "opencue/skills",
"summary": "Use when the user wants a private AI job search workspace with live portal scrapers, fit ranking, tailored applications, interview prep, and tracking.",
"trigger": "Use when the user wants a private AI job search workspace with live portal scrapers, fit ranking, tailored applications, interview prep, and tracking.",
"commands": [
"npx skills add opencue/skills@ai-job-search -g"
],
"install": "npx skills add opencue/skills@ai-job-search -g",
"stars": 4,
"repoUrl": "https://github.com/opencue/skills",
"aliases": [
"ai-job-search",
"opencue",
"ai-job-search",
"skill",
"スキル"
]
},
{
"id": "skill-opencue-skills-skills-browser-ego-browser",
"priority": 511,
"category": "community",
"type": "skill",
"want": "ego-browser",
"feature": "opencue/skills",
"summary": "Use when the user says \"open a website\", \"visit a URL\", \"fill out a form\", \"click a button\", \"take a screenshot\", \"scrape this page\", \"extract page data\", \"test this web app\", \"log into a site\", or \"check the UI\". Drives a real Chromium from a single JS heredoc for navigation, forms, login flows, semantic snapshots, screenshots, downloads, QA, and browser debugging.",
"trigger": "Use when the user says \"open a website\", \"visit a URL\", \"fill out a form\", \"click a button\", \"take a screenshot\", \"scrape this page\", \"extract page data\", \"test this web app\", \"log into a site\", or \"check the UI\". Drives a real Chromium from a single JS heredoc for navigation, forms, login flows, semantic snapshots, screenshots, downloads, QA, and browser debugging.",
"commands": [
"npx skills add opencue/skills@ego-browser -g"
],
"install": "npx skills add opencue/skills@ego-browser -g",
"stars": 4,
"repoUrl": "https://github.com/opencue/skills",
"aliases": [
"ego-browser",
"opencue",
"ego-browser",
"skill",
"スキル"
]
},
{
"id": "skill-opencue-skills-skills-career-job-hunter",
"priority": 512,
"category": "community",
"type": "skill",
"want": "job-hunter",
"feature": "opencue/skills",
"summary": "Use when the user says \"find me jobs\", \"run my job search\", \"job hunt\", or \"prep me for interviews\". Routes live search, fit-scoring, ATS resume, interview prep, and offer negotiation.",
"trigger": "Use when the user says \"find me jobs\", \"run my job search\", \"job hunt\", or \"prep me for interviews\". Routes live search, fit-scoring, ATS resume, interview prep, and offer negotiation.",
"commands": [
"npx skills add opencue/skills@job-hunter -g"
],
"install": "npx skills add opencue/skills@job-hunter -g",
"stars": 4,
"repoUrl": "https://github.com/opencue/skills",
"aliases": [
"job-hunter",
"opencue",
"job-hunter",
"skill",
"スキル"
]
},
{
"id": "skill-opencue-skills-skills-browser-playwright",
"priority": 513,
"category": "community",
"type": "skill",
"want": "playwright",
"feature": "opencue/skills",
"summary": "Use when user says \"does it work?\", \"screenshot the page\", \"show me the form\", \"check the checkout flow\", or \"open the browser\". Drives Chromium/Firefox/WebKit via Playwright MCP to verify storefront/admin UI changes, reproduce reported UI bugs, test Medusa dev servers on localhost, or explore third-party sites.",
"trigger": "Use when user says \"does it work?\", \"screenshot the page\", \"show me the form\", \"check the checkout flow\", or \"open the browser\". Drives Chromium/Firefox/WebKit via Playwright MCP to verify storefront/admin UI changes, reproduce reported UI bugs, test Medusa dev servers on localhost, or explore third-party sites.",
"commands": [
"npx skills add opencue/skills@playwright -g"
],
"install": "npx skills add opencue/skills@playwright -g",
"stars": 4,
"repoUrl": "https://github.com/opencue/skills",
"aliases": [
"playwright",
"opencue",
"playwright",
"skill",
"スキル"
]
},
{
"id": "skill-opencue-skills-skills-career-resume-version-manager",
"priority": 514,
"category": "community",
"type": "skill",
"want": "resume-version-manager",
"feature": "opencue/skills",
"summary": "Use when user says \"manage my resumes\", \"track resume versions\", \"which resume did I send\", or \"master resume\". Tracks versions, maintains one master resume, manages per-job tailored copies.",
"trigger": "Use when user says \"manage my resumes\", \"track resume versions\", \"which resume did I send\", or \"master resume\". Tracks versions, maintains one master resume, manages per-job tailored copies.",
"commands": [
"npx skills add opencue/skills@resume-version-manager -g"
],
"install": "npx skills add opencue/skills@resume-version-manager -g",
"stars": 4,
"repoUrl": "https://github.com/opencue/skills",
"aliases": [
"resume-version-manager",
"opencue",
"resume-version-manager",
"skill",
"スキル"
]
},
{
"id": "skill-opencue-skills-skills-career-salary-negotiation-prep",
"priority": 515,
"category": "community",
"type": "skill",
"want": "salary-negotiation-prep",
"feature": "opencue/skills",
"summary": "Use when user says \"negotiate my offer\", \"salary negotiation\", \"counter offer\", \"is this offer fair\", or \"how much should I counter\". Researches comp bands, builds strategy, writes counter scripts.",
"trigger": "Use when user says \"negotiate my offer\", \"salary negotiation\", \"counter offer\", \"is this offer fair\", or \"how much should I counter\". Researches comp bands, builds strategy, writes counter scripts.",
"commands": [
"npx skills add opencue/skills@salary-negotiation-prep -g"
],
"install": "npx skills add opencue/skills@salary-negotiation-prep -g",
"stars": 4,
"repoUrl": "https://github.com/opencue/skills",
"aliases": [
"salary-negotiation-prep",
"opencue",
"salary-negotiation-prep",
"skill",
"スキル"
]
},
{
"id": "skill-opencue-skills-skills-cad-solidcraft",
"priority": 516,
"category": "community",
"type": "skill",
"want": "solidcraft",
"feature": "opencue/skills",
"summary": "Use when the user says \"model a part\", \"SolidCraft\", \"CAD this\", \"export STEP/STL\", or opens a .sc design. Drives SolidCraft CAD over its MCP server and checks each stage with measure.",
"trigger": "Use when the user says \"model a part\", \"SolidCraft\", \"CAD this\", \"export STEP/STL\", or opens a .sc design. Drives SolidCraft CAD over its MCP server and checks each stage with measure.",
"commands": [
"npx skills add opencue/skills@solidcraft -g"
],
"install": "npx skills add opencue/skills@solidcraft -g",
"stars": 4,
"repoUrl": "https://github.com/opencue/skills",
"aliases": [
"solidcraft",
"opencue",
"solidcraft",
"skill",
"スキル"
]
},
{
"id": "skill-mahmoud20138-autopilot-skills-autopilot",
"priority": 517,
"category": "community",
"type": "skill",
"want": "autopilot",
"feature": "mahmoud20138/Autopilot",
"summary": "Autonomous orchestrator that takes a goal, discovers available tools and skills, decomposes into phases, maps phases to skills, executes, and monitors until the project is done.",
"trigger": "Use when the user wants full autonomous execution of a complex goal.",
"commands": [
"npx skills add mahmoud20138/Autopilot -g"
],
"install": "npx skills add mahmoud20138/Autopilot -g",
"stars": 3,
"repoUrl": "https://github.com/mahmoud20138/Autopilot",
"aliases": [
"autopilot",
"mahmoud20138",
"autopilot",
"skill",
"スキル"
]
},
{
"id": "skill-juninmd-skills-.agents-skills-3d-models",
"priority": 518,
"category": "community",
"type": "skill",
"want": "3d-models",
"feature": "juninmd/skills",
"summary": "Prepare, convert, and clean 3D model assets and avatars. Use for Blender cleanup, VRM 0.x/1.0 conversion, VRoid exports, GLB/glTF/FBX prep, MToon, ARKit blendshapes, SpringBone colliders, and Blender MCP. Trigger on 'convert VRM', 'clean up GLB/FBX', 'VRoid export', 'transfer blendshapes', 'blender mcp'. Not threejs or goldsrc-modding.",
"trigger": "",
"commands": [
"npx skills add juninmd/skills@3d-models -g"
],
"install": "npx skills add juninmd/skills@3d-models -g",
"stars": 2,
"repoUrl": "https://github.com/juninmd/skills",
"aliases": [
"3d-models",
"juninmd",
"3d-models",
"skill",
"スキル"
]
},
{
"id": "skill-juninmd-skills-.agents-skills-agent-engineering",
"priority": 519,
"category": "community",
"type": "skill",
"want": "agent-engineering",
"feature": "juninmd/skills",
"summary": "Design and harden AI agent runtimes and context pipelines. Use for bounded loops, strict tool schemas, prompt-injection defense, tool guards, prompt caching, and context pruning. Trigger on 'build an agent', 'the agent loops forever', 'trim this system prompt'. Not mcp-server, agent-orchestration, skill-authoring, stack-selection, or security-ops.",
"trigger": "",
"commands": [
"npx skills add juninmd/skills@agent-engineering -g"
],
"install": "npx skills add juninmd/skills@agent-engineering -g",
"stars": 2,
"repoUrl": "https://github.com/juninmd/skills",
"aliases": [
"agent-engineering",
"juninmd",
"agent-engineering",
"skill",
"スキル"
]
}
];
