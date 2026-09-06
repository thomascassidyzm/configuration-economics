# CLAUDE.md - Project Context for AI Assistants

## Project Overview

**Configuration Economics** is a living epistemic work that applies physics-grounded accounting to economic value. It is the sibling of **Distinction Physics** (2025), not its application: the two works converged independently on the same least-action root — the cost of holding a distinction over time, against a floor that does not move, and the fact that the cheap path has to be searched for. DP reached it from learning; CE reached it from accounting. Neither is downstream of the other.

**Core thesis**: Value = configurations that expand future option space under bounded energy flux.

## Current State (July 2026)

> As of v0.11.0 the notion of "drafts" is retired: there is no backstage. New thinking enters on the settledness spine at `forming` (published, live, not yet load-bearing) and climbs in public. Status is now a *trajectory* — each node carries a `statusHistory` — and the climb is watchable on `/motion`.

> **The live edge is now `/open`** (`src/content/open/`). This is where forming nodes get made, not just watched: a Six-Hat evaluation method, an iterative-search lens, and a growing set of worked treatments (spheres run through the lens end to end — the ratchet cell, the second commodity, the stowaway curriculum, and earlier evaluations). The register of in-flight work — spheres to run, artefacts to conceive, intellectual lines to close, forming nodes tracked as they move — lives in `src/content/open/BACKLOG.md`. Don't hand-maintain a count of documents here; read the directory (`ls src/content/open/`) or the backlog for current state.

### What Exists
- **Proposition nodes** with surface text + underlying logic — live count and buckets are in `propositions.ts` (don't hard-code them here; see "Proposition roster" below)
- **Essay 1** (11 sections) mapped to propositions
- **Alexander** (the Guide) - proposition-aware epistemic companion. As of v0.7.0, mounted on every grokkable surface (essay, overview, explore, research-frontier, lineage, objections, applications/moves, attack, practice) with mode-adaptive register tuned to each surface's resolution.
- **Epistemic status markers** - forming, established, derived, contested, open
- **/motion** - the settledness spine made watchable: when each node entered, at what rung, which have climbed, and the live `forming` edge
- **/explore page** showing all propositions; each premise is individually attackable (⚔ control opens the guide in premise-defense mode)
- **/applications/moves** - the local Δω rule operating on six worked cases, plus Alexander wielding it on reader-supplied moves
- **/lineage** - predecessors, debts, and CE's specific delta against each
- **/objections** - the strongest whole-framework attacks engaged with steelman + response + concession
- **/attack** - per-premise stress-testing. Three worked examples (one per epistemic-status tier) as steelman → response → concession → blast-radius (blast-radius chips computed live from the link graph). The third credibility surface; the format's sharpest self-demonstration.
- **/open** - the work in the open: applications, evaluations, the method, and the register, published as they happen. Index at `src/pages/open/index.astro`, individual documents rendered from `src/content/open/*.md` via `src/pages/open/[slug].astro`. See `src/content/open/BACKLOG.md` for the live register and `NOTES-six-hat-method.md` for the evaluation method itself.
- **/method** - the Six-Hat evaluation method surfaced as its own navigable page: the method plus links to every run and treatment it has produced.
- **Version + build tracking** (semantic version + git hash)

### Key Files

```
src/
├── content/
│   ├── propositions.ts      # proposition nodes with logic + epistemicStatus (source of truth)
│   ├── status-history.ts    # per-node statusHistory backfill + getStatusHistory/hasClimbed
│   ├── version-history.ts   # Version-grain changelog
│   └── essay-1/
│       └── config.ts        # Essay section metadata
├── lib/
│   ├── guide-prompt.ts      # Alexander's system prompt + proposition index
│   └── version.ts           # Version tracking
├── pages/
│   ├── index.astro          # Landing page
│   ├── essay/index.astro    # Main essay with Guide panel
│   ├── explore.astro        # Proposition browser
│   ├── lineage.astro        # Predecessors and CE's specific delta
│   ├── objections.astro     # Strongest attacks engaged
│   ├── applications/
│   │   └── moves.astro      # Worked Δω examples
│   └── api/guide.ts         # Claude API endpoint
└── components/
    └── GuidePanel.astro     # Right-side Guide interface
```

### Proposition roster & provenance

Deliberately **not** duplicated here — a hand-maintained roster and bucket-count
line drift on every release and are a maintenance pain. The source of truth:

- **The roster + each node's epistemic status** → `src/content/propositions.ts`.
- **Each node's per-version climb** → its `statusHistory` (in `propositions.ts`,
  backfilled in `src/content/status-history.ts`).
- **What changed per version** → `src/content/version-history.ts`.
- **Live bucket counts** → read `propositions.ts`, or the status filter on `/explore`.

