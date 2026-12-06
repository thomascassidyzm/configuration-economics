# Energy, geography and complementarity

_Published live (2026-12-06), at `forming`. Tom Cassidy, 2026-12-06, from a conversation with another model. The text below is his and is printed as he handed it over — proof-read only, not edited, not reordered. One section follows it, marked [ASSEMBLER], which checks the load-bearing figures first-hand and separates the claims that are physics from the claims that are choices._

---

# Configuration Economics: Energy, Geography and Complementarity

Our discussion began with Britain's rising energy prices and the apparent absurdity of paying Scottish wind farms to stop generating electricity whilst paying gas power stations in southern England to generate more. This is substantially a problem of infrastructure and coordination rather than fundamental resource scarcity.

Several complementary solutions emerge.

### 1. Reconfigure national energy infrastructure

High-capacity HVDC transmission corridors could transport electricity efficiently across Britain. However, rather than simply accommodating the existing geographical distribution of demand, we could optimise generation and consumption simultaneously.

Build more offshore wind capacity near southern population centres, use Scottish generation to supply northern England, and relocate geographically flexible electricity demand — particularly AI computation and data centres — towards Scotland.

Transporting information is considerably cheaper than transporting energy.

### 2. Develop mesh energy communities

New housing developments, offices and brownfield developments could be subject to development-level energy standards incorporating:

- Rooftop solar generation.
- Shared electrical and thermal storage.
- Ground-source heating and cooling networks.
- Intelligent energy sharing and demand management.
- Waste heat recovery.

Agricultural land could simultaneously produce food and provide underground thermal energy. Directional drilling and communal boreholes could reduce surface disruption, while seasonal thermal storage could replenish underground heat reserves.

The national grid increasingly becomes a balancing mechanism between semi-autonomous energy communities.

### 3. Geographically co-locate complementary systems

The unwanted output of one process is frequently the valuable input of another.

Data centres in colder climates could supply heating to nearby communities. Offices requiring cooling could supply residential heating networks. Industrial processes could cascade heat through progressively lower-temperature applications.

Conversely, placing a roasting oven inside an air-conditioned Hong Kong supermarket illustrates extraordinarily poor configuration: we expend energy generating heat and then expend more energy removing it.

Better spatial configuration can eliminate unnecessary energy requirements before technological efficiency improvements are even considered.

### 4. Reconsider natural abundance

Countries such as Kenya and Nigeria possess extraordinary physical resources: sunlight, agricultural potential, minerals, land and human capability.

Kenya's incident solar energy alone exceeds its current electricity consumption by approximately five orders of magnitude. Combined with geothermal generation, intelligent water management and modern distributed infrastructure, the physical potential is enormous.

Excessive sunlight should become an energy resource. Solar panels can simultaneously generate electricity, provide shade and reduce evaporation. Cheap electricity can enable water purification, desalination, refrigeration and agricultural productivity.

Natural abundance does not automatically create economic abundance. The difference lies in infrastructure, knowledge, institutions and coordination.

### 5. The overarching principles

Configuration Economics should therefore seek to:

- Eliminate unnecessary resource requirements through better configuration.
- Geographically co-locate complementary processes.
- Transport information rather than energy and materials wherever possible.
- Cascade energy through progressively lower-grade applications.
- Coordinate consumption with production in both space and time.
- Optimise whole systems rather than individual components.

AI offers an unprecedented opportunity to model and coordinate these interacting systems.

**Poverty and scarcity are not necessarily evidence of insufficient physical resources. They may instead reflect the distance between our existing configuration and an achievable configuration.**

The central research challenge is to establish how large that distance is, and how effectively intelligent coordination can close it.

---

## [ASSEMBLER] The load-bearing figures, checked first-hand

Every figure below was read out of the publisher's own document or the publisher's own data service on 2026-12-06, not from a search result or a news report. Where a figure could not be read that way it is listed as not confirmed and stays out of the body.

