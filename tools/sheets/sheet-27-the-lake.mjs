// Sheet 27, the lake: one more net is good for each boat and bad for the lake.
// Every boat doing the sensible thing empties the lake, and holding back alone only means going
// without sooner. The gold is this year's new fish: take no more than that and the lake lasts.
// The old idea is the fishery / the tragedy of the commons (H. Scott Gordon 1954, Garrett Hardin 1968);
// Scott Alexander's "Meditations on Moloch" (2014) is a modern telling; the way out is Elinor Ostrom's.
// Tom asked for the scene, 2026-11-30. Argued in src/content/open/NOTES-the-buffet-and-the-inheritance.md §13.
import { B, T, soft, gold, lead, titleBlock, sheet } from './kit.mjs';

const tb = titleBlock(27, 'the lake');
// a boat at (x, y) with one person and a net hanging under it; a caught fish in the net
const fish = (x, y, s = 1, col = '') => `<g${col ? ` stroke="${col}"` : ''}><ellipse cx="${x}" cy="${y}" rx="${13 * s}" ry="${5.5 * s}" stroke-width="2.4"/><path d="M${x + 13 * s} ${y}L${x + 22 * s} ${y - 6 * s}V${y + 6 * s}Z" stroke-width="2.4"/></g>`;
const boat = (x, y) =>
  `<path d="M${x - 46} ${y}H${x + 46}Q${x + 30} ${y + 22} ${x} ${y + 22}Q${x - 30} ${y + 22} ${x - 46} ${y}Z"/>` +
  `<circle cx="${x - 8}" cy="${y - 34}" r="9" stroke-width="2.8"/><path d="M${x - 8} ${y - 25}V${y - 2}M${x - 8} ${y - 18}L${x + 14} ${y - 8}" stroke-width="2.8"/>` +
  `<path d="M${x - 26} ${y + 24}Q${x} ${y + 84} ${x + 26} ${y + 24}" stroke-width="2.4"/>` +
  `<path d="M${x - 14} ${y + 26}V${y + 50}M${x} ${y + 26}V${y + 56}M${x + 14} ${y + 26}V${y + 50}M${x - 22} ${y + 36}H${x + 22}M${x - 16} ${y + 48}H${x + 16}" stroke="${B.soft}" stroke-width="1.6"/>`;
const lake = `<ellipse cx="390" cy="560" rx="324" ry="176"/>` +
  `<path d="M120 470q8 -7 16 0t16 0M610 640q8 -7 16 0t16 0M150 640q8 -7 16 0t16 0M596 452q8 -7 16 0t16 0" stroke="${B.soft}" stroke-width="2"/>`;
const young = fish(372, 566, 0.7, B.sun) + fish(410, 578, 0.7, B.sun) + fish(392, 596, 0.7, B.sun) + fish(432, 556, 0.7, B.sun);

export default sheet({
  title: 'Blueprint sheet 27, the lake: one more net is good for each boat and bad for the lake',
  seed: 11,
  strokes: lake + boat(220, 478) + boat(556, 500) + boat(330, 640) + young + fish(250, 610, 1) + fish(520, 640, 1) +
    lead([[70, 292], [150, 420], [198, 520]]) +
    lead([[560, 292], [480, 420], [428, 548]]) +
    `<path d="M50 880H376V1080H50Z" stroke-width="2"/><path d="M404 880H730V1080H404Z" stroke-width="2"/>` + tb.strokes,
  text: T(50, 78, 'ONE MORE NET', 40) + T(50, 112, 'good for each boat, bad for the lake', 25, soft) +
    T(50, 190, 'A BETTER NET', 22) + T(50, 218, 'catches more fish.', 19) + T(50, 242, 'so every boat gets one.', 19) + T(50, 266, 'who wouldn’t?', 19, soft) +
    T(480, 190, 'THIS YEAR’S NEW FISH', 22, gold) + T(480, 218, 'take only this many', 19, gold) + T(480, 242, 'and the lake goes', 19, gold) + T(480, 266, 'on for ever.', 19, gold) +
    T(50, 780, 'IF YOU FISH HARD', 20) + T(50, 806, 'the fish run out sooner,', 18) + T(50, 830, 'for everybody.', 18) +
    T(404, 780, 'IF YOU HOLD BACK ALONE', 20) + T(404, 806, 'you go without. the others don’t.', 18) + T(404, 830, 'the fish still run out.', 18) +
    T(68, 916, 'THE TRAP', 21) + T(68, 948, 'each boat does the', 18) + T(68, 974, 'sensible thing, and the', 18) + T(68, 1000, 'lake is emptied. nobody', 18) + T(68, 1026, 'chose that.', 18) + T(68, 1062, 'long words: the tragedy of the commons', 14, soft) +
    T(422, 916, 'THE WAY OUT', 21) + T(422, 948, 'the boats agree a catch the', 18) + T(422, 974, 'lake can grow back, and can', 18) + T(422, 1000, 'see each other keep to it.', 18) + T(422, 1034, 'plenty of villages have done just', 15, soft) + T(422, 1054, 'this, with fish, fields and water.', 15, soft) +
    T(50, 1132, 'the lake does not check', 18, soft) + T(50, 1156, 'who was careful. when it', 18, soft) + T(50, 1180, 'stops, it stops for all.', 18, soft) +
    tb.text,
});
