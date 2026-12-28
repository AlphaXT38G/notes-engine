// The pens of Fuchi's own art: an indigo woodblock print. Three blues and the bare paper, a key block of deep indigo; the colour blocks
// laid a hair beside it, so that a thread of paper shows on the side of the moon; the grain of the plank in every flat of blue; the dark
// wiped down one side of the block; shadows cut in fine parallel lines; on his shell, the waves of the old pattern books.
// Same names as fuchi-kit.js, so the same shapes. defs(): the plank, the lines and the wiped blues, once for the sheet.
const K = require('./fuchi-kit.js');
const { F, path, flat, outline, line, ink, ribbon, stroke, mix, clamp, sm, rnd } = K,
  PI = Math.PI;
const PAPER = '#f3ead4',
  WHITE = '#fffaec',
  B1 = '#b3cfe0',
  B2 = '#5c94c0',
  B3 = '#24508f',
  INK = '#101d48';
// c, cj (light), co (shade), cn (depth), cl (what shines); dip: the block is wiped darker at the bottom, with that blue; cut: its shadows
// are lines, not a flat
const m = (c, cj, co, cn, cl = PAPER, o = {}) => ({ c, cj, co, cn, cl, fr: PAPER, t: INK, ...o });
const M = {
  GREEN: m(B2, B1, B3, INK, PAPER, { dip: 'B' }),
  FAR: m(B3, B2, '#1b3f78', INK, B1, { dip: 'C' }),
  PALE: m(PAPER, WHITE, B1, B2, WHITE, { cut: 'P', dip: 'A' }),
  WEB: m(B1, PAPER, B2, B3, PAPER),
  SHELL: m(B3, B2, '#1b3f78', INK, PAPER, { rib: B3 }),
  RIM: m(B1, PAPER, B2, B3, WHITE, { cut: 'P' }),
  MOSS: m(B1, PAPER, B2, B3, WHITE),
  WEED: m(B3, B2, '#1b3f78', INK, B1),
  HAIR: m(INK, B3, INK, INK, B1),
  BEAK: m(B3, B1, '#1b3f78', INK, PAPER),
  CLAW: m(B3, B1, INK, INK, PAPER),
  BONE: m(PAPER, WHITE, B1, B2, WHITE, { cut: 'P' }),
  WATER: m(B2, B1, B3, '#1b3f78', PAPER, { dip: 'B' }),
  STRAW: m(PAPER, WHITE, B1, B2, WHITE),
  PAPER: m(WHITE, WHITE, B1, B2, WHITE),
  NET: m(B1, PAPER, B2, B3, WHITE),
  STONE: m(B2, B1, B3, INK, PAPER, { dip: 'B' }),
  GOURD: m(B1, PAPER, B2, B3, WHITE, { cut: 'D' }),
  CORD: m(B3, B2, INK, INK, PAPER),
  WOOD: m(B2, B1, B3, INK, PAPER),
  FLESH: m(B2, B1, B3, INK, PAPER),
  SNAIL: m(PAPER, WHITE, B1, B2, WHITE),
  SLUG: m(B1, PAPER, B2, B3, WHITE),
  FEATHER: m(B1, PAPER, B2, B3, WHITE),
  FOAM: m(PAPER, WHITE, B1, B2, WHITE, { cut: 'P' })
};
const EYE = { iris: WHITE, hot: PAPER, low: B1, pit: INK, glow: PAPER, moon: PAPER };

// ---------- a piece: paper, then the colour blocks a little to the right and down, the grain of the plank, the key block
const SLIP = 'translate(2.6 1.7)',
  blue = c => c !== PAPER && c !== WHITE;
