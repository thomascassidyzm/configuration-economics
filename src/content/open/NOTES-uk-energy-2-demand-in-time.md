# Demand that can move in time — which GB loads can shift by hours, how much, and what would make it pay

_Published live (2026-12-06), at `forming`. Piece 2 of the [UK energy series](/open/NOTES-uk-energy-series), short term (to 2030). The question: which loads in Great Britain can shift by hours — electric-vehicle charging, heat pumps with storage, industrial processes — how much, and what would make shifting pay? This note is the starting point for its six-hat run; it moves only if the run's critic passes a revision._

_Moved on 2026-12-06 by a [six-hat run](/world-computer?run=run-004): the note now leads with a northern, curtailment-linked turn-up design, records the partial counts found and the gaps that remain, and replaces the aim of a 2030 GW or GWh figure with a plan for setting a range._

---

## Why it matters here

In 2025/26 GB spent £2.0bn on thermal constraints across 15.4 TWh of actions, and three-quarters of the wind-linked cost was replacement energy, most often gas ([NESO outturn, pdf](https://www.neso.energy/document/390086/download)). Each of those actions is a moment when power existed in one place and hour and was not used. Demand that can wait, or come early, is one way to use it.

The household price signal is now large: Ofgem's cap for January to March 2027 puts the electricity unit rate at **32.69p per kWh**, up from 26.32p ([Ofgem](https://www.ofgem.gov.uk/information-consumers/energy-advice-households/energy-price-cap-unit-rates-and-standing-charges), read 6 December 2026).

Neither figure was re-read first-hand during the six-hat run, and the period of the 26.32p rate is not stated.

## The loads in question

- **Electric-vehicle charging.** A car is parked most of the day; its charge is needed by morning, not at a set hour. The run judged this the likeliest large, cheap-to-shift load: moving the charge costs the owner little in comfort. It is not yet sized.
- **Heat pumps with storage.** A hot-water tank or a well-insulated house can be heated ahead of need. How much this adds by 2030 depends on installs being flex-ready. Fitting that capability at installation could build the controllable base cheaply. A mandate, however, may add installer cost and slow installs.
- **Industrial processes.** Some batch, pumping, refrigeration and electrolysis loads can move by hours; many cannot. Industry might offer larger blocks from fewer sites, but the run found no figure for any of it.
- **Others.** Water pumping, cold stores, commercial building heating and cooling.

## What is known so far, and what is not

- **EV and heat pump numbers are only partly known.** DfT counts 2,012,000 zero-emission vehicles licensed in the UK at end-December 2025. That figure covers all vehicle types and is not a count of GB battery-electric cars ([DfT, published 29 April 2026](https://www.gov.uk/government/statistics/vehicle-licensing-statistics-2025/vehicle-licensing-statistics-united-kingdom-2025)). DESNZ counts 51,886 retrofit heat pump installations in 2025, an annual flow based on MCS data ([DESNZ](https://www.gov.uk/government/statistics/heat-pump-deployment-statistics-december-2025)). MCS itself gives over 60,000 for 2025 ([MCS](https://mcscertified.com/the-2025-low-carbon-landscape/)). The two counts are unreconciled. No battery-electric car stock and no cumulative heat pump stock were found.
- **Time-of-use take-up.** In Ofgem's Flexibility and Net Zero Survey (fieldwork June 2025), 53% of EV users said they were on an identifiable time-of-use tariff, including Economy 7/10, against 16% of all GB households ([Ofgem, pdf](https://www.ofgem.gov.uk/sites/default/files/2026-05/Flexibility-and-Net-Zero-Survey-Findings-Report-2025.pdf)). This is self-reported, and the sample size was not checked. No share was found for heat pump households.
- **Demand Flexibility Service volume and price for 2025/26 are not known.** NESO's utilisation archive holds the data but has not been summed ([NESO Data Portal](https://www.neso.energy/data-portal/demand-flexibility/dfs_utilisation_report_archive_20252026)). The closest official figure is a £210/MWh average accepted bid for winter 2024/25 ([NESO, July 2025, pdf](https://www.neso.energy/document/363911/download)).
- **How much demand-side response holds Capacity Market agreements is not known.**
- **Negative prices.** No NESO, Ofgem or Elexon source states a count. Secondary sources give about 188–190 hours of negative or zero day-ahead prices in calendar 2025: 190 from [Electricity Maps](https://www.electricitymaps.com/grid-in-review-2025/great-britain) and 188 at or below zero from [Engie](https://energyscan.engie.com/trackers/negative-power-prices-in-europe-hours-at-or-below-zero-by-country/). Engie gives an undated figure of 108 for 2026 so far. Battery arbitrage may erode these hours.
- **Whether a household shift in the south helps a constraint in the north at all** is still unresolved — the national price is the same everywhere. No NESO figure was found for the Scotland–England share of 2025/26 thermal constraint cost. The nearest items are NESO's figure of about 60% for the thermal share of balancing costs ([NESO Data Portal](https://www.neso.energy/data-portal/thermal-constraint-costs)) and an LCP Delta figure of 31% for the B6 boundary, of unclear basis (March 2026).
- **How much load can shift by 2030, in GW or GWh, is not known.** No hat and no research result sized it, for any load.

## Candidate answers, not yet weighed

1. **Tariffs that follow the wholesale price** — half-hourly settlement makes it possible; take-up is the question.
   - **Risk to constraints.** A national signal may worsen northern constraints. Windy hours are cheap everywhere, so southern households would turn demand up while northern wind is already curtailed, adding flow across the boundaries behind the £2.0bn.
   - **Metering limits.** At end-September 2026, only 72% of domestic electricity meters (51% of gas) were smart meters in smart mode ([DESNZ, September 2026](https://www.gov.uk/government/statistics/smart-meters-in-great-britain-quarterly-update-september-2026/smart-meters-in-great-britain-quarterly-update-september-2026-statistical-bulletin); [Q1 2026 report, pdf](https://assets.publishing.service.gov.uk/media/6a17646365bc5f798327f424/Q1_2026_Smart_Meters_Statistics_Report.pdf)). Whether smart-mode meters are actually settled half-hourly was not checked.
2. **Paid events** — NESO buying turn-up or turn-down when it needs it.
   - **Stale price.** The only price comparator dates from winter 2024/25, so it is unproven that paid events pay.
   - **Double payment.** Many EV users already report time-of-use tariffs, so without a baseline NESO could pay for load that would have moved anyway. Payment must be for additional load only.
3. **Automatic control** — chargers and heat pumps that move themselves within limits the household sets.
   - **Herding.** Many devices chasing the same cheapest half-hour could create a new local peak. That would turn claimed network-deferral value into a reinforcement cost.
   - **Comfort harm.** Pre-heating on a wrong forecast can raise bills. Holding back a heat pump to chase cheap half-hours can leave ill, elderly or poorly insulated households cold.
   - **Value.** Control within set limits does give a dependable block, which may justify a higher payment.
4. **Location-aware signals** — paying for shifted demand only where it relieves a constraint.
   - The run developed this candidate into the design below.

## The design the run leads with

The design is a **northern, curtailment-linked turn-up offer**.

- **Where it applies.** NESO offers turn-up only to households and sites on the generation side of a constrained boundary. The first zone is demand on the same local network as a wind farm NESO is turning down.
- **How it is paid for.** Each call is logged as a swap against that specific curtailment action. NESO pays from a share of the avoided curtailment and replacement-energy cost, and never pays more than it saves.
- **How it grows.** The zone widens only when half-hourly data shows that further swaps still matched a curtailment.
- **What households are paid.** Heat pumps with tanks and EVs bank extra energy up to a household-set ceiling. They earn a readiness fee plus an energy-banked fee.
- **How the saving is shared.** The split of each swap saving is published. A readiness pool pays a flat fee to every enrolled home in the zone, including tank-only homes. Community or housing-association bodies can enrol whole blocks through one site-level agreement.
- **Comfort floors.** The household or tenant sets a minimum temperature and charge deadline on the device itself. The device refuses any call that would breach them. Landlord, aggregator and NESO can see the floor but not change it. Consent is a device switch.
- **Avoiding new peaks.** Start times are randomised per site to avoid herding.
- **Proof of delivery.** Payment rests on device-signed receipts of each call accepted, trimmed or refused, with sampled site-meter cross-checks, so it does not depend on smart-mode meters alone. Devices that cannot produce receipts get a lower, readiness-only fee.
- **Preventing double counting.** Each receipt carries a unique claim ID, marked spent when paid, so the same kWh cannot be sold twice. The household owns the receipt history, so it survives a change of aggregator.
- **Pilot.** The design would be piloted in one region, priced against the £210/MWh comparator.

**Still unworked:** the zone map; the tariff, turn-down and automatic-control variants; and who holds the device keys.

**Other open risks:**
- Gains go mainly to households with EVs, heat pumps and driveways, while others pay the cap and any scheme costs.
- The heat pump baseline is disputed.
- Rebound, industrial flexibility, cybersecurity and consent, and the 2030 rollout horizon were raised but not worked.

## What would set a 2030 range

The run cannot yet answer the question in GW or GWh. A range needs these inputs:

- delivered MW, MWh and price from the 2025/26 DFS archive (the next check);
- the Scotland–England split of constraint cost;
- a battery-electric car stock and a cumulative, reconciled heat pump stock, with the share that is flex-ready;
- an official count of negative-price hours;
- Capacity Market demand-side holdings;
- any figure at all for shiftable industrial load.

## Sources read in the six-hat run

- DfT, vehicle licensing statistics 2025: https://www.gov.uk/government/statistics/vehicle-licensing-statistics-2025/vehicle-licensing-statistics-united-kingdom-2025
- DESNZ, heat pump deployment statistics December 2025: https://www.gov.uk/government/statistics/heat-pump-deployment-statistics-december-2025
- MCS, the 2025 low carbon landscape: https://mcscertified.com/the-2025-low-carbon-landscape/
- NESO, DFS utilisation report archive 2025/26: https://www.neso.energy/data-portal/demand-flexibility/dfs_utilisation_report_archive_20252026
- NESO, DFS winter 2024/25 report: https://www.neso.energy/document/363911/download
- Electricity Maps, grid in review 2025, Great Britain: https://www.electricitymaps.com/grid-in-review-2025/great-britain
- Engie, negative power prices tracker: https://energyscan.engie.com/trackers/negative-power-prices-in-europe-hours-at-or-below-zero-by-country/
- NESO, thermal constraint costs: https://www.neso.energy/data-portal/thermal-constraint-costs
- DESNZ, smart meters quarterly update September 2026: https://www.gov.uk/government/statistics/smart-meters-in-great-britain-quarterly-update-september-2026/smart-meters-in-great-britain-quarterly-update-september-2026-statistical-bulletin
- DESNZ, Q1 2026 smart meters statistics report: https://assets.publishing.service.gov.uk/media/6a17646365bc5f798327f424/Q1_2026_Smart_Meters_Statistics_Report.pdf
- Ofgem, Flexibility and Net Zero Survey findings 2025: https://www.ofgem.gov.uk/sites/default/files/2026-05/Flexibility-and-Net-Zero-Survey-Findings-Report-2025.pdf
