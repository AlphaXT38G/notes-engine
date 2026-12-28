// Tick in pixel art: the tools of his second skin (tick-art.js). Every piece is a small bitmap on ONE grid, that of the drawing: a game pixel is
// PX units, its corners on multiples of PX (not of the piece's own rectangle), so that two pieces side by side never disagree by half a pixel.
//   const b = bitmap(rect)
//     .map(i, j, rows)        pixels placed by hand: one letter a colour (INKS), '.' leaves what is there, '_' empties
//     .area(shape, paint)     a shape filled without antialiasing: a pixel belongs to it when half of it is covered. paint: a letter or (x, y, i, j) => letter
//     .limb(M, w, tone)       a part turned round an axis, lit across: see below
//     .edge(open)             the outline, drawn outside, in the dark of the colour it borders; none in the discs `open` (the joints)
//     .tidy()                 no pixel left alone among others
//   b.svg()                   the bitmap as a picture, enlarged without smoothing
// The light: he looks to the left, and it comes from the upper left, in his face (on the screen, when he looks to the right: from the upper right).
// His back has the moon's cold rim. In the frame of a limb that is the side of y+ (the thumb's side): an arm held out is then lit from above.
const K = require('./tick-kit.js'), zlib = require('node:zlib'), PX = 10;
// ---------- the palette: ramps from dark to light, the shadows drawn to violet, the lights to yellow
const INKS = {
  k: '#160d2b',                                                       // ink: a violet black
  a: '#20205f', b: '#2c3c94', c: '#456acc', d: '#86b4f4', e: '#dcf8ff', // midnight cloth, its satin, the moon's rim
  q: '#4b1236', r: '#902345', s: '#d83c48', t: '#ff8a68',             // burgundy, the bow tie, what is rosy
  u: '#6a3029', v: '#b5652c', w: '#f0ae3c', x: '#ffea8a',             // brass
  f: '#584a86', g: '#9f92c4', h: '#e6d6d0', i: '#fffbea',             // gloves and shirt
  l: '#a64c4a', m: '#e18c60', n: '#ffc690', o: '#ffe6bc',             // skin
  p: '#2e1338', j: '#71305a', y: '#cc7a62',                           // hair and moustache
  z: '#3a4270', Z: '#7387b6',                                         // iron, trousers
  U: '#66dcb6',                                                        // fish scales
};
// what outlines each colour on the side of the light (in the shade: ink)
const DARK = { a: 'k', b: 'a', c: 'a', d: 'b', e: 'b', q: 'k', r: 'q', s: 'q', t: 'r', u: 'k', v: 'u', w: 'u', x: 'u', f: 'k', g: 'f', h: 'f', i: 'f', l: 'q', m: 'l', n: 'l', o: 'l', p: 'k', j: 'k', y: 'p', z: 'k', Z: 'z', U: 'z', k: 'k' };
const inside = (L, x, y) => { let w = 0; for (const P of L) for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; if ((a[1] > y) !== (b[1] > y) && x < a[0] + (y - a[1]) / (b[1] - a[1]) * (b[0] - a[0])) w += b[1] > a[1] ? 1 : -1; } return w !== 0; };
const inv = m => { const d = m[0] * m[4] - m[1] * m[3], a = m[4] / d, b = -m[1] / d, c = -m[3] / d, e = m[0] / d; return [a, b, -(a * m[2] + b * m[5]), c, e, -(c * m[2] + e * m[5])]; };
// shapes: functions (x, y) => inside?
const shape = (d, m) => { if (typeof d === 'function') return d; const L = K.each(K.flat(d), m); return (x, y) => inside(L, x, y); };
const disc = (x, y, r) => (u, v) => (u - x) * (u - x) + (v - y) * (v - y) <= r * r;
const ring = (x, y, r, R) => (u, v) => { const q = Math.hypot(u - x, v - y); return q >= r && q <= R; };
const line = (d, w, m) => { const L = K.each(K.flat(d), m); return (x, y) => { for (const P of L) for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], q = dx * dx + dy * dy, t = q ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / q)) : 0; if (Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy) <= w / 2) return true; } return false; }; };
// half widths told at a few places along an axis: [[u, w], ...]
const width = W => u => { if (u <= W[0][0]) return W[0][1]; for (let i = 1; i < W.length; i++) if (u <= W[i][0]) { const k = (u - W[i - 1][0]) / (W[i][0] - W[i - 1][0]); return W[i - 1][1] + (W[i][1] - W[i - 1][1]) * k; } return W[W.length - 1][1]; };
// a PNG of indexed colours, 0 the empty one, with an empty pixel all round (Chrome softens the border of a picture)
const KEYS = Object.keys(INKS), CRC = [...Array(256)].map((_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
const chunk = (type, data) => { const b = Buffer.concat([Buffer.from(type), data]), o = Buffer.alloc(b.length + 8); let c = 0xffffffff; for (const v of b) c = CRC[(c ^ v) & 255] ^ (c >>> 8); o.writeUInt32BE(data.length, 0); b.copy(o, 4); o.writeUInt32BE((c ^ 0xffffffff) >>> 0, b.length + 4); return o; };
const png = (W, H, A) => { const head = Buffer.alloc(13), raw = Buffer.alloc((W + 3) * (H + 2)); head.writeUInt32BE(W + 2, 0); head.writeUInt32BE(H + 2, 4); head[8] = 8; head[9] = 3; A.forEach((c, n) => { raw[((n / W | 0) + 1) * (W + 3) + 2 + n % W] = c ? KEYS.indexOf(c) + 1 : 0; });
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('PLTE', Buffer.from('000000' + KEYS.map(k => INKS[k].slice(1)).join(''), 'hex')), chunk('tRNS', Buffer.from([0])), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]); };
const SUB = [1.25, 3.75, 6.25, 8.75];
const bitmap = rect => {
  const [X, Y, W_, H_] = rect, i0 = Math.ceil((X - 4) / PX), j0 = Math.ceil((Y - 4) / PX), i1 = Math.floor((X + W_ - 6) / PX), j1 = Math.floor((Y + H_ - 6) / PX), W = i1 - i0 + 1, H = j1 - j0 + 1, A = Array(W * H).fill('');
  const has = (i, j) => i >= i0 && j >= j0 && i <= i1 && j <= j1, get = (i, j) => has(i, j) ? A[(j - j0) * W + i - i0] : '', set = (i, j, c) => { if (has(i, j)) A[(j - j0) * W + i - i0] = c; };
  const each = f => { for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) f(i, j); }, cover = (s, i, j) => { let n = 0; for (const a of SUB) for (const b of SUB) if (s(i * PX + a, j * PX + b)) n++; return n >= 8; };
  const me = { i0, j0, i1, j1, W, H, rect, get, set, each, lost: 0,
    map: (i, j, rows) => { rows.forEach((s, y) => [...s].forEach((c, x) => { if (c === '.' || c === ' ') return; if (!INKS[c] && c !== '_') throw new Error('colour ' + c); if (!has(i + x, j + y)) me.lost++; set(i + x, j + y, c === '_' ? '' : c); })); return me; },
    area: (s, p, m) => { s = shape(s, m); const f = typeof p === 'function' ? p : () => p; each((i, j) => { if (cover(s, i, j)) { const c = f(i * PX + 5, j * PX + 5, i, j); if (c !== undefined && c !== '.') set(i, j, c === '_' ? '' : c); } }); return me; },
    // over what is already there only
    on: (s, p, m) => { const f = typeof p === 'function' ? p : () => p; return me.area(s, (x, y, i, j) => get(i, j) ? f(x, y, i, j) : '.', m); },
    // M: its frame; W: half widths along it (or [those of y+, those of y-]); tone(t, u, v): the letter, t from -1 (the moon's side) to 1 (the light's)
    limb: (M, w, tone) => { const I = inv(M), two = typeof w[0][0][0] === 'number', a = width(two ? w[0] : w), b = two ? width(w[1]) : a, u0 = (two ? w[0] : w)[0][0], u1 = (two ? w[0] : w)[(two ? w[0] : w).length - 1][0];
      return me.area((x, y) => { const [u, v] = K.on(I, [x, y]); return u >= u0 && u <= u1 && v <= a(u) && v >= -b(u); }, (x, y) => { const [u, v] = K.on(I, [x, y]); return tone(v > 0 ? v / a(u) : v / b(u), u, v); }); },
    edge: (open = [], o = {}) => { const add = []; each((i, j) => { if (get(i, j)) return; const n = [[0, 1], [1, 0], [-1, 0], [0, -1]].map(([a, b]) => get(i + a, j + b)); if (!n.some(Boolean)) return; const x = i * PX + 5, y = j * PX + 5; if (open.some(([a, b, r]) => Math.hypot(x - a, y - b) < r)) return;
      // lit when what it borders lies below it or to its right
      const lit = n[0] || n[1], c = n[0] || n[1] || n[2] || n[3]; add.push([i, j, o.ink || (lit && !(n[2] && !n[0]) ? DARK[c] : 'k')]); }); for (const [i, j, c] of add) set(i, j, c); return me; },
    tidy: (keep = '') => { for (let k = 0; k < 2; k++) { const put = []; each((i, j) => { const c = get(i, j); if (!c || keep.includes(c)) return; const n = []; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (a || b) n.push(get(i + a, j + b)); if (n.includes(c)) return; const f = [get(i - 1, j), get(i + 1, j), get(i, j - 1), get(i, j + 1)].filter(Boolean); if (!f.length) { put.push([i, j, '']); return; } const m = {}; for (const q of f) m[q] = (m[q] || 0) + 1; put.push([i, j, Object.keys(m).sort((p, q) => m[q] - m[p])[0]]); }); for (const [i, j, c] of put) set(i, j, c); } return me; },
    swap: S => { each((i, j) => { const c = get(i, j); if (S[c]) set(i, j, S[c]); }); return me; },
    text: () => { let s = ''; for (let j = j0; j <= j1; j++) { for (let i = i0; i <= i1; i++) s += get(i, j) || '.'; s += '\n'; } return s; },
    // a picture of W x H pixels, enlarged without smoothing (rectangles would not do: Chrome softens their edges, crispEdges or not)
    svg: () => `<image x="${(i0 - 1) * PX}" y="${(j0 - 1) * PX}" width="${(W + 2) * PX}" height="${(H + 2) * PX}" preserveAspectRatio="none" style="image-rendering:pixelated" href="data:image/png;base64,${png(W, H, A).toString('base64')}"/>` };
  return me; };
module.exports = { PX, INKS, DARK, bitmap, shape, disc, ring, line, width, inv, K };
