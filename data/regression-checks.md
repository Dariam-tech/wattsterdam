# Regression checks

Every mistake that reached the live site, turned into a check. Owner: QA. Run all of them on every PR.

| # | Added | Came from | Page | Check |
|---|---|---|---|---|
| 1 | 2026-12-07 | PR #20 → #21 | `/guides/home-battery-trading/` and anything about batteries | When a rule changes, every sentence, picture label, title, FAQ answer and `llms.txt` line on the topic agrees with the new rule. No leftover "not yet" / "you lose" wording that contradicts it. Search the whole repo for the old claim. |
| 2 | 2026-12-07 | PR #20 → #21 | all guides | Pictures and SVG text are checked like body text: their claims match the current page. |
