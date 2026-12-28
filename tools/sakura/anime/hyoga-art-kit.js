// The pens of Hyōga's own art: he is carved out of one block of blue ice, lit from inside. Same outlines as the film look (the parts are
// drawn by the same files, with these pens in place of those of hyoga-kit.js), but nothing of its inside is kept: every piece is cut in
// facets, each with its own light, their edges catch white, frost grows along the outline, and the copper of his neck is a warm glow deep
// in the ice.
const K = require('./hyoga-kit.js');
const { I, F, mix, clamp, sm, rnd, far, path, flat, line, outline, ribbon, stroke, ink, rim, along } = K,
  PI = Math.PI;
const NAVY = '#0d2358';

// ---------- the light: 0 the depth of the ice, 1 white. COLD is the ice, WARM the light that sits in it
const COLD = ['#0a1c48', '#10306a', '#174a92', '#236bba', '#3a93d8', '#69bfee', '#a0dffb', '#d2f3ff', '#f8feff'];
const WARM = ['#3a1c4a', '#7a3253', '#c4523f', '#f07c40', '#ffa95c', '#ffcf8c', '#ffe9bd', '#fff6df', '#ffffff'];
const ramp = (R, v) => {
  const x = clamp(v) * (R.length - 1),
    i = Math.min(R.length - 2, Math.floor(x));
  return I.melange(R[i], R[i + 1], x - i);
};
const cold = v => ramp(COLD, v),
  warm = v => ramp(WARM, v);
// a material: from how dark to how light its facets go, and whether it holds the warm light. The four flat tones are for what is not cut
const m = (lo, hi, heat = 0) => {
  const f = v => (heat ? warm : cold)(mix(lo, hi, v));
  return { ice: [lo, hi], heat, c: f(0.55), cj: f(0.88), co: f(0.3), cn: f(0.06), cl: '#f8feff', fr: '#8fe3ff', t: NAVY };
};
const M = {
  COAT: m(0.05, 0.48),
  COATF: m(0.03, 0.36),
  IVORY: m(0.34, 1),
  UNDER: m(0.32, 0.84),
  COPPER: m(0.3, 0.86, 1),
  STRAW: m(0.4, 0.95),
  FROST: m(0.72, 1),
  ROPE: m(0.46, 0.98),
  SCALE: m(0.2, 0.66),
  HORN: m(0.02, 0.42),
  IRON: m(0.1, 0.6),
  WOOD: m(0.02, 0.32),
  ICE: m(0.42, 0.96)
};

// always the same number for the same place: two pieces that show the same body are cut along the same lines
const hash = (a, b, c = 0) => {
  const x = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453;
  return x - Math.floor(x);
};
const n1 = v => v.toFixed(1);
let nb = 0;
const clipped = (d, svg) => {
  const id = 'hyart' + ++nb;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${svg}</g>`;
};
// a soft light inside the ice
const glow = ([x, y, r], c, op, mid = 0.4) => {
  const id = 'hyart' + ++nb;
  return (
    `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}">` +
    `<stop offset="0" stop-color="${c}" stop-opacity="${op}"/>` +
    `<stop offset="${mid}" stop-color="${c}" stop-opacity="${(op * 0.42).toFixed(2)}"/>` +
    `<stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>` +
    `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="url(#${id})"/>`
  );
};

// ---------- where the warm light is: along his neck, from his ear to his chest
const VEIN = [
  [578, 262, 74],
  [572, 360, 84],
  [566, 470, 96],
  [552, 590, 112],
  [526, 720, 104],
  [508, 800, 62]
];
const heatAt = (x, y) => {
  let h = 0;
  for (let i = 1; i < VEIN.length; i++) {
    const [a, b] = [VEIN[i - 1], VEIN[i]],
      dx = b[0] - a[0],
      dy = b[1] - a[1],
      t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy));
    h = Math.max(h, 1 - far([x, y], [a[0] + dx * t, a[1] + dy * t]) / mix(a[2], b[2], t));
  }
  return clamp(h);
};

