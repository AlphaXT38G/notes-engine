// The knoll of the sakura screen (one big simple shape: bands of grass in three tones edged with drawn
// blades, one clean shade under the tree, fallen blossoms lying in perspective), and the ground of the duel.
//   knoll(night, foot)  foot: the trunk and its roots, which come out of the grass in front of the crest
//   grassMask(foot)     the grass alone, in white: what the wind bends (js/sklive.js)
//   ground()            the duel's flat ground, by night, which repeats from left to right
// Coordinates: those of the first sketch (layers.js, frame "right"), except the ground's (its box).
// What the sketch showed (x 0 to 1200, y 0 to 675) keeps its own random numbers: it does not change
// when the rest, drawn around it, does.
const { rnd, n, mix, sm, bruit: noise, dedans: inside, souple: closed, lisse: open, chemin: path, corps: ribbon, trait: stroke, contour: outline, F: fill, cel, fleur: flower, petale: petal } = require('./ink');

const DAY = {
  h: '#e3e07a', l: '#c2d057', c: '#a3bd48', m: '#7fa33d', o: '#5c8a35', s1: '#2f6b52', s: '#235650', s2: '#1a4248', deep: '#1f4d4c', soft: '#29604f', tip: '#3f7f5a',
  bloom: undefined, shaded: { b: '#dc92c0', l: '#c97bb2', m: '#b566a4', o: '#8a4a90', n: '#6f3d80', p: '#5f3472', t: '#432058', c: '#8f2a6c', or: '#cf9a62' },
};
const NIGHT = {
  h: '#a8d9df', l: '#63a0b5', c: '#407798', m: '#326285', o: '#264a6f', s1: '#2b3f7c', s: '#1e2556', s2: '#151745', deep: '#1a1f4d', soft: '#243264', tip: '#335c86', edge: '#dcf4ff',
  bloom: { b: '#fdeaf6', l: '#edcaec', m: '#d3a4dd', o: '#9b67b6', n: '#6c4295', p: '#553084', t: '#2a1450', c: '#b23f92', or: '#ffe0a0' },
  shaded: { b: '#8f74c0', l: '#7d62b0', m: '#6a519f', o: '#4c3a82', n: '#3b2c6d', p: '#33265f', t: '#1c1144', c: '#5f2f7c', or: '#a98a86' },
};

// ── The shape: the line of the crest, going on to the left and down to the bottom of the picture ──
const CREST = open([[226, 720], [262, 690], [318, 668], [380, 650], [444, 632], [500, 614], [560, 590], [640, 560], [720, 532], [800, 506], [860, 492], [910, 485], [960, 480], [1010, 468], [1056, 448], [1110, 430], [1220, 412]], 9);
const LEFT = open([[-60, 940], [-22, 884], [18, 842], [72, 796], [132, 757], [198, 720], [262, 690]], 9), RIGHT = [[1232, 410], [1250, 408]];
const LINE = LEFT.slice(0, -1).concat(CREST.filter(p => p[0] >= 262), RIGHT);
const crestY = x => { let i = 1; while (i < LINE.length - 1 && LINE[i][0] < x) i++; const a = LINE[i - 1], b = LINE[i]; return mix(a[1], b[1], (x - a[0]) / (b[0] - a[0] || 1)); };
const slope = x => (crestY(x + 12) - crestY(x - 12)) / 24;

