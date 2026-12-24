// Sheet 29, the wings: the bus needs wings.
// The companion to sheet 2. On a road, more speed only gets you to the edge sooner; with wings, the
// speed is what lifts you. Same bus, same speed, two ways it can go: a new direction, not a better
// answer to "brakes or foot down?".
import { B, T, soft, gold, lead, titleBlock, sheet } from './kit.mjs';

const tb = titleBlock(29, 'the wings');
const road = 786, edge = 530, roof = road - 170;
const head = (x, y) => `<circle cx="${x}" cy="${y}" r="11"/><path d="M${x - 15} ${y + 30}Q${x} ${y + 6} ${x + 15} ${y + 30}"/>`;
const win = (x) => `<path d="M${x} 452H${x + 52}V500H${x}Z" stroke-width="2.4"/>`;
// the bus of sheet 2, crown and all left behind: everyone is just on it
const bus = (heads = true) => `<path d="M150 426Q150 414 164 414H432Q452 414 456 436L462 540Q462 552 450 552H164Q150 552 150 540Z"/>` +
  [176, 244, 312, 380].map(win).join('') + (heads ? [202, 270, 338, 406].map((x) => head(x, 474)).join('') : '') +
  [212, 400].map((x) => `<circle cx="${x}" cy="558" r="26" fill="${B.paper}"/><circle cx="${x}" cy="558" r="8"/>`).join('');
// a bird's wing swept back from its root (0,0): a thick front bone that rises then bends back, feather
// tips down the trailing side, ribs to each tip. Unfinished = bare ribs, feathers only dashed in.
const TIPS = [[-172, -232], [-176, -176], [-160, -126], [-130, -84], [-88, -50]];
const wing = (x, y, done, kx = 1, ky = 1) => {
  const P = ([a, b]) => [x + a * kx, y + b * ky], s = P([-22, -168]), r = P([0, 0]), t = TIPS.map(P);
  const f = (q) => q.map((v) => v.toFixed(1)).join(' ');
  let feathers = `M${f(t[0])}`;
  for (let i = 1; i < t.length; i++) { const u = P([(TIPS[i - 1][0] + TIPS[i][0]) / 2 + 34 - i * 3, (TIPS[i - 1][1] + TIPS[i][1]) / 2 + 2]); feathers += `L${f(u)}Q${f(P([TIPS[i][0] + 3, TIPS[i][1] - 17 + i * 2]))} ${f(t[i])}`; }
  feathers += `Q${f(P([-40, -34]))} ${f(r)}`;
  return `<path d="M${f(r)}Q${f(P([14, -110]))} ${f(s)}Q${f(P([-60, -226]))} ${f(t[0])}" stroke-width="5.4"/>` +
    `<path d="${feathers}"${done ? '' : ' stroke-dasharray="6 9" stroke-width="2"'}/>` +
    t.slice(1).map((q, i) => `<path d="M${f(P([-6 - 4 * (3 - i), -30 - 34 * (3 - i)]))}L${f(q)}" stroke-width="2.2"/>`).join('');
};
// someone standing on the roof, both hands on the work
const builder = (x, y, hx, hy, hx2, hy2) => `<circle cx="${x}" cy="${y - 62}" r="10"/><path d="M${x} ${y - 52}V${y - 24}L${x - 9} ${y}M${x} ${y - 24}L${x + 9} ${y}M${x} ${y - 44}L${hx} ${hy}M${x} ${y - 44}L${hx2} ${hy2}"/>`;
const hammer = (x, y) => `<path d="M${x} ${y}L${x - 8} ${y - 22}M${x - 20} ${y - 18}L${x + 3} ${y - 26}" stroke-width="3.6"/>`;
// one seat with a jetpack, off on its own
const jet = `<g transform="translate(452 900) rotate(14)" stroke="${B.soft}" stroke-width="2.6"><circle cx="0" cy="0" r="10"/><path d="M-2 10V40H24V62M-12 14V48H20"/><path d="M-30 14H-16V46H-30Z"/><path d="M-1 20L18 30"/><path d="M-28 52Q-34 66 -23 80Q-12 66 -18 52"/></g>`;
let sea = `M${edge + 6} 1036`; for (let i = 0; i < 3; i++) sea += ` q14 -14 28 0 t28 0`;

