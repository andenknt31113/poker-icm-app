# Global App Store ASO 設計（1.5.5 向け・12 ロケール展開）

2026-12-07 作成。同日の iTunes Search API 全世界 10 カ国実測と ASC API 読み取りにより判明した **「`primaryLocale: "ja"` による海外約 150 カ国での日本語フォールバック問題」** と **「US での `icm calculator` / `icm chop` / `poker bounty` 圏外問題」** を、アプリコード大幅改修なしで一気に解消する ASO 設計。

## 1. 2026-12-07 実測で判明した 3 つの機会損失

| 国 / 地域 | 検索語 | 現状順位 | 判明した問題 |
|---|---|---:|---|
| **TW / HK / DE / FR** | `poker icm` | **#1〜#3** | **すでに上位なのに `primaryLocale: "ja"` のせいで `Poker ICM - ポーカー トーナメント計算`（日本語タイトル＆日本語スクショ）が表示されている** |
| **BR / KR** | `poker icm` | **圏外** | 世界最大級の MTT/PKO 市場（ブラジル）およびライブポーカー急拡大中の韓国で日本語フォールバック＆未登録 |
| **US / GB** | `icm calculator` | **圏外** | `poker icm` は US #2 / GB #1 なのに、`Calculator` が `en-US` の Name / Subtitle に無く（`ICM` が重複）、`es-MX`（US クロスインデックス対象）も未登録 |

## 2. 1.5.5 で行う 3 つの ASO 施策（ゼロ保守・複利効果）

1. **`primaryLocale` を `ja` → `en-US` へ変更**
   - 日本以外の全 174 カ国（ポーランド・オランダ・北欧・東南アジア等を含む）のデフォルト表示（タイトル・説明・スクショ）を日本語から英語へ切り替え。
   - 新規追加する海外ロケールも英語スクショを自動継承できる（日本 `ja` は従来の日本語スクショを維持）。
2. **`en-US` サブタイトルから重複 `ICM` を削り `Calculator` を昇格**
   - `ICM Chop, Bounty PKO & Ranges` (29字) → **`Calculator, Bounty PKO & Chop`** (29字)。`ranges` はキーワード枠へ移設。
3. **主要ポーカー市場 10 ロケールを追加（計 12 ロケール体制）**
   - **`es-MX`**（US ストアのクロスインデックス枠として US で未カバーの `Calculator` / `Bounty` / `Final Table` / `Chart` / `Preflop` / `Satellite` / `Odds` を補完＋中南米対応）
   - **`en-GB` / `en-AU` / `en-CA`**（英語圏主要 3 カ国の最適化）
   - **`pt-BR`**（ブラジル MTT/PKO 市場）
   - **`zh-Hant` / `zh-Hans`**（台湾・香港・マカオ・シンガポール等）
   - **`ko`**（韓国・済州/仁川/ソウル）
   - **`de-DE` / `fr-FR`**（ドイツ・フランス）
   - ※ 非日英ロケールの説明文には「アプリ内 UI は英語・日本語対応（English & Japanese）」と明記し、誤認・審査リスクを排除。

## 3. 12 ロケール一覧（文字数検証済み）

