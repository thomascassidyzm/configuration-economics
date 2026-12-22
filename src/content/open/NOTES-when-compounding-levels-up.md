# Better for everyone doesn't mean equal, and needn't

_Published live (2026-12-20); reframed 2026-12-22 after Tom ruled that relative distribution is not something CE needs. Kind: Working. Status: `forming`. An independent mathematical read, with a reproducible two-person model. The conditional results below are **derived within the stated model**; their application to cells remains **forming**. No proposition changes status. No field evidence is claimed._

**CE does not need the gap between people to close. It needs everyone to be doing better.** The premise is already in the work: [same atoms × constant solar flux × pattern intelligence = more reachable configurations](/open/NOTES-circular-to-helical). There is no fixed pile to share out, so somebody else having more is not, in itself, a loss to anyone. Tom has ruled the same way about [incumbents](/open/NOTES-incumbents-and-the-ratchet): losing relative status cannot be deemed worse. A smaller lead is not a loss, and neither is a bigger one.

The first version of this note called a distribution rule "missing". That was the wrong word. The mathematics below stands, and it shows why CE should not *promise* equality: everybody can gain durable capacity at every step while the gap widens. Closing the gap takes an additional rule, and CE does not require one. The rest of the note is for anyone who chooses levelling as a further aim in a particular cell.

Two of its distinctions matter whether or not anyone wants levelling. **Held, not rented:** a gain that disappears when a supplier walks away has not durably made anyone better off. **Everyone means everyone:** people outside the cell count too, not only its members.

Assumption: compare a fixed population in one declared capacity dimension, using a common physical or operational unit and a fixed resource budget. This is a deliberately narrower question than measuring all possibility space.

## 1. The claim that can be tested

The cell notes contain a claim about **inheritance of infrastructure**: membership, billing, governance and trust make the next activity cheaper. They do not prove a distributional theorem. [The cell compounds](/open/NOTES-cell-compounds) explicitly carries the conglomerate objection. [The second cell](/open/NOTES-second-cell), in its independent-adversary section, withdraws “confirmed in split form” in favour of “consistent-with, untested at the tier the prediction was registered for”. The current roster keeps `the-cell-compounds` at `forming`.

The stronger hypothesis under examination is:

> Repeated changes that preserve everyone's present opportunities and capacity to generate further opportunities will lift the least capable and reduce the distance between people in that generative capacity.

It combines three assertions. Preserving everyone's capacity is a constraint. Increasing the minimum is an outcome. Reducing the gap is a second outcome. None follows from either of the others alone.

Write `k_i(t)` for person i's **held generative capacity**: a repeatable ability to produce, repair, adapt or extend a specified service, under a fixed budget and horizon, which survives the withdrawal of a specified discretionary supplier. Collective provision can qualify: “held” does not mean self-sufficient. A funded right with a workable alternative operator may qualify; a share certificate without effective access may not. Specify the withdrawal scenario. Nothing is immune to every possible catastrophe.

Keep revocable service `r_i(t)` separate. In this toy model today's available capacity is `a_i = k_i + r_i`. Addition is a modelling assumption for a single substitutable service, not a way of adding skills, warmth and dignity. A gain in `a_i` cannot compensate for a loss in `k_i` under the [recursive ratchet](/open/NOTES-the-recursive-ratchet).

Report three quantities separately:

- Floor: `m(t) = min_i k_i(t)`.
- Absolute gap: `D(t) = max_i k_i(t) − min_i k_i(t)`.
- Relative gap, where the minimum is positive: `Q(t) = max_i k_i(t) / min_i k_i(t)`.

The strong levelling claim means `D` decreases; sustained convergence means `D → 0`. A falling `Q` is insufficient. Neither gap has a meaningful numerical size without comparable units. Nonlinear rescoring can change the verdict: this note does not solve `option-space-measurability`.

