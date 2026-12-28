// The rōnin's ink painting (ronin-art.js): the brush, the water, the paper. Every stroke is built, bristle by bristle, from the
// line the hand follows; chance is seeded, so that the sheet is the same at each run.
//   brush(line, width, o): one stroke. line: [x, y, pressure]. It swells and thins with the pressure, its sides are rough, ink pools
//     where it starts and along its edges; from `dry` (0 to 1) on, the bristles open and give out one by one (kasure).
//     o: c ink, op, end 'point' | 'dry' | 'stop', start 'round' | 'point', side: 1 or -1: a brush loaded on one side only (that
//     side dark, water on the other; pale: what is left of the ink there), fade: how much paler at its end.
//   wash(shape, o): water with a little ink: soft inside, a darker uneven rim where it stopped (nijimi). g: [x1, y1, x2, y2, a, b]
//     goes from strength a to b.
//   leaf(shape, ink): the paper of a piece, its edge a little torn, and the ink on it, that stops just before the edge.
const I = require('./ink.js');
const { bruit, doux, souple, lisse, mix, sm, borne: clamp, chemin: path } = I;

// ---------- the colours of the painting: one black and its greys, one indigo, one vermilion, the paper
const INK = '#17151f', GREY = '#5d5a68', INDIGO = '#1c3792', DEEP = '#141f5c', RED = '#cb3420', PAPER = '#f4ecda';

let seed = 1, nb = 0;
const reset = () => { seed = 1; nb = 0; };
const next = () => { seed = seed * 48271 % 2147483647; return seed % 9973; }, dice = (g = next()) => { let a = g * 7919 % 2147483647 || 1; return () => (a = a * 48271 % 2147483647) / 2147483647; };
const id = k => 'su' + k + (++nb);

// the line walked at an even step: [{ x, y, k (pressure), nx, ny, s (0 to 1) }] and its length
const walk = (P, step = 4) => { const Q = P.length > 2 ? doux(P.map(p => [p[0], p[1], p[2] ?? 1]), 14) : [...Array(15)].map((_, i) => [0, 1, 2].map(j => mix(P[0][j] ?? 1, P[1][j] ?? 1, i / 14))), D = [0]; for (let i = 1; i < Q.length; i++) D.push(D[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]));
  const L = D[D.length - 1], N = Math.max(6, Math.ceil(L / step)), W = []; let j = 0;
  for (let i = 0; i <= N; i++) { const d = L * i / N; while (j < D.length - 2 && D[j + 1] < d) j++; const t = clamp((d - D[j]) / (D[j + 1] - D[j] || 1)); W.push({ x: mix(Q[j][0], Q[j + 1][0], t), y: mix(Q[j][1], Q[j + 1][1], t), k: mix(Q[j][2] ?? 1, Q[j + 1][2] ?? 1, t), s: i / N, d }); }
  W.forEach((p, i) => { const a = W[Math.max(0, i - 1)], b = W[Math.min(N, i + 1)], l = Math.hypot(b.x - a.x, b.y - a.y) || 1; p.nx = -(b.y - a.y) / l; p.ny = (b.x - a.x) / l; }); W.len = L; return W; };
// a band of the stroke between two places across it (-1 to 1), from i0 to i1; h: half its width at each step
const band = (W, h, v0, v1, i0 = 0, i1 = W.length - 1) => { const A = [], B = []; for (let i = i0; i <= i1; i++) { const p = W[i], a = (typeof v0 === 'function' ? v0(i) : v0) * h[i], b = (typeof v1 === 'function' ? v1(i) : v1) * h[i]; A.push([p.x + p.nx * a, p.y + p.ny * a]); B.push([p.x + p.nx * b, p.y + p.ny * b]); } return A.length < 2 ? '' : path(A.concat(B.reverse())); };

const F = (d, c, op = 1, x = '') => d ? `<path d="${d}" fill="${c}"${op < 1 ? ` opacity="${Math.round(op * 1000) / 1000}"` : ''}${x ? ' ' + x : ''}/>` : '';

