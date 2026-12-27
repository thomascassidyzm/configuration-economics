# Decisions

## 2026-12-27 — The world computer can look for what others miss (job #675, Tom's brief)

- **Why:** Tom on run-015's list: "These are things that people are already paying attention to". He then asked for blue-sky thinking about things nobody calls a problem.
- **What changed:** `"answerFirst": "overlooked"` (`tools/wc-overlooked.mjs`) and `"bluesky"` (`tools/wc-bluesky.mjs`). The seats think up many ideas from dealt prompts, mark each other's, and the best are searched to find anybody already doing them. The critic searches too, and an entry already well attended, or in blue-sky mode too weak, fails the answer.
- **Result:** run-016 did not pass (6/10) and its note carries no answer. Run-017 passed (8/10) with three entries. A hand search afterwards found French law close to the second, which the run had missed; the note says so.
- **Known limits:** each run searched for 8 or fewer of its 150 ideas, because one search costs about 18,000 tokens. The Green hat had no turns in either run. Run-016 ended 89,166 tokens over its cap.
- **Better × simpler × cheaper:** better, fresher ideas; the same engine with two wording files; not cheaper yet, at 1.68M and 2.09M tokens. The cost per idea searched is the next thing to fix.

## 2026-12-26 — The world computer can answer first (job #634, finishing #629)

- **Why:** runs 013 and 014 were asked for ranked areas and gave back rules for making a list. The hats only ever edited the question note, so nobody had to commit to an answer.
- **What changed:** with `"answerFirst": true` in a spec, each seat writes its own ranked ten alone, the clerk matches names, and the order is the sum of the seats' ranks. That draft becomes the note, each entry gets a research question, and the hats improve the answer. `priorResearch` hands the seats an earlier run's sourced findings. Other specs run as before.
- **The critic:** its check on facts stays. In this mode it is told that ranking for a stated reason is what was asked. A failed answer is corrected once and read by a fresh critic; both readings are on the run page.
- **Better × simpler × cheaper:** an actual answer; one switch in the same engine; about the same tokens as run-014 (1.88M against 1.85M).

## 2026-12-26 — The world computer's researcher can open public web pages (job #502, Tom's brief)

- **Why:** with search alone, facts came back from search summaries and stayed unverified.
- **What changed:** in `tools/wc-hats.mjs` the researcher has WebFetch beside WebSearch: at most 6 pages and 8 searches a question. Still no files, shell, memory or MCP. The run page lists each page it tried to open; a site that answers with a refusal page can still show there as opened (run-013, R3 to R5), so read the research line for what was actually read.
- **Isolation:** every page passes `tools/public-web-only.mjs` first, a Claude Code hook that refuses addresses on this machine, the local network or the tailnet, and refuses when in doubt. Without it, a page-opening seat on this box could be steered to internal pages. `--probe` tries private addresses and shows the refusals.
- **Better × simpler × cheaper:** facts read at source; one small file and one setting; a few thousand more subscription tokens per question.

## 2026-12-22 — The world computer's Claude seats run on the subscriptions, never on API money (job #208, Tom's brief)

- **Why:** Tom, on learning the room billed its Claude seats to the paid API: "Well they absolutely should not do that. That's nonsense". His Claude and Codex accounts are all on monthly subscriptions.
- **What changed:** in `tools/wc-hats.mjs` every Claude role (agents, Blue, clerk, researcher, writer, critic) answers through the Claude Code CLI on the account the command surface's own router picks, moving to the next open one when an account is at its limit. The direct API call and the key requirement are gone. The child process gets an environment built from nothing, so a key set outside cannot reach it. No subscription open, or an account on paid overage: the run stops and says so.
- **Isolation:** each seat starts in an empty, plainly named `/tmp` directory with no settings, memory, MCP or tools. It sees the engine's words plus the CLI's own short note (that directory, the operating system, the model, the date). The researcher has web search and nothing else; it no longer opens pages itself.
- **Budget:** in tokens. The cap is checked before every call. Specs set `tokenCap` and, if they wish, `closeReserveTokens`, `roundTokenEstimate`, `researchTokenEstimate`; the dollar fields are ignored. New records carry `billing: "subscription"` and no dollar figures; records up to run-012 keep theirs and render as before.
- **Check:** `node tools/wc-hats.mjs <spec.json> --probe` asks each seat what it can see and runs one research call, writing nothing.
- **Better × simpler × cheaper:** nothing extra to pay per run; one budget instead of two; the estate's existing router instead of a second one.