const strokes =
  // road, cliff, sea
  `<path d="M40 ${road}H${edge}V1026"/><path d="M${edge} 846l-16 22M${edge} 916l-20 26M${edge} 976l-14 20" stroke-width="2" stroke="${B.soft}"/>` +
  `<path d="${sea}" stroke="${B.soft}" stroke-width="2.4"/><path d="${sea.replace('1036', '1062')}" stroke="${B.soft}" stroke-width="2"/>` +
  // the way down, and the way up
  `<path d="M${edge + 8} 780Q592 800 598 1002" stroke="${B.soft}" stroke-dasharray="12 11"/><path d="M585 984L599 1006L611 983" stroke="${B.soft}"/>` +
  `<path d="M452 700Q600 690 640 480" stroke="${B.sun}" stroke-dasharray="14 12"/><path d="M621 500L642 474L655 503" stroke="${B.sun}"/>` +
  // the bus, going fast
  `<g transform="translate(-26 ${roof - 414})">${bus()}</g>` +
  `<path d="M46 646H102M60 682H106M46 718H104" stroke-width="2.6"/>` +
  // the wings: one finished, one still bare ribs
  `<g stroke="${B.sun}">${wing(230, roof, true)}${wing(384, roof, false, 0.86, 1.04)}</g>` +
  builder(284, roof, 306, roof - 56, 267, roof - 28) + builder(416, roof - 1, 400, roof - 40, 430, roof - 26) + hammer(400, roof - 40) +
  // later: the whole bus, in the air
  `<g stroke="${B.sun}" transform="translate(590 372) rotate(-10) scale(.38) translate(-150 -414)" stroke-width="7"><g>${wing(400, 416, true, .8, .8)}${wing(270, 416, true, .8, .8)}</g>${bus()}</g>` +
  lead([[120, 256], [118, 300], [112, roof - 230]]) + lead([[384, 256], [370, 310], [340, roof - 215]]) +
  jet + tb.strokes;

export default sheet({
  title: 'Blueprint sheet 29, the wings: the bus needs wings, then going fast is what lifts you',
  seed: 29,
  strokes,
  text: T(50, 78, 'THE BUS NEEDS WINGS', 40) + T(50, 112, 'then going fast is what lifts you', 25, soft) +
    T(50, 190, 'WING ONE: SUNSHINE', 22, gold) + T(50, 218, 'live on what comes', 20) + T(50, 242, 'each day, not savings.', 20) +
    T(330, 190, 'WING TWO: KNOW-HOW', 22, gold) + T(330, 218, 'do more', 20) + T(330, 242, 'with less stuff.', 20) +
    T(612, 624, 'FAST,', 21, gold) + T(612, 650, 'WITH WINGS', 21, gold) + T(612, 678, 'up you go.', 20, gold) +
    T(616, 860, 'FAST,', 22) + T(616, 886, 'NO WINGS', 22) + T(616, 914, 'the edge,', 20) + T(616, 938, 'sooner.', 20) +
    T(50, 860, 'THREE CATCHES', 22) +
    T(50, 900, '1. build them before the edge.', 20) +
    T(50, 940, '2. more road buys time to build.', 20) +
    T(50, 980, '3. the whole bus has to fly,', 20) + T(76, 1006, 'not one seat with a jetpack.', 20) +
    T(50, 1112, 'WHO BUILDS THEM?', 22) + T(50, 1142, 'us, with the same clever tools', 20) + T(50, 1168, 'that are speeding up the bus.', 20) +
    tb.text,
});
