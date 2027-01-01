# Figures register

Every number the site uses. Owner: Research & Data. Changing a calculator number or assumption needs the Business Owner's approval (see `TEAM.md`).

Status: OK, STALE (past recheck date), MISSING.

## Taxes and rules

| Figure | Value | Used in | Source | Checked | Recheck | Status |
|---|---|---|---|---|---|---|
| Energy tax electricity 2027 | €0.0880/kWh excl. VAT = €0.1065 incl. | bill guide, battery guide, contracts guide, exact calculator | Fiscale sleuteltabel Belastingplan 2027 (corrected) | 2026-12-07 | 2027-09 (Prinsjesdag) | OK |
| Energy tax electricity 2026 | €0.111/kWh incl. VAT | bill guide | Belastingdienst tarieven 2026 | 2026-11-14 | — | OK |
| Tax credit (vermindering energiebelasting) 2027 | €519.58 excl. VAT = €628.69 incl. | bill guide | Rijksoverheid | 2026-11-14 | 2027-09 | OK |
| Feed-in payment 2026 (surplus) | €0.10/kWh, paid without VAT; published range on 2026 fixed contracts €0.089–€0.141; ACM publishes no average; until 31 Dec 2026 the payment only has to be "reasonable" | house builder (PAY26), exact calculator default (feedin-2026) | suppliers' published 2026 tariff sheets (Modelcontract), ACM ConsuWijzer; Research & Data, #42 | 2026-12-25 | — (2026 closed) | OK |
| Feed-in payment minimum from 2027 | ≥ 50% of supply price excl. energy tax and VAT, until 1 Jan 2030 | exact calculator, terugleverkosten guide | ACM ConsuWijzer | 2026-11-14 | 2027-06 | OK |
| Double energy tax fix for home batteries | From 1 Jan 2027 suppliers may leave out energy tax on power only stored and sent back; voluntary; for example smart meter data; no fixed metering requirements, suppliers may ask for an extra meter; EVs not covered | battery guide, llms.txt | Rijksoverheid news 7 Dec 2026; Solar Magazine 10 Dec 2026 (VEH warning on meter requirements) | 2026-12-07 | 2027-02 (which suppliers apply it) | OK |
| Time-dependent grid tariffs | Planned from 2029, decision early 2027 | battery guide | ACM | 2026-11-25 | 2027-03 | OK |

## Grid and supplier costs

