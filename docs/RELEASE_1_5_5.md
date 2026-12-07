# 1.5.5（準備ブランチ `feat/v1.5.5-conversion-and-global-aso`）

2026-12-07 作成。`1.5.4 (build 1)` の審査承認・自動公開後にすぐ展開できるよう、**海外 150 カ国超の日本語フォールバック解消＋US/世界 12 ロケール ASO** と、**アプリ内の課金転換・海外ユーザー向け信頼導線の最小改善**をまとめた次期リリース準備パック。計算モデル・無料枠（4人まで編集可・PKO無料例題）・買い切り価格（JP ¥1,980 / US $11.99）は変更していない。

## 変更点（最小・高 EV に限定）

### 1. アプリ内課金転換・海外ユーザー信頼導線（コード差分）
- **購入 CTA ボタンへ買い切り実価格を明記 (`paywall.ts` / `locales/{ja,en}.ts`)**:
  - RevenueCat の価格取得後、購入ボタン文言を `買い切り Pro を解放（¥1,980）` / `Unlock Pro — $11.99 (One-Time)` に動的更新（未取得・Web 時は従来の汎用文言へフォールバック）。
  - 言語切替後にペイウォールを再表示した際、前言語の DOM が残らないよう再構築するように修正。
- **5〜9人例題のロック案内へ 1 タップ Pro CTA を追加 (`setupPlayers.ts` / `calc.css` / `locales/{ja,en}.ts`)**:
  - 5〜9人例題（`9人残り`・`6人FT・PKO`・`サテライト5人残り` 等）で表示される `#players-lock-notice` に、`Pro で編集を解放 →` / `Unlock 5–9p editing with Pro →` ボタンを追加（`openPaywall("players")` へ直結）。
- **英語表示時の規約・プライバシーモーダルへ英語サマリーを追加 (`legalModal.ts` / `locales/{ja,en}.ts` / `calc.css`)**:
  - 海外ユーザーがペイウォール下部リンク等から規約を開いた際に日本語本文だけが出る不安を解消するため、端末内完結・RevenueCat 匿名計測・買い切り IAP・参考情報免責の要点を英語サマリーで冒頭表示。言語切替時の再構築にも対応（`legalContent.ts`・`public/legal.html`・`legalSync.test.ts` は完全維持）。

### 2. Global App Store ASO 展開（12 ロケール・`primaryLocale: en-US`）
- 詳細は [ASO_1_5_5_GLOBAL.md](./ASO_1_5_5_GLOBAL.md) および自動反映スクリプト `artifacts/release-1.5.5/asc/apply-global-aso.mjs`（dry-run 検証済み）を参照。
- **`primaryLocale` を `ja` → `en-US` へ変更**し、ドイツ・フランス・台湾・香港・ブラジル・韓国・ポーランド等の海外ストアで日本語タイトル・日本語スクショが表示されていた問題を根本解消。
- `en-US` サブタイトルの重複 `ICM` を削って `Calculator` を昇格（`Calculator, Bounty PKO & Chop`）し、`es-MX`（US クロスインデックス対象）・`en-GB`・`en-AU`・`en-CA`・`pt-BR`・`zh-Hant`・`zh-Hans`・`ko`・`de-DE`・`fr-FR` の 10 ロケールを追加（計 12 ロケール）。

## `1.5.4` 承認後のリリース手順（最小ステップ）

1. `1.5.4` の `READY_FOR_SALE` 公開と RevenueCat の `Paywall Encounter` 疎通を確認。
2. 本ブランチ `feat/v1.5.5-conversion-and-global-aso` で `project.pbxproj` の `MARKETING_VERSION` を `1.5.5`（`CURRENT_PROJECT_VERSION = 1`）へ上げ、PR → CI 通過 → マージ。
3. `npm run cap:sync` → Xcode Archive → アップロード → ASC に `1.5.5` 作成。
4. 本人承認のうえ `apply-global-aso.mjs --apply --version=1.5.5` を実行して `primaryLocale` 切替＆12 ロケールを一括適用し、読み戻し確認後に審査提出。
