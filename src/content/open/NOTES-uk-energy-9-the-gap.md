# The gap — how far is today's GB system from an achievable one

_Published live (2026-12-06), at `forming`. Piece 9 of the [UK energy series](/open/NOTES-uk-energy-series), long term (2040 on). The question: drawing on pieces 1 to 8, how far is today's Great Britain energy system from an achievable one, in cost per household and in energy wasted? This note was written after the runs on pieces 1 to 8 had finished, from their verdicts. It is the starting point for its own six-hat run; it moves only if the run's critic passes a revision._

_Moved on 2026-12-06 by a [six-hat run](/world-computer?run=run-011): the single per-household headline becomes a labelled range, the zonal figure is re-converted as a present value, and Candidate 3 is adopted with a gap card that gives each remedy a cost column, a gas column and a who-pays column._

---

## What pieces 1 to 8 found, in one line each

1. **[Turning wind off and gas on](/open/NOTES-uk-energy-1-wind-off-gas-on).** The cost is known only as a total: £2.0bn of thermal constraints in 2025/26 across 15.4 TWh of actions. The split by boundary was not read, so no single change could be named; the answer became a ranking that depends on which boundary binds.
2. **[Demand that moves in time](/open/NOTES-uk-energy-2-demand-in-time).** Shiftable load for 2030 could not be sized. EV charging looks like the largest and cheapest to move. The run's design is a northern turn-up offer paid from avoided constraint cost, not a national price signal.
3. **[Demand that moves in place](/open/NOTES-uk-energy-3-demand-in-place).** The run named the connection queue as the hardest barrier and a non-firm connection for flexible loads as the fix. Its critic did not pass the revision, so the note is unchanged.
4. **[Transmission](/open/NOTES-uk-energy-4-transmission).** The named links land in 2033–34, after NESO's 2030 cost peak, and no delayed-delivery case is modelled. The question became what southern capacity is worth as a bridge until then.
5. **[Waste heat](/open/NOTES-uk-energy-5-waste-heat).** A provisional 1–3% of GB heat demand, about 5–15 TWh a year. The likely limit is getting heat to winter demand through pipes, not the heat itself.
6. **[New estates](/open/NOTES-uk-energy-6-new-estates).** No measured local share exists for a GB scheme of this kind. The grid stays essential in winter, including for heat, and is paid for through a fixed charge.
7. **[The still, dark week](/open/NOTES-uk-energy-7-dark-still-week).** The weather side is sized: the longest GB low-wind spell in 72 years was about 26 days, and a 14-day spell recurs about every five years. None of the seven ways of covering it has been costed.
8. **[Siting by default](/open/NOTES-uk-energy-8-siting-by-default).** Not as a blanket rule. A narrow arrangement for flexible loads behind the most constrained boundaries, ending on a measured trigger, with fixing the demand charge as the main alternative.

Across all eight, the same pattern: the size of the problem is often known; the cost of the remedies almost never is.

## What can be measured today

Figures read in the source document. Sums marked "own sum" are this note's arithmetic, not the source's.

**Energy wasted**

