# Turning wind off and gas on — what it cost GB, where, and the one change that would cut it most

_Published live (2026-12-06), at `forming`. Piece 1 of the [UK energy series](/open/NOTES-uk-energy-series), short term (to 2030). The question: what did turning wind off and gas on cost Great Britain in the last full year, where did it happen, and which single change would cut it most? This note is the starting point for its six-hat run; it moves only if the run's critic passes a revision._

_Moved on 2026-12-06 by a [six-hat run](/world-computer?run=run-003): the single-winner answer is replaced by a conditional ranking tagged by boundary, with caveats on cost units and periods, and the boundary split is held back until NESO's 2025/26 constraint data is read._

---

## What is known (read first-hand)

From NESO, _Outturn Balancing Costs: 2025/26_ (13 November 2026, [pdf](https://www.neso.energy/document/390086/download)):

- **Cost.** Thermal constraints cost **£2.0bn** in 2025/26, 65% of £3.1bn total balancing costs, up £250m (15%) on the year, across **15.4 TWh** of actions. The report calls the 15.4 TWh "actions to manage thermal constraints" but gives no explicit definition. Its wording, and the prior year's note that the figure includes replacement actions, suggest it most likely counts both turn-down and replacement ([2025/26](https://www.neso.energy/document/390086/download), [prior year](https://www.neso.energy/document/362561/download)). The resulting £2.0bn ÷ 15.4 TWh, about £130/MWh, is therefore a cost per MWh of action, not per MWh of wind saved. Rankings built on it could be out by up to roughly double.
- **What the money bought.** Of the constraint cost linked to turning wind down, **75% is replacement energy** ("most often provided by gas-fired generation"), 9% the operational cost of turning down, 16% subsidy recovery. These are shares of the wind-linked part only, not of the whole £2.0bn, and the 75% is a share of cost, not of volume. The report gives no gas percentage ([pdf](https://www.neso.energy/document/390086/download)).
- **Where.** The binding boundaries are named: **B6** (Scotland–England) averaged 55–71% of its transfer capability month by month; **B4/5** (inside Scotland) 47–67%; **EC5** (East Anglia) 69–100%. These show how heavily each boundary was used. They are not shares of cost or volume, and the averaging window is not stated.
- **Trend.** Unconstrained wind output rose 17% on the year. In calendar 2025, 9.62% of renewable generation was redispatched; thermal constraints are over 99% of redispatch actions and wind is 95% of those. The redispatch figures cover calendar 2025, while the cost and volume figures cover 2025/26, so the two should not be combined without care.
- **A single day.** 12 March 2026: £21.4m across 114.9 GWh of actions. That is about £186/MWh, compared with about £130/MWh for the year, on the same per-action basis.

From NESO, _2026 Thermal Constraints Update_ (11 November 2026, [pdf](https://www.neso.energy/document/390091/download)):

- Constraint costs are projected to **peak at £6.8bn–£7.7bn in 2030**. This is the range across three net zero pathways. It rests on FES 2025 assumptions: Connections Reform amendments, gas prices 27% higher than FES 2024 for 2027–30, slower offshore wind, higher demand and the tCSNP2 Refresh reinforcements. No boundary-level split for 2030 was found ([pdf](https://www.neso.energy/document/390091/download)).
- Balancing reaches a typical household as £41 a year, 4.3% of its electricity bill. This covers all balancing costs, not constraints alone.
- "The objective is lower consumer costs, not simply lower constraint costs."

## What is not known yet

- The **split by region**: how much of the £2.0bn and the 15.4 TWh sits behind B6 and B4/5 against EC5 and elsewhere. The often-quoted "98% of curtailed volume is Scotland" is **not confirmed** in either NESO report. NESO's [Thermal Constraint Costs](https://www.neso.energy/data-portal/thermal-constraint-costs) dataset has a 2025/26 file covering "a number of significant constraint boundaries". Its [Constraint Breakdown](https://www.neso.energy/data-portal/constraint-breakdown) dataset has a [2025/26 CSV](https://api.neso.energy/dataset/fb56b46e-cef3-4eb8-9294-0ca19769b7eb/resource/6afe1c2b-6d70-4e76-8e74-0952b0a2beab/download/constraint-breakdown-2025-2026.csv). The run located both but could not open them. It is therefore unknown whether they hold B6, B4/5 or EC5 rows, or separate £ and MWh columns.
- Whether the binding limit is the line rating itself or outages for works (the capability figures say the boundaries ran well below their rating; why is not stated here).
- What each candidate change below would actually cut, in £ and TWh, and by when. No source so far gives the effect or the delivery cost of any option, so only gross cost is known and net benefit cannot be ranked.

## Candidate single changes, not yet weighed

1. **More boundary capacity sooner** — the planned Scotland–England links, and running existing lines nearer their rating (dynamic ratings, fewer outages).
   - Risks:
     - B6 binds only in some hours, so extra capacity is worth less per MWh than the average implies.
     - The 2030 projection already assumes reinforcements arrive, so slippage raises cost whichever option is chosen.
     - Building the links needs more outages, so cost may rise during delivery.
     - Dynamic ratings add reliability risk.
     - Freed capacity may simply be filled by new wind.
   - Alternative: treat "use existing lines more fully" as its own option, using an outage-and-rating schedule tied to the wind forecast. Works would go into weeks forecast to be calm, and outages in windy weeks would be priced as exceptions. Weather-based ratings would apply on B6 and B4/5. A weekly figure for capability lost to outages would be published for each boundary.
2. **Use the power where it is stranded** — storage or flexible demand north of the boundary, so wind is used rather than turned down.
   - Risks:
     - Storage saves only when the boundary binds.
     - In long windy spells, a store sized in hours fills early.
     - Round-trip losses must be bought back.
     - A store on the wrong side of a boundary (south of B4/5 but north of B6) cannot relieve it.
   - Alternative: contract flexible demand behind a binding boundary at a single national price per MWh absorbed. Eligibility would depend on location, tagged by zone (north of B4/5, between B4/5 and B6, behind EC5).
3. **Locational prices** — let the wholesale price differ by zone so generation and demand respond to where the wires bind.
   - Risks:
     - It may shift cost into wholesale bills or network charges rather than cut it.
     - It creates losers who may raise the cost of capital.
     - It would change siting and bidding, so savings estimated for the other options would no longer hold.
     - Whether it could act before 2030 is unchecked. An [LCP Delta report (March 2026)](https://insights.lcp.com/rs/032-PAO-331/images/LCP-Delta-Reformed-National-Pricing-Measures-on-GB-Grid-Constraint-Costs-March-2026.pdf) is titled around "reformed national pricing".
   - Alternative: publish per-zone clearing prices from the binding-hour offers (see 2 and 4) as a signal, with no change to the wholesale price.
4. **Cheaper replacement** — the replacement side is 75% of the cost; buy it from storage or demand turn-down in the south rather than gas.
   - Risks:
     - The replacement market is thin, so later MWh cost more than the average.
     - Part of the apparent saving is a gas-price effect, so it should be tested at a flat gas price.
     - Southern resources behind EC5 may sit on the wrong side of that boundary.
   - Alternative: run one binding-hour offer, open to any flexible load. It would pay northern load to absorb wind and pay southern or EC5-side load to cut demand. It would be tendered by zone, with a cap set from that zone's binding-hour history, so a zone with no bids shows zero.
5. **Change how constrained-off wind is paid** — the subsidy-recovery share (16%).
   - Risks:
     - Changing existing terms could be read as retrospective, raising the cost of capital that consumers pay.
     - New rules would change bidding, so past turn-down prices are weak evidence.
   - Alternative: apply a published constraint signal only to new connections and future contract rounds.

## How the options will be compared

The run's job is no longer to name one winner. It is to give a **conditional ranking**, using one unit for every option: TWh of wind turn-down avoided in hours when a named boundary binds, tagged B6, B4/5 or EC5. An option earns credit only in hours when unconstrained wind behind that boundary exceeds its capability. This stops calm-hour headroom, or new wind filling freed space, from counting as a saving.

**The trigger for the ranking is outage versus rating.**
- If outages dominate, recovering existing capability leads.
- If the line rating binds, storage or flexible demand north of the boundary, or cheaper replacement, leads.

The split can be tested by a desk back-cast on 2025/26 history. Among weeks with high wind and a binding boundary, compare weeks with few works against weeks with many. Compare only within the same band of unconstrained wind and the same season. Cases where planned works were moved or cancelled can serve as natural tests. EC5 should be tested alongside B6, since a ranking shaped around Scotland could miss it.

**Caveats that bear on any recommendation.**
- The options draw on the same constrained hours, so their savings overlap and cannot be added together.
- Rankings against the 2030 projection inherit its gas-price and build assumptions, and could flip if any one of them changes.
- Options should be judged on consumer cost, not constraint cost alone. No source here says which consumers pay.
- Naming a single winner risks leaving two of the three binding boundaries untouched.

**Next check.** Open the 2025/26 Constraint Breakdown CSV and extract £ and MWh by boundary. The boundary split is published only after that.

## Sources

- NESO, _Outturn Balancing Costs: 2025/26_ — https://www.neso.energy/document/390086/download
- NESO, prior-year balancing costs report — https://www.neso.energy/document/362561/download
- NESO, _2026 Thermal Constraints Update_ — https://www.neso.energy/document/390091/download
- NESO, Thermal Constraint Costs dataset — https://www.neso.energy/data-portal/thermal-constraint-costs
- NESO, Constraint Breakdown dataset — https://www.neso.energy/data-portal/constraint-breakdown (2025/26 CSV: https://api.neso.energy/dataset/fb56b46e-cef3-4eb8-9294-0ca19769b7eb/resource/6afe1c2b-6d70-4e76-8e74-0952b0a2beab/download/constraint-breakdown-2025-2026.csv; not opened)
- LCP Delta, reformed national pricing measures on GB grid constraint costs (March 2026) — https://insights.lcp.com/rs/032-PAO-331/images/LCP-Delta-Reformed-National-Pricing-Measures-on-GB-Grid-Constraint-Costs-March-2026.pdf
