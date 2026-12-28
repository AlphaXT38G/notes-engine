// Tetsu's pens: what his drawings share, over ink.js. His night palette, and the pieces of a body that turns on its joints.
//   mass(P, M, o)   one piece in cel: flat, light, pattern, shadow, deep shadow, lines, moonlight (left), lanterns (right), ink.
//                   P: a smooth closed outline; a 3rd value 1 on a point: BARE, no ink and no light there (the round end of a joint)
//   limb(at, o)     the outline of a limb along its bone: two profiles and a round end at each joint
//   bone(A, B)      at: (u across, v along) -> the drawing. The bone points down in its own space: u- is its front (left), u+ its back
// Colours of a material: c flat, cj lit, co shadow, cn deep shadow, t ink, cl moon, fr lanterns, hi the brightest spot.
const I = require('./ink.js');
const { souple, lisse, doux, chemin: path, corps: ribbon, trait: stroke, F, mix, sm, borne: clamp, aire, bruit, langue, melange: blend, rnd } = I;
const INK = '#1a1138';
const m = (c, cj, co, cn, t, cl, fr, hi) => ({ c, cj, co, cn, t: t || INK, cl: cl || '#c6ccff', fr: fr || '#ffc46b', hi: hi || cj });
const NIGHT = {
  SK: m('#b07f84', '#dcaea2', '#744a70', '#47285a', '#24102f', '#dbe2ff', '#ffb56a', '#f7dccb'),      // skin, sunburnt
  HA: m('#8d90b4', '#ced4ee', '#54527f', '#34305c', INK, '#f2f6ff', '#ffc890', '#ffffff'),            // grey hair
  PA: m('#6e1b33', '#a5344a', '#3e0f2c', '#260a22', '#19081c', '#b9b4f0', '#ff9a52', '#c9525c'),      // trousers, dark red
  BA: m('#b9b0c6', '#ece6ee', '#76698f', '#4e436c', '#2a1c40', '#f6f8ff', '#ffc88c', '#ffffff'),      // bandages
  RO: m('#b89a78', '#ecd6a8', '#77597a', '#4b3558', '#2a1732', '#fbf3dc', '#ffc46b', '#fff4d2'),      // straw rope
  CO: m('#373150', '#5f598a', '#1f1a37', '#130f25', '#0c0818', '#97a0dc', '#e8935a', '#8a86ba'),      // the torn jacket
  LI: m('#8a4a35', '#c8743f', '#54283a', '#351830', '#1c0a1e', '#ffd9b0', '#ffb45c', '#eaa05c'),      // its lining
  SA: m('#a4532f', '#e08a44', '#63283a', '#3f1730', '#210c20', '#ffe0b8', '#ffc46b', '#ffc27a'),      // saffron: the headband
  FE: m('#565c80', '#a3acd0', '#2c2d50', '#191935', '#0d0a1e', '#eaf0ff', '#ffb86a', '#f4f8ff'),      // iron
  BE: m('#8a3428', '#d9713f', '#4d1a2c', '#2c0d22', '#170818', '#d3d6ff', '#ff9d52', '#ffe2b4'),      // prayer beads
  AU: m('#a87c46', '#f0cf86', '#654048', '#402838', '#23122a', '#fff6dc', '#ffc46b', '#fffbe6'),      // gold
  PP: m('#cfcbe4', '#f6f4ff', '#8a84b4', '#5f5890', '#2c2348', '#ffffff', '#ffd09a', '#ffffff'),      // paper
};
let nb = 0;
const uid = () => 'tt' + (++nb);
// shapes drawn in one path must turn the same way, or they cut holes in each other
const turned = P => aire(P) < 0 ? [...P].reverse() : P;
const sh = (P, k = 5) => path(turned(souple(P, k)));
const wedge = (P, w, o) => { const Q = langue(P, w, o).slice(1, -1).split('L').map(q => q.split(' ').map(Number)); return path(turned(Q)); };
const hush = a => Array.isArray(a) ? a.filter(Boolean).map(p => typeof p === 'string' ? p : typeof p[0][0] === 'number' ? sh(p) : wedge(...p)).join('') : a || '';
const normal = (P, i, sg) => { const L = P.length, a = P[(i - 1 + L) % L], c = P[(i + 1) % L], d = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; return [sg * (c[1] - a[1]) / d, -sg * (c[0] - a[0]) / d]; };
// runs of an outline between its bare parts
const runs = P => { const L = P.length, bare = i => P[(i + L) % L][2]; let s = 0; while (s < L && !bare(s)) s++; if (s === L) return [[...Array(L + 1)].map((_, i) => i % L)]; const out = []; let R = []; for (let k = 0; k <= L; k++) { const i = (s + k) % L; if (bare(i)) { if (R.length > 2) out.push(R); R = []; } else R.push(i); } if (R.length > 2) out.push(R); return out; };
// ink: full on the shadow's side (right, low), thin towards the moon; it tapers where a bare part begins
const ink = (P, w, o = {}) => { const lx = o.lx ?? .8, ly = o.ly ?? .6, sg = aire(P) > 0 ? 1 : -1, b = bruit(P.length % 97 + 5), all = runs(P), whole = all.length === 1 && all[0].length === P.length + 1; return all.map(R => ribbon(R.map((i, k) => { const [x, y] = normal(P, i, sg), e = whole ? 1 : Math.min(1, (k + 1) / 7, (R.length - k) / 7); return [P[i][0], P[i][1], w / 2 * mix(o.min ?? .5, 1, sm(-.7, .8, x * lx + y * ly)) * (.86 + .28 * b(k * .2)) * e]; }))).join(''); };
// light along the edge, inside it, where the edge looks at the light
const rim = (P, w, o = {}) => { const lx = o.lx ?? -.9, ly = o.ly ?? -.42, s0 = o.seuil ?? .3, sg = aire(P) > 0 ? 1 : -1, b = bruit(P.length % 89 + 3); let out = ''; for (const I_ of runs(P)) { let R = []; const end = () => { if (R.length > 3) { R[0][2] = R[R.length - 1][2] = .1; out += ribbon(R); } R = []; }; I_.forEach((i, k) => { const [x, y] = normal(P, i, sg), z = x * lx + y * ly, t = Math.min(1, k / 9, (I_.length - 1 - k) / 9), e = w / 2 * clamp((z - s0) / (1 - s0) * 1.5) * (.55 + .75 * b(k * .09)) * (I_.length > P.length ? 1 : t) * (o.fade ? o.fade(P[i]) : 1); if (e < .12 * w / 2) return end(); R.push([P[i][0] - x * (e + (o.dec ?? 1.6)), P[i][1] - y * (e + (o.dec ?? 1.6)), e]); }); end(); } return out; };
const mass = (P, M, o = {}) => { const id = uid(), d = path(P);
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">` + F(d, o.c || M.c) + (o.base || '') + F(hush(o.lit), M.cj, o.lo ?? 1) + F(hush(o.hi), M.hi, o.ho ?? .9) + (o.motif || '') + F(hush(o.shade), M.co, o.so ?? .92) + F(hush(o.deep), M.cn, o.do ?? .85) + (o.over || '')
    + F((o.lines || []).map(([l, w, q]) => stroke(l, w || 4, { a: .12, b: .04, ...q })).join(''), M.t) + F(rim(P, o.warm ?? 6, { lx: .92, ly: .3, seuil: .45, dec: 2, ...o.wo }), M.fr, .85) + F(rim(P, o.moon ?? 9, o.mo), M.cl) + (o.top || '') + '</g>' + (o.w === 0 ? '' : F(ink(P, o.w || 6, o.io), M.t)); };