| Locale | Name (≤30) | Subtitle (≤30) | Keywords (≤100) |
|---|---|---|---|
| `en-US` *(Primary)* | `Poker ICM - Nash Push/Fold` (26) | `Calculator, Bounty PKO & Chop` (29) | `tournament,holdem,bubble,factor,risk,premium,equity,shove,call,mtt,sng,deal,ko,ranges,offline,allin` (99) |
| `ja` | `Poker ICM - ポーカー トーナメント計算` (25) | `必要勝率・Nashレンジ・バウンティ・チョップ` (23) | `PKO,KO,バブルファクター,ナッシュ,プッシュフォールド,テキサスホールデム,MTT,SNG,プリフロップ,ディール,オールイン,リスクプレミアム,賞金,トナメ,サテライト,オフライン,ソルバー` (99) |
| `es-MX` *(US連動)* | `Poker ICM Calculator - PKO` (26) | `Calculadora Torneos, Chop, KO` (29) | `bounty,final,table,chart,preflop,satellite,stacks,odds,texas,burbuja,fichas,premio,all,in,ev,nash` (97) |
| `en-GB` | `Poker ICM - Nash Push/Fold` (26) | `Calculator, Bounty PKO & Chop` (29) | `tournament,holdem,bubble,factor,risk,premium,equity,shove,call,mtt,sng,deal,ko,ranges,offline,chart` (99) |
| `en-AU` | `Poker ICM - Nash Push/Fold` (26) | `Calculator, Bounty PKO & Chop` (29) | `tournament,holdem,bubble,factor,risk,premium,equity,shove,call,mtt,sng,deal,ko,ranges,offline,chart` (99) |
| `en-CA` | `Poker ICM - Nash Push/Fold` (26) | `Calculator, Bounty PKO & Chop` (29) | `tournament,holdem,bubble,factor,risk,premium,equity,shove,call,mtt,sng,deal,ko,ranges,offline,chart` (99) |
| `pt-BR` | `Poker ICM - Calculadora & PKO` (29) | `Torneio, Nash Push/Fold, Chop` (29) | `bounty,ko,mtt,sng,holdem,bolha,bubble,factor,deal,acordo,allin,shove,ranges,fichas,offline,satelite` (99) |
| `zh-Hant` | `Poker ICM - 德州撲克錦標賽計算` (21) | `賞金PKO・Nash推牌範圍・分池計算` (19) | `撲克,錦標賽,ICM計算機,分池,Chop,Bounty,KO,全下,Push,Fold,泡沫,MTT,SNG,勝率,籌碼,離線,買斷,衛星賽,範圍表,計算器` (79) |
| `zh-Hans` | `Poker ICM - 德州扑克锦标赛计算` (21) | `赏金PKO・Nash推牌范围・分池计算` (19) | `扑克,锦标赛,ICM计算器,分池,Chop,Bounty,KO,全下,Push,Fold,泡沫,MTT,SNG,胜率,筹码,离线,买断,卫星赛,范围表,工具` (78) |
| `ko` | `Poker ICM - 홀덤 토너먼트 계산기` (23) | `바운티 PKO · 내쉬 레인지 · 찹 계산` (23) | `포커,텍사스홀덤,ICM,계산기,바운티,KO,올인,푸시폴드,내쉬,찹,딜,버블팩터,MTT,SNG,오프라인,평생,칩,토너,핸드레인지,새틀라이트` (76) |
| `de-DE` | `Poker ICM - Turnier Rechner` (27) | `Nash Push/Fold, PKO & Chop` (26) | `bounty,ko,mtt,sng,holdem,bubble,factor,deal,allin,shove,ranges,charts,offline,equity,preisgeld,sat` (98) |
| `fr-FR` | `Poker ICM - Calculateur & PKO` (29) | `Tournoi, Nash Push/Fold, Deal` (29) | `bounty,ko,chop,mtt,sng,holdem,bulle,bubble,factor,allin,shove,ranges,jetons,offline,equity,satellite` (100) |

## 4. 適用手順（`1.5.4` 承認後・`1.5.5` 作成時）

1. 自動スクリプトを dry-run で文字数・差分チェック：
   ```bash
   ASC_ISSUER=<ASC_ISSUER> \
   ASC_KEY_ID=<ASC_KEY_ID> \
   ASC_KEY_PATH=<path/to/AuthKey.p8> \
   node artifacts/release-1.5.5/asc/apply-global-aso.mjs
   ```
2. `1.5.4` が `READY_FOR_SALE` になり、`1.5.5`（`PREPARE_FOR_SUBMISSION`）を作成した後、本人承認を得て `--apply --version=1.5.5` を実行（`primaryLocale` 切替・12 ロケールの `appInfoLocalizations` / `appStoreVersionLocalizations` 一括作成＆更新）。
3. 反映後 1〜2 週間で US `icm calculator` / `icm chop` / `poker bounty`、および BR / KR / TW / HK / DE / FR の表示言語と検索順位を再計測する。