### Held: Kenya's sunlight exceeds its electricity use by about five orders of magnitude

The claim is right, and the margin is comfortable.

- Kenya's land area is **580,880 km²**, read from the World Bank's own data service, indicator `AG.LND.TOTL.K2`, 2024 value: `https://api.worldbank.org/v2/country/KEN/indicator/AG.LND.TOTL.K2?format=json`.
- Global horizontal irradiation over Kenya is **2,094 kWh/m² a year** at the country's geographic centre, read from the Global Solar Atlas data service, which Solargis operates for the World Bank and ESMAP, long-term average to 2025, layer updated 2026-04-01: `https://api.globalsolaratlas.info/data/lta?loc=0.0236,37.9062`. Six further points sampled across the country — Turkana, Mandera, Mombasa, Kisumu, Nairobi, Garissa — returned **1,937 to 2,406 kWh/m² a year**.
- Kenya's electricity consumption was **11,329.75 GWh** in the financial year ended 30 June 2025, and generation **14,472 GWh**: EPRA, _Energy & Petroleum Statistics Report for the Financial Year Ended 30th June 2025_, table 2.2 and §2.1: `https://www.epra.go.ke/sites/default/files/2025-09/Statistics-Report-June-2025-Web.pdf`.

At the central irradiation figure, sunlight falling on Kenya's land area is **about 1,216,600 TWh a year**, against 11.33 TWh consumed. The ratio is **107,000 to one**, that is 1.07 × 10⁵. Against generation rather than consumption it is 84,000 to one. Across the whole sampled irradiation range the ratio runs from 99,000 to 123,000 to one. So five orders of magnitude holds on every reading, and it holds for consumption on the nose.

Two honest caveats that do not disturb the claim. The comparison is incident energy against delivered electricity, so it is a statement about the size of the resource and not about any achievable capture — a panel converts perhaps a fifth of what lands on it, and nobody paves a country. And Kenya's electricity is only part of its energy use: transport fuel and biomass for cooking are large and are not in the 11.33 TWh.

### Held, with the proportions the other way round: GB pays far more to turn gas up than to turn wind down

The riff's picture is correct and the money is large. The composition is the surprise, and it points somewhere slightly different from where the sentence points.

From NESO's own report on the last full financial year — _Outturn Balancing Costs: 2025/26_, published 13 November 2026, `https://www.neso.energy/document/390086/download`:

- Total balancing costs were **£3.1bn** in 2025/26, up **16%** year on year.
- **Thermal constraints** — the category that holds "we cannot move this electricity to where it is wanted" — were **£2.0bn, 65% of the total**, up £250m or 15% year on year, across **15.4 TWh** of actions, up 15%.
- Of the thermal-constraint cost linked to wind turn-down, the appendix breaks it down as **75% replacement energy, "most often provided by gas-fired generation"**, with the turn-down payments themselves accounting for the other quarter: 9% operational cost and 16% subsidy recovery.
- Unconstrained wind output was **17% higher** than the year before, while planned reinforcement outages cut transfer capacity: average capability across the B4/B5 boundaries ran at **47 to 67%** of maximum and B6 at **55 to 71%**, depending on the month.
- NESO reports that thermal constraints are **over 99% of all renewable redispatch actions, and wind is 95% of those**; renewable redispatch in calendar 2025 was **9.62%** of renewable generation.

So the headline "we pay wind farms to switch off" is true but is the smaller line of the wind-linked cost. **Of that wind-linked cost, three-quarters is paying something else — usually gas — to switch on.** NESO does not say how much of the £2.0bn is wind-linked, so the 75% is a share of that part, not of the whole bill (corrected 2026-12-06; an earlier wording applied it to the whole £2.0bn, and the world-computer run on this question caught it). It still changes where a fix would bite: anything that puts the replaced energy nearer the surplus, or moves the demand to it, attacks the larger share.

