# Local energy on new estates — what share could be local, and what is the grid then for

_Published live (2026-12-06), at `forming`. Piece 6 of the [UK energy series](/open/NOTES-uk-energy-series), medium term (2030 to 2040). The question: on a new housing development with shared solar, shared storage and shared ground loops, what share of its energy could be produced on site, and what is the grid then for? This note is the starting point for its six-hat run; it moves only if the run's critic passes a revision._
_Moved on 2026-12-06 by a [six-hat run](/world-computer?run=run-008): the note no longer aims for a local share figure, because no measured GB scheme was found, and instead leads with a worst-week peak import and the grid's winter role, with any saving from network charge bands marked unconfirmed._

---

## The design in question

A new estate built with, from the start:

- **Shared solar** on roofs and car parks.
- **Shared battery storage** at the estate.
- **Shared ground loops** — boreholes or trenches serving heat pumps in every home, so heat comes from the ground at a steady temperature.
- Homes built to a high standard of insulation.

The run proposed these changes to the design. None has been tested on a built scheme.

- **Clustered loops.** Each small group of homes gets its own borehole field, built alongside its homes and joined to the others later by a link pipe. Cost then follows occupancy, and a fault hits only a few homes.
- **Storage where the winter risk is.** The cluster that peaks hardest owns its share of the battery outright, so battery fade shows up in one place.
- **Summer warmth banked in the ground.** Midday solar surplus is used to push warmth back into the loop. A shared controller pre-heats homes ahead of cold spells and staggers heat pumps.
- **A growth reserve.** Part of the design peak import is held back for later EV chargers, extensions and extra heat zones. These new loads give way during forecast cold, still spells.

## Why it matters here