In the model, “worse for none” means every `k_i` and every `a_i` is non-decreasing. That is a **capacity-only** condition. Passing it is necessary but insufficient for CE's wider rule over persons, living systems and horizons. In particular, it does not protect someone's rank or every foregone opportunity to use the resources differently. Those boundaries cannot be hidden in the word “Pareto”.

## 2. What follows, exactly

**Counterexample.** Start at capacities `(10, 40)`. Give everyone ten per cent more, held permanently, every round. All present and future productive capacities rise. After twenty rounds the capacities are `(67.275, 269.100)`. The absolute gap grows from `30` to `201.825`; the ratio stays `4`. Recursive protection of capacity has not levelled anything.

**Exact two-person condition.** At any round let the lower and higher capacities be `L` and `U`, with `D = U − L > 0`. Let their non-negative net additions be `g_L` and `g_U`. Then:

```text
D_next = |D − (g_L − g_U)|.
```

Consequently, strict gap reduction is equivalent to `0 < g_L − g_U < 2D`. If rank must be preserved too, the condition is `0 < g_L − g_U ≤ D`. These follow by solving the absolute-value inequality. Without a rank crossing, equal additions preserve the gap and larger additions to the better-equipped person widen it. Giving the lower person an enormous gain can reverse the ranking and enlarge the gap: priority alone is not enough.

**A sufficient rule for any fixed population.** Suppose each capacity evolves by the same function `F_t(x) = x + g_t(x)`, with `g_t(x) ≥ 0` on the occupied interval. Suppose also that for all `x < y` in that interval:

```text
0 ≤ F_t(y) − F_t(x) ≤ (1 − q_t)(y − x),   0 ≤ q_t ≤ 1.
```

Every person weakly improves, order is preserved and every pairwise distance contracts by at least the factor `1 − q_t`. Apply the bound to the extremes and iterate:

```text
D(T) ≤ D(0) × product over t < T of (1 − q_t).
```

**Proof:** monotonicity of `F_t` keeps the minimum and maximum at the images of the old extremes; the displayed inequality bounds their distance. Repeated substitution gives the product. If the product tends to zero, the gap tends to zero. A uniform positive lower bound on `q_t` suffices. So does divergent `sum q_t`. A single `q_t = 1` closes the gap immediately; with all `q_t < 1`, a finite sum need not close it. The model below supplies an exact stalled example.

For differentiable `g_t`, the easy sufficient check is `−1 ≤ g_t'(x) ≤ −q_t`. This is a statement about **net capacity additions declining with existing capacity**. It is much stronger than diminishing marginal returns in production. For example, `g(x) = 0.5√x` is concave, but increases with x: better-equipped people get larger absolute additions and the gap grows. A higher percentage return for the poorer person does not establish absolute catch-up.

These are elementary accounting and contraction results, not a new economic law. They locate the extra premise that any claim of levelling would need. CE does not make that claim.

## 3. A minimal mechanism: inherit the means to reach a common capability

Let a shared, maintained body of equipment and know-how make capacity `H` attainable. A person's retained capacity grows as:

```text
k_i(t+1) = k_i(t) + q_t[H − k_i(t)],   0 ≤ k_i(t) ≤ H.
```

The term in brackets is the remaining capability deficit. The mechanism funds and delivers the same fraction of each person's deficit, rather than the same cash payment or percentage of existing assets. Training, usable equipment, repair knowledge and enforceable access must actually produce the stated additions. The common `H` represents an inherited possibility; access and conversion into ability are the work.

For `0 ≤ q_t ≤ 1`, no capacity falls or overshoots `H`, and:

```text
k_i(T) = H − [H − k_i(0)] × product(1 − q_t)
D(T)   = D(0) × product(1 − q_t).
```

The second line also holds with a changing common target `H_t`, provided it remains above everyone's current capacity and the recurrence remains feasible. It says nothing about whether an expanding frontier can be afforded. A common endpoint is plausible for a bounded service; it is a much stronger assumption for open-ended inventiveness.

