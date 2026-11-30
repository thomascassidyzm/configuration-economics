// Sheet 26, the top brick: you were given your words before you had done anything to earn them.
// Everything a person can do today stands on what everyone before them built (language is the clean
// case). You start at the top on day one; what you add is where the next child starts.
// Tom's analogy, 2026-11-28. Argued in src/content/open/NOTES-the-buffet-and-the-inheritance.md §2.
import { B, T, soft, gold, lead, titleBlock, sheet } from './kit.mjs';

const tb = titleBlock(26, 'the top brick');
const L = 180, R = 500, TOP = 420, FLOOR = 820, BH = 40, BW = 80;
let joints = '';
for (let r = 0; r < 10; r++) {
  const y = TOP + r * BH;
  if (r) joints += `<path d="M${L} ${y}H${R}" stroke-width="2.4"/>`;
  for (let x = L + (r % 2 ? BW / 2 : BW); x < R; x += BW) joints += `<path d="M${x} ${y}V${y + BH}" stroke-width="2.4"/>`;
}
const wall = `<path d="M${L} ${FLOOR}V${TOP}H${R}V${FLOOR}"/>` + joints;
// the child on top, setting the new brick down
const child = `<circle cx="270" cy="332" r="15"/><path d="M270 347V392M270 392L256 ${TOP}M270 392L286 ${TOP}M270 360L336 392M270 362L246 388"/>`;
const brick = `<path d="M340 380H420V${TOP}H340Z" stroke="${B.sun}"/>`;
// one word in a brick on each of the lower rows: [row from the top, x of the brick's left edge, word]
// (even rows have whole bricks starting at 180, 260, 340, 420; odd rows at 220, 300, 380)
const words = [[9, 300, 'fire'], [8, 260, 'words'], [7, 220, 'counting'], [6, 340, 'the wheel'], [5, 300, 'writing'], [4, 180, 'soap'], [3, 380, 'wires'], [2, 260, 'the web']];

export default sheet({
  title: 'Blueprint sheet 26, the top brick: you were given your words before you had done anything to earn them',
  seed: 3,
  strokes: `<path d="M44 ${FLOOR}H736"/>` + wall + child + brick +
    lead([[70, 292], [200, 300], [256, 326]]) +
    lead([[560, 292], [520, 350], [422, 396]]) +
    lead([[160, 640], [180, 640]]) +
    lead([[526, 590], [500, 600]]) +
    `<path d="M50 880H376V1080H50Z" stroke-width="2"/><path d="M404 880H730V1080H404Z" stroke-width="2"/>` + tb.strokes,
  text: T(50, 78, 'YOU WERE GIVEN YOUR WORDS', 40) + T(50, 112, 'before you had done anything to earn them', 25, soft) +
    T(50, 190, 'YOU', 22) + T(50, 218, 'start at the top,', 19) + T(50, 242, 'on your first day.', 19) + T(50, 266, 'nobody sends a bill.', 19, soft) +
    T(530, 190, 'THE NEW BRICK', 22, gold) + T(530, 218, 'what you add.', 19, gold) + T(530, 242, 'the next child', 19, gold) + T(530, 266, 'starts on it.', 19, gold) +
    T(50, 566, 'THE WALL', 21) + T(50, 592, 'built by', 18) + T(50, 614, 'everyone', 18) + T(50, 636, 'before you.', 18) +
    T(530, 566, 'EACH BRICK', 21) + T(530, 592, 'sits on the others.', 17) + T(530, 630, 'nobody can say', 17, soft) + T(530, 652, 'which one is', 17, soft) + T(530, 674, 'holding you up.', 17, soft) +
    words.map(([r, x, w]) => T(x + BW / 2, TOP + r * BH + 26, w, 14, { anchor: 'middle', fill: B.soft })).join('') +
    T(50, 852, 'old saying: standing on the shoulders of giants', 18, soft) +
    T(68, 916, 'THE ORDER', 21) + T(68, 948, 'first you are given.', 18) + T(68, 974, 'then you can add.', 18) + T(68, 1000, 'it never ran the other way.', 18) + T(68, 1050, 'words, sums, roads: all the same.', 15, soft) +
    T(422, 916, 'THE HARD PART', 21) + T(422, 948, 'words don’t run out', 18) + T(422, 974, 'when you use them.', 18) + T(422, 1000, 'bread does.', 18) + T(422, 1050, 'for bread, see sheet 25, the buffet.', 15, soft) +
    T(50, 1132, 'does this give everyone', 18, soft) + T(50, 1156, 'a share of the bread too?', 18, soft) + T(50, 1180, 'still argued about.', 18, soft) +
    tb.text,
});
