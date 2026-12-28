// The pens of the lantern: Goriki as a float of the Nebuta festival. Washi stretched over wires, lit from inside.
//   lamp(outline, dye, o): one form. From the inside out: the dye, the dyes that melt into it, the light of the bulbs, the panels
//   between the wires (each bright in its middle, deep at its edges), the red shade blown along the ink, the wires, what is painted
//   in wax (it stays pale), the ink, and the thick outline.
//     mesh: { dir: angle of the axis, or [A, B]; step: between two ribs; cols; bend: how round the ribs are }, or 0;
//     bulbs: [x, y, r, strength]; dye: [shape | [x, y, r], colour, blur, opacity]; ink: [points, width, { shade, wax, a, b }];
//     wax: [points, width, { a, b }]; pat: a drawing over the panels, under the ink; fade: ends without a line (goriki-kit.js); w: the outline;
//     join: [point, radius, colour]: the plain tone near a joint; glow: [x, y, r, colour, opacity]: light put back over the shade
//   Everything that glows is made of gradients told in the box of each panel: DEFS holds them, once for the sheet.
const K = require('./goriki-kit.js');
const { I, path, ribbon, doux, lisse, sm, mix, clamp, rnd, bruit, even, F, S: soft, bounds, shape, blend } = K, { aire, dedans } = I;
const SUMI = '#120818';
// a dye: the white heart of the light, the light, the colour, its edge, the bottom of a panel
const dye = (hot, lit, mid, low, deep) => ({ hot, lit, mid, low, deep });
const D = {
  SKIN: dye('#fffbe0', '#ffd88c', '#ff8440', '#dd2a20', '#6c0a42'),
  VERM: dye('#fff0a0', '#ff8a34', '#f62c14', '#bd0a22', '#5c0430'),
  YELLOW: dye('#fffdd8', '#ffec62', '#ffc01c', '#e8741a', '#7c2020'),
  BLUE: dye('#c4f4ff', '#4aa6ff', '#2050e4', '#1c1ea2', '#100a50'),
  GREEN: dye('#f0ffb4', '#74e472', '#12a862', '#066a62', '#06284a'),
  MAGENTA: dye('#ffd6ec', '#ff68b4', '#dc1c8a', '#8a0c78', '#3a0648'),
  PAPER: dye('#ffffff', '#fffdf2', '#f8faff', '#86baff', '#2c44c8'),
  ROPE: dye('#ffffff', '#fff6f2', '#ffdcea', '#e2479f', '#5e0a5a'),
  GOLD: dye('#fffcdc', '#ffe67c', '#f9ae1c', '#bc5e12', '#521a22'),
  IRON: dye('#a8b8ff', '#4a56ae', '#1d1e50', '#12112f', '#080616'),
  BONE: dye('#ffffff', '#fffdf0', '#fff0c4', '#f2b458', '#b0483c'),
};
let nb = 0, G = 1;
const id = () => 'ga' + (++nb), name = M => Object.keys(D).find(k => D[k] === M);
const BLUR = [3, 6, 10, 16, 26, 42], near = b => BLUR.reduce((a, q) => Math.abs(q - b) < Math.abs(a - b) ? q : a), haze = b => ` filter="url(#gaB${near(b)})"`;
const DEFS = BLUR.map(b => `<filter id="gaB${b}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${b}"/></filter>`).join('')
  // the paper: long fibres, and clouds where it is thicker
  + '<filter id="gaP" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise"  baseFrequency=".035 .06" numOctaves="4" seed="7" result="a"/><feColorMatrix in="a" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0 1" result="z"/><feColorMatrix in="a" values="1.5 0 0 0 -.25  1.5 0 0 0 -.25  1.5 0 0 0 -.25  0 0 0 0 1" result="f"/><feComposite in="SourceGraphic" in2="f" operator="arithmetic" k1=".22" k2=".9" k3="0" k4="0" result="p"/><feComposite in="p" in2="SourceAlpha" operator="in"/></filter>'
  + Object.entries(D).map(([n, M]) => `<radialGradient id="gaL${n}"><stop offset="0" stop-color="${M.hot}"/><stop offset=".3" stop-color="${M.hot}" stop-opacity=".82"/><stop offset=".62" stop-color="${M.lit}" stop-opacity=".5"/><stop offset="1" stop-color="${M.lit}" stop-opacity="0"/></radialGradient>`
    + `<radialGradient id="gaC${n}" r=".62"><stop offset="0" stop-color="${M.hot}" stop-opacity=".95"/><stop offset=".42" stop-color="${M.lit}" stop-opacity=".62"/><stop offset="1" stop-color="${M.lit}" stop-opacity="0"/></radialGradient>`
    + `<radialGradient id="gaE${n}" r=".72"><stop offset=".5" stop-color="${M.low}" stop-opacity="0"/><stop offset=".78" stop-color="${M.low}" stop-opacity=".5"/><stop offset="1" stop-color="${M.deep}" stop-opacity=".85"/></radialGradient>`).join('');