**Who pays?** With unit installation cost, the round's requirement is `q_t × sum_i(H − k_i)`. If `B_t` is the available new surplus **after** maintenance, replacement, coordination, resource costs and making affected parties whole, impose:

```text
q_t × sum_i(H − k_i) ≤ B_t.
```

If the deficits sum to zero, no installation is needed. With `(10,40)`, `H=100`, `q=0.1`, the first round requires `15` units and later rounds require less. The twenty rounds install `131.764` units in total; indefinitely they approach `150`. This is a finite capital requirement, not free capital. Continued operation still needs a maintained resource flow. The numerical experiment assumes that flow and the available surplus; it does not manufacture either.

A transfer **of somebody else's held capacity** violates the capacity ratchet unless that person's capacity is restored. The candidate here assigns newly created or non-rival capability, using surplus left after the stated obligations. Choosing to assign that surplus by deficit is an additional distribution rule. It is neither forced by physics nor derived from worse-for-none.

**Competing accumulation can defeat the rule.** If the two people also add `rL` and `rU` from their own capacity, and a new surplus `S` is split with fraction `p` going to the lower person, then, before any rank crossing:

```text
D_next = (1 + r)D − (2p − 1)S.
```

Strict contraction without crossing requires `rD < (2p − 1)S ≤ (1+r)D`. Thus even a majority share for the lower person is insufficient if the pool is too small to offset unequal private accumulation. A shared commons can grow while private advantage grows faster.

## 4. Actual runs of the small model

The existing `rig/world.py` is the v0 finite-resource grid. Its artefacts are public but dismantleable; its `metrics.py` counts local executable or reachable recipes. It has no explicit held-versus-rented capacity state. The [v1 world design](/open/NOTES-ce-rig-v1-world-design) is a paper design, and its common income dividend is not itself a contraction rule. Neither supplies the experiment required here without substantial new assumptions.

Instead, `rig/levelling.py` implements only the recurrences printed here. No agent prompts, randomness or fitted parameters. Run from the repository root:

```sh
python3 rig/levelling.py
```

Executed on hetzner-1 on 20 December 2026. Full six-decimal output is committed in `rig/levelling-results.csv`; the table rounds to three decimals. All cases start at `(10,40)`, a gap of `30` and ratio of `4`, and run twenty rounds. Every person's displayed capacity strictly increases at every simulated round. These are **computed model numbers, not measurements of cells**.

| Rule per round | Lower person's final capacity | Higher person's final capacity | Absolute gap | Ratio |
|---|---:|---:|---:|---:|
| Equal held additions, `+2` each | 50.000 | 80.000 | 30.000 | 1.600 |
| Held proportional growth, `×1.1` each | 67.275 | 269.100 | 201.825 | 4.000 |
| Concave production, `+0.5√k` each | 64.731 | 126.620 | 61.888 | 1.956 |
| Held common target, `H=100`, `q=0.1` each | 89.058 | 92.705 | 3.647 | 1.041 |
| Same target, unequal access: lower `q=0.01`, higher `q=0.1` | 26.388 | 92.705 | 66.317 | 3.513 |
| Same `q=0.1`, unequal targets: lower `H=60`, higher `H=100` | 53.921 | 92.705 | 38.784 | 1.719 |
| Common target, fading delivery: `q_t=0.1/2^t`, starting at `t=0` | 26.834 | 51.223 | 24.389 | 1.909 |
| Revocable supplier delivers the common-target trajectory | 89.058 | 92.705 | 3.647 | 1.041 |

The held common-target arm cuts the gap by **87.842%**. Equal additions cut the ratio while leaving the gap untouched. Concave production more than doubles the absolute gap while nearly halving the ratio. Unequal access initially widens the gap despite the shared inheritance; both people eventually reach `100` if their positive delivery rates persist. Unequal targets instead leave a permanent limiting gap of `40`.

