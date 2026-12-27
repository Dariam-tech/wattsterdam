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
| Double energy tax fix for home batteries | From 1 Jan 2027 suppliers may leave out energy tax on power only stored and sent back; voluntary; smart meter data; EVs not covered | battery guide, llms.txt | Rijksoverheid news 7 Dec 2026 | 2026-12-07 | 2027-02 (which suppliers apply it) | OK |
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

## Household and model assumptions (changes need Business Owner approval)

| Figure | Value | Used in | Source | Checked | Recheck | Status |
|---|---|---|---|---|---|---|
| All-in electricity price | €0.30/kWh (was €0.26 until 25 Dec 2026); range €0.28–€0.33 | house builder (RATE), exact calculator default and the "e.g. 0.30" examples in its hints and field messages (`tools/solar-battery/index.html`, `assets/calc2027.js`), homepage coin, battery-trading and terugleverkosten guides | median of 12 published 1-year fixed offers from 1 Jan 2027, incl. VAT and 2027 energy tax (comparison sites: Wattig.nl tarieven 2027, cross-checked on Gaslicht.com); Research & Data, #42 | 2026-12-25 | 2027-01-25 (monthly) | OK |
| Gas price | €1.45/m³ + €370/yr fixed | house builder | assumption | 2026-11-24 | 2027-02 | OK |
| Typical use per home type | apartment 2,000 / terraced 2,800 / detached 3,600 kWh; gas 900 / 1,200 / 1,900 m³ | house builder | Nibud/CBS via ANWB, rounded | 2026-11-24 | 2027-06 | OK |
| Household use by size | 1: 1,640; 2: 2,550; 3: 3,080; 4: 3,600; 5+: 3,980 kWh | exact calculator, guides | Nibud/CBS via ANWB | 2026-11-14 | 2027-06 | OK |
| Panel yield | 350 kWh/yr per 400 Wp panel | house builder | ANWB (0.88 kWh/Wp) | 2026-11-14 | 2027-06 | OK |
| Direct solar use | min(30% of production, 50% of base use) | house builder | assumption | 2026-11-24 | — | OK |
| Panels cap per home type | apartment 8 / terraced 12 / detached 20 | house builder | assumption | 2026-12-02 | — | OK |
| Home battery | 10 kWh, up to 600 kWh/yr delivered, €3,300–€7,000, 90% round trip, 6,000 cycles | house builder, battery guide | assumption; prices from comparison sites | 2026-12-02 | 2027-03 | OK |
| Trading price gap after losses | ~€0.08/kWh normal day, ~€0.02 winter | battery guide | Energievergelijk (Jul 2025–Jun 2026) | 2026-11-25 | 2027-06 | OK |

## Baselines QA checks against

Since #42 (reference price €0.30/kWh, 25 Dec 2026): terraced default 2,360 / 2,620 (+€260); apartment (button, 8 panels) 1,860 / 2,020 (+€160); detached (button, 10 panels) 3,470 / 3,880 (+€400); terraced + battery 2,290 / 2,460 (+€170); tiles (terraced) battery €160/yr 20–43 yrs, heat pump €370/yr, e-boiler €30/yr, car +€510/yr; exact calculator example (2,200 / 2,700 kWh) +€346 (9 ct: +€319); 3,000 / 2,700 kWh +€446.

Previous (history only, €0.26/kWh, from #44 until #42): terraced default 2,360 / 2,590 (+€230); apartment (button, 8 panels) 1,860 / 2,010 (+€150); detached (button, 10 panels) 3,470 / 3,820 (+€350); terraced + battery 2,290 / 2,440 (+€150); exact calculator example (2,200 / 2,700 kWh) +€302; 3,000 / 2,700 kWh +€382.

## Missing

- `assets/profile-e1b-ami.json` (public MFFBAS E1B AMI profile) — needed to switch on the detailed battery simulation.