// ── Grass ──
// a blade: a thin point, laid to the right by the wind
const blade = (x, y, h, p, w) => `M${n(x - w)} ${n(y)}Q${n(x - w * .7 + p * .22)} ${n(y - h * .62)} ${n(x + p)} ${n(y - h)}Q${n(x + w * .8 + p * .42)} ${n(y - h * .5)} ${n(x + w)} ${n(y)}Z`;
const tuft = (x, y, h, k, r, w = 1) => { let s = ''; for (let i = 0; i < k; i++) { const u = (i / Math.max(1, k - 1) - .5), l = h * (.55 + r() * .55) * (1 - Math.abs(u) * .5); s += blade(x + u * h * .85, y + r() * 1.2, l, l * (.35 + u * .55 + r() * .3), w * (.8 + r() * .5)); } return s; };
// the upper edge of a band, bristling with blades in bunches
const fringe = (C, h, r, g, step = 3.4) => {
  const b = noise(g), o = []; let left = 0;
  for (let i = 1; i < C.length; i++) {
    const a = C[i - 1], c = C[i], l = Math.hypot(c[0] - a[0], c[1] - a[1]); let d = left;
    while (d < l) { const t = d / l, x = mix(a[0], c[0], t), y = mix(a[1], c[1], t), e = h * (.18 + 1.25 * Math.pow(b(x / 17, g), 2.2)) * (.6 + r() * .7), q = e * (.42 + r() * .35); o.push([x, y], [x + q * .45 + step * .1, y - e * .6], [x + q, y - e], [x + q * .5 + step * .42, y - e * .45]); d += step; }
    left = d - l;
  }
  o.push(C[C.length - 1]); return o;
};
// a lens-shaped band that follows the slope: from x0 to x1, d0 to d1 under the crest, e thick
const band = (x0, x1, d0, d1, e, h, r, g) => { const m = 16, C = [], D = [], b = noise(g + 5); for (let i = 0; i <= m; i++) { const t = i / m, x = mix(x0, x1, t), y = crestY(x) + mix(d0, d1, t) + (b(t * 4, 1) - .5) * e * .8, k = Math.pow(Math.sin(Math.PI * t), .6); C.push([x, y - e * .4 * k]); D.push([x + 6, y + e * .6 * k + (b(t * 6, 7) - .5) * e * .5]); } return path(fringe(C, h, r, g).concat(fringe(D.map(p => [p[0], p[1] + h * .35]), h * .7, r, g + 1).reverse())); };

const top = () => {
  const r = rnd(33), q = rnd(133), old = fringe(CREST, 7, r, 3, 3).filter(p => p[0] >= 262);
  // behind the trunk, no blade rises over the crest (the trunk fades there, see knoll())
  const all = fringe(LEFT, 9, q, 3, 3.4).concat(old, RIGHT).map(p => p[0] > 1062 ? [p[0], Math.max(p[1], crestY(p[0]) - 1)] : p);
  return { edge: all, r };
};
const turf = C => {
  const { edge, r } = top(), q = rnd(233);
  const bands = (L, k, z, g) => fill(L.map(([a, b, d0, d1, e, h], i) => band(a, b, d0, d1, e, h, z, 40 + i + g)).join(''), C[k]);
  let s = fill(path(edge.concat([[1250, 900], [-60, 940]])), C.c);
  // under what the sketch showed
  s += bands([[130, 420, 40, 66, 26, 10], [330, 720, 156, 196, 42, 14], [560, 1010, 214, 238, 44, 15], [620, 1000, 306, 312, 50, 17], [180, 520, 128, 150, 34, 13], [880, 1250, 262, 270, 50, 16]], 'm', q, 300);
  s += bands([[100, 300, 14, 18, 12, 8], [400, 760, 178, 186, 18, 12], [280, 540, 100, 112, 15, 11], [640, 940, 254, 262, 20, 14], [90, 260, 60, 70, 12, 10], [380, 660, 240, 250, 18, 14]], 'l', q, 320);
  s += bands([[150, 300, 6, 8, 6, 7], [470, 680, 178, 180, 8, 11], [330, 470, 98, 102, 7, 10], [690, 860, 250, 252, 9, 13]], 'h', q, 340);
  s += bands([[430, 720, 220, 232, 24, 15], [200, 400, 88, 100, 16, 12], [560, 800, 296, 300, 26, 16]], 'o', q, 360);
  // the sketch's
  s += bands([[300, 620, 30, 60, 22, 7], [470, 960, 58, 74, 30, 8], [600, 1000, 120, 128, 34, 10], [380, 760, 80, 128, 34, 10], [820, 1230, 40, 52, 22, 6], [700, 1230, 176, 190, 46, 13]], 'm', r, '#7fa33d'.charCodeAt(3));
  s += bands([[330, 720, 8, 10, 12, 6], [620, 1010, 9, 14, 13, 6], [480, 800, 40, 34, 10, 7], [760, 1010, 86, 92, 15, 8], [520, 800, 104, 108, 14, 9], [420, 640, 66, 78, 10, 8], [860, 1230, 22, 26, 10, 6]], 'l', r, '#c2d057'.charCodeAt(3));
  s += bands([[360, 600, 3, 4, 5, 5], [690, 950, 4, 6, 6, 5], [800, 950, 90, 92, 7, 7], [560, 700, 105, 107, 6, 8], [500, 640, 42, 40, 5, 6]], 'h', r, '#e3e07a'.charCodeAt(3));
  s += bands([[540, 780, 152, 152, 22, 12], [320, 520, 54, 64, 14, 9], [860, 1000, 60, 62, 9, 7]], 'o', r, '#5c8a35'.charCodeAt(3));
  return s;
};

