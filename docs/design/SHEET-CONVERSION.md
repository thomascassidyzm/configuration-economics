# Converting a page onto the Sheet layout (direction A, site-wide)

Direction A, approved by Tom 2026-12-06 ("Yes to A with your amends"): the site is one bound set of
drawings; every page is a sheet in it. The full direction note is `THREE-DIRECTIONS.md` beside this
file (the A section is the spec). This file is the working recipe for converting one page.

## The layout

`src/layouts/Sheet.astro`. Props:

- `pageTitle` — goes in `<title>` (" — Configuration Economics" is appended).
- `description` — optional meta description (keep the page's existing one).
- `section` — the word in the top strip's right corner, lowercase, mono. Use the register part the
  page belongs to: `use it`, `read the argument`, `test it`, `watch it move`, `also in the set`;
  sub-pages use what they are (`working sheet`, `canonical node`, `the open board`).
- `refLabel` — title-block ref row, mono. Registered pages: `sheet <ref> · <short name>` with the
  ref from `src/lib/sheet-register.ts`. Working material: `working · <file>.md`.
- `statusLabel` — title-block status cell, hand-lettered. Say how settled the sheet is in a few
  plain words (`status: derived`, `live`, `the working sheets`, `kept as it ran`).
- `kind` — `inked` (default; a settled sheet) or `tracing` (/open working material: lighter ground,
  dashed frame).
- `stampText` / `stampVar` — optional angled stamp top-right (e.g. `WORKING SHEET` / `--c-teal`,
  `CANONICAL` / `--accent`). Use sparingly: a stamp means something on a drawing.
- `wide` — 1120px sheet for working surfaces that need the bench (explore, attack).
- `guide` — set when the page renders `<GuidePanel>`: clears its desktop column and phone trigger.

Extra head tags go in `<link slot="head" …>`. The theme switch mounts itself into the strip.

## The conversion

1. Drop `PhoneNav` and the page's `<html>/<head>/<body>`, `.top-nav` markup and all nav styles.
   `VERSION`/`BUILD` imports go unless the page still shows them (the cover's title block has them).
2. Wrap the old `<main>` contents in `<Sheet …>`. Keep the page's content and interior structure;
   `main`-level padding/max-width styles go (the sheet body provides both; text measure is
   `var(--measure)`).
3. The old `page-header`/eyebrow pattern becomes: `<h1>`, then the page's subtitle as
   `<p class="lede">` (the layout styles `.lede` — upright, display face). Mono uppercase eyebrows
   are removed; the strip + title block now carry that information.
4. Restyle page furniture to the set's conventions (all provided globally by the layout or by
   one-line local styles):
   - hand lettering (`var(--font-hand)`) ONLY where a drawing office letters by hand: stamps, the
     title block, figure captions, kind/section small labels, rung names. Never body text.
   - mono (`var(--font-mono)`) only for sheet refs, filenames, dates-as-data.
   - mono ALL-CAPS badge chips (`text-transform: uppercase; letter-spacing…; border-radius: 3px`)
     become hand-lettered words in the rung's colour: `font-family: var(--font-hand); color: var(--c-…)`.
   - `.rev` (revision table), `.callout` (corner-ticked claim box), `figure.mounted` (mounted
     drawing with hand caption), `.standing` (upright marked paragraph) come free from the layout.
5. Amends Tom approved — binding:
   - **Gold** (`--c-sun`) marks ONLY the one live thing a visitor can do on that page (Seed copy
     button, Board pick-up buttons). Nothing else is gold. Most pages have no gold.
   - **No paragraphs set in italics.** A standing paragraph (provenance line, [ASSEMBLER] note,
     banner) is upright, marked by a rule/label/size/tint — see `.standing` or
     `.open-content p:has(> em:only-child)` in `src/pages/open/[slug].astro`. Inline emphasis
     inside a sentence stays italic.
   - No new prose. The only new words allowed are drawing furniture (sheet names, title-block
     fields, stamps) — and LIST every label you add in your report.
6. Dark mode must hold: use the theme variables (`--ink-rgb` hairlines etc.), never fixed colours.
7. British English in anything you write.

## Worked examples (converted, on this branch)

- `src/pages/index.astro` — the cover sheet (register, gold part, mounted drawing).
- `src/pages/overview.astro` — a plain reading page with GuidePanel and hand-lettered rungs.
- `src/pages/open/index.astro` + `src/pages/open/[slug].astro` — tracing-paper working sheets,
  dashed rules, WORKING SHEET stamp, the standing-paragraph treatment.
- `src/pages/canon/[slug].astro` — an issued sheet with the CANONICAL stamp.
- `src/pages/seed.astro`, `src/pages/board/index.astro` — the gold rule in action.

## Sheet refs (from src/lib/sheet-register.ts)

U-01 seed · U-02 board · R-01 overview · R-02 essay · R-03 explore · R-04 canon ·
T-01 objections · T-02 attack · T-03 lineage · T-04 moves · T-05 research-frontier ·
W-01 open · W-02 motion · W-03 world-computer · W-04 method · W-05 practice ·
X-01 format · X-02 polychess · X-03 changelog.
Sub-pages extend their parent's ref: `sheet W-03 · the hats sessions`.
