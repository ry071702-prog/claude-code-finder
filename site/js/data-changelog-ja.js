/* =====================================================================
 *  data-changelog-ja.js — 手書き　公式 CHANGELOG の各版の要点を日本語でまとめたもの
 *
 *  公式 anthropics/claude-code の CHANGELOG.md を読んで、版ごとに要点を書いている。
 *  原文（英語）の転載はしない。原文が要るときは公式へのリンクから読む。
 *  自動生成ではないので、新しい版が出たらここへ手で足す（足すまでページには出ない）。
 *  機械で取った項目数は items に入れてある（公開済みの版の項目数は後から変わらない）。
 * ===================================================================== */
window.CCF_CHANGELOG_JA = {
  source: "https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md",
  note: "各版の要点を日本語でまとめたものです　原文は公式の CHANGELOG を見てください",
  updated: "2026-12-29",
  versions: [
    {
      version: "2.1.358",
      items: 1,
      breakdown: "改善 1",
      headline: "Windows の auto mode が、消す対象の書かれていない rm を中身まで見て判定するようになった版",
      points: [
        "Windows の Git Bash で、消すものが文面に出てこない rm（cd out && rm -rf * のような形）を auto mode が中身まで見て判定するようになった　これまでは聞き返すか断っていた",
      ],
    },
    {
      version: "2.1.357",
      items: 1,
      breakdown: "改善 1",
      headline: "不具合の修正と安定性の改善だけの版",
      points: [
        "公式の記載は「不具合の修正と安定性の改善」の1行だけで、個別の変更は公開されていない",
      ],
    },
    {
      version: "2.1.356",
      items: 1,
      breakdown: "改善 1",
      headline: "こちらも記載が1行だけの版",
      points: [
        "2.1.357 と同じく、公式に出ているのは「不具合の修正と安定性の改善」の1行だけ",
      ],
    },
    {
      version: "2.1.355",
      items: 1,
      breakdown: "改善 1",
      headline: "修正だけの版　ここから 2.1.358 まで1項目の版が4つ続く",
      points: [
        "公式の記載は「不具合の修正と安定性の改善」の1行だけ",
        "まとまった変更が入ったのは直前の 2.1.354（160 項目）で、そこから 2.1.355・2.1.356・2.1.357・2.1.358 は4版とも記載が1項目",
      ],
    },
    {
      version: "2.1.354",
      items: 160,
      breakdown: "追加 29 ／ 変更 29 ／ 修正 93 ／ 改善 5 ／ その他 4",
      headline: "Opus 5.6 と Sonnet 5.6 が既定になり、クラウドごとの既定モデルも入れ替わった版",
      points: [
        "Opus 5.6（claude-opus-5-6）と Sonnet 5.6（claude-sonnet-5-6）が、ほとんどのプランと提供元で既定になった　Enterprise では最初はオフで、管理者が有効にする",
        "努力度（effort）の初期値が 5.6 の2モデルで medium になった　端末と VS Code では Shift+Up/Down で変えられる（クラウド経由は最新モデルのみ）",
        "提供元ごとに扱いが違う　Amazon Bedrock は EU・日本・オーストラリアが旧版のまま据え置かれ、Microsoft Foundry の既定は Sonnet 5.6 になった",
        "コネクタへローカルのファイルを送れるようになった　受け取ったファイルは ~/.claude/projects の connector-downloads に保存される（claude -p は対象外）",
        "自動メモリの MEMORY.md が 200 行か 25KB の読み込み上限を超えると、起動時と /status に警告が出るようになった",
        "サンドボックスに sandbox.filesystem.ask が入った　許可するまで開けないパスを指定できる",
      ],
    },
    {
      version: "2.1.353",
      items: 137,
      breakdown: "追加 19 ／ 変更 24 ／ 修正 85 ／ 改善 8 ／ その他 1",
      headline: "MCP サーバの Skills が正式版になり、サンドボックスとフォルダ信頼の確認画面が整理された版",
      points: [
        "MCP サーバが提供する Skills が正式版になった",
        "自動モードが、設定に書いた拒否ルール（permissions.deny・autoMode.soft_deny）を Claude 自身にも見せるようになった",
        "サンドボックスが止めたサイトの確認が、止まったコマンドの真下に2行で出る形になった　Ctrl+X D で拒否して次へ進める",
        "起動時のフォルダ信頼の画面が、信頼する対象のフォルダかリポジトリだけを示す形になった",
        "claude -p --output-format json に earlier_results が入り、前のターンの答えを読めるようになった",
        "Bash の権限確認が改善され、rm -rf build のような相対パス単独の再帰削除を見分けるようになった",
      ],
    },
    {
      version: "2.1.352",
      items: 112,
      breakdown: "追加 20 ／ 変更 15 ／ 修正 70 ／ 改善 6 ／ その他 1",
      headline: "/code-review がスタック全体を見られるようになり、MCP ツールの引数単位で許可を絞れるようになった版",
      points: [
        "/code-review --stack で、積み上げたブランチをまとめて1回で見られるようになった",
        "設定ファイルで MCP ツールの引数ひとつに対して deny / ask を書けるようになった",
        "/diff にセッション内のリポジトリごとのタブが付いた（/add-dir で足した分を含む）",
        "macOS のサンドボックスに sandbox.network.allowLocalPorts が入り、localhost の特定のポートへ繋げるようになった",
        "組織が利用者をプラグインの検証済みの複製へ移せる pluginRedirects 設定が入った",
        "自動モードが、安全性の検査に引っかかった再帰削除を ask ルールがあっても止めるようになった",
      ],
    },
    {
      version: "2.1.351",
      items: 1,
      breakdown: "改善 1",
      headline: "不具合の修正と安定性の改善だけの版（個別の変更は公開されていない）",
      points: [
        "公式には「不具合の修正と安定性の改善」とだけ書かれていて、何が変わったかは公開されていない",
      ],
    },
    {
      version: "2.1.350",
      items: 1,
      breakdown: "改善 1",
      headline: "こちらも不具合の修正と安定性の改善だけの版",
      points: [
        "2.1.351 と同じく、公式の記載は「不具合の修正と安定性の改善」の1行だけ",
      ],
    },
    {
      version: "2.1.349",
      items: 87,
      breakdown: "追加 9 ／ 変更 17 ／ 修正 56 ／ 改善 5",
      headline: "MCP サーバからのイベント購読がベータで入り、同時に動かせるサブエージェントが 64 まで増えた版",
      points: [
        "MCP サーバのイベント購読がベータで入った（Pro・Max・Ultra で希望者のみ）",
        "セッション内で同時に動かせるサブエージェントの既定の上限が 20 から 64 になった",
        "Claude API のドキュメントを検索する組み込みプラグイン Claude Platform が入った",
        "サンドボックスのネットワークの確認が、許可していないサイトへのコマンドを即座に失敗させる形になった",
        "Claude の git status・diff・log が、自動モード以外では確認を取るようになった",
        "CLAUDE_CODE_WEB_SEARCH_MODEL で Web 検索を走らせるモデルを選べるようになった",
      ],
    },
    {
      version: "2.1.348",
      items: 104,
      breakdown: "追加 15 ／ 変更 13 ／ 修正 70 ／ 改善 6",
      headline: "UserPromptSubmit フックが添付ファイルを受け取れるようになり、自動メモリの渡し方が変わった版",
      points: [
        "UserPromptSubmit フックの入力に添付が入るようになった（プロンプトと一緒に送った画像や文書）",
        "自動メモリの MEMORY.md が「必ず従う指示」としては Claude に渡されなくなった",
        "全画面モードに、文字を選んでリンクを開くためのキー操作が入った",
        "Windows で、Git Bash のコマンド行に直接書かれたホームフォルダの rm を拒む検査が入った",
        "灰色の文字と、明るいテーマの色付きの語のコントラストが改善された",
        "ゲートウェイやクラウドのプロキシ越しに新しいモデルを使うと全メッセージが失敗する不具合が直った",
      ],
    },
    {
      version: "2.1.347",
      items: 109,
      breakdown: "追加 28 ／ 変更 18 ／ 修正 57 ／ 改善 6",
      headline: "ホームフォルダの rm を拒む検査が入り、CLAUDE_CONFIG_DIR と Bash の許可ルールが破壊的に変わった版",
      points: [
        "macOS・Linux・WSL で、ホームフォルダやディスク全体の rm を拒む検査が入った",
        "（破壊的）CLAUDE_CONFIG_DIR を設定すると ~/.claude の指示書が読み込まれなくなった",
        "（破壊的）Bash(rm *) や Bash(sed *) のような許可ルールが、それらを含む複合コマンドを覆わなくなった",
        "/eval-builder がベータで入り、過去のプルリクエストで /code-review を試せるようになった",
        "MCP サーバからの Skills がベータで Bedrock・Vertex・Foundry でも使えるようになった",
        "保存済みのメモリを読まずに上書きする不具合と、別のセッションが書いた行を消す不具合が直った",
      ],
    },
  ],
};
