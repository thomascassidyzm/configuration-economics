# Heat already thrown away — how much GB heat demand could waste heat meet, and what stands in the way

_Published live (2026-12-06), at `forming`. Piece 5 of the [UK energy series](/open/NOTES-uk-energy-series), medium term (2030 to 2040). The question: how much of Great Britain's heat demand could be met from heat that is already being thrown away — from data centres, industry, sewers, the Underground — and what stands in the way? This note is the starting point for its six-hat run; it moves only if the run's critic passes a revision._

_Moved on 2026-12-06 by a [six-hat run](/world-computer?run=run-007): the run gives a provisional share of roughly 1–3% of GB heat demand, names connecting sources to winter demand as the likely binding obstacle, and proposes a network design and counting method that could make the share defensible._

---

## Why it matters here

Heat is most of the energy GB households use, and gas is how most of it is made: Ofgem's cap for January to March 2027 puts gas at **10.96p per kWh**, up from 7.97p ([Ofgem](https://www.ofgem.gov.uk/information-consumers/energy-advice-households/energy-price-cap-unit-rates-and-standing-charges), read 6 December 2026). Meanwhile some activities pay to get rid of heat: a data centre spends electricity on cooling; an industrial plant runs cooling towers; sewers and Tube tunnels sit warmer than the air above them in winter.

The run did not recheck the gas figure. It is also a retail unit rate, not the cost of heat delivered by a network. Heat-pump electricity, which is needed to lift low-grade heat, costs more per kWh than gas. Comparing waste heat against this rate may therefore flatter the case. Whether gas prices stay at this level is also unexamined.

## The sources in question