// ---------- lines
// how much of a line is left near an end that goes under another piece
const fader = fade => !fade || !fade.length ? () => 1 : (x, y) => { let k = 1; for (const f of fade) { const l = Math.hypot(f.d[0], f.d[1]), dx = x - f.p[0], dy = y - f.p[1]; if (Math.hypot(dx, dy) < f.r * (f.reach || 1.35)) k = Math.min(k, sm(f.from ?? 0, f.to ?? .55, (dx * f.d[0] + dy * f.d[1]) / l / f.r)); } return k; };
const runs = (P, width, off = () => 0) => { let out = '', R = []; const L = P.length, sg = aire(P) > 0 ? 1 : -1, end = () => { if (R.length > 2) out += ribbon(R); R = []; };
  for (let i = 0; i <= L; i++) { const p = P[i % L], a = P[(i - 1 + L) % L], c = P[(i + 1) % L], d = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, x = sg * (c[1] - a[1]) / d, y = -sg * (c[0] - a[0]) / d, w = width(p, x, y, i); if (w < .35) { end(); continue; } const o = off(p, x, y, i); R.push([p[0] - x * o, p[1] - y * o, w]); } end(); return out; };
// a stroke of the big brush: it lands round, swells, leaves in a point
const sumi = (P, w, o = {}) => { const Q = doux(P.map(p => [p[0], p[1], p[2] ?? 1]), 8), L = Q.length - 1, b = bruit(++G % 991), a = o.a ?? .3, e = o.b ?? .02, belly = o.belly ?? .34; return ribbon(Q.map((p, i) => { const t = i / L, k = t < belly ? mix(a, 1, sm(0, belly, t)) : mix(e, 1, Math.pow(1 - (t - belly) / (1 - belly), .75)); return [p[0], p[1], Math.max(.3, w / 2 * k * (p[2] || 1) * (.86 + .28 * b(i * .22)))]; })); };
const even2 = K.even2, thread = (P, w) => ribbon(lisse(P, 6).map(p => [...p, w / 2]));

