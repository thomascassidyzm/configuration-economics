# The still, dark winter week — what covers it, and at what cost

_Published live (2026-12-06), at `forming`. Piece 7 of the [UK energy series](/open/NOTES-uk-energy-series), long term (2040 on). The question: when wind is low for days in January and the sun is weak, what keeps Great Britain's lights on and homes warm, and at what cost? This note is the starting point for its six-hat run; it moves only if the run's critic passes a revision._

_Moved on 2026-12-06 by a [six-hat run](/world-computer?run=run-009): the note now treats still-week cover as a tiered reserve sized against a researched low-wind yardstick, records what is known about interconnectors and the main risks, and withdraws the single household cost figure because no candidate has yet been costed._

---

## The problem

A system built mostly on wind and solar has to cover the stretches when neither delivers: cold, still, overcast days in midwinter, sometimes lasting a week or more, when demand for heat is highest. By 2040 more homes are expected to heat with electricity, so those weeks would need more power than today's. This has not been checked, and the note does not yet state the heat-pump uptake behind it. If uptake is lower, the cover is oversized. If it is higher, the cover falls short in the still week. Recovering cover costs through electricity bills could also make heat pumps dearer to run than gas boilers, which would slow the very uptake the cover is sized for.

## Today's cover

Today the gap is thought to be filled mostly by gas-fired power stations, plus nuclear, imports through interconnectors, biomass, hydro and pumped storage. This is unchecked. The run located NESO's historic generation-mix data ([portal](https://www.neso.energy/data-portal/historic-generation-mix), [csv](https://api.neso.energy/dataset/88313ae5-94e4-4ddc-a790-593554d8c6b9/resource/f93d1835-75bc-43e5-84ad-12472b180a98/download/df_fuel_ckan.csv)) but did not extract generation by source on the lowest-wind winter days (R4, not found).

