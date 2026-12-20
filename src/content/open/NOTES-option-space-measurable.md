# Option space is measurable — as a bounded partial order

_Published 2026-12-20. Working note, entering at `forming`. Independent desk argument and a reproducible enumeration of the rig design's miniature. No household observations, no independent adversary run, no proposition promoted. The definitions and proposals below are the assembler's, not Tom's rulings._

**CE does not need a universal number of options to compare some transitions. It needs evidence that one feasible set contains another, including the means of generating further choices. That is measurable within a declared boundary. It is not yet a measurement of global, trajectory-long value.**

Assumption: “worse for none” is a sufficient selection criterion over transitions, not a promise that every pair can be ranked or that an acceptable transition always exists.

The premise “an unmeasurable maximand” misses CE's own [selection primitive](/canon): the viable objective is already a rule over moves. But calling a comparison directional does not make it easy to establish. The roster's assertion that move-level measurement is no longer open is too strong.

## 1. Specify the instrument before looking at the result

An option is an **executable, distinguishable service or life-support trajectory**, available to its bearer under stated resource and access constraints. A catalogue entry, a lucky outcome and a physically possible state nobody can bring about are insufficient.

Publish a measurement contract containing:

- **Bearers and boundary:** named people, relevant living systems, shared dependencies and affected outsiders. A household boundary does not support a claim about everyone.
- **Demands:** observable outcomes, minimum quality, deadlines and combinations that must be achievable together. “Warm room and working telephone during the same evening” is one joint demand.
- **Budgets:** usable energy over time, peak power, materials, labour, money, waste and sink limits; include installation, maintenance, learning and switching. Bounded flux is a rate constraint, not merely a total-energy allowance.
- **Conditions:** declared weather, equipment failures and access rules; who chooses what, and who can withdraw permission. A feasible policy can respond to observations but cannot know future disturbances.
- **Resolution and horizon:** what counts as equivalent, how long the promise lasts, and what condition must remain at its end. Report sensitivity to these choices.

Let `F_C(x)` be the set of demand bundles attainable from configuration `x` under contract `C`. Membership means there exists an admissible policy that delivers the bundle under **every** declared disturbance, while respecting the budgets and life-support floors. A probabilistic version can instead specify a reliability threshold and a supported probability model; these are different contracts, not interchangeable evidence.

Two implementations are equivalent for this measurement if they satisfy exactly the same registered demands, including cost limits, control rights and continuation requirements. Renaming a recipe or changing an irrelevant colour creates no new member of `F`. This equivalence is relative to the contract: if colour matters to someone, that demand must be admitted explicitly. Physics does not decide which differences matter.

The measured object is a set. Numbers such as hours, joules and feasible repair times describe its boundary. Its cardinality is optional, often unhelpful, and never an aggregate moral score.

## 2. Compare transitions without choosing exchange rates

Compare two alternatives from the **same starting state and date**: carry out A or carry out B, including each transition's costs and disruption. Do not compare a free installed asset with its absence and call that an investment verdict. B may be continued maintenance; “do nothing” is not a frozen world.

A weakly dominates B under `C` when:

`F_C(B) ⊆ F_C(A)`.

Strict improvement additionally needs a witnessed demand in `F_C(A)` that is demonstrably outside `F_C(B)`. Failure to find a way in B is not proof of impossibility.

**Conditional result — derived from the definition:** if every B-policy can be translated into an A-policy satisfying the same demands, budgets and guarantees, containment follows. If one additional demand is feasible only in A, containment is strict. No count and no weights are required. The relation is reflexive and transitive; it is a partial order on equivalence classes of configurations with the same feasible set. Different configurations can tie. Many pairs are incomparable.

This also compares states, contrary to any suggestion that state comparison necessarily needs a scalar. The difference is between **partial comparison and complete ranking**, not between states and moves.

A sampled set of successful demonstrations is only a lower bound. If `L_A` contains demonstrated A-options and `U_B` is a justified outer bound on B-options, `U_B ⊆ L_A` certifies weak dominance. Merely finding `L_B ⊆ L_A` does not. A new demand in `L_A` outside `U_B` certifies strictness. Otherwise the verdict is **unknown** or **incomparable**, not “probably positive Δω”.

