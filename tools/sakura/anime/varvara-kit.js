// What the drawings of Varvara share: her materials by night, and the pens of a wood-turner and a painter of lacquer. All of her but her
// hands is a solid of revolution: turned() makes one from its outline, and says where a point of its skin is seen (its angle round the
// axis, its height), so that what is painted on her goes round her, and can turn. Then: the lights of the lacquer, chips where the pale
// wood shows, cracks, gold lips, spindles (her arms and legs).
// They stand on kage-kit.js (pieces in flat tones, ink of changing width, the two lights). The parts take their pens as an argument:
// varvara-art-kit.js makes pens with the same names, so her icon has the same outlines.
const K = require('./kage-kit.js'),
  U = require('./utsubo-kit.js'),
  H = require('./hyoga-kit.js');
const { INK, MOON, WARM, NIGHT, F, blend, clamp, mix, sm, rnd, far, path, flat, line, ribbon } = K,
  PI = Math.PI,
  DEG = PI / 180;

const m = (c, cj, co, cn, cl = MOON, fr = WARM, t = INK) => ({ c, cj, co, cn, cl, fr, t });
const MAT = {
  BL: { ...m('#1f1940', '#3b3778', '#140f2e', '#0c0921', '#dfe6ff'), edge: '#7470be' }, // black lacquer; edge: where it broke
  VR: m('#bf2b30', '#e8573c', '#811a33', '#4c1030', '#ffd6c8'), // vermilion lacquer
  VF: m('#982034', '#bf2b30', '#621431', '#4c1030', '#ffd6c8'), // the same on the far side
  GO: m('#c98f3a', '#f7d374', '#84502e', '#4d2b34', '#fff5cf'), // gold
  WD: m('#d2ac90', '#f5e0bd', '#977185', '#5e4366', '#fff8e6'), // lime wood, oiled by two hundred years of hands
  WF: m('#a88796', '#cfb1a4', '#735675', '#493458', '#dcd3f4'), // the same on the far side
  FL: m('#dcbf9f', '#f6e4c6', '#a97f80', '#6d4a63', '#fffaf0'), // the wood of her face, painted
  HD: { ...m('#b98a6c', '#e6bf8f', '#7f5668', '#4c3150', '#fff8e6'), vein: '#5f3c52' }, // the handle of her chisel, worn
  ST: { ...NIGHT.ST, c: '#8f9ac8', cl: '#ffffff', rf: '#6f7fbd' },
  IR: NIGHT.IR,
  HOLE: '#0b0719' // the inside of her
};
// what the flowers are painted with, by what they lie on
const PAINT = {
  red: '#cf3131',
  coral: '#ee6445',
  pale: '#ffc79a',
  wine: '#7c1532',
  gold: '#e3ab48',
  light: '#ffe49a',
  brown: '#8a5230',
  black: '#1b1539',
  night: '#3a3673',
  deep: '#262150',
  sky: '#5e60b8'
};

