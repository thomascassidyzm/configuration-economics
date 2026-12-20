# Launch stage 2 — essay

Produced on hetzner-1 in the isolated branch `cs/349-2-launch-essay-write-src-content`, after incorporating stage 1 through `028c63b` and reading its report.

The 2,442-word essay is `src/content/open/NOTES-launch-essay.md`, published at forming as **Change the configuration**, at `/open/NOTES-launch-essay`. `/open` links it in the first-reading introduction and its editorial register. It uses the existing working-sheet renderer; no new page machinery or proposition status changes are needed.

The argument runs from the physical accounting through selection, worse-for-none, symmetry and continuity, the recursive ratchet and its two questions, to the Reality Check fork and the cells as its unproven test. It opens with the measurement gap, the unproven re-levelling claim and the conflict between incumbent reach and lead. The prose identifies itself as assembler synthesis, preserves quoted words from the source notes, and follows the current statuses in `src/content/propositions.ts`. The source material is the public canon and published notes named in the brief; no private experiment material was accessed or imported.

Validation: `node node_modules/astro/astro.js build` passed, including prerendering the essay. This invokes the requested real Astro build directly, without the disabled prebuild test suite and guard. Local HTTP reads of `/open` and `/open/NOTES-launch-essay` succeeded; the index contains both links and the essay renders its forming label and final section. No test suite or landing gate was run. Existing collection warnings do not prevent the build.

Stage 3 owns the launch version entry, home-page link and carries-into-2027 list. The essay URL and committed files are the handoff; no temporary files are required.
