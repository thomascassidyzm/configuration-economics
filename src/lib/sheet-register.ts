// The register of sheets — the one list behind the cover sheet's register,
// the Overview's "where next" map (ScopeMap) and every page's title block,
// so a sheet's ref and its one-line description are named once.
// Every one-liner is the page's own subtitle or lede, quoted — change a
// page's line and change it here.

export interface SheetRow {
  ref: string;
  href: string;
  title: string;
  line: string;
}

export interface SheetPart {
  part: string;
  gold?: boolean; // the live things a visitor can do today — the only gold on the cover
  rows: SheetRow[];
}

export const REGISTER: SheetPart[] = [
  { part: 'Use it', gold: true, rows: [
    { ref: 'U-01', href: '/seed', title: 'The Seed', line: 'One brief you paste into your own AI.' },
    { ref: 'U-02', href: '/board', title: 'The Open Board', line: 'Unfinished possibilities, left on purpose.' },
  ]},
  { part: 'Read the argument', rows: [
    { ref: 'R-01', href: '/overview', title: 'Overview', line: 'The whole structure. Core claims, in the order the essay develops them.' },
    { ref: 'R-02', href: '/essay', title: 'Essay', line: 'Value under Physical Constraint: A Framework for Economic Accounting under Thermodynamic Limits.' },
    { ref: 'R-03', href: '/explore', title: 'Propositions', line: 'Each node is self-contained and meaningful in isolation.' },
    { ref: 'R-04', href: '/canon', title: 'Canonical nodes', line: 'One canonical statement per load-bearing idea.' },
  ]},
  { part: 'Test it', rows: [
    { ref: 'T-01', href: '/objections', title: 'Objections', line: 'The strongest attacks, and where this work answers them.' },
    { ref: 'T-02', href: '/attack', title: 'Attack a Premise', line: 'A claim is not a monolith. Pick it apart at the joint.' },
    { ref: 'T-03', href: '/lineage', title: 'Lineage', line: 'Predecessors, debts, and where this work adds something.' },
    { ref: 'T-04', href: '/applications/moves', title: 'Moves', line: 'The framework, in operation.' },
    { ref: 'T-05', href: '/research-frontier', title: 'Research Frontier', line: "Where the work's current thinking ends. Open questions and live disagreements." },
  ]},
  { part: 'Watch it move', rows: [
    { ref: 'W-01', href: '/open', title: 'Open', line: 'The work in the open.' },
    { ref: 'W-02', href: '/motion', title: 'Motion', line: 'The canon does not arrive finished. Watch it move.' },
    { ref: 'W-03', href: '/world-computer', title: 'The world computer', line: 'A room that runs.' },
    { ref: 'W-04', href: '/method', title: 'Method', line: 'How proposals and artefacts are conceived and tested here.' },
    { ref: 'W-05', href: '/practice', title: 'Practice', line: 'How this work tries to embody the structure it describes.' },
  ]},
];

// Also in the set: named on the cover's closing line, refs in the X-series.
export const ALSO: SheetRow[] = [
  { ref: 'BP', href: '/blueprint', title: 'The blueprint', line: 'One idea, one drawing, with its limits beside it.' },
  { ref: 'X-01', href: '/format', title: 'The format', line: 'The sheets themselves, and the rules they are drawn to.' },
  { ref: 'X-02', href: '/polychess', title: 'Polychess', line: '' },
  { ref: 'X-03', href: '/changelog', title: 'Changelog', line: '' },
];

const BY_HREF = new Map<string, { row: SheetRow; part: string }>();
for (const g of REGISTER) for (const r of g.rows) BY_HREF.set(r.href, { row: r, part: g.part });
for (const r of ALSO) BY_HREF.set(r.href, { row: r, part: 'also in the set' });

/** Title-block furniture for a registered page: its ref line and section word. */
export function sheetFor(href: string): { ref: string; section: string } {
  const hit = BY_HREF.get(href);
  if (!hit) return { ref: 'sheet —', section: '' };
  return { ref: `sheet ${hit.row.ref}`, section: hit.part.toLowerCase() };
}