// ── The shade of the tree: the trunk's first, then the branches', with holes of light ──
const SHADE = closed([[1078, 500], [1040, 528], [1010, 540], [1022, 552, 1], [976, 562], [934, 580], [946, 592, 1], [900, 600], [856, 622], [872, 632, 1], [820, 646], [776, 690, 1], [1230, 690, 1], [1230, 440, 1], [1140, 470]], 8);
const SHADE2 = closed([[776, 688, 1], [742, 706], [762, 718, 1], [712, 734], [664, 766], [686, 778, 1], [636, 792], [596, 826], [614, 838, 1], [566, 856], [530, 900, 1], [1250, 900, 1], [1250, 408, 1], [1226, 440, 1], [1226, 688, 1]], 8);
const HOLES = [[1120, 580, 44, 7, -.16], [1010, 598, 46, 9, -.2], [928, 640, 50, 10, -.22], [1084, 640, 70, 12, -.14]];
const HOLES2 = [[856, 716, 60, 12, -.22], [1022, 744, 82, 11, -.15], [738, 796, 52, 10, -.24], [906, 826, 100, 15, -.18], [1000, 806, 30, 6, -.18], [1168, 786, 46, 9, -.12], [948, 700, 26, 5, -.2]];
const inShade = inside(SHADE), inShade2 = inside(SHADE2);
const dark = (x, y) => (inShade(x, y) || inShade2(x, y)) && ![[HOLES, 1], [HOLES2, 1.5]].some(([L, k]) => L.some(([a, b, c, d, p]) => ((x - a) / c) ** 2 + ((y - b - (x - a) * p) / d) ** 2 < k));
const shade = C => {
  const r = rnd(12), q = rnd(112), b = noise(8);
  const edge = (L, r) => { let s = ''; for (let i = 0; i < L.length - 1; i++) { const a = L[i], c = L[i + 1], l = Math.hypot(c[0] - a[0], c[1] - a[1]); for (let d = 0; d < l; d += 2.4) { const t = d / l, x = mix(a[0], c[0], t), y = mix(a[1], c[1], t), h = (3 + 13 * Math.pow(b(x / 13, y / 9), 1.6)) * (.6 + (y - 480) / 260); s += blade(x, y + 2, h, h * (.5 + r() * .4), 1.6); } } return s; };
  const blades = edge(SHADE.slice(0, 88), r) + edge(SHADE2.slice(0, 80), q);
  // two close tones, so that the near part of the shade is not one flat colour
  const waves = L => L.map(([a, b, d0, d1, e, h], i) => band(a, b, d0, d1, e, h, q, 380 + i)).join('');
  const depth = `<clipPath id="knoll-shade"><path d="${path(SHADE2)}"/></clipPath><g clip-path="url(#knoll-shade)">${fill(waves([[690, 960, 226, 250, 30, 13], [900, 1250, 268, 300, 36, 14], [560, 900, 300, 316, 34, 15], [980, 1250, 372, 390, 40, 17], [700, 1000, 366, 384, 34, 17]]), C.deep)}${fill(waves([[840, 1120, 254, 292, 16, 12], [640, 800, 262, 272, 16, 13], [1060, 1250, 322, 336, 18, 14], [820, 1060, 322, 332, 18, 15]]), C.soft)}</g>`;
  const hole = (L, k, dy, h, g, r) => L.map(([x, y, a, e, p], i) => { const H = [], B = []; for (let j = 0; j <= 12; j++) { const t = j / 12, X = x + (t - .5) * 2 * a * k, q = Math.pow(Math.sin(Math.PI * Math.min(t, 1) * .9999), .7) * e * k, z = y + dy + (X - x) * p + (b(t * 5, i + g) - .5) * e * .7; H.push([X, z - q]); B.push([X + 3, z + q]); } return path(fringe(H, h, r, g + i, 3).concat(fringe(B.map(p => [p[0], p[1] + h * .5]), h, r, g + i + 9, 3).reverse())); }).join('');
  return { ground: fill(path(SHADE) + path(SHADE2), C.s) + depth, blades, holes: fill(hole(HOLES, 1, 0, 6, 60, r) + hole(HOLES2, 1, 0, 9, 160, q), C.c) + fill(hole(HOLES, .62, -1.5, 4, 80, r) + hole(HOLES2, .62, -2, 6, 180, q), C.l) };
};