let nb = 0;
const J = a => (Array.isArray(a) ? a : a ? [a] : []);
const piece = (L, S, o = {}) => {
  const O = L.P ? L : outline(L),
    d = path(O.P),
    id = 'fa' + ++nb,
    shape = s => (typeof s === 'string' ? s : flat(s)),
    all = (k, c, op) =>
      J(o[k])
        .map(s => F(shape(s), c, op))
        .join(''),
    cutIn = k =>
      S.cut
        ? J(o[k])
            .map(s => F(shape(s), `url(#fu${S.cut}${k === 'deep' ? 2 : 1})`))
            .join('')
        : '',
    // a shape inside another piece is printed with it
    inner = o.w === 0,
    big = !inner && o.moon !== 0;
  const flats =
    F(d, S.c) +
    (S.dip && !inner ? F(d, `url(#fuDip${S.dip})`) : '') +
    (o.under || '') +
    all('lit', S.cj) +
    // the lines of the shadow go past the edge of its flat, as the knife does
    all('shade', S.co, S.cut ? 0.62 : 1) +
    cutIn('shade') +
    all('deep', S.cn, S.cut ? 0.4 : 1) +
    cutIn('deep') +
    all('bright', S.cl) +
    (o.over || '') +
    J(o.lines)
      .map(([l, q, c]) => F(stroke(l, q || 4, { a: 0.3, b: 0.1 }), c || INK))
      .join('');
  return (
    `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">` +
    (big ? F(d, PAPER) + `<g transform="${SLIP}">${flats}</g>` : flats) +
    (big && blue(S.c) ? F(d, 'url(#fuGrain)') : '') +
    (o.top || '') +
    '</g>' +
    (inner ? '' : F(ink(O, (o.w || 5.4) * 1.04, 0.62), INK))
  );
};
// a lock of hair, a leaf of weed: a flat, and lines left in the paper all along it
const lock = (P, S, o = {}) => {
  const A = K.along(P),
    a = A.side(0, 1, -1),
    b = A.side(0, 1, 1).reverse(),
    n = a.length,
    pts = [...a, ...b],
    t = pts.map((_, i) => (i < n ? i / (n - 1) : (pts.length - 1 - i) / (n - 1))),
    O = { P: pts, open: pts.map((_, i) => !!o.root && i === pts.length - 1), k: t.map(q => mix(1, 0.25, sm(0.72, 1, q))) },
    hair = S === M.HAIR;
  return piece(O, S, {
    lit: hair ? [] : [A.strip(0.05, 0.86, -1.1, q => -1.1 + 0.8 * Math.sin(PI * clamp(q * 0.9 + 0.08)))],
    shade: hair ? [] : [A.strip(0, 1, 0.34, 1.2)],
    over: hair
      ? F(A.thin(-0.62, 0.04, 0.9, 2) + A.thin(-0.24, 0.1, 0.8, 1.6), B1) +
        F(A.thin(0.14, 0.05, 0.94, 1.7) + A.thin(0.52, 0.12, 0.86, 1.5), B2)
      : F(A.thin(-0.1, 0.05, 0.94, 2), PAPER),
    w: o.w || 4.6
  });
};
// a cord: turns of paper and blue between two lines
const rope = (P, r, S = M.NET, o = {}) => {
  const A = K.along(
      line(
        P.map(p => [...p.slice(0, 2), r]),
        10
      ),
      2
    ),
    l = A.side(0, 1, 0).reduce((s, p, i, L) => (i ? s + Math.hypot(p[0] - L[i - 1][0], p[1] - L[i - 1][1]) : 0), 0),
    n = Math.max(3, Math.round(l / (r * 1.15))),
    pts = [...A.side(0, 1, -1), ...A.side(0, 1, 1).reverse()];
  const id = 'fa' + ++nb,
    turns = [...Array(n)]
      .map((_, i) => stroke([A.at((i + 0.1) / n, -1.05), A.at((i + 0.55) / n, 0), A.at((i + 1) / n, 1.05)], 2.6, { a: 0.7, b: 0.7 }))
      .join('');
  return (
    `<clipPath id="${id}"><path d="${path(pts)}"/></clipPath><g clip-path="url(#${id})">` +
    `${F(path(pts), S.c)}${F(A.strip(0, 1, 0.3, 1.1), S.cj)}` +
    `${F(A.strip(0, 1, -1.1, -0.45), S.co)}${F(turns, INK)}</g>` +
    F(ink({ P: pts, open: pts.map(() => false) }, o.w || 4.6, 0.6), INK)
  );
};

