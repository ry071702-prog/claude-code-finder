> (2026-12-26 Codex が一次情報で確認  【要確認】の行は本人に聞く)

# PRODUCT: claude-code-finder

## 誰のための何か
- 「やりたいこと」から、使う Claude Code の機能・コマンド・設定・連携先を逆引きできる日本語辞典  (出典: README.md 冒頭)
- 日本語で Claude Code を解説し、講座は入門・中級・上級の3段階に分かれる  (README.md:3、NEXT.md:40)  【要確認】(本人に聞くこと: 辞典の主な読者は初心者と中級者以上のどちらか、または両方か)
- 本番は Cloudflare Pages で稼働中  (出典: README.md  NEXT.md)

## 解く問題
- 機能名やコマンドがうろ覚えでも、目的の言葉から引ける  (出典: plugin/skills/cc-finder/SKILL.md「いつ呼ぶか」)
- 逆引き (/) に加えて、ガイド (通読)・講座 (3 コース 21 レッスン)・更新 (公式 CHANGELOG の自動取得) を持つ  (出典: README.md  NEXT.md Phase 5)
- コミュニティ Skills を非 LLM で週次に取り込み、導入コマンドをコピーできる  (出典: README.md  NEXT.md Phase 1-2)
- Claude Code 内から使える  MCP tool `lookup(query)` のプラグインと、アドレスバーの `cc` + Space の拡張  (出典: README.md  NEXT.md Phase 4・7)

## やらないこと
- 本文を LLM で自動生成しない  公式ドキュメントを一次情報に独自執筆する  取り込みは非 LLM  (出典: README.md  NEXT.md Phase 5)
- 公式の文面をそのまま載せない  事実ベースで表現はオリジナル  (出典: README.md)
- 個人を特定する情報を集めない  空振り検索は正規化した語と回数だけ  (出典: functions/api/miss.ts 冒頭)
- 投稿された Skill を自動で載せない  採用は人間が見る  (出典: functions/api/submit-skill.ts 冒頭)
- 現在の辞典の対象は Claude Code の機能・コマンド・設定・連携先  (README.md:3)  【要確認】(本人に聞くこと: 今後も辞典の対象を Claude Code に限るか)

## 迷ったときの優先順位
1. 内容が正しいこと  公式を一次情報にし、出典 (公式根拠 ID) を持たせる  (出典: README.md「エントリの追加」)
2. 検索で目的に届くこと  site と MCP の検索結果が一致する  (出典: tests/test_search.mjs  NEXT.md Phase 6)
3. 機械宛ての文を人間向け画面に出さない  AI っぽさの主因はコンテンツ層  (出典: vault 学びログ 2026-07-12)
4. 配信 HTML に本文が入っている (クローラが読める)  (出典: README.md「本文の焼き込み」  学びログ 2026-12-25)
5. 【要確認】(本人に聞くこと: 新機能の追加と既存エントリの更新が重なったらどちらを優先するか)

## うまくいっている目安
- 週次の取り込みと本番反映が自動で回る  (出典: NEXT.md「運用メモ」)
- 空振り検索の語から次に足す項目が決まる  (出典: db/schema.sql の misses コメント)
- 掲載数は逆引き 94 件・講座 3 コース・更新 10 件  (出典: `node scripts/prerender.mjs --check` の出力 2026-12-25)
- 【要確認】(本人に聞くこと: サイトの利用数やプラグイン・拡張の導入数に目標があれば、対象期間と目標値は何か)
