// Alexander's read-on-demand tool: the map lives in the prompt, the territory
// does not.
//
// PORT. The reference implementation is ~/distinction-physics/src/lib/guide-tools.ts;
// the third copy is ~/tomcassidy-site/src/lib/guide-tools.ts. Same file name,
// same tool name, same registry shape, same bounds — change the shape in the
// reference first, then port here.
//
// Why this exists
// ---------------
// Alexander used to be shipped a frozen prose summary of every essay section in
// his system prompt, which meant publishing and updating the guide were two
// acts and the second one got forgotten. Now the prompt carries the INDEX —
// small, structural, generated from the content that already exists — and the
// TEXT is read on demand.
//
// Resolution is entirely IN-PROCESS. Every surface below is already inside the
// serverless bundle, so a lookup is a function call: same deployment as the
// rendered page, therefore exactly as fresh, but faster, free, and impossible
// to rate-limit or fail on a network blip. No HTTP hop, no public route.
//
// Safety: the model never supplies a URL or a path. It supplies a key, and the
// registry IS the allowlist. An unknown key returns the index rather than an
// error, so Alexander recovers by looking again instead of apologising.

import { getSectionMarkdown, getEssayOverview } from './section-renderer';
import { SECTIONS as SECTION_META } from '../content/essay-1/config';
import { PROPOSITIONS, getPropositionById } from '../content/propositions';