The note previously cited a claim that in 2025/26, 75% of the wind-linked constraint cost was replacement energy, "most often provided by gas-fired generation" ([NESO outturn, pdf](https://www.neso.energy/document/390086/download)). That claim has not been checked against the source. It also concerns paying for power when wind output is constrained by the grid, not covering a low-wind spell, so it does not show which plant covers a still week.

## What the run found, and what is still not known

- **Length of the worst spells.** A 72-year (1950–2022) analysis of the ERA5 weather record for GB wind found the longest low-wind spell was about 616 hours (about 26 days), using a threshold of wind output below 10% of capacity. It also found that a 14-day spell recurs about every 5 years ([Potisomporn, Adcock and Vogel, *Renewable Energy*, 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC13333602/); [ORA record](https://ora.ox.ac.uk/objects/uuid:de37bee2-1813-42e5-a69c-9b15f038d096)). This gives a plannable yardstick, a known frequency and a known ceiling, but it has four limits:
  - It covers all seasons and gives no winter-specific or "deepest" ranking.
  - It measures wind alone, not demand net of wind and solar. A still, mild spell needs far less cover than a still, cold one.
  - Seventy-two years is short for the tail of the distribution, so a spell worse than 26 days may simply not have occurred yet.
  - It gives how often spells recur, but not whether they cluster back to back.
- **Still not known:**
  - How much energy, in TWh, a 2040 system would need across such a spell.
  - What each candidate costs per MWh of cover, or per year to hold ready.
  - Which reliability standard the cover should meet. A plan sized to the 1-in-5 fortnight may still be judged against the 26-day spell.

## Candidates, not yet weighed

None of the seven has a cost figure. Each now carries the risks the run found.

1. **Gas with carbon capture**, held in reserve. Plant that sits idle may fail to start or fail to capture on demand, and no failure-to-start rate is known. The carbon transport and storage network must also be ready for brief, occasional use.

2. **Hydrogen** made from surplus wind, stored (for example in salt caverns), burned in the still week. Round-trip losses mean it needs more surplus wind than it returns. A fault, flood or permit dispute at a cavern field, pipeline or carbon store could remove the whole candidate, not just one unit.

3. **Long-duration storage** — pumped hydro, compressed or liquid air, other chemistries. Like hydrogen, these stores must be full when a spell starts, and a weak autumn or back-to-back spells could leave them half empty. Candidates 2, 3 and 7 are effectively one bet on surplus wind, not three separate options.

4. **Nuclear** running steadily all year. Steady output is not guaranteed in any given week. Refuelling, an unplanned outage or the trip of one large unit could remove cover when it counts.

5. **Imports** over interconnectors. For the present-day system, central European countries were also stressed in about 40% of the hours when GB was stressed ([CCC, Bloomfield et al., 2025](https://www.theccc.org.uk/wp-content/uploads/2025/02/Reasonable-worst-case-stress-test-scenarios-for-the-UK-energy-sector-in-the-context-of-the-changing-climate-Bloomfield.pdf), as reported by [Energy UK](https://www.energy-uk.org.uk/wp-content/uploads/2026/10/Energy-UK-Consultation-Response-to-Environment-and-Climate-Change-Committee-inquiry-into-Dunkelflaute-and-the-risks-of-renewable-energy-intermittency-12-October-2026.pdf)). The figures by country were:
   - Netherlands: 43%
   - Belgium: 47%
   - Norway: 23%

   "Stress" here means demand net of wind and solar above its 95th percentile, not low wind alone. An older National Grid analysis found only weak low-wind correlation between GB and each connected country ([National Grid](https://www.nationalgrid.com/sites/default/files/documents/Securely%20Connected%20-%20Handout.pdf)).

   This candidate should therefore be split by neighbour, because Norway is worth more per GW in a still week. But Norway's North Sea Link (1.4 GW) is only about 14% of GB's roughly 10.3 GW of interconnector capacity ([National Grid](https://www.nationalgrid.com/document/143226/download); [Energy Dashboard](https://www.energydashboard.co.uk/data)). No further GB–Norway link is planned, because Norway rejected NorthConnect in 2023 ([Ofgem, 2024](https://www.ofgem.gov.uk/sites/default/files/2024-03/Market%20Modelling%20report.pdf); [Electrical Review](https://electricalreview.co.uk/2023/03/22/norway-formally-rejects-new-interconnector-with-the-uk/)).

   Three further risks apply:
   - The overlap figures describe today's system, and could rise by 2040 as neighbours rely more on wind.
   - Neighbours may refuse to export in a scarce week.
   - A single cable, converter or far-end fault drops a link to zero at once.

6. **Demand that steps back** — heat stored ahead, industry paid to pause, homes insulated so they need less. Insulation and demand steps pay back every winter, not only in the rare worst spell, so they may be cheaper to hold ready than cover that sits idle. However, there is no cost or take-up evidence for either. Heat stored ahead and paid pauses help over hours, not a fortnight of cold, and households may stop complying by day ten. Heat pumps pausing together may cause a rebound in demand that lands in the evening peak, and no GB measurement of this exists. Hard-to-insulate homes fall back on the most expensive cover.

7. **Building more wind and solar than average demand needs**, so even a weak week produces more. Overbuilding multiplies whatever the wind delivers. In the deepest spells, wind output is near zero and January solar adds little, so this helps shallow spells, not deep ones. It may also raise curtailment and the replacement payments that go with it.

## Risks across the whole mix

- **Shared causes.** Carbon-capture gas, hydrogen and imports all depend on gas or on neighbours' power in a continent-wide cold spell. A gas price shock or a Europe-wide still spell therefore hits them together. Shared resources also mean that summing the candidates' cover or costs may count the same thing twice.
- **Concentration.** A few large units, or one shared cause, can remove a large block of cover at once. The note gives no figure for the largest single loss in the worst week.
- **Delivery timing.** Carbon-capture gas, caverns and long-duration stores must be built and permitted well before 2040. If one or two slip, the week is left uncovered. The candidates are not ranked by when they could arrive, so a least-cost mix may be impossible to build in time.
- **Grid and geography.** Cavern sites, surplus wind, nuclear and demand centres are in different places. Internal transmission limits may stop cover reaching homes, and new cover that cannot get a grid connection in time is not cover.
- **Who pays and who is harmed.**
  - It is not yet assigned who carries the cost of reserve that sits idle for years.
  - No order of who is cut off first in a shortfall is named. Without one, flexible demand can become compulsory rationing that falls on poorly insulated, prepayment and single-fuel homes.
  - A household-average cost would hide cases where a few households bear the whole loss of heat.

## How the cover could be bought

The run proposes treating still-week cover as a **strategic energy reserve**, like an oil stockpile, rather than as a fixed mix. None of the following has been costed or tested.

- **Sizing and filling.** The reserve is sized in TWh against a named spell. It has an autumn fill-by date and a rule for refilling after any draw. Technologies compete to hold reserve units on cost per TWh held and on proven start-up.
- **Two tiers.**
  - A *routine tier*, sized for about the five-yearly fortnight and paid through bills.
  - A *publicly held deep tier*, for spells up to the 26-day ceiling or worse, so that the cost of rarely used reserve is assigned openly.
- **A protected floor.** Poorly insulated, prepayment and single-fuel homes are served first and are never the first paid to pause. The floor is physical: at-risk homes get publicly funded thermal stores, or hybrid heat pumps with a small stored-fuel backup, rated in days of grid-free heat.
  - These stores are rated per cluster (a terrace, block or street loop sharing one store), with a standby fuel tank or second source required for full credit.
  - Each store's rated days are credited against its grid region's own reserve target, worst-insulated homes first, with the remaining gap published year by year.
- **Heat held as heat.** The still week is treated as a heat problem. District hot-water tanks and ground or borehole stores are charged in mild weeks and rated in TWh of delivered heat, with electricity cover covering only what remains.
- **Dispersed fuel stores.** Large heat users, such as dual-fuel industrial sites and district heat networks, carry a duty to hold their own stored fuel. This is rated in TWh and in days of electric demand removed, so the deep tier rests on many dispersed stores rather than a few large ones.
- **Proof by drill, and a public ledger.**
  - Every rating is earned by an annual metered autumn drill. Any shortfall is publicly derated, and rebound demand is recorded.
  - A public ledger lists, for each unit: rated days, delivered days for routine and deep spells separately, holding cost, starting fill, and which spell each drill tested.
  - The ledger also has a column for shared gas, grid or neighbour dependence, and caps the credit counted against any single shared cause.
  - Units derated twice lose their credit.
  - Cost per delivered day becomes the common scale.

## What the run can and cannot yet say

The question cannot yet be answered as asked. No least-cost mix and no annual cost per household can be given, because no candidate has a cost and the 2040 TWh need is unknown. The note's output is therefore a reserve-sizing framework and a cost range per TWh held. It will state its heat-pump uptake assumption and label every unchecked input.

The next checks are:
1. Extract NESO generation by source on the lowest-wind winter days.
2. Cost each candidate per TWh held.

## Sources

- R1: Potisomporn, Adcock and Vogel, *Renewable Energy*, 2024 — https://pmc.ncbi.nlm.nih.gov/articles/PMC13333602/ | https://ora.ox.ac.uk/objects/uuid:de37bee2-1813-42e5-a69c-9b15f038d096
- R2: Energy UK response to the Environment and Climate Change Committee, October 2026 — https://www.energy-uk.org.uk/wp-content/uploads/2026/10/Energy-UK-Consultation-Response-to-Environment-and-Climate-Change-Committee-inquiry-into-Dunkelflaute-and-the-risks-of-renewable-energy-intermittency-12-October-2026.pdf; National Grid, *Securely Connected* — https://www.nationalgrid.com/sites/default/files/documents/Securely%20Connected%20-%20Handout.pdf
- R3: CCC, Bloomfield et al., 2025 — https://www.theccc.org.uk/wp-content/uploads/2025/02/Reasonable-worst-case-stress-test-scenarios-for-the-UK-energy-sector-in-the-context-of-the-changing-climate-Bloomfield.pdf | https://www.energy-uk.org.uk/publications/energy-uk-response-to-uk-parliaments-environment-and-climate-change-committee-inquiry-into-dunkelflaute-and-the-risks-of-renewable-energy-intermittency/
- R4 (not found): NESO historic generation mix — https://www.neso.energy/data-portal/historic-generation-mix | https://api.neso.energy/dataset/88313ae5-94e4-4ddc-a790-593554d8c6b9/resource/f93d1835-75bc-43e5-84ad-12472b180a98/download/df_fuel_ckan.csv
- R5: National Grid, August 2021 — https://www.nationalgrid.com/document/143226/download; Energy Dashboard — https://www.energydashboard.co.uk/data
- R6: Ofgem market-modelling report, March 2024 — https://www.ofgem.gov.uk/sites/default/files/2024-03/Market%20Modelling%20report.pdf; Electrical Review — https://electricalreview.co.uk/2023/03/22/norway-formally-rejects-new-interconnector-with-the-uk/
- NESO constraint-cost outturn (claim unchecked) — https://www.neso.energy/document/390086/download