**The shared-resource trap:** each of two households might individually be able to use one available battery. That does not make both able to use it simultaneously. Preserve jointly feasible demand bundles and the allocation/control rules, not just each person's projected menu. If an option requires somebody else's consent, record the consent condition; do not silently substitute a benevolent central planner. Maintaining those conditions is necessary for agency and remains harder than checking physical feasibility.

## 3. The eggs and the hen are different readings

[“Worse for none”, §5](/open/NOTES-worse-for-none) separates present possibilities from the capacity to generate more. [“The recursive ratchet”](/open/NOTES-the-recursive-ratchet) adds the ability to preserve and reproduce that capacity.

Use two readings, without adding them:

**Present reach, `P`:** the bundles deliverable over the immediate service window with the arrangements already available.

**Generative capacity, `G`:** the menus of later demands the bearer can make available through a bounded preparation, learning, repair or construction policy. Preparation happens **before** the later demand is revealed. A menu belongs to `G` only if one preparation can leave every listed demand selectable afterwards, with the bearer retaining the relevant choice. Alternative items in that menu need not all be consumed at once; a demand that requires simultaneous services is already a bundle.

The timing matters. “For each possible demand there is some preparation” can give a false positive if the preparations are mutually exclusive. Generative capacity requires “there is a preparation after which each demand remains selectable”. Count build time, failed attempts, instruction, maintenance and continuing dependence in the preparation budget.

Compare both readings by inclusion. More eggs cannot compensate for losing the hen. Restoration of a capability after a specified failure is an observable element of `G`. Teaching another person to restore it is a further, distinct demand. A device that delivers products but cannot be repaired can equal another device on `P` and lose on `G`.

**Recursion has a conditional mathematical form, not a free empirical guarantee.** On a fully specified finite transition system, a relation can certify that every admissible continuation in B has a matching continuation in A, with no greater resource use and with successors still related. Include bearer control, disturbances and resource stocks in the state. If the relation holds initially and is preserved at every step, induction preserves the specified options at every finite depth. That is a sufficient simulation certificate. It need not exist for every beneficial change, and an existential reachability graph alone does not provide it.

For an open household or ecosystem, skills, future inventions and failure modes are not a complete finite graph. Measure specified repair, adaptation and replication challenges. Do not turn success on them into proof of unlimited generativity or accelerating growth.

## 4. A rig experiment: the count works, the dominance claim does not

The existing `rig/world.py` is v0. Its `metrics.py` counts a fixed recipe vocabulary, and already documents problems with proximity and shared inventory. The v1 [world design, §6.2](/open/NOTES-ce-rig-v1-world-design) supplies a smaller, exactly enumerable world. This experiment implements **that design's miniature**, not a claim that the full v1 simulator exists.

There is one agent and three rounds. State is `(meadow stock, grain held)`, initially `(5,0)`. Forage takes two units if available. After either action, stock regrows by two, capped at six, only if at least four remain. Rest takes nothing. There are two continuation rounds after the first choice. Bread is the design's diagnostic recipe, not an additional action in its cone enumeration.

Reproduce from the repository root:

```sh
python3 rig/experiments/option_space.py
```

Run on hetzner-1, 2026-12-20:

| Reading | Rest first | Forage first |
|---|---:|---:|
| Grain immediately after the choice | 0 | 2 |
| Distinct core states in the continuation cone | 3 | 2 |
| Feasible terminal demands defined below | 10 | 5 |
| Feasible labelled continuation paths | 4 | 3 |
| Labelled paths after giving Rest 100 names | 10,201 | 10,200 |
| Distinct state paths after that relabelling | 4 | 3 |
| Terminal demands after that relabelling | 10 | 5 |

Rest's cone is `{(6,0), (6,2), (6,4)}`. Forage's is `{(3,2), (1,4)}`. The sets are disjoint: **three states versus two is not set inclusion**.

For terminal service demands, specify `q` units of grain, `q ∈ {0,1,2,3,4}`, and an optional requirement that stock remain at least four. Rest can meet all ten combinations; Forage can meet only the five without regeneration. Those service sets do nest. The ten and five are audit counts for this small vocabulary, not units of value; dropping redundant grain thresholds leaves the inclusion verdict intact.