// Published markdown surfaces that have pages but whose text is not otherwise
// reachable from this process. Globbed, not listed — add a file and it becomes
// readable with no edit here.
const OPEN_DOCS = import.meta.glob('../content/open/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const FRONTIER_DOCS = import.meta.glob('../content/frontier/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

// The Seed (/seed): the same bytes the page renders and the copy button hands
// over, so a premise changed in seed.md reaches Alexander with no edit here.
const SEED_DOC = import.meta.glob('../content/seed.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

// ---------------------------------------------------------------------------
// Bounds. All three sites use the same numbers.
// ---------------------------------------------------------------------------

export const MAX_TOOL_ROUNDS = 3;
export const MAX_TOOL_CHARS_TOTAL = 40_000;
export const MAX_TOOL_CHARS_PER_RESULT = 20_000;

export function truncate(text: string, limit = MAX_TOOL_CHARS_PER_RESULT): string {
  if (text.length <= limit) return text;
  return (
    text.slice(0, limit) +
    `\n\n[…truncated at ${limit} characters. This resource is longer than the ` +
    `tool budget allows in one read; the text above is the opening of it, not ` +
    `the whole thing. Say so if you rely on a part that may have been cut.]`
  );
}

// ---------------------------------------------------------------------------
// The registry, generated from the content that already exists.
// ---------------------------------------------------------------------------

interface DocEntry {
  slug: string;
  title: string;
  markdown: string;
}

function toDocEntries(mods: Record<string, string>): DocEntry[] {
  return Object.entries(mods)
    .map(([path, content]) => {
      const slug = path.split('/').pop()!.replace(/\.md$/, '');
      const h1 = content.match(/^#\s+(.+)$/m);
      return { slug, title: h1 ? h1[1].trim() : slug, markdown: content };
    })
    .sort((a, b) => a.slug.localeCompare(b.slug));
}

const OPEN_ENTRIES = toDocEntries(OPEN_DOCS);
const FRONTIER_ENTRIES = toDocEntries(FRONTIER_DOCS);
const SEED_ENTRIES = toDocEntries(SEED_DOC);

function normaliseKey(raw: string): string {
  return String(raw ?? '')
    .trim()
    .toLowerCase()
    .replace(/^§+/, '')
    .replace(/^(section|proposition|prop)[\s:-]+/, '')
    .replace(/\.$/, '');
}

// Section id and section number both resolve to the same section.
const SECTION_KEYS = new Map<string, string>();
for (const meta of SECTION_META) {
  SECTION_KEYS.set(normaliseKey(meta.id), meta.id);
  SECTION_KEYS.set(normaliseKey(meta.number), meta.id);
}

const PROPOSITION_KEYS = new Map<string, string>();
for (const prop of PROPOSITIONS) {
  PROPOSITION_KEYS.set(normaliseKey(prop.id), prop.id);
}

// Notebook ids are listed without their shared prefix; both forms resolve.
const NOTE_PREFIX = 'NOTES-';
function shortSlug(slug: string): string {
  return slug.startsWith(NOTE_PREFIX) ? slug.slice(NOTE_PREFIX.length) : slug;
}

const DOC_KEYS = new Map<string, DocEntry>();
for (const entry of [...SEED_ENTRIES, ...FRONTIER_ENTRIES, ...OPEN_ENTRIES]) {
  DOC_KEYS.set(normaliseKey(entry.slug), entry);
  DOC_KEYS.set(normaliseKey(shortSlug(entry.slug)), entry);
}

function renderProposition(id: string): string | null {
  const prop = getPropositionById(id);
  if (!prop) return null;
  let out = `# ${prop.title} (\`${prop.id}\`) [${prop.epistemicStatus}]\n\n`;
  out += `${prop.surface}\n\n`;
  out += `**Claim.** ${prop.logic.claim}\n\n`;
  out += `**Premises.**\n${prop.logic.premises.map((p, i) => `${i + 1}. ${p}`).join('\n')}\n\n`;
  out += `**Conclusion.** ${prop.logic.conclusion}\n`;
  if (prop.logic.predictive) out += `\n**Predictive consequence.** ${prop.logic.predictive}\n`;
  return out;
}

// The part of a title its id does not already say. "The Fintry dossier —
// owning output, not electrons" beside `fintry-dossier` needs only the second
// half; "Camping rules" beside `camping-rules` needs nothing.
function indexGloss({ slug, title }: DocEntry): string {
  const said = new Set([...slug.toLowerCase().split('-'), 'the', 'a', 'an', 'of', 'and', 's']);
  const repeats = (text: string) =>
    (text.toLowerCase().match(/[a-z0-9]+/g) ?? []).every((word) => said.has(word));
  if (repeats(title)) return '';
  const [head, ...rest] = title.split(/\s+—\s+|:\s+/);
  return rest.length > 0 && repeats(head) ? rest.join(', ') : title;
}

/**
 * The MAP: every section, proposition and published document, by key. Small,
 * structural, and generated — nobody has to remember to edit it when content
 * ships. This is the only content listing that belongs in the system prompt.
 */
export function buildSiteIndex(): string {
  let out = `### Essay 1 — "Value under Physical Constraint" (key \`essay-1\` for the overview)\n\n`;
  for (const meta of SECTION_META) {
    out += `- §${meta.number} \`${meta.id}\` — ${meta.title} [${meta.epistemicStatus}]\n`;
  }

  out += `\n### Propositions (${PROPOSITIONS.length}), by status\n\n`;
  for (const status of [...new Set(PROPOSITIONS.map((p) => p.epistemicStatus))]) {
    const ids = PROPOSITIONS.filter((p) => p.epistemicStatus === status).map((p) => `\`${p.id}\``);
    out += `- ${status}: ${ids.join(', ')}\n`;
  }

  out += `\n### Documents\n\n`;
  for (const d of SEED_ENTRIES) out += `- \`${d.slug}\`: the Seed, page \`/seed\`\n`;
  for (const d of FRONTIER_ENTRIES) out += `- \`${d.slug}\`: ${d.title}\n`;

  if (OPEN_ENTRIES.length > 0) {
    out += `\n### Open notebook (page \`/open/${NOTE_PREFIX}<id>\`; the backlog is \`/open/BACKLOG\`)\n\n`;
    for (const d of OPEN_ENTRIES) {
      const gloss = indexGloss(d);
      out += `- \`${shortSlug(d.slug)}\`${gloss ? `: ${gloss}` : ''}\n`;
    }
  }

  return out;
}

function buildShortIndex(): string {
  return [
    `Essay sections: ${SECTION_META.map((s) => `§${s.number} \`${s.id}\``).join(', ')} (plus \`essay-1\` for the overview)`,
    `Propositions: ${PROPOSITIONS.map((p) => `\`${p.id}\``).join(', ')}`,
    `Documents: ${[...SEED_ENTRIES, ...FRONTIER_ENTRIES, ...OPEN_ENTRIES].map((d) => `\`${d.slug}\``).join(', ')}`,
  ].join('\n\n');
}

// ---------------------------------------------------------------------------
// The tool.
// ---------------------------------------------------------------------------

export const READ_SECTION_TOOL = {
  name: 'read_section',
  description:
    'Read the live text of any essay section, proposition or published document ' +
    'of this site. Use this BEFORE saying you do not have something — every id ' +
    'in the index in your system prompt is readable this way. Accepts an essay ' +
    'section id or number ("configuration-value", "4.5"), "essay-1" for the ' +
    'essay overview, a proposition id ("value-option-space"), or a document ' +
    'slug ("option-space-formalisation"). If the id is unknown you get the ' +
    'index back, so you can look again.',
  input_schema: {
    type: 'object' as const,
    properties: {
      id: {
        type: 'string' as const,
        description:
          'An essay section id or number, "essay-1", a proposition id, or a ' +
          'document slug — all listed in the index in your system prompt.',
      },
    },
    required: ['id'],
  },
};

export const GUIDE_TOOLS = [READ_SECTION_TOOL];

export interface ToolRunResult {
  text: string;
  found: boolean;
}

/**
 * Resolve one tool call. Never throws, never takes a URL, never touches the
 * network: the id is looked up in the registry or it is not found.
 */
export function runGuideTool(name: string, input: unknown): ToolRunResult {
  if (name !== READ_SECTION_TOOL.name) {
    return { text: `No such tool: ${name}. The only tool available is read_section.`, found: false };
  }

  const rawId = (input as { id?: unknown } | null)?.id;
  if (typeof rawId !== 'string' || rawId.trim() === '') {
    return {
      text: `read_section needs an \`id\`. Available ids:\n\n${buildShortIndex()}`,
      found: false,
    };
  }

  const key = normaliseKey(rawId);

  if (key === 'essay-1' || key === 'essay') {
    return { text: truncate(getEssayOverview()), found: true };
  }

  const sectionId = SECTION_KEYS.get(key);
  if (sectionId) {
    const md = getSectionMarkdown(sectionId);
    if (md) return { text: truncate(md), found: true };
  }

  const propId = PROPOSITION_KEYS.get(key);
  if (propId) {
    const md = renderProposition(propId);
    if (md) return { text: truncate(md), found: true };
  }

  const doc = DOC_KEYS.get(key);
  if (doc) {
    return { text: truncate(doc.markdown), found: true };
  }

  return {
    text:
      `No resource with id "${rawId}" exists on this site. That is a lookup ` +
      `miss, not a gap in the site — check the index below and try the right ` +
      `id. If the thing the reader asked about genuinely is not in this list, ` +
      `then it is not on the site, and you should say so plainly.\n\n` +
      buildShortIndex(),
    found: false,
  };
}

/**
 * The prompt block that tells Alexander the tool exists and how to use it.
 * Carries the generated index, so the map is always current.
 */
export function buildReadingInstructions(): string {
  return `## READING THE SITE

\`read_section\` returns the live text of anything listed here. Look before you say you don't have something, and before you quote, compare or lean on the detail of a page; one id per call, several calls at once if you like, up to ${MAX_TOOL_ROUNDS} rounds a question. If it isn't listed here and isn't one of the pages above, it isn't on the site, and you say so. Read to get it right, then talk; don't recite.

${buildSiteIndex()}`;
}
