// ===== 日本語辞書 (Phase A) =====
// フラットな "a.b.c" キーの Record。値は表示文言そのもの (句読点・空白・絵文字を
// 含めて一字一句そのまま)。{n} 形式のプレースホルダは t() の第2引数で補間する。
// legalContent.ts (規約) は対象外 (Phase B で判断)。

export const ja: Record<string, string> = {
  "setup.players.roles": "🎯 自分　⚔️ 相手",
  "setup.players.swap": "自分 ⇄ 相手",
  "setup.players.locked": "{n}人まで無料で編集できます。人数を減らすか、Proで編集を解放できます。例題の分析はそのまま使えます。",
  "setup.players.lockedCta": "Pro で編集を解放 →",
  "setup.player.stack.aria": "プレイヤー{n}のスタック（BB）",
  "setup.player.position.aria": "プレイヤー{n}のポジション",
  "setup.player.remove.aria": "プレイヤー{n}を削除",
  "hand.legend.title": "色と数字の見方",
  "hand.emptyRange": "相手のレンジが空です。表でハンドを選ぶか「上位レンジから読み込む」を押してください。",
  "calc.err.positivePrize": "賞金を1つ以上、0より大きい値で入力してください。",
  "nash.details": "賞金・ブラインド・残りのプレイヤー",
  "seat.number": "席 {n}",
  "seat.up": "ひとつ上の席へ",
  "seat.down": "ひとつ下の席へ",
  "seat.stack": "スタック",
  "seat.hero": "自分",
  "seat.villain": "相手",
  "seat.button": "BTN（ボタン）",
  "seat.setButton": "ここをBTNに",
  "nash.otherSeats": "ほかのプレイヤーを見る",
  "nash.prizes": "賞金配分",
  "nash.youPush": "自分：オールイン",
  "nash.theyCall": "相手：コール",
  "nash.youCall": "自分：コール",
  "nash.theyPush": "相手：オールイン",
  "nash.title.youPush": "自分のオールインレンジ 🔴",
  "nash.title.theyCall": "相手がコールするレンジ 🟢",
  "nash.title.theyPush": "相手のオールインレンジ 🔴",
  "nash.title.youCall": "自分がコールするレンジ 🟢",
  "flow.equityDetails": "コール額・必要勝率の内訳を見る →",
  "flow.equityDetailsPush": "必要勝率・ICM の内訳を見る →",
  "flow.example": "例題から試す",
  "flow.exampleHint": "よくある局面を選ぶだけ",
  "flow.own": "自分の局面を入力",
  "flow.ownHint": "スタック・賞金を再現",
  "flow.practice": "クイズで練習",
  "flow.practiceHint": "1問ずつ、判断の感覚を磨く",
  "flow.hand": "ハンド",
  "flow.chop": "チョップ",
  "flow.equity": "賞金・BF",
  "flow.nash": "Nash",
  "workspace.eyebrow": "TOURNAMENT / STUDY",
  "workspace.title": "そのコールに、根拠を。",
  "workspace.intro": "気になった局面を再現して、賞金への影響とハンドの判断を確かめよう。",
  "workspace.step1": "01 局面をつくる",
  "workspace.step2": "02 ハンドを調べる",
  "workspace.step3": "03 練習で身につける",
  "workspace.practice": "まずは練習で試す →",
  "workspace.ready": "局面を設定したら",
  "workspace.readyHint": "相手のレンジと、自分のハンドを確かめよう。",
  "workspace.analyze": "この局面を分析する →",
  "workspace.analysisEyebrow": "YOUR DECISION",
  "workspace.analysisTitle": "局面の分析",
  "workspace.edit": "局面を編集",
  "workspace.you": "自分",
  "workspace.opponent": "相手",
  "workspace.table": "卓の配置を詳しく見る",
  // ===== index.html: ヘッダー =====
  "header.pro.title": "Pro を見る・購入を復元",
  "header.pro.aria": "Pro を開く",
  "header.help.title": "使い方ガイド",
  "header.help.aria": "ヘルプ",
  "header.lang.title": "言語切替",
  "header.lang.aria": "言語切替",
  "header.infoModal.close.aria": "閉じる",

  // ===== index.html: タブ =====
  "tabs.aria": "セクション",
  "tabs.setup": "セットアップ",
  "tabs.analyze": "計算",
  "tabs.practice": "練習",
  "analyze.jump.aria": "分析セクション",
  "analyze.jump.results": "計算結果",
  "analyze.jump.hand": "レンジ比較",
  "analyze.jump.nash": "Nash",

  // ===== index.html: セットアップ - シナリオプリセット =====
  "setup.presets.h2": "シナリオプリセット",
  "setup.presets.summary": "例題・保存した局面",
  "setup.presets.hint": "タップで状況一発セット。スタック・ポジション・ペイアウトを丸ごと反映。",
  "setup.presets.ft6Pko": "💰 6人FT・PKO（高額バウンティ）",
  "setup.presets.ft4Pko": "💰 4人バブル・PKO（カバー中）",
  "setup.presets.ft9": "9人残り・全員入賞",
  "setup.presets.ftBubble": "4人残り・3人入賞（自分がショート）",
  "setup.presets.ft6": "6人残り・全員入賞",
  "setup.presets.ft4": "4人残り・全員入賞",
  "setup.presets.ft3": "3人残り・全員入賞",
  "setup.presets.hu": "最後の2人・10 BBずつ",
  "setup.presets.huShort": "最後の2人・自分5 BB／相手18 BB",
  "setup.presets.satellite3": "5人残り・上位3人が同額入賞",
  "setup.presets.userLabel": "保存した局面",
  "setup.presets.saveBtn": "＋ 現在の状況を保存",

  // ===== セットアップ 動的部分 (setup.ts) =====
  "setup.common.delete": "削除",
  "setup.player.pos.title": "ポジション",
  "setup.player.role.hero": "自分",
  "setup.player.role.villain": "相手",
  "setup.player.role.other": "その他",
  "setup.player.role.otherText": "他",
  "setup.payout.rank": "{n}位",
  "setup.userScenarios.empty": "まだ保存なし。「＋ 現在の状況を保存」を押すと追加",
  "setup.savedPayouts.empty": "まだ保存なし。「＋ 現在の値を保存」を押すと追加",
  "setup.prompt.scenarioName": "保存する局面の名前を入力",
  "setup.prompt.scenarioPlaceholder": "例: FT バブル 4人残り",
  "setup.confirm.deleteScenarioTitle": "保存した局面を削除",
  "setup.confirm.deleteScenario": "保存したこの局面を削除しますか？",
  "setup.prompt.savePayout": "賞金配分に名前を付けて保存",
  "setup.prompt.payoutPlaceholder": "例: JOPT / APT / マイHU",
  "setup.confirm.deletePayoutTitle": "保存した賞金を削除",
  "setup.confirm.deletePayout": "保存したこの賞金配分を削除しますか？",
  "dialog.cancel": "キャンセル",
  "dialog.save": "保存",
  "dialog.ok": "OK",
  "dialog.delete": "削除する",
  "dialog.reset": "リセットする",
  "dialog.close.aria": "閉じる",

  // ===== index.html: セットアップ - プレイヤー =====
  "setup.players.h2": "局面",
  "setup.players.hint.html": "スタックはBB単位。🎯と⚔️で自分・相手を指定します。",
  "seat.edit": "席順・BTN・削除を編集",
  "seat.done": "席の編集を終える",
  "setup.undo": "元に戻す",
  // add-player ボタンのテキストは renderPlayers() (setup.ts) が制御するため JS 側で t() する
  "setup.players.add": "+ プレイヤー追加",
  "setup.players.addMax": "(最大 {n} 人)",
  "setup.players.randomize.title": "現プレイヤーのスタックを 3-30 BB のランダム値に",
  "setup.players.randomize": "🎲 ランダム",

  // ===== index.html: セットアップ - ペイ構造 =====
  "setup.payouts.h2": "賞金",
  "setup.payouts.hint": "1位から順に入力。% でも金額でも OK。",
  "setup.payouts.add": "\n          + 順位追加\n        ",
  "setup.payouts.summary": "プリセット・保存済み（タップで開閉）",
  "setup.payouts.presetLabel": "プリセット",
  "setup.payouts.preset.top3": "50/30/20",
  "setup.payouts.preset.top2": "65/35",
  "setup.payouts.preset.wta": "総取り",
  "setup.payouts.preset.ft9": "7位まで",
  "setup.payouts.preset.satellite": "サテライト 3人通過",
  "setup.payouts.savedLabel": "\n              保存済み\n              ",
  "setup.payouts.saveBtn": "\n                ＋ 現在の値を保存\n              ",
  "setup.blinds.h2": "ブラインド",
  "setup.blinds.summary": "SB {sb} / BB {bb} / アンティ {ante}",
  "setup.cols.pos": "位置",
  "setup.cols.stack": "スタック (BB)",
  "setup.cols.stackChips": "スタック (チップ)",
  "setup.cols.role": "役割",
  "setup.unit.aria": "スタックの単位",
  "setup.unit.bb": "BB",
  "setup.unit.chips": "チップ",
  "setup.unit.bbLabel": "1 BB",
  "setup.unit.bbInput.aria": "1 BB のチップ数",
  "setup.unit.presets.aria": "1 BB の目安",
  "setup.presets.open": "選ぶ",
  "hand.quick.aria": "レンジの目安",
  "hand.nashRange.btn": "この局面の Nash を相手レンジに入れる",
  "hand.nashRange.donePush": "相手が Nash どおりのオールインレンジ（全ハンドの {pct}%）を入れました。局面を変えたら、もう一度押してください。",
  "hand.nashRange.doneCall": "相手が Nash どおりにコールするレンジ（全ハンドの {pct}%）を入れました。局面を変えたら、もう一度押してください。",
  "hand.nashRange.failed": "この局面では Nash を計算できません。自分と相手、スタック、賞金を確認してください。",
  "hand.nashRange.multiway": "オールインする人の後ろにいるあと {n} 人のコールも入れて解いています。",
  "hand.thumb.aria": "相手のレンジを表で見る",
  "hand.thumb.caption": "表で見る",
  "hand.picker.label": "自分の手札",
  "hand.picker.r1.aria": "1枚目のランク",
  "hand.picker.r2.aria": "2枚目のランク",
  "hand.picker.suit.aria": "スート（スーテッド / オフスート）",
  "hand.picker.clear.aria": "手札の選択を解除",
  "calc.summary.chipOnly": "チップだけなら {v}%",
  "setup.blinds.hint": "スタックは BB 単位なので BB は 1 で固定です。アンティ有りの卓は「アンティ合計」を入力。",

  // ===== バウンティ (setupBounty.ts) =====
  "setup.bounty.h2": "バウンティ",
  "setup.bounty.mode.aria": "バウンティの形式",
  "setup.bounty.mode.off": "なし",
  "setup.bounty.mode.ko": "KO",
  "setup.bounty.mode.pko": "PKO",
  "setup.bounty.hint": "相手を飛ばすともらえる額を、賞金と同じ単位で入れます。KO は全額、PKO は半分がその場の現金で、半分が自分のバウンティに乗ります。",
  "setup.bounty.all.label": "全員に同じ額",
  "setup.bounty.all.apply": "入れる",
  "setup.bounty.amount.aria": "{name} のバウンティ",
  "setup.bounty.summary.locked": "🔒 Pro",
  "setup.bounty.summary.off": "なし",
  "setup.bounty.summary.empty": "額を入れてください",
  "setup.bounty.summary.exampleTag": "例題",
  "setup.bounty.exampleNotice": "PKO 例題を無料でお試し中です（相手をカバーしているため必要勝率が大きく下がります）。自分の額で計算するには Pro が必要です。",
  "setup.bounty.exampleCta": "Pro で自分の額を計算 →",


  // ===== index.html: 計算結果 - ICM エクイティ =====
  "chop.h2": "チョップ（ディール）するなら",
  "chop.hint": "残っている全員で賞金を分けるときの金額です。賞金の欄に実際の金額を入れると、そのまま使えます。",
  "chop.unit.aria": "金額の刻み",
  "chop.unit.label": "刻み",
  "chop.unit.none": "そのまま",
  "chop.th.icm": "ICM チョップ",
  "chop.th.chip": "チップ比例",
  "chop.total": "合計 {total}（残り {n} 人ぶんの賞金）",
  "chop.copyBtn": "結果をコピー",
  "chop.copied": "コピーしました ✓",
  "chop.copyFailed": "コピーできませんでした",
  "chop.bountyNote": "※ 賞金のみの配分です（バウンティは各自に残ります）。",
  "chop.note": "ICM チョップは各自の賞金期待値どおりに分ける、一般に公平とされる方法です。チップ比例は最下位ぶんを全員に保証して残りをチップの比で分けるもので、チップリーダーに有利になります。",
  "result.icm.h2": "賞金期待値 (ICM)",
  "result.icm.bountyNote": "※ 賞金のみの値です（バウンティは別）。",
  "result.icm.th.rank": "位置",
  "result.icm.th.stack": "スタック",
  "result.icm.th.equity": "賞金期待値",
  "result.icm.th.pct": "取り分",

  // ===== index.html: 計算結果 - BF マップ =====
  "result.bf.h2": "BF マップ（全員 vs 全員）",
  "result.bf.hint.html": "行が自分、列が相手。下段が BF、上段は同額を賭け合うときの RP。2人が実効スタックでオールインした場合の値です。",
  "result.bf.matrixTitle": "全員 vs 全員 BF マップ 🆕",
  "result.bf.matrixHint.html": "\n          縦軸 = Hero（自分）、横軸 = Villain（相手）。上段=1:1ポット時のRisk Premium、下段=BF値。\n        ",
  "result.bf.howto.summary": "📖 表の見方（タップで開く）",
  "result.bf.howto.body.html":
    "\n            <h4>1. 各セルの数字</h4>\n            <p><strong>下段の BF（Bubble Factor）</strong>がメイン指標。「この相手との勝負は、<strong>負けた痛みが勝った嬉しさの何倍か</strong>」を表す。</p>\n            <ul>\n              <li><strong>1.00</strong> = 痛み＝嬉しさ。チップの価値どおり戦ってよい（ICM圧ゼロ）</li>\n              <li><strong>1.16</strong> = 痛みが 1.16 倍。1:1 のポットなら勝率 50% では足りず、<strong>約 53.7%（+3.7pt）</strong>ないと割に合わない</li>\n              <li><strong>1.41</strong> = 痛みが 1.41 倍。同じ条件で<strong>約 58.5%（+8.5pt）</strong>必要。プレミアハンド級でないと合わない（やばい）</li>\n            </ul>\n            <p><strong>上段の Risk Premium</strong> は、まさにこの「上乗せ分」。コール額＝ポット（1:1オッズ）のとき、50% より<strong>何pt余分に勝率が必要か</strong>をそのまま表示している。</p>\n            <h4>2. 色の意味</h4>\n            <p>色は BF <strong>1.0（黄）→ 2.0 以上（赤）</strong>と連続的に濃くなる。バウンティなしなら ICM の性質上 <strong>BF が 1.00 を下回ることはない</strong>ため、実際に出るのは黄〜赤の範囲（バウンティありで相手を飛ばせるときは 1.00 を下回り緑寄りになる）。読み方の目安:</p>\n            <ul>\n              <li>🟢 緑 (BF &lt; 1.0・バウンティあり): バウンティ込みで有利、広めに勝負できる</li>\n              <li>🟡 黄 (BF ≈ 1.0): ICM圧ほぼゼロ、ほぼ cEV 通りに戦ってよい</li>\n              <li>🟠 オレンジ (1.2〜1.5): ICM圧、タイトに</li>\n              <li>🔴 赤 (1.7 前後〜・∞): 超危険、プレミア限定</li>\n            </ul>\n            <h4>3. 戦略的な読み方</h4>\n            <ul>\n              <li><strong>赤いセル</strong>の相手が絡んできたら → 降りる方向にウェイト</li>\n              <li><strong>黄色に近い（BF が 1.0 前後の）セル</strong>の相手 → ややルース寄せOK</li>\n              <li><strong>自分が最短スタック</strong>の行は全体的にBFが低い（=失うものが少ない）→ 比較的気楽に勝負できる</li>\n              <li><strong>チップリーダー対 2番手</strong>のセルは BF が跳ね上がる → リーダー同士の絡みは慎重に（表全体で BF 最大になりやすいのは、2番手がリーダーに絡まれるセル）</li>\n              <li>自分がリーダーでないなら、自分の行の中で<strong>チップリーダーの列</strong>が最も BF が高くなりやすい → 大きいスタックに絡まれた時ほどタイトに（典型的な ICM プレッシャー）</li>\n            </ul>\n            <h4>4. 実戦での使い方</h4>\n            <ol>\n              <li>テーブル着席後、全員のスタックを入力</li>\n              <li>左端の<strong>自分の行</strong>を見て「誰に対してタイト/ルース打つべきか」を把握</li>\n              <li>ハンド中に「あれ、この相手ヤバい？」となったら該当セルを確認</li>\n            </ol>\n            <p class=\"howto-note\">※ 表は左右対称ではない（自分と相手を入れ替えると BF が変わる）。同じチップ移動でも、双方のスタック量と順位状況で $ への影響が違うため（例: ショート側は負けると飛ぶが、カバーしている側は負けても生き残る）。</p>\n          ",
  "result.bf.scrollHint": "→ 横にスクロール",

  // ===== index.html: 計算結果 - 必要勝率 =====
  "result.eq.h2": "必要勝率と RP",
  "calc.eq.flow.chip": "チップだけなら",
  "calc.eq.flow.rp": "+ RP",
  "calc.eq.flow.icm": "必要勝率 (ICM)",
  "result.eq.hint.html": "自分と相手のオールインから自動で計算しています。数値を上書きすると手入力になります。",
  "result.eq.callLabel": "コール額 (BB)",
  "result.eq.pushLabel": "追加で出す額 (BB)",
  "result.eq.call.placeholder": "例: 8.0",
  "result.eq.potwinLabel": "勝った時の純利得 (BB)",
  "result.eq.potwin.placeholder": "例: 10.5",
  "result.eq.autofillBtn": "\n          🔄 自動算出に戻す\n        ",

  // ===== index.html: ナッシュ均衡 =====
  "nash.h2": "Nash（オールインかフォールドか）",
  "nash.table.lead": "誰が最初にオールインするかごとに、オールインできるレンジと、後ろの人がコールできるレンジです。行をタップすると表が開きます。人数が多い卓では、自分と相手の行を先に出します。",
  "nash.table.push": "{pos} がオールイン",
  "nash.table.call": "{pos} がコール",
  "nash.table.overcall": "{pos} もコール",
  "nash.table.overcallSummary": "さらにコール: {list}",
  "nash.table.loading": "勝率表を読み込み中…",
  "nash.table.noOvercall": "3人の勝率表を読めなかったため、2人目のコール（オーバーコール）は入っていません。",
  "nash.table.none": "なし",
  "nash.table.showMore": "ほか {n} 人のコールを表示",
  "nash.table.showLess": "ほかの人のコールを閉じる",
  "nash.table.calculating": "計算中… ({done}/{total})",
  "nash.table.deep": "実効 {eff}BB は、オールインかフォールドかの2択で考える深さを超えています。参考値として見てください。",
  "nash.table.needPositions": "位置（BTN・SB・BB など）が決まっていない席があります。全員ぶんの位置が決まると表示されます。",
  "nash.table.noPushers": "スタックが 0 より大きいプレイヤーが2人以上必要です。",
  "nash.table.fillPositions": "空いている位置を自動で入れる",
  "nash.others": "後ろのほかの人がコールするレンジ: {list}",
  "nash.multiway.note.html": "オールインする人の後ろにいる {n} 人（{list}）のコールも入れて解いています。",
  "nash.hint.html": "先に動く方がオールインし、後ろの人がコールするか降りるかを決める Nash 均衡を、賞金期待値 (ICM) で計算します。<br />オールインする人の後ろに残っている全員のコールと、誰かがコールした後の2人目のコール（オーバーコール）まで入れて解きます。3人目以降のコール（4人以上の同時オールイン）は入れていません。<br />※ <strong>オールインかフォールドかの2択</strong>を前提にした均衡です。目安は実効 12BB 以下。実効 20BB を超える組には「参考値」の注意を出します（実戦では 2BB オープンやリンプが入るため）。<br />ブラインドとアンティは実際のポジションの人が払う前提です（BTN からオールインするなら自分はブラインドなし、BB アンティは BB の人）。この画面を開くと自動で計算します。",
  "nash.ante.label": "\n            アンティ合計\n            ",
  "nash.solveBtn": "再計算",
  "nash.explanation": "計算の前提・注意点を見る",
  "nash.editSpot": "局面を変更する",

  // ===== index.html: ハンド比較 =====
  "hand.h2": "ハンドの判断",
  "hand.hint.html": "相手のレンジを仮定して、自分がコール・オールインできるハンドを調べます。",
  "hand.direction.callBack": "相手のオールインを受ける",
  "hand.direction.pushBack": "自分からオールイン",
  "hand.direction.autoHero": "席順で自動選択：自分（{pos}）が先に動きます",
  "hand.direction.autoVillain": "席順で自動選択：相手（{pos}）が先に動きます",
  "hand.preset.top": "上位",
  "hand.mode.preset": "上位レンジを指定",
  "hand.mode.custom": "\n            カスタム編集\n          ",
  "hand.custom.hint": "表のマスをタップ（なぞっても OK）して、相手のレンジに追加・削除します。",
  "hand.custom.selected.html": "選択中: <strong>{n}</strong> 種類 / {combos} コンボ (<strong>{pct}%</strong>)",
  "hand.custom.actions.all": "全選択",
  "hand.custom.actions.clear": "全消去",
  "hand.custom.actions.fromPreset": "\n              上位レンジから読み込む\n            ",
  // ハンド比較のグリッド見出し・統計・バナー (handRange.ts)
  "hand.title.villainPush": "相手のオールインレンジ 🔴",
  "hand.title.heroCall": "コールできるハンド 🟢",
  "hand.label.villainPush": "相手のオールインレンジ",
  "hand.title.villainCall": "相手がコールするレンジ 🟢",
  "hand.title.heroPush": "オールインできるハンド 🔴",
  "hand.label.villainCall": "相手がコールするレンジ",
  "hand.legend.html": "👆 <strong>マスをタップ</strong>すると、そのハンドの数値と判定が表の上に出ます。<br />相手のオールインを受けるとき: 🟩 必要勝率+0.1pt以上 = コール可 ／ 🟨 ±0.1pt = ボーダー (ほぼ完全に五分) ／ 無色 = フォールド。<br />自分からオールインするとき: 🟥 = オールインしたほうが、降りるより賞金期待値が高いハンド ／ 🟨 = ほぼ互角のボーダー ／ 無色 = フォールド。",
  "hand.inspect.detail.html": "<strong>{hand}</strong>: 勝率 {eq}% − 必要 {req}% = <strong>{margin}pt</strong> → {verdict}",
  "hand.inspect.pushDetail.html": "<strong>{hand}</strong>: 相手コール率 {callRate}%・コール時勝率 {eq}%・賞金期待値 {diff}pt → {verdict}",
  "hand.inspect.verdict.call": "コール可",
  "hand.inspect.verdict.push": "オールイン可",
  "hand.inspect.verdict.marginal": "五分 (ボーダー)",
  "hand.inspect.verdict.fold": "フォールド",
  "hand.callStats.callBack": "<strong>{callable}</strong> 種類・全ハンドの <strong>{callPct}%</strong>（{callCombos} コンボ）。必要勝率 <strong>{req}%</strong> 以上のハンドです。ボーダー: {marginal} 種類",
  "hand.callStats.pushBack": "<strong>{n}</strong> 種類・全ハンドの <strong>{pPct}%</strong>（{pushCombos} コンボ）。相手が <strong>{villainPct}%</strong> でコールする前提で、オールインした方が得なハンドです。ボーダー: {marginal} 種類",
  "hand.banner.callerLabel.hero": "自分",
  "hand.banner.noBehind.html": "\n      ✅ {label}=<strong>{pos}</strong>: 後ろにプレイヤーがいないので、この 1 対 1 モデルがそのまま当てはまります。\n    ",
  "hand.banner.behind.html": "\n      <details class=\"hand-caveat\">\n        <summary>⚠ {label}=<strong>{pos}</strong>: 後ろの {n} 人ぶんのオーバーコールは未反映 — 実戦はもう少し硬めに</summary>\n        <div class=\"hand-caveat-body\">\n          この計算は「1 対 1 のオールイン」モデルです。{label} の後ろに残っている {n} 人 ({list}) が割り込んでくるリスクは含まれていません。{note}\n        </div>\n      </details>\n    ",
  "hand.banner.note.callBack": "ここで「コール可」と出ても、実戦では後ろの人にもコールされる可能性があるので、もう少し強いハンドに絞るのが安全です。",
  "hand.banner.note.pushBack": "ここで「オールインできる」と出ても、実戦では後ろの人にもコールされる可能性があるので、もう少し強いハンドに絞るのが安全です。",

  // ===== index.html: 練習 =====
  "practice.h2": "🎲 練習問題",
  // practice-hint は updatePracticeHint() (render.ts) が textContent を制御する
  "practice.hint.callfold": "実戦形式のクイズで call/fold 判断を鍛えます。",
  "practice.hint.rp": "状況の Risk Premium を当てて ICM 感覚を鍛えます。",
  "practice.hint.push": "自分がオールインすべきかを鍛えます。",
  "practice.reviewBtn.html": "📚 復習 (<span id=\"review-count\">0</span>)",
  "practice.mode.callfold": "⚖️ call/fold 判定",
  "practice.mode.rp": "📊 RP 当て",
  "practice.mode.push": "🚀 push 判定",
  "practice.diff.label": "難易度:",
  "practice.diff.easy": "Easy",
  "practice.diff.normal": "Normal",
  "practice.diff.hard": "Hard",
  "practice.progress.summary": "📈 成績の推移",
  "practice.newBtn": "🎲 新しい問題",
  "practice.tutorialBtn": "🎓 導入コース",

  // ===== index.html: フッター =====
  "footer.version": "Poker ICM/BF",
  "footer.legalLink": "\n            📄 利用規約・プライバシーポリシー\n          ",

  // ===== 導入コース (tutorialState.ts: 固定5問) =====
  "practice.tutorial.q1.title": "チップ＝賞金の世界",
  "practice.tutorial.q1.narration": "全員が同じ賞金を狙う一発勝負 (Winner Take All)。ここではチップ＝そのまま賞金です。",
  "practice.tutorial.q1.lesson": "WTA では順位を上げること自体に賞金価値がなく、勝率がそのまま賞金期待値に直結します。だから Risk Premium はゼロ。cEV（チップ的な必要勝率）だけで判断できる、ICM プレッシャーが存在しない最もシンプルなケースです。",
  "practice.tutorial.q2.title": "相手をカバーしている",
  "practice.tutorial.q2.narration": "相手のスタックはあなたより少ない。もし負けても、あなたはまだトーナメントに残ります。",
  "practice.tutorial.q2.lesson": "自分が相手をカバーしている（負けても飛ばない）ときは、Risk Premium は小さめ。cEV に近い感覚でコールして大丈夫です。ICM プレッシャーは『自分が飛ぶリスク』があるときに強く働きます。",
  "practice.tutorial.q3.title": "バブルの罠",
  "practice.tutorial.q3.narration": "あなたは4人残りの3番手。チップリーダーがオールイン。ハンドは悪くない…がこれはワナかもしれない。",
  "practice.tutorial.q3.lesson": "チップの上ではコールが得（cEV的には+EV）でも、厳密な ICM で計算すると必要勝率が跳ね上がり、フォールドが正解になることがあります。これが『ICM プレッシャー』の正体。飛べば賞金の可能性がその場で消える一方、降りれば入賞と上の賞金を狙うチャンスが残るため、コールのリスクは額面以上に重いのです。",
  "practice.tutorial.q4.title": "短スタックを待て",
  "practice.tutorial.q4.narration": "卓にはあなたよりずっと短いスタックの選手がいます。相手のオールインはギリギリ微妙なラインです。",
  "practice.tutorial.q4.lesson": "自分より短いスタックが残っている間は、その選手が先に飛んでくれれば自動的に順位が上がります。無理にコールしなくても得られる価値がある以上、微妙なラインはフォールド優位になりがちです。",
  "practice.tutorial.q5.title": "サテライトの掟",
  "practice.tutorial.q5.narration": "上位がほぼ均等に賞金を得るサテライト。生き残ることそのものが目的です。AKs のような好ハンドでも、一度考え直しましょう。",
  "practice.tutorial.q5.lesson": "賞金がほぼ均等なサテライトでは、順位を1つ落とすことの価値がとても大きく、勝っても得られる価値はわずかです。そのため Risk Premium が極端に跳ね上がり、AKs や QQ 級の強いハンドでもフォールドが正解になることが多いのです。『残ること』が全てを支配します。",

  // ===== 導入コース UI (tutorial.ts) =====
  "practice.tutorial.progressLabel": "🎓 導入コース {step}/{total}",
  "practice.tutorial.introTitle": "🎓 まずは導入コース (5問・3分)",
  "practice.tutorial.introBody": "ICM の核心を体感しよう",
  "practice.tutorial.introStart": "▶ 導入コースを始める",
  "practice.tutorial.introSkip": "スキップして通常練習",
  "practice.tutorial.narrationTitle": "問題 {step}: {title}",
  "practice.tutorial.narrationBtn": "この状況を見る →",
  "practice.tutorial.completeTitle": "🎉 導入コース修了！",
  "practice.tutorial.completeSub": "学んだ5つの教訓",
  "practice.tutorial.completeBtn": "🎲 通常練習へ",
  "practice.tutorial.explainTitle": "💡 教訓: {title}",
  "practice.tutorial.nextBtn": "次の問題へ →",

  // ===== オンボーディング (guide.ts) =====
  "onboarding.step1.title": "♠ これは何？",
  "onboarding.step1.body": `
      <p>トーナメントの「チップ枚数」と「賞金への価値」は同じではありません。本アプリはこの <strong>ICM プレッシャー</strong>を数字で計算します。<span data-feature="practice">クイズで練習もできます。</span></p>
      <ul class="onboarding-tab-list">
        <li><span class="onboarding-tab-icon">📊</span> 計算（スタックと賞金を入れると、必要勝率・コールできるハンド・Nash がその場で出る）</li>
        <li data-feature="practice"><span class="onboarding-tab-icon">🎲</span> 練習（クイズで実戦感覚）</li>
      </ul>
      <p class="hint">扱うのはオールインが絡む判断（相手のオールインにコールするか、ショートスタックでオールインするか）です。2BB オープンやリンプは計算しません。</p>
    `,
  "onboarding.step2.title": "⚡ まず触ってみる",
  "onboarding.step2.body": `
      <p>まずは数字を動かしてみてください。<strong>「局面」</strong>でスタックを打ち換える（「例題・保存した局面」から選んでも OK）と、すぐ下に必要勝率とハンド表が出ます。</p>
      <p data-feature="practice"><strong>🎲 練習</strong>タブでは、クイズに答えながら感覚をつかめます。</p>
      <p class="hint">困ったときはヘッダー右上の <strong>?</strong> から、いつでも使い方ガイドと用語解説を開けます。</p>
    `,
  "onboarding.skip": "スキップ",
  "onboarding.next": "次へ →",
  "onboarding.cta.practice": "🎲 練習を始める",
  "onboarding.cta.setup": "自分の卓を入れてみる",

  // ===== 使い方ガイド (guide.ts) =====
  "guide.title": "📖 使い方ガイド",
  "guide.close.aria": "閉じる",
  // アプリ版のみ表示 (guide.ts proNoteHtml)。価格は書かない。
  "guide.proNote.html":
    "ℹ️ 例題（PKO 体験例題を含む）・計算結果・Nash はすべて無料。<strong>4人までの卓はスタックも賞金も自由に編集できます</strong>。5人以上の卓の編集、局面・賞金の保存、自分のバウンティ額（KO / PKO）の計算は 🔒 Pro（買い切り）です。",
  "guide.proBtn": "🔓 Pro を見る / 購入を復元",
  "guide.reviewLink": "⭐ App Store で評価・レビューを書く",
  "guide.body.html": `
        <p class="guide-intro">
          このツールはショートスタック（〜20BB）のオールイン局面に特化しています。
        </p>
        <details class="howto">
          <summary>📊 計算: 局面の入力 — できること・使い方</summary>
          <div class="howto-body">
            <p>画面の一番上の「局面」で、スタック・位置・自分/相手・賞金を入れます。結果はそのすぐ下に出て、入力のたびに更新されます。</p>
            <ol>
              <li>「例題・保存した局面」を開いてタップすると、状況を一発セット</li>
              <li>スタックを調整（足りなければ + プレイヤー追加。右上の「BB / チップ」で実チップ数のまま入力も可能）。賞金とブラインドは行をタップして開く</li>
              <li>「自分」「相手」をタップで指定</li>
            </ol>
          </div>
        </details>
        <details class="howto">
          <summary>📊 計算: 賞金・BF — できること・使い方</summary>
          <div class="howto-body">
            <p>賞金期待値 (ICM)、チョップの配分、Bubble Factor、必要勝率と RP の内訳を見る画面。</p>
            <ol>
              <li>「局面」で状況を入力（例題でも OK）</li>
              <li>「賞金期待値 (ICM)」の表で各プレイヤーの取り分を確認</li>
              <li>「チョップ」タブの「チョップ（ディール）するなら」で、ICM チョップとチップ比例の配分を確認・コピーできる（賞金に実際の金額を入れるとそのまま使える）</li>
              <li>「BF マップ」で自分の行・相手の列のセルを確認</li>
              <li>コール額と純利得は自動で入る（手で書き換えた後は「🔄 自動算出に戻す」で戻せる）</li>
            </ol>
          </div>
        </details>
        <details class="howto">
          <summary>🃏 計算: ハンド — できること・使い方</summary>
          <div class="howto-body">
            <p>相手のレンジを置いて、自分がコールできる（またはオールインできる）ハンドを表で見る画面。</p>
            <ol>
              <li>向きは席順で自動で決まる（先に動く方がオールイン）。位置が未設定のときだけ自分で選ぶ</li>
              <li>スライダーか 10〜100% のボタンで相手のレンジを調整。左の小さい表をタップすると大きい表が開く。カスタム編集ならセルをタップして選択</li>
              <li>表の色分けで、自分がコールできる（オールインできる）ハンドを確認。表の上の「自分の手札」やセルのタップで個別の勝率と判定も確認できる</li>
            </ol>
          </div>
        </details>
        <details class="howto">
          <summary>🎯 計算: Nash — できること・使い方</summary>
          <div class="howto-body">
            <p>卓の全員ぶんの Nash（ICM 込み）を一覧で見る画面。「誰が最初にオールインするか」ごとに、オールインできるレンジと、後ろの人がコールできるレンジが並びます。</p>
            <ol>
              <li>「局面」で全員の位置（BTN・SB・BB など）とスタックを入れる</li>
              <li>必要なら「ブラインド」行を開いて SB / アンティ合計を変える</li>
              <li>「Nash」を開くと自動で計算される（人数が多いと少し時間がかかる）</li>
              <li>行をタップするとハンド表が開く。「さらにコール」は、1人コールしたあとにもう1人がコールできるレンジ</li>
            </ol>
          </div>
        </details>
        <details class="howto">
          <summary>💰 計算: バウンティ（KO / PKO）— できること・使い方 🔒 Pro</summary>
          <div class="howto-body">
            <p>相手を飛ばすともらえるバウンティを計算に入れます。必要勝率・ハンド表・BF・Nash のすべてに反映されます。</p>
            <ol>
              <li>「局面」の「バウンティ」行を開いて、KO か PKO を選ぶ</li>
              <li>各プレイヤーのバウンティ額を、賞金と同じ単位で入れる（「全員に同じ額」でまとめて入れられる）</li>
              <li>相手を飛ばせる（自分のスタックが相手以上の）ときは、必要勝率が下がり、コールもオールインも広くなる</li>
            </ol>
            <p class="hint">賞金を % で入れているときは、バウンティも同じ % の単位で入れてください（例: 賞金総額の 2% ぶんなら 2）。</p>
          </div>
        </details>
        <details class="howto" data-feature="practice">
          <summary>🎲 練習 — できること・使い方</summary>
          <div class="howto-body">
            <p>ランダムなシナリオでコール/フォールド判断や Risk Premium 当て、push 判定を練習できる画面。</p>
            <ol>
              <li>難易度を選んで「🎲 新しい問題」を押す</li>
              <li>相手の push 想定レンジと自分のハンドを見て ✅コール / ❌フォールドを判断（RP 当てモードはスライダーで数値回答、🚀push 判定モードでは自分 (SB) が 🚀オールイン / ❌フォールドかを判断）</li>
              <li>正誤と計算式を確認し、間違えたら 📚復習 リストで解き直す</li>
            </ol>
          </div>
        </details>
        <details class="howto" id="guide-limits">
          <summary>📐 計算の前提と限界</summary>
          <div class="howto-body">
            <h4>何を計算しているか</h4>
            <ul>
              <li><strong>ICM は Malmuth-Harville 方式</strong>。スタックの比で各順位の確率を決め、賞金期待値に直します。</li>
              <li><strong>必要勝率</strong>は、降りた時・コールして勝った時・負けた時の3通りを ICM で比べて出します。コール額を手入力したときと、BB の人が決まっていない卓だけ、BF を使った概算になります。</li>
              <li><strong>ハンドの勝率</strong>は 169 種類どうしの対戦表（1組あたり 100 万回のシミュレーション）を、手札でカードが減る分も数えて使います。</li>
              <li><strong>Nash</strong> は「オールインかフォールドか／コールするか降りるか」の均衡を、賞金期待値で解きます。オールインする人の後ろに残っている全員のコールと、2人目のコール（オーバーコール）まで入れます。3人が同時にオールインしたときの勝率は、3つ組 約82万通りを事前に計算した表を使います。</li>
              <li>ブラインドは <strong>BB アンティ</strong>（BB の人が全員分のアンティを払う）前提です。</li>
              <li><strong>バウンティ（Pro）</strong>は、賞金期待値に次の2つを足します。①このハンドで相手を飛ばして、その場で受け取る額（KO は全額、PKO は半分）。②卓に残っているバウンティの取り分（チップの比率 × 残りの合計）。PKO で自分のバウンティに乗った半分は、②の中で数えます。</li>
            </ul>
            <h4>計算していないこと</h4>
            <ul>
              <li><strong>4人以上が同時にオールインになる場合は計算しません</strong>。Nash は3人の同時オールインまで入れます。必要勝率とハンド表（コールの判断）は、自分と相手の2人だけで計算します。</li>
              <li><strong>次のハンド以降は見ません</strong>。ICM の性質上、すぐブラインドが回ってくるか、プレイヤーの上手さの差などは入りません。</li>
              <li><strong>オールイン以外の選択肢</strong>（2BB オープン、リンプ、3ベット）は扱いません。自分からオールインする計算は実効 12BB 以下が目安で、20BB を超えると参考表示にします。</li>
              <li><strong>プレイヤーは 9 人まで</strong>。複数卓にまたがるバブルは入力できません。</li>
              <li><strong>バウンティの近似</strong>: 残っているバウンティを誰が取るかは、チップの比率で決まるとみなします。ミステリーバウンティは中身が分からないので、平均の額を入れてください。引き分けでの分け合いは入りません。</li>
              <li>相手レンジの<strong>「上位 X%」は対ランダム勝率の順</strong>です。実際の相手はスーテッドコネクターや小さいペアを多めに含むことがあるので、気になるときは「カスタム編集」で相手のレンジを直接選んでください。</li>
            </ul>
            <h4>確かめたこと</h4>
            <ul>
              <li>ICM: 全順列を数える別の実装と 402 局面（2〜9人）で突き合わせ、差は 0.000000001 未満。</li>
              <li>ハンドの勝率: AA vs KK 82.0%、AKo vs QQ 43.2%、AA 対ランダム 85.2% など、よく知られた値と一致。</li>
              <li>Nash: 2人・10BB・勝者総取りで オールイン 58.1% / コール 37.4%。どちらが戦略を変えても 0.001BB も得をしないことを別の計算で確認。</li>
              <li>3人以上の Nash: HoldemResources の無料 Nash ICM 計算と、3人・10BB の局面で照合（オールイン 33.0% / 32.1%、コール 18.1% / 17.8%、オーバーコール 13.1% / 12.8%、最後の人のコール 24.3% / 24.3%）。差は、オールインしても降りてもほぼ同じ損得の境界のハンドです。</li>
            </ul>
            <p class="hint">計算結果は判断の目安です。実戦では相手の傾向や後ろの人数も合わせて考えてください。</p>
          </div>
        </details>
        <details class="howto">
          <summary>📚 用語ミニ解説</summary>
          <div class="howto-body">
            <h4>ICM (Independent Chip Model)</h4>
            <p>
              トナメのチップは賞金と1:1では換算できません（<strong>チップ ≠ 賞金価値</strong>）。
              ICM は、いまのチップ量が賞金にするといくら分かを見積もる計算モデルです。例: ICM% が 25% なら、平均して総賞金の 1/4 を持っていける期待値ということ。
            </p>
            <h4>Bubble Factor (BF)</h4>
            <p>
              <strong>負けた時の痛み ÷ 勝った時の嬉しさ</strong>を表す係数。
              BF = 1.3 なら、負けて減る賞金期待値が、勝って増える分の 1.3 倍。同額を賭け合うオールインなら、必要勝率は 50% ではなく<strong>約 56.5%</strong>（1.3 ÷ 2.3）になります。
            </p>
            <h4>Risk Premium (RP)</h4>
            <p>
              チップだけで見た必要勝率（cEV）より<strong>何ポイント余分に勝率が必要か</strong>を表す差分。
              ICM プレッシャーが強い場面ほど RP は大きくなります。
            </p>
            <h4>Nash 均衡</h4>
            <p>
              オールインする側もコールする側も、片方だけ戦略を変えても得をしない「お互いに搾取されない」オールインかフォールドかの戦略の組み合わせのことです。
            </p>
          </div>
        </details>
        <details class="howto">
          <summary>❓ 「上位 X%」とは</summary>
          <div class="howto-body">
            <p>
              相手のレンジを決める「上位 X%」は、<strong>ランダムなハンドに対する勝率が高い順</strong>に、全ハンドの組合せの X% ぶんを取ったものです。他のツールの順位（オールイン向きの順位など）とは並びが違うため、<strong>同じ X% でも中身のハンドが一致しないことがあります</strong>。実際の相手に合わせたいときは「カスタム編集」で直接選んでください。
            </p>
          </div>
        </details>
        <button type="button" class="solve-btn guide-reopen-btn" id="guide-reopen-onboarding-btn">🔄 もう一度はじめのガイドを見る</button>
        <button type="button" class="guide-legal-link" id="guide-legal-link">📄 利用規約・プライバシーポリシー</button>
      `,

  // ===== 初回ヒントバー (guide.ts) =====
  "firstHint.html": "👋 まずは 1 タップで差を体感：<strong>PKO や 4人バブル</strong>の例題を選ぶと、すぐ下に必要勝率とハンド表が出ます",
  "firstHint.tryPko": "💰 PKO の衝撃を試す",
  "firstHint.tryBubble": "🔥 4人バブルを試す",
  "calc.limitsLink": "計算の前提と限界を見る ›",
  "firstHint.close.aria": "閉じる",

  // ===== PWA (pwa.ts) =====
  "pwa.offline.text": "📡 オフライン — 計算はすべて端末内で動作します",

  // ===== 練習問題の表示 (render.ts) =====
  // 卓面ラベル (Phase B 抽出)
  "practice.table.bbLeft": "BB 残",
  "practice.table.pot": "Pot",
  "practice.table.ante": "ante",
  // bento カードの英語ラベル (Phase B 抽出。日本語表示でも従来どおり英語のまま)
  "practice.bento.tournamentState": "この問題の条件",
  "practice.bento.blinds": "ブラインド",
  "practice.bento.heroStack": "自分のスタック",
  "practice.bento.ante": "アンティ合計",
  "practice.bento.pay": "ペイ",
  "practice.villainWarn.head": "相手 ({pos}) がオールイン",
  "practice.villainWarn.estPush": "想定レンジ",
  "practice.villainCall.head": "相手 (BB) の想定コールレンジ",
  "practice.villainCall.estCall": "想定コールレンジ",
  "practice.villainPushRange.h3": "⚔️ 相手の push レンジ 🔴",
  "practice.villainCallRange.h3": "⚔️ 相手の call レンジ 🔴",
  "practice.yourHand": "あなたのハンド: {hand}",
  "practice.yourHandSb": "あなたのハンド (SB): {hand}",
  "practice.btn.call": "✅ コール",
  "practice.btn.fold": "❌ フォールド",
  "practice.btn.push": "🚀 オールイン",
  "practice.rp.callRisk": "コール額 (リスク)",
  "practice.rp.return": "リターン",
  "practice.rp.question": "📊 この状況の Risk Premium は？",
  "practice.rp.easyPick": "4択から選んでタップ (Easy)",
  "practice.rp.tol": "許容誤差 ±{tol}%（難易度で変化）",
  "practice.rp.answerBtn": "回答する",

  // ===== 練習: バッジ (judge.ts) =====
  "practice.badge.streak": "🔥 連続正解 {n}",
  "practice.badge.acc": "正解率 {pct}% ({correct}/{total})",
  "practice.badge.accEmpty": "正解率 -",

  // ===== 練習: 教訓 (judge.ts practiceLesson / practicePushLesson) =====
  "practice.lesson.wta": "🏆 WTA (勝者総取り) ではチップ＝賞金がリニア。ICM 圧はゼロなので、cEV (チップの損得) どおりに判断できます。",
  "practice.lesson.satellite": "🛰 サテライトでは『残ること』が全て。特に入賞圏に近い中〜大スタックほど RP が極端に上がり、強いハンドでもコールが正当化されにくくなります（逆に、飛んでも失うものが少ない最短スタックは広くコールできます）。",
  "practice.lesson.covered": "⚠️ カバーされている相手へのコールは、負け＝敗退。トーナメント生命を賭けるため Risk Premium が跳ね上がります。",
  "practice.lesson.covering": "自分が相手をカバーしている時は、負けても飛ばないため RP は小さめ。cEV に近い基準で判断できます（それでも勝率が足りないハンドはフォールドです）。",
  "practice.lesson.shorter": "自分より短いスタックが残っている間は、無理に勝負しなくても順位が上がる可能性があります。それが RP の源泉です。",
  "practice.lesson.general": "必要勝率 = cEV + Risk Premium。ICM 下では『チップで得』でも『賞金で損』になり得ることを常に確認しましょう。",
  "practice.pushLesson.wta": "🏆 WTA (勝者総取り) では ICM 圧はゼロ。push もチップ EV (cEV) どおりに判断できます。",
  "practice.pushLesson.satellite": "🛰 サテライトでは『残ること』が全て。入賞圏に近いスタックほど push 側も極端にタイトになり、スチールが見込めても多くのハンドは fold が正解になりがちです（最短スタックは逆に、ほぼ何でも push できる場面が出てきます）。",
  "practice.pushLesson.covered": "⚠️ カバーされている相手への push は、コールされて負ければ即敗退。トーナメント生命を賭けるため、通常よりタイトな range で push すべきです。",
  "practice.pushLesson.steal": "💨 相手のコール率 (=スチール成功率の裏返し) が低いほど、ハンドが弱くても push を広げられます。fold されて pot を丸取りできる期待が大きいためです。",
  "practice.pushLesson.general": "push の $EV = (1−コール率)×スチール成功時 + コール率×(勝率×勝ち時 + (1−勝率)×負け時)。fold の $EV と比較し、必ず ICM 込みで判断しましょう。",

  // ===== 練習: 判定フィードバック共通 (judge.ts) =====
  "practice.verdict.correct": "🎉 正解!",
  "practice.verdict.wrong": "😅 不正解",
  "practice.verdict.answerPrefix": "正答:",
  "practice.verdict.call": "✅ コール (+EV)",
  "practice.verdict.fold": "❌ フォールド (-EV)",
  "practice.verdict.push": "🚀 オールイン (+EV)",
  "practice.nextBtnTop": "🎲 次へ",
  "practice.nextBtn": "🎲 次の問題",
  "practice.applyBtn": "📥 設定に取り込む (詳細分析)",
  "practice.details.summary": "📖 詳しい計算式 (タップで展開)",
  "practice.label.margin": "余裕:",

  // ===== 練習: RP フィードバック (judge.ts judgePracticeRP) =====
  "practice.rp.yourAnswerLabel": "あなたの回答:",
  "practice.rp.correctLabel": "正解 RP (厳密 ICM):",
  "practice.rp.tolNote": "(許容 ±{tol}%)",
  "practice.rp.errorLabel": "誤差:",

  // ===== 練習: call/fold フィードバック (judge.ts judgePractice) =====
  "practice.cf.reqLabel": "必要勝率:",
  "practice.cf.cevNote": "（チップだけなら {v}%）",
  "practice.push.pCallLabel": "相手がコールする確率:",
  "practice.push.eqLabel": "コールされた時の勝率:",
  "practice.push.diffLabel": "push と fold の差（賞金総額比）:",
  "practice.topPct": "上位 {pct}%",
  "practice.cf.handEquity": "{hand} の勝率（相手 上位 {pct}%）:",
  "practice.cf.heroRangeH3": "🎯 自分の call レンジ 🟢 (必要勝率 {pct}% 超のハンド)",
  "practice.cf.legend.call": "call (余裕 +0% 以上 = +EV)",
  "practice.cf.legend.fold": "fold (余裕 マイナス = -EV)",

  // ===== 練習: push 判定フィードバック (judge.ts judgePracticePush) =====
  "practice.push.heroRangeH3": "🚀 自分の push レンジ 🟢 (push +EV のハンド)",

  // ===== 練習: 復習 (review.ts) =====
  "practice.review.empty": "まだ復習問題はありません。不正解の問題が自動で蓄積されます (最大50問)。",

  // ===== 練習: 成績の推移 (progress.ts) =====
  "practice.progress.notEnough": "まだデータが足りません ({n}問)",
  "practice.progress.sparklineAria": "直近の正解率推移",
  "practice.progress.recent20": "直近20問",
  "practice.progress.allTime": "全期間",
  "practice.progress.qCount": "{c}/{t}問",
  "practice.progress.trendTitle": "推移 (直近100問・10問ごとの正解率)",
  "practice.progress.byDiff": "難易度別",
  "practice.progress.byMode": "モード別",
  "practice.progress.mode.callfold": "コール/フォールド判定",
  "practice.progress.mode.rp": "RP 当て",
  "practice.progress.mode.push": "push 判定",
  "practice.progress.resetBtn": "🗑️ 履歴をリセット",
  "practice.progress.resetTitle": "練習履歴をリセット",
  "practice.progress.resetConfirm": "練習履歴（成績の推移データ）をリセットしますか？\n※連続正解数・累計正解率・復習リストは変更されません。",

  // ===== 計算結果 (calculator.ts) =====
  "calc.err.needPlayer": "プレイヤーを1人以上入れてください",
  "calc.err.needPayout": "賞金を1つ以上入れてください",
  "calc.err.zeroTotalStack": "誰か1人以上に 0 より大きいスタックを入れてください。",
  "calc.bf.err.needHV": "「自分」と「相手」を1人ずつ選んでください",
  "calc.bf.err.sameHV": "「自分」と「相手」は別の人にしてください",
  "calc.bf.err.zeroStack": "スタックが 0 の人がいるので計算できません",
  "calc.err.noCall": "この局面ではコールする額がありません。自分か相手が、ブラインドやアンティを払った時点でオールインになっています。スタックを確かめてください。",
  "calc.err.callInput": "コール額と勝った時の純利得には、0 より大きい数を入れてください。",
  "calc.note.pushDirection.html": "自分{hero}が先に動くので、<strong>自分がオールインして相手{villain}にコールされた場合</strong>の数字です。相手に降りてもらえる分は入っていません。",
  "calc.bf.label.bf": "自分 vs 相手の BF",
  "calc.bf.label.risk": "リスクチップ",
  "calc.autofill.summaryLine": "✓ コール額 <strong>{call}</strong> / 勝った時の純利得 <strong>{pot}</strong> BB",
  "calc.autofill.summaryLinePush": "✓ 追加で出す額 <strong>{call}</strong> / 勝った時の純利得 <strong>{pot}</strong> BB",
  "calc.autofill.detailsSummary": "▸ 計算の内訳",
  "calc.autofill.manualMode": "手入力で計算中です（「🔄 自動算出に戻す」で自動に戻せます）",
  "calc.autofill.err.needHV": "⚠ 「自分」と「相手」を1人ずつ選んでください",
  "calc.autofill.err.zeroStack": "⚠ スタックが0です",
  "calc.autofill.result": "✓ コール <strong>{risk}</strong>, 純利得 <strong>{pot}</strong> = リスク {risk2} + 死に金 {dead} (SB {sb} + BB {bb} + アンティ {ante})",
  // 「▸ 計算の内訳」details 本体 (Phase B 抽出)
  "calc.autofill.potComp": "📊 ポット構成",
  "calc.autofill.heroBlind": "自分{pos}のブラインド: <code>{v}</code> <span class=\"muted\">(支払い済み)</span>",
  "calc.autofill.heroAnte": "自分{pos}のアンティ: <code>{v}</code> <span class=\"muted\">(支払い済み。BB が全員分を払う)</span>",
  "calc.autofill.villainAnte": "相手{pos}のアンティ: <code>{v}</code> <span class=\"muted\">(支払い済み。BB が全員分を払う)</span>",
  "calc.autofill.anteDead": "場に出ているアンティ: <code>{v}</code> <span class=\"muted\">(払った BB は降りている)</span>",
  "calc.autofill.heroToPay": "自分がこれから払う<strong>コール額</strong>: <code>{v}</code>",
  "calc.autofill.heroToPush": "自分がオールインで<strong>追加で出す額</strong>: <code>{v}</code>",
  "calc.autofill.villainPush": "相手{pos}のオールイン（勝負になる分）: <code>{live}</code>{blind} = <code>{matched}</code>",
  "calc.autofill.villainPushNoBlind": "相手{pos}のオールイン（勝負になる分）: <code>{matched}</code>",
  "calc.autofill.villainCall": "相手{pos}のコール（勝負になる分）: <code>{live}</code>{blind} = <code>{matched}</code>",
  "calc.autofill.villainCallNoBlind": "相手{pos}のコール（勝負になる分）: <code>{matched}</code>",
  "calc.autofill.sbDead": "SB のブラインド: <code>{v}</code> <span class=\"muted\">(SB は降りている)</span>",
  "calc.autofill.bbDead": "BB のブラインド: <code>{v}</code> <span class=\"muted\">(BB は降りている)</span>",
  "calc.autofill.villainPushBlind": " + 出してあるブラインド {v}",
  "calc.autofill.totalPot": "ポットの合計: {v} BB",
  "calc.autofill.callVsFold": "⚖️ コール vs フォールド",
  "calc.autofill.pushVsFold": "⚖️ オールイン vs フォールド",
  "calc.autofill.tableHead": "<tr><th>選択</th><th>残り</th><th>降りるより</th><th>開始時より</th></tr>",
  "calc.autofill.row.fold": "降りる",
  "calc.autofill.row.win": "コールして勝つ",
  "calc.autofill.row.lose": "コールして負ける",
  "calc.autofill.row.pushWin": "コールされて勝つ",
  "calc.autofill.row.pushLose": "コールされて負ける",

  // ===== 状況サマリー (calculator.ts renderHeroSummary) =====
  "calc.summary.title": "この局面",
  "calc.summary.sample": "サンプル",
  "calc.summary.expand": "展開",
  "calc.summary.collapse": "折りたたみ",
  "calc.summary.collapseToggle": "折りたたみ切替",
  "calc.summary.hero": "自分",
  "calc.summary.prizeShare": "賞金の取り分",
  "calc.summary.prizeExplanation": "取り分は賞金総額に対する目安（ICM）です。33%なら総額1万円に対し約3,300円相当。ハンドの勝率や確定賞金ではありません。",
  "calc.summary.pushReference": "※ BF・必要勝率・RP は、相手にコールされた場合の値です。",
  "nash.inputsChanged": "局面が変わりました。現在の条件でNashを再計算してください。",
  "calc.summary.considerCall": "コールを検討",
  "calc.summary.considerPush": "オールインを検討",
  "calc.summary.allIn": "オールイン",
  "calc.summary.assumedCall": "コールを想定",
  "calc.summary.roleShort.push": "オールイン",
  "calc.summary.roleShort.call": "コール",
  "calc.summary.roleShort.callQ": "コール？",
  "calc.summary.villain": "相手",
  "calc.summary.villainUnset": "相手未指定",
  "calc.summary.needVillain": "「相手」を1人選ぶと、必要勝率を計算します。",
  "calc.summary.needStack": "自分と相手のスタックを 0 より大きい値にすると計算します。",
  "calc.summary.aroundHtml": "<span>👥 周り <strong>{stacks}</strong> BB</span>",
  "calc.summary.bfLabel": "BF ⓘ",
  "calc.eq.approxNote": "コール額を手入力したとき・BB の人が決まっていない卓では、BF を使った概算になります。",
  "calc.eq.bountyNote.ko": "バウンティ（KO）を入れた数字です。相手を飛ばせるときは、その分だけ必要勝率が下がります。",
  "calc.eq.bountyNote.pko": "バウンティ（PKO）を入れた数字です。相手を飛ばせるときは、その分だけ必要勝率が下がります。",
  "calc.summary.reqLabel": "必要勝率 ⓘ",
  "calc.summary.rpLabel": "RP ⓘ",
  "calc.summary.verdict.call": "相手のレンジを {villain}% と仮定すると、コールできるのは全ハンドの約 <strong>{hero}%</strong>",
  "calc.summary.verdict.callNone": "相手のレンジを {villain}% と仮定すると、コールできるハンドはほぼ無し",
  "calc.summary.verdict.push": "相手のコールレンジを {villain}% と仮定すると、オールインできるのは全ハンドの約 <strong>{hero}%</strong>",
  "calc.summary.verdict.pushNone": "相手のコールレンジを {villain}% と仮定すると、オールインできるハンドはほぼ無し",
  "calc.summary.verdict.link": "ハンド表 ›",

  // ===== 警告 (calculator.ts) =====
  "calc.warn.depth.html": "⚠️ 実効 {eff}BB：オールインされた後のコール判断なので、この計算はそのまま使えます。ただ、この深さでいきなりオールインしてくる相手はかなり強いハンドに絞られることが多いので、相手レンジは狭めに設定してください。",
  "calc.warn.depthPush.html": "⚠️ 実効 {eff}BB：実戦では 2BB オープンやリンプも選ばれる深さです。ここの数字は「オールインして相手にコールされた場合」の参考値として見てください。",

  // ===== 用語解説モーダル (calculator.ts INFO_TEXTS) =====
  "info.icm.title": "ICM (Independent Chip Model)",
  "info.icm.body": `
      <p>トナメの<strong>チップ量を、賞金にするといくら分か</strong>に直す計算モデル。</p>
      <p>賞金は順位ごとに決まっているので、チップが 2倍になっても賞金は 2倍になりません。<br />
      一方でチップを全部失うと、その時点の順位の賞金で確定します。この非対称を数字にします。</p>
      <p>ICM% は <code>その人の賞金期待値 ÷ 賞金総額</code>。例: 25% = 平均すると賞金総額の 1/4 を持ち帰れる見込み。</p>
      <p>このアプリは Malmuth-Harville 方式（スタックの比で各順位の確率を決める、最も一般的な ICM）で計算しています。</p>
    `,
  "info.bf.title": "BF (Bubble Factor)",
  "info.bf.body": `
      <p><strong>「負けて減る賞金期待値 ÷ 勝って増える賞金期待値」</strong>。2人が実効スタックを賭けてオールインした場合の値です。</p>
      <ul>
        <li><strong>1.00</strong>: 減る分と増える分が同じ（ICM の影響なし。2人だけの勝負など）</li>
        <li><strong>1.20</strong>: 減る分が増える分の 1.2 倍。同額を賭け合う勝負で必要勝率 54.5%</li>
        <li><strong>1.50</strong>: 同じ条件で必要勝率 60%。バブル前後でよく出る水準</li>
      </ul>
      <p>定義: <code>BF = (現在 − 負けた時) ÷ (勝った時 − 現在)</code>（いずれも ICM の賞金期待値）。ICM の解説で一般的に使われる定義です。</p>
      <p>※ 同額を賭け合う勝負（1:1 のオッズ）では <code>必要勝率 = BF ÷ (BF + 1)</code>。</p>
    `,
  "info.rp.title": "Risk Premium (RP)",
  "info.rp.body": `
      <p><strong>ICM を入れた必要勝率と、チップだけで見た必要勝率（cEV）の差</strong>。賞金を考えると、どれだけ余分に勝率が要るかを表します。</p>
      <ul>
        <li>RP = 0%: チップだけで判断してよい（ICM の影響なし）</li>
        <li>RP = +10%: チップだけなら 50% で足りる勝負に、60% が必要</li>
      </ul>
      <p>大きさは局面しだいです。バブル前後や、サテライトで通過圏にいるスタックほど大きくなり、飛んでも失うものが少ない最短スタックでは小さくなります。</p>
      <p>計算: <code>RP = ICM を入れた必要勝率 − チップだけの必要勝率</code></p>
      <p>同額を賭け合う勝負では: <code>RP = BF ÷ (BF + 1) − 50%</code></p>
    `,
  // ===== ナッシュ均衡 (nashUI.ts) =====
  "nash.err.needHV": "「自分」と「相手」を1人ずつ選んでください",
  "nash.err.needPayout": "賞金を入力してください",
  "nash.err.sb": "SB の値を確認してください",
  "nash.err.bb": "BB の値を確認してください",
  "nash.err.ante": "アンティの値を確認してください",
  "nash.calculating": "計算中…",
  "nash.notConverged": "未収束",
  "nash.depthNote.html": "⚠ 実効 <strong>{eff}BB</strong>：実戦では 2BB オープンやリンプも普通に選ばれる深さです。この結果は「オールインかフォールドかの2択に限った場合」で、実際にオールインするべきハンドはこれより少なくなります。",
  "nash.depthOut.html": "⚠ 実効 <strong>{eff}BB</strong> はオールインかフォールドかで判断する深さではありません。この深さでは 2BB オープン・リンプ・3ベットを含めて考えるのが普通で、本アプリはそれらを計算しません。下の結果を実戦の判断にそのまま使わないでください。",
  "nash.depthOut.reveal": "2択に限った参考値を見る",
  "hand.pushDepth.caution.html": "⚠ 実効 <strong>{eff}BB</strong>：実戦では 2BB オープンやリンプも選ばれる深さです。ここのオールインできるハンドは「オールインかフォールドかの2択に限った場合」の上限です。",
  "hand.pushDepth.out.html": "⚠ 実効 <strong>{eff}BB</strong> はオールインかフォールドかで考える範囲の外です（2BB オープン・リンプ・3ベットを計算していません）。このオールインの判定を実戦の判断にそのまま使わないでください。",
  "nash.stats": "{n} 種類 / {combos} コンボ (<strong>{pct}%</strong>)",
  "nash.matrixMissing": "⚠ HU equity matrix が未生成です（hu-equity-matrix.json）。`npx tsx scripts/build-hu-matchups.mts` を実行してください。",

  "info.req.title": "必要勝率 (Required Equity)",
  "info.req.body": `
      <p>このコールが<strong>損も得もしなくなる最低の勝率</strong>。ハンドの勝率がこれを超えるならコール、下回るならフォールド。</p>
      <ul>
        <li><strong>チップだけなら（cEV）</strong>: ポットオッズだけで出した必要勝率。ICM は見ない</li>
        <li><strong>必要勝率（ICM）</strong>: 賞金期待値で出した必要勝率。実戦の判断はこちら</li>
      </ul>
      <p>計算: <code>必要勝率 = (降りた時 − 負けた時) ÷ (勝った時 − 負けた時)</code><br />
      降りた時・コールして勝った時・コールして負けた時の全員のスタックを、それぞれ ICM で賞金期待値に直して比べます。</p>
      <p>コール額を手入力したときと、BB の人が決まっていない卓では、BF を使った概算
      <code>(コール額 × BF) ÷ (コール額 × BF + 勝った時の純利得)</code> になります。</p>
    `,

  // ===== 練習: 「📖 詳しい計算式」details 本体 (judge.ts, Phase B 抽出) =====
  // RP 当てモード
  "practice.rpDetails.body.html": `
        <h4>1. Bubble Factor (参考値: 対称フリップ近似)</h4>
        <p><code>BF = (現状 − 負け) ÷ (勝ち − 現状) = {bfNum} ÷ {bfDen} = {bf}</code></p>
        <h4>2. 必要勝率</h4>
        <ul>
          <li>cEV: <code>リスク ÷ (リスク + リターン) = {call} ÷ ({call} + {pot}) = {cev}%</code></li>
          <li>$EV (BF 近似): <code>(リスク × BF) ÷ (リスク × BF + リターン) = {evBF} ÷ ({evBF} + {pot}) = {approx}%</code></li>
          <li>$EV (厳密 ICM): <code>(Efold − Elose) ÷ (Ewin − Elose) = {exactNum} ÷ {exactDen} = {exact}%</code></li>
        </ul>
        <h4>3. Risk Premium</h4>
        <p><code>RP = 厳密$EV − cEV = {exact}% − {cev}% = +{rp}%</code></p>
        <p style="font-size: 11px; color: var(--muted); margin: 4px 0 0;">
          BF 近似: <strong>+{rpApprox}%</strong> / 厳密 ICM: <strong style="color: var(--accent);">+{rp}%</strong>（判定はこちら）
        </p>
        <p style="font-size: 11px; color: var(--muted); margin: 4px 0 0;">
          ※ BF が大きい (バブルに近い / スタックが拮抗) ほど RP は大きくなります。BF 近似は境界付近で厳密値と数%ずれることがあります。
        </p>
      `,

  // call/fold 判定モード
  "practice.cfDetails.sbDeadLine": `<li>SB dead blind: <code>{v}</code> BB <span style="color: var(--muted);">(SB folded → dead)</span></li>`,
  "practice.cfDetails.verdictCall": "コール (+EV)",
  "practice.cfDetails.verdictFold": "フォールド (-EV)",
  "practice.cfDetails.body.html": `
        <h4>1. ポット構成 (BB ante 構造)</h4>
        <ul style="font-size: 12px; line-height: 1.5;">
          <li>自分(BB) blind: <code>{bb}</code> BB <span style="color: var(--muted);">(既出 sunk)</span></li>
          <li>自分(BB) ante: <code>{ante}</code> BB <span style="color: var(--muted);">(既出 sunk, BBが全額負担)</span></li>
          {sbDeadLine}
          <li>自分(BB) これから払う <strong>call</strong>: <code>{callFixed}</code> BB</li>
          <li>相手({villainPos}) match: <code>{villainMatch}</code> BB <span style="color: var(--muted);">(全 stack {villainStack} のうちマッチ分)</span></li>
          <li><strong>合計 pot (showdown 時): {pot} BB</strong></li>
        </ul>

        <h4>2. 判断 (call vs fold 比較・終端スタック)</h4>
        <table style="width: 100%; font-size: 12px; border-collapse: collapse;">
          <tr><th style="text-align:left; padding: 4px;">選択</th><th style="text-align:right; padding: 4px;">最終スタック</th><th style="text-align:right; padding: 4px;">vs fold</th><th style="text-align:right; padding: 4px;">起点比</th></tr>
          <tr><td style="padding: 4px;">フォールド</td><td style="text-align:right; padding: 4px;"><code>{stackFold}</code></td><td style="text-align:right; padding: 4px;"><code>±0</code></td><td style="text-align:right; padding: 4px; color: {netFoldCol};"><code>{netFoldSign}{netFold}</code></td></tr>
          <tr><td style="padding: 4px;">コール+勝ち</td><td style="text-align:right; padding: 4px;"><code>{stackWin}</code></td><td style="text-align:right; padding: 4px; color: var(--good);"><code>{winVsFoldSign}{winVsFold}</code></td><td style="text-align:right; padding: 4px; color: {netWinCol};"><code>{netWinSign}{netWin}</code></td></tr>
          <tr><td style="padding: 4px;">コール+負け</td><td style="text-align:right; padding: 4px;"><code>{stackLose}</code></td><td style="text-align:right; padding: 4px; color: var(--bad);"><code>{loseVsFold}</code></td><td style="text-align:right; padding: 4px; color: var(--bad);"><code>{netLose}</code></td></tr>
        </table>
        <p style="font-size: 11px; color: var(--muted); margin: 6px 0 0;">
          📌 この3つの終端スタック (fold / コール+勝ち / コール+負け) が、下の「3. ICM エクイティ」の計算にそのまま使われます。<br>
          「起点 (hand 開始) からの純利益」は <strong>{netWinSign}{netWin} BB</strong> (= 最終 {stackWin} − 起点 {heroStack})。
        </p>

        <h4>3. ICM エクイティ ($ 単位・厳密計算)</h4>
        <ul>
          <li>フォールド時: <code>{eqFold}</code></li>
          <li>コール+勝った時: <code>{eqWin}</code> (fold比 {eqWinVsFoldSign}{eqWinVsFold})</li>
          <li>コール+負けた時: <code>{eqLose}</code> (fold比 {eqLoseVsFold})</li>
        </ul>
        <p style="font-size: 11px; color: var(--muted); margin: 4px 0 0;">
          ※ 上の「2. 判断」の終端スタックそれぞれを ICM (Malmuth-Harville) に通した $ エクイティです。近似 (BF) を経由しない厳密値です。
        </p>

        <h4>4. 参考: Bubble Factor 近似 (実効スタックの対称フリップ)</h4>
        <p><code>BF = (現状 − 負け) ÷ (勝ち − 現状) = {bfNum} ÷ {bfDen} = {bf}</code></p>
        <p style="font-size: 11px; color: var(--muted); margin: 4px 0 0;">
          ※ BF は「実効スタック同士の対称フリップ」という汎用シナリオで測った指標で、実際のコールの fold/win/lose 終端 (上のセクション2・3) とは別の計算です。参考値として掲載しています。
        </p>

        <h4>5. 必要勝率 + Risk Premium</h4>
        <ul>
          <li>cEV: <code>リスク ÷ (リスク + リターン) = {call} ÷ ({call} + {potIfWin}) = {cev}%</code></li>
          <li>$EV (BF 近似・線形化): <code>(リスク × BF) ÷ (リスク × BF + リターン) = ({call} × {bf2}) ÷ ({call} × {bf2} + {potIfWin}) = {approx}%</code></li>
          <li>$EV (厳密 ICM): <code>(Efold − Elose) ÷ (Ewin − Elose) = {exactNum} ÷ {exactDen} = {exact}%</code></li>
        </ul>
        <p style="font-size: 12px; margin: 6px 0;">
          <strong>BF 近似: {approx}% / 厳密 ICM: <span style="color: var(--accent);">{exact}%</span>（判定はこちら）</strong>
        </p>
        <ul>
          <li><strong>RP (厳密 ICM)</strong>: <code>厳密$EV − cEV = {exact}% − {cev}% = {rpSign}{rp}%</code></li>
        </ul>
        <p style="font-size: 11px; color: var(--muted); margin: 4px 0 0;">
          ※ BF 近似は線形化のため境界付近で厳密値と 1〜2% ずれることがあります。call/fold の判定は必ず厳密 ICM 側 ({exact}%) を使用しています。
        </p>

        <h4>6. ハンド equity</h4>
        <p><code>{heroHand}</code> vs 上位 {villainCallRangePct}% → <strong>{heroEq}%</strong></p>

        <h4>7. 判定</h4>
        <p>
          ハンド equity <code>{heroEq}%</code>
          {verdictOp}
          必要勝率 (厳密 ICM) <code>{exact}%</code>
          → <strong>{verdict}</strong>
        </p>
      `,

  // push 判定モード
  "practice.pushDetails.verdictPush": "オールイン (+EV)",
  "practice.pushDetails.verdictFold": "フォールド (-EV)",
  "practice.pushDetails.body.html": `
        <h4>1. ポット構成 (push→call 時, BB ante 構造)</h4>
        <ul style="font-size: 12px; line-height: 1.5;">
          <li>自分(SB) push (全 stack): <code>{heroStack}</code> BB</li>
          <li>相手(BB) ante: <code>{ante}</code> BB <span style="color: var(--muted);">(BB が全額負担, dead)</span></li>
          <li>matched (少ない方に揃える): <code>{matched}</code> BB</li>
          <li><strong>合計 pot (showdown 時): {pot} BB</strong></li>
        </ul>

        <h4>2. 終端スタック (push 判定 4 終端)</h4>
        <table style="width: 100%; font-size: 12px; border-collapse: collapse;">
          <tr><th style="text-align:left; padding: 4px;">終端</th><th style="text-align:right; padding: 4px;">最終スタック</th><th style="text-align:right; padding: 4px;">起点比</th></tr>
          <tr><td style="padding: 4px;">フォールド (push しない)</td><td style="text-align:right; padding: 4px;"><code>{stackFold}</code></td><td style="text-align:right; padding: 4px; color: {foldCol};"><code>{foldSign}{foldRel}</code></td></tr>
          <tr><td style="padding: 4px;">push → villain fold (スチール)</td><td style="text-align:right; padding: 4px;"><code>{stackSteal}</code></td><td style="text-align:right; padding: 4px; color: {stealCol};"><code>{stealSign}{stealRel}</code></td></tr>
          <tr><td style="padding: 4px;">push → call → 勝ち</td><td style="text-align:right; padding: 4px;"><code>{stackWin}</code></td><td style="text-align:right; padding: 4px; color: var(--good);"><code>{winSign}{winRel}</code></td></tr>
          <tr><td style="padding: 4px;">push → call → 負け</td><td style="text-align:right; padding: 4px;"><code>{stackLose}</code></td><td style="text-align:right; padding: 4px; color: var(--bad);"><code>{loseRel}</code></td></tr>
        </table>

        <h4>3. ICM エクイティ ($ 単位・厳密計算)</h4>
        <ul>
          <li>フォールド時: <code>{eqFold}</code></li>
          <li>push → villain fold (スチール成功): <code>{eqSteal}</code></li>
          <li>push → call → 勝った時: <code>{eqWin}</code></li>
          <li>push → call → 負けた時: <code>{eqLose}</code></li>
        </ul>

        <h4>4. villain のコール率・equity 内訳</h4>
        <ul>
          <li>villain (BB) 想定コールレンジ: <code>上位 {villainCallRangePct}%</code></li>
          <li>コール率 (コンボ重み比) pCall: <code>{pCall}%</code> <span style="color: var(--muted);">(スチール成功率 = 1 − pCall = {stealPct}%)</span></li>
          <li>{heroHand} vs コールレンジ equity: <code>{eqVsCallRange}%</code></li>
        </ul>

        <h4>5. push の $EV</h4>
        <p><code>evPush = (1−pCall)×Esteal + pCall×(eq×Ewin + (1−eq)×Elose)<br />
        = {oneMinusPCall}×{eqSteal} + {pCall3}×({eq3}×{eqWin} + {oneMinusEq}×{eqLose})<br />
        = {evPush}</code></p>
        <p><code>evFold = {evFold}</code></p>

        <h4>6. 判定</h4>
        <p>
          push $EV <code>{evPush}</code>
          {verdictOp}
          fold $EV <code>{evFold}</code>
          → <strong>{verdict}</strong>
        </p>
      `,

  // ===== 規約モーダル: EN モード時のみ表示する注記 (guide.ts, Phase B) =====
  // 規約本文 (legalContent.ts) は日本語のまま。EN モードでは冒頭に英語サマリーと注記を足す。
  "legal.enOnlyNote": "The full legally binding terms below are currently in Japanese.",
  "legal.enSummary.title": "Summary (English)",
  "legal.enSummary.body.html": "<ul><li><strong>Offline &amp; Private:</strong> Your stacks, payouts, bounties, and saved spots stay on your device only.</li><li><strong>Minimal Data:</strong> RevenueCat is used only for Pro purchase status, Restore Purchases, and anonymous, non-identifying paywall impression counts (not linked to you, no ad tracking, no IDFA).</li><li><strong>One-Time Pro:</strong> Non-consumable Apple IAP with no subscription. Use “Restore purchases” anytime; refunds follow Apple’s policy (reportaproblem.apple.com).</li><li><strong>Reference Only:</strong> Study calculator, not real-money gambling. Final table decisions remain your responsibility.</li></ul>",
  "legal.title": "📄 利用規約・プライバシーポリシー",

  // ===== ペイウォール (freemium ゲート, paywall.ts) =====
  "paywall.title": "🔓 自分のテーブルを再現しよう",
  "paywall.lead": "Pro なら、自分の卓をそのまま再現して分析できます。",
  "paywall.trigger.players.title": "🔓 5〜9人の実戦テーブルをそのまま再現",
  "paywall.trigger.players.lead": "ファイナルテーブルの全員のスタックと賞金を入れて、自分の実戦スポットを正確に計算できます。",
  "paywall.trigger.payouts.title": "🔓 実際の賞金配分で ICM を計算",
  "paywall.trigger.payouts.lead": "5人以上の卓でも、店舗トナメやオンラインの実際の賞金配分をそのまま入力して分析できます。",
  "paywall.trigger.bounty.title": "🔓 自分のバウンティ額で KO / PKO を計算",
  "paywall.trigger.bounty.lead": "相手のバウンティ額を入れるだけで、必要勝率・ハンド表・BF・Nash に即座に反映されます。",
  "paywall.trigger.save.title": "🔓 よく使う局面と賞金配分を保存",
  "paywall.trigger.save.lead": "いつもの店舗トナメの賞金構造や、振り返りたい FT の局面を保存して 1 タップで呼び出せます。",
  "paywall.trigger.header.title": "🔓 実戦 9-max と PKO をすべて解放",
  "paywall.trigger.header.lead": "買い切り Pro で、5〜9人の自由編集・KO/PKO バウンティ計算・局面保存がすべて使えます。",
  "paywall.trigger.guide.title": "🔓 Pro にアップグレード / 購入を復元",
  "paywall.trigger.guide.lead": "一度の購入で、5〜9人の自由編集・KO/PKO バウンティ計算・局面保存をずっと使えます。",
  "paywall.compare.aria": "Pro 機能による計算結果の違いの例",
  "paywall.compare.pko.label": "実例① 6人FT・PKO（相手をカバー）",
  "paywall.compare.pko.before": "PKOなし 47.6%",
  "paywall.compare.pko.after": "PKO込み 34.7%",
  "paywall.compare.pko.delta": "−12.9pt",
  "paywall.compare.bubble9.label": "実例② 9人バブル（2番手 vs チップリーダー）",
  "paywall.compare.bubble9.before": "チップ基準 46.5%",
  "paywall.compare.bubble9.after": "ICM厳密 62.1%",
  "paywall.compare.bubble9.delta": "+15.6pt",
  "paywall.feature.editStacks": "5人以上の卓を自由に編集（スタック・賞金）",
  "paywall.feature.replay": "9人までの卓で、必要勝率・ハンド表・Nash を自分の数字で確認",
  "paywall.feature.save": "局面と賞金を保存して、いつでも呼び出し",
  "paywall.feature.bounty": "バウンティ（KO / PKO）を入れた必要勝率・ハンド表・Nash",
  "paywall.roi": "トナメ1回の参加費を1スポット守るだけで元が取れます",
  "paywall.price": "価格: {price}",
  "paywall.oneTimeNote": "買い切り・月額課金なし（一度の購入でずっと使えます）",
  "paywall.cta.upgrade": "Pro にアップグレード",
  "paywall.cta.upgradeWithPrice": "買い切り Pro を解放（{price}）",
  "paywall.cta.restore": "購入を復元",
  "paywall.legalLink": "📄 利用規約・プライバシーポリシー",
  "paywall.web.note": "この機能はアプリ版でご利用いただけます。",
  "paywall.close.aria": "閉じる",
  "paywall.comingSoon": "準備中です",
  "paywall.lock.title": "Pro 機能です",
  "paywall.purchase.success": "Pro にアップグレードしました",
  "paywall.restore.success": "購入を復元しました",
  "paywall.restore.notFound": "復元できる購入が見つかりませんでした",
  "paywall.error": "処理に失敗しました。時間をおいて再度お試しください",
};