// ---------- a solid of revolution. prof: [[height, half width]...] from its top. at(t, y, k): the point of its skin at the angle t (0
// towards us, -PI/2 its left edge), at the height y, k times as far from the axis. Seen from a little above, the more the lower.
const lift = y => 0.05 + ((y - 400) / 940) * 0.062;
const turned = (prof, cx = 552, el = lift) => {
  const r = H.lookup(prof.map(([y, w]) => [w, y])),
    y0 = prof[0][0],
    y1 = prof[prof.length - 1][0];
  // heights at even steps along the outline, not down the axis: a dome keeps its roundness
  const way = [[y0, 0]];
  for (let y = y0; y < y1;) {
    const z = Math.min(y1, y + 0.5);
    way.push([z, way[way.length - 1][1] + Math.hypot(z - y, r(z) - r(y))]);
    y = z;
  }
  const steps = (a, b, step) => {
    const s = y => way[clamp(Math.round((y - y0) * 2), 0, way.length - 1)][1],
      A = s(a),
      B = s(b),
      N = Math.max(4, Math.round(Math.abs(B - A) / step)),
      out = [];
    let i = 0;
    for (let j = 0; j <= N; j++) {
      const d = mix(A, B, j / N);
      while (i < way.length - 1 && way[i][1] < d) i++;
      out.push(j === 0 ? a : j === N ? b : clamp(way[i][0], a, b));
    }
    return out;
  };
  const at = (t, y, k = 1) => {
      const R = r(y) * k;
      return [cx + R * Math.sin(t), y + R * el(y) * Math.cos(t)];
    },
    n = (a, b, step) => Math.max(3, Math.round(Math.abs(b - a) / step)),
    // round it at one height; along it at one angle (a number, or a function of 0..1)
    round = (y, a = -PI / 2, b = PI / 2, k = 1) => {
      const N = n(a, b, 0.11);
      return [...Array(N + 1)].map((_, i) => at(mix(a, b, i / N), typeof y === 'function' ? y(i / N) : y, k));
    },
    down = (t, a = y0, b = y1, k = 1) => steps(a, b, 7).map(y => at(typeof t === 'function' ? t((y - a) / (b - a)) : t, y, k));
  const T = {
    r,
    at,
    round,
    down,
    y0,
    y1,
    cx,
    // a band round it between two heights; a strip along it between two angles
    band: (a, b, t0 = -PI / 2, t1 = PI / 2, k = 1) => path([...round(a, t0, t1, k), ...round(b, t0, t1, k).reverse()]),
    strip: (t0, t1, a, b) => path([...down(t0, a, b), ...down(t1, a, b).reverse()]),
    // a flat drawing (x: along the skin, y: down) laid on it. mid: the angle and the height where its middle goes, R: its size there
    map: (t, y, R = r(y)) => {
      const f = (a, b) => at(clamp(t + a / R, -PI / 2, PI / 2), y + b);
      f.seen = a => Math.cos(clamp(t + a / R, -PI, PI));
      return f;
    }
  };
  // its outline from a to b. top, foot: 'hid': that end is under a neighbour (no ink there); the top is closed by its far side
  T.outline = (a = y0, b = y1, o = {}) => {
    const L = down(-PI / 2, a, b),
      B = round(b),
      R = down(PI / 2, a, b).reverse(),
      A = r(a) < 4 ? [] : o.near ? round(a).reverse() : round(a, PI / 2, PI * 1.5), // (a dome has no edge there)
      P = [...L, ...B.slice(1, -1), ...R, ...A.slice(1, -1)],
      e = [L.length, L.length + B.length - 2, L.length + B.length - 2 + R.length];
    return { P, open: P.map((_, i) => (o.foot === 'hid' && i >= e[0] - 1 && i < e[1]) || (o.top === 'hid' && i >= e[2] - 1) || false) };
  };
  return T;
};