const brush = (P, w, o = {}) => {
  const g = o.seed ?? next(), r = dice(g + 3), n = bruit(g % 997 + 1), W = walk(P, o.step || Math.max(2.4, Math.min(5, w * .16))), N = W.length - 1, L = W.len, end = o.end || 'point', c = o.c || INK, dry = o.dry ?? (end === 'dry' ? .45 : end === 'point' ? .8 : 1);
  // how hard the hand presses: the attack, the body, the way out
  const at = Math.min(w * .55, L * .3), out = o.out ?? (end === 'point' ? .42 : 0);
  const h = W.map(p => { let e = p.k; const a = clamp(p.d / at), z = L - p.d; if (o.start === 'point') e *= Math.pow(clamp(p.s / (o.in ?? .3)), .7) * .96 + .04; else e *= .3 + .7 * Math.sqrt(1 - (1 - a) * (1 - a)); if (end === 'point') e *= Math.pow(clamp((1 - p.s) / out), .8) * .97 + .03; if (end === 'stop') { const b = clamp(z / at); e *= .4 + .6 * Math.sqrt(1 - (1 - b) * (1 - b)); } return w / 2 * e * (.93 + .14 * n(p.d / 60, 9)); });
  // its sides are never clean: the paper's teeth, more on the side the brush leans away from
  const rough = Math.min(1.4, .25 + w * .016) * (o.rough ?? 1), edge = (z, k) => i => z * (1 + (n(W[i].d / 7, z * 7 + 20) - .5) * 2 * rough * k / Math.max(3, h[i]) + (n(W[i].d / 34, z * 5 + 40) - .5) * .12);
  const i0 = dry >= 1 ? N : Math.round(dry * N); let d = band(W, h, edge(-1, 1), edge(1, 1.5), 0, dry >= 1 ? N : Math.min(N, i0 + 1));
  if (dry < 1) { // the bristles: each has its own ink; full first, it thins, skips on the paper's teeth, then gives out
    const M = Math.round(clamp(w / (o.hair || 1.7), 5, 64)), lean = o.side || 0, span = Math.max(1, N - i0), late = o.late ?? .5;
    for (let b = 0; b < M; b++) { const v = -1 + 2 * (b + .5) / M, off = (r() - .5) * .9 / M, own = clamp(.62 * n(b * .31, 3) + .3 * r() + .12 + lean * v * .2), tw = (r() - .5) * .04, wet = i0 + span * late * own * (.5 + .5 * n(b * .17, 8)), fat = (.75 + .6 * r()) / M; let run = null;
      const at = i => clamp((i - wet) / Math.max(1, N - wet)), lay = z => { if (run !== null && z - run > 1) { const a = run, l = z - a, g = i => mix(1.7 / M, fat * (1 - .45 * at(i)), sm(0, .16, at(i))) * Math.min(1, a <= i0 ? 1 : .2 + (i - a) / 4, .1 + (z - i) / Math.min(12, l * .6)), m = i => v + off * at(i) * 2 + tw * Math.max(0, i - wet); d += band(W, h.map(q => Math.max(q, .5)), i => m(i) - g(i), i => m(i) + g(i), a, z); } run = null; };
      for (let i = Math.max(0, i0 - 2); i <= N; i++) { const t = at(i), ink = own * (o.ink ?? 1) + (n(W[i].d / 20, b * 1.9) - .5) * .6 * clamp(t * 5), on = t <= 0 || ink > .02 + .9 * Math.pow(t, o.give ?? .75); if (on && run === null) run = i; if (!on) lay(i); } lay(N); } }
  // the ink inside the stroke
  const k = id('b'), op = o.op ?? .97, a = W[0], z = W[N], fade = o.fade ?? (c === RED ? .06 : .16); let s = '';
  const G = `<linearGradient id="${k}g" gradientUnits="userSpaceOnUse" x1="${I.n(a.x)}" y1="${I.n(a.y)}" x2="${I.n(z.x)}" y2="${I.n(z.y)}"><stop offset="0" stop-color="${c}"/><stop offset=".35" stop-color="${c}" stop-opacity="${1 - fade * .45}"/><stop offset="1" stop-color="${c}" stop-opacity="${1 - fade}"/></linearGradient>`;
  if (o.side) { // water on one side, ink on the other
    const q = -o.side, J = o.steps || 7, pale = o.pale ?? .1, all = band(W, h.map(v => v * 1.06), -1.1, 1.1), blur = `filter="url(#suS${w > 70 ? 3 : w > 34 ? 2 : 1})"`; s = F(all, c, pale); let sum = ''; for (let j = 0; j < J; j++) { const v = mix(-.72, .82, Math.pow(j / (J - 1), .85)) , m = i => q * -1 * (v + (n(W[i].d / 46, j * 2 + 60) - .5) * .3); sum += F(o.side > 0 ? band(W, h, m, 1.12) : band(W, h, -1.12, m), `url(#${k}g)`, (o.grow ?? .24) * (.7 + .6 * j / J)); } s += `<g ${blur}>${sum}</g>`; s += F(o.side > 0 ? band(W, h, .86, 1.1) : band(W, h, -1.1, -.86), c, .35) + F(o.side > 0 ? band(W, h, -1.1, i => -1 + .1 * n(W[i].d / 20, 80)) : band(W, h, i => 1 - .1 * n(W[i].d / 20, 80), 1.1), c, .16); }
  else { s = F(band(W, h.map(v => v * 1.05 + .6), -1.1, 1.1), `url(#${k}g)`); if (w > 9) { // paler streaks where the water was, ink along its sides and where it was laid
      let st = ''; const Z = Math.max(2, Math.round(w / 11)); for (let j = 0; j < Z; j++) { const v = mix(-.7, .7, (j + .3 + .4 * r()) / Z), t = .05 + .07 * r(); st += band(W, h, i => v - t * n(W[i].d / 30, j + 90) + .1 * (n(W[i].d / 60, j + 50) - .5), i => v + t * n(W[i].d / 24, j + 70) + .1 * (n(W[i].d / 60, j + 50) - .5), Math.round(N * (.1 + .2 * r()))); } const m = Math.max(2, Math.round(N * Math.min(.3, w * 1.1 / L)));
      s = `<g opacity="${o.core ?? .98}">${s}</g>` + `<g filter="url(#suS1)">${F(st, PAPER, o.streak ?? .15)}${F(band(W, h, -1.12, i => -.86 + .1 * n(W[i].d / 26, 70)) + band(W, h, i => .86 - .1 * n(W[i].d / 26, 70), 1.12), c, .5)}</g>` + F(band(W, h, -1.1, 1.1, 0, m), c, .4, 'filter="url(#suS2)"'); } }
  return `<g filter="url(#${w > 16 ? 'suT' : 'suF'})"${op < 1 ? ` opacity="${op}"` : ''}>${G}<clipPath id="${k}"><path d="${d}"/></clipPath><g clip-path="url(#${k})">${s}</g></g>`;
};

