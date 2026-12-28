// Tick's own drawing tools: a liquid crystal display. One ink, no line, no shade: shapes that are inked, then wiped, in order.
//   const p = lcd('hat')            a piece; its calls are chained, each may be given a matrix (or `at(m)` once for those that follow)
//     .ink(d) .wipe(d)              fill: puts ink, takes it away. d: an SVG path (absolute or relative M L H V C S Q Z), or points
//     .draw(d, w) .slit(d, w)       the same, along a line of width w with round ends
//     .inlay(d, gap)                a segment set in the ink: a slit all round it, then its own ink
//   p.svg(), p.rect()               the piece, and the box it needs (from what is inked)
// The corners of every segment are etched: a little rounded, as on the glass (the filter ETCH, to be put once in the page: DEFS).
// Local frames: limb(p, q): x+ runs from the joint p to the joint q, y+ is on the side of the opponent when the limb hangs
//   (the thumb's side for a hand). So an arm is drawn as if it reached to the right, and a hand's shapes serve both hands.
const INK = '#171a1f', GAP = 6.5;
const ETCH = '<filter id="tk-etch" color-interpolation-filters="sRGB" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="2.1"/><feColorMatrix values="0 0 0 0 .0902  0 0 0 0 .102  0 0 0 0 .1216  0 0 0 7.4 -3.2"/></filter>';
// the same piece as a mask for the slits between pieces that cross (parts('mask')): the ink in white, a rim GAP wide round it in black, both opaque
// the pictures of the game: the ink, and round every piece a thin rim of the pale glass it is shown on. By night he stays readable, and an arm
// that crosses the chest is told from it
const PALE = [.86, .91, .74], LCD = `<filter id="tk-lcd" color-interpolation-filters="sRGB" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="2.1"/><feColorMatrix values="0 0 0 0 .0902  0 0 0 0 .102  0 0 0 0 .1216  0 0 0 7.4 -3.2" result="i"/><feMorphology operator="dilate" radius="3.4"/><feGaussianBlur stdDeviation="2.2"/><feColorMatrix values="0 0 0 0 ${PALE[0]}  0 0 0 0 ${PALE[1]}  0 0 0 0 ${PALE[2]}  0 0 0 12 -1.4" result="r"/><feMerge><feMergeNode in="r"/><feMergeNode in="i"/></feMerge></filter>`;
const RIM = '<filter id="tk-rim" color-interpolation-filters="sRGB" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="2.1"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 7.4 -3.2" result="i"/><feMorphology operator="dilate" radius="3"/><feGaussianBlur stdDeviation="2.5"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 14 -1.2" result="r"/><feMerge><feMergeNode in="r"/><feMergeNode in="i"/></feMerge></filter>';
const f1 = v => Math.round(v * 10) / 10, TAU = Math.PI * 2, lerp = (a, b, k) => a + (b - a) * k;
// matrices [a, b, c, d, e, f]: x' = ax + by + c, y' = dx + ey + f, as in the duel
const mul = (A, B) => [A[0] * B[0] + A[1] * B[3], A[0] * B[1] + A[1] * B[4], A[0] * B[2] + A[1] * B[5] + A[2], A[3] * B[0] + A[4] * B[3], A[3] * B[1] + A[4] * B[4], A[3] * B[2] + A[4] * B[5] + A[5]];
const tr = (x, y) => [1, 0, x, 0, 1, y], ro = a => [Math.cos(a), -Math.sin(a), 0, Math.sin(a), Math.cos(a), 0], sc = (a, b = a) => [a, 0, 0, 0, b, 0], on = (m, [x, y]) => [m[0] * x + m[1] * y + m[2], m[3] * x + m[4] * y + m[5]];
const turn = (deg, x = 0, y = 0) => mul(mul(tr(x, y), ro(deg * Math.PI / 180)), tr(-x, -y));
const limb = (p, q) => { const a = Math.atan2(q[1] - p[1], q[0] - p[0]); return mul(tr(p[0], p[1]), ro(a)); };
// ---------- a path as lists of points
const flat = d => {
  if (Array.isArray(d)) return typeof d[0][0] === 'number' ? [d] : d;
  const T = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g), out = []; let i = 0, c = '', x = 0, y = 0, sx = 0, sy = 0, hx = 0, hy = 0, P = null; const n = () => +T[i++];
  while (i < T.length) {
    if (/[a-zA-Z]/.test(T[i])) c = T[i++]; const C = c.toUpperCase(), r = c !== C, ox = r ? x : 0, oy = r ? y : 0;
    if (C === 'Z') { P.closed = true; x = sx; y = sy; hx = x; hy = y; continue; }
    if (C === 'M') { x = ox + n(); y = oy + n(); sx = hx = x; sy = hy = y; out.push(P = [[x, y]]); c = r ? 'l' : 'L'; continue; }
    if (P.closed) out.push(P = [[x, y]]);
    if (C === 'L' || C === 'H' || C === 'V') { if (C !== 'V') x = ox + n(); if (C !== 'H') y = oy + n(); P.push([x, y]); hx = x; hy = y; continue; }
    let a, b, e; if (C === 'C') { a = [ox + n(), oy + n()]; b = [ox + n(), oy + n()]; e = [ox + n(), oy + n()]; } else if (C === 'S') { a = [2 * x - hx, 2 * y - hy]; b = [ox + n(), oy + n()]; e = [ox + n(), oy + n()]; } else if (C === 'Q') { const q = [ox + n(), oy + n()]; e = [ox + n(), oy + n()]; a = [x + (q[0] - x) * 2 / 3, y + (q[1] - y) * 2 / 3]; b = [e[0] + (q[0] - e[0]) * 2 / 3, e[1] + (q[1] - e[1]) * 2 / 3]; } else throw new Error('path: ' + c);
    const k = Math.max(6, Math.min(40, Math.ceil((Math.hypot(a[0] - x, a[1] - y) + Math.hypot(b[0] - a[0], b[1] - a[1]) + Math.hypot(e[0] - b[0], e[1] - b[1])) / 7)));
    for (let j = 1; j <= k; j++) { const t = j / k, u = 1 - t; P.push([u * u * u * x + 3 * u * u * t * a[0] + 3 * u * t * t * b[0] + t * t * t * e[0], u * u * u * y + 3 * u * u * t * a[1] + 3 * u * t * t * b[1] + t * t * t * e[1]]); }
    hx = b[0]; hy = b[1]; [x, y] = e;
  } return out; };