The fading-delivery arm narrows the gap at every round but never equalises. Here `sum q_t = 0.2`. The elementary inequality `product(1−q_t) ≥ 1−sum q_t` gives a limiting gap of at least `24`. “It keeps improving” is weaker than “it catches up”.

The rental arm deliberately matches the held arm's visible trajectory. On withdrawing the discretionary supplier after round twenty, its retained capacities are still **`(10,40)`**, gap **`30`**. The held arm retains **`(89.058,92.705)`**, gap **`3.647`**, conditional on the funded maintenance and replacement arrangements. Rental may be useful and its provision need not have destroyed prior capacity; it simply has not transferred the generator. Withdrawal is a stress scenario, not an admissible worse-for-none step.

## 5. What a cell would have to change, if it chose to level

[The ratchet cell](/open/NOTES-ratchet-cell) already admits that the acute fuel-poverty cohort needs funded outreach and a performing benefit fund. Its [governance ledger](/open/NOTES-ratchet-cell-governance-ledger) identifies the roofless non-participant's possible loss as unmeasured. Those are exactly the missing terms in this model: effective access, conversion costs and the surplus left after displaced costs.

If a cell claims to level, that claim should be conditional on a budgeted **capability-deficit allocation rule**, tested on people outside its current membership as well as inside. A membership cap that excludes the least equipped can make the members' gap contract while the area's gap grows. A cheaper second commodity proves inheritance of rails; it does not prove that the least equipped inherited them.

The recursive mechanism is credible where people acquire the means to repair, adapt and extend the provision themselves or through a network they can continue to use. It requires knowledge, decision rights, practical access and a funded alternative to any withdrawing supplier. A dividend alone is not that evidence. Ownership alone is not that evidence either: permanently held assets can compound unequally, as the proportional-growth counterexample shows.

A new arrival must inherit access without first buying the assets the first members already own. Even then, newcomers can widen a population's measured range. The theorem covers a fixed cohort: publish both the original cohort and the changing population, and never improve the result by dropping people who leave or fail to join. Apply the same discipline between cells. Internal convergence can coexist with widening gaps between places.

## 6. What prior work supports — and does not

Amartya Sen's [*Equality of What?*](https://tannerlectures.org/documents/sen80/) (Tanner Lecture, Stanford, 22 May 1979) argues for attention to basic capabilities rather than treating equal resources or utility as sufficient. That is why this note measures delivered ability and allows different costs of reaching it. Equal shares are not evidence of equal capability. The contraction result here adds no claim to have originated that distinction.