- **Data centres** — low-grade heat, steady, all year. The only figure found is for London, at about 1.85 TWh a year ([doi:10.3390/app9163332](https://doi.org/10.3390/app9163332)). That is under 0.4% of the demand base, so data centres look like a minor contributor, and lifting their heat may use scarce local grid capacity.
- **Industry** — a wide range of temperatures, some high enough to use directly. UK industry loses about 46 TWh a year, of which 14–23 TWh may be recoverable ([Royal Society](https://royalsociety.org/-/media/policy/projects/thermal-energy-efficiency/thermal-energy-efficiency-in-industry_policy-report.pdf)). Some of this is already reused on site, and some will vanish if plants close before 2040.
- **Sewers and wastewater** — warm, close to homes, low temperature. A peer-reviewed 2021 paper estimates about 18.3 TWh a year recoverable from final sewage effluent ([RSC, 2021](https://pubs.rsc.org/en/content/articlehtml/2021/ew/d1ew00411e)). That paper uses England data only, so the figure cannot be scaled to Great Britain without Scottish and Welsh data. Taking heat out cools the effluent, and a water company or regulator may limit abstraction to protect treatment performance.
- **The London Underground** — tunnels warmed by trains and brakes. No government or peer-reviewed TWh-a-year estimate was found.
- **Others** — supermarkets' refrigeration, power stations, energy-from-waste plants. A total UK waste-heat resource of about 391 TWh a year has been estimated, but it is mostly from power generation ([doi:10.3390/app9163332](https://doi.org/10.3390/app9163332)). That heat shrinks as thermal plant closes, so it should not count towards 2030–2040. The reliability and overlap of the other sources were not worked.

## A provisional share

A defensible share of GB heat demand from these sources in 2030–2040 looks low: roughly **1–3% of about 500 TWh, or 5–15 TWh delivered**. There is an upper bound near 5%, but only if sewage and industrial heat are both largely captured. This is a judgement, not a measured result, for three reasons.

- **The resource figures are rough.** They are gross and come from different studies. They have not been corrected for overlap, closures, on-site reuse or heat-pump electricity, so they should not be stacked into one total.
- **There is no Tube figure.**
- **The demand figure is uncertain** (see below).

## What is not known yet (every figure here is a named gap)

- **GB heat demand split.** GB heat demand in TWh a year, split into homes, other buildings and industry, from an official source. Still not found.
  - The only official figure is BEIS (2020). It says heat networks' roughly 10 TWh is "just under 2%" of UK heat demand, which implies about 500 TWh or more in total ([BEIS](https://assets.publishing.service.gov.uk/media/5e875aba86650c18c6afea87/heat-networks-building-market-framework-condoc.pdf)).
  - The only split is dated and non-government. For 2012 it gives about 62% domestic, 21% non-domestic and 17% industry ([UKERC](https://ukerc.rl.ac.uk/publications/working_paper/Uncertainties_in_UK_Heat_Infrastructure_Development.pdf)).
  - Any share computed against this denominator carries that uncertainty.
- **Recoverable heat by source.** An official or peer-reviewed estimate of recoverable waste heat by source, and at what temperature. No single study gives this. The separate estimates are given under each source above. Temperatures, and the return temperatures existing schemes run at, remain unknown.
- **Distance to demand.** How much of it sits near enough to heat demand to be piped there. No UK-wide figure was found.
  - **Scotland:** a proximity study found 86% of 932 waste-heat sites have over 250 MWh of heat demand within 500 m. It also found 237 sites (25%, 146,554 MWh, about 8.7% of the roughly 1,677 GWh potential) already have a district heating scheme within 500 m, while no paper and pulp site does ([ClimateXChange, Nov 2020](https://www.climatexchange.org.uk/projects/potential-sources-of-waste-heat-for-heat-networks-in-scotland/)).
  - **Limits of that study:** a 250 MWh bar is low, nearby demand does not mean a site's output can be absorbed, and Scotland may not transfer to England. The study does not cover sewers, so sewage works may sit far from dense housing.
  - **Industry elsewhere:** a separate paper on industrial sites near district heating areas (Manz et al., 2021) was not read for a UK share.
- **Existing schemes.** What existing schemes deliver — for example, any UK heat network already taking heat from a sewer, a Tube line or a data centre — and at what price to the customer. Not established in this run.
- **Network growth.** How far heat networks will grow. DESNZ projects heat networks supplying about 20% of UK heat demand by 2050, up from about 3% ([Hansard, Feb 2025](https://hansard.parliament.uk/Lords/2025-02-03/debates/3F4E6C88-013C-43D3-83EA-12569DC74A97/HeatNetworks(MarketFramework)(GreatBritain)Regulations2025)).
  - That 20% covers all network heat. Waste heat competes with gas, biomass, network heat pumps and energy-from-waste for it.
  - There is no official 2030 or 2040 figure, so no body is accountable for a trajectory. The only 2035 figure (about 35 TWh) comes from a secondary source (National Wealth Fund/UKIB).

## What might stand in the way (to be checked)

- **Temperature.** Much waste heat is too cool to use without a heat pump to lift it. The run did not check this. Many existing networks run hot, so low-grade heat may not connect even to schemes nearby without costly upgrades. Lifting heat also adds winter electricity demand when local grids are tightest. The cost of the lift for each source type is unworked.
- **Distance and pipes.** Heat travels badly; it needs a heat network, and GB has few. Networks deliver only about 10 TWh today, which is less than the sewage or industrial resource alone. Pipes, not heat, may therefore be the limit. Waste heat joining a gas-fired network, or one without spare capacity, may displace little gas.
- **Timing.** Heat is wanted most in winter evenings; some sources are steady all year. Backup plant is still sized for the peak, and summer surplus is wasted unless it is stored. Steady sources do, however, spread fixed pipe costs over more hours.
- **Contracts and risk.** Who pays if the source closes or moves. A Tube operator or data-centre owner may want the heat for its own use, so whether the heat is theirs to sell matters as much as whether it exists. If a source fails, households tied to a network carry stranded costs through standing charges, and no figure shows a saving survives that.
- **Rules.** Heat-network regulation and zoning in England are new. The run did not check this.
- **Falling demand.** Demand near sources may shrink through insulation or electrification before connection, leaving schemes oversized by 2040.
- **The alternative.** Households might do better with their own air-source heat pumps and no pipe. The note cannot yet answer that comparison.

**Provisional binding obstacle: connection.** That means getting heat to winter demand: pipes and networks, plus whether source owners are willing and able to sell. Neither is measured. There is a risk of naming the easiest-to-measure limit as binding.

## Design that limits the risk

The run suggests three features that keep a single source closure from stranding households:

- **Swappable heat ports.** Each source connects through a network-owned heat-pump "heat port" that has a fallback air or ground intake. Source owners sell on short contracts with no exit penalty.
- **A shared ambient loop.** This is a fifth-generation network: a cool loop with a small heat pump in each building and borehole storage to move summer surplus into winter evenings.
- **Common-carrier metering.** Sources are paid per kWh metered into the loop, the network owner holds the capital, and households pay only for heat delivered.

## Method for a defensible share

- **Count loop by loop.** For each likely loop spine, take the smaller of the source heat and the winter heat nearby buildings can absorb. Subtract on-site reuse and plants likely to close before 2040, then sum the loops. Record which limit stops each loop first: absorbable demand, source permission, grid headroom or pipe cost.
- **Sample five archetypes:**
  - sewage works near an existing scheme
  - sewage works near dense housing with no scheme
  - industrial plant near a scheme
  - data centre beside a cooling user
  - Tube vent on a loop spine
- **Publish a range.** Report a sample-based share range with its sample size, wider where the sample is thin.
- **Test what each limit unlocks.** For each limit, count how many archetypes removing it would unlock. This separates symptoms from the binding obstacle.
- **Next check.** Apply the 500 m proximity test to sewage works against English heat demand. Sewage is the largest source, and its proximity is untested.

The run's job is a defensible share of heat demand that waste heat could meet, and the one obstacle that binds hardest.

## Sources

- Ofgem price cap unit rates: https://www.ofgem.gov.uk/information-consumers/energy-advice-households/energy-price-cap-unit-rates-and-standing-charges
- BEIS (2020), heat networks market framework consultation: https://assets.publishing.service.gov.uk/media/5e875aba86650c18c6afea87/heat-networks-building-market-framework-condoc.pdf
- UKERC, uncertainties in UK heat infrastructure: https://ukerc.rl.ac.uk/publications/working_paper/Uncertainties_in_UK_Heat_Infrastructure_Development.pdf
- Royal Society, thermal energy efficiency in industry: https://royalsociety.org/-/media/policy/projects/thermal-energy-efficiency/thermal-energy-efficiency-in-industry_policy-report.pdf
- Waste-heat resource paper (London data centres; 391 TWh total): https://doi.org/10.3390/app9163332
- RSC (2021), heat from final sewage effluent: https://pubs.rsc.org/en/content/articlehtml/2021/ew/d1ew00411e
- ClimateXChange (2020), waste heat sources for heat networks in Scotland: https://www.climatexchange.org.uk/projects/potential-sources-of-waste-heat-for-heat-networks-in-scotland/ and https://era.ed.ac.uk/bitstream/handle/1842/37445/Waste%20Heat%20Sources%20for%20Heat%20Networks%20Scotland%20FINAL%20Nov%2020.pdf?sequence=3&isAllowed=y
- Hansard (Feb 2025), Heat Networks (Market Framework) (Great Britain) Regulations 2025: https://hansard.parliament.uk/Lords/2025-02-03/debates/3F4E6C88-013C-43D3-83EA-12569DC74A97/HeatNetworks(MarketFramework)(GreatBritain)Regulations2025
- Climate Change Committee, Seventh Carbon Budget: https://www.theccc.org.uk/publication/the-seventh-carbon-budget/