// ---------- the waves of his shell: fans of parallel lines, each row laid on the one above. at(t, k): a point of it (fuchi-shell.js)
const shell = at => {
  const ROWS = 11,
    WIDE = 0.4,
    HIGH = 0.155;
  let h = F(
    path([
      [200, 300],
      [1100, 300],
      [1100, 1200],
      [200, 1200]
    ]),
    B3
  );
  for (let r = -1; r <= ROWS; r++)
    for (let c = -1; c < 4; c++) {
      const t0 = (r + 1.4) / ROWS,
        k0 = 0.2 + (c + (r % 2 ? 0.5 : 0)) * WIDE,
        fan = z =>
          [...Array(17)].map((_, i) =>
            at(clamp(t0 - Math.sin((PI * i) / 16) * HIGH * z, -0.06, 1.06), k0 + (Math.cos((PI * i) / 16) * WIDE * z) / 2)
          );
      // one fan in five is left in the paper: foam
      const pale = (r * 2 + c * 3 + 20) % 7 === 0,
        dark = !pale && (r + c * 2 + 20) % 3 === 0;
      h += F(path(fan(1.04)), INK) + F(path(fan(0.96)), pale ? PAPER : dark ? B3 : B2);
      for (let j = 0; j < 5; j++) h += F(ribbon(fan(0.82 - j * 0.15).map(p => [...p, j ? 1.5 : 1.9])), pale ? B2 : j % 2 ? B1 : PAPER);
    }
  // the block wiped dark towards the edge and in the hollow of his back
  const T = [...Array(41)].map((_, i) => i / 40);
  return (
    h +
    F(path([...T.map(t => at(t, 0.8)), ...[...T].reverse().map(t => at(t, 1.2))]), 'url(#fuD1)') +
    F(path([...T.map(t => at(t, 0.9)), ...[...T].reverse().map(t => at(t, 1.2))]), INK, 0.4)
  );
};

const defs = () => {
  // the plank: long veins that part round a knot. They meet from one tile to the next
  const r = rnd(31),
    W = 220,
    H = 420,
    knot = [138, 214];
  let veins = '';
  for (let i = 0; i < 26; i++) {
    const x0 = (i + 0.2 + r() * 0.6) * (W / 26),
      a = 1.4 + r() * 2,
      f = 1 + Math.floor(r() * 2),
      q = r() * 6.28;
    const P = [...Array(29)].map((_, j) => {
      const y = (j / 28) * H,
        dx = x0 - knot[0],
        near = Math.exp(-(((y - knot[1]) / 46) ** 2) - (dx / 34) ** 2);
      return [x0 + Math.sin((y / H) * 6.283 * f + q) * a + Math.sign(dx || 1) * 13 * near, y];
    });
    const d = P.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
    veins += `<path d="M${d}" stroke-width="${(0.7 + r() * 0.9).toFixed(1)}" opacity="${(0.25 + r() * 0.5).toFixed(2)}"/>`;
  }
  const eye = [4, 9]
    .map(z => `<ellipse cx="${knot[0]}" cy="${knot[1]}" rx="${z * 0.7}" ry="${z * 1.7}" stroke-width="1" opacity=".6"/>`)
    .join('');
  const lines = (id, c, gap, w, a) =>
    `<pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(${a})">` +
    `<rect width="${gap}" height="${w}" fill="${c}"/></pattern>`;
  const dip = (id, c, from, op) =>
    `<linearGradient id="${id}" x1="0" y1="0" x2=".25" y2="1"><stop offset="${from}" stop-color="${c}" stop-opacity="0"/>` +
    `<stop offset="1" stop-color="${c}" stop-opacity="${op}"/></linearGradient>`;
  return (
    `<pattern id="fuGrain" width="${W}" height="${H}" patternUnits="userSpaceOnUse">` +
    `<g fill="none" stroke="${PAPER}" opacity=".62">${veins}${eye}</g></pattern>` +
    lines('fuP1', B2, 6.4, 1.9, -24) +
    lines('fuP2', B3, 5.4, 2, -24) +
    lines('fuD1', INK, 5.6, 2, -24) +
    lines('fuD2', INK, 5, 2.2, -24) +
    dip('fuDipA', B1, 0.55, 0.85) +
    dip('fuDipB', B3, 0.42, 0.9) +
    dip('fuDipC', INK, 0.45, 0.75)
  );
};
module.exports = { ...K, INK, M, EYE, piece, lock, rope, shell, defs, ...K.pens({ M, piece, INK }) };
