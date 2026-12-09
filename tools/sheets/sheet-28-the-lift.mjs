// Sheet 28, the lift: a lift is not the same as legs.
// The first of the two questions: can it be taken back? A lift gives more now and runs on someone
// else's switch; the stairs are slower and every climb leaves you stronger. Depending is not the fault;
// having only the one way up is. Argued in src/content/open/NOTES-the-recursive-ratchet.md §8.
import { B, T, soft, gold, lead, box, titleBlock, sheet } from './kit.mjs';

const tb = titleBlock(28, 'the lift');
const G = 760, ROOF = 260, L = 250, R = 700, SL = 270, SR = 370;
// the building: outer walls, roof, and the lift shaft on the left
const building = `<path d="M${L} ${G}V${ROOF}H${R}V${G}"/><path d="M${SL} ${G}V${ROOF}M${SR} ${G}V${ROOF}" stroke-width="2.4"/>`;
// the lift car near the top, on its cable, with someone inside
const car = box(282, 330, 76, 96, 3) + `<path d="M320 330V426" stroke-width="2"/><path d="M320 ${ROOF}V330" stroke-width="2"/>` +
  `<circle cx="304" cy="356" r="9"/><path d="M304 365V398M304 398L296 422M304 398L312 422M304 374L292 390"/>`;
// the switch box on the roof, with its lever
const sw = box(296, 214, 48, 46, 2.6) + `<path d="M320 237L336 222" stroke-width="2.6"/><circle cx="320" cy="237" r="3.5" fill="${B.ink}"/>`;
// the stairs, drawn in gold: they are the thing the sheet is for
const N = 10, X0 = 410, X1 = 690, Y1 = 330, run = (X1 - X0) / N, rise = (G - Y1) / N;
let st = `M${X0} ${G}`;
for (let i = 0; i < N; i++) st += `V${G - rise * (i + 1)}H${X0 + run * (i + 1)}`;
const climber = (x, y) => `<circle cx="${x}" cy="${y - 70}" r="11"/><path d="M${x} ${y - 59}V${y - 26}M${x} ${y - 26}L${x - 9} ${y}M${x} ${y - 26}L${x + 9} ${y}M${x} ${y - 50}L${x + 18} ${y - 34}M${x} ${y - 50}L${x - 13} ${y - 30}"/>`;
// standing on the fourth tread, partway up
const stairs = `<g stroke="${B.sun}"><path d="${st}"/>${climber(X0 + run * 3.5, G - rise * 4)}</g>`;

const strokes =
  `<path d="M50 ${G}H730"/>` + [90, 160, 220].map((x) => `<path d="M${x} ${G}l-5 -12M${x + 8} ${G}l3 -14" stroke-width="2" stroke="${B.soft}"/>`).join('') +
  building + car + sw + stairs +
  lead([[180, 198], [240, 210], [296, 232]]) + // the switch
  lead([[180, 470], [240, 440], [282, 400]]) + // the lift
  lead([[600, 236], [600, 420], [X0 + run * 6, G - rise * 6]]) + // the stairs
  `<path d="M50 836H376V1076H50Z" stroke-width="2"/><path d="M404 836H730V1076H404Z" stroke-width="2"/>` + tb.strokes;

export default sheet({
  title: 'Blueprint sheet 28, the lift: a lift is not the same as legs',
  seed: 28,
  strokes,
  text: T(50, 78, 'A LIFT IS NOT THE SAME AS LEGS', 38) + T(50, 112, 'one can be switched off. the other is yours.', 24, soft) +
    T(50, 174, 'THE SWITCH', 22) + T(50, 202, 'someone', 20) + T(50, 226, 'else’s.', 20) +
    T(50, 446, 'THE LIFT', 22) + T(50, 474, 'more now.', 20) + T(50, 498, 'up in', 20) + T(50, 522, 'no time.', 20) +
    T(470, 168, 'THE STAIRS', 22, gold) + T(470, 196, 'slower. each climb', 20, gold) + T(470, 220, 'makes your legs', 20, gold) + T(470, 244, 'stronger.', 20, gold) +
    T(50, 796, 'TWO MORE THINGS', 19, soft) +
    T(68, 872, 'CAN IT BE TAKEN BACK?', 21) + T(68, 906, 'who holds the switch?', 18) + T(68, 940, 'if one hand can stop it,', 18) + T(68, 964, 'you are renting it,', 18) + T(68, 988, 'however kind the hand.', 18) + T(68, 1052, 'long word: revocable.', 17, soft) +
    T(422, 872, 'A LIFT IS A FINE THING', 21) + T(422, 906, 'nobody climbs everything.', 18) + T(422, 940, 'the question is whether', 18) + T(422, 964, 'it is the only way up,', 18) + T(422, 988, 'and whether you can', 18) + T(422, 1012, 'still climb.', 18) + T(422, 1052, 'a question, still argued.', 17, soft) +
    T(50, 1146, 'in real life the switch is a budget,', 19, soft) + T(50, 1172, 'a licence or a login.', 19, soft) +
    tb.text,
});