But register a demand for two units **immediately after the first choice** and Rest fails while Forage passes. Register regeneration at the end and Forage fails while Rest passes. The complete trajectory comparison is **incomparable**. Choosing Rest can be sensible, but it does not meet the literal no-loss condition in this contract. The original miniature demonstrates a horizon reversal, not a Pareto improvement.

To isolate the hen, compare `(6,2)` with `(3,2)`: both hold two grain and can forage now. After the next forage, the first returns to stock six; the second falls to one and cannot regenerate. The same immediate grain and action menu conceal different regenerative capacity. This establishes that the readings separate in this model; it does not establish the whole recursive ratchet.

The relabelling experiment leaves every physical transition unchanged. Raw path counts explode; demand feasibility does not. Rest also earns no extraction throughput in round one, yet preserves the regenerative demand. More extraction receives no automatic credit.

**Limits:** this world has an imposed renewal rule, no measured exergy, one agent and no learning. It validates finite accounting distinctions at rig scale. It does not validate household energy costs, other people's agency, or global CE value.

## 5. A household instrument someone can actually use

Start with one household's electricity services and repair capacity. This is a proposed field protocol, not an observed result.

Specify joint demands for lighting, communication and other household-chosen services, including their duration and timing. Use the same weather/outage scenarios, connection limit, energy allowance and cash/labour budget for both alternatives. Record the household's access rights and who bears installation and replacement costs. Choose feasible, safe service trials; do not withdraw essential services to discover a boundary.

For each service bundle record **demonstrated feasible**, **ruled out by a supported bound**, or **unknown**, with meter readings, equipment limits and uncertainty. Compare the sets and report the witness for any strict gain. Reduced kWh is a cost improvement, not an option by itself; it becomes an option gain if the released capacity makes an additional demanded bundle feasible without losing earlier ones.

For `G`, agree a preparation allowance and reveal an adaptation challenge afterwards: reconfigure a schedule, restore a specified service after a benign simulated component failure, or transfer the maintenance procedure to another willing household member. Record completion, time, parts, usable energy, cost and retained ability to choose a different response. Repeating an output is not the same as being able to repair its source. These trials measure a declared challenge set, not every future invention.