- **Wind turned down: 11.1 TWh in 2025/26, 13.0% of what wind would have produced without the limit** (NESO Annual Balancing Costs Report data workbook, sheet "Wind Generation", [xlsx](https://www.neso.energy/document/390096/download)). This run did not re-check either figure against the workbook. It is not known whether these 11.1 TWh and the 15.4 TWh of thermal constraint actions cover the same events.
- **Total final energy use: about 1,485 TWh in 2025, of which electricity 275.5 TWh** ([DESNZ energy flow chart 2025, pdf](https://assets.publishing.service.gov.uk/media/6a6795fd23e57bd0a0ea6874/Energy_Flow_Chart_TWh_2025.pdf)). The wind turned down is about 4% of electricity use (own sum). That sum divides a financial-year figure by a calendar-year one.
- **Heat-related final energy: 573.9 TWh in 2025** — homes 326.6, services 155.4, industry 91.9, cooking included (own sum from [DESNZ ECUK 2026 end-use tables, xlsx](https://assets.publishing.service.gov.uk/media/6aac067444ec1aa417346c38/ECUK_2026_End_Use_tables.xlsx)). Piece 5's 5–15 TWh of usable waste heat is about 1–3% of it.
- **Gas burned for electricity: 77.3 TWh in 2025**, 26.7% of the generation mix including imports (own sum from NESO's historic generation-mix data).

**Cost**

- **Households: 29.0 million in the UK in 2025** ([ONS](https://www.ons.gov.uk/peoplepopulationandcommunity/birthsdeathsandmarriages/families/bulletins/familiesandhouseholds/2025)). This is a UK count set against a GB system.
- **Household spend on energy: £50.7bn in 2025** — electricity £29.3bn, gas £19.0bn ([DESNZ DUKES table 1.1.6, xlsx](https://assets.publishing.service.gov.uk/media/6a69eadd229c578debc1a85b/DUKES_1.1.6.xlsx)). About £1,750 per household (own sum). The other £2.4bn is not itemised here, and this run did not re-check the table.
- **Thermal constraint cost: £2.0bn in 2025/26**, about 65% of £3.1bn total balancing costs ([NESO outturn, pdf](https://www.neso.energy/document/390086/download)). Balancing costs are recovered through the Balancing Services Use of System (BSUoS) charge. That charge falls on final demand only, because generators have been exempt since April 2023 under CMP308 ([Ofgem CMP361 minded-to decision, pdf](https://www.ofgem.gov.uk/sites/default/files/2022-09/CMP361%20Minded-to%20final%20PDF%20-%20Publication.pdf)). Avoided constraint cost therefore returns to households and businesses.
  - No source read states the household share of the £2.0bn. NESO's outturn report gives no demand/generation split ([NESO balancing costs](https://www.neso.energy/industry-information/balancing-costs)).
  - NESO's £41 a year is the 2025/26 BSUoS charge for all balancing costs reaching a typical household. That is about 4.3% of a typical household electricity bill ([NESO 2026 Thermal Constraints Update, pdf](https://www.neso.energy/document/390091/download)).
  - The household share of thermal constraint cost is therefore only bracketed, by own sums of different scope:
    - about £27, which is 65% of £41;
    - about £69, which is the £2.0bn spread evenly over 29.0 million households. This overstates the share, because businesses pay part of it.
- **Constraint cost ahead: a peak of £6.8bn–£7.7bn in 2030** on NESO's three net zero pathways, against £4.2bn on the slower Falling Behind pathway ([NESO, Balancing act part 3](https://www.neso.energy/news/balancing-act-part-3-projections)).
  - Even with the planned reinforcements, the cost is still **£1.9–2.2bn in 2031, £2.8–5.8bn in 2035 and £3.4–5.4bn in 2037** (2025 prices; same NESO update).
  - Because the cost is higher on the pathways that build more wind, it measures the pace of progress as much as distance from an achievable system.
  - The pathways assume reinforcements arrive on schedule.
  - No figure runs past 2037.
- **One priced estimate of a different arrangement:** Ofgem's 2023 modelling put the net benefit to consumers of local (zonal) wholesale prices at £15.2bn–£30.7bn over 2025–2040. This is a net present value, discounted to 2024 at the Green Book 3.5% rate and expressed in 2022 prices ([FTI for Ofgem, October 2023, pdf](https://www.ofgem.gov.uk/sites/default/files/2023-10/FINAL%20FTI%20Assessment%20of%20locational%20wholesale%20electricity%20market%20design%20options%20-%2027%20Oct%202023%205.pdf)).
  - The government chose in July 2025 to keep one national price ([REMA summer update 2025](https://www.gov.uk/government/publications/review-of-electricity-market-arrangements-rema-summer-update-2025/review-of-electricity-market-arrangements-rema-summer-update-2025-accessible-webpage)).
  - Spreading a present value evenly over 15 years is the wrong method. As an annuity at 3.5% over 15 years (factor about 11.5), the range is roughly £1.3bn–£2.7bn a year. That is about £45–90 per household a year over 29.0 million households (own sum).
  - This range ignores the business share, assumes 15 years, and is in 2022 prices against NESO's 2025 prices.
  - It prices one option that was declined, not the whole gap.
- **Fuel poverty: 2.47 million households in England in 2024, 9.9%** ([DESNZ fuel poverty statistics 2026, pdf](https://assets.publishing.service.gov.uk/media/6a733816201b38b4dc3c2854/2026-fuel-poverty-statistics-report.pdf)).

## Not confirmed, and kept out of the arithmetic

- Electricity lost on the wires: a figure of 28.5 TWh in 2025 (8.8% of demand) was read, but the source link was not kept, so it is not used here.
- The share of constraint cost that falls in Scotland.
- The household share of the £2.0bn thermal constraint cost, and the split of balancing costs between demand and generation.
- The cost of any remedy in pieces 1 to 8: link costs per year, the price of southern generation, flexible demand, still-week cover, waste-heat networks or estate kit.

## Candidate answers

1. **A narrow gap, measured in what is already lost.** About 11 TWh of wind turned down and £2bn of constraint cost a year. The household share lies somewhere in a bracket of about £27–69 a year (own sums of different scope), a few per cent of the bill. Real, but small beside the £1,750 a household spends. This answer rests on wind and spend figures this run did not re-check. It also counts "wasted" narrowly, leaving out wire losses and gas conversion losses.
2. **A wider gap that is mostly timing.** The constraint bill peaks in 2030 at three to four times today's, before the links arrive, and stays at billions a year after them. The gap is the cost of the years between, and it is set by how fast wires, flexible demand and storage come. As stated, this answer fails: the net zero pathways peak higher than Falling Behind's £4.2bn, so the rise measures wind built, not distance from an achievable system.
3. **A gap that cannot yet be sized.** Every remedy the eight runs examined lacks a cost. Without them the distance to an achievable system is a list of losses with no price for closing them, so any single figure would be a guess. This is the answer the evidence supports. The gap card below makes it actionable.

## The gap card

Each remedy from pieces 1 to 8 gets a row, and each row has three columns:

- **A: constraint pounds per MWh of wind delivered.** Today this is about £27/MWh, from £2.0bn over roughly 74 TWh delivered (own sum). That overstates the wind share, because not all constraints are wind.
- **B: MWh of gas run per MWh of wind recovered.** No fuel split of turn-up has been found.
- **C: who pays and who gets, in pence per household per year.**

The card is read in these ways:

- **Pass test.** A remedy passes only if columns A and B both fall. This stops a fix that cuts constraint pounds by running more gas.
- **Year rows.** Each remedy is read on a 2030 row and a 2031 row, so a remedy that only helps in the spike fails the 2031 row. Divide to households only after the ratios pass.
- **GB-wide total.** A total row catches savings that merely shift flows to the next boundary.
- **Blank cells.** A blank cell is itself a finding.
- **Reference rows.** The annuitised zonal band is the one priced reference row. A narrow bundle can be set against it on both year rows: pieces 3 and 8 plus piece 2's northern turn-up offer, without a national-price change.

If the narrow bundle were tried, the run suggested:

- boundaries joining in a published order, largest constraint cost first;
- each boundary compared before and after, against boundaries not yet started, and with the same months a year earlier;
- a stop rule: if column A falls while column B rises, the next boundary waits.

Risks the card must carry:

- **Ranking by pounds alone.** Ranking remedies by constraint pounds alone would reward building less wind.
- **Relabelled cost.** A remedy may relabel cost into network or connection charges rather than remove it.
- **Payer and beneficiary differ.** Savings reach bill-payers through BSUoS in proportion to use, while a remedy's cost may be recovered through another charge.
- **Fuel-poor households.** The favoured remedies pay owners of flexible load from cost recovered from all final demand. Fuel-poor and fixed-charge households with no flexible kit may pay in and get nothing back, unless a visible share is returned as a fixed-charge reduction.
- **Regional mismatch.** With the Scottish share unknown, gains may land in one region while every region pays.
- **Stranded assets.** A remedy sized to the 2030 spike risks stranded assets.

## What is not known yet

- Whether today's losses — wind turned down, gas burned in its place, heat thrown away — can be added without double counting.
- What an achievable system would cost to build, against what it would save. Only one priced comparison exists (the zonal estimate above), and it covers one change.
- How the cost falls between households, businesses and taxpayers, and on fuel-poor households in particular.
- What "achievable" means for 2040 on, when no projection runs past 2037.
- Whether NESO's workbook splits constraint actions and pounds by technology and boundary. This is the next check, and the figure most likely to change the answer. If the workbook has no such split, the blank is the finding.

## The run's job

Say how far today's system is from an achievable one, in cost per household and in energy wasted, using only the figures above or new ones read in source documents. Name which of the three candidate answers the evidence supports, and the one figure that would most change it.

## Sources

- NESO, Outturn Balancing Costs 2025/26: https://www.neso.energy/document/390086/download
- NESO, Annual Balancing Costs Report data workbook: https://www.neso.energy/document/390096/download
- NESO, 2026 Thermal Constraints Update: https://www.neso.energy/document/390091/download
- NESO, Balancing costs: https://www.neso.energy/industry-information/balancing-costs
- NESO, Balancing act part 3, projections: https://www.neso.energy/news/balancing-act-part-3-projections
- Ofgem, CMP361 minded-to decision: https://www.ofgem.gov.uk/sites/default/files/2022-09/CMP361%20Minded-to%20final%20PDF%20-%20Publication.pdf
- FTI for Ofgem, Assessment of locational wholesale electricity market design options (October 2023): https://www.ofgem.gov.uk/sites/default/files/2023-10/FINAL%20FTI%20Assessment%20of%20locational%20wholesale%20electricity%20market%20design%20options%20-%2027%20Oct%202023%205.pdf
- FTI for Octopus, REMA one year on, executive summary (July 2026): https://a.storyblok.com/f/275131/x/686859d679/fti-report-for-octopus-rema-one-year-on-10-july-2026-executive-summary.pdf
- DESNZ, Energy flow chart 2025: https://assets.publishing.service.gov.uk/media/6a6795fd23e57bd0a0ea6874/Energy_Flow_Chart_TWh_2025.pdf
- DESNZ, ECUK 2026 end-use tables: https://assets.publishing.service.gov.uk/media/6aac067444ec1aa417346c38/ECUK_2026_End_Use_tables.xlsx
- DESNZ, DUKES table 1.1.6: https://assets.publishing.service.gov.uk/media/6a69eadd229c578debc1a85b/DUKES_1.1.6.xlsx
- ONS, Families and households 2025: https://www.ons.gov.uk/peoplepopulationandcommunity/birthsdeathsandmarriages/families/bulletins/familiesandhouseholds/2025
- DESNZ, REMA summer update 2025: https://www.gov.uk/government/publications/review-of-electricity-market-arrangements-rema-summer-update-2025/review-of-electricity-market-arrangements-rema-summer-update-2025-accessible-webpage
- DESNZ, Fuel poverty statistics 2026: https://assets.publishing.service.gov.uk/media/6a733816201b38b4dc3c2854/2026-fuel-poverty-statistics-report.pdf