// ---------- the pens made with one way of drawing a piece, its materials and its paint. art: what differs in her icon
const pens = (MAT, PAINT, piece, art = {}) => {
  // the lights of lacquer over a turned thing, from a to b, laid over what is painted: the side away from the moon goes dark in two steps,
  // then the long sharp reflections of a glossy skin (told in units of the drawing: they are as fine on her skirt as on her head), and a
  // thin one that comes back from the lanterns
  const lacquer = (T, a, b, o = {}) => {
    const s = b - a,
      a0 = o.top === undefined ? a : o.top, // on a dome the shade begins at its top, the reflections lower
      t0 = o.t === undefined ? -0.86 : o.t,
      w = o.w || 6.5,
      // a sliver along it from u to v (o.run: where the long one goes when something is in its way), at the angle t moved by d units, half as wide as h; its ends are cut on the slant
      long = (u, v, t, d, h) => {
        const N = 18,
          A = [],
          B = [];
        for (let i = 0; i <= N; i++) {
          const q = i / N,
            y = a + s * mix(u, v, q),
            R = T.r(y) * Math.cos(t),
            e = h * Math.min(1, 0.16 + q * 3.4) * Math.min(1, 0.05 + (1 - q) * 2.2);
          A.push(T.at(t + (d - e) / R, y));
          B.push(T.at(t + (d + e) / R, y + e * 0.5));
        }
        return path([...A, ...B.reverse()]);
      };
    if (art.lacquer) return art.lacquer(T, a, b, { ...o, long });
    return (
      F(
        T.strip(u => 0.62 + 0.05 * Math.sin(u * 5), PI / 2, a0, b),
        MAT.BL.cn,
        o.dim || 0.36
      ) +
      F(
        T.strip(u => 1.04 + 0.04 * Math.sin(u * 7), PI / 2, a0, b),
        MAT.BL.cn,
        0.42
      ) +
      (o.low === 0 ? '' : F(T.band(a + s * (o.low || 0.86), b), MAT.BL.cn, 0.36)) +
      (o.high ? F(T.band(a, a + s * o.high), MAT.BL.cn, 0.5) : '') +
      F(long(0.03, 0.97, -1.2, 0, w * 1.1), o.sheen || '#9aa6f4', 0.4) +
      F(
        o.run
          ? long(o.run[0], o.run[1], t0, 0, w) + long(o.run[0] + 0.05, o.run[1] - 0.1, t0, w * 2.4, w * 0.3)
          : long(0.07, 0.66, t0, 0, w) + long(0.7, 0.8, t0, 0, w * 0.75) + long(0.14, 0.46, t0, w * 2.4, w * 0.3),
        '#f6f8ff',
        0.95
      ) +
      F(long(0.1, 0.9, 1.22, 0, w * 0.55), WARM, 0.6)
    );
  };
  // a lip of gold round it, h high, standing a little out of it: its top shines, its foot is dark
  const lip = (T, y, h, o = {}) => {
    const M = o.M || MAT.GO,
      k = o.k || 1.02,
      band = (u, v, a, b) => T.band(y + h * u, y + h * v, a, b, k),
      beads = [];
    if (o.beads)
      for (let a = -PI / 2 + 0.03; a < PI / 2; a += o.beads / T.r(y)) {
        const [x, z] = T.at(a, y + h * 0.5, k),
          c = Math.max(0.16, Math.cos(a));
        beads.push([x, z, h * 0.3 * c, h * 0.3]);
      }
    return (
      F(T.band(y - 2.2, y + h + 2.2, -PI / 2, PI / 2, k + 0.004), MAT.GO.t) +
      F(band(0, 1, -PI / 2, PI / 2), M.c) +
      F(band(0, 0.42, -1.5, 0.5), M.cj) +
      F(band(0.62, 1, -PI / 2, PI / 2) + band(0, 1, 0.9, PI / 2), M.co) +
      F(band(0.1, 0.32, -1.06, -0.5) + band(0.1, 0.28, -0.42, -0.26), M.cl) +
      beads
        .map(
          ([x, z, a, b]) =>
            `<ellipse cx="${x.toFixed(1)}" cy="${z.toFixed(1)}" rx="${(a + 1).toFixed(1)}" ry="${(b + 1).toFixed(1)}" fill="${M.cn}"/>` +
            `<ellipse cx="${(x - a * 0.2).toFixed(1)}" cy="${(z - b * 0.2).toFixed(1)}" rx="${(a * 0.7).toFixed(1)}" ry="${(b * 0.7).toFixed(1)}" fill="${M.cj}"/>`
        )
        .join('')
    );
  };
  const CHIP = art.chip || ['#fbe7bf', '#e0b98a', '#93605a'];
  // where the lacquer is gone. f(x, y): the skin; s: its size; long: how much longer it is one way
  const chip = (f, x, y, s, seed = 1, o = {}) => {
    const r = rnd(seed),
      n = o.n || 9,
      a0 = o.a || 0,
      P = [...Array(n)].map((_, i) => {
        const a = (i / n) * 2 * PI,
          q = s * (0.62 + 0.5 * r()),
          u = Math.cos(a) * q * (o.long || 1.7),
          v = Math.sin(a) * q;
        return [u * Math.cos(a0) - v * Math.sin(a0), u * Math.sin(a0) + v * Math.cos(a0)];
      }),
      at = (k, dx = 0, dy = 0) => path(P.map(p => f(x + p[0] * k + dx, y + p[1] * k + dy))),
      grain = [-0.4, 0.05, 0.46].map((v, i) =>
        ribbon([
          [...f(x - s * (0.9 - 0.2 * i), y + v * s), 0.3],
          [...f(x, y + v * s + 1.4), 0.9],
          [...f(x + s * (1 - 0.3 * i), y + v * s), 0.3]
        ])
      );
    const id = 'vch' + ++nb;
    return (
      F(at(1.14, -0.6, -0.8), MAT.BL.cn, 0.9) +
      `<clipPath id="${id}"><path d="${at(1)}"/></clipPath><g clip-path="url(#${id})">` +
      F(at(1), CHIP[0]) +
      F(at(1.04, -s * 0.24, -s * 0.3), CHIP[1]) +
      F(at(1.1, -s * 0.5, -s * 1.1), CHIP[2]) +
      F(grain.join(''), CHIP[2], 0.9) +
      '</g>'
    );
  };
  // a crack: a line that breaks, with the light on its lower lip
  const crack = (P, w, seed = 1, o = {}) => {
    const r = rnd(seed),
      Q = [];
    for (let i = 0; i < P.length - 1; i++)
      for (let j = 0; j < 4; j++) {
        const t = j / 4,
          a = P[i],
          b = P[i + 1],
          l = far(a, b),
          z = j ? (r() - 0.5) * l * 0.16 : 0;
        Q.push([mix(a[0], b[0], t) - ((b[1] - a[1]) / l) * z, mix(a[1], b[1], t) + ((b[0] - a[0]) / l) * z]);
      }
    Q.push(P[P.length - 1]);
    const n = Q.length - 1,
      wide = i => (o.even ? w * 0.5 : w * 0.5 * Math.pow(1 - i / n, 0.6) + 0.35);
    return (
      F(ribbon(Q.map((q, i) => [q[0] + 1.1, q[1] + 1.1, wide(i) * 0.9])), o.lip || MAT.WD.cj, o.op || 0.7) +
      F(ribbon(Q.map((q, i) => [q[0], q[1], wide(i)])), o.c || MAT.HOLE)
    );
  };
  // a spindle from A to B, as a chair leg is turned: rings [[u, half width]...] along it, bands [[u0, u1, material]...] painted on it
  const spindle = (A, B, prof, M, o = {}) => {
    const f = K.frame(A, B),
      l = f.len,
      r = H.lookup(prof.map(([u, w]) => [w, u])),
      u0 = prof[0][0],
      u1 = prof[prof.length - 1][0],
      bulge = o.bulge === undefined ? 0.16 : o.bulge,
      at = (u, k) => f(u + r(u) * bulge * Math.sqrt(Math.max(0, 1 - k * k)), k * r(u)),
      side = (k, a = u0, b = u1) => {
        const N = Math.max(3, Math.round((b - a) / 5));
        return [...Array(N + 1)].map((_, i) => at(mix(a, b, i / N), typeof k === 'function' ? k(i / N) : k));
      },
      round = u => [...Array(9)].map((_, i) => at(u, -1 + i / 4)),
      band = (a, b, k0 = -1.1, k1 = 1.1) => path([...side(k0, a, b), ...side(k1, a, b).reverse()]),
      ringed = (a, b) => path([...round(a), ...round(b).reverse()]),
      lineAt = (u, w) => ribbon(round(u).map(q => [q[0], q[1], w]));
    const L = side(-1),
      R = side(1).reverse(),
      E = round(u1).slice(1, -1),
      P = [...L, ...E, ...R],
      O = { P, open: P.map((_, i) => (o.end && i >= L.length - 1 && i < L.length + E.length) || (o.root && i === P.length - 1) || false) };
    const s = o.far ? 0.8 : 1;
    const tone = (Z, a, b) =>
      F(ringed(a, b), Z.c) +
      F(
        band(a, b, -1.1, t => -0.12 + 0.06 * Math.sin(t * 6)),
        Z.cj
      ) +
      F(
        band(a, b, t => 0.42 + 0.06 * Math.sin(t * 5), 1.1),
        Z.co
      );
    const bands = (o.bands || [])
      .map(([a, b, Z]) => {
        const id = 'vsp' + ++nb;
        return (
          `<clipPath id="${id}"><path d="${ringed(a, b)}"/></clipPath><g clip-path="url(#${id})">${tone(Z, a - 8, b + 8)}</g>` +
          F(lineAt(a, 1.3) + lineAt(b, 1.3), M.t)
        );
      })
      .join('');
    f.at = at;
    f.svg = piece(O, M, {
      as: 'wood',
      lit: [band(u0, u1, -1.2, t => -0.14 + 0.05 * Math.sin(t * 9))],
      shade: [band(u0, u1, t => 0.4 + 0.05 * Math.sin(t * 8), 1.2)],
      deep: [band(u0, u1, 0.8, 1.2)],
      over:
        bands +
        (o.grooves || []).map(u => F(lineAt(u, 1.5), M.t) + F(lineAt(u + 2.6, 0.8), M.cl, 0.8)).join('') +
        (o.over ? o.over(f) : '') +
        F(
          (o.shine || [[0.1, 0.9]])
            .map(([a, b]) =>
              band(
                mix(u0, u1, a),
                mix(u0, u1, b),
                t => -0.56 - 0.1 * Math.sin(PI * t),
                t => -0.56 + 0.12 * Math.sin(PI * t)
              )
            )
            .join(''),
          M.cl,
          0.9 * s
        ),
      moon: 4,
      warm: 4,
      w: o.w || 4.8
    });
    return f;
  };
  // a ball that a joint turns on
  const ball = (x, y, r, M, o = {}) => {
    const c = (dx, dy, q, z = 1) =>
      `<ellipse cx="${(x + dx * r).toFixed(1)}" cy="${(y + dy * r).toFixed(1)}" rx="${(q * r).toFixed(1)}" ry="${(q * r * z).toFixed(1)}"`;
    const id = 'vba' + ++nb;
    return (
      `<circle cx="${x}" cy="${y}" r="${r + 2.2}" fill="${M.t}"/><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath>` +
      `<g clip-path="url(#${id})"><circle cx="${x}" cy="${y}" r="${r}" fill="${M.co}"/>` +
      c(-0.18, -0.16, 0.92) +
      ` fill="${M.c}"/>` +
      c(-0.32, -0.3, 0.62) +
      ` fill="${M.cj}"/>` +
      c(0.1, 0.12, 1.08) +
      ` fill="none" stroke="${M.fr}" stroke-width="${(r * 0.1).toFixed(1)}" opacity=".5"/>` +
      (o.pin === 0
        ? ''
        : c(0.06, 0.06, 0.24) +
          ` fill="${M.t}"/>` +
          c(0.03, 0.03, 0.17) +
          ` fill="${MAT.GO.c}"/>` +
          c(-0.02, -0.03, 0.07) +
          ` fill="${MAT.GO.cl}"/>`) +
      c(-0.42, -0.44, 0.19, 0.8) +
      ` fill="${M.cl}"/></g>`
    );
  };
  return { MAT, PAINT, piece, lacquer, lip, chip, crack, spindle, ball };
};
let nb = 0;
module.exports = {
  ...K,
  U,
  H,
  MAT,
  PAINT,
  turned,
  lift,
  pens,
  box: H.box,
  lookup: H.lookup,
  put: H.put,
  dot: U.dot,
  DEG,
  blend,
  sm,
  flat,
  line,
  ...pens(MAT, PAINT, K.piece),
  art: 0
};