## 2026-12-22 — A seat for another company's model in the world computer (job #199, Tom's brief)

- **Why:** a run about the AI race is worth little if every seat is one company's model. Tom pointed out we have Codex.
- **What changed:** `tools/wc-hats.mjs` takes `"codex"` as an agent. It gets the same frame, note and thread as the other seats, through the Codex CLI, from an empty directory with its shell, file and web tools off and none of our keys. The model is named explicitly and read back from Codex's own session record.
- **Money:** it runs on a ChatGPT subscription, so the run page shows "subscription" and its tokens, and never a dollar figure. The tokens count against the run's token cap.
- **When it fails:** one retry, then the public record says the seat missed its turn. No other model takes its place.
- **`--no-push`:** commits a finished run without pushing, so it can be read before it lands on main.

## 2026-12-22 — Alexander's always-on prompt cut to the improv partner; Sonnet and Opus 5.6 (job #902, Tom's brief)

- **Why:** the older tutor persona was most of a 17,000-token prompt and drowned out the one-page briefing. Tom wants the spirit of improvisational comedy, not of a professor.
- **What changed:** `src/lib/guide-prompt.ts` says each thing once, names all five statuses (`forming` was missing), and leaves detail to the pages he can read. Notes for each reading mode are sent only to readers in that mode, in the per-section layer. `src/lib/guide-tools.ts` groups propositions by status and lists notebook ids without the `NOTES-` prefix; both forms resolve and every page is still reachable. The briefing remains the authority on stance and tone; its one worked example was being repeated verbatim, so it now describes the rhythm instead.
- **Models:** `claude-sonnet-5-6` and `claude-opus-5-6`; Haiku and the escalation ladder are unchanged.
- **Removed:** `src/content/GUIDE_SYSTEM_PROMPT.md`, an unused v0.1. The README points at the live files.
- **Better × simpler × cheaper:** shorter, lighter answers; one voice instead of two; a much smaller cached prefix on every call.

## 2026-12-06 — Phone header as a drawing title; dark mode checked on every route (job #263, Tom's brief)

- **Phone header (640px and under):** the top strip is two lines, like a drawing title: the full mark on one line, the sheet name beneath it in mono, and the light/dark switch reduced to its glyph in a round button at the right. Nothing wraps at 390px or 320px. Desktop is unchanged (the switch keeps its word there).
- **Dark mode:** every route in `src/pages` and every `/open` note was measured at 390px in dark (computed text colour against its composited ground, light fills, gold use, sideways overflow), folds open as well as shut. Faults were all faded small text, fixed by removing the fade: explore (filter counts, the premise hint, the attack buttons, which were 2.3:1), polychess (the mini board marks), the hats sessions (the stance word), the 404 stamp, and a figure caption in `/open` whose inline fade dropped its link below AA. No light boxes, lost rules or misused gold were found.
- **Removed:** `concept-light.astro` and `concept-dark.astro`, old redirects to `/format` that nothing linked to. A bookmark to either now gets the 404 sheet.
- **Better × simpler × cheaper:** a header that reads at a glance on a phone; fewer opacity overrides and two fewer pages; no new dependency.
- **Left as is:** the separator dot in polychess's turn line stays faint (it is punctuation, not text). No claims, prose or statuses changed.

## 2026-12-06 — Direction A site-wide: the site is one bound set of drawings (job #200, Tom: "Yes to A with your amends")