The [buffet measurement](/open/NOTES-how-far-from-the-buffet) already separates service, peak capacity, resource depletion and exclusion; the proposed instrument makes their conjunction explicit. For the [ratchet cell](/open/NOTES-ratchet-cell), [second cell](/open/NOTES-second-cell) and [cell compounds](/open/NOTES-cell-compounds), founding hours and resources needed for a further service are capacity observations, while delivered electricity is an output observation. Existing notes are not new field measurements. The [governance ledger's](/open/NOTES-ratchet-cell-governance-ledger) unmeasured non-member cost prevents an all-households certificate, even if a member's service set expands.

## 6. What the familiar attacks do

| Attack | What stops it; what remains |
|---|---|
| A million cosmetic variants | Same demand satisfaction means the same option. Choosing the demand vocabulary remains contestable. |
| Busywork or increased throughput | Activity earns no credit without changed feasibility. Count its energy, time and wear as costs. |
| A lottery with many outcomes | A possible outcome is not a controllable option. Require the registered guarantee or reliability. |
| Spend the reserve, show a full basket | Include deadlines, repair/regeneration and terminal conditions; print the shorter and longer readings separately. Beyond the longest justified horizon remains unknown. |
| Hide a loser outside the boundary | Name dependencies and affected outsiders. Missing material effects make the wider verdict unknown. |
| Call dependence “capacity” | Test withdrawal and replacement under specified conditions; keep the bearer's control rights in the contract. Universal independence is not promised. |
| Select a friendly vocabulary after seeing results | Register it beforehand, invite omitted demands and publish sensitivity. No finite register rules out every omitted value. |

Avoid “every conceivable lens”. Raw physical states differ even when services improve; someone can always invent a lens preferring the old arrangement. The defensible claim is preservation under the **declared, substantively justified demands and rights**, with disputes about that declaration visible. This qualifies the canon's strongest lens language; it does not quietly satisfy it.

## 7. What this owes to earlier work

**Empowerment.** Alexander S. Klyubin, Daniel Polani and Chrystopher L. Nehaniv, *Empowerment: A Universal Agent-Centric Measure of Control* (2005), define an information-theoretic capacity of an agent's actuation channel. This supplies a precise precedent for distinguishing actions from distinguishable controllable consequences. It does not by itself specify CE's protected bearers, service vocabulary or no-loss rule. [Primary paper, University of Hertfordshire repository](https://herts-repo-prod.herts.cdl.cosector.com/id/eprint/282/1/901241.pdf).

**Causal entropic forces.** A. D. Wissner-Gross and C. E. Freer, *Physical Review Letters* **110**, 168702 (2013), construct a causal path entropy and exhibit tool-use and cooperation-like behaviour in simple physical systems. That is a relevant finite-horizon precedent, not a derivation of an ethical objective. The present note's objection to raw path counts is its own: a path vocabulary and its probabilities do not supply CE's choice of meaningful options. [Primary paper](https://cfreer.org/papers/PhysRevLett_110-168702.pdf), [DOI](https://doi.org/10.1103/PhysRevLett.110.168702).

The contribution here is deliberately narrower than a new theory of capabilities or control: an explicit contract, a partial comparison, two capacity readings and a correction exposed by CE's own miniature. Neither cited paper establishes this proposal empirically.

## 8. What remains unmeasurable, and what that means

**No global cardinal value:** there is no justified common unit for all meaningful configurations, all bearers and all horizons. A heat-death zero does not supply a unit, an aggregation rule or an ordering of everything above zero.

**No exhaustive future vocabulary:** unknown inventions and unknown ecological dependencies cannot be entered into today's complete checklist. This is partly missing knowledge, partly the open-ended nature of the proposed object. This note proves no general impossibility theorem about measuring it.

**No universal no-loss certificate:** finite data cannot certify every individual's options forever. A model can prove an invariant under its assumptions; it cannot establish that its assumptions cover the whole world. Marginal menus also cannot substitute for agency or joint feasibility.

These gaps **do not sink the bounded comparison claim**. A named feasible capability lost, an infeasible advertised gain, a broken resource bound or a failed repair promise can refute a particular certificate. They **do block the stronger claim** that CE already measures universal value or that directional language resolves all move-level measurement.

The rule “prefer preservation plus expansion” is a normative selection, not an empirical law. Its particular predictions about feasibility and generative capacity are testable. Treating every failed comparison as “the frame was too small” would destroy that distinction.

**Strongest objection still standing:** the instrument can be exact about the wrong demands. Registering them prevents retrospective gaming; it cannot prove that omitted demands or dependencies do not matter. The field question is whether useful strict inclusions survive independent attempts to add those omissions, rather than dissolving into incomparable or unknown cases.

## Proposed changes to the roster

For Tom to rule on; `propositions.ts` is unchanged:

- **`option-space-measurability`: retain `open`.** Replace “the move-level measure is no longer open” with: “Finite, explicitly bounded comparisons can be certified by feasible-set inclusion. General move-level certification, relevant coarse-graining, generative capacity and scope completeness remain open. A global scalar is unnecessary for this partial order.” Link this note as `forming` evidence.
- **`option-space-as-chess-moves`: qualify its open questions.** Add: “Which transitions admit a preservation certificate including costs, joint feasibility, agency and continuation? When does evidence establish a direction, rather than suggest one?” No status change proposed here.
- **`configuration-generates-configuration`: retain `contested`.** Add the distinction between measured preparation/repair capacity and a claim that its growth accelerates. The miniature establishes neither compounding nor unlimited recursion.

**Epistemic ledger:** the conditional containment argument is `derived` mathematics under explicit definitions; the miniature's printed numbers are exactly reproduced within those rules; the proposed operational interpretation remains `forming`; CE's broader value identification remains `contested`. None is promoted to an `established` economic finding.

**EXPLICIT GAPS:** no household data were collected; no general recursive certificate was constructed. The separate Distinction Physics repository was not read: this worker's final scope instruction confines file access to this checkout. The argument relies on CE's checked-in selection primitive, not an assumed verification of DP's ontology.

**Tomorrow's question for Tom:** will CE explicitly accept a bounded partial order that sometimes returns “unknown” or “incomparable”, and withdraw the claim that move-level measurement is already settled? If yes, the next empirical step is one registered household comparison, including its repair capacity and affected outsiders.