// ---------- the wires: ribs across the form, seams along it
const mesh = (P, o = {}) => { const r = rnd(o.seed || 5), B = bounds(P);
  let a = o.dir; if (Array.isArray(a)) a = Math.atan2(a[1][1] - a[0][1], a[1][0] - a[0][0]);
  if (a === undefined) { let x = 0, y = 0; P.forEach(p => { x += p[0]; y += p[1]; }); x /= P.length; y /= P.length; let u = 0, v = 0, w = 0; P.forEach(p => { u += (p[0] - x) ** 2; v += (p[1] - y) ** 2; w += (p[0] - x) * (p[1] - y); }); a = .5 * Math.atan2(2 * w, u - v); }
  const c = Math.cos(a), s = Math.sin(a), T = P.map(p => p[0] * c + p[1] * s), t0 = Math.min(...T), t1 = Math.max(...T), n = Math.max(1, Math.round((t1 - t0) / (o.step || 80))), h = (t1 - t0) / n;
  const span = t => { t = clamp(t, t0 + h * .12, t1 - h * .12); let lo = 1e9, hi = -1e9; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const p = P[i], q = P[j], tp = p[0] * c + p[1] * s, tq = q[0] * c + q[1] * s; if ((tp > t) === (tq > t)) continue; const k = (t - tp) / (tq - tp), v = -mix(p[0], q[0], k) * s + mix(p[1], q[1], k) * c; lo = Math.min(lo, v); hi = Math.max(hi, v); } return [lo, hi]; };
  const bend = o.bend ?? .16, rows = [], cols = o.cols || 3, seams = o.seams || [...Array(cols + 1)].map((_, j) => j / cols + (j && j < cols ? (r() - .5) * .07 : 0)), jit = []; for (let i = -1; i <= n + 1; i++) jit.push(i <= 0 || i >= n ? 0 : (r() - .5) * h * .22);
  const at = (i, v) => { const t = t0 + i * h + (jit[Math.round(i) + 1] || 0), [lo, hi] = span(t), w = hi - lo, q = t + bend * w * (1 - (2 * v - 1) ** 2) - bend * w * .5, y = mix(lo - 3, hi + 3, v); return [q * c - y * s, q * s + y * c]; };
  const cells = [], ribs = [], long = []; const E = bend * 1.2 > .1 ? 1 : 0;
  for (let i = -1; i <= n + 1; i++) { ribs.push([...Array(13)].map((_, k) => at(i, k / 12))); if (i > n) break; for (let j = 0; j < seams.length - 1; j++) { const A = seams[j], Z = seams[j + 1], q = [0, .25, .5, .75, 1]; cells.push([...q.map(k => at(i, mix(A, Z, k))), ...q.map(k => at(i + 1, mix(Z, A, k)))]); } }
  for (let j = 1; j < seams.length - 1; j++) long.push([...Array(n + 3)].map((_, i) => at(i - 1, seams[j])));
  return { cells, ribs: ribs.slice(1, -1).slice(E ? 0 : 1, E ? undefined : -1), long }; };

// the same along a bent line [x, y, half width]: horns, locks, tails
const along = (S, o = {}) => { const Q = even3(doux(S, 10)), L = Q.length - 1, len = Q.reduce((a, p, i) => i ? a + Math.hypot(p[0] - Q[i - 1][0], p[1] - Q[i - 1][1]) : 0, 0), n = Math.max(1, Math.round(len / (o.step || 50))), cols = o.cols || 2, bend = o.bend ?? .35;
  const at = (t, v) => { const i = clamp(t * L, 0, L), a = Math.floor(clamp(i, 0, L - 1)), k = i - a, p = Q[a], q = Q[a + 1], d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, w = mix(p[2], q[2], k) + 2, x = (q[0] - p[0]) / d, y = (q[1] - p[1]) / d, e = bend * w * (1 - v * v) - bend * w * .5; return [mix(p[0], q[0], k) - y * w * v + x * e, mix(p[1], q[1], k) + x * w * v + y * e]; };
  const cells = [], ribs = [], long = [], V = [...Array(cols + 1)].map((_, j) => j / cols * 2 - 1), H = i => clamp(i / n, 0, 1);
  for (let i = 0; i < n; i++) { if (i) ribs.push([-1, -.6, -.2, .2, .6, 1].map(v => at(H(i), v))); for (let j = 0; j < cols; j++) { const q = [0, .33, .66, 1]; cells.push([...q.map(k => at(H(i), mix(V[j], V[j + 1], k))), ...q.map(k => at(H(i + 1), mix(V[j + 1], V[j], k)))]); } }
  for (let j = 1; j < cols; j++) long.push([...Array(n * 2 + 1)].map((_, i) => at(i / n / 2, V[j]))); return { cells, ribs, long }; };
const even3 = P => { const Q = [P[0]]; let acc = 0; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6; let t = 4 - acc; while (t <= l) { Q.push([mix(a[0], b[0], t / l), mix(a[1], b[1], t / l), mix(a[2], b[2], t / l)]); t += 4; } acc = l - (t - 4); } return Q.length > 3 ? Q : P; };
// the outline of such a line: both its sides
const sides = (S, k = 10) => { const Q = doux(S, k), L = Q.length - 1, one = v => Q.map((p, i) => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(L, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] - (b[1] - a[1]) / d * p[2] * v, p[1] + (b[0] - a[0]) / d * p[2] * v]; }); return { one, sil: one(1).concat(one(-1).reverse()), at: (t, v) => one(v)[Math.round(clamp(t) * L)] }; };