- **Ruling (Tom):** of the three directions mocked by job #102, A ("the drawing set") with three amends: gold marks only the one live thing a visitor can do on a page (the Seed and the Open Board on the cover); no paragraphs set in italics; the cover sentence approved as written.
- **What changed:** `src/layouts/Sheet.astro` is the one page chrome: drawn frame on the drawing grid, top strip, title block (name, strap, sheet ref, how settled), optional angled stamp, and the shared interior conventions (`.rev` revision table, `.callout`, `figure.mounted`, `.standing`). `src/lib/sheet-register.ts` is the one list of sheets, read by the cover's register, the Overview's foot (`ScopeMap`) and the title blocks. `/open` notes are tracing-paper working sheets (dashed frame, WORKING SHEET stamp); canon pages are issued sheets (CANONICAL stamp); a proposition's climb is shown as a revision table read from `statusHistory`. The front page top moved to the new faces, so Cormorant Garamond and Sora are no longer loaded anywhere. A 404 sheet hands a dead link the register.
- **Standing paragraphs:** provenance lines and [ASSEMBLER] paragraphs are upright, marked by a left rule, smaller size and tint. Inline emphasis inside a sentence stays italic.
- **Guide:** the desktop panel no longer assumes the old fixed nav and the sheet clears its column; on phones the page carries enough foot that the floating trigger no longer covers text.
- **Better × simpler × cheaper:** one layout instead of a head, nav and frame copied per page; one register instead of three hand-kept lists; one extra font face, no new dependency.
- **No claims, statuses or prose changed.** New words are drawing furniture only (sheet refs, title-block fields, stamps, register headings); the recipe for converting a page is `docs/design/SHEET-CONVERSION.md`.
- **Not on main:** the branch waits for Tom to see the gallery.

## 2026-12-06 — Newsreader and Source Sans 3; long pages broken into headed parts (job #35, Tom's brief)

- **Brief (Tom):** readability "less good"; fonts, sizes, contrast and section organisation all open. No content cut, no wording changed, no page or function removed; the front page's top stays exactly as it is.
- **Fonts:** Newsreader for display, Source Sans 3 for text, JetBrains Mono kept. Judged on a phone beside the earlier pair and two other candidates (Newsreader + Source Serif 4, Literata + Inter). Cormorant Garamond's hairlines go faint at heading sizes of 1.1 to 1.4rem; Sora is wide and geometric, about 30 characters to a 390px line where Source Sans 3 gives about 38, so text broke mid-phrase. Root size went up a pixel (18px phones, 19px from 768px) because Source Sans 3 sets smaller. Every size under 0.7rem was raised to 0.7rem.
- **One place:** `src/components/Theme.astro` is the only font loader and `theme.css` the only place the families are named; the per-page font links and hard-coded family names are gone. The front page top (title, statement, CE line) alone still loads and names Cormorant Garamond and Sora, with its sizes pinned to the earlier root, so it is unchanged.
- **Organisation:** (1) front page lower half and Overview's foot (`ScopeMap`): each area is a ruled heading with its pages as separated rows; (2) `/open` index: grouped under seven headings by each entry's existing kind, with jump links, plain rows instead of boxed cards, and a link-inside-a-link on the first card mended; an unknown kind falls into the last group, nothing is counted or listed by hand; (3) notes and canonical nodes: section headings larger with a rule and space above, sub-headings in the text face; on notes the standing "The work in the open" box moved from above the note to its foot; (4) Overview and Essay: section headings take their own line instead of being squeezed beside the status badge; (5) long paths in inline code now break and preformatted blocks scroll inside themselves, which had been making canonical nodes render at a third of size on a phone.
- **Contrast (WCAG, against the page ground), palette untouched:** light primary 14.85, secondary 8.78, muted 5.75, accent 5.44; dark primary 14.14, secondary 9.13, muted 6.08, accent 7.87. Link titles now sit in the accent colour, which passes AA in both modes.
- **Better × simpler × cheaper:** more words per line and headings that hold their weight; one font loader instead of one per page; two variable font families in place of two static ones, no new dependency.
- **Open for Tom:** the seven `/open` group names are new wording; within a group the order is unchanged but the index is no longer one run. The front page top could move to the new faces too. **Left as is:** the Guide's floating toolbar overlaps text on phones; the polychess deck cards are cramped.

## 2026-12-06 — One palette, light warm paper by default, dark as lamp-lit charcoal (job #9, Tom's brief)