// a thin sure line, with the point of the brush: no bristles, only its swelling
const line = (P, w, o = {}) => { const g = o.seed ?? next(), n = bruit(g % 997 + 1), W = walk(P, o.step || 2.4), a = o.a ?? .3, b = o.b ?? .05; return F(band(W, W.map(p => Math.max(.28, w / 2 * p.k * (a + (1 - a) * clamp(p.s / (o.in ?? .22))) * (b + (1 - b) * Math.pow(clamp((1 - p.s) / (o.out ?? .4)), .8)) * (.86 + .28 * n(p.d / 13)))), -1, 1), o.c || INK, o.op ?? .95); };

const shape = (P, k = 6) => path(P.raw ? P : souple(P, k));
const wash = (P, o = {}) => { const k = id('w'), c = o.c || INDIGO, d = typeof P === 'string' ? P : shape(P), f = o.f || 'suW'; let G = '', fill = c; if (o.g) { const [x1, y1, x2, y2, a, b, m] = o.g; fill = `url(#${k})`; G = `<linearGradient id="${k}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${c}" stop-opacity="${a}"/>${m != null ? `<stop offset=".5" stop-color="${c}" stop-opacity="${m}"/>` : ''}<stop offset="1" stop-color="${c}" stop-opacity="${b}"/></linearGradient>`; }
  return `<g filter="url(#${f})"${o.op != null && o.op < 1 ? ` opacity="${o.op}"` : ''}>${G}<path d="${d}" fill="${fill}"/></g>`; };