Banerjee, Duflo, Goldberg, Karlan, Osei, Parienté, Shapiro, Thuysbaert and Udry, [“A multifaceted program causes lasting progress for the very poor: Evidence from six countries”](https://dspace.mit.edu/entities/publication/bd9702df-9dd2-4786-97bc-3b39fce6f081), *Science* **348**(6236), 1260799 (2015), DOI **10.1126/science.1260799**, report six randomised trials combining productive assets with support, training and other services. Their abstract reports impacts persisting at least a year after implementation ended. This supports testing durable effects after support ends. It does **not** isolate ownership as the cause, demonstrate contraction against the better-off, or establish that no outsider paid a cost. Those are additional CE claims.

Sources above were opened on 20 December 2026; the Sen lecture text and the paper's repository abstract were read. No field effect size is borrowed to calibrate the model.

## 7. The real-world test and the first cell

Pick one cell with an existing first service and a genuinely proposed second one. Register the population, capability dimensions, resource budgets, withdrawal scenario and comparison before allocating the new surplus. Include roofless households, renters, non-members and people unable to supply unpaid work. Repeated baseline readings help avoid mistaking measurement error and regression to the mean for catch-up.

For each participant, record present service access separately from the demonstrated ability to maintain, repair or extend it. Keep different dimensions separate. Possible operational readings include the number of specified repairs a person or their accessible network can complete within a fixed money-and-time budget, and the funded service capacity they can retain through an operator change. They are narrow proxies, not a scalar of human worth or all generativity.

Compare the deficit-directed held-capacity design with ordinary service provision or rollout, using a feasible phased or matched comparison. Random allocation of rollout order would strengthen causal inference where acceptable; group means alone still cannot certify worse-for-none. Do not remove essential provision to test a failure: use a safe operator handover or a bounded exercise with immediate fallback.

A cell that claims levelling would have to show all of the following in its declared scope. For CE's own test, everyone doing better, item 2 is not required:

1. **No measured loss:** a person-level account of changes, including participation time, fees and liabilities, plus the non-member and environmental cost ledger. State measurement uncertainty and every unknown; an average gain is insufficient.
2. **Absolute catch-up:** lower-baseline people gain more retained capacity, and the full cohort's absolute gap decreases by more than the measurement uncertainty. Report the floor, gap, ratio, individual trajectories and exclusions together.
3. **Retention:** gains remain through the named supplier handover or support ending, with maintenance, replacement and governance costs paid. A survey response or a legal title alone does not demonstrate this.
4. **Recursion:** the second activity actually operates using inherited infrastructure, at lower recorded founding cost than a credible standalone comparison, and the least-equipped participants can use or extend it. A design document does not count as a second activity.
5. **Persistence:** at least a further measured cycle after support ends, on a schedule covering the service's material seasonal and replacement risks. Report whether catch-up delivery is sustained, fading or zero. Two cycles establish a local repeated result, not asymptotic convergence.

Real-world success would be a causally credible, bounded demonstration of these five observations. A persistent increase in retained capacity with no gap reduction would support the ratchet, which is what CE asks for, while **failing levelling**, which it does not. Falling ratios with widening absolute gaps would fail levelling. Losses outside the membership would fail worse-for-none. A result dependent on one revocable provider would leave the held-capacity mechanism unshown.

## 8. The strongest objection and the remaining gaps

**The model puts the levelling mechanism into its allocation rule.** Correct. Its contribution is to expose the rule, derive what it guarantees and show how plausible alternatives fail. Nothing here proves that a cell can generate enough net surplus, deliver the required additions to those facing the hardest barriers, and preserve everyone's other capacities. That joint feasibility claim is the strongest objection still standing.

The capacity-only recurrence also omits shocks, strategic behaviour and heterogeneous conversion costs. With an additive unequal shock `e_i`, its pairwise bound becomes `(1−q_t)D + range(e)`: persistent differential shocks can leave a residual gap despite contraction. Finite budgets can make `q_t` vanish; distinct attainable targets leave distinct limits. Neither “commons” nor “held” removes these conditions.

**GAP — ontology access:** the commissioned Distinction Physics treatise and `docs/CANON.md` were absent at `/home/tomcassidy/distinction-physics` on this worker. They were not read. This argument uses CE's own selection primitive and public notes, not an assumed DP derivation.

**GAP — empirical evidence:** no cell-level longitudinal capacity panel, supplier-handover outcome or fully costed surplus ledger was supplied or collected. The numerical results are only the declared model. There is no independent adversary run in this pass. General option-space measurement and the incumbent problem remain separate open work.

## Proposed changes to the roster

For Tom to rule on; `propositions.ts` is unchanged:

- **`the-cell-compounds` — keep `forming`.** Add an `openQuestions` distinction between cheaper subsequent founding, distribution of retained gains within the cell, and access for non-members and new cells. Gap contraction is not a requirement.
- **`configuration-generates-configuration` — keep `contested`.** Add: “Does accumulated capacity generate larger absolute additions for those already ahead, and under what access and allocation conditions does shared inheritance instead produce catch-up?”
- No upgrade to **`option-space-measurability` (`open`)** or **`viable-objective` (`contested`)** follows from this bounded model.

**The sentence CE can defend now:** worse-for-none preserves a floor; compounding levels capacity only where a feasible, sustained rule makes retained gains catch up. The recursive ratchet tells us what must survive. It does not supply a distribution rule, and CE does not need one.