- **Brief (Tom):** readability was weak and the dark mode "a bit foreboding". Light is now the default and dark follows the device; one small "◐" switch on every page remembers the choice ('ce-theme', old 'format-theme' migrated) with no flash, generalising format.astro's mechanism.
- **What changed:** `src/styles/theme.css` is the only palette (light set, dark set, and a `prefers-color-scheme` fallback); `src/components/Theme.astro` holds the pre-paint script and the switch, mounted through `PhoneNav` so every page carries it. Every per-page `:root` copy is gone; hard-coded hex and rgba values became tokens, with `*-rgb` triples so washes follow the theme and shadows scale by `--shade-k`. Sheets get a soft warm frame on light; the sheets themselves are unchanged.
- **Readability:** body 17px on phones, 18px from 768px (root scaling), weight 400 (no Sora 300), long-form text at 1rem / 1.7 with a 68ch measure on notes, canon, essay and explore; small-text italics made upright, Cormorant italics kept for display lines and `em`.
- **Contrast (WCAG, against the page ground):** light (#f6f1e7) primary 14.85, secondary 8.78, muted 5.75 (4.89 on the deepest panel), accent 5.44. Dark (#1a1815) primary 14.14, secondary 9.13, muted 6.08 (5.09 on the deepest panel), accent 7.87. The old dark muted text was 3.28 and failed AA.
- **Better × simpler × cheaper:** one place to change a colour instead of thirty-odd; both modes pass AA; no new dependency and no runtime cost beyond one tiny inline script. Dark stays near-black (#1a1815) so OLED still saves power.
- **Left as is:** Guide.astro's `.light-mode` block is dead code (the class is never set); inline SVG figures inside notes keep their own dark ground (they are content) and get a soft frame on light.

## 2026-11-09 — The world computer's engine is the six hats; the dialogue is publication (job #434, Tom's reshape)

- **Ruling (Tom):** the six hats stay the ENGINE. Three agents on three different models (Opus, Sonnet, Haiku) wear the same hat together and take turns in one direction, building on each other, never antagonistic. Each hat is one bounded run with its own loss (White unchecked facts, Yellow value not yet found, Black risks not yet found, Green alternatives not yet tried), counted by a clerk after each round; it stops early when it stops adding, and ends in a checkpoint of its findings. Blue opens with the question and closes with the verdict; Red is Tom's gut and no agent wears it. The Galileo dialogue (Salviati presents, Sagredo asks, Simplicio voices Black at full strength) is a PUBLICATION layer rendered from the findings after the sequence; it never feeds back.
- **Budget (Tom):** one per run, in money and tokens, printed. Blue splits it across the hats with a one-line reason each; a hat that stops early returns its unspent share to a pool; Blue may move pool money to a hat whose loss is still falling and every move is published; Blue's spend is shown. A fixed close reserve covers verdict, checkpoint, held-out critic and dialogue, and the hats can never eat into it.
- **What changed:** `tools/wc-hats.mjs` replaces `tools/wc-run.mjs` (the three-seat prototype, whose run-001 stays on the page as it ran via `src/components/run/SeatRun.astro`); `src/components/run/HatRun.astro` renders hat runs. API calls go over `node:https` with a 15-minute limit, because run-001 lost a research loop to fetch's 300-second header timeout. Research labels continue past any R-number already in the note.
- **Kept from the earlier design:** the note in /open moves only when the checkpoint changed it and a held-out critic (Fable) that never saw the thread passed it; research never publishes; everything is live through the shared Upstash store.

## 2026-11-09 — The world computer rebuilt: three seats, bounded runs (job #434)

- **Design (Tom's):** three seats after Galileo's *Dialogue* — Salviati argues the design (Opus), Sagredo the outsider to be convinced, carrying readers' questions (Opus), Simplicio the conventional view at full strength with evidence on a different model (Sonnet). Research runs off-thread (Sonnet + web search) and returns one line with sources, the full loop expandable. A run is bounded like a training run: budget fixed in `src/content/runs/<id>.spec.json` before start and printed on the page; loss = open objections + unchecked load-bearing claims + parties left with fewer options, recounted by a clerk (Sonnet) after every round; early stop the first round the loss does not fall; checkpoint = Salviati's full rewrite plus a diff; a held-out critic (Fable) that never sees the thread scores it. The note in /open moves only when the checkpoint changed it and the critic passed it.
- **Live without a build per turn:** the runner (`tools/wc-run.mjs`) writes every event to the site's existing Upstash store (`ce-room:` keys, the one Alexander already counts in); `/world-computer` and `/api/run.json` read it at request time; the finished record is committed to `src/content/runs/<id>.json`, which is the durable, git-audited copy. Better (live, auditable), simpler (no new store, one script), cheaper (no Vercel build per turn; spend on the existing Alexander key, capped per run).
- **The one public write:** `/api/run-question` takes a reader's question for Sagredo only while a run is live (400 chars, 3/hour/address, 20 queued). It is never shown verbatim; Sagredo carries it in his own words.
- **The six-hat room** (sessions 001–002) is kept as it ran at `/world-computer/hats`.

## 2026-11-02 — Seed v1.1: an opening starts cold (job #226·AC)

- **Ruling (Tom, Y to the room's question):** part 4 of the Seed, "One opening for the next person", must open with a step anyone with an AI and no special access can take now. Asks of real people go on a separate list inside part 4 headed **Waits on a person**, and nobody is asked until someone is actually known.
- **Why:** all three first Board openings were requests addressed to nobody in the system (a year of quarry discharge data, a few hundred students on paper tests, consented journey requests). That is why nobody could pick one up, why two agents reached for a name, and why a chained run narrowed: each opening dropped the map and kept one question. Pattern first, world last.
- **What changed:** `src/content/seed.md` part 4, title bumped to v1.1 so a paste says which Seed it ran; `src/lib/board.ts` reads the opening (the cold step) and the waits list apart, the pick-up brief carries the waits list marked as parked so the next AI neither re-asks nor re-invents it, and `seedPasteText` takes its title from the file. The three cold-trial runs had their part 4 re-split in place: the cold step written first, the run's own asks kept in its words under Waits on a person, recorded in a `revised:` line shown on the card and the run. New runs default to `seed: v1.1`.
- **Verbatim doctrine, amended:** the one sanctioned edit to a run's answer is a re-split of part 4 under this rule, always recorded in `revised:`.
- **Preview only:** the Seed is live and public, so this went to a CLI preview, never production, until Tom has seen it.

## 2026-10-27 — CE Open Board v1 (job #870)

- **What:** `/board` lists every Seed run's "one opening for the next person", each with a copyable pick-up brief (the Seed with the opening as the problem). `/board/<run>` keeps the answer verbatim; `/board.json` is the same for agents. Seeded from the three cold trials of Seed v1.
- **Shape:** one markdown file per run in `src/content/board/`; the opening is read out of the verbatim answer (`src/lib/board.ts`), never retyped, so nothing drifts. Adding our own run is `node tools/board-add.mjs answer.md --title … --by … --problem …`, which refuses an answer with no opening. Better: the Seed's hand-off part becomes a working queue. Simpler: no database, no accounts, a file per run. Cheaper: static pages; only the JSON renders per request, so its links carry the caller's host.
- **"Taken" is evidence, not a claim:** a run that picked up an opening names it with `continues:` and shows under it as "carried further by". There is no claim/lock step; two people carrying the same opening is two search threads, which the Seed wants.
- **Return channel default (no ruling existed):** answers come back as a GitHub issue on the public repo, and we commit them with the tool. Tom's call if he wants a different door.
- **/seed** now gets its paste text from the same helper as the board, so the two hand over identical bytes.

## 2026-10-27 — CE Seed v1 built and trialled cold (job #849)

- **What:** `src/content/seed.md`, rendered at `/seed` with a copy button that hands over the same bytes. Carries Tom's v1 rulings: the aim is "make the move that opens the most", irreversible loss is the only guardrail; whose futures count is "everyone who can join the search, and the life that holds them up"; strangers and AIs may change premises with no gatekeeper; borrowed physics out (no Landauer-per-thought, no Hamilton's action); heat-budget premise in; full voice on physics numbers, modest only on known-how-to-build (imagined / designed / prototyped / observed); day-one rules default plus patron-backed long branches.
- **Register default (no ruling existed):** the Seed speaks as nobody, as pure direction, like the room charter. Opus's seat named this as Tom's taste call; this is the default until he says otherwise.
- **Trial:** pasted cold into Opus (schools), Sonnet (Ogwen warm homes) and Astra (self-driving mobility). All three returned arrangements CE did not contain, so the one test passed and the Seed was not revised. Each proposed a premise 13; they are shown on `/seed` as first forks and not adopted.
- **Open for Tom:** Astra's fork challenges ruling (1) directly (accumulating reversible harms as a second guardrail). Kept as a fork, because the ruling is his.
- **Adopted (job #859):** Tom took Astra's fork as "whoever backs an experiment carries its costs", added to premise 12 (consent). It does not add a second guardrail: irreversible loss stays the only veto. Marked adopted on `/seed`.