const clip = (svg, ...D) => { const k = id('c'); return `<clipPath id="${k}">${D.map(d => `<path d="${d}"/>`).join('')}</clipPath><g clip-path="url(#${k})">${svg}</g>`; };
// the same outline drawn in by d (a rough offset: enough for a rim)
const inset = (Q, d) => { const sg = I.aire(Q) > 0 ? 1 : -1, N = Q.length; return Q.map((p, i) => { const a = Q[(i - 1 + N) % N], c = Q[(i + 1) % N], l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; return [p[0] - sg * (c[1] - a[1]) / l * d, p[1] + sg * (c[0] - a[0]) / l * d]; }); };
const leaf = (P, ink = '', o = {}) => { const Q = P.raw ? P : souple(P, o.k || 6), d = path(Q); return `<path d="${d}" fill="${o.c || PAPER}" filter="url(#${o.f || 'suP'})"/>` + (ink ? clip(ink, path(inset(Q, o.rim ?? 1.6))) : ''); };
// ink alone, its rim of paper made round whatever is drawn: hair, cords
const rimmed = (svg, f = 'suR') => `<g filter="url(#${f})">${svg}</g>`;

// ---------- a blossom dabbed: five touches of the brush, each pressed then lifted, and a few points of ink in the middle
const blossom = (x, y, R, o = {}) => { const r = dice(o.seed ?? next()), rot = o.rot ?? r() * 6.28, e = o.e ?? 1, c = o.c || RED; let s = ''; for (let i = 0; i < 5; i++) { const a = rot + i * 1.2566 + (r() - .5) * .24, l = R * (.88 + r() * .26), f = (u, v) => [x + (Math.cos(a) * u - Math.sin(a) * v) * l * e, y + (Math.sin(a) * u + Math.cos(a) * v) * l], P = [[.16, 0], [.42, .28 + r() * .08], [.78, .36 + r() * .08], [1, .16], [.9, .01], [1.02, -.14], [.8, -.38], [.44, -.3]].map(q => f(...q)); s += `<path d="${path(souple(P, 4))}" fill="${c}" opacity="${.62 + r() * .3}"/>`; }
  let p = ''; if (!o.plain) for (let i = 0; i < 5; i++) { const a = rot + .6 + i * 1.2566; p += line([[x + Math.cos(a) * R * .06, y + Math.sin(a) * R * .06], [x + Math.cos(a) * R * .3 * e, y + Math.sin(a) * R * .3]], Math.max(1.3, R * .11), { c: o.ink || INK, b: .8, op: .85 }); }
  return `<g filter="url(#suD)" opacity="${o.op ?? .9}">${s}</g>` + p; };

