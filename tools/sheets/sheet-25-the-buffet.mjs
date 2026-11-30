// Sheet 25, the buffet: nobody fights over food at a table that keeps being filled.
// A potato is still used up when eaten (rivalry), yet nobody competes for it while the table is kept
// fuller than both can eat (effective abundance). The gold is the hatch: keeping it full is the work.
// Tom's picture, 2026-11-29. Argued in src/content/open/NOTES-the-buffet-and-the-inheritance.md §3.
import { B, T, soft, gold, lead, titleBlock, sheet } from './kit.mjs';

const tb = titleBlock(25, 'the buffet');
const TOP = 620, FLOOR = 780;
// a person: head at (x, 470); one arm out to a plate held at (px, 560)
const person = (x, px) =>
  `<circle cx="${x}" cy="470" r="16"/><path d="M${x} 486V640M${x} 640L${x - 20} ${FLOOR}M${x} 640L${x + 20} ${FLOOR}"/>` +
  `<path d="M${x} 506L${px} 558M${x} 510L${x + (px > x ? -22 : 22)} 600"/><ellipse cx="${px}" cy="560" rx="24" ry="6" stroke-width="2.6"/>`;
const spud = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="25" ry="15" stroke-width="2.6"/>`;
const heap = [[299, 604], [353, 604], [407, 604], [461, 604], [326, 578], [380, 578], [434, 578], [353, 552], [407, 552], [380, 526]].map(([x, y]) => spud(x, y)).join('');
const table = `<path d="M210 ${TOP}H550M240 ${TOP}V${FLOOR}M520 ${TOP}V${FLOOR}"/>` +
  `<path d="M226 596H274Q270 618 250 619Q230 618 226 596Z" stroke-width="2.6"/><path d="M232 596Q250 578 268 596" stroke-width="2" stroke="${B.soft}"/>` +
  `<path d="M486 619V602Q510 582 534 602V619Z" stroke-width="2.6"/><path d="M500 596L506 606M512 594L518 604" stroke-width="2" stroke="${B.soft}"/>`;
// the hatch in the wall behind, and the full tray coming through it
const hatch = `<path d="M300 300H460V412H300Z" stroke-width="2.6"/><circle cx="380" cy="336" r="14" stroke-width="2.6"/><path d="M350 392Q352 362 380 358Q408 362 410 392" stroke-width="2.6"/>` +
  `<g stroke="${B.sun}"><path d="M326 402H434"/><ellipse cx="356" cy="392" rx="13" ry="8" stroke-width="2.6"/><ellipse cx="384" cy="392" rx="13" ry="8" stroke-width="2.6"/><ellipse cx="412" cy="392" rx="13" ry="8" stroke-width="2.6"/>` +
  `<path d="M380 426V494" stroke-dasharray="10 9"/><path d="M370 482L380 498L390 482"/></g>`;

export default sheet({
  title: 'Blueprint sheet 25, the buffet: nobody fights over food at a table that keeps being filled',
  seed: 9,
  strokes: `<path d="M44 ${FLOOR}H736"/>` + table + heap + hatch + person(130, 180) + person(630, 580) +
    lead([[70, 268], [220, 430], [299, 592]]) +
    lead([[536, 268], [500, 320], [462, 350]]) +
    lead([[380, 672], [380, 624]]) +
    `<path d="M50 880H376V1080H50Z" stroke-width="2"/><path d="M404 880H730V1080H404Z" stroke-width="2"/>` + tb.strokes,
  text: T(50, 78, 'NOBODY FIGHTS OVER FOOD', 40) + T(50, 112, 'at a table that keeps being filled', 25, soft) +
    T(50, 190, 'ONE POTATO', 22) + T(50, 218, 'if I eat it, you can’t.', 19) + T(50, 242, 'that never changes.', 19, soft) +
    T(516, 190, 'THE HATCH', 22, gold) + T(516, 218, 'someone keeps', 19, gold) + T(516, 242, 'the table full.', 19, gold) +
    T(258, 700, 'THE TABLE', 22) + T(258, 728, 'more than both can eat.', 19) + T(258, 752, 'so nobody has to fight.', 19) +
    T(50, 836, 'old saying: enough is as good as a feast', 18, soft) +
    T(68, 916, 'FULL UP', 21) + T(68, 948, 'you can only eat so much.', 18) + T(68, 974, 'past that, more food', 18) + T(68, 1000, 'gives you nothing more.', 18) + T(68, 1040, 'long words for a table like this:', 15, soft) + T(68, 1060, 'effective abundance', 15, soft) +
    T(422, 916, 'WHAT NEVER FILLS UP', 21) + T(422, 948, 'being first. the best seat.', 18) + T(422, 974, 'having more than the', 18) + T(422, 1000, 'person next to you.', 18) + T(422, 1050, 'no table can fix that.', 15, soft) +
    T(50, 1132, 'the sums that matter:', 18, soft) + T(50, 1156, 'can the hatch keep up,', 18, soft) + T(50, 1180, 'and what does it use up?', 18, soft) +
    tb.text,
});