// ── Tufts: over the slope, along the crest, on the roots ──
const tufts = C => {
  const r = rnd(71), q = rnd(171), A = { o: '', l: '', m: '', s2: '', s1: '' }, at = [];
  const sow = (r, tries, most, X, Y) => { const own = []; for (let i = 0; i < tries && own.length < most; i++) { const x = X[0] + r() * X[1], y = Y[0] + r() * Y[1], d = y - crestY(x); if (d < 10 || at.some(p => (p[0] - x) ** 2 + ((p[1] - y) * 1.9) ** 2 < (17 + d * .06) ** 2)) continue; at.push([x, y, d]); own.push([x, y, d]); } return own; };
  const draw = (L, r) => L.sort((a, b) => a[1] - b[1]).forEach(([x, y]) => { const h = 5 + (y - 430) * .042 + r() * 4, no = dark(x, y), k = 4 + (r() * 4 | 0), w = .8 + (y - 430) * .003; A[no ? 's2' : r() < .55 ? 'o' : 'm'] += tuft(x, y, h, k, r, w * 1.15); A[no ? 's1' : 'l'] += tuft(x - 1.5, y + 1, h * .72, Math.max(2, k - 2), r, w * .85); });
  draw(sow(r, 4200, 250, [300, 910], [430, 250]), r);
  draw(sow(q, 6000, 170, [20, 1215], [676, 192]), q);
  return fill(A.m, C.m) + fill(A.o, C.o) + fill(A.s2, C.s2) + fill(A.l, C.h, .95) + fill(A.s1, C.tip);
};
const crestTufts = C => {
  const r = rnd(5), q = rnd(105), b = noise(14), s = { o: '', l: '', m: '' };
  const run = (r, x0, x1) => { for (let x = x0; x < x1; x += 4 + r() * 7) { const g = b(x / 38, 2), low = x > 898 && x < 1064 ? .5 : 1, h = (4 + g * g * 24) * low; if (r() < .35) continue; const y = crestY(x) + 3, k = r() < .4 ? 'o' : 'm', a = k === 'o' ? tuft(x, y, h, 4, r, .95) : tuft(x, y, h * .9, 4, r, .9), l = tuft(x - 1.5, y + 1, h * .7, 3, r, .75); if (x < 1052) { s[k] += a; s.l += l; } } };
  run(r, 250, 1200); run(q, -20, 250);
  return fill(s.o, C.o) + fill(s.m, C.m) + fill(s.l, C.edge || C.h);
};
// the grass climbing on the roots
const rootTufts = C => { const r = rnd(19); let o = '', l = '', s = ''; const L = open([[984, 507], [1012, 504], [1046, 494], [1070, 494], [1056, 526], [1050, 538], [1080, 533], [1112, 508], [1130, 500], [1146, 522], [1160, 540], [1196, 546], [1222, 560], [1250, 590]], 7); for (let i = 0; i < L.length - 1; i++) { const a = L[i], b = L[i + 1], m = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3)); for (let k = 0; k < m; k++) { const x = mix(a[0], b[0], k / m) + r() * 2, y = mix(a[1], b[1], k / m) + 3 + r() * 3, h = 5 + r() * 9, no = x > 1062; no ? s += tuft(x, y, h, 3, r, .9) : r() < .5 ? o += tuft(x, y, h, 3, r, .9) : l += tuft(x, y + 1, h * .8, 3, r, .8); if (no) r(); } } return fill(s, C.s) + fill(o, C.o) + fill(l, C.l); };