// ---------- the facets. grid: f(u, k), u along the piece from u0 to u1 by du, k across it (0 to 1) in `cols`. tone(x, y, k, h): the colour
// of one
const cut = (g, tone, o = {}) => {
  const { f, u0, u1, du, cols } = g,
    i0 = Math.floor(u0 / du) - 1,
    i1 = Math.ceil(u1 / du) + 1,
    by = {};
  let edges = '',
    thin = '';
  const at = (i, j) => {
    const k = (j + (hash(i, j, 2) - 0.5) * 0.62) / cols;
    return [...f((i + (j & 1 ? 0.5 : 0) + (hash(i, j, 1) - 0.5) * 0.56) * du, k), k];
  };
  const tri = (a, b, c, h, up) => {
    const x = (a[0] + b[0] + c[0]) / 3,
      y = (a[1] + b[1] + c[1]) / 3,
      t = tone(x, y, (a[2] + b[2] + c[2]) / 3, h, up);
    by[t] = (by[t] || '') + `M${[a, b, c].map(p => n1(p[0]) + ' ' + n1(p[1])).join('L')}Z`;
  };
  const edge = (a, b, h) => {
    const s = `M${n1(a[0])} ${n1(a[1])}L${n1(b[0])} ${n1(b[1])}`;
    if (h < 0.3) edges += s;
    else if (h < 0.72) thin += s;
  };
  for (let i = i0; i <= i1; i++)
    for (let j = -1; j <= cols; j++) {
      const a = at(i, j),
        b = at(i, j + 1),
        c = at(i + 1, j + 1),
        d = at(i + 1, j),
        h = hash(i, j, 5),
        z = hash(i, j, 6);
      if (hash(i, j, 3) < 0.5) {
        tri(a, b, c, h, 1);
        tri(a, c, d, z, 0);
        edge(a, c, hash(i, j, 9));
      } else {
        tri(a, b, d, h, 1);
        tri(b, c, d, z, 0);
        edge(b, d, hash(i, j, 9));
      }
      edge(a, b, hash(i, j, 7));
      edge(a, d, hash(i, j, 8));
    }
  const w = o.edge || 2.6;
  // a line of its own colour round each, or the picture shows a hair of what is behind between two of them
  return (
    Object.entries(by)
      .map(([c, d]) => `<path d="${d}" fill="${c}" stroke="${c}" stroke-width=".8"/>`)
      .join('') +
    `<path d="${thin}" stroke="#fff" stroke-opacity="${o.thin || 0.34}" stroke-width="${n1(w * 0.6)}"/>` +
    `<path d="${edges}" stroke="#fff" stroke-opacity="${o.op || 0.8}" stroke-width="${n1(w)}" stroke-linecap="round"/>`
  );
};
// the grid of a piece that gives none: along its length
const lattice = P => {
  const n = P.length;
  let x = 0,
    y = 0,
    a = 0,
    b = 0,
    c = 0;
  for (const p of P) {
    x += p[0] / n;
    y += p[1] / n;
  }
  for (const p of P) {
    a += (p[0] - x) ** 2;
    b += (p[0] - x) * (p[1] - y);
    c += (p[1] - y) ** 2;
  }
  const t = Math.atan2(2 * b, a - c) / 2,
    ex = Math.cos(t),
    ey = Math.sin(t);
  let u0 = 1e9,
    u1 = -1e9,
    v0 = 1e9,
    v1 = -1e9;
  for (const p of P) {
    const u = (p[0] - x) * ex + (p[1] - y) * ey,
      v = (p[1] - y) * ex - (p[0] - x) * ey;
    u0 = Math.min(u0, u);
    u1 = Math.max(u1, u);
    v0 = Math.min(v0, v);
    v1 = Math.max(v1, v);
  }
  const w = v1 - v0,
    du = clamp(w * 0.7, 15, 58),
    cols = clamp(Math.round(w / du), 2, 5),
    flip = ex < 0 || (Math.abs(ex) < 0.3 && ey > 0) ? 1 : 0;
  return {
    f: (u, k) => {
      const v = mix(v0, v1, flip ? 1 - k : k);
      return [x + ex * u - ey * v, y + ey * u + ex * v];
    },
    u0,
    u1,
    du,
    cols,
    w
  };
};