// ---------- the material: how ink and water sit on washi
const defs = (() => { const f = (k, m, s) => `<filter id="${k}" x="${-m}%" y="${-m}%" width="${100 + 2 * m}%" height="${100 + 2 * m}%" color-interpolation-filters="sRGB">${s}</filter>`, noise = (q, o, g, n = 'n') => `<feTurbulence type="fractalNoise" baseFrequency="${q}" numOctaves="${o}" seed="${g}" result="${n}"/>`, push = (a, k, r, b = 'n') => `<feDisplacementMap in="${a}" in2="${b}" scale="${k}" xChannelSelector="R" yChannelSelector="G" result="${r}"/>`, blur = (a, k, r) => `<feGaussianBlur in="${a}" stdDeviation="${k}" result="${r}"/>`;
  // alpha kept where the grain of the paper is high: a: how much of it, b: from where
  const grain = (a, b, r, n) => `<feColorMatrix in="${n}" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 ${a} 0 ${b}" result="${r}"/>`, wash = (push1, soft, rim, k) => noise('.021 .019', 4, 5) + push('SourceGraphic', push1, 's0') + blur('s0', .8, 's') + blur('s0', soft, 'b') + noise('.0085 .0075', 2, 15, 'm') + noise('.62', 2, 8, 'g') + grain(1.5, .12, 'pool', 'm') + grain(.4, .8, 'tooth', 'g')
    + `<feComposite in="s" in2="pool" operator="arithmetic" k1=".5" k2=".45" result="in1"/><feComposite in="in1" in2="tooth" operator="in" result="body"/><feComposite in="s" in2="b" operator="arithmetic" k2="${rim}" k3="${-rim}" result="r0"/><feComposite in="r0" in2="n" operator="arithmetic" k1="1.1" k2=".5" result="r1"/><feColorMatrix in="r1" type="matrix" values="${k} 0 0 0 0 0 ${k} 0 0 0 0 0 ${k} 0 0 0 0 0 1.25 0" result="edge"/><feMerge><feMergeNode in="body"/><feMergeNode in="edge"/></feMerge>`;
  return [1, 2.6, 5].map((k, i) => f('suS' + (i + 1), 12, `<feGaussianBlur stdDeviation="${k}"/>`)).join('')
    + f('suT', 8, noise('.07 .075', 3, 11) + push('SourceGraphic', 3.4, 's') + noise('.62', 2, 4, 'g') + grain(2, .1, 'tooth', 'g') + `<feComposite in="s" in2="tooth" operator="arithmetic" k1=".1" k2=".93" result="body"/>` + '<feMerge><feMergeNode in="body"/></feMerge>')
    + f('suF', 20, noise('.16', 2, 11) + push('SourceGraphic', 2.2, 's'))
    + f('suW', 14, wash(20, 7, 1.15, .72)) + f('suV', 14, wash(9, 3.4, 1, .75)) + f('suD', 40, noise('.09', 2, 5) + push('SourceGraphic', 4, 's') + blur('s', 2.2, 'b') + `<feComposite in="s" in2="b" operator="arithmetic" k2=".7" k3="-.7" result="r"/><feColorMatrix in="s" type="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 .78 0" result="q"/><feMerge><feMergeNode in="q"/><feMergeNode in="r"/></feMerge>`)
    // the paper: its fibres, its edge
    + f('suP', 8, noise('.042', 4, 21) + push('SourceGraphic', 7, 's') + blur('s', .6, 'e') + noise('.035 .12', 3, 6, 'g') + `<feColorMatrix in="g" type="matrix" values="0 0 0 0 .52 0 0 0 0 .44 0 0 0 0 .36 0 0 0 .34 -.15" result="fib"/><feComposite in="fib" in2="e" operator="in" result="fi"/><feMerge><feMergeNode in="e"/><feMergeNode in="fi"/></feMerge>`)
    + f('suQ', 14, noise('.09', 2, 23) + push('SourceGraphic', 2, 's') + blur('s', .4, 'e'))
    + f('suR', 16, noise('.07', 2, 31) + `<feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="m"/>` + blur('m', 1.5, 'mb') + push('mb', 5, 'md') + `<feComponentTransfer in="md" result="a"><feFuncA type="linear" slope="2.6" intercept="-.5"/></feComponentTransfer><feFlood flood-color="${PAPER}"/><feComposite in2="a" operator="in" result="p"/><feMerge><feMergeNode in="p"/><feMergeNode in="SourceGraphic"/></feMerge>`); })();

// a blossom left bare in the indigo, its heart touched with vermilion
const bare = (x, y, R, o = {}) => blossom(x, y, R, { c: PAPER, op: 1, ink: RED, ...o });

module.exports = { bare, I, INK, GREY, INDIGO, DEEP, RED, PAPER, reset, F, brush, line, wash, leaf, clip, inset, rimmed, blossom, defs, path, souple, lisse, mix, sm, clamp };