// a closed outline from its points: 3rd value 1 a sharp corner, 2 the start of a bare part, 3 its end
const shape = (P, k = 6) => { let on = 0; const flags = P.map(p => { if (p[2] === 2) on = 1; const f = on; if (p[2] === 3) on = 0; return f; }); return souple(P.map(p => [p[0], p[1], p[2] ? 1 : 0]), k).map((p, i) => { const a = Math.floor(i / k); return flags[a] && P[a][2] !== 3 ? [...p, 1] : p; }); };
const bone = (A, B) => { const l = Math.hypot(B[0] - A[0], B[1] - A[1]), x = (B[0] - A[0]) / l, y = (B[1] - A[1]) / l, one = p => [A[0] + p[0] * y + p[1] * x, A[1] - p[0] * x + p[1] * y, ...p.slice(2)]; const at = P => typeof P[0] === 'number' ? one(P) : Array.isArray(P[0]) && typeof P[0][0] !== 'number' ? P.map(at) : P.map(one); at.len = l; at.turn = Math.atan2(-x, y); return at; };
// L, R: the two profiles from the first joint (v = 0) to the second (v = len); a, b: { r, ink } its round ends; quiet: [side, v0, v1] a stretch without ink
const limb = (at, { L, R, a, b, len, quiet = [] }) => { const arc = (cy, e, a0, a1) => [...Array(33)].map((_, i) => { const t = mix(a0, a1, i / 32), [ba, bh, bw] = e.bump || [0, 0, 1], z = Math.max(0, 1 - Math.abs(t - ba) / bw), r = e.r + bh * z * z * (3 - 2 * z); return [Math.cos(t) * r, cy + Math.sin(t) * r, e.ink || z > .12 ? 0 : 1]; }), hush = (s, p) => quiet.some(q => q[0] === s && p[1] >= q[1] && p[1] <= q[2]) ? 1 : 0;
  const l = lisse([[-a.r, 0], ...L, [-b.r, len]], 7).map(p => [...p, hush('L', p)]), r = lisse([[a.r, 0], ...R, [b.r, len]], 7).map(p => [...p, hush('R', p)]).reverse();
  return at([...arc(0, a, 0, -Math.PI), ...l.slice(1, -1), ...arc(len, b, Math.PI, 0), ...r.slice(1, -1)]); };
