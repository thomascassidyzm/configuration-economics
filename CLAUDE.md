# CLAUDE.md — Configuration Economics (the core; everything else is read on demand)

This file is re-read on every call of every worker, so it holds only what every turn needs and is capped at
**8,000 characters** (cs #686). Never append rulings or history here.

| You need | Read |
|---|---|
| Full project context: what exists, key files, architecture decisions, theory, roadmap, style | `docs/claude/project-context.md` |
| What was decided and why | `docs/DECISIONS.md` |
| The roster and each node's epistemic status (source of truth) | `src/content/propositions.ts`, `src/content/status-history.ts`, `src/content/version-history.ts` |
| Live register of in-flight work | `src/content/open/BACKLOG.md`; the method: `src/content/open/NOTES-six-hat-method.md` |
| The plan and the v0.2 direction | `PLAN.md` |
| Tom's rulings | `~/command-surface/tools/rulings "<words>"` |

## What this is

A living epistemic work applying physics-grounded accounting to economic value — the 2026 application of
Distinction Physics. Core thesis: **value = configurations that expand future option space under bounded energy flux.**
The viable objective is a no-regret criterion over moves (keep R_living open), not a scalar to maximise.

## Rules every turn needs

- **No drafts.** New thinking enters published, at the `forming` rung, and climbs in public; status is a trajectory
  (`statusHistory`). New `/open` notes go straight to `main`.
- **Propositions, not graphs.** Text is canonical; nodes meaningful in isolation; links untyped ("links to");
  restraint is a feature.
- Epistemic rungs: `forming`, `established`, `derived`, `contested`, `open`.
- Never hard-code counts or rosters in prose — read `propositions.ts` or the directory.
- Alexander (the Guide) prompt: `src/lib/guide-prompt.ts`; endpoint `src/pages/api/guide.ts`. When a landing changes how
  the work thinks or talks, update his briefing `src/content/alexander-briefing.md` in the same commit (replace, don't
  append; keep it under a page), then run `node tools/rehearse-alexander.mjs` and read the answers.
- Register: calm, invitational, legible; no preaching, no urgency — let the physics speak.
- Design: the site is one bound set of drawings and every page is a sheet (`src/layouts/Sheet.astro`; recipe
  `docs/design/SHEET-CONVERSION.md`). Light paper by default, dark follows the device. Newsreader / Source Sans 3 /
  JetBrains Mono, Architects Daughter for hand lettering only. Gold marks only the one live thing a visitor can do
  on a page; no paragraphs in italics.

## Working here

`npm run build` (Astro). `ANTHROPIC_API_KEY` needed for the Guide. Vercel auto-deploys `main`.