// ── Fallen blossoms and petals: lying down, larger towards us, each with its small shadow ──
const fallen = C => {
  const r = rnd(44), q = rnd(144), b = noise(77), L = [];
  const sow = (r, tries, most, X, Y, thin) => { const own = []; for (let i = 0; i < tries && own.length < most; i++) { const x = X[0] + r() * X[1], y = Y[0] + r() * Y[1], d = y - crestY(x); if (d < 7 || b(x / 90 + y / 70, y / 30) < thin + r() * .3 - .12 * sm(960, 1180, x)) continue; const f = r() < .3, R = f ? 6 + (y - 440) * .034 + r() * 3.4 : 4.4 + (y - 440) * .02 + r() * 2; if (L.some(p => Math.hypot(p[0] - x, (p[1] - y) * 1.7) < (p[2] + R) * .95)) continue; L.push([x, y, R, f]); own.push([x, y, R, f]); } return own.sort((a, c) => a[1] - c[1]); };
  const draw = (own, r, g) => own.map(([x, y, R, f], i) => { const no = dark(x, y), P = no ? C.shaded : C.bloom, tilt = Math.atan(slope(x)) * .6, o = fill(ribbon([[x - R * .6, y + R * .4, .2], [x + R * .4, y + R * .5, R * .13], [x + R * 1.25, y + R * .34, .2]]), no ? C.s2 : C.o, .9); return o + (f ? flower(x, y, R, { ax: -.86 - r() * .25, ay: tilt + (r() - .5) * .5, rot: r() * 6.28, coupe: .14 + r() * .2, ton: r() * .3 - .15, g: i + g, w: .62, C: P }) : petal(x, y, R * 1.25, { ax: -.8 - r() * .3, ay: (r() - .5) * .6, rot: r() * 6.28, w: .6, C: P })); }).join('');
  const old = draw(sow(r, 5200, 235, [330, 870], [440, 236], .36), r, 500);
  return old + draw(sow(q, 5000, 120, [60, 1180], [680, 190], .42), q, 900);
};

// ── The whole knoll ──
const AREA = 'maskUnits="userSpaceOnUse" x="-100" y="300" width="1400" height="640"';
// the trunk's foot, opaque up to a little above the crest then fading: the tree's own picture, behind, takes over
const footOf = foot => `<linearGradient id="knoll-fade" gradientUnits="userSpaceOnUse" x1="1117" y1="424" x2="1109" y2="393"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="knoll-foot" ${AREA}><path d="M900 300H1300V940H900Z" fill="url(#knoll-fade)"/></mask><g mask="url(#knoll-foot)">${foot}</g>`;
const knoll = (night, foot) => { const C = night ? NIGHT : DAY, s = shade(C); return crestTufts(C) + turf(C) + s.ground + fill(s.blades, C.s) + s.holes + tufts(C) + fallen(C) + footOf(foot) + rootTufts(C); };
// everything drawn, in one colour
const flat = (svg, c) => svg.replace(/(fill|stroke)="#[0-9a-f]{3,6}"/g, `$1="${c}"`).replace(/ opacity="[\d.]+"/g, '');
const grassMask = foot => {
  const C = DAY, line = LINE.filter(p => p[0] < 1056), under = line.map(p => [p[0], p[1] + 7]).reverse();
  return `<mask id="grass-hidden" ${AREA}><path d="M-100 300H1300V940H-100Z" fill="#fff"/>${flat(fallen(C) + footOf(foot).replace(/id="knoll-|#knoll-/g, m => m.replace('knoll', 'grass')), '#000')}</mask><g mask="url(#grass-hidden)">${flat(crestTufts(C) + fill(path(top().edge.filter(p => p[0] < 1056).concat(under)), '#fff') + tufts(C), '#fff')}</g>${flat(rootTufts(C), '#fff')}`;
};

