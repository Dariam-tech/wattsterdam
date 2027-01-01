# Regression checks

Every mistake that reached the live site, turned into a check. Owner: QA. Run all of them on every PR.

| # | Added | Came from | Page | Check |
|---|---|---|---|---|
| 1 | 2026-12-07 | PR #20 → #21 | `/guides/home-battery-trading/` and anything about batteries | When a rule changes, every sentence, picture label, title, FAQ answer and `llms.txt` line on the topic agrees with the new rule. No leftover "not yet" / "you lose" wording that contradicts it. Search the whole repo for the old claim. |
| 2 | 2026-12-07 | PR #20 → #21 | all guides | Pictures and SVG text are checked like body text: their claims match the current page. |
| 3 | 2026-12-25 | #24 | all guides with a worked example | The rows of a worked example, as shown, add up to the total shown, or the page says the amounts are rounded (and by how much they can differ). |
| 4 | 2026-12-25 | #24 | all guides | Every comparison sentence ("cancels almost all of X", "roughly half", "most of") is true for the numbers shown on the page. Re-check these whenever a number they depend on changes. |
| 5 | 2027-01-01 | #58 / PR #68 | `/tools/solar-battery/` result explanation, and any text built by a script | When wording changes because a date passes, also search the text strings in `assets/*.js` (grep with `--include=*.js`) and read the rendered result with JavaScript on, not only the HTML. |