const disc = (x, y, r, ry = r, a = 0) => { const k = Math.max(16, Math.min(90, Math.round(r * 1.2))), c = Math.cos(a), s = Math.sin(a); return [...Array(k)].map((_, i) => { const t = TAU * i / k, u = Math.cos(t) * r, v = Math.sin(t) * ry; return [x + c * u - s * v, y + s * u + c * v]; }); };
const arc = (x, y, r, a, b, ry = r) => { const k = Math.max(6, Math.ceil(Math.abs(b - a) * Math.PI / 180 * r / 6)); return [...Array(k + 1)].map((_, i) => { const t = (a + (b - a) * i / k) * Math.PI / 180; return [x + Math.cos(t) * r, y + Math.sin(t) * ry]; }); };
// a finger: round at both ends, thicker at one
const cap = (p, q, r, s = r) => { const d = Math.atan2(q[1] - p[1], q[0] - p[0]), l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, k = Math.acos(Math.max(-1, Math.min(1, (r - s) / l))), A = (c, R, a, b) => [...Array(15)].map((_, i) => { const t = d + a + (b - a) * i / 14; return [c[0] + Math.cos(t) * R, c[1] + Math.sin(t) * R]; }); return [...A(p, r, k, TAU - k), ...A(q, s, -k, k)]; };
// a line whose width changes: W, its half widths, spread along it
const blade = (d, W) => { const P = flat(d)[0], n = P.length - 1, L = [0]; for (let i = 1; i <= n; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const a = [], b = [];
  P.forEach((p, i) => { const u = L[i] / L[n] * (W.length - 1), j = Math.min(W.length - 2, Math.floor(u)), v = u - j, w = lerp(W[j], W[j + 1], v * v * (3 - 2 * v)), q = P[Math.min(n, i + 1)], o = P[Math.max(0, i - 1)], l = Math.hypot(q[0] - o[0], q[1] - o[1]) || 1, x = -(q[1] - o[1]) / l * w, y = (q[0] - o[0]) / l * w; a.push([p[0] + x, p[1] + y]); b.push([p[0] - x, p[1] - y]); }); return [...a, ...b.reverse()]; };
// a wheel: n teeth from r to R
const wheel = (x, y, r, R, n, a0 = 0, fill = .5) => { const o = []; for (let i = 0; i < n; i++) { const a = a0 + TAU * i / n, h = TAU / n * fill / 2; for (const [u, q] of [[-h * 1.35, r], [-h * .8, R], [h * .8, R], [h * 1.35, r]]) o.push([x + Math.cos(a + u) * q, y + Math.sin(a + u) * q]); const b = a + TAU / n / 2; o.push([x + Math.cos(b) * r, y + Math.sin(b) * r]); } return o; };
const star = (x, y, r, R, n, a0 = -Math.PI / 2, k = null) => [...Array(2 * n)].map((_, i) => { const a = a0 + Math.PI * i / n, q = i % 2 ? r : R * (k ? k[(i / 2) % k.length] : 1); return [x + Math.cos(a) * q, y + Math.sin(a) * q]; });
const each = (P, m) => (m ? P.map(L => Object.assign(L.map(p => on(m, p)), { closed: L.closed })) : P);
const say = P => P.map(L => 'M' + L.map(p => f1(p[0]) + ' ' + f1(p[1])).join('L')).join('');
let nb = 0;
const lcd = name => {
  let m = null, id = `tk${++nb}`, body = '', x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  const grow = (P, w) => { for (const L of P) for (const [x, y] of L) { x0 = Math.min(x0, x - w); y0 = Math.min(y0, y - w); x1 = Math.max(x1, x + w); y1 = Math.max(y1, y + w); } };
  const put = (d, w, c, k) => { const P = each(flat(d), k || m); if (c) grow(P, w / 2); const col = c ? '#fff' : '#000'; body += w ? `<path d="${say(P) + (P[0].closed ? 'Z' : '')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="${say(P)}Z" fill="${col}"/>`; return me; };
  const me = { name, at: k => { m = k; return me; }, ink: (d, k) => put(d, 0, 1, k), wipe: (d, k) => put(d, 0, 0, k), draw: (d, w, k) => put(d, w, 1, k), slit: (d, w = GAP, k) => put(d, w, 0, k),
    inlay: (d, gap = GAP, k) => { const P = flat(d).map(L => Object.assign([...L], { closed: true })); put(P, gap * 2, 0, k); put(P, 0, 0, k); return put(P, 0, 1, k); }, all: (L, f) => { L.forEach((q, i) => f(me, q, i)); return me; },
    rect: (pad = 10) => { const x = Math.floor(x0 - pad), y = Math.floor(y0 - pad); return [x, y, Math.ceil(x1 + pad) - x, Math.ceil(y1 + pad) - y]; },
    svg: mode => { const [x, y, w, h] = me.rect(14), b = `x="${x}" y="${y}" width="${w}" height="${h}"`; return `<mask id="${id}" maskUnits="userSpaceOnUse" ${b}>${body}</mask><g filter="url(#tk-${mode === 'mask' ? 'rim' : mode === 'lcd' ? 'lcd' : 'etch'})"><rect ${b} fill="${INK}" mask="url(#${id})"/></g>`; } };
  return me; };
module.exports = { INK, GAP, ETCH, RIM, LCD, TAU, lerp, mul, tr, ro, sc, on, turn, limb, flat, disc, arc, cap, blade, wheel, star, each, lcd };