// ---------- frost: needles that grow inwards from an inked edge, in tufts, longest where they started
const frost = (O, size, seed) => {
  const { P, open } = O,
    N = P.length,
    s = I.aire(P) > 0 ? 1 : -1,
    r = rnd(seed);
  let d = '',
    run = 0,
    grow = 0;
  const top = clamp(size * 0.2, 4, 17);
  for (let i = 0; i < N; i++) {
    const a = P[(i + N - 1) % N],
      p = P[i],
      b = P[(i + 1) % N],
      l = far(a, b) || 1;
    run -= far(a, p);
    if (open[i] || open[(i + N - 1) % N] || (O.k && O.k[i] < 0.5) || run > 0) continue;
    run = 3.4 + r() * 6;
    if (r() < 0.17) grow = r() < 0.45 ? 0 : 0.45 + r() * 0.55;
    if (!grow) continue;
    const nx = (-s * (b[1] - a[1])) / l,
      ny = (s * (b[0] - a[0])) / l,
      e = top * grow * (0.35 + r() * 0.65),
      t = (r() - 0.5) * 1.3,
      x = nx * Math.cos(t) - ny * Math.sin(t),
      y = nx * Math.sin(t) + ny * Math.cos(t);
    d += ribbon([
      [p[0] - nx * 2, p[1] - ny * 2, 1.5],
      [p[0] + x * e * 0.5, p[1] + y * e * 0.5, 1.1],
      [p[0] + x * e, p[1] + y * e, 0.2]
    ]);
    if (e > 9)
      for (const q of [-1, 1]) {
        const g = t + q * 0.9,
          x2 = nx * Math.cos(g) - ny * Math.sin(g),
          y2 = nx * Math.sin(g) + ny * Math.cos(g),
          m0 = [p[0] + x * e * 0.4, p[1] + y * e * 0.4];
        d += ribbon([
          [...m0, 0.9],
          [m0[0] + x2 * e * 0.2, m0[1] + y2 * e * 0.2, 0.7],
          [m0[0] + x2 * e * 0.4, m0[1] + y2 * e * 0.4, 0.2]
        ]);
      }
  }
  return F(d, '#fff', 0.92);
};

// what is seen through the barrel: planes where the block broke and healed, and the air caught in it, that rises from under him.
// All its slices show the same, or it would be cut where they meet
const PLANES = [
  [
    [
      [352, 1090, 1],
      [470, 960, 1],
      [600, 1010, 1],
      [520, 1190, 1]
    ],
    '#0f56ac',
    0.2
  ],
  [
    [
      [560, 860, 1],
      [690, 900, 1],
      [700, 1120, 1],
      [612, 1010, 1]
    ],
    '#0c3f92',
    0.24
  ],
  [
    [
      [330, 900, 1],
      [430, 850, 1],
      [470, 960, 1],
      [372, 1060, 1]
    ],
    '#ffffff',
    0.26
  ],
  [
    [
      [430, 1120, 1],
      [600, 1010, 1],
      [668, 1180, 1],
      [560, 1300, 1]
    ],
    '#1a6cc4',
    0.2
  ]
];
const depth = () => {
  const r = rnd(41);
  let air = '',
    shine = '';
  for (let i = 0; i < 30; i++) {
    const t = r(),
      x = 604 + 46 * Math.sin(t * 7) + (r() - 0.5) * 60 * (0.4 + t),
      y = mix(880, 1230, t),
      z = 1.6 + r() * r() * 6.5;
    air += `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(z)}"/>`;
    shine += `<circle cx="${n1(x - z * 0.35)}" cy="${n1(y - z * 0.35)}" r="${n1(z * 0.36)}"/>`;
  }
  return (
    PLANES.map(([L, c, op]) => F(flat(L), c, op)).join('') +
    `<g fill="#bfeaff" fill-opacity=".3" stroke="#f2fcff" stroke-opacity=".85" stroke-width="1.3">${air}</g><g fill="#fff">${shine}</g>`
  );
};
// a piece that thins out to nothing from a height to another: ice seen through ice
const fading = (svg, y0, y1) => {
  const id = 'hyart' + ++nb;
  return (
    `<linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${y1}"><stop offset="0" stop-color="#fff"/>` +
    `<stop offset="1" stop-color="#000"/></linearGradient>` +
    `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="1500">` +
    `<rect width="1200" height="1500" fill="url(#${id}g)"/></mask><g mask="url(#${id})">${svg}</g>`
  );
};

