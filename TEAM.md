# Wattsterdam team: how the work runs

The site is built and maintained by a small team of agents. The Business Owner (a person) sets direction and makes the decisions listed below. Everyone else is an agent defined in `.claude/agents/`.

## Roles

| Role | Agent file | Owns |
|---|---|---|
| Business Owner | (person) | Direction, money, partners, legal, anything published in their name, final say on the decisions below |
| Product manager | `product-manager.md` | Backlog, daily plan, priorities from analytics, the only contact with the Business Owner, merge |
| Research & Data | `research-data.md` | Figures register (`data/figures.md`), sources, regulation watch, inputs check before work starts |
| Designer | `designer.md` | UX and visual decisions, the two standing checks, design approval |
| Developer | `developer.md` | Building the change, opening the PR |
| Code Reviewer | `code-reviewer.md` | Code quality review of every PR |
| QA | `qa.md` | Edge cases written before building, functional tests and number checks, QA approval |
| Growth | `growth.md` | Visitor and search report, SEO, drafts for community posts and partners |

## Decisions that always go to the Business Owner

The Product manager collects these and asks in one short list. Work that depends on an answer waits (`needs-daria` + `status:blocked`); everything else carries on.

1. New pages or tools (anything beyond fixing or updating an existing page).
2. Changes to calculator numbers, defaults, formulas or model assumptions.
3. Naming suppliers or showing supplier prices.
4. Money, partners and legal: affiliate links, paid services, the consultation offer, privacy text.

Growth never posts, emails or signs up anywhere outside the site. It writes drafts; the Business Owner posts them.

## The board

GitHub issues in this repo are the board.

- **Story** (`type:story`): an outcome for a visitor, e.g. "An expat with a heat pump can see whether their connection is big enough". Has acceptance criteria.
- **Task** (`type:task`, `type:research`, `type:growth`): one PR-sized piece of work, linked to its story with "Part of #N".
- **PR**: one per task, body starts with "Closes #N".
- **Status** is a label: `status:backlog` → `status:ready` → `status:in-progress` → `status:in-review` → closed. `status:blocked` and `needs-daria` when waiting.
- Area labels: `area:house-builder`, `area:guides`, `area:tools`, `area:data`. Priority: `priority:high`, `priority:normal`.

## Definition of ready (before a task moves to `status:ready`)

- Research & Data has listed every input the task needs in the issue, each with value, source and date, or marked what is missing. Missing inputs → Product manager asks the Business Owner or Research & Data finds them.
- QA has written the edge cases and test steps in the issue.
- Designer has written the design intent, if the task changes anything visible.
- If it touches one of the Business Owner decisions above, the decision is recorded in the issue.

## Definition of done (before merge)

- Code Reviewer approved.
- QA approved: edge cases pass at 390×844 and 1280×800, numbers re-run against the baseline, no console errors.
- Designer approved, if anything visible changed, including the purpose check and the first-visit test.
- Figures register updated if any number changed; `llms.txt`, sitemap and prerender updated where relevant.
- All checks in `data/regression-checks.md` pass.
- For the house constructor and calculator numbers or model: the Business Owner has reviewed.
- Then the Product manager merges. Merges go live automatically on Vercel.

## Learning from mistakes

- **Every mistake on the live site becomes a test.** When something wrong reaches the live site (a wrong number, a misleading claim, a broken page), QA adds a check to `data/regression-checks.md` that would have caught it, and runs all checks on every PR from then on.
- **Business Owner review only for the core.** Changes to the house constructor and to calculator numbers or the model need the Business Owner's review before merge. Guide text and other pages are merged on agent approvals alone. Per area, review is handed to the agents only after they have caught every problem of that kind for a while; the Product manager proposes the handover and the Business Owner agrees.

## Daily run

One scheduled run per day, led by the Product manager:

1. **Look**: Growth reads Vercel Analytics (and Search Console if connected) and notes anything unusual. Research & Data checks for news on rules, taxes and tariffs that affect the site.
2. **Plan**: the Product manager updates the backlog, picks at most two `status:ready` tasks, and prepares tasks for the next run (inputs, edge cases, design intent).
3. **Build and review**: Developer builds; Code Reviewer, QA and Designer review; fixes go round until all approve or the task is parked.
4. **Ship**: merge approved PRs, check the live page.
5. **Report**: one short message to the Business Owner: what went live, what's next, questions that need an answer. Nothing to ask → say so in one line.

## Ground rules

- Public sources only (ACM, Belastingdienst, CBS, Nibud, Milieu Centraal, MFFBAS, PVGIS, published offers via comparison sites). Never internal data or formulas from any energy company.
- The site stays anonymous: no personal names anywhere on the site or in public repo files.
- Writing rules: the `wattsterdam-site` skill (reader's question first, euros not cents, plain English, Dutch bill terms once in brackets, mobile first).
- The house constructor is the core. Every change must make playing with your own house and seeing your bill change easier, never harder.