Households pay **32.69p per kWh** for electricity and 10.96p for gas under the January–March 2027 cap ([Ofgem](https://www.ofgem.gov.uk/information-consumers/energy-advice-households/energy-price-cap-unit-rates-and-standing-charges), read 6 December 2026; not re-checked in the run). Of a typical domestic electricity bill, **£284 a year is network cost** ([NESO 2026 Thermal Constraints Update, pdf](https://www.neso.energy/document/390091/download)). That figure and its consumption basis were not re-checked in the run. An estate that makes and stores much of its own energy uses less of the network most of the time, but may still need it at full size on the worst day.

## What is not known yet (every figure here is a named gap)

- **A realistic annual share of electricity and heat** that on-site solar, storage and ground loops can meet for GB homes, from measured schemes rather than models.
  - The run found none, annual or winter-quarter, for a UK scheme of this kind (R1: [Marmalade Lane case study](https://www.cambridgecarbonfootprint.org/wp-content/uploads/2023/10/Marmalade-Lane-2023-case-study_FINAL.pdf), [Kensa Oxfordshire case study](https://kensa.co.uk/social-housing/case-study/ground-source-heat-pump-installation-oxfordshire-site-visit)).
  - Any share quoted today would therefore be a model.
  - The share also depends on its boundary. An annual figure that nets summer exports against winter imports, or that counts ground heat as local, can look high while winter depends almost wholly on the grid.
- **What happens in winter**, when solar is weakest and heat demand highest. The run reasoned as follows, though none of it has been measured:
  - In a cold, still, dull week, solar is near zero and the battery empties within a day.
  - Every heat pump runs at once, so diversity cannot be assumed.
  - Ground-source heat pumps run on grid electricity at 32.69p per kWh rather than gas at 10.96p. Heat from the ground is therefore not winter-independent heat.
  - No heat pump efficiency figure is given here, so winter cost cannot yet be worked out.
  - Boreholes sized for a typical year may cool the ground over repeated cold winters, lowering efficiency at the worst time. No measured UK scheme shows the rate.
- **What the shared kit costs per home, and who owns and maintains it.** Still open.
- **How network charges would apply** to an estate that draws little energy but needs a full-size connection. This is partly answered.
  - Since the Targeted Charging Review, residual network charges are fixed and do not depend on import volume (R2: [Ofgem TCR decision](https://www.ofgem.gov.uk/sites/default/files/docs/2019/12/full_decision_doc_updated.pdf)).
  - Domestic customers pay one flat charge per distribution area.
  - Non-domestic sites are banded by voltage and Maximum Import Capacity (R4: [NESO](https://www.neso.energy/document/169661/download), [NESO](https://www.neso.energy/document/291316/download)).
  - The low-voltage bands run 0–90, 90–150, 150–250 and over 250 kVA from 1 April 2026 (R5: [National Grid residual charging bands](https://commercial.nationalgrid.co.uk/our-network/use-of-system-charges/residual-charging-bands)).
  - On Northern Powergrid (Northeast)'s 2026-27 statement, the low-voltage residual for bands 1–4 works out at about £194, £418, £655 and £1,707 a year per site (R6: [Northern Powergrid 2026-27 charging statement](https://www.northernpowergrid.com/sites/default/files/assets/Northern%20Powergrid%20(Northeast)%20-%20%202026-27%20LC14%20Charging%20Statement%20-%20v0.1.pdf)). These figures come from the run's own subtraction, apply to one DNO only, and differ elsewhere.
  - So cutting annual import saves little. Any saving lies in lowering peak capacity enough to drop a band.
  - An estate above 250 kVA has no higher low-voltage band to drop from.
  - If each home keeps its own domestic supply, it pays the flat domestic residual and the estate saves nothing on that part.
  - Whether a single shared estate connection counts as non-domestic is unconfirmed (R4).
  - The bands rest on yearly charging statements that could change between 2030 and 2040.
- **What the Future Homes Standard requires of new homes in England, and from when.** A secondary source reports the following (R3: [written statement HCWS1445](https://questions-statements.parliament.uk/written-statements/detail/2026-03-24/hcws1445), [HBF](https://www.hbf.co.uk/news/future-homes-standard-april-2026/)):
  - It was confirmed on 24 March 2026.
  - New homes must emit about 75% less carbon than under 2013 standards.
  - They must have low-carbon heating such as heat pumps, and solar PV equal to 40% of ground-floor area.
  - It applies from 24 March 2027, with a transition to 24 March 2028 for pipeline projects.
  - If this holds, solar and low-carbon heating are mandatory anyway. The case for this design then rests on shared storage and loops, which have no measured payback.
- **Whether a shared loop counts as a heat network**, putting residents under a separate regime for pricing and complaints. Added by the run; still open.

## Candidate answers, as weighed by the run

1. **Mostly local in summer, mostly grid in winter** — the grid as seasonal back-up. The run supports this. The grid stays essential in winter, including for heat.
2. **The grid as a trading floor** — the estate sells its surplus at midday and buys at night. This is weakened. Every GB solar site exports at the same hours, so midday surplus is likely to be worth least, and a DNO export cap may curtail panels. No price data was found.
3. **The grid as insurance** — a connection sized for the rare bad week, paid for as a fixed charge. This fits how residual charges now work (R2, R4). It saves money only if the estate's peak falls into a lower band. A fixed charge that falls short of the network's real cost could also leave other bill-payers funding it.

## What the run recommends

Give no local share figure.

### Publish three numbers per cluster, in this order

1. Worst-week peak import in kVA.
2. Winter-quarter on-site electricity share, with no netting of summer exports.
3. Annual share.

Heat pumps count as electricity in. Sales material quotes no share until two measured winters exist.

### Measure before selling

Finish and occupy one metered cluster early, with staff or paid volunteer households. Log the three numbers through a winter, including bad weeks, and publish the readings openly. Size later clusters and choose the connection band from that data.

### Hold the developer to the target

- Write the design worst-week peak import into the sale contract as a target with a remedy. For example, the developer funds a retrofit if either of the first two winters exceeds it.
- Keep a capacity ledger. It allocates that figure to each home by heat pump size and floor area, so each household can check its share of the fixed grid charge.

### Let residents run the kit

- Run the shared kit through a resident-led community benefit society that holds the ledger.
- Tie a firm share of capacity to each home.
- Pool the flexible share as membership open to tenants and affordable-tenure households for a small, refundable stake.
- Set up a sinking fund for battery and pump renewal, seeded by the developer at handover.

### An alternative worth testing

Site the estate on the same local network as a school, care home or workplace with different demand rhythms. The combined firm capacity may then sit below the sum of separate connections.

## Risks that bear on the recommendation

**Residents may carry the cost of an undersized connection.** If the connection is undersized for the winter peak, residents bear curtailment or outage. If it is sized on day one, it may later be outgrown, and reinforcement costs fall on residents.

**Shared kit means shared failure.** One shared battery and one loop can fail for every home at once. A shared loop is hard to leave, which may worry buyers and lenders.

**Running costs may exceed the saving.**
- Battery fade widens the winter shortfall each year.
- Upkeep of the kit may cost more than the network charge saved. This falls hardest on low-income and affordable-tenure households.
- Early residents carry kit sized for the whole estate, and may move in before it is finished.

**Ownership and protection are unclear.**
- If the operator or owner fails, or the developer sells the kit on, residents may be left with no clear owner, supplier route or complaints route.
- Under a single estate supply, households may lose price cap, switching and complaints protections.
- One bill for the estate may hide each home's winter import.

**The label may outrun the substance.** A developer may meet only the Future Homes minimum and call it local energy. A modelled share could also be quoted as fact in sales material.

## What the grid is for

The run's job was a defensible local share, and a plain answer to what the grid is for once that share is reached. No defensible share exists yet.

The grid is for winter, including winter heat. It is paid for through a fixed, banded charge, which the estate can only reduce by lowering its peak.

**Still open:**
- the cap rates;
- the £284 network cost;
- per-home cost and ownership;
- ground drawdown;
- heat network rules;
- how the DNO treats a shared connection.

**Next check:** find out how the local DNO's published charging statement and connection rules would class and band a shared estate connection.

## Sources

- R1: Not found. No measured UK on-site share was found for this design. [Marmalade Lane case study](https://www.cambridgecarbonfootprint.org/wp-content/uploads/2023/10/Marmalade-Lane-2023-case-study_FINAL.pdf); [Kensa Oxfordshire case study](https://kensa.co.uk/social-housing/case-study/ground-source-heat-pump-installation-oxfordshire-site-visit)
- R2: Residual network charges are fixed under the TCR. [Ofgem TCR decision](https://www.ofgem.gov.uk/sites/default/files/docs/2019/12/full_decision_doc_updated.pdf); [Practical Law](https://uk.practicallaw.thomsonreuters.com/w-022-9375)
- R3: Future Homes Standard requirements and dates. [Written statement HCWS1445](https://questions-statements.parliament.uk/written-statements/detail/2026-03-24/hcws1445); [HBF](https://www.hbf.co.uk/news/future-homes-standard-april-2026/)
- R4: Charging per single site, and banding by Maximum Import Capacity. [NESO](https://www.neso.energy/document/169661/download); [NESO](https://www.neso.energy/document/291316/download)
- R5: Low-voltage residual bands by kVA from 1 April 2026. [Ofgem TCR decision](https://www.ofgem.gov.uk/sites/default/files/docs/2019/12/full_decision_doc_updated.pdf); [National Grid residual charging bands](https://commercial.nationalgrid.co.uk/our-network/use-of-system-charges/residual-charging-bands); [NESO](https://www.neso.energy/document/130271/download)
- R6: Northern Powergrid (Northeast) 2026-27 low-voltage residuals. [2026-27 statement](https://www.northernpowergrid.com/sites/default/files/assets/Northern%20Powergrid%20(Northeast)%20-%20%202026-27%20LC14%20Charging%20Statement%20-%20v0.1.pdf); [2025-26 statement](https://www.northernpowergrid.com/sites/default/files/assets/Northern%20Powergrid%20(Northeast)%20-%20%202025-26%20LC14%20Charging%20Statement%20-%20v0.3.pdf)
