# Launch stage 1 — front door

Completed on hetzner-1, in the isolated branch `cs/341-1-front-door-make-the-site-ready`, starting from `0e2f2fb`. Implementation commits: `65ade3d` and `a628dfa`. This stage changes navigation, explanation and rendering; it does not write the launch essay or announce v1.0.

## What changed

- The home page now explains the design aim and offers three routes before the drawing: the argument, the drawings and the measurement gap. Tom’s existing opening and personal note are unchanged.
- `/canon` explains that canonical means the reference statement, not proof. Author rulings and proposition status changes are distinguished; the misleading promise that canonical documents themselves climb on `/motion` is removed.
- `/explore` explains the status labels. A direct proposition link now reveals its target if a status filter would hide it.
- `/open` offers a short reading route through Worse for none, The recursive ratchet and The reality check. Published notes absent from the editorial index are now included automatically from the source directory. Open notes no longer say “not yet in the set”.
- `/blueprint` is now reachable from the shared index. Long canonical references wrap, and phone title blocks stack instead of clipping.
- Alexander is visibly named as an AI guide. The phone control has a label, reports its expanded state and closes on Escape. The input has an accessible name, and a failed connection gives a usable recovery message.
- Reviewed the old `cs/425-katex-trust-xss` change and independently set maths rendering to `trust: false`. Model answers must not enable trusted KaTeX commands. No old branch was merged.

## Evidence

The requested Astro build passed using `node_modules/.bin/astro build`; the final clean-install build passed using the equivalent `node node_modules/astro/astro.js build`. The shared dependency link disappeared during the job, so dependencies were reinstalled inside this checkout before that final build. The direct command deliberately avoids `npm run build`’s prebuild test and guard: test suites and landing gates were disabled for this job. No test suite was run.

Chromium phone walks covered the home page, canon index and both canonical pages, propositions, open index, a long open note, blueprint and Alexander. At 320px and 390px, the inspected page content fits the viewport. The index opens and exposes Blueprint; the guide opens, submits, reports a connection failure locally and closes on Escape. The filtered proposition deep link is visible after the fix; the open-only filter shows the one open proposition. The 120 distinct internal links from the seven main inspected routes return successfully, including their fragment targets. See `artifacts/front-door/browser-observations.json` and the adjacent before/after photographs.

The roster was read from `src/content/propositions.ts`: 42 propositions at this audit, comprising 2 established, 19 derived, 12 contested, 8 forming and 1 open. No count was added to site prose; the existing filters already calculate theirs from the roster.

The production Alexander endpoint returned HTTP 200 to a real question about option space. Its answer identified `value-option-space` as contested and `option-space-measurability` as open.

**Explicit verification gap:** the isolated checkout has no Alexander API key, so a successful local model answer cannot be verified. The local failure path and the existing production model answer were checked separately. External citations were not exhaustively audited; the link walk covers internal navigation.

## Remote branch clean-up

Audited every pre-existing remote branch with `git cherry origin/main`. Deleted 59 branches: patch-equivalent/already-landed work, predecessor pointers retained by named successors, and superseded design, board and documentation work. Deletion used leases against the recorded tips so concurrent changes could not be silently removed. Exact branch names, tips, unmatched commits and reasons are in `artifacts/front-door/branches.json`; successful remote deletion output is in `artifacts/front-door/branch-cleanup.log`.

The following 12 branches retain unmatched work. None was merged. These are review candidates, not assertions that their claims are correct or ready to publish.

| Remote branch (after `origin/`) | Tip | Why retain it |
| --- | --- | --- |
| `cs/731-reading-the-process-session-001-` | `79fab00` | Process reading of session 001; an unpublished assessment of the room’s conduct. |
| `cs/778-world-computer-session-003-first` | `d040297` | Session 003 transcript and one-page reading; distinct historical evidence. |
| `cs/79-ce-same-atoms-better-configurati` | `428066c` | Alternative same-atoms and helix drawings; also preserves predecessor design commits. |
| `cs/813-ce-room` | `968e6f0` | Room hosting configuration; deployment ownership and continued relevance need review. |
| `cs/881-world-computer-room-make-it-read` | `67c242e` | Room navigation, thinking indicator and theme work against the old route; port selectively if still useful. Preserves its predecessor branches. |
| `cs/902-blue-hat-standing-stance-fuller-` | `25fac90` | Method addition recording a failed run as a result. |
| `cs/925-config-economics` | `8e5ce0b` | Objection that the local measure detects loss better than gain; relevant to the launch’s account of what remains unshown. |
| `cs/932-fold-in-c4-convergence-ruling` | `3334266` | Specific convergence ruling and observer-architecture wording; partly overlaps later lineage work but is not patch-equivalent. |
| `cs/938-apply-925-canon-audit-fix` | `6c5586b` | Proposed gain-side limitation and a new forming proposition. Review alongside #925; do not silently treat this as the current roster. |
| `cs/981-967-ce-world-computer-next-move` | `e1d3b50` | Historical experiment branch retained without importing its contents. No private experiment repository was opened or copied. |
| `cs/995-ce-world-computer-run-003-ce-as-` | `760353d` | Runs 003/004, two proposed notes and runner changes; inspect their evidence before publication. |
| `feat/ce-rig-v0` | `fe63392` | Parameter-sweep configuration changes absent from main; possible rig work, outside the front door. |

## Handoff

Stage 2 should build from the current canon and `propositions.ts`, not from unlanded branches. The gain-side objections above deserve awareness but have not been adjudicated by this stage. The first-reading block in `/open` provides a clear place to add the launch essay. Stage 3 owns the launch version and prominent home-page essay link.
