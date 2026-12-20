// Version history for Configuration Economics
//
// Living-epistemic-work provenance: this file enumerates what changed in each
// version. Code-level history lives in git; this file is the human-facing
// summary of substantive moves at the version-grain.
//
// Convention (from src/lib/version.ts):
//   Major: launch milestones or fundamental framework changes
//   Minor: new propositions, significant rewrites
//   Patch: refinements, fixes, code improvements

export interface VersionChange {
  added?: string[];
  revised?: string[];
  structural?: string[];
}

export interface VersionEntry {
  version: string;
  date: string;       // ISO YYYY-MM-DD
  title: string;
  summary: string;
  changes: VersionChange;
}

export const VERSION_HISTORY: VersionEntry[] = [
  {
    version: 'v1.0.0',
    date: '2026-12-20',
    title: 'Launch — Change the configuration',
    summary: 'Configuration Economics opens its 2026 work to new readers. The launch essay brings the argument together at forming: physical constraints, selection, worse-for-none, symmetry and continuity, and the recursive ratchet. This is a publication milestone, not an upgrade to any proposition. Option-space measurability remains open; the cells have not proved re-levelling, and preserving reach does not settle the loss of positional lead.',
    changes: {
      added: [
        'Change the configuration — the forming launch essay at /open/NOTES-launch-essay, linked from /open and now the first reading link on the home page.',
        'Carries into 2027 — forming propositions; the rig’s decisions on the finite horizon, pairwise conflict costs and narrative fidelity; and testing the two ratchet questions on a case.',
      ],
      revised: [
        'The front door introduces the work to a reader arriving cold, with routes into the argument, drawings and unresolved measurement question.',
      ],
    },
  },
  {
    version: 'v0.12.0',
    date: '2026-07-03',
    title: 'The register reconciled — five nodes climb onto the spine, and one climbs on it',
    summary: `The capture rule (published live 2026-07-02) says the threshold for capture is existence, not merit — merit is decided by the climb, in public — and that promotion into the canon roster is a climb event, not a capture event. By this version the /open register and the spine had diverged: four candidates from the ratchet-cell run, plus one structural insight surfaced at the tail of the second-commodity run, had lived and been refined across three gated treatments (ratchet cell, second commodity, forest school) without appearing in propositions.ts. This version reconciles the registers. Each node enters synthesised from all three runs, not just its original capture, and each ships in-surface with its sharpest adversary, per house style. And the spine records its first same-version climb: the-closing-window entered at forming and climbed to contested inside this release, because its own stated climb condition — a third domain's residue is (or is not) a race — fired on the "(or is not)" branch: the forest-school domain's residue is a window that opens on a known date (~2028 curriculum reset), which reshaped the claim from a law about races into a typology of clocks. The reshaped claim, not the original, is what climbed; the rent/protection line it is gated by remains a judgment rather than a measurement, which is exactly the disagreement the contested rung marks.`,
    changes: {
      added: [
        'bridge-catchment (forming) — the bridge test\'s first adversarial run turned its binary into a gradient: a bridge has a catchment, and the real questions are who the bridge reaches and what carries the rest, priced not moralised. Carries the median-bar discipline (a design whose median adopter needs forcing still fails, full stop), the adopter-unit rule from the forest-school run (the unit is whoever must act for the value to arrive), and the need/slack inversion at the catchment\'s edge (fuel poverty; schools in special measures). Ships with its adversary: gradient-ising the test risks making the gate unfailable.',
        'institutions-precipitate (forming) — durable commons crystallise out of trades rather than being erected ahead of them: governance after value, ownership as residue. Refined across all three runs: precipitation requires rails (second-commodity — a fare layer that cannot hold a reserve must quasi-found); unforced precipitation is possible but slow and thin, and the precipitate can occlude (forest-school — the association that now guards its definition against the widest catchment). Ships with its adversary: survivorship and scope, with the in-domain counterexample (the 1988 national curriculum, a founding act that worked) honestly logged.',
        'find-the-waitlist (forming) — a lens instruction on the spine: scan for queues before computing anything, because an unsubsidised, unexhorted queue for a non-positional good means the adoption experiment has already run and points at the binding constraint. Three runs in: one true positive (the waitlisted energy club), one honest empty result (shared mobility), one function-level generalisation with a precision finding (schooling: the queue is for the function, not the instance — teachers queueing at the photocopier are not queueing for wellies). Ships with its adversary: waitlists lie.',
        'the-closing-window (forming → contested, both inside this version) — the political residue of a permission-minimising design is a clock, not a wall. Entered as the race form (two data points, the minimal-permission-surface doctrine); the second-commodity run added a measured width (~3–4 years) and the concede-the-race strategy; the forest-school run delivered the stated climb condition on its negative branch — a scheduled opening, not a race — reshaping the claim into a typology of clocks (race / revocable exemption / scheduled opening). Ships with its adversary: the recklessness licence, answered by the rent/protection line, which remains a judgment — the disagreement contested marks.',
        'the-cell-compounds (forming) — the cell is the unit that compounds, not the commodity: the first commodity pays the founding cost once (origination, incorporation, trust, the billing rail) and every later commodity inherits it at marginal cost. Energy was not the first treatment; it was the first rail. Confirmed by inversion in the forest-school run: the ladder climbs exactly as far as the rails it can inherit, and stalls where they end. Ships with its adversary: one rail so far — a cell with a single commodity is indistinguishable from a project.',
      ],
      revised: [
        'Alexander wired to all five nodes: the /explore forming-edge context extended, and each node surfaced in the essay sections it bears on (bridge-catchment on universal-participation; institutions-precipitate and the-cell-compounds on what-replaces; the-cell-compounds on configuration-value; find-the-waitlist on throughput-proxy; the-closing-window on inevitability).',
        'The proposition count in Alexander\'s prompt is now computed from the roster (PROPOSITIONS.length) instead of hand-maintained — it had drifted to "30" against a roster of 37, and would have drifted again with this release\'s 42.',
      ],
      structural: [
        'v0.11.1 backfilled into this history: it had bumped version.ts (the coordination-bounds-reachability climb) without a version-history entry, which also left /motion\'s date-sorted version axis unable to place it.',
      ],
    },
  },
  {
    version: 'v0.11.1',
    date: '2026-06-29',
    title: 'First climb on the live spine — coordination-bounds-reachability reaches established',
    summary: `The first real climb under the v0.11.0 regime: coordination-bounds-reachability, one of the three nodes that entered at forming when the draft wall came down, migrates to established. The coordination/enclosure edge of the reachable set held across multiple worked applications (the Ogwen DNA-economy evaluation; route-around-the-chokepoint, which is its infrastructure corollary) and became load-bearing for downstream nodes — which is what the climb records. Entered in this history retrospectively at v0.12.0; the climb itself was recorded inline in the node\'s statusHistory when it happened.`,
    changes: {
      revised: [
        'coordination-bounds-reachability climbs forming → established: the reachable set being bounded by coordination and enclosure as well as physics is now load-bearing (route-around-the-chokepoint and cleanliness-and-scale both stand on it); its surface rewritten from the entered-as-forming register to the has-since-climbed register.',
      ],
    },
  },
  {
    version: 'v0.11.0',
    date: '2026-06-18',
    title: 'The draft wall comes down for good — forming enters the spine, and the climb becomes watchable',
    summary: `A Living Epistemic Work cannot keep a backstage. v0.2.0 collapsed the draft/canon queue in editorial practice but left the word "draft" — and a /drafts surface — standing, which kept smuggling the dead binary back in: draft implies not-yet-real, will-be-replaced. This version retires the notion entirely. The settledness spine gains an entry rung, forming — thinking that is published and live but not yet load-bearing — so a node no longer has to arrive already-settled; it can enter at the bottom and climb in public. Status stops being a fixed label and becomes a path: every proposition now carries a trajectory, and the climb is rendered as a ribbon on /explore and as a dedicated surface, /motion, where the whole canon's migration is laid along the version axis. The histories are backfilled honestly from the version-grain record — and they show, plainly, that almost every legacy node entered straight at derived or contested, because the old regime thought claims through behind the wall before letting them appear. That flatness is not hidden; it is the evidence for the reform. This is the format applying its own thesis to itself: the work asks economies to thaw frozen value back into the reachable set, and here it does the same to its own backstage.`,
    changes: {
      added: [
        'forming — a new entry rung on the EpistemicStatus spine. Published and live, not yet load-bearing. A node enters here and migrates up in public; there is no draft, no pre-canon queue. Rendered on /explore (filter chip, legend, badge) and /format (epistemic grid).',
        'Status trajectories — every proposition now carries a statusHistory (version + rung per step), backfilled for all existing nodes in src/content/status-history.ts from the version-grain record. getStatusHistory / hasClimbed helpers; inline node history takes precedence over the backfill so going-forward climbs are recorded as they happen, not reconstructed.',
        'StatusRibbon component — the per-node face of the climb on /explore: a compact trail showing when each proposition entered and at what rung, the live rung emphasised, genuine migrations (viable-objective, substitution-limits) drawn with connectors.',
        '/motion — the canon laid along the version axis. Every entry and migration in order, the nodes that have actually changed rung called out, and a live "forming now" edge. The surface where the format shows its own evolution on the same spine as its claims.',
        '/open — the work in the open: a published surface for the live working material (applications, evaluations, the Six-Hat method, and the register of what is next), each rendered with its uncertainty on its face. The counterpart to retiring drafts: not a backstage queue but the thinking itself, published as it happens. First contents: the Ogwen DNA-economy application and its full six-hat evaluation, the evaluation method, the explanation-layer direction, and the backlog.',
        'cleanliness-and-scale (forming) — generalised out of the Saudi-football-legal six-hat run (/open): where a large flow of value is tied to credible harm, the amount you can take and the cleanliness of taking it are inversely correlated, because your own legitimacy is the product the harm buys — so sincerity launders more efficiently than cynicism. The clean configuration exists but is small and adversarial (profit by resisting the harm, not receiving its coin). Carries the four-test line (counterparty / forum / brand-spend / indivisibility) that separates floor-raising from laundering; ships with its adversary (the abandon-the-field objection).',
        'route-around-the-chokepoint (forming) — generalised out of the Ogwen evaluation (an application throwing off a principle): the binding boundary on a reachable configuration is often a control chokepoint (the regulated grid, where electrical and political power coincide), not a physical limit; the move is to architect at the largest scale that stays below the chokepoint (building-and-cluster, behind the meter) and own it collectively — else it is the comfortable seceding to private abundance. The control-chokepoint corollary of coordination-bounds-reachability; ships with its adversary (the secession objection; inter-cell equity unresolved).',
        'Three nodes enter at forming — the first real climbers on the new spine. held-value-not-reachable (frozen capital: held value that is not reaching anything is mispriced as wealth — the idle car, the once-a-year drill). coordination-bounds-reachability (frozen capability: the reachable set has a coordination/enclosure edge independent of the physical one — physically-buildable configurations held apart by who owns and is paid for what; the unbuilt best phone, the unmade orphan-disease cure, the billionaire who cannot buy what coordination would have produced). pattern-intelligence-constraint (the keystone: the possibility space yields to action × pattern-intelligence — action is energy × time, Distinction Physics\' S = ∫E dt; pattern-intelligence is the search for the least-action path that nature selects for free but the not-yet-built must have found for it; difficulty is action-magnitude, not a category, and only physical invariants wall off the possibility space; AI read as the largest available amplifier of the reachable set, not a throughput multiplier — and, by the asymmetry, the largest available hazard depending on aim). All three sit at forming by design: the line between frozen, unbuilt, and enclosed-because-funding is the real undone work.',
      ],
      structural: [
        'The notion of "drafts" is being retired: the spine now carries live thinking at forming, so there is no role left for a pre-canon queue. Provenance belongs in git and in this history; live thinking belongs on the spine or on /research-frontier. The /drafts surface is on its way out as its remaining live material is rehomed. The format is itself a living epistemic work — changing it as the work demands is not drift but fidelity.',
      ],
    },
  },
  {
    version: 'v0.10.0',
    date: '2026-06-07',
    title: 'Naming the infinite game — Carse enters the canon, and the board becomes a bridge',
    summary: `The work has described itself from the outside in — on its author's own site — as an invitation to an infinite game in James Carse's sense: the point is not to win or finish it but to keep it going and bring others in. That framing had never entered the work itself. v0.10.0 brings it inside. A new proposition, infinite-game, names what the viable objective has been all along: a finite game is played to win and ends in a win; an infinite game is played to continue the play. The no-regret viable objective is the rule of an infinite game — it admits no winning move, only the refusal of game-ending ones — and option space is that game given a thermodynamic substrate. James Carse joins the lineage beside Aubin and Snowden (who give the method of staying in play) and paired with Buckminster Fuller (the generative means the purpose serves). And /polychess is recut to match: the win and the high-score are gone; the only outcome that means anything is ending the game, and the board now exists to deliver one turn — you try to win, you find you cannot, and you arrive at the game that has no win. The finite game was the bridge; the infinite game is the far side.`,
    changes: {
      added: [
        'infinite-game (contested) — names the framework\'s telos in James Carse\'s terms: the viable objective is the rule of an infinite game (continue the play; make no move that ends it), and option space is that game given a thermodynamic substrate. Brings the work\'s own public framing into the canon; pairs Fuller (means) with Carse (purpose). Inbound from viable-objective, value-option-space, and option-space-as-chess-moves; wired into Alexander on essay 7 and 7.5.',
        'James P. Carse (Finite and Infinite Games, 1986) added to /lineage cluster 5, beside Aubin and Snowden — they give the method of staying in play, Carse names what staying-in-play is for. CE\'s delta is the thermodynamic substrate.',
      ],
      revised: [
        '/polychess recut from a game-to-win into a bridge to the infinite game: the win-state and the openness high-score removed; the GDP number reframed as the finite player\'s scoreboard whose pursuit ends the game; the experience now turns on discovering the board cannot be won, then hands off to the infinite-game proposition and the Carse framing.',
      ],
    },
  },
  {
    version: 'v0.9.0',
    date: '2026-06-06',
    title: 'The generative turn — lead with generation; coordination as move-evaluation',
    summary: `For eight versions the work entered through its cost side: throughput is cost, the inheritance is being burned, physics is being ignored. All true — and all a charge sheet, and a charge sheet enrols no one. v0.9.0 re-sequences the work to enter through generation instead. The essay's orientation now opens on the generative claim — value is not stored but made; configuration generates configuration; the economy's task is to keep that generative game open — and lets the familiar cautions arrive as the single failure mode they always were: the engine run down. Nothing is softened and no status marker moves; the optimism is earned from the generative physics, not from promoting a hope to a fact. The same turn surfaces the framework's most conspicuous silence as a proposition rather than a gap. coordination-as-move-evaluation reframes the open question of what coordinates an economy once labour is no longer the allocator — not as the search for a right price, but as distributed local Δω-evaluation across many boards. A direction, drawn with conviction; the mechanism itself is kept open. And /polychess makes the move-rule playable: a reader feels option space open and close rather than being argued into it — the work's answer to "words may not be enough."`,
    changes: {
      added: [
        'coordination-as-move-evaluation (contested) — the reframe of the framework\'s central open political question. Coordination for a generative economy is modelled as distributed, local move-evaluation (Δω) across multiple observer-relative boards, not as the discovery of a single market-clearing price. Six constraints any mechanism must satisfy, and five comfortable failure modes (single-number trap, central-planner trap, legibility-decay, deprivation relapse, one-board recapture), are named; the institutions themselves are left explicitly open. Linked inbound from labour-as-allocator, participation-limits, and coordination-wealth, and into Alexander\'s context on /essay §6–§7.5.',
      ],
      revised: [
        'Essay §0 (Orientation) re-led with the generative reframe ("Keep the Game Open"): value as a flow into the adjacent possible, the economy\'s question restated as "is the engine still running?", and the cost-side propositions repositioned as the engine run down rather than as the headline. The descriptive-not-prescriptive commitment and every epistemic-status marker are preserved.',
      ],
      structural: [
        '/polychess — an interactive teaching surface where a reader plays move-cards across four boards and feels option space open and close, making the local Δω rule and the polychess reframe experiential rather than argued.',
      ],
    },
  },
  {
    version: 'v0.8.0',
    date: '2026-05-28',
    title: 'Attack a premise — the format demonstrates itself',
    summary: `The format's central claim has been that a claim is not a monolith — it is an explicit set of premises with an epistemic status and a connective neighbourhood, so any single premise can be stress-tested on its own. v0.8.0 makes that claim operable. A new /attack surface lets a reader target one premise and get a four-step response from the guide: steelman the strongest version of the attack, respond from canon, concede what the attack legitimately costs, and trace the blast radius — which connected propositions actually lean on the premise and which survive without it. Three worked examples span the epistemic-status tiers (an established premise, a contested premise, an open premise) to show the response calibrates to confidence: the established premise gets a strong defence and a scope-level concession; the open premise is not defended at all, only located. The same affordance is wired in-place on /explore: open any proposition's logic and each premise carries an attack control. This is the demonstration a printed paper cannot offer — interactive, per-premise falsifiability over the work's own dependency structure.`,
    changes: {
      added: [
        '/attack page — three worked premise-attacks, one per epistemic-status tier. `exergy-not-energy` (established): the attack that the closed-system idealisation is wrong, answered by showing exergy is the open-system-correct currency; concession is about operationalisation, not truth. `value-option-space` (contested): the teleology/circularity attack on the keystone premise, answered structurally via selection rather than intention; concession names the genuine is-to-value gap that the contested status marks. `option-space-measurability` (open): the vacuity attack, not defended — the honest split between the open global measure and the operational local Δω, conceding the state-comparison ambitions while keeping the move-level procedure. Each case carries a steelman → response → concession → blast-radius structure, with blast-radius chips computed live from the link graph so they cannot drift from canon.',
        'Per-premise attack control on /explore — opening a proposition\'s logic now shows an ⚔ attack affordance on every premise. Clicking hands the guide that exact premise in premise-defense mode.',
        'New ReaderMode value: `attack`. The guide adopts a premise-defense register bound to the targeted premise, calibrated to its epistemic status: a strong defence and small concession for `established`, genuine give-and-take for `contested`, and "this isn\'t settled — here is the candidate, here is what would close it" for `open`. An `open` premise defended as if established is explicitly named as a failure of the mode.',
        'New `attackFocus` field on GuideContext (proposition id + premise text). buildPromptWithContext injects an ATTACK FOCUS block naming the targeted claim, its full premise list, its status, and its connective neighbourhood, with an explicit instruction to judge real dependence rather than echo the non-semantic link list.',
        'New SECTION_PROPOSITIONS entry for `attack` (the three worked-example propositions plus the keystone). New AVAILABLE SURFACES entry for /attack. GuidePanel URL inference routes /attack → attack mode; the panel exposes an `attackPremise()` entry point that pre-fills the input rather than auto-sending, so no billed model call fires on a click.',
        'New `getDependents` and `getNeighbourhood` helpers in propositions.ts (inbound and combined links) backing the blast-radius computation.',
      ],
      structural: [
        '/attack linked from index.astro, /overview footer, /research-frontier footer, /objections footer, and /lineage footer. It is the third member of the credibility apparatus alongside /lineage (inheritance) and /objections (defended ground): where /objections engages whole-framework attacks chosen in advance, /attack hands the reader the scalpel for any premise of any proposition, including ones no one has attacked yet.',
      ],
    },
  },
  {
    version: 'v0.7.0',
    date: '2026-05-19',
    title: 'Alexander present on every grokkable surface',
    summary: `Alexander, the guide, is now mounted on every surface where there is grokkable text — not just on /essay and /applications/moves. The mode-adaptive register that has existed since v0.1.5 is now actually reachable everywhere it was designed for: /overview adopts overview register, /explore adopts explore register, /research-frontier adopts research-frontier register, /lineage and /objections gain dedicated registers (predecessor-mapping and critique-response companions), /practice reuses overview. Each surface gives the reader the same calm guide tuned to the resolution that surface is operating at.`,
    changes: {
      added: [
        'Two new ReaderMode values: `lineage` (predecessor-mapping companion — surfaces both inheritance and CE\'s delta, cites by proposition id, names framing differences rather than papering over them) and `objections` (critique-response companion — steelmans the objection fairly, gives the response leaning on canonical proposition ids, names the concession, and flags the three genuinely-open structural critiques rather than pretending they are answered).',
        'New SECTION_PROPOSITIONS entries for `lineage` (the "What CE adds" set: observer-relative-option-space, option-space-as-chess-moves, asymmetry-of-option-space-change, configuration-generates-configuration, configuration-not-information, labour-as-allocator, viable-objective) and `objections` (the propositions doing load-bearing work in the five engaged responses).',
        'GuidePanel mounted on /overview, /explore, /research-frontier, /lineage, /objections, /practice. Layout reserves 460px on the right on screens wider than 1100px; below that the panel collapses to a mobile trigger. URL inference routes /lineage→lineage, /objections→objections, /practice and /changelog→overview register.',
      ],
      structural: [
        'The mode-adaptive register architecture from v0.1.5 is now fully realised. Modes that were defined but dormant on most surfaces (overview, explore, research-frontier) are now actually entered when readers land on those pages. The guide is, for the first time, an ambient companion across the work rather than an essay-side feature.',
      ],
    },
  },
  {
    version: 'v0.6.0',
    date: '2026-05-19',
    title: 'Alexander as move-evaluator on /applications/moves',
    summary: `Push 3: the rule becomes an instrument. Alexander is now wired into /applications/moves with a dedicated move-evaluator register. A reader who brings their own move — a policy, an infrastructure commitment, a land-use change, an institutional reform — gets the structured analysis the page's six worked cases use, produced by the framework's own logic. Where the verdict is ambiguous, Alexander says so. Where the move sits near one of the five failure modes in "Where this rule runs out", Alexander names the edge plainly. The credibility apparatus from v0.5.0 backs the verdicts when readers push back: Alexander can defer to /lineage for predecessors and /objections for engaged attacks.`,
    changes: {
      added: [
        'New ReaderMode value: `applications`. Alexander adopts a move-evaluation register when the reader is on /applications/moves. The system prompt names the nine-step structured analysis template (brief description; pre-move R_living; post-move R_living; irreversibility horizon; who bears costs; who bears benefits; what would change the assessment; suggested verdict; reasoning) and instructs Alexander to produce ambiguous verdicts where appropriate rather than forcing certainty.',
        'New SECTION_PROPOSITIONS entry for `applications` injecting the nine move-evaluation-relevant propositions: `option-space-as-chess-moves`, `observer-relative-option-space`, `viable-objective`, `asymmetry-of-option-space-change`, `configuration-generates-configuration`, `option-space-measurability`, `displaced-costs`, `time-asymmetry`, `binding-constraint`.',
        'New AVAILABLE SURFACES section in the system prompt listing all eleven discoverable surfaces so Alexander can point readers to the right route when their question is about *where to go next* rather than *what is true*.',
        '"Bring your own move" CTA on /applications/moves above the verdict legend, inviting readers to engage Alexander in move-evaluation mode.',
        'GuidePanel mounted on /applications/moves (previously essay-only). Layout adjusted to reserve 460px on the right for the panel on screens wider than 1100px; below that the panel collapses to a mobile trigger.',
        'URL inference in GuidePanel updated: `/applications/*` paths now route to `applications` mode automatically.',
      ],
      structural: [
        'CE\'s actionability surface gains its instrument. /applications/moves was previously a museum of worked examples; it is now a venue where the rule is wielded. Pairs with the v0.5.0 credibility apparatus — verdicts produced under pressure can defer to /lineage (the predecessors that make the rule defensibly novel) and /objections (the attacks the rule has survived).',
      ],
    },
  },
  {
    version: 'v0.5.0',
    date: '2026-05-19',
    title: '/objections — the second credibility surface',
    summary: `The long-pending counterargument-engagement draft lands as /objections, pairing structurally with /lineage. Five engaged objections — measurability, degrowth-in-disguise, services economy, decoupling data, Solow substitutability — each as steelman → response → concession. Three attacks recorded as resolved by other work (normatively smuggled propositions, novelty/lineage, solar-flux scale); five recorded as partly resolved (political economy, AI guide trust, AI-symbiotic authorship, living-document instability, category error in epistemic status). Three genuinely open structural critiques named as future work rather than answered weakly.`,
    changes: {
      added: [
        '/objections page — five engaged objections plus resolved-by-other-work and what-remains-open sections. Mirrors /lineage shape with distinct visual treatment for steelman (red left border, italic), concession blocks (blue left border, labelled), and open entries (purple left border, /research-frontier-style). Lineage names openly: the chess-moves frame, observer-relativity, asymmetry, generative dynamics, binding-constraint all carry response load. Every proposition reference by id in backticks; /applications/moves cited as the live demonstration that the rule decides things.',
      ],
      revised: [
        'CE credibility apparatus now complete in v0.5.0: /lineage records inheritance; /objections records defended ground; /applications/moves demonstrates the rule operating on real cases. The three credibility surfaces pair so a reader who finishes the essay can take any route into the apparatus depending on what they want to verify.',
      ],
      structural: [
        '/objections linked from index.astro, /overview footer, /research-frontier footer, /lineage footer. Top-nav of /objections includes /lineage as a sibling credibility surface.',
        'counterargument-engagement.md draft marked as landed in drafts/README.md.',
      ],
    },
  },
  {
    version: 'v0.4.1',
    date: '2026-05-19',
    title: 'Essay §4 integrated with configuration-generates-configuration',
    summary: `Integration pass following the v0.4.0 push. §4 (configuration-value) prose carried the generative-mechanism claim implicitly throughout — "structures that store, transmit, and reuse information"; "compound without proportional energy increase" — without naming the structural move. The integration adds one sentence to the biological-evolution paragraph that names the mechanism (each configured arrangement makes further arrangements reachable; accumulated arrangement lowers the cost of further arrangement), and a clause to the "compound without proportional energy increase" line that surfaces the rate-grows-with-accumulation claim. §4.5 was already tight — the productive/destructive distinction is named in prose; no integration touch needed there.`,
    changes: {
      revised: [
        'Essay §4 configuration-value — added one sentence after the biological-evolution paragraph naming the generative mechanism explicitly. Extended the "compound without proportional energy increase" line with the rate-grows-with-accumulation clause. keyPoints gained a fourth entry on the runaway-when-substrate-preserved point. revisedAt: 2026-05-19.',
        'Alexander system-prompt §4 summary tightened to mention configuration-generates-configuration and the structural mechanism it names. §4.5 summary already current.',
      ],
    },
  },
  {
    version: 'v0.4.0',
    date: '2026-05-18',
    title: 'Generative-side proposition + /lineage page',
    summary: `The expansion-side counterpart to v0.3.0's asymmetry lands as a third v0.7 proposition: configuration-generates-configuration. With it, CE has both faces of the option-space dynamic — fast-local destruction (asymmetry) and slow-systemic compounding expansion (generative). The /lineage page ships alongside, separating the credibility apparatus from the calm essay. Seven predecessor clusters with explicit deltas, and an honest update to how CE relates to Cronin/Walker's Assembly Theory now that the 2023–24 reformulation has closed part of the gap CE had been citing.`,
    changes: {
      added: [
        '`configuration-generates-configuration` [contested] — the expansion-side proposition. Each configured arrangement makes further configurations reachable that were not reachable before; the rate at which new configurations become reachable grows with accumulated configuration. The generative counterpart to asymmetry. Stands on the weaker defensible claim and carries Walker/Cronin\'s stronger time-emergent-from-assembly view without depending on it.',
        '`/lineage` page — seven predecessor clusters (Physical grounding; Configuration as primitive [sub-split into 2a Configuration space dynamics + 2b Capability accumulation]; Complexity, resilience, and breakdown; Labour, allocation, and what economies actually do; Decision under deep uncertainty; Scoping and growth limits; Foundational meta-theory). Each predecessor paragraph closes with CE\'s specific delta. Includes a "What CE adds" tight list and a note on novelty. Linked from the index, overview, and research-frontier footers.',
      ],
      revised: [
        'Predecessor architecture for CE: Kauffman, Fuller, Walker/Cronin (assembly theory and its 2023–24 reformulation) folded in. James C. Scott folded into the labour-and-allocation cluster on the legibility theme. Taleb dropped — intellectual convergence partial; brand-association cost exceeds lineage benefit for a public-facing page.',
        'CE\'s relationship with Cronin/Walker updated honestly: the 2023–24 work closes part of the gap CE had been citing about Assembly Theory being backward-only. The framings now overlap more than they diverge; the relationship is collaborative rather than corrective.',
        'Bucket counts: 1 established / 19 derived / 9 contested / 1 open. 30 propositions total.',
        'SECTION_PROPOSITIONS updated to surface configuration-generates-configuration in essay sections §4 (configuration-value), §4.5 (configuration-not-information), and §7 (viable-objective).',
      ],
      structural: [
        'Backlinks added from value-option-space, option-space-measurability, option-space-as-chess-moves, and asymmetry-of-option-space-change to configuration-generates-configuration.',
        '/lineage linked from index.astro, /overview footer, /research-frontier footer.',
      ],
    },
  },
  {
    version: 'v0.3.2',
    date: '2026-05-18',
    title: 'Cross-links and navigation closed around the v0.7 push',
    summary: `Mechanical finishing touches on the v0.7 integration. Seven existing propositions gain backlinks to the new v0.7 propositions where the relationship is meaningful in both directions. /overview and /research-frontier now point at /applications/moves alongside the existing route map — the rule's operational surface is now discoverable from both the structural-view modes and the open-boundary mode.`,
    changes: {
      structural: [
        '`work-wrong-question` (P4) and `participation-limits` (P5) → linksTo `labour-as-allocator`. The historical predecessor is now reachable from the propositions it underwrites.',
        '`prevention-over-repair` (P9), `time-asymmetry` (P11), `transition-fragility` (P19), `viable-objective` (P22), and `option-space-as-chess-moves` (P26) → linksTo `asymmetry-of-option-space-change`. The structural justification is now reachable from each proposition that leans on it. Strongest backlink: P22, where the asymmetry is the missing premise that turns no-regret from temperament into derived consequence.',
        '/overview footer extended to surface /applications/moves and /research-frontier alongside /essay and /explore.',
        '/research-frontier gains a paragraph naming /applications/moves as the operational counterpart — "where the framework is least open" set against the frontier as "where it is most".',
      ],
    },
  },
  {
    version: 'v0.3.1',
    date: '2026-05-18',
    title: 'Essay §5 and §7 integrated with the v0.7 propositions',
    summary: `Integration pass on the essay. §5 (work-wrong-question) prose now gestures toward labour-as-allocator's structural distinction — allocation as load-bearing, production as its visible form — rather than re-performing the move implicitly. §7 (viable-objective) prose carries a real drift fix: the section was still shipping the pre-v0.2.0 "maximisation of durable human flourishing" framing even after P22 was reformulated to no-regret in v0.2.0. The Alexander system-prompt summary was updated then; the essay's own prose was missed. §7 now ships the no-regret form and names asymmetry-of-option-space-change as the structural reason for it.`,
    changes: {
      revised: [
        'Essay §5 work-wrong-question — opening flipped to put allocation before production; one sentence added naming the allocator-vs-source distinction; "performative activity" sentence layered with the proposition\'s framing ("an allocator continuing to operate after the thing it was allocating has changed shape"). revisedAt: 2026-05-18.',
        'Essay §7 viable-objective — drift fix replacing "maximisation of durable human flourishing per unit of constrained throughput" with the no-regret form from P22\'s v0.2.0 reframe; new paragraph names asymmetry-of-option-space-change as the structural reason no-regret is operationally tighter than expected-value. Humans foregrounded alongside the wider community of life. keyPoints array updated to match. revisedAt: 2026-05-18.',
        'Alexander system-prompt §5 summary tightened to mention labour-as-allocator. §7 summary was already current from v0.2.0.',
      ],
    },
  },
  {
    version: 'v0.3.0',
    date: '2026-05-18',
    title: 'Labour-as-allocator, the asymmetry, and the rule in operation',
    summary: `Two propositions promoted that the framework had been gesturing at without naming: labour as allocation mechanism (not source of value) and the structural asymmetry between option-space destruction and expansion. With them, work-wrong-question gains its historical reframing and viable-objective's no-regret form becomes a derived consequence rather than a stance. A new /applications/moves surface lands alongside, showing the local Δω rule operating on six worked cases — fossil-fuel infrastructure, antibiotic stewardship, stratospheric aerosol injection, soil-regenerative subsidies, copyright term extension, biodiversity offsetting — with two ambiguous verdicts to demonstrate the rule's edges.`,
    changes: {
      added: [
        '`labour-as-allocator` — labour was historically the mechanism by which people were allocated access to life-supporting configurations under scarcity; it was never the source of value. The conflation was tolerable while the allocator tracked configuration-contribution closely enough. As the composition of scarcity shifts, the allocator and the value-source come apart. Status: contested. Lineage: Polanyi (commodity fiction), Graeber (Debt, Bullshit Jobs), Sahlins, Daly, Fuller.',
        '`asymmetry-of-option-space-change` — destruction of option space is typically fast and local; expansion is typically slow and systemic. The asymmetry is structural (gradient-following build vs gradient-releasing breakdown) and explains why no-regret preservation is the operationally tighter rule, not just a conservative temperament. P22 follows from this asymmetry. Status: derived. Lineage: Holling, Walker & Salt, Aubin, Daly.',
      ],
      structural: [
        'New page `/applications/moves` — the framework in operation. Worked Δω evaluation on six real moves spanning all four verdicts (degrading / preserving / expanding / ambiguous). Includes a "Where this rule runs out" section naming five concrete failure modes of move-level evaluation. Demonstrates the rule deciding things on cases that bite back, including non-biophysical cases (copyright) and genuinely ambiguous ones (SAI, biodiversity offsetting). Linked from the index page.',
        'Bucket counts now: 1 established / 19 derived / 8 contested / 1 open. Total 29 propositions.',
        'Two new propositions added to `SECTION_PROPOSITIONS` (work-wrong-question, universal-participation, viable-objective, what-replaces, inevitability) so Alexander surfaces them where relevant.',
      ],
    },
  },
  {
    version: 'v0.2.0',
    date: '2026-04-30',
    title: 'Observer-relativity, chess-moves, drafts/canon wall collapsed',
    summary: `The framework gains a structural answer to "option space for whom?" via Wolfram-style observer-relativity, and an operational counterpart via local move-evaluation in the spirit of Snowden's next-best-move. P22's viable objective shifts from scalar maximisation to no-regret preservation over moves. Three essay sections rewritten to engage the physics-rigour and decoupling literatures directly. Editorial practice changes: drafts no longer queue behind voice-review for canonical promotion; revisions ship straight to canon with a revisedAt date, surfaced as a UI badge.`,
    changes: {
      added: [
        '`exergy-not-energy` — populates the previously empty `established` bucket. What economic activity actually consumes is exergy, not energy. Energy is conserved.',
        '`binding-constraint` — the operative physical constraints are sink capacity, specific materials, and biosphere integrity, not raw solar influx (~175 PW available vs ~18 TW used).',
        '`option-space-as-chess-moves` — local Δω evaluation as the operational counterpart to non-computable global ω. Lineage: Snowden\'s next best move (Cynefin), Aubin\'s viability theory, Real Options theory. Polychess as the implications-layer teaching device.',
        '`observer-relative-option-space` — R_living(C, B, T) is the slice life-persisting observers access, following Wolfram\'s Observers Like Us. Gives "for whom" a structural answer at category level, not utilitarian aggregation.',
      ],
      revised: [
        'P22 `viable-objective` — from scalar maximisation to no-regret preservation over moves. State-comparison is the static frame; move-evaluation is the dynamic frame. Both needed.',
        'P5 `participation-limits`, P10 `stability-not-stasis`, P16 `money-as-signal`, P19 `transition-fragility` — removes "should/must/require" normative slide; descriptive/predictive throughout. All four gain explicit predictive fields.',
        'P14 `substitution-limits` — sharpened from "substitution is limited" (true but trivial) to specific physical invariants (phosphorus, atmospheric sinks, biodiversity, topsoil). Daly–Solow–Stiglitz framed explicitly.',
        'Essay §1 The Physical Envelope — replaces the "temporarily" weak point; pulls in binding-constraint; uses exergy correctly.',
        'Essay §2 The Accounting Error — engages the decoupling literature (relative/absolute, territorial/consumption-based, Hickel–Kallis); EROI decline is one major factor among several, not monocausal.',
        'Essay §3 Throughput as Proxy — engages the services-economy objection (consumption-based accounting, supply-chain embedding, configuration matters more in services).',
      ],
      structural: [
        '`revisedAt` provenance field added to Proposition and Section types; rendered as a "revised YYYY-MM-DD" badge on /explore and /essay so revision is visible to readers, not just in git.',
        'Drafts/canon wall collapsed in editorial practice. The previous queue ("draft now, voice-review later, then promote") manufactured friction against the living-epistemic-work stance. New rule: ship structural changes straight to canon; drafts become provenance, not pre-canon.',
        'Essay metadata updated to "Living Draft, April 2026" — matches the editorial stance.',
        'Bucket counts now: 1 established / 18 derived / 7 contested / 1 open. All four populated for the first time.',
      ],
    },
  },
  {
    version: 'v0.1.5',
    date: '2025-12-22',
    title: 'Alexander proposition awareness',
    summary: `Alexander, the in-site epistemic guide, becomes proposition-aware: the system prompt receives the propositions relevant to whichever essay section the reader is on, and Alexander references them naturally rather than constantly. Final v0.1 release before the v0.2 push.`,
    changes: {
      structural: [
        'Section-to-proposition mapping in `guide-prompt.ts` so Alexander surfaces the right propositions per section.',
        'Context-handling fixes for "this section" queries.',
      ],
    },
  },
  {
    version: 'v0.1.4',
    date: '2025-12-22',
    title: 'Configuration ≠ Information; the viable objective',
    summary: `Two propositions added that close the v0.1 set at 22 nodes — one disarming the techno-optimist "everything is digitisable" move, one naming what replaces throughput as the unit of success.`,
    changes: {
      added: [
        '`configuration-not-information` — configuration includes bodies, skills, institutions; cannot be reduced to symbols.',
        '`viable-objective` — durable flourishing per unit of bounded throughput (later revised to no-regret form in v0.2.0).',
      ],
    },
  },
  {
    version: 'v0.1.3',
    date: '2025-12-21',
    title: 'Ten more propositions across the framework',
    summary: `Substantial expansion of the proposition set — time asymmetry, displaced costs, contextual scarcity, substitution limits, growth and distributional strain, money as signal, coordination as wealth, the legibility/truth tradeoff, transition fragility, and the choice to ignore physics. Brings the explore surface to twenty nodes.`,
    changes: {
      added: [
        '`time-asymmetry`, `displaced-costs`, `contextual-scarcity`, `substitution-limits`, `growth-masks-strain`, `money-as-signal`, `coordination-wealth`, `legibility-truth-tradeoff`, `transition-fragility`, `ignoring-physics`.',
      ],
    },
  },
  {
    version: 'v0.1.2',
    date: '2025-12-20',
    title: 'Five propositions on memory, complexity, and care',
    summary: `Adds the configuration-maintenance cluster: structural memory, complexity\'s ongoing cost, care as configuration rather than sentiment, the prevention/repair asymmetry, and the distinction between stability and stasis.`,
    changes: {
      added: [
        '`structural-memory`, `complexity-maintenance`, `care-as-configuration`, `prevention-over-repair`, `stability-not-stasis`.',
      ],
    },
  },
  {
    version: 'v0.1.1',
    date: '2025-12-20',
    title: 'Proposition nodes replace the graph',
    summary: `Architectural shift away from a typed-graph data model toward proposition nodes that are self-contained and meaningful in isolation. Links remain non-semantic ("links to" only). Restraint — not expanding surface area prematurely — becomes the design principle.`,
    changes: {
      structural: [
        'Replaces the distinction-network graph data model with proposition nodes carrying surface text + underlying logic + epistemic status.',
        'Five initial v0.1 propositions: `energy-income-inheritance`, `throughput-cost`, `value-option-space`, `work-wrong-question`, `participation-limits`.',
      ],
    },
  },
  {
    version: 'v0.1.0',
    date: '2025-12-19',
    title: 'Initial publication: format exploration',
    summary: `First public version. Establishes the living-epistemic-work format: essay with collapse modes, an in-site epistemic guide (Alexander), and the framing that economics needs a physics-grounded reframe. The essay "Value under Physical Constraint" lands in eleven sections; Alexander handles reader questions in voice; concept popovers surface key terms inline.`,
    changes: {
      structural: [
        'Essay 1 ("Value under Physical Constraint") published in eleven sections with overview / essay / academic collapse modes.',
        'Alexander, the in-site guide, with API-backed conversation, follow-up buttons, and persistent right-hand panel.',
        'Concept popovers in the essay surface key terms inline.',
      ],
    },
  },
];