| Figure | Value | Used in | Source | Checked | Recheck | Status |
|---|---|---|---|---|---|---|
| Grid costs electricity 2027, standard ≤3x25A, incl. VAT | Enexis €550.16, Stedin €556.86, Liander €582.45 per year (final; same as the proposals) | bill guide | operators' 2027 tariff sheets: Liander "Jaarlijkse netwerkkosten stroom 2027" v2027.1.0; Stedin "Elektriciteit tarieven 2027 kleinverbruik"; Enexis "Maandelijkse netwerkkosten elektriciteit" (2027); ACM tariff decisions 13 Nov 2026 (published 27 Nov) | 2026-12-25 | 2027-11 (2028 tariffs) | OK |
| Average grid cost increase 2027 | +€89/yr electricity, +€52/yr gas | llms.txt | ACM | 2026-12-07 | 2027-11 | OK |
| Supplier fixed fee electricity | €5–€11/month | bill guide | 2026 offers via comparison sites | 2026-11-14 | 2027-02 | OK |
| Terugleverkosten 2026 | €0.11–€0.18/kWh | terugleverkosten guide, exact calculator default €0.11 | Energievergelijk | 2026-11-14 | — | OK |
| Terugleverkosten 2027 | mostly €0.042–€0.074/kWh incl. VAT; default €0.055 | terugleverkosten guide, contracts guide, exact calculator | Zonnesaldo, Energievergelijk | 2026-11-13 | 2027-01 | OK |
| Cheap-hours contract example | €0.3113 cheap / €0.3972 other / €0.3302 1-yr fixed, incl. tax | contracts guide | Selectra (Dec 2026) | 2026-12-07 | 2027-03 | OK |
| Time-of-use hours, Contract A | cheap 10:00–17:00 and 22:00–05:00 every day, all year; dear 05:00–10:00 and 17:00–22:00 | contracts guide (table, FAQ JSON-LD), llms.txt | Selectra, cheap-hours contracts compared (8 Oct 2026) | 2026-10-08 (source date; added to register 2026-12-30, #56) | 2027-03 | OK |
| Time-of-use hours, Contract B | cheap 10:00–17:00 and 22:00–07:00; dear 07:00–10:00 and 17:00–22:00 | contracts guide | Selectra, cheap-hours contracts compared (8 Oct 2026) | 2026-10-08 (source date; added to register 2026-12-30, #56) | 2027-03 | OK |
| Time-of-use hours, Contract C | hours change on 1 April and 1 October; winter cheap 01:00–06:00 and 12:00–16:00, dear 16:00–01:00 (winter hours valid until 31 Mar 2027) | contracts guide, llms.txt ("change their hours twice a year") | Selectra, cheap-hours contracts compared (8 Oct 2026) | 2026-10-08 (source date; added to register 2026-12-30, #56) | 2027-03 (before the 1 April change) | OK |
| Time-of-use break-even, October 2026 offers | about 53% of use in cheap hours | contracts guide (text, FAQ JSON-LD), llms.txt | Selectra, cheap-hours contracts compared (8 Oct 2026) | 2026-10-08 (source date; added to register 2026-12-30, #56) | 2027-03 | OK |

## Household and model assumptions (changes need Business Owner approval)

| Figure | Value | Used in | Source | Checked | Recheck | Status |
|---|---|---|---|---|---|---|
| All-in electricity price | €0.30/kWh (was €0.26 until 25 Dec 2026); range €0.28–€0.33 | homepage `index.html` (RATE, coin, How-we-calculate table, €260/€346 text), exact calculator (`tools/solar-battery/index.html`, `assets/calc2027.js`), `guides/terugleverkosten/`, `guides/home-battery-trading/`, `llms.txt`; sources `src/house-builder/` (RATE) and `src/guide-pictures/pics.py`. Full list: see "Where the €0.30 appears" below the table | median of 12 published 1-year fixed offers from 1 Jan 2027, incl. VAT and 2027 energy tax (comparison sites: Wattig.nl tarieven 2027, cross-checked on Gaslicht.com); Research & Data, #42 | 2026-12-25 | 2027-01-25 (monthly) | OK |
| Gas price | €1.45/m³ + €370/yr fixed | house builder | assumption | 2026-11-24 | 2027-02 | OK |
| Typical use per home type | apartment 2,000 / terraced 2,800 / detached 3,600 kWh; gas 900 / 1,200 / 1,900 m³ | house builder | Nibud/CBS via ANWB, rounded | 2026-11-24 | 2027-06 | OK |
| Household use by size | 1: 1,640; 2: 2,550; 3: 3,080; 4: 3,600; 5+: 3,980 kWh | exact calculator, guides | Nibud/CBS via ANWB | 2026-11-14 | 2027-06 | OK |
| Panel yield | 350 kWh/yr per 400 Wp panel | house builder | ANWB (0.88 kWh/Wp) | 2026-11-14 | 2027-06 | OK |
| Direct solar use | min(30% of production, 50% of base use) | house builder | assumption | 2026-11-24 | — | OK |
| Panels cap per home type | apartment 8 / terraced 12 / detached 20 | house builder | assumption | 2026-12-02 | — | OK |
| Home battery | 10 kWh, up to 600 kWh/yr delivered, €3,300–€7,000, 90% round trip, 6,000 cycles | house builder, battery guide | assumption; prices from comparison sites | 2026-12-02 | 2027-03 | OK |
| Trading price gap after losses | ~€0.08/kWh normal day, ~€0.02 winter | battery guide | Energievergelijk (Jul 2025–Jun 2026) | 2026-11-25 | 2027-06 | OK |

**Where the €0.30 appears** (all-in price row; checked on #59, 29 Dec 2026). At each price change, work through all three groups:

- **Edit by hand: the price itself**
  - `index.html`: `var RATE = 0.30` and its comment above it; coin "30¢" / "about 30 cents" (Why does my bill go up?); How-we-calculate table row "€0.30, including tax".
  - `assets/calc2027.js`: default `readRate('rate', 0.30)`; the two "e.g. 0.30" field messages (examples, may stay for a small change).
  - `tools/solar-battery/index.html`: input `value="0.30"` (must match the calc2027.js default); "e.g. 0.30 for 30 cents" hint; "Default: €0.30" hint; FAQ JSON-LD "€0.30"; worked example "about €0.30"; fine print "at €0.30/kWh all-in".
  - `guides/terugleverkosten/index.html`: "about €0.30" (Saldering has ended; Use more of your own solar power).
  - `guides/home-battery-trading/index.html`: "about 30 cents" (NOM list item and verdict paragraph, twice there); picture text "about 30¢" (inline SVG).
  - `llms.txt`: homepage line "EUR 0.30 … EUR 0.28-0.33", calculator line "EUR 0.30/kWh", battery-trading line "about EUR 0.30/kWh".
  - `src/house-builder/Main.dc.html` and `src/house-builder/template2.html`: `var RATE = 0.30` (not served; keep in step). RATE is a literal in 3 files: one edit does not update the others.
- **Follows RATE or the rate field automatically**
  - `index.html` and both `src/house-builder/` files: `PAY = 0.5 * (RATE / 1.21 - 0.088)` and the bill formulas `e26`, `e27`.
  - `index.html` prerender block (bills, "+€260", tiles, aria-labels): contains no literal €0.30, but its numbers come from RATE. Rerun `python3 src/prerender/prerender.py` after a change; never hand-edit.
  - Calculator results (`calc2027.js` fills `#feedin-min` and `#extra` from the rate field). Their static HTML fallbacks "€0.080" and "+€346" are hand-written.
- **Hand-written numbers worked out from the price** (recompute; they do not contain "0.30")
  - `index.html`: meta description and JSON-LD "about €260"/"€346"; visible answer and FAQ €260/€346; battery "about €160 a year … 20 to 43 years".
  - `tools/solar-battery/index.html`: JSON-LD "about €0.08", €346/€319; worked example €346/€319, "about €0.08 … about €10 more", "€484 + €10 − €148"; table +€248/+€233, +€346/+€319, +€178/+€143, +€525/+€475; fallbacks "€0.080" and "+€346".
  - `llms.txt`: EUR 260, EUR 2,360 / 2,620, EUR 160, "20 to 43 years", "about EUR 0.080/kWh", EUR 346.
  - This file: "Baselines QA checks against".

**Known stale sources:** none. Fixed 30 Dec 2026 (#61): the house-builder fine print in `src/house-builder/Main.dc.html` and `src/house-builder/template2.html` now says "€0.30 per unit", and `src/guide-pictures/pics.py` says "about 30¢" and uses the live tax-picture title and label, so rerunning it reproduces the live battery-trading pictures.

Not this price: "about €0.26" in `guides/read-your-energy-bill/` (the sample bill's own per-kWh rate); the €0.33 "normal fixed" example in `guides/energy-contracts/` and `llms.txt` (contracts guide line; cheap-hours contract example row, Selectra); the €0.08–€0.09 feed-in payments and €0.08 price gaps in the guides (other sources); `0.3` geometry in `src/house-builder/gen.py`.

## Baselines QA checks against

Since #42 (reference price €0.30/kWh, 25 Dec 2026): terraced default 2,360 / 2,620 (+€260); apartment (button, 8 panels) 1,860 / 2,020 (+€160); detached (button, 10 panels) 3,470 / 3,880 (+€400); terraced + battery 2,290 / 2,460 (+€170); tiles (terraced) battery €160/yr 20–43 yrs, heat pump €370/yr, e-boiler €30/yr, car +€510/yr; exact calculator example (2,200 / 2,700 kWh) +€346 (9 ct: +€319); 3,000 / 2,700 kWh +€446.

Previous (history only, €0.26/kWh, from #44 until #42): terraced default 2,360 / 2,590 (+€230); apartment (button, 8 panels) 1,860 / 2,010 (+€150); detached (button, 10 panels) 3,470 / 3,820 (+€350); terraced + battery 2,290 / 2,440 (+€150); exact calculator example (2,200 / 2,700 kWh) +€302; 3,000 / 2,700 kWh +€382.

## Missing

- `assets/profile-e1b-ami.json` (public MFFBAS E1B AMI profile) — needed to switch on the detailed battery simulation.