// a lock of hair along its spine [x, y, half width]: it leaves its root thin, swells, and ends in a point; the ink thins out with it.
// o: side (the shadow's: 1 right of the way down, -1 left), strands (lines inside, -1 to 1), lit, root (how much of the root has no ink, 0 to 1), leaf (0: a root as wide as it is told)
const lock = (P, M, o = {}) => { if (o.leaf !== 0) { const [a, b] = P; P = [[a[0], a[1], a[2] * .3], [mix(a[0], b[0], .34), mix(a[1], b[1], .34), mix(a[2], b[2], .3)], ...P.slice(1)]; }
  const Q = doux(P, 8), L = Q.length - 1, side = k => Q.map((p, i) => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(L, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] - (b[1] - a[1]) / d * p[2] * k, p[1] + (b[0] - a[0]) / d * p[2] * k]; });
  const band = (a, b, f = 0, t = 1) => { const c = q => q.slice(Math.round(L * f), Math.round(L * t) + 1); return path(turned(c(side(a)).concat(c(side(b)).reverse()))); }, s = o.side || 1, r = (o.root ?? .16) * L, w = (o.w ?? 5) / 2; let h = '';
  for (const k of o.strands || [.1]) h += ribbon(side(k).slice(Math.round(L * .12), Math.round(L * .86)).map((p, i, A) => [p[0], p[1], .3 + 1.35 * Math.sin(Math.PI * i / (A.length - 1))]));
  const A = side(-1), B = side(1), id = uid(), d = path(turned(A.concat([...B].reverse()))), sg = Math.sign(aire(A.concat([...B].reverse())));
  const pen = (S, g) => ribbon(S.map((p, i) => { const a = S[Math.max(0, i - 1)], b = S[Math.min(L, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = g * (b[1] - a[1]) / l, ny = -g * (b[0] - a[0]) / l; return [p[0], p[1], w * mix(.55, 1.1, sm(-.7, .8, nx * .8 + ny * .6)) * clamp((i - r) / 5 + .02) * clamp(.16 + Q[i][2] / 7)]; }));
  const glow = (S, g, lx, ly, W) => { const R = S.map((p, i) => { const a = S[Math.max(0, i - 1)], b = S[Math.min(L, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = g * (b[1] - a[1]) / l, ny = -g * (b[0] - a[0]) / l, e = W / 2 * clamp((nx * lx + ny * ly - .2) * 1.5) * clamp((i - r) / 6) * clamp((L - i) / 8); return [p[0] - nx * (e + 1.6), p[1] - ny * (e + 1.6), Math.max(.05, e)]; }); return ribbon(R); };
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">` + F(d, M.c) + F(band(-s * 1.05, -s * .3, .06, .9), M.cj, o.lit ?? 1) + F(band(s * .22, s * 1.1), M.co) + (o.deep ? F(band(s * .66, s * 1.1, 0, .8), M.cn, .8) : '') + F(h, M.t, .72) + (o.warm ? F(glow(A, sg, .92, .3, o.warm) + glow(B, -sg, .92, .3, o.warm), M.fr, .85) : '') + F(glow(A, sg, -.9, -.42, o.moon ?? 3) + glow(B, -sg, -.9, -.42, o.moon ?? 3), M.cl) + '</g>' + F(pen(A, sg) + pen(B, -sg), M.t); };
module.exports = { I, INK, NIGHT, m, uid, turned, sh, wedge, ink, rim, mass, shape, bone, limb, lock, blend, path, ribbon, stroke, F, mix, sm, clamp, souple, lisse, doux, rnd, bruit, langue };
