// ===== 英語辞書 (Phase B) =====
// ja.ts と完全に同一のキー集合を持つ (test/i18n-parity.test.ts が機械チェック)。
// ポーカー英語の用語規約 (fable 指定):
//   必要勝率 = required equity / cEV = Chip EV / $EV = $EV (true required equity)
//   Bubble Factor・Risk Premium はそのまま / 実効スタック = effective stack
//   オールイン = shove(動詞) / all-in(名詞) / コール = call / フォールド = fold
//   順位を上げる = ladder up / 入賞 = in the money (ITM) / 残りN人 = {n} players left
//   教訓 = Takeaway / サテライトの掟 = The satellite rule: survival is everything
//   モード名: call/fold 判定 = Call decision / push 判定 = Push decision / RP 当て = Guess the RP
//   ボタンは命令形・簡潔に、文は sentence case。
// 訳語に迷った箇所は "REVIEW:" コメントで印を付けている (fable レビュー用)。

export const en: Record<string, string> = {
  "setup.players.roles": "🎯 You　⚔️ Villain",
  "setup.players.swap": "⇄ Swap roles",
  "setup.players.locked": "Edit up to {n} players for free. Remove players or unlock Pro to edit this spot. You can still analyze the example.",
  "setup.players.lockedCta": "Unlock 5–9p editing with Pro →",
  "setup.player.stack.aria": "Player {n} stack in BB",
  "setup.player.position.aria": "Player {n} position",
  "setup.player.remove.aria": "Remove player {n}",
  "hand.legend.title": "Reading colors and numbers",
  "hand.emptyRange": "The villain’s range is empty. Select hands on the chart or tap “Load from top range”.",
  "calc.err.positivePrize": "Enter at least one prize greater than zero.",
  "nash.details": "Prizes, blinds and remaining players",
  "seat.number": "Seat {n}",
  "seat.up": "Move one seat up",
  "seat.down": "Move one seat down",
  "seat.stack": "Stack",
  "seat.hero": "You",
  "seat.villain": "Villain",
  "seat.button": "BTN (button)",
  "seat.setButton": "Set BTN here",
  "nash.otherSeats": "Show other players",
  "nash.prizes": "Payouts",
  "nash.youPush": "You: push",
  "nash.theyCall": "Villain: call",
  "nash.youCall": "You: call",
  "nash.theyPush": "Villain: push",
  "nash.title.youPush": "Range you shove 🔴",
  "nash.title.theyCall": "Range they call with 🟢",
  "nash.title.theyPush": "Range they shove 🔴",
  "nash.title.youCall": "Range you call with 🟢",
  "flow.equityDetails": "Review call amount and required equity →",
  "flow.equityDetailsPush": "Review required equity and ICM breakdown →",
  "flow.example": "Start with an example",
  "flow.exampleHint": "Choose a familiar tournament spot",
  "flow.own": "Build your own spot",
  "flow.ownHint": "Enter stacks and payouts",
  "flow.practice": "Practice a decision",
  "flow.practiceHint": "Build intuition, one hand at a time",
  "flow.hand": "Hands",
  "flow.chop": "Chop",
  "flow.equity": "ICM · BF",
  "flow.nash": "Nash",
  "workspace.eyebrow": "TOURNAMENT / STUDY",
  "workspace.title": "Give your call a reason.",
  "workspace.intro": "Recreate a spot. Understand the prize equity at risk and explore your decision.",
  "workspace.step1": "01 Build a spot",
  "workspace.step2": "02 Explore your hand",
  "workspace.step3": "03 Practice the decision",
  "workspace.practice": "Try a practice hand →",
  "workspace.ready": "Your spot is ready",
  "workspace.readyHint": "Explore their range and your hand.",
  "workspace.analyze": "Analyze this spot →",
  "workspace.analysisEyebrow": "YOUR DECISION",
  "workspace.analysisTitle": "Spot analysis",
  "workspace.edit": "Edit spot",
  "workspace.you": "You",
  "workspace.opponent": "Villain",
  "workspace.table": "View table layout",
  // ===== index.html: ヘッダー =====
  "header.pro.title": "View Pro / Restore purchases",
  "header.pro.aria": "Open Pro",
  "header.help.title": "How to use",
  "header.help.aria": "Help",
  "header.lang.title": "Switch language",
  "header.lang.aria": "Switch language",
  "header.infoModal.close.aria": "Close",

  // ===== index.html: タブ (幅制約: 短く) =====
  "tabs.aria": "Sections",
  "tabs.setup": "Setup",
  "tabs.analyze": "Calculator",
  "tabs.practice": "Practice",
  "analyze.jump.aria": "Analysis sections",
  "analyze.jump.results": "Results",
  "analyze.jump.hand": "Ranges",
  "analyze.jump.nash": "Nash",

  // ===== index.html: セットアップ - シナリオプリセット =====
  "setup.presets.h2": "Scenario presets",
  "setup.presets.summary": "Examples and saved spots",
  "setup.presets.hint": "Tap to load a full situation — stacks, positions, and payouts all at once.",
  "setup.presets.ft6Pko": "💰 6-max FT · PKO (big bounty)",
  "setup.presets.ft4Pko": "💰 4 left bubble · PKO (covering)",
  "setup.presets.ft9": "9 left · all paid",
  "setup.presets.ftBubble": "4 left · 3 paid · you are short",
  "setup.presets.ft6": "6 left · all paid",
  "setup.presets.ft4": "4 left · all paid",
  "setup.presets.ft3": "3 left · all paid",
  "setup.presets.hu": "Final 2 · 10 BB each",
  "setup.presets.huShort": "Final 2 · you 5 BB / villain 18 BB",
  "setup.presets.satellite3": "5 left · top 3 paid equally",
  "setup.presets.userLabel": "Saved spots",
  "setup.presets.saveBtn": "+ Save current situation",

  // ===== セットアップ 動的部分 (setup.ts) =====
  "setup.common.delete": "Delete",
  "setup.player.pos.title": "Position",
  "setup.player.role.hero": "You",
  "setup.player.role.villain": "Villain",
  "setup.player.role.other": "Other",
  "setup.player.role.otherText": "None", // fable レビュー済: 役割なしを自然な英語で
  "setup.payout.rank": "#{n}",
  "setup.userScenarios.empty": "No saves yet. Tap “+ Save current situation” to add one.",
  "setup.savedPayouts.empty": "No saves yet. Tap “+ Save current values” to add one.",
  "setup.prompt.scenarioName": "Name this saved spot",
  "setup.prompt.scenarioPlaceholder": "e.g. FT bubble 4 left",
  "setup.confirm.deleteScenarioTitle": "Delete saved spot",
  "setup.confirm.deleteScenario": "Delete this saved spot?",
  "setup.prompt.savePayout": "Name this saved payout",
  "setup.prompt.payoutPlaceholder": "e.g. JOPT / APT / My HU",
  "setup.confirm.deletePayoutTitle": "Delete saved payout",
  "setup.confirm.deletePayout": "Delete this saved payout?",
  "dialog.cancel": "Cancel",
  "dialog.save": "Save",
  "dialog.ok": "OK",
  "dialog.delete": "Delete",
  "dialog.reset": "Reset",
  "dialog.close.aria": "Close",

  // ===== index.html: セットアップ - プレイヤー =====
  "setup.players.h2": "Spot",
  "setup.players.hint.html": "Enter stacks in BB. Choose 🎯 you and ⚔️ the villain.",
  "seat.edit": "Edit seats / BTN / removal",
  "seat.done": "Done editing seats",
  "setup.undo": "Undo",
  "setup.players.add": "+ Add player",
  "setup.players.addMax": "(max {n})",
  "setup.players.randomize.title": "Randomize current players’ stacks to 3–30 BB",
  "setup.players.randomize": "🎲 Random",

  // ===== index.html: セットアップ - ペイ構造 =====
  "setup.payouts.h2": "Payouts",
  "setup.payouts.hint": "Enter from 1st place down. % or amounts both work.",
  "setup.payouts.add": "\n          + Add place\n        ",
  "setup.payouts.summary": "Presets & saved (tap to expand)",
  "setup.payouts.presetLabel": "Presets",
  "setup.payouts.preset.top3": "50/30/20",
  "setup.payouts.preset.top2": "65/35",
  "setup.payouts.preset.wta": "Winner takes all",
  "setup.payouts.preset.ft9": "Top 7",
  "setup.payouts.preset.satellite": "Satellite, 3 seats",
  "setup.payouts.savedLabel": "\n              Saved\n              ",
  "setup.payouts.saveBtn": "\n                + Save current values\n              ",
  "setup.blinds.h2": "Blinds",
  "setup.blinds.summary": "SB {sb} / BB {bb} / ante {ante}",
  "setup.cols.pos": "Seat",
  "setup.cols.stack": "Stack (BB)",
  "setup.cols.stackChips": "Stack (chips)",
  "setup.cols.role": "Role",
  "setup.unit.aria": "Stack unit",
  "setup.unit.bb": "BB",
  "setup.unit.chips": "Chips",
  "setup.unit.bbLabel": "1 BB",
  "setup.unit.bbInput.aria": "Chips per 1 BB",
  "setup.unit.presets.aria": "Common BB sizes",
  "setup.presets.open": "Choose",
  "hand.quick.aria": "Range shortcuts",
  "hand.nashRange.btn": "Use this spot’s Nash range for the villain",
  "hand.nashRange.donePush": "Loaded the range the villain shoves at Nash ({pct}% of hands). Tap again after changing the spot.",
  "hand.nashRange.doneCall": "Loaded the range the villain calls with at Nash ({pct}% of hands). Tap again after changing the spot.",
  "hand.nashRange.failed": "Nash cannot be calculated for this spot. Check the roles, stacks and payouts.",
  "hand.nashRange.multiway": "Calls from the other {n} player(s) behind the shover are included.",
  "hand.thumb.aria": "Show their range as a chart",
  "hand.thumb.caption": "Open chart",
  "hand.picker.label": "Your hand",
  "hand.picker.r1.aria": "First card rank",
  "hand.picker.r2.aria": "Second card rank",
  "hand.picker.suit.aria": "Suit (suited / offsuit)",
  "hand.picker.clear.aria": "Clear selected hand",
  "calc.summary.chipOnly": "Chips only: {v}%",
  "setup.blinds.hint": "Stacks are in BB units, so BB is fixed at 1. For ante games, enter the table total.",

  // ===== Bounty (setupBounty.ts) =====
  "setup.bounty.h2": "Bounty",
  "setup.bounty.mode.aria": "Bounty format",
  "setup.bounty.mode.off": "None",
  "setup.bounty.mode.ko": "KO",
  "setup.bounty.mode.pko": "PKO",
  "setup.bounty.hint": "Enter what you win for knocking each player out, in the same unit as the payouts. KO pays the full amount; PKO pays half in cash and adds half to your own bounty.",
  "setup.bounty.all.label": "Same for everyone",
  "setup.bounty.all.apply": "Apply",
  "setup.bounty.amount.aria": "Bounty on {name}",
  "setup.bounty.summary.locked": "🔒 Pro",
  "setup.bounty.summary.off": "None",
  "setup.bounty.summary.empty": "enter amounts",
  "setup.bounty.summary.exampleTag": "Example",
  "setup.bounty.exampleNotice": "Free PKO example preview (covering the villain drops your required equity sharply). Unlock Pro to enter your own bounties.",
  "setup.bounty.exampleCta": "Enter your own bounties with Pro →",


  // ===== index.html: 計算結果 - ICM エクイティ =====
  "chop.h2": "If you chop (make a deal)",
  "chop.hint": "What each remaining player gets if the prizes are split now. Enter the real prize amounts under Payouts to use the figures directly.",
  "chop.unit.aria": "Rounding unit",
  "chop.unit.label": "Round to",
  "chop.unit.none": "Exact",
  "chop.th.icm": "ICM chop",
  "chop.th.chip": "Chip chop",
  "chop.total": "Total {total} (prizes for the {n} remaining players)",
  "chop.copyBtn": "Copy chop",
  "chop.copied": "Copied ✓",
  "chop.copyFailed": "Could not copy",
  "chop.bountyNote": "Note: splits the prize pool only (bounties remain separate).",
  "chop.note": "An ICM chop pays everyone their prize equity and is generally considered the fair method. A chip chop guarantees everyone the lowest remaining prize and splits the rest by chips, which favors the chip leader.",
  "result.icm.h2": "Prize equity (ICM)",
  "result.icm.bountyNote": "Note: prize pool only (bounties are separate).",
  "result.icm.th.rank": "Seat",
  "result.icm.th.stack": "Stack",
  "result.icm.th.equity": "Prize equity",
  "result.icm.th.pct": "Share",

  // ===== index.html: 計算結果 - BF マップ =====
  "result.bf.h2": "BF map (everyone vs everyone)",
  "result.bf.hint.html": "Rows are you, columns are the villain. Bottom = BF, top = RP in an even-money all-in. Values assume a two-player all-in for the effective stack.",
  "result.bf.matrixTitle": "Everyone vs everyone BF map 🆕",
  "result.bf.matrixHint.html": "\n          Rows = Hero (you), columns = Villain.\n          Top = Risk Premium at a 1:1 pot, bottom = BF value.\n        ",
  "result.bf.howto.summary": "📖 How to read the table (tap to expand)",
  "result.bf.howto.body.html":
    "\n            <h4>1. The numbers in each cell</h4>\n            <p>The <strong>BF (Bubble Factor) on the bottom row</strong> is the main metric: <strong>how many times more losing hurts than winning feels good</strong> against this villain.</p>\n            <ul>\n              <li><strong>1.00</strong> = pain equals joy — play your chips at face value (no ICM pressure)</li>\n              <li><strong>1.16</strong> = losing hurts 1.16×. In a 1:1 pot, 50% equity is not enough — you need <strong>about 53.7% (+3.7pt)</strong> to break even</li>\n              <li><strong>1.41</strong> = losing hurts 1.41×. Same spot needs <strong>about 58.5% (+8.5pt)</strong> — premium hands only (yikes)</li>\n            </ul>\n            <p>The <strong>Risk Premium on the top row</strong> is exactly that surcharge: <strong>how many extra points above 50%</strong> you need when the call is pot-sized (1:1 odds).</p>\n            <h4>2. What the colors mean</h4>\n            <p>The color deepens continuously from BF <strong>1.0 (yellow) to 2.0 and above (red)</strong>. Without bounties, <strong>BF never drops below 1.00</strong> because of how ICM works, so in practice you only see yellow through red (with bounties it can drop below 1.00 and turn green when you cover the villain). As a rule of thumb:</p>\n            <ul>\n              <li>🟢 Green (BF &lt; 1.0, with bounties): favorable with the bounty, play wider</li>\n              <li>🟡 Yellow (BF ≈ 1.0): almost no ICM pressure, play close to cEV</li>\n              <li>🟠 Orange (1.2–1.5): ICM pressure, play tight</li>\n              <li>🔴 Red (around 1.7+ / ∞): very dangerous, premiums only</li>\n            </ul>\n            <h4>3. Reading it strategically</h4>\n            <ul>\n              <li>If a villain in a <strong>red cell</strong> gets involved → weight toward folding</li>\n              <li>Villains in <strong>near-yellow cells (BF around 1.0)</strong> → leaning a bit looser is OK</li>\n              <li>Your row <strong>when you're the shortest stack</strong> has low BFs overall (= little to lose) → you can gamble relatively freely</li>\n              <li>The <strong>chip leader vs. second stack</strong> cell has a spiking BF → clashes between big stacks call for caution (the highest BF in the whole table is usually the second stack facing the leader)</li>\n              <li>Unless you are the leader, the <strong>chip leader's column</strong> tends to be the highest BF in your row → the bigger the stack you tangle with, the tighter you play (classic ICM pressure)</li>\n            </ul>\n            <h4>4. Using it in play</h4>\n            <ol>\n              <li>Once seated, enter every player's stack</li>\n              <li>Look at <strong>your row</strong> on the far left to see who to play tight/loose against</li>\n              <li>Mid-hand, when you think \"wait, is this villain dangerous?\", check the matching cell</li>\n            </ol>\n            <p class=\"howto-note\">Note: the table is not symmetric (swapping you and the villain changes the BF). The same chip transfer affects each player's $ equity differently depending on their stacks and payout position (e.g. the short stack busts when losing, while the covering stack survives).</p>\n          ",
  "result.bf.scrollHint": "→ Scroll sideways",

  // ===== index.html: 計算結果 - 必要勝率 =====
  "result.eq.h2": "Required equity & RP",
  "calc.eq.flow.chip": "Chips only",
  "calc.eq.flow.rp": "+ RP",
  "calc.eq.flow.icm": "Required (ICM)",
  "result.eq.hint.html": "Calculated automatically from your all-in against the villain. Overwrite the numbers to enter them manually.",
  "result.eq.callLabel": "Call amount (BB)",
  "result.eq.pushLabel": "Amount you add (BB)",
  "result.eq.call.placeholder": "e.g. 8.0",
  "result.eq.potwinLabel": "Net gain if you win (BB)",
  "result.eq.potwin.placeholder": "e.g. 10.5",
  "result.eq.autofillBtn": "\n          🔄 Back to auto-calc\n        ",

  // ===== index.html: ナッシュ均衡 =====
  "nash.h2": "Nash (push or fold)",
  "nash.table.lead": "For each player who could shove first: the range they can shove and the range each player behind can call with. Tap a row to open its chart. On larger tables, your row and the villain’s row are shown first.",
  "nash.table.push": "{pos} shoves",
  "nash.table.call": "{pos} calls",
  "nash.table.overcall": "{pos} also calls",
  "nash.table.overcallSummary": "Then also call: {list}",
  "nash.table.loading": "Loading equity table…",
  "nash.table.noOvercall": "The three-way equity table could not be loaded, so second calls (over-calls) are not included.",
  "nash.table.none": "none",
  "nash.table.showMore": "Show calls from {n} other players",
  "nash.table.showLess": "Hide the other players’ calls",
  "nash.table.calculating": "Calculating… ({done}/{total})",
  "nash.table.deep": "Effective {eff}BB is deeper than push-or-fold play. Treat this as reference only.",
  "nash.table.needPositions": "Some seats have no position (BTN, SB, BB, …). The table appears once every seat has one.",
  "nash.table.noPushers": "At least two players need a stack greater than 0.",
  "nash.table.fillPositions": "Fill the empty seats automatically",
  "nash.others": "Ranges the other players behind call with: {list}",
  "nash.multiway.note.html": "Calls from the {n} player(s) behind the shover ({list}) are included.",
  "nash.hint.html": "Calculates the Nash equilibrium in prize equity (ICM) where the first player to act shoves and the players behind decide to call or fold.<br />Calls from every player still behind the shover are included, as is a second call after someone has already called (an over-call). A third call (four or more players all-in) is not.<br />※ The equilibrium assumes <strong>push or fold only</strong>. It is meant for effective stacks of 12BB or less; groups deeper than 20BB effective are marked as reference only (real play includes 2BB opens and limps).<br />Blinds and the ante are posted by the players in those seats (a BTN shove posts no blind; the BB posts the big blind ante). Opening this view calculates automatically.",
  "nash.ante.label": "\n            Total ante\n            ",
  "nash.solveBtn": "Recalculate",
  "nash.explanation": "Assumptions and limitations",
  "nash.editSpot": "Edit situation",

  // ===== index.html: ハンド比較 =====
  "hand.h2": "Hand decision",
  "hand.hint.html": "Assume a villain range to find the hands you can call or shove.",
  "hand.direction.callBack": "Facing an all-in",
  "hand.direction.pushBack": "Shoving myself",
  "hand.direction.autoHero": "Set by seat order: you ({pos}) act first",
  "hand.direction.autoVillain": "Set by seat order: the villain ({pos}) acts first",
  "hand.preset.top": "Top",
  "hand.mode.preset": "Choose top range",
  "hand.mode.custom": "\n            Custom edit\n          ",
  "hand.custom.hint": "Tap cells on the chart (or drag across them) to add or remove hands from the villain’s range.",
  "hand.custom.selected.html": "Selected: <strong>{n}</strong> hand types / {combos} combos (<strong>{pct}%</strong>)",
  "hand.custom.actions.all": "Select all",
  "hand.custom.actions.clear": "Clear all",
  "hand.custom.actions.fromPreset": "\n              Load from top range\n            ",
  "hand.title.villainPush": "Range they shove 🔴",
  "hand.title.heroCall": "Hands you can call 🟢",
  "hand.label.villainPush": "Range they shove",
  "hand.title.villainCall": "Range they call with 🟢",
  "hand.title.heroPush": "Hands you can shove 🔴",
  "hand.label.villainCall": "Range they call with",
  "hand.legend.html": "👆 <strong>Tap any cell</strong> to see that hand’s numbers and verdict above the chart.<br />When facing an all-in: 🟩 ≥ required +0.1pt = call ／ 🟨 within ±0.1pt = borderline (a true coin flip) ／ uncolored = fold.<br />When you shove: 🟥 = shoving beats folding in $EV ／ 🟨 = borderline, essentially a tie ／ uncolored = fold.",
  "hand.inspect.detail.html": "<strong>{hand}</strong>: equity {eq}% − required {req}% = <strong>{margin}pt</strong> → {verdict}",
  "hand.inspect.pushDetail.html": "<strong>{hand}</strong>: villain calls {callRate}% · equity when called {eq}% · prize EV {diff}pt → {verdict}",
  "hand.inspect.verdict.call": "Call",
  "hand.inspect.verdict.push": "Shove",
  "hand.inspect.verdict.marginal": "Borderline",
  "hand.inspect.verdict.fold": "Fold",
  "hand.callStats.callBack": "<strong>{callable}</strong> hand types, <strong>{callPct}%</strong> of all hands ({callCombos} combos): hands at or above the required equity of <strong>{req}%</strong>. Borderline hands: {marginal}",
  "hand.callStats.pushBack": "<strong>{n}</strong> hand types, <strong>{pPct}%</strong> of all hands ({pushCombos} combos): hands where shoving beats folding if they call <strong>{villainPct}%</strong>. Borderline hands: {marginal}",
  "hand.banner.callerLabel.hero": "You",
  "hand.banner.noBehind.html": "\n      ✅ {label} = <strong>{pos}</strong>: nobody left to act, so this 1-vs-1 model applies exactly.\n    ",
  "hand.banner.behind.html": "\n      <details class=\"hand-caveat\">\n        <summary>⚠ {label} = <strong>{pos}</strong>: over-calls from {n} player(s) behind are not reflected — play a bit tighter</summary>\n        <div class=\"hand-caveat-body\">\n          This is a 1-vs-1 all-in model. It does not include the risk of the {n} players ({list}) behind {label} coming over the top. {note}\n        </div>\n      </details>\n    ",
  "hand.banner.note.callBack": "Even if it says “Call” here, account for over-calls and defend with a tighter range in practice.",
  "hand.banner.note.pushBack": "Even if it says “Shove” here, account for over-calls and shove a tighter range in practice.",

  // ===== index.html: 練習 =====
  "practice.h2": "🎲 Practice",
  "practice.hint.callfold": "Drill call/fold decisions with realistic quiz hands.",
  "practice.hint.rp": "Guess a spot’s Risk Premium to sharpen your ICM instinct.",
  "practice.hint.push": "Train whether you should shove.",
  "practice.reviewBtn.html": "📚 Review (<span id=\"review-count\">0</span>)",
  "practice.mode.callfold": "⚖️ Call decision",
  "practice.mode.rp": "📊 Guess the RP",
  "practice.mode.push": "🚀 Push decision",
  "practice.diff.label": "Difficulty:",
  "practice.diff.easy": "Easy",
  "practice.diff.normal": "Normal",
  "practice.diff.hard": "Hard",
  "practice.progress.summary": "📈 Progress trend",
  "practice.newBtn": "🎲 New hand",
  "practice.tutorialBtn": "🎓 Intro course",

  // ===== index.html: フッター =====
  "footer.version": "Poker ICM/BF",
  "footer.legalLink": "\n            📄 Terms & Privacy Policy\n          ",

  // ===== 導入コース (tutorialState.ts: 固定5問) =====
  "practice.tutorial.q1.title": "When chips = prize",
  "practice.tutorial.q1.narration": "Winner-take-all, everyone chasing the same prize. Here chips are the prize, one to one.",
  "practice.tutorial.q1.lesson": "In WTA there is no prize value in laddering up, so your win rate maps straight to prize EV. That makes the Risk Premium zero. You can decide on cEV (chip-based required equity) alone — the simplest case, with no ICM pressure.",
  "practice.tutorial.q2.title": "You cover them",
  "practice.tutorial.q2.narration": "The villain’s stack is smaller than yours. Even if you lose, you’re still in the tournament.",
  "practice.tutorial.q2.lesson": "When you cover the villain (losing doesn’t bust you), the Risk Premium is small. You can call close to cEV. ICM pressure bites hardest when you risk busting yourself.",
  "practice.tutorial.q3.title": "The bubble trap",
  "practice.tutorial.q3.narration": "You’re 3rd of 4 players left. The chip leader shoves. Your hand isn’t bad… but this might be a trap.",
  "practice.tutorial.q3.lesson": "Even when calling wins chips (+EV in cEV terms), exact ICM can push the required equity way up and make folding correct. That’s the essence of ICM pressure: busting kills your shot at the prize on the spot, while folding keeps your chance at the money and a higher payout alive, so calling costs more than its face value.",
  "practice.tutorial.q4.title": "Wait for the short stacks",
  "practice.tutorial.q4.narration": "There’s a much shorter stack at the table. The villain’s all-in is a borderline spot.",
  "practice.tutorial.q4.lesson": "While a shorter stack is still in, you ladder up automatically if they bust first. Since there’s value to be had without risking anything, borderline spots tend to favor folding.",
  "practice.tutorial.q5.title": "The satellite rule", // REVIEW: 規約では「survival is everything」まで含む。narrationTitle への差し込みを考え短縮
  "practice.tutorial.q5.narration": "A satellite where the top spots pay almost equally. Surviving is the whole point. Even with a hand like AKs, think twice.",
  "practice.tutorial.q5.lesson": "When prizes are nearly equal, dropping one spot costs a lot and winning gains little. The Risk Premium spikes so hard that even strong hands like AKs or QQ are often folds. Survival dominates everything.",

  // ===== 導入コース UI (tutorial.ts) =====
  "practice.tutorial.progressLabel": "🎓 Intro course {step}/{total}",
  "practice.tutorial.introTitle": "🎓 Start with the intro course (5 hands · 3 min)",
  "practice.tutorial.introBody": "Feel the core of ICM",
  "practice.tutorial.introStart": "▶ Start the course",
  "practice.tutorial.introSkip": "Skip to regular practice",
  "practice.tutorial.narrationTitle": "Hand {step}: {title}",
  "practice.tutorial.narrationBtn": "See this spot →",
  "practice.tutorial.completeTitle": "🎉 Course complete!",
  "practice.tutorial.completeSub": "The 5 takeaways you learned",
  "practice.tutorial.completeBtn": "🎲 To regular practice",
  "practice.tutorial.explainTitle": "💡 Takeaway: {title}",
  "practice.tutorial.nextBtn": "Next hand →",

  // ===== オンボーディング (guide.ts) =====
  "onboarding.step1.title": "♠ What is this?",
  "onboarding.step1.body": `
      <p>
        In tournaments, your <strong>chip count</strong> and its <strong>prize value</strong> aren’t the same.
        This app lets you <strong>calculate</strong> that ICM pressure in numbers.<span data-feature="practice"> You can also <strong>practice</strong> it with quizzes.</span>
      </p>
      <ul class="onboarding-tab-list">
        <li><span class="onboarding-tab-icon">📊</span> Calculator (enter stacks and payouts; required equity, callable hands and Nash appear right below)</li>
        <li data-feature="practice"><span class="onboarding-tab-icon">🎲</span> Practice (real-feel quizzes)</li>
      </ul>
      <p class="hint">It covers all-in decisions: calling a villain’s all-in, or shoving with a short stack. It does not calculate min-raises or limps.</p>
    `,
  "onboarding.step2.title": "⚡ Try it first",
  "onboarding.step2.body": `
      <p>Start by changing the numbers. Edit the stacks in <strong>“Spot”</strong> (or pick one from “Examples and saved spots”), and the required equity and hand chart appear right below.</p>
      <p data-feature="practice">In the <strong>🎲 Practice</strong> tab you can build a feel by answering quizzes.</p>
      <p class="hint">If you get stuck, the <strong>?</strong> at the top right opens the how-to guide and term explanations anytime.</p>
    `,
  "onboarding.skip": "Skip",
  "onboarding.next": "Next →",
  "onboarding.cta.practice": "🎲 Start practicing",
  "onboarding.cta.setup": "Enter my own table",

  // ===== 使い方ガイド (guide.ts) =====
  "guide.title": "📖 How-to guide",
  "guide.close.aria": "Close",
  // アプリ版のみ表示 (guide.ts proNoteHtml)。価格は書かない。
  "guide.proNote.html":
    "ℹ️ Examples (including PKO previews), results and Nash are all free. <strong>Tables with up to 4 players are fully editable (stacks and payouts)</strong>. Editing tables with 5+ players, saving spots or payouts, and entering your own bounties (KO / PKO) are 🔒 Pro (one-time purchase).",
  "guide.proBtn": "🔓 View Pro / Restore purchases",
  "guide.reviewLink": "⭐ Rate & review on the App Store",
  "guide.body.html": `
        <p class="guide-intro">
          This tool focuses on short-stack (~20BB) all-in spots.
        </p>
        <details class="howto">
          <summary>📊 Calculator: entering the spot — what it does & how to use</summary>
          <div class="howto-body">
            <p>Enter stacks, seats, You / Villain and payouts in the “Spot” card at the top. Results appear right below and update as you type.</p>
            <ol>
              <li>Open “Examples and saved spots” and tap one to load a situation instantly</li>
              <li>Adjust stacks (add more with + Add player, or switch “BB / Chips” at the top right to enter live chip counts directly). Tap the Payouts and Blinds rows to open them</li>
              <li>Tap “You” / “Villain” to set the roles</li>
            </ol>
          </div>
        </details>
        <details class="howto">
          <summary>📊 Calculator: Prizes / BF — what it does & how to use</summary>
          <div class="howto-body">
            <p>Shows prize equity (ICM), chop amounts, Bubble Factor, and how the required equity and RP are built.</p>
            <ol>
              <li>Enter a situation in “Spot” (examples are fine)</li>
              <li>Check each player’s share in the “Prize equity (ICM)” table</li>
              <li>In the “Chop” tab under “If you chop (make a deal)”, compare and copy the ICM chop and the chip-proportional split (enter real prize amounts in Payouts to use the numbers as they are)</li>
              <li>In the “BF map”, find the cell on your row and the villain’s column</li>
              <li>Call amount and net gain are filled in automatically (after editing them, “🔄 Back to auto-calc” restores them)</li>
            </ol>
          </div>
        </details>
        <details class="howto">
          <summary>🃏 Calculator: Hands — what it does & how to use</summary>
          <div class="howto-body">
            <p>Set the villain’s range and see on a chart which hands you can call with (or shove).</p>
            <ol>
              <li>Who shoves is decided by seat order (the player who acts first shoves). You only choose it yourself when positions are not set</li>
              <li>Adjust the villain’s range with the slider or the 10–100% buttons. Tap the small chart on the left to open the full chart. With “Custom edit”, tap cells to select hands</li>
              <li>Use the chart colors to see which hands you should call or shove, or pick “Your hand” / tap a cell to inspect exact equity and verdict</li>
            </ol>
          </div>
        </details>
        <details class="howto">
          <summary>🎯 Calculator: Nash — what it does & how to use</summary>
          <div class="howto-body">
            <p>Lists the Nash ranges (ICM included) for the whole table. For each player who could shove first, it shows the range they can shove and the range each player behind can call with.</p>
            <ol>
              <li>Enter everyone’s position (BTN, SB, BB, …) and stack in “Spot”</li>
              <li>If needed, open the “Blinds” row and change SB / total ante</li>
              <li>Open “Nash” and it is calculated automatically (larger tables take a little longer)</li>
              <li>Tap a row to open its hand chart. “Then also call” is the range a second player can call with after one player has already called</li>
            </ol>
          </div>
        </details>
        <details class="howto">
          <summary>💰 Calculator: Bounty (KO / PKO) — what it does & how to use 🔒 Pro</summary>
          <div class="howto-body">
            <p>Adds knockout bounties to the calculation. Required equity, the hand chart, BF and Nash all reflect them.</p>
            <ol>
              <li>Open the “Bounty” row in the spot card and choose KO or PKO</li>
              <li>Enter the bounty on each player in the same unit as the payouts (“Same for everyone” fills them all)</li>
              <li>When you cover the villain, your required equity drops, so both calling and shoving get wider</li>
            </ol>
            <p class="hint">If your payouts are in %, enter bounties in the same % unit (e.g. 2 for a bounty worth 2% of the prize pool).</p>
          </div>
        </details>
        <details class="howto" data-feature="practice">
          <summary>🎲 Practice — what it does & how to use</summary>
          <div class="howto-body">
            <p>Practice call/fold decisions, Risk Premium guessing, and push decisions on random scenarios.</p>
            <ol>
              <li>Pick a difficulty and press “🎲 New hand”</li>
              <li>Look at the villain’s assumed push range and your hand, then decide ✅ call / ❌ fold (Guess-the-RP mode answers a number via the slider; in 🚀 push-decision mode decide whether you (SB) 🚀 shove / ❌ fold)</li>
              <li>Check the verdict and math; missed hands go to the 📚 review list to redo</li>
            </ol>
          </div>
        </details>
        <details class="howto" id="guide-limits">
          <summary>📐 Assumptions and limits</summary>
          <div class="howto-body">
            <h4>What is calculated</h4>
            <ul>
              <li><strong>ICM uses the Malmuth-Harville method</strong>: finish probabilities proportional to stacks, converted to prize equity.</li>
              <li><strong>Required equity</strong> compares three outcomes with ICM: folding, calling and winning, calling and losing. Only with a manually entered call amount, or when no seat is the BB, it falls back to a Bubble Factor estimate.</li>
              <li><strong>Hand equity</strong> comes from a 169 × 169 matchup table (1,000,000 simulated deals per matchup), weighted for the cards your hand removes.</li>
              <li><strong>Nash</strong> solves the push-or-fold / call-or-fold equilibrium in prize equity, including calls from every player still behind the shover and one over-call. Three-way all-in equities come from a precomputed table of about 820,000 hand triples.</li>
              <li>Blinds assume a <strong>big blind ante</strong> (the BB posts the ante for the table).</li>
              <li><strong>Bounties (Pro)</strong> add two things to prize equity: (1) what you collect on the spot for knocking the villain out in this hand (the full amount in KO, half in PKO), and (2) your share of the bounties still on the table (chip share × the remaining total). The half that goes onto your own head in a PKO is counted inside (2).</li>
            </ul>
            <h4>What is not calculated</h4>
            <ul>
              <li><strong>Four or more players all-in at once are not calculated.</strong> Nash goes up to a three-way all-in. Required equity and the hand chart (call decisions) are calculated for you and one villain only.</li>
              <li><strong>Future hands are ignored.</strong> By the nature of ICM, upcoming blinds and skill differences are not included.</li>
              <li><strong>Options other than all-in</strong> (2BB opens, limps, 3-bets) are not handled. Shoving results are meant for effective stacks of 12BB or less and are shown as reference only above 20BB.</li>
              <li><strong>Up to 9 players.</strong> Multi-table bubbles cannot be entered.</li>
              <li><strong>Bounty approximation</strong>: who eventually collects the remaining bounties is assumed to follow chip share. For mystery bounties, enter the average value. Split pots are not modeled.</li>
              <li>The villain’s <strong>“Top X%” is ordered by equity against a random hand</strong>. Real villains may include more suited connectors and small pairs; use “Custom edit” to pick their range directly.</li>
            </ul>
            <h4>What has been checked</h4>
            <ul>
              <li>ICM: compared with a separate brute-force implementation on 402 spots (2–9 players); differences below 0.000000001.</li>
              <li>Hand equity: matches well-known values such as AA vs KK 82.0%, AKo vs QQ 43.2%, AA vs random 85.2%.</li>
              <li>Nash: heads-up, 10BB, winner takes all gives push 58.1% / call 37.4%; a separate calculation confirms neither side gains even 0.001BB by deviating.</li>
              <li>Nash with 3+ players: compared with HoldemResources’ free Nash ICM calculator on a 3-player, 10BB spot (shove 33.0% / 32.1%, call 18.1% / 17.8%, over-call 13.1% / 12.8%, last player’s call 24.3% / 24.3%). The differences are border hands where shoving and folding are worth almost the same.</li>
            </ul>
            <p class="hint">Results are a guide. At the table, also weigh the villain’s tendencies and the players behind.</p>
          </div>
        </details>
        <details class="howto">
          <summary>📚 Quick term glossary</summary>
          <div class="howto-body">
            <h4>ICM (Independent Chip Model)</h4>
            <p>
              Tournament chips don’t convert to prizes 1:1 (<strong>chips ≠ prize value</strong>).
              ICM is a model that estimates how much prize money your current chip stack is worth.
              E.g. if your ICM% is 25%, on average you expect to take home a quarter of the total prize pool.
            </p>
            <h4>Bubble Factor (BF)</h4>
            <p>
              A coefficient for <strong>the pain of losing ÷ the joy of winning</strong>.
              BF = 1.3 means the prize equity you lose by losing is 1.3× what you gain by winning. In an even-money all-in you need <strong>about 56.5%</strong> (1.3 ÷ 2.3) instead of 50%.
            </p>
            <h4>Risk Premium (RP)</h4>
            <p>
              The extra <strong>equity you need beyond cEV</strong> (the required equity looking at chips only).
              The stronger the ICM pressure, the larger the RP.
            </p>
            <h4>Nash equilibrium</h4>
            <p>
              A push/fold strategy pair where neither the player who shoves nor the player who calls gains by
              deviating alone — a mutually unexploitable combination.
            </p>
          </div>
        </details>
        <details class="howto">
          <summary>❓ What is “Top X%”</summary>
          <div class="howto-body">
            <p>
              The villain’s “Top X%” takes X% of all hand combinations, <strong>ordered by equity against a random hand</strong>.
              Other tools rank hands differently (for example by how well they shove), so <strong>the same X% may contain different hands</strong>.
              To match a real villain, pick the range directly with “Custom edit”.
            </p>
          </div>
        </details>
        <button type="button" class="solve-btn guide-reopen-btn" id="guide-reopen-onboarding-btn">🔄 See the intro guide again</button>
        <button type="button" class="guide-legal-link" id="guide-legal-link">📄 Terms & Privacy Policy</button>
      `,

  // ===== 初回ヒントバー (guide.ts) =====
  "firstHint.html": "👋 Feel the difference in 1 tap: try a <strong>PKO or 4-player bubble</strong> example to see required equity and your hand chart below",
  "firstHint.tryPko": "💰 Try PKO impact",
  "firstHint.tryBubble": "🔥 Try 4-left bubble",
  "calc.limitsLink": "Assumptions and limits ›",
  "firstHint.close.aria": "Close",

  // ===== PWA (pwa.ts) =====
  "pwa.offline.text": "📡 Offline — all calculations run on your device",

  // ===== 練習問題の表示 (render.ts) =====
  "practice.table.bbLeft": "BB left",
  "practice.table.pot": "Pot",
  "practice.table.ante": "ante",
  "practice.bento.tournamentState": "TOURNAMENT STATE",
  "practice.bento.blinds": "Blinds",
  "practice.bento.heroStack": "HERO STACK",
  "practice.bento.ante": "Ante",
  "practice.bento.pay": "Pay",
  "practice.villainWarn.head": "⚠️ Villain ({pos}) all-in",
  "practice.villainWarn.estPush": "Est. Push Range",
  "practice.villainCall.head": "⚔️ Villain (BB) estimated call range",
  "practice.villainCall.estCall": "Est. Call Range",
  "practice.villainPushRange.h3": "⚔️ Villain push range 🔴",
  "practice.villainCallRange.h3": "⚔️ Villain call range 🔴",
  "practice.yourHand": "Your hand: {hand}",
  "practice.yourHandSb": "Your hand (SB): {hand}",
  "practice.btn.call": "✅ Call",
  "practice.btn.fold": "❌ Fold",
  "practice.btn.push": "🚀 Shove",
  "practice.rp.callRisk": "Call amount (risk)",
  "practice.rp.return": "Return",
  "practice.rp.question": "📊 What’s this spot’s Risk Premium?",
  "practice.rp.easyPick": "Pick one of 4 (Easy)",
  "practice.rp.tol": "Tolerance ±{tol}% (varies by difficulty)",
  "practice.rp.answerBtn": "Answer",

  // ===== 練習: バッジ (judge.ts) =====
  "practice.badge.streak": "🔥 Streak {n}",
  "practice.badge.acc": "Accuracy {pct}% ({correct}/{total})",
  "practice.badge.accEmpty": "Accuracy -",

  // ===== 練習: 教訓 (judge.ts practiceLesson / practicePushLesson) =====
  "practice.lesson.wta": "🏆 In WTA (winner-take-all), chips = prize is linear. ICM pressure is zero, so you can decide purely on cEV (chip gain/loss).",
  "practice.lesson.satellite": "🛰 In satellites, survival is everything. RP spikes hardest for the mid and big stacks close to locking up a seat, so even strong hands struggle to justify a call (the shortest stack, with little left to lose, can still call wide).",
  "practice.lesson.covered": "⚠️ Calling a player who covers you means losing = elimination. You’re risking your tournament life, so the Risk Premium spikes.",
  "practice.lesson.covering": "When you cover the villain, losing doesn’t bust you, so RP is small — judge close to cEV (hands short on equity are still folds).",
  "practice.lesson.shorter": "While a shorter stack is still in, you can ladder up without forcing a spot. That’s the source of RP.",
  "practice.lesson.general": "Required equity = cEV + Risk Premium. Under ICM, always check that a “chip profit” isn’t a “prize loss.”",
  "practice.pushLesson.wta": "🏆 In WTA (winner-take-all), ICM pressure is zero. You can judge shoves on chip EV (cEV) too.",
  "practice.pushLesson.satellite": "🛰 In satellites, survival is everything. The closer a stack is to locking up a seat, the tighter it has to shove — even with fold equity, most hands become folds (the shortest stack is the opposite: it can end up shoving almost anything).",
  "practice.pushLesson.covered": "⚠️ Shoving into a player who covers you means instant elimination if called and beaten. Shove a tighter range than usual.",
  "practice.pushLesson.steal": "💨 The lower the villain’s call rate (the flip side of steal success), the wider you can shove even weak hands, because the fold equity to scoop the pot is large.",
  "practice.pushLesson.general": "Shove $EV = (1−call rate)×steal + call rate×(equity×win + (1−equity)×lose). Compare with fold $EV and always judge with ICM included.",

  // ===== 練習: 判定フィードバック共通 (judge.ts) =====
  "practice.verdict.correct": "🎉 Correct!",
  "practice.verdict.wrong": "😅 Incorrect",
  "practice.verdict.answerPrefix": "— answer:", // 「正答:」。"Correct!"/"Incorrect" どちらの後でも読めるよう区切りを付与

  "practice.verdict.call": "✅ Call (+EV)",
  "practice.verdict.fold": "❌ Fold (-EV)",
  "practice.verdict.push": "🚀 Shove (+EV)",
  "practice.nextBtnTop": "🎲 Next",
  "practice.nextBtn": "🎲 Next hand",
  "practice.applyBtn": "📥 Load into setup (deep analysis)",
  "practice.details.summary": "📖 Detailed math (tap to expand)",
  "practice.label.margin": "Margin:",

  // ===== 練習: RP フィードバック (judge.ts judgePracticeRP) =====
  "practice.rp.yourAnswerLabel": "Your answer:",
  "practice.rp.correctLabel": "Correct RP (exact ICM):",
  "practice.rp.tolNote": "(tolerance ±{tol}%)",
  "practice.rp.errorLabel": "Error:",

  // ===== 練習: call/fold フィードバック (judge.ts judgePractice) =====
  "practice.cf.reqLabel": "Required equity:",
  "practice.cf.cevNote": "(chips only: {v}%)",
  "practice.push.pCallLabel": "Villain call frequency:",
  "practice.push.eqLabel": "Equity when called:",
  "practice.push.diffLabel": "Push minus fold (share of prize pool):",
  "practice.topPct": "Top {pct}%",
  "practice.cf.handEquity": "Equity of {hand} (vs top {pct}%):",
  "practice.cf.heroRangeH3": "🎯 Your call range 🟢 (hands above {pct}% required equity)",
  "practice.cf.legend.call": "call (margin ≥ +0% = +EV)",
  "practice.cf.legend.fold": "fold (negative margin = -EV)",

  // ===== 練習: push 判定フィードバック (judge.ts judgePracticePush) =====
  "practice.push.heroRangeH3": "🚀 Your push range 🟢 (shove +EV hands)",

  // ===== 練習: 復習 (review.ts) =====
  "practice.review.empty": "No review hands yet. Missed hands are collected here automatically (up to 50).",

  // ===== 練習: 成績の推移 (progress.ts) =====
  "practice.progress.notEnough": "Not enough data yet ({n} hands)",
  "practice.progress.sparklineAria": "Recent accuracy trend",
  "practice.progress.recent20": "Last 20",
  "practice.progress.allTime": "All time",
  "practice.progress.qCount": "{c}/{t}",
  "practice.progress.trendTitle": "Trend (accuracy per 10 of the last 100 hands)",
  "practice.progress.byDiff": "By difficulty",
  "practice.progress.byMode": "By mode",
  "practice.progress.mode.callfold": "Call/fold decision",
  "practice.progress.mode.rp": "Guess the RP",
  "practice.progress.mode.push": "Push decision",
  "practice.progress.resetBtn": "🗑️ Reset history",
  "practice.progress.resetTitle": "Reset practice history",
  "practice.progress.resetConfirm": "Reset practice history (progress-trend data)?\n※ Streak, cumulative accuracy, and the review list are unaffected.",

  // ===== 計算結果 (calculator.ts) =====
  "calc.err.needPlayer": "Add at least one player",
  "calc.err.needPayout": "Add at least one prize",
  "calc.err.zeroTotalStack": "Enter a stack greater than 0 for at least one player.",
  "calc.bf.err.needHV": "Choose one “You” and one “Villain”",
  "calc.bf.err.sameHV": "“You” and “Villain” must be different players",
  "calc.bf.err.zeroStack": "A player has a stack of 0, so this can’t be calculated",
  "calc.err.noCall": "There is nothing left to call in this spot: you or the villain are already all-in after posting the blinds or ante. Check the stacks.",
  "calc.err.callInput": "Enter a call amount and a net gain greater than 0.",
  "calc.note.pushDirection.html": "You {hero} act first, so these are the numbers <strong>if you shove and the villain {villain} calls</strong>. Fold equity is not included.",
  "calc.bf.label.bf": "You vs villain BF",
  "calc.bf.label.risk": "Chips at risk",
  "calc.autofill.summaryLine": "✓ Call amount <strong>{call}</strong> / net gain if you win <strong>{pot}</strong> BB",
  "calc.autofill.summaryLinePush": "✓ You add <strong>{call}</strong> / net gain if you win <strong>{pot}</strong> BB",
  "calc.autofill.detailsSummary": "▸ Calculation breakdown",
  "calc.autofill.manualMode": "Using manually entered values (tap “🔄 Back to auto-calc” to restore).",
  "calc.autofill.err.needHV": "⚠ Choose one “You” and one “Villain”",
  "calc.autofill.err.zeroStack": "⚠ Stack is 0",
  "calc.autofill.result": "✓ Call <strong>{risk}</strong>, net gain <strong>{pot}</strong> = risk {risk2} + dead money {dead} (SB {sb} + BB {bb} + ante {ante})",
  // 「▸ 計算の内訳」details 本体 (Phase B 抽出)
  "calc.autofill.potComp": "📊 Pot composition",
  "calc.autofill.heroBlind": "You {pos} blind: <code>{v}</code> <span class=\"muted\">(already paid)</span>",
  "calc.autofill.heroAnte": "You {pos} ante: <code>{v}</code> <span class=\"muted\">(already paid; the BB posts everyone’s ante)</span>",
  "calc.autofill.villainAnte": "Villain {pos} ante: <code>{v}</code> <span class=\"muted\">(already paid; the BB posts everyone’s ante)</span>",
  "calc.autofill.anteDead": "Ante in the pot: <code>{v}</code> <span class=\"muted\">(the BB who posted it has folded)</span>",
  "calc.autofill.heroToPay": "You still have to pay the <strong>call</strong>: <code>{v}</code>",
  "calc.autofill.heroToPush": "What you add to <strong>shove</strong>: <code>{v}</code>",
  "calc.autofill.villainPush": "Villain {pos} push (live): <code>{live}</code>{blind} = <code>{matched}</code>",
  "calc.autofill.villainPushNoBlind": "Villain {pos} push (live): <code>{matched}</code>",
  "calc.autofill.villainCall": "Villain {pos} call (live): <code>{live}</code>{blind} = <code>{matched}</code>",
  "calc.autofill.villainCallNoBlind": "Villain {pos} call (live): <code>{matched}</code>",
  "calc.autofill.sbDead": "SB dead: <code>{v}</code> <span class=\"muted\">(the SB folded)</span>",
  "calc.autofill.bbDead": "BB dead: <code>{v}</code> <span class=\"muted\">(the BB folded)</span>",
  "calc.autofill.villainPushBlind": " + posted blind {v}",
  "calc.autofill.totalPot": "Total pot: {v} BB",
  "calc.autofill.callVsFold": "⚖️ Call vs fold",
  "calc.autofill.pushVsFold": "⚖️ Shove vs fold",
  "calc.autofill.tableHead": "<tr><th>Choice</th><th>Stack left</th><th>vs fold</th><th>vs start</th></tr>",
  "calc.autofill.row.fold": "Fold",
  "calc.autofill.row.win": "Call and win",
  "calc.autofill.row.lose": "Call and lose",
  "calc.autofill.row.pushWin": "Called and win",
  "calc.autofill.row.pushLose": "Called and lose",

  // ===== 状況サマリー (calculator.ts renderHeroSummary) =====
  "calc.summary.title": "This spot",
  "calc.summary.sample": "Sample",
  "calc.summary.expand": "Expand",
  "calc.summary.collapse": "Collapse",
  "calc.summary.collapseToggle": "Toggle collapse",
  "calc.summary.hero": "You",
  "calc.summary.prizeShare": "Prize share",
  "calc.summary.prizeExplanation": "Estimated share of the total prize pool (ICM). 33% of a $100 pool means about $33 in value, not your hand's win rate or a guaranteed payout.",
  "calc.summary.pushReference": "BF, required equity and RP assume the villain calls.",
  "nash.inputsChanged": "The spot has changed. Recalculate Nash for the current conditions.",
  "calc.summary.considerCall": "Considering call",
  "calc.summary.considerPush": "Considering push",
  "calc.summary.allIn": "All-in",
  "calc.summary.assumedCall": "Assumed caller",
  "calc.summary.roleShort.push": "all-in",
  "calc.summary.roleShort.call": "calls",
  "calc.summary.roleShort.callQ": "call?",
  "calc.summary.villain": "Villain",
  "calc.summary.villainUnset": "Villain not set",
  "calc.summary.needVillain": "Choose one “Villain” to calculate the required equity.",
  "calc.summary.needStack": "Set your stack and the villain’s stack above 0 to calculate.",
  "calc.summary.aroundHtml": "<span>👥 Around <strong>{stacks}</strong> BB</span>",
  "calc.summary.bfLabel": "BF ⓘ",
  "calc.eq.approxNote": "With a manually entered call amount, or when no seat is the BB, this is an estimate based on the Bubble Factor.",
  "calc.eq.bountyNote.ko": "Includes bounties (KO). When you cover the villain, your required equity drops accordingly.",
  "calc.eq.bountyNote.pko": "Includes bounties (PKO). When you cover the villain, your required equity drops accordingly.",
  "calc.summary.reqLabel": "Req. eq ⓘ", // fable レビュー済: ピル幅優先の短縮形
  "calc.summary.rpLabel": "RP ⓘ",
  "calc.summary.verdict.call": "Assuming they shove {villain}% of hands, you can call with about <strong>{hero}%</strong> of hands",
  "calc.summary.verdict.callNone": "Assuming they shove {villain}% of hands, almost no hands can call",
  "calc.summary.verdict.push": "Assuming they call with {villain}% of hands, you can shove about <strong>{hero}%</strong> of hands",
  "calc.summary.verdict.pushNone": "Assuming they call with {villain}% of hands, almost no hands can shove",
  "calc.summary.verdict.link": "Hand chart ›",

  // ===== 警告 (calculator.ts) =====
  "calc.warn.depth.html": "⚠️ Effective {eff}BB: this is a call decision after an all-in, so the math still applies. But players who shove this deep usually have a narrow, strong range, so set the villain range tighter.",
  "calc.warn.depthPush.html": "⚠️ Effective {eff}BB: min-raises and limps are normal at this depth. Treat these numbers as a reference for shoving and getting called.",

  // ===== 用語解説モーダル (calculator.ts INFO_TEXTS) =====
  "info.icm.title": "ICM (Independent Chip Model)",
  "info.icm.body": `
      <p>A model that converts your tournament <strong>chips into the prize money they are worth</strong>.</p>
      <p>Prizes are fixed per finishing position, so doubling your chips does not double your prize.<br />
      Losing all your chips, however, locks in the payout for your finishing place. ICM puts a number on that asymmetry.</p>
      <p>ICM% is <code>your prize equity ÷ total prize pool</code>. E.g. 25% = on average you take home a quarter of the pool.</p>
      <p>This app uses the Malmuth-Harville method (finish probabilities proportional to stacks), the most common form of ICM.</p>
    `,
  "info.bf.title": "BF (Bubble Factor)",
  "info.bf.body": `
      <p><strong>“Prize equity lost when you lose ÷ prize equity gained when you win.”</strong> Measured for a two-player all-in for the effective stack.</p>
      <ul>
        <li><strong>1.00</strong>: loss and gain are equal (no ICM effect, e.g. heads-up)</li>
        <li><strong>1.20</strong>: the loss is 1.2× the gain. An even-money all-in needs 54.5%</li>
        <li><strong>1.50</strong>: the same spot needs 60%. Common around the bubble</li>
      </ul>
      <p>Definition: <code>BF = (now − if you lose) ÷ (if you win − now)</code>, all in ICM prize equity. This is the definition commonly used in ICM literature.</p>
      <p>※ In an even-money (1:1 odds) all-in, <code>required equity = BF ÷ (BF + 1)</code>.</p>
    `,
  "info.rp.title": "Risk Premium (RP)",
  "info.rp.body": `
      <p>The <strong>difference between the required equity under ICM and the chips-only required equity (cEV)</strong>: how much extra equity the prize structure demands.</p>
      <ul>
        <li>RP = 0%: decide on chips alone (no ICM effect)</li>
        <li>RP = +10%: a spot that needs 50% on chips alone needs 60%</li>
      </ul>
      <p>Its size depends on the spot. It grows around the bubble and for stacks sitting inside the seats in a satellite, and shrinks for the shortest stack, which has little to lose.</p>
      <p>Calculation: <code>RP = required equity under ICM − chips-only required equity</code></p>
      <p>In an even-money all-in: <code>RP = BF ÷ (BF + 1) − 50%</code></p>
    `,
  // ===== ナッシュ均衡 (nashUI.ts) =====
  "nash.err.needHV": "Choose one “You” and one “Villain”",
  "nash.err.needPayout": "Enter the payouts",
  "nash.err.sb": "Check the SB value",
  "nash.err.bb": "Check the BB value",
  "nash.err.ante": "Check the ante value",
  "nash.calculating": "Calculating…",
  "nash.notConverged": "Not converged",
  "nash.depthNote.html": "⚠ Effective <strong>{eff}BB</strong>: at this depth, min-raises and limps are normal options. This result only holds if your choice is limited to shove or fold; in real play you should shove fewer hands than shown.",
  "nash.depthOut.html": "⚠ Effective <strong>{eff}BB</strong> is too deep for push/fold. At this depth players open small, limp and 3-bet, and this app does not model those lines. Do not use the result below as a real-play decision.",
  "nash.depthOut.reveal": "Show the shove-or-fold reference anyway",
  "hand.pushDepth.caution.html": "⚠ Effective <strong>{eff}BB</strong>: min-raises and limps are normal at this depth. These shove hands are an upper bound for a shove-or-fold choice only.",
  "hand.pushDepth.out.html": "⚠ Effective <strong>{eff}BB</strong> is outside push/fold range (opens, limps and 3-bets are not modeled). Do not use these shove results as a real-play decision.",
  "nash.stats": "{n} hand types / {combos} combos (<strong>{pct}%</strong>)",
  "nash.matrixMissing": "⚠ HU equity matrix not generated (hu-equity-matrix.json). Run `npx tsx scripts/build-hu-matchups.mts`.",

  "info.req.title": "Required equity",
  "info.req.body": `
      <p>The <strong>minimum equity at which this call breaks even</strong>. If your hand’s equity is above it, call; below it, fold.</p>
      <ul>
        <li><strong>Chips only (cEV)</strong>: required equity from pot odds alone, ignoring ICM</li>
        <li><strong>Required (ICM)</strong>: required equity in prize equity — use this one in practice</li>
      </ul>
      <p>Calculation: <code>required equity = (if you fold − if you lose) ÷ (if you win − if you lose)</code><br />
      Everyone’s stacks after folding, calling and winning, and calling and losing are each converted to prize equity with ICM and compared.</p>
      <p>With a manually entered call amount, or when no seat is the BB, it falls back to the Bubble Factor estimate
      <code>(call × BF) ÷ (call × BF + net win)</code>.</p>
    `,

  // ===== 練習: 「📖 詳しい計算式」details 本体 (judge.ts, Phase B 抽出) =====
  // RP 当てモード
  "practice.rpDetails.body.html": `
        <h4>1. Bubble Factor (reference: symmetric-flip approximation)</h4>
        <p><code>BF = (now − lose) ÷ (win − now) = {bfNum} ÷ {bfDen} = {bf}</code></p>
        <h4>2. Required equity</h4>
        <ul>
          <li>cEV: <code>risk ÷ (risk + return) = {call} ÷ ({call} + {pot}) = {cev}%</code></li>
          <li>$EV (BF approx): <code>(risk × BF) ÷ (risk × BF + return) = {evBF} ÷ ({evBF} + {pot}) = {approx}%</code></li>
          <li>$EV (exact ICM): <code>(Efold − Elose) ÷ (Ewin − Elose) = {exactNum} ÷ {exactDen} = {exact}%</code></li>
        </ul>
        <h4>3. Risk Premium</h4>
        <p><code>RP = exact $EV − cEV = {exact}% − {cev}% = +{rp}%</code></p>
        <p style="font-size: 11px; color: var(--muted); margin: 4px 0 0;">
          BF approx: <strong>+{rpApprox}%</strong> / exact ICM: <strong style="color: var(--accent);">+{rp}%</strong> (used for the verdict)
        </p>
        <p style="font-size: 11px; color: var(--muted); margin: 4px 0 0;">
          ※ The larger the BF (closer to the bubble / more even stacks), the larger the RP. The BF approximation can differ from the exact value by a few % near the boundary.
        </p>
      `,

  // call/fold 判定モード
  "practice.cfDetails.sbDeadLine": `<li>SB dead blind: <code>{v}</code> BB <span style="color: var(--muted);">(SB folded → dead)</span></li>`,
  "practice.cfDetails.verdictCall": "Call (+EV)",
  "practice.cfDetails.verdictFold": "Fold (-EV)",
  "practice.cfDetails.body.html": `
        <h4>1. Pot composition (BB ante structure)</h4>
        <ul style="font-size: 12px; line-height: 1.5;">
          <li>You (BB) blind: <code>{bb}</code> BB <span style="color: var(--muted);">(already sunk)</span></li>
          <li>You (BB) ante: <code>{ante}</code> BB <span style="color: var(--muted);">(already sunk, BB pays all)</span></li>
          {sbDeadLine}
          <li>You (BB) still owe <strong>call</strong>: <code>{callFixed}</code> BB</li>
          <li>Villain ({villainPos}) match: <code>{villainMatch}</code> BB <span style="color: var(--muted);">(matched portion of the {villainStack} stack)</span></li>
          <li><strong>Total pot (at showdown): {pot} BB</strong></li>
        </ul>

        <h4>2. Decision (call vs fold · terminal stacks)</h4>
        <table style="width: 100%; font-size: 12px; border-collapse: collapse;">
          <tr><th style="text-align:left; padding: 4px;">Choice</th><th style="text-align:right; padding: 4px;">Final stack</th><th style="text-align:right; padding: 4px;">vs fold</th><th style="text-align:right; padding: 4px;">vs start</th></tr>
          <tr><td style="padding: 4px;">Fold</td><td style="text-align:right; padding: 4px;"><code>{stackFold}</code></td><td style="text-align:right; padding: 4px;"><code>±0</code></td><td style="text-align:right; padding: 4px; color: {netFoldCol};"><code>{netFoldSign}{netFold}</code></td></tr>
          <tr><td style="padding: 4px;">Call + win</td><td style="text-align:right; padding: 4px;"><code>{stackWin}</code></td><td style="text-align:right; padding: 4px; color: var(--good);"><code>{winVsFoldSign}{winVsFold}</code></td><td style="text-align:right; padding: 4px; color: {netWinCol};"><code>{netWinSign}{netWin}</code></td></tr>
          <tr><td style="padding: 4px;">Call + lose</td><td style="text-align:right; padding: 4px;"><code>{stackLose}</code></td><td style="text-align:right; padding: 4px; color: var(--bad);"><code>{loseVsFold}</code></td><td style="text-align:right; padding: 4px; color: var(--bad);"><code>{netLose}</code></td></tr>
        </table>
        <p style="font-size: 11px; color: var(--muted); margin: 6px 0 0;">
          📌 These three terminal stacks (fold / call+win / call+lose) feed straight into “3. ICM equity” below.<br>
          “Net profit from the start (hand start)” is <strong>{netWinSign}{netWin} BB</strong> (= final {stackWin} − start {heroStack}).
        </p>

        <h4>3. ICM equity ($ units · exact)</h4>
        <ul>
          <li>If fold: <code>{eqFold}</code></li>
          <li>If call + win: <code>{eqWin}</code> (vs fold {eqWinVsFoldSign}{eqWinVsFold})</li>
          <li>If call + lose: <code>{eqLose}</code> (vs fold {eqLoseVsFold})</li>
        </ul>
        <p style="font-size: 11px; color: var(--muted); margin: 4px 0 0;">
          ※ Each terminal stack from “2. Decision” run through ICM (Malmuth-Harville) as $ equity. Exact values, not via the BF approximation.
        </p>

        <h4>4. Reference: Bubble Factor approximation (symmetric flip of effective stacks)</h4>
        <p><code>BF = (now − lose) ÷ (win − now) = {bfNum} ÷ {bfDen} = {bf}</code></p>
        <p style="font-size: 11px; color: var(--muted); margin: 4px 0 0;">
          ※ BF is measured on a generic scenario — a symmetric flip of equal effective stacks — and is a separate calculation from the actual call’s fold/win/lose terminals (sections 2·3). Shown as a reference.
        </p>

        <h4>5. Required equity + Risk Premium</h4>
        <ul>
          <li>cEV: <code>risk ÷ (risk + return) = {call} ÷ ({call} + {potIfWin}) = {cev}%</code></li>
          <li>$EV (BF approx · linearized): <code>(risk × BF) ÷ (risk × BF + return) = ({call} × {bf2}) ÷ ({call} × {bf2} + {potIfWin}) = {approx}%</code></li>
          <li>$EV (exact ICM): <code>(Efold − Elose) ÷ (Ewin − Elose) = {exactNum} ÷ {exactDen} = {exact}%</code></li>
        </ul>
        <p style="font-size: 12px; margin: 6px 0;">
          <strong>BF approx: {approx}% / exact ICM: <span style="color: var(--accent);">{exact}%</span> (used for the verdict)</strong>
        </p>
        <ul>
          <li><strong>RP (exact ICM)</strong>: <code>exact $EV − cEV = {exact}% − {cev}% = {rpSign}{rp}%</code></li>
        </ul>
        <p style="font-size: 11px; color: var(--muted); margin: 4px 0 0;">
          ※ The BF approximation is linearized, so it can differ from the exact value by 1–2% near the boundary. The call/fold verdict always uses the exact ICM side ({exact}%).
        </p>

        <h4>6. Hand equity</h4>
        <p><code>{heroHand}</code> vs Top {villainCallRangePct}% range → <strong>{heroEq}%</strong></p>

        <h4>7. Verdict</h4>
        <p>
          hand equity <code>{heroEq}%</code>
          {verdictOp}
          required equity (exact ICM) <code>{exact}%</code>
          → <strong>{verdict}</strong>
        </p>
      `,

  // push 判定モード
  "practice.pushDetails.verdictPush": "Shove (+EV)",
  "practice.pushDetails.verdictFold": "Fold (-EV)",
  "practice.pushDetails.body.html": `
        <h4>1. Pot composition (on push→call, BB ante structure)</h4>
        <ul style="font-size: 12px; line-height: 1.5;">
          <li>You (SB) push (full stack): <code>{heroStack}</code> BB</li>
          <li>Villain (BB) ante: <code>{ante}</code> BB <span style="color: var(--muted);">(BB pays all, dead)</span></li>
          <li>matched (to the shorter stack): <code>{matched}</code> BB</li>
          <li><strong>Total pot (at showdown): {pot} BB</strong></li>
        </ul>

        <h4>2. Terminal stacks (4 endpoints of the push decision)</h4>
        <table style="width: 100%; font-size: 12px; border-collapse: collapse;">
          <tr><th style="text-align:left; padding: 4px;">Endpoint</th><th style="text-align:right; padding: 4px;">Final stack</th><th style="text-align:right; padding: 4px;">vs start</th></tr>
          <tr><td style="padding: 4px;">Fold (don’t push)</td><td style="text-align:right; padding: 4px;"><code>{stackFold}</code></td><td style="text-align:right; padding: 4px; color: {foldCol};"><code>{foldSign}{foldRel}</code></td></tr>
          <tr><td style="padding: 4px;">push → villain fold (steal)</td><td style="text-align:right; padding: 4px;"><code>{stackSteal}</code></td><td style="text-align:right; padding: 4px; color: {stealCol};"><code>{stealSign}{stealRel}</code></td></tr>
          <tr><td style="padding: 4px;">push → call → win</td><td style="text-align:right; padding: 4px;"><code>{stackWin}</code></td><td style="text-align:right; padding: 4px; color: var(--good);"><code>{winSign}{winRel}</code></td></tr>
          <tr><td style="padding: 4px;">push → call → lose</td><td style="text-align:right; padding: 4px;"><code>{stackLose}</code></td><td style="text-align:right; padding: 4px; color: var(--bad);"><code>{loseRel}</code></td></tr>
        </table>

        <h4>3. ICM equity ($ units · exact)</h4>
        <ul>
          <li>If fold: <code>{eqFold}</code></li>
          <li>push → villain fold (steal succeeds): <code>{eqSteal}</code></li>
          <li>push → call → win: <code>{eqWin}</code></li>
          <li>push → call → lose: <code>{eqLose}</code></li>
        </ul>

        <h4>4. Villain call rate · equity breakdown</h4>
        <ul>
          <li>Villain (BB) estimated call range: <code>Top {villainCallRangePct}%</code></li>
          <li>Call rate (combo-weighted) pCall: <code>{pCall}%</code> <span style="color: var(--muted);">(steal success = 1 − pCall = {stealPct}%)</span></li>
          <li>{heroHand} vs call range equity: <code>{eqVsCallRange}%</code></li>
        </ul>

        <h4>5. $EV of the push</h4>
        <p><code>evPush = (1−pCall)×Esteal + pCall×(eq×Ewin + (1−eq)×Elose)<br />
        = {oneMinusPCall}×{eqSteal} + {pCall3}×({eq3}×{eqWin} + {oneMinusEq}×{eqLose})<br />
        = {evPush}</code></p>
        <p><code>evFold = {evFold}</code></p>

        <h4>6. Verdict</h4>
        <p>
          push $EV <code>{evPush}</code>
          {verdictOp}
          fold $EV <code>{evFold}</code>
          → <strong>{verdict}</strong>
        </p>
      `,

  // ===== 規約モーダル: EN モード時のみ表示する注記 (guide.ts, Phase B) =====
  "legal.enOnlyNote": "The full legally binding terms below are currently in Japanese.",
  "legal.enSummary.title": "Summary (English)",
  "legal.enSummary.body.html": "<ul><li><strong>Offline &amp; Private:</strong> Your stacks, payouts, bounties, and saved spots stay on your device only.</li><li><strong>Minimal Data:</strong> RevenueCat is used only for Pro purchase status, Restore Purchases, and anonymous, non-identifying paywall impression counts (not linked to you, no ad tracking, no IDFA).</li><li><strong>One-Time Pro:</strong> Non-consumable Apple IAP with no subscription. Use “Restore purchases” anytime; refunds follow Apple’s policy (reportaproblem.apple.com).</li><li><strong>Reference Only:</strong> Study calculator, not real-money gambling. Final table decisions remain your responsibility.</li></ul>",
  "legal.title": "📄 Terms & Privacy Policy",

  // ===== ペイウォール (freemium ゲート, paywall.ts) =====
  "paywall.title": "🔓 Recreate your own table",
  "paywall.lead": "With Pro, recreate your exact table and analyze it.",
  "paywall.trigger.players.title": "🔓 Recreate real 5–9 player tables",
  "paywall.trigger.players.lead": "Enter every stack and payout at your final table to calculate exact ICM equity and ranges.",
  "paywall.trigger.payouts.title": "🔓 Calculate ICM with exact payouts",
  "paywall.trigger.payouts.lead": "Enter your tournament’s exact payout structure even on 5–9 player tables.",
  "paywall.trigger.bounty.title": "🔓 Calculate KO / PKO with your bounties",
  "paywall.trigger.bounty.lead": "Enter each player’s bounty to update required equity, hand charts, BF and Nash instantly.",
  "paywall.trigger.save.title": "🔓 Save favorite spots & payout structures",
  "paywall.trigger.save.lead": "Store regular tournament payouts and key final-table spots to reload them in one tap.",
  "paywall.trigger.header.title": "🔓 Unlock full 9-max & PKO analysis",
  "paywall.trigger.header.lead": "One-time Pro unlocks 5–9 player editing, custom KO/PKO bounties, and saved spots & payouts.",
  "paywall.trigger.guide.title": "🔓 Upgrade to Pro / Restore purchases",
  "paywall.trigger.guide.lead": "Pay once for full 5–9 player editing, custom KO/PKO bounties, and saved spots forever.",
  "paywall.compare.aria": "Examples of how Pro calculations change decisions",
  "paywall.compare.pko.label": "Example 1 · 6-max FT PKO (covering villain)",
  "paywall.compare.pko.before": "No PKO 47.6%",
  "paywall.compare.pko.after": "With PKO 34.7%",
  "paywall.compare.pko.delta": "−12.9pt",
  "paywall.compare.bubble9.label": "Example 2 · 9-max bubble (2nd vs chip leader)",
  "paywall.compare.bubble9.before": "Chips 46.5%",
  "paywall.compare.bubble9.after": "ICM 62.1%",
  "paywall.compare.bubble9.delta": "+15.6pt",
  "paywall.feature.editStacks": "Edit tables with 5+ players freely (stacks and payouts)",
  "paywall.feature.replay": "Check required equity, hand charts and Nash with your own numbers, up to 9 players",
  "paywall.feature.save": "Save spots and payouts and reload them anytime",
  "paywall.feature.bounty": "Required equity, hand charts and Nash with bounties (KO / PKO)",
  "paywall.roi": "Save just one tournament buy-in spot and Pro pays for itself.",
  "paywall.price": "Price: {price}",
  "paywall.oneTimeNote": "One-time purchase · No subscription (yours forever)",
  "paywall.cta.upgrade": "Upgrade to Pro",
  "paywall.cta.upgradeWithPrice": "Unlock Pro — {price} (One-Time)",
  "paywall.cta.restore": "Restore purchases",
  "paywall.legalLink": "📄 Terms & Privacy Policy",
  "paywall.web.note": "This feature is available in the app version.",
  "paywall.close.aria": "Close",
  "paywall.comingSoon": "Coming soon",
  "paywall.lock.title": "Pro feature",
  "paywall.purchase.success": "Upgraded to Pro",
  "paywall.restore.success": "Purchases restored",
  "paywall.restore.notFound": "No purchases found to restore",
  "paywall.error": "Something went wrong. Please try again later",
};