// ── The ground of the duel, by night: flat, seen from the side, the fighters' feet at y = 90 ──
// Its right edge meets its left one: heights are sums of whole waves, every blade has its place in a
// table read round and round, and what crosses an edge is drawn at the other one too.
const W = 1536, ROCK = { c: '#56619a', cj: '#a3b1e2', co: '#30326f', cn: '#201f54', t: '#150f38', cl: '#e2ebff' };
const ground = () => {
  const C = NIGHT, r = rnd(17), wave = (x, L) => L.reduce((s, [k, a, f]) => s + a * Math.sin(x / W * 6.28318 * k + f), 0);
  const round = (x, w, s) => s + (x < w ? `<g transform="translate(${W} 0)">${s}</g>` : '') + (x > W - w ? `<g transform="translate(${-W} 0)">${s}</g>` : '');
  // a line of blades all along: at(x) its height, h that of the blades
  const edge = (at, h, step = 3) => { const N = W / step, T = [...Array(N)].map(() => [.6 + r() * .7, .42 + r() * .35]), k = 3 + (r() * 3 | 0), f = r() * 6, o = []; for (let i = -12; i <= N + 12; i++) { const x = i * step, [a, b] = T[(i + N) % N], bunch = .5 + .5 * Math.sin(x / W * 6.28318 * k * 9 + f + 2.2 * Math.sin(x / W * 6.28318 * k + f)), e = h * (.2 + 1.1 * Math.pow(bunch, 2.2)) * a, q = e * b; o.push([x, at(x)], [x + q * .45 + step * .1, at(x) - e * .6], [x + q, at(x) - e], [x + q * .5 + step * .42, at(x) - e * .45]); } return o; };
  const sheet = (at, h, c) => fill(path(edge(at, h).concat([[W + 40, 310], [-40, 310]])), c);
  // a long lens of another tone, bristling above and under
  const lens = (x, y, l, e, h, c) => { const A = [], B = [], b = noise(x + y | 0); for (let i = 0; i <= 18; i++) { const t = i / 18, k = Math.pow(Math.sin(Math.PI * t), .6), X = x + (t - .5) * l, Y = y + (b(t * 5, 1) - .5) * e * .9; A.push([X, Y - e * .45 * k]); B.push([X + 5, Y + h * .35 + e * .55 * k]); } return round(((x % W) + W) % W, l / 2 + 20, fill(path(fringe(A, h, r, 3).concat(fringe(B, h * .7, r, 4).reverse())), c)); };
  const rows = (L, c) => L.map(([x, y, l, e, h]) => lens(x, y, l, e, h, c)).join('');
  let s = sheet(x => 80 + wave(x, [[2, 2, 1], [5, 1.4, 3]]), 30, '#223a6c') + sheet(x => 81 + wave(x, [[2, 2, 1], [5, 1.4, 3]]), 17, C.o) + sheet(x => 82 + wave(x, [[2, 1.6, 1], [5, 1.2, 3]]), 14, C.c);
  s += rows([[180, 104, 420, 12, 6], [700, 110, 560, 14, 7], [1230, 102, 460, 11, 6], [420, 132, 520, 18, 8], [1060, 138, 620, 20, 9]], C.m) + rows([[330, 88, 330, 6, 5], [860, 91, 420, 7, 5], [1400, 90, 300, 6, 5], [60, 118, 260, 8, 6], [610, 122, 300, 8, 7], [1290, 122, 330, 9, 7]], C.l) + rows([[640, 121, 110, 4, 7], [1290, 124, 90, 4, 7]], C.h);
  // the earth, trodden: bare patches along the line of the feet, the grass closing on their near side
  const bare = (x, y, l, e) => { const b = noise(x | 0), A = [], B = [], D = []; for (let i = 0; i <= 30; i++) { const t = i / 30, k = Math.pow(Math.sin(Math.PI * t), .55), X = x + (t - .5) * l, m = b(t * 9, 3) - .5; A.push([X, y - e * k * (.42 + m * .5)]); D.push([X, y - e * k * (.42 + m * .5) + 2.4 * Math.max(0, b(t * 14, 6) - .3)]); B.push([X + 4, y + e * k * (.5 + (b(t * 7, 8) - .5) * .6)]); } let peb = ''; for (let i = 0; i < l / 26; i++) { const u = r() - .5, X = x + u * l * .8, Y = y + (r() - .5) * e * .5, w = 1.6 + r() * 2.6; peb += ribbon([[X - w, Y, .3], [X, Y - .3, w * .42], [X + w, Y, .3]]); } let g = '', g2 = ''; for (let i = 1; i < B.length - 1; i++) for (let j = 0; j < 3; j++) { const X = B[i][0] + r() * l / 30, h = 4 + r() * 8; r() < .7 ? g += tuft(X, B[i][1] + 3 + r() * 2, h, 3, r, .9) : g2 += tuft(X, B[i][1] + 4, h * .8, 3, r, .8); } return round(((x % W) + W) % W, l / 2 + 20, fill(path(A.concat(B.slice().reverse())), '#5a5088') + fill(path(A.concat(D.slice().reverse())), '#3a3570') + fill(path(D.slice(4, 22).map((p, i) => [p[0], p[1] + 2]).concat(D.slice(6, 20).reverse().map((p, i) => [p[0] + 4, p[1] + e * .34]))), '#776ba4') + fill(peb, '#a097c8') + fill(g, C.m) + fill(g2, C.l)); };
  s += bare(330, 100, 450, 25) + bare(905, 101, 540, 27) + bare(1395, 99, 330, 21) + bare(650, 146, 200, 15);
  // moonlit bunches along the far edge
  for (let i = 0; i < 76; i++) { const x = r() * W, y = 84 + r() * 3, h = 7 + Math.pow(r(), 2) * 17; s += round(x, 40, fill(tuft(x, y, h, 4, r, 1), C.o) + fill(tuft(x - 1.4, y + 1, h * .72, 3, r, .8), C.h)); }
  // the near ground sinks into the shade
  s += sheet(x => 160 + wave(x, [[1, 7, 2], [3, 6, 0], [7, 3, 4]]), 13, C.o) + rows([[260, 178, 420, 14, 10], [980, 184, 480, 15, 10], [1420, 172, 300, 12, 9]], C.m);
  s += sheet(x => 206 + wave(x, [[1, 6, 4], [2, 7, 1], [5, 4, 2]]), 17, '#1f3561') + rows([[620, 222, 380, 14, 12], [1240, 228, 420, 15, 12]], '#27446f') + sheet(x => 252 + wave(x, [[1, 5, 0], [3, 6, 2], [4, 4, 5]]), 21, C.s);
  // stones, half sunk in the grass: [outline, lit top, shaded face, crack], three shapes, in half-sizes
  const SHAPES = [
    [[[-1, .3], [-.92, -.26, 1], [-.5, -.6, 1], [.05, -.76, 1], [.46, -1, 1], [.84, -.44, 1], [1, .3], [0, .5]], [[-1.1, -.3], [-.5, -.8], [.46, -1.2], [.3, -.52], [-.3, -.24], [-.84, 0]], [[.46, -1.1], [.3, -.52], [.44, 0], [.36, .6], [1.2, .6], [1.2, -1.1]], [[-.3, -.24], [-.2, .08], [-.36, .4]]],
    [[[-1, .34], [-.72, -.46, 1], [-.3, -1, 1], [.18, -.88, 1], [.42, -.36, 1], [.88, -.2, 1], [1, .34], [0, .5]], [[-.9, -.5], [-.3, -1.2], [.18, -.95], [.02, -.5], [-.42, -.3], [-.84, .12]], [[.18, -1], [.02, -.5], [.16, -.08], [.06, .6], [1.2, .6], [1.2, -.24], [.88, -.12], [.42, -.26]], [[-.42, -.3], [-.3, .02], [-.46, .4]]],
    [[[-1, .3], [-.8, -.4, 1], [-.4, -.84, 1], [.12, -1, 1], [.62, -.7, 1], [.94, -.12, 1], [1, .34], [0, .5]], [[-1.1, -.3], [-.4, -1.1], [.12, -1.1], [.22, -.52], [-.24, -.4], [-.6, .02]], [[.12, -1.1], [.22, -.52], [.06, -.1], [.18, .6], [1.2, .6], [1.2, -1.1]], [[.22, -.52], [.44, -.3], [.4, 0]]],
  ];
  const stone = (x, y, a, b, k) => {
    const [out, lit, dim, crack] = SHAPES[k], at = L => L.map(([u, v, c]) => [x + u * a, y + v * b, c]);
    let t = '', t2 = ''; for (let i = 0; i <= a / 3.4; i++) { const u = i / (a / 3.4) * 2 - 1, X = x + u * a * 1.08, Y = y + b * (.5 - .12 * u * u) + r() * 1.5; r() < .6 ? t += tuft(X, Y, 6 + b * .5 * r(), 4, r, 1) : t2 += tuft(X, Y + 1, 5 + b * .3 * r(), 3, r, .9); }
    return round(x, a + 60, fill(ribbon([[x - a * .9, y + b * .42, .5], [x + a * .7, y + b * .46, b * .24], [x + a * 1.9, y + b * .4, .6]]), y > 200 ? C.s2 : '#1d3560') + cel(closed(at(out), 4), { ...ROCK, jour: path(at(lit)), ombre: path(at(dim)), oo: 1, traits: [stroke(at(dim.slice(1, 4)), 1.4), stroke(at(crack), 1.4)], lis: 2, w: 1.9 }) + fill(t, y > 200 ? '#1f3561' : C.o) + fill(t2, y > 200 ? '#31517f' : C.l));
  };
  const rocks = [[1012, 114, 18, 10, 2], [206, 136, 32, 20, 1], [252, 143, 15, 8, 0], [1330, 170, 42, 22, 0], [742, 208, 40, 30, 2], [800, 220, 22, 11, 0], [560, 98, 9, 5, 1]];
  s += rocks.map(R => stone(...R)).join('');
  // tufts, blossoms and petals, larger towards us
  const free = (x, y, m) => !rocks.some(([a, b, w, h]) => Math.abs(x - a) < w + m && y > b - h - m && y < b + h + m * .4), put = [], A = [], near = (x, y, d) => put.some(p => Math.min(Math.abs(p[0] - x), W - Math.abs(p[0] - x)) ** 2 + ((p[1] - y) * 2.2) ** 2 < d * d);
  for (let i = 0; i < 3000 && put.length < 118; i++) { const x = r() * W, y = 92 + Math.pow(r(), 1.2) * 200; if (!free(x, y, 6) || near(x, y, 34 + (y - 90) * .2)) continue; put.push([x, y]); const h = 7 + (y - 90) * .1 + r() * 5, k = 4 + (r() * 4 | 0), z = 1 + (y - 90) * .004, [a, b] = y < 160 ? [C.o, C.h] : y < 206 ? ['#1f3a63', C.l] : y < 252 ? [C.s, '#3a6a90'] : [C.s2, '#31517f']; A.push([y, round(x, 60, fill(tuft(x, y, h, k, r, z * 1.15), a) + fill(tuft(x - 1.5, y + 1, h * .72, k - 2, r, z * .85), b))]); }
  const lying = []; for (let i = 0; i < 3000 && lying.length < 96; i++) { const x = r() * W, y = 96 + r() * 190, f = r() < .26, R = (f ? 7 : 4.6) + (y - 90) * .03 + r() * 2.4; if (!free(x, y, 8) || lying.some(p => Math.min(Math.abs(p[0] - x), W - Math.abs(p[0] - x)) < (p[2] + R) * 1.05 && Math.abs(p[1] - y) < (p[2] + R) * .6)) continue; lying.push([x, y, R]); const P = y > 215 ? C.shaded : C.bloom, o = fill(ribbon([[x - R * .6, y + R * .4, .2], [x + R * .4, y + R * .5, R * .13], [x + R * 1.25, y + R * .34, .2]]), y > 200 ? C.s2 : C.o, .9); A.push([y, round(x, 40, o + (f ? flower(x, y, R, { ax: -.92 - r() * .2, ay: (r() - .5) * .5, rot: r() * 6.28, coupe: .14 + r() * .2, ton: r() * .3 - .15, g: i + 1300, w: .7, C: P }) : petal(x, y, R * 1.25, { ax: -.85 - r() * .3, ay: (r() - .5) * .6, rot: r() * 6.28, w: .7, C: P })))]); }
  return s + A.sort((a, b) => a[0] - b[0]).map(p => p[1]).join('');
};

module.exports = { knoll, grassMask, ground, flat, crestY, blade, tuft, fringe, NIGHT, DAY };