Snapshot at v0.11.0 (will drift — verify against `propositions.ts`, don't trust this line): 35 nodes across five rungs — `forming` / `established` / `derived` / `contested` / `open`. The sole `open` node is `option-space-measurability`, the framework's central open problem. `forming` is the entry rung for new thinking (the first three: `held-value-not-reachable`, `coordination-bounds-reachability`, `pattern-intelligence-constraint`).

## Architecture Decisions

### Propositions, Not Graphs
- Text remains canonical; propositions support, not replace
- Nodes must be meaningful in isolation
- Links are non-semantic ("links to" only, not typed relationships)
- Restraint is a feature - don't expand surface area prematurely

### Alexander Integration
- Receives section context via `currentSection` / `currentSectionId`
- Propositions injected based on current essay section (see `SECTION_PROPOSITIONS` mapping)
- Should reference propositions naturally when relevant, not constantly
- Uses "CONTEXT AWARENESS" section to understand "this section" queries

### Epistemic Status (the settledness spine)
- **Forming**: The entry rung. Published and live, not yet load-bearing — new thinking enters here and climbs in public. There is no "draft" backstage.
- **Established**: Grounded in physics, widely accepted
- **Derived**: Follows logically from established claims
- **Contested**: Reasonable disagreement exists
- **Open**: Genuinely unresolved question

Status is a *trajectory*, not a fixed label: each node carries a `statusHistory` recording the version it entered each rung, rendered as a ribbon on `/explore` and along the version axis on `/motion`.

## Theoretical Foundation

### Convergence with Distinction Physics
Configuration Economics and Distinction Physics (separate project at `/Users/tomcassidy/distinction-physics/`) are two arrivals at one root, reached by different routes:

- **Distinction Physics**: Distinctions are primitive, cost energy, observers have finite budgets
- **Configuration Economics**: Configurations (patterns of distinctions) expand or contract future distinction-making potential

**The shared root** (ruled September 2026, CANON C4 — *convergence, not inheritance*): a bounded, persistent observer holds distinctions; holding them costs energy over time against a finite budget; every change of configuration is a path with a cost; nothing outside physics selects the cheap path for free, so it has to be searched for. DP found this shape from learning in 2025, CE from accounting in 2026. CE's maintenance cost, its observer class, its exergy floor and its rig were each found from the economics side and only then recognised as the same shape — which is why this is convergence and not derivation, in either direction.

CE's main argument stands on non-equilibrium thermodynamics + ecological economics (the v0.2 direction, April 2026, see `PLAN.md`), and that remains true: a reader who rejects DP entirely still has to answer CE. But the reason is not that CE cut a cord it once depended on. CE was built on its own legs by a route that happens to meet DP's at the root, and an argument that stands on its own is worth more than one that leans on a sibling. DP is the preferred foundational vocabulary for the same root said natively, not a grounding CE needs. A specific §4.2 variational bridge is worked out as one optional formalisation of option space.

### Option Space Definition (Working)
> **Option Space** = Future distinction-making potential

A configuration with high option space enables many stable distinction-patterns to be realized with bounded energy. This connects to:
- Lee Cronin's Assembly Theory (backward complexity)
- Our need for forward-looking measure (Option Potential)

### The Viable Objective
> Prefer moves that keep R_living(C, B, T) open for every major class of life and every relevant horizon; reject moves that asymptotically empty it.

A no-regret criterion over moves, not a scalar maximisation over states. Closer to *first do no harm* than *maximise this number*. State-comparison is the static frame (partial order over configurations); move-evaluation is the dynamic frame (Δω over horizons). Both are needed.

Earlier framings as "maximise durable flourishing per unit of bounded throughput" were tighter to read but smuggled in an aggregation rule the criterion does not require. See `viable-objective` (P22) and `option-space-as-chess-moves` for the v0.2.0 reframe.

## Development

```bash
npm install          # Install dependencies
npm run dev          # Dev server (localhost:4321)
npm run build        # Production build
```

Environment: `ANTHROPIC_API_KEY` required for Guide functionality.

Deployed on Vercel - auto-deploys from main branch.

## Open Questions

1. **Coordination mechanisms under physical constraint** - Markets may be part of the problem; left intentionally open
2. **How to measure option space empirically** - Assembly Theory connection explored but not resolved
3. **How much should Alexander lead vs follow** - Currently reactive, could be proactive

## Roadmap (see PLAN.md)

- **Phase 1**: Alexander Integration ✓ (v0.1.5)
- **Phase 2**: Reader Orientation ✓ — `/open` explains itself in-surface (the open-work banner on every document), and `/method` orients a reader to how the work gets made
- **Phase 3**: Entry Points (question-based navigation) — still open
- **Phase 4**: Adversarial Testing (agents attack propositions) ✓ — `/objections` + `/attack` surfaces; per-node, the adversarial pass ships *in-surface* with each forming node; and the Six-Hat method (`/method`) is the adversarial pass run on candidate moves *before* they become propositions at all
- **Current push**: growing the `/open` register — running the Six-Hat method and the iterative-search lens across more spheres, closing the intellectual lines that let `forming` nodes climb. See `src/content/open/BACKLOG.md`, not this file, for the live list.

## Related Projects

- **Distinction Physics** (`/Users/tomcassidy/distinction-physics/`) - Sibling meta-theory, actively evolving, sharing CE's root by convergence rather than descent (CANON C4, ruled September 2026). CE treats it as preferred foundational vocabulary for that root, not required grounding (see `PLAN.md` v0.2 direction).
- CE is not downstream of any DP version, and DP is not downstream of CE. The two track independently; where they meet, they meet at the least-action root, not at a hierarchy.

## Style Notes

- Calm, invitational, legible design
- Dark theme with blue accent (#4a9eff)
- Fonts: Cormorant Garamond (display), Sora (body), JetBrains Mono (code)
- No preaching, no urgency - let the physics speak