// ---------- the form
const lamp = (P0, M, o = {}) => {
  const P = o.raw ? P0 : soft(P0, o.k || 6), d = path(P), I0 = id(), B = bounds(P), W = B[2] - B[0], H = B[3] - B[1], N = name(M), sz = o.mesh && o.mesh.spine ? 2.4 * Math.max(...o.mesh.spine.map(p => p[2])) : Math.min(W, H), z = clamp(sz / 260, .16, 1) * (o.z || 1), E4 = even(P, sz < 80 ? 2 : 4), fk = fader(o.fade), bn = bruit(++G % 991), r = rnd(nb);
  const bulbs = o.bulbs || (W > H * 1.7 || H > W * 1.7 ? [.3, .7].map(t => W > H ? [B[0] + W * t, B[1] + H * .46, H * .72] : [B[0] + W * .46, B[1] + H * t, W * .72]) : [[B[0] + W * .46, B[1] + H * .44, sz * .66]]);
  const near = (x, y) => bulbs.reduce((m, b) => Math.max(m, (b[3] ?? 1) * clamp(1.12 - Math.hypot(x - b[0], y - b[1]) / b[2] / 1.25)), 0);
  const put = (q, c, b, op = 1) => { const a = Array.isArray(q) && typeof q[0] === 'number'; return a ? `<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}" fill="${c}" opacity="${op}"${b ? haze(b) : ''}/>` : `<path d="${shape(q)}" fill="${c}" opacity="${op}"${b ? haze(b) : ''}/>`; };
  let h = `<clipPath id="${I0}"><path d="${d}"/></clipPath><g clip-path="url(#${I0})">` + F(d, o.c || M.mid) + (o.dye || []).map(q => put(...q)).join('')
    + bulbs.map(b => `<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}" fill="url(#gaL${N})" opacity="${b[3] ?? 1}"/>`).join('');
  const Q = o.mesh === 0 ? null : o.mesh && o.mesh.spine ? along(o.mesh.spine, o.mesh) : mesh(P, o.mesh || {});
  if (Q) { const inside = dedans(P); let glow = '', edge = ''; for (const c of Q.cells) { let x = 0, y = 0; c.forEach(p => { x += p[0] / c.length; y += p[1] / c.length; }); const k = near(x, y), f = fk(x, y), q = path(c); glow += `<path d="${q}" fill="url(#gaC${N})" opacity="${(clamp(.16 + .78 * k + (r() - .5) * .22) * (.35 + .65 * f)).toFixed(2)}"/>`; edge += `<path d="${q}" fill="url(#gaE${N})" opacity="${(clamp(.98 - .5 * k) * (.25 + .75 * f) * (o.edge ?? 1)).toFixed(2)}"/>`; } h += glow + edge; }
  // the dark that gathers where the form turns away
  const turn = (w, c, b, op) => F(runs(E4, p => w / 2 * fk(p[0], p[1])), c, op, haze(b)); 
  h += (o.turn === 0 ? '' : turn(86 * z * (o.turn || 1), M.low, 16 * z, .85) + turn(40 * z * (o.turn || 1), M.deep, 8 * z, .8));
  // the shade blown along the ink, on one side of it
  const ink = o.ink || [], blown = (o.shade || []).map(q => put(q[0], q[1] || M.low, q[2] ?? 16, q[3] ?? .8)).join('') + ink.map(([L, w, q = {}]) => { const s = (q.shade ?? 1) * (o.blow ?? 1); if (!s) return ''; const g = Math.abs(s), e = s > 0 ? 1 : -1, off = lisse(L, 6), O = off.map((p, i) => { const a = off[Math.max(0, i - 1)], b = off[Math.min(off.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, t = i / (off.length - 1), v = w * 1.9 * g * Math.sin(Math.PI * clamp(.12 + t * .84)); return [p[0] - (b[1] - a[1]) / l * v * e, p[1] + (b[0] - a[0]) / l * v * e, v + 1]; }); return F(ribbon(O), q.c || M.low, .9, haze(Math.max(3, w * .8 * g))); }).join('');
  // near a joint, the same tone on both pieces: nothing shows where one leaves the other
  h += blown + (o.join || []).map(q => joint(...q)).join('') + (o.glow || []).map(([x, y, q, c, op]) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${c || M.lit}" opacity="${op ?? .9}"${haze(q * .4)}/>`).join('');
  if (Q) { const all = Q.ribs.map(q => thread(q, 5 * Math.max(.55, z))).join('') + Q.long.map(q => thread(q, 5 * Math.max(.55, z))).join(''), thin = Q.ribs.map(q => thread(q, 2.5 * Math.max(.7, z))).join('') + Q.long.map(q => thread(q, 2.5 * Math.max(.7, z))).join(''), wk = o.wire ?? 1; h += F(all, M.low, .55 * wk, haze(3)) + F(thin, M.deep, .72 * wk); }
  h += o.pat || '';
  // wax: a pale line beside the ink, and what is drawn with it alone
  const waxed = (o.wax || []).map(([L, w, q = {}]) => sumi(L, w, { a: .5, b: .2, belly: .5, ...q })).join('') + ink.map(([L, w, q = {}]) => { const s = q.wax ?? 1; if (!s) return ''; const off = lisse(L, 6), n = off.length - 1, v = -(w * .5 + 3.2 * Math.max(.6, z)) * Math.sign(q.shade || 1) * s; return ribbon(off.slice(Math.round(n * .06), Math.round(n * .8) + 1).map((p, i, A) => { const j = i + Math.round(n * .06), a = off[Math.max(0, j - 1)], b = off[Math.min(n, j + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] - (b[1] - a[1]) / l * v, p[1] + (b[0] - a[0]) / l * v, 1.9 * Math.max(.6, z) * Math.sin(Math.PI * clamp(.1 + i / A.length * .86)) + .2]; })); }).join('');
  if (waxed) h += F(waxed, o.waxc || M.hot, .3, haze(3)) + F(waxed, o.waxc || M.hot, .95);
  const w = o.w ?? 14;
  // a line of wax inside the outline, broken: the light that comes out along the wire
  if (w && o.rim !== 0) h += F(runs(E4, (p, x, y, i) => { const k = sm(.35, .75, bn(i * .035)); return 2.4 * Math.max(.6, z) * k * fk(p[0], p[1]) * (o.rim || 1); }, () => w * .55 + 5 * Math.max(.5, z)), o.waxc || M.hot, .85);
  h += F(ink.map(([L, q, e]) => sumi(L, q, e)).join(''), SUMI) + (o.in || '') + '</g>';
  // the outline: heavy under and on the right, thinner towards the top left, and never even
  const b2 = bruit(++G % 991); return h + (w ? F(runs(E4, (p, x, y, i) => w / 2 * mix(.62, 1.2, sm(-.8, .8, x * .5 + y * .7)) * (.72 + .56 * b2(i * .045)) * fk(p[0], p[1])), SUMI) : '') + (o.top || ''); };
// small things: a bead of light, without wires
const bead = (P, M, o = {}) => lamp(P, M, { mesh: 0, w: 7, rim: 0, ...o });
const joint = (p, r, c, op = .95) => `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${c}" opacity="${op}"${haze(16)}/>`;
const paper = svg => `<g filter="url(#gaP)">${svg}</g>`;
// a curl: the ornament of ink of the festival, a line that rolls up on itself. s: the side it turns to
const curl = (x, y, r, a = 0, s = 1, turns = 1.35) => [...Array(17)].map((_, i) => { const t = i / 16, q = a + s * t * turns * 6.283, R = r * Math.pow(1 - t * .86, 1.15); return [x + Math.cos(q) * R, y + Math.sin(q) * R]; });
module.exports = { ...K, K, D, SUMI, DEFS, id, haze, lamp, bead, sumi, mesh, runs, fader, joint, paper, curl, thread, sides };