From the companion report, _2026 Thermal Constraints Update_, published 11 November 2026, `https://www.neso.energy/document/390091/download`:

- Balancing charges reached a typical household as **£41 a year, 4.3% of a typical domestic electricity bill**, against **£206 a year** of wholesale cost and **£284 a year** of total network cost. The bill those shares imply is about £950 a year for electricity alone.
- NESO's own projections have thermal constraint costs **peaking at between £6.8bn and £7.7bn in 2030** across its three net-zero pathways.
- NESO states plainly that lower constraint costs are not the objective: "The objective is lower consumer costs, not simply lower constraint costs", because the network build that removes a constraint is itself paid for by the same bill.

And on the price side, read from Ofgem's own page on 2026-12-06, `https://www.ofgem.gov.uk/information-consumers/energy-advice-households/energy-price-cap-unit-rates-and-standing-charges`: the cap for 1 January to 31 March 2027 is **£2,166 a year**, up **26%** on the previous cap period, with the capped electricity unit rate going from **26.32p to 32.69p per kWh**. "Rising energy prices" is not a figure of speech this winter.

### Not confirmed

- **That Scotland accounts for 98% of curtailed volume and 94% of curtailment cost.** This figure is widely repeated. It is not in either of the two NESO reports above, which is where it ought to sit, and it is therefore left out. What NESO's own documents do support is that Scottish boundary capability — B4, B5, B6 — was the binding limit through 2025/26 and that reinforcement outages in Scotland drove the volume of constraint actions. The Scottish share of the money is a question for the first run of the series, not an assumption going into it.
- **The cost of the Hong Kong supermarket oven**, or of the class of case it stands for. No published measurement of heat generated inside a conditioned retail space, and the cooling energy spent removing it, was sought or found for this note. The example is an illustration, not a quantity.
- **"Transporting information is considerably cheaper than transporting energy"** at any stated ratio. The direction is not in doubt; a number for it is not established here, and the honest form of the claim is comparative, not numeric.

### [ASSEMBLER] Which of this is physics and which is a choice

Two of the riff's claims are physical and are not available for disagreement. **Making heat and then paying to remove it costs twice**: the heat is in the space, the second machine has to move it out against a temperature difference, and both legs draw work. There is no configuration of law or market in which that stops being true. Likewise **moving information costs less than moving energy**: a bit can be carried on a vanishingly small quantity of energy over a fibre, while energy itself is carried as current through resistance and loses a fraction of itself per unit distance. A computation sited where the electricity is, instead of electricity shipped to where the computation is, wins on physics and would win in any jurisdiction. The same goes for cascading heat down a temperature ladder — each step only ever asks for heat it can use at the grade it arrives in.

The rest is choice, and people may legitimately hold the other view. **Development-level energy standards** are a planning decision that moves cost and risk between developer, buyer, occupant and network, and the balance struck is a political judgement, not a physical result. **Who coordinates** — a national operator, a regional body, a market, a community organisation, or software — is wholly a question of institutions; the physics is indifferent to the identity of the coordinator and says only that uncoordinated flows waste more. **Relocating demand to where the energy is** is physics in its direction and policy in its execution: nothing stops a data centre being built in Scotland, and whether one is depends on grid connection queues, planning, rates, labour and latency tolerance, every one of them a human arrangement. And **"excessive sunlight should become an energy resource"** carries a "should" doing real work: the physical resource is established above by five orders of magnitude; who owns the panels, who is paid and who is left out are not settled by the irradiation figure.

### [ASSEMBLER] The closing line already has a measurement behind it

"The distance between our existing configuration and an achievable configuration" is the quantity two notes in this register have already tried to measure for three areas of UK life — `NOTES-how-far-from-the-buffet.md` for talking at a distance and keeping warm, `NOTES-how-far-from-the-buffet-water.md` for water at the tap — and their standing finding is that one number does not survive contact with a real area: the honest output is a profile across several gates, with each failure given its reach.