// ---------- a piece. Of what the film look says of it, only this counts: its outline, its material, how it is cut (grid), where its light
// sits (core), what covers it (skin: feathers, plates), what goes over all (top), where it melts into the piece below (fade)
const HOT = { neck: 1, chest: 1 },
  RANGE = { gape: [0, 0.4], tongue: [0.4, 0.9], flame: [0.78, 1], pane: [0.04, 0.3], bill: [0.02, 0.46] };
const piece = (L, S, o = {}) => {
  const O = L.P ? L : outline(L),
    d = path(O.P),
    own = o.as === 'neck' ? M.IVORY : S,
    [lo, hi] = RANGE[o.as] || own.ice || [0.3, 0.9],
    G = o.grid || lattice(O.P),
    X = O.P.map(p => p[0]),
    Y = O.P.map(p => p[1]);
  const x0 = Math.min(...X),
    x1 = Math.max(...X),
    y0 = Math.min(...Y),
    y1 = Math.max(...Y),
    size = Math.min(x1 - x0, y1 - y0),
    core = o.core || [mix(x0, x1, 0.42), mix(y0, y1, 0.46), Math.max(x1 - x0, y1 - y0) * 0.42];
  const tone = (x, y, k, h, up) => {
    const e = clamp(k),
      c = Math.exp(-(((x - core[0]) / core[2]) ** 2 + ((y - core[1]) / core[2]) ** 2) * 1.6);
    // light on the side of the moon, the light inside, dark towards his back and a little light again at the very edge
    const b =
        (o.core ? 0.5 : 0.66) -
        (o.core ? 0.42 : 0.5) * sm(0.12, 0.92, e) +
        0.2 * (1 - sm(0, 0.14, e)) +
        0.14 * sm(0.9, 1.02, e) +
        (o.core ? 0.46 : 0.24) * c +
        (up ? 0.05 : -0.05) +
        (h - 0.5) * 0.42,
      v = Math.round(mix(lo, hi, clamp(b)) * 26) / 26;
    const q = HOT[o.as] ? sm(0.16, 0.5, heatAt(x, y) + (h - 0.5) * 0.24) : own.heat;
    if (!q) return cold(v);
    // the warm light is deepest in the middle of the vein and pales where it comes out
    const z = Math.round(clamp(HOT[o.as] ? 0.3 + 0.42 * (h - 0.5) + 0.34 * clamp(b) + 0.1 * heatAt(x, y) : v) * 26) / 26;
    return q > 0.98 ? warm(z) : I.melange(cold(v), warm(z), Math.round(q * 5) / 5);
  };
  const hot = HOT[o.as] ? glow([562, 440, 190], '#ff9d45', 0.34) + glow([540, 700, 130], '#ffb060', 0.3) : '';
  const all =
    clipped(
      d,
      F(d, cold(mix(lo, hi, 0.5))) +
        cut(G, tone, { edge: clamp(size / 40, 1.3, 2.8), op: lo > 0.3 ? 0.85 : 0.5, thin: lo > 0.3 ? 0.4 : 0.2 }) +
        hot +
        (o.core ? glow(core, '#c9f4ff', 0.6) + glow([core[0], core[1], core[2] * 0.42], '#ffffff', 0.55) + depth() : '') +
        (o.skin || '') +
        (o.moon === 0 ? '' : F(rim(O, (o.moon || 7) * 1.1), '#ffffff', 0.95)) +
        (o.warm === 0 ? '' : F(rim(O, (o.warm || 4.4) * 1.3, 0.9, 0.3, 0.5), '#7fdcff', 0.85)) +
        (size > 16 ? frost(O, size, 7 + Math.round(x0 + y0)) : '') +
        (o.top || '')
    ) + (o.w === 0 ? '' : F(ink(O, (o.w || 5.4) * 0.84, 0.55), NAVY));
  const fade = o.as === 'neck' ? [694, 732] : o.fade;
  return fade ? fading(all, ...fade) : all;
};
// a patch of the warm light set in another piece (his cheek)
const gem = d => {
  const P = [...d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(q => [+q[1], +q[2]]),
    G = lattice(P);
  G.du = 24;
  G.cols = 4;
  return clipped(
    d,
    F(d, warm(0.5)) +
      cut(G, (x, y, k, h) => warm(Math.round((0.4 + 0.5 * (h - 0.5) + 0.22 * (1 - sm(270, 400, y))) * 24) / 24), { edge: 1.8 }) +
      glow([572, 300, 60], '#fff0c8', 0.7)
  );
};

// ---------- his feathers: scales of glass in rows, each cut in two along its ridge. The same rows as the film look's
const plumes = (f, o) => {
  const { u0, u1, rows, cols, tone, pal, size = 0.6, long = 2, seed = 1 } = o,
    du = (u1 - u0) / rows,
    first = o.first || 0;
  let h = '';
  for (let i = rows; i >= 0; i--) {
    const u = u0 + i * du,
      l = du * long,
      w = size / cols,
      by = {};
    let ridge = '',
      dark = '';
    for (let j = -1; j <= cols; j++) {
      const v = (j + 0.5 + Math.abs((i + first) % 2) * 0.5) / cols;
      if (v < -0.1 || v > 1.1) continue;
      const q = (a, b) => f(u + a * l, v + b * w),
        t = tone(clamp(v), i / rows),
        r = hash(i + first, j, seed),
        tip = q(0.5, 0),
        root = q(-0.5, 0),
        A = q(0.14, -0.98),
        B = q(0.14, 0.98),
        a0 = q(-0.5, -1),
        b0 = q(-0.5, 1);
      const put = (c, L) => {
        by[c] = (by[c] || '') + `M${L.map(p => n1(p[0]) + ' ' + n1(p[1])).join('L')}Z`;
      };
      put(I.melange(pal[t], '#7fd0ff', 0.16 + 0.2 * r), [a0, A, tip, root]);
      put(I.melange(pal[t], '#081844', 0.22 + 0.2 * (1 - r)), [root, tip, B, b0]);
      dark += ribbon([
        [...A, 0.8],
        [...tip, 2],
        [...B, 1.2]
      ]);
      if (r > 0.35)
        ridge += ribbon([
          [...q(-0.1, -0.02), 0.2],
          [...q(0.3, -0.04), 1],
          [...q(0.46, -0.02), 0.5]
        ]);
      if (r > 0.72)
        ridge += ribbon([
          [...q(0.16, -0.9), 0.3],
          [...q(0.32, -0.46), 1.3],
          [...q(0.46, -0.1), 0.5]
        ]);
    }
    for (const c in by) h += F(by[c], c);
    h += F(ridge, '#d8f5ff', 0.8) + F(dark, '#081640', 0.85);
  }
  return h;
};

// ---------- his cape: icicles. Each a long prism of three sides, white where the frost has taken its end
const icicle = (P, w, o = {}) => {
  const n = P.length - 1,
    r = rnd(o.seed || 1),
    z = [0, 0.22, 0.42][o.dark || 0],
    A = along(P.map((p, i) => [p[0], p[1], w * 0.56 * [0.78, 1, 0.9, 0.62, 0.05][Math.round((i / n) * 4)]]));
  const pts = [...A.side(0, 1, -1), ...A.side(0, 1, 1).reverse()],
    O = { P: pts, open: pts.map((_, i) => i === pts.length - 1) },
    a = -0.34 + r() * 0.2,
    b = 0.3 + r() * 0.2,
    t = 0.28 + r() * 0.4;
  let h = F(path(pts), cold(0.7 - z)) + F(A.strip(0, 1, -1, a), cold(0.93 - z)) + F(A.strip(0, 1, b, 1), cold(0.48 - z * 0.8));
  // two breaks across it
  h +=
    F(path([A.at(t, a), A.at(t + 0.1, b), A.at(t + 0.26, a)]), '#fff', 0.6 - z) +
    F(path([A.at(t - 0.16, b), A.at(t + 0.02, 1), A.at(t + 0.1, b)]), cold(0.8 - z), 0.8);
  if (o.root) h += F(A.strip(0, o.root, -1, 1), '#0f3a86', 0.34) + F(A.strip(0, o.root * 0.6, -1, 1), '#0a2560', 0.3);
  if (o.frost) h += F(A.strip(1 - o.frost * 1.2, 1, -1, 1), '#fff', 0.82);
  return h + F(A.thin(a, 0.04, 0.96, 1.1), '#fff', 0.9 - z) + F(ink(O, o.w || 3, 0.5), o.dark ? NAVY : '#1c4690');
};
const thatch = (f, o) => K.thatch(f, { ...o, pen: icicle });

// ---------- a rope of twisted ice: slanting prisms one after the other
const rope = (P, r) => {
  const Q = line(P, 14),
    s = [0];
  for (let i = 1; i < Q.length; i++) s.push(s[i - 1] + far(Q[i - 1], Q[i]));
  const end = s[s.length - 1],
    N = Math.round(end / (r * 0.92));
  const at = (d, v) => {
    let i = 1;
    while (i < Q.length - 1 && s[i] < d) i++;
    const a = Q[i - 1],
      b = Q[i],
      l = far(a, b) || 1,
      t = clamp((d - s[i - 1]) / l);
    return [mix(a[0], b[0], t) - ((b[1] - a[1]) / l) * v, mix(a[1], b[1], t) + ((b[0] - a[0]) / l) * v];
  };
  const A = [],
    B = [];
  for (let i = 0; i <= 40; i++) {
    A.push(at((end * i) / 40, -r));
    B.push(at((end * i) / 40, r));
  }
  const pts = [...A, ...B.reverse()],
    d = path(pts);
  let h = F(d, cold(0.62)),
    white = '',
    dark = '';
  for (let i = -1; i <= N; i++) {
    const u = (i * end) / N,
      g = end / N,
      p = (a, v) => at(u + a * g, v * r);
    h +=
      F(path([p(-0.5, 1), p(0.5, 1), p(1, 0), p(0, 0)]), cold(0.42 + 0.2 * hash(i, 3))) +
      F(path([p(0, 0), p(1, 0), p(1.5, -1), p(0.5, -1)]), cold(0.8 + 0.2 * hash(i, 4)));
    dark += ribbon([
      [...p(-0.5, 1), 0.8],
      [...p(0, 0), 1.8],
      [...p(0.5, -1), 0.6]
    ]);
    white += ribbon([
      [...p(0.1, 0.4), 0.2],
      [...p(0.4, -0.2), 1.3],
      [...p(0.74, -0.9), 0.3]
    ]);
  }
  return clipped(d, h + F(dark, '#123a80', 0.9) + F(white, '#fff')) + F(ink({ P: pts, open: pts.map(() => false) }, 4.6, 0.6), NAVY);
};

// ---------- the quills of his tail: shards, two sides and the ridge between them
const lock = (P, S, o = {}) => {
  const A = along(P),
    pts = [...A.side(0, 1, -1), ...A.side(0, 1, 1).reverse()],
    n = pts.length;
  return piece({ P: pts, open: pts.map((_, i) => i === n - 1) }, S, {
    grid: { f: (u, k) => A.at(u, k * 2 - 1), u0: 0, u1: 1, du: 0.19, cols: 2 },
    top: F(A.thin(-0.1, 0.06, 0.96, 1.6), '#dff7ff', 0.9),
    moon: 5,
    warm: 4,
    w: 5,
    seed: o.seed
  });
};

// ---------- his eye: a cold white fire in the hollow of the ice. lid, brow: as in hyoga-head.js
const eye = ({ lid, brow }) => {
  let h = F(
    flat([
      [464, 241, 1],
      [482, 222],
      [508, 214],
      [534, 221],
      [548, 236, 1],
      [532, 251],
      [506, 257],
      [480, 252]
    ]),
    '#06143a'
  );
  if (lid < 1) {
    const t = mix(-13, 2, lid),
      A = flat([
        [474, 243, 1],
        [490, 236 + t * 0.5],
        [507, 235 + t * 0.7],
        [524, 233 + t * 0.4],
        [537, 232, 1],
        [522, 247],
        [503, 251],
        [487, 249]
      ]);
    h +=
      glow([505, 240, 62], '#a5ecff', 0.85, 0.36) +
      F(A, '#dff8ff') +
      F(
        flat([
          [482, 243, 1],
          [494, 238 + t * 0.4],
          [508, 237 + t * 0.5],
          [526, 236 + t * 0.2, 1],
          [514, 245],
          [500, 248]
        ]),
        '#ffffff'
      ) +
      // it burns: two tongues of it leave the corner of the eye
      F(
        flat([
          [530, 236, 1],
          [548, 228],
          [566, 212, 1],
          [558, 230],
          [538, 243, 1]
        ]),
        '#bff3ff',
        0.9
      ) +
      F(
        flat([
          [528, 242, 1],
          [548, 240],
          [570, 232, 1],
          [554, 246],
          [530, 248, 1]
        ]),
        '#7fdcff',
        0.8
      ) +
      F(
        ribbon([
          [470, 245, 0.6],
          [488, 237 + t * 0.55, 3],
          [506, 235 + t * 0.72, 3.4],
          [524, 233 + t * 0.4, 2.8],
          [541, 233, 0.6]
        ]),
        '#06143a'
      );
  } else {
    const L =
      lid === 1
        ? [
            [472, 238],
            [488, 246],
            [507, 249],
            [526, 244],
            [542, 234]
          ]
        : [
            [472, 232],
            [492, 241],
            [514, 239],
            [500, 245],
            [520, 249],
            [542, 240]
          ];
    h +=
      glow([507, 242, 40], '#a5ecff', 0.5) +
      F(
        ribbon(
          line(lid === 1 ? L : L.map(p => [...p, 1])).map((p, i, a) => [
            p[0],
            p[1],
            2.6 * Math.sin(PI * ((i / (a.length - 1)) * 0.9 + 0.05))
          ])
        ),
        '#e4faff'
      );
  }
  return (
    h +
    piece(
      [
        [456, 237 + brow, 1],
        [474, 219 + brow * 0.8],
        [500, 206 + brow * 0.3],
        [532, 210],
        [555, 226, 1],
        [530, 222],
        [504, 221 + brow * 0.5],
        [480, 231 + brow],
        [464, 242 + brow, 1]
      ],
      M.COAT,
      { moon: 5, warm: 0, w: 4 }
    )
  );
};
// his scar: a crack to the heart of the ice, and the warm light comes out of it. It breaks from point to point, thin at its ends, and
// splits on its way; between the brow and the cheek it goes under the fire of his eye
const CRACK = {
  top: [
    [487, 188],
    [494, 197],
    [488, 205],
    [499, 213],
    [497, 221]
  ],
  eye: [
    [497, 221],
    [506, 232],
    [502, 243],
    [513, 254]
  ],
  low: [
    [513, 254],
    [523, 263],
    [519, 274],
    [533, 283],
    [530, 295],
    [545, 304],
    [547, 316],
    [559, 328]
  ]
};
const SPLITS = [
  [
    [488, 205],
    [479, 201],
    [474, 192]
  ],
  [
    [519, 274],
    [508, 280],
    [505, 291]
  ],
  [
    [533, 283],
    [546, 281],
    [554, 273]
  ],
  [
    [545, 304],
    [537, 312],
    [538, 321]
  ]
];
const scar = lid => {
  const { top, eye: mid, low } = CRACK,
    ways = lid >= 1 ? [[...top, ...mid.slice(1), ...low.slice(1)]] : [top, low];
  const one = (L, w) => ribbon(L.map((p, i) => [...p, (w / 2) * Math.min(1, 0.12 + 0.6 * i, 0.1 + 0.36 * (L.length - 1 - i))]));
  const all = (w, v) => ways.map(L => one(L, w)).join('') + SPLITS.map(L => one([...L].reverse(), v)).join('');
  return (
    glow([494, 204, 32], '#ff9d45', 0.55) +
    glow([530, 286, 50], '#ff9d45', 0.6) +
    F(all(11, 7), '#0a1a48') +
    F(all(6.4, 3.6), '#ff8a3a') +
    F(all(3, 1.4), '#fff4d8')
  );
};

module.exports = { ...K, INK: NAVY, M, piece, plumes, thatch, stalks: icicle, rope, lock, eye, scar, gem, cold, warm };
