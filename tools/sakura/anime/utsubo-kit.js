// What the drawings of Utsubo share: the matters of a plant by night, and the pens that draw them. Everything the drinking flower is
// made of is one of these: a VINE (a strand of wood, a root), a TWIST (a limb of strands turning round one another), a LEAF (two halves
// on a rib, veins, an edge that may turn over and show its inside), LASHES, a DROP of glue. Flat tones and ink are those of kage-kit.js.
// The parts (utsubo-head.js, -body.js, -arms.js, -cloth.js, -things.js) take their pens as an argument: utsubo-art-kit.js makes pens with
// the same names (pens() below, with its own colours, its own `piece` and what it engraves), so both drawings have the same outlines.
// A middle line is a list of [x, y, half width]; an outline, as in kage-kit.js, a list of [x, y, flag] (1 corner, 2 open, 3 both).
const K = require('./kage-kit.js');
const { INK, WARM, F, blend, clamp, mix, sm, far, path, line, ribbon, limb } = K,
  PI = Math.PI;
const noise = K.I.bruit;

const m = (c, cj, co, cn, cl, fr = WARM, t = INK) => ({ c, cj, co, cn, cl, fr, t });
const MAT = {
  IV: m('#d3c4bf', '#f8efdd', '#9a86a2', '#63507e', '#fffdf0'), // ivory: the pitcher, the young wood
  BK: m('#776a92', '#a89bbd', '#4b406f', '#2f2750', '#dcd3ee'), // grey-violet bark
  BD: m('#5b5080', '#8074a0', '#3c335f', '#272045', '#b8aedb'), // the same, on the far side
  JA: m('#3f9a78', '#6cc29a', '#24675f', '#17404c', '#c4f2d6'), // jade: the outside of the leaves
  JD: m('#2d7265', '#4b9a80', '#1c4f56', '#143644', '#96d3bd'), // jade on the far side
  PL: m('#6b2f5c', '#a85489', '#44204c', '#2b1339', '#f4c2e0'), // plum: their inside
  PD: m('#52264f', '#7d3f6e', '#371a42', '#241032', '#d3a0cd'), // plum on the far side
  WH: m('#8d4275', '#cb78a6', '#5b2b5c', '#371843', '#ffd3ea'), // the whip: a plum that is seen by night
  LQ: m('#83295a', '#cf6585', '#511b4a', '#321038', '#ffdcd8', '#ffb060'), // the rim: a collar of lacquer
  TH: m('#d9ccd0', '#fff6e2', '#9a86a6', '#66527f', '#ffffff'), // thorns, claws, lashes
  AM: m('#ffb347', '#ffd98c', '#dc7430', '#96402f', '#fff5cc', '#fff0c0', '#4a1c36'), // amber, as light
  DRY: '#56407c' // where a leaf begins to wither
};

// a middle line, its points close together and its width as smooth as its way: at(t, k): the point at t (0 root, 1 tip), k across (-1
// to 1)
const along = P => {
  const n = P.length - 1,
    s = 12,
    L = line(
      P.map(q => [q[0], q[1], 1]),
      s
    ),
    h = i => (P[clamp(i, 0, n)][2] === undefined ? 1 : P[clamp(i, 0, n)][2]);
  return K.along(
    L.map((q, j) => {
      const i = Math.min(n - 1, Math.floor(j / s)),
        t = j / s - i,
        a = h(i - 1),
        b = h(i),
        c = h(i + 1),
        d = h(i + 2);
      const v = 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
      return [q[0], q[1], Math.max(0.4, Math.min(v, Math.max(b, c) * 1.12))];
    }),
    1
  );
};

// a circle, as a path: two arcs from its left (box() of utsubo-front34.js reads them)
const dot = (x, y, r) => {
  const q = r.toFixed(1),
    two = (2 * r).toFixed(1);
  return `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${q} ${q} 0 1 0 ${two} 0a${q} ${q} 0 1 0 -${two} 0Z`;
};

// ---------- where the moon is, for a line: more than 0 when its side k = -1 looks at it
const LIGHT = [-0.8, -0.6];
const facing = A => t => {
  const a = A.at(t - 0.02, 0),
    b = A.at(t + 0.02, 0),
    d = far(a, b) || 1;
  return ((b[1] - a[1]) * LIGHT[0] - (b[0] - a[0]) * LIGHT[1]) / d;
};
// the two edges of a line as one outline. o.root, o.end: open there; o.edge(t, side): how far the edge is, 1 the half width
const around = (A, o = {}) => {
  const e = o.edge || (() => 1),
    l = A.side(0, 1, t => -e(t, -1)),
    r = A.side(0, 1, t => e(t, 1)),
    P = [...l, ...r.reverse()],
    n = l.length;
  const tt = P.map((_, i) => (i < n ? i : 2 * n - 1 - i) / (n - 1));
  return {
    P,
    open: P.map((_, i) => (o.root && i === P.length - 1) || (o.end && i === n - 1) || false),
    k: tt.map(t => mix(1, o.fine === undefined ? 0.4 : o.fine, sm(0.6, 1, t))),
    r: tt.map(t => (o.root ? sm(0, 0.16, t) : 1) * mix(1, 0.3, sm(0.7, 1, t)))
  };
};
// the light and the shadow along a line, each on the side where it falls, as wide as that side is turned
const sides = (A, lit, shade, seed = 1) => {
  const f = facing(A),
    b = noise(seed),
    w = (s, k) => t => k * 1.15 * (1 - s(t) * (0.84 + 0.32 * b(t * 7 + k)));
  const band = (g, z) =>
    [-1, 1]
      .map(k => {
        const s = t => clamp(g(k < 0 ? f(t) : -f(t)) * z, 0, 1.6);
        if (![0, 0.2, 0.4, 0.6, 0.8, 1].some(t => s(t) > 0.1)) return '';
        return A.strip(0, 1, k * 1.15, w(s, k));
      })
      .filter(Boolean);
  return { lit: band(v => sm(-0.12, 0.7, v), lit), shade: band(v => sm(-0.12, 0.6, -v), shade) };
};

// ---------- the pens. etch: what is engraved over the tones, nothing in the film look: vine(A, facing), leaf(vein, s, T, gap), turn(O,
// Q)
const pens = (MAT, piece, etch = {}) => {
  // ---------- a strand of wood, a root, a stalk. o: root, end (open), grain (how many lines run along it), knots [t...], lit, shade, w
  const vine = (P, M, o = {}) => {
    const A = along(P),
      S = sides(A, o.lit || 0.8, o.shade || 0.78, o.seed || P.length + Math.round(P[0][0])),
      r = noise((o.seed || 1) + 11);
    let over = '';
    for (let i = 0; i < (o.grain === undefined ? 2 : o.grain); i++) {
      const k0 = mix(-0.5, 0.6, (i + 0.5) / (o.grain || 2)) + 0.14 * (r(i * 3.1) - 0.5),
        u = 0.05 + 0.3 * r(i * 5 + 1),
        v = Math.min(0.97, u + 0.34 + 0.4 * r(i * 7 + 2));
      over += F(
        A.thin(t => k0 + 0.2 * Math.sin(t * 4 + i * 2), u, v, o.gw || 1.6),
        M.t,
        0.8
      );
    }
    for (const t of o.knots || []) {
      const [x, y] = A.at(t, 0.05),
        h = far(A.at(t, -1), A.at(t, 1)) * 0.5,
        a = A.at(t - 0.03, 0),
        b = A.at(t + 0.03, 0),
        dir = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / PI;
      over +=
        `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${dir.toFixed(0)})">` +
        `<ellipse rx="${(h * 0.62).toFixed(1)}" ry="${(h * 0.34).toFixed(1)}" fill="${M.co}" stroke="${M.t}" stroke-width="2"/>` +
        `<ellipse rx="${(h * 0.26).toFixed(1)}" ry="${(h * 0.13).toFixed(1)}" fill="${M.cn}"/></g>`;
    }
    return piece(around(A, o), M, {
      ...S,
      deep: o.deep,
      over: over + (etch.vine ? etch.vine(A, facing(A), M) : '') + (o.over || ''),
      under: o.under,
      moon: o.moon === undefined ? 4.4 : o.moon,
      warm: o.warm === undefined ? 3.4 : o.warm,
      w: o.w || 4.6,
      min: o.min
    });
  };

  // ---------- a limb of strands turning slowly round one another, from A to B. o: as limb() of kage-kit.js, and
  // n: strands, turns: how many times round, phase; mats: the matter of each strand; k: how thick they are
  const twist = (A, B, M, o) => {
    const f = limb(A, B, o),
      l = f.len,
      n = o.n || 4,
      u0 = -o.ra,
      u1 = l + o.rb,
      runs = [];
    for (let i = 0; i < n; i++) {
      let R = [];
      const put = () => {
        if (R.length > 3) runs.push({ P: R, i, z: R.reduce((s, q) => s + q[3], 0) / R.length });
        R = [];
      };
      for (let j = 0; j <= 60; j++) {
        const u = mix(u0, u1, j / 60),
          ph = (o.phase || 0) + 2 * PI * (i / n + ((o.turns || 0.6) * (u - u0)) / (u1 - u0)),
          z = Math.cos(ph),
          c = clamp(u, 0, l);
        const mid = (f.v(c, 0) + f.v(c, 1)) / 2,
          half = (f.v(c, 1) - f.v(c, 0)) / 2,
          end = Math.sqrt(clamp(1 - Math.max(0, -u / o.ra, (u - l) / o.rb) ** 2, 0.02, 1));
        if (z < -0.22) {
          put();
          continue;
        }
        R.push([
          ...f(u, mid + half * end * Math.sin(ph) * 0.78),
          half * end * (o.k || 0.5) * (0.5 + 0.5 * Math.max(0, z)) * (1 + 0.1 * Math.sin(u * 0.05 + i * 2)),
          z
        ]);
      }
      put();
    }
    runs.sort((a, b) => a.z - b.z);
    const strands = runs
      .map((q, j) =>
        vine(
          q.P.filter((_, i, L) => i % 4 === 0 || i === L.length - 1).map(p => p.slice(0, 3)),
          (o.mats || [M])[q.i % (o.mats || [M]).length],
          {
            grain: o.grain === undefined ? 2 : o.grain,
            w: 3.8,
            moon: 3,
            warm: 2.4,
            fine: 1,
            seed: q.i * 7 + j + 3,
            knots: (o.knots || {})[q.i],
            shade: 1,
            lit: 0.9
          }
        )
      )
      .join('');
    f.svg = piece(
      f.O,
      { ...M, c: M.cn },
      { over: strands + F(f.band(u0, u1, 0.72, 1.12), M.cn, 0.4) + (o.over || ''), moon: 5, warm: 4.6, w: 5.2 }
    );
    return f;
  };

  // ---------- a leaf along its rib. M: its outside, N: its inside. o: veins (how many on each side), reach (how far they climb), lit:
  // which half is in the light (-1, 1; by itself otherwise), wave [height, how many], bites [[t, side, depth, width]], root: open at
  // its foot, turns [[t0, t1, side, depth]]: where the edge rolls over; rib: its width; flush: a colour that comes in from the edge;
  // dry: from where its tip is withered (0 to 1)
  const leaf = (P, M, N, o = {}) => {
    const A = along(P),
      f = facing(A),
      s = o.lit || (f(0.35) + f(0.65) > 0 ? -1 : 1),
      n = o.veins === undefined ? 9 : o.veins,
      reach = o.reach || 0.13,
      [wh, wn] = o.wave || [0.05, 7];
    const edge = (t, k) =>
      (1 + wh * Math.sin((t * wn * PI * 2) / 2 + k * 1.7) * sm(0.02, 0.2, t)) *
      (1 - (o.bites || []).reduce((q, b) => q + (b[1] === k ? b[2] * Math.exp(-(((t - b[0]) / (b[3] || 0.02)) ** 2)) : 0), 0));
    const vein = (t, k, z = 0.94, lag = 0) =>
      [...Array(9)].map((_, i) => {
        const q = i / 8;
        return A.at(Math.min(0.995, t + lag + reach * Math.pow(q, 1.25)), k * z * q * edge(t, k));
      });
    const wedge = (t, k, h) => {
      const a = vein(t, k),
        b = vein(t, k, 0.9, h);
      return path([...a, ...b.reverse()]);
    };
    const T = [...Array(n)].map((_, i) => mix(0.05, 0.84, (i + 0.3) / n)),
      lit = [A.strip(0.0, 1, s * 0.02, s * 1.2)],
      gap = 0.8 / Math.max(1, n);
    // the side in the light: a shadow under each vein. The other one: dark, with a paler lip along each vein
    const shade = T.map(t => wedge(t, s, gap * 0.26)),
      dark = [A.strip(0, 1, -s * 0.0, -s * 1.2)],
      pale = T.map(t => wedge(t, -s, gap * 0.4));
    const ribs = (k, c, w, op) => F(T.map(t => ribbon(vein(t, k).map((p, i) => [...p, w * (1 - i / 9)]))).join(''), c, op);
    const rib = o.rib || 3.4,
      mid = A.side(0, 0.985, 0),
      L = mid.length - 1;
    const midrib =
      F(ribbon(mid.map((p, i) => [...p, rib * mix(1, 0.16, i / L) + 1.5])), M.t) +
      F(ribbon(mid.map((p, i) => [...p, rib * mix(1, 0.16, i / L)])), blend(M.cj, M.cl, 0.5));
    const flush = o.flush
      ? F(
          A.strip(0.1, 1, s * 1.2, t => s * (1.2 - 0.5 * sm(0, 0.6, t))) +
            A.strip(0.1, 1, -s * 1.2, t => -s * (1.2 - 0.5 * sm(0, 0.6, t))),
          o.flush,
          0.34
        )
      : '';
    // the withered tip: it starts along the veins, in two steps
    const dry = (t, c, op) =>
      F(
        path([
          ...vein(t, -1, 1.2).reverse(),
          ...vein(t, 1, 1.2),
          ...A.side(Math.min(0.99, t + reach), 1, 1.2),
          ...A.side(Math.min(0.99, t + reach), 1, -1.2).reverse()
        ]),
        c,
        op
      );
    const tip = o.dry ? dry(o.dry, MAT.DRY, 0.74) + dry(o.dry + (1 - o.dry) * 0.36, MAT.PL.c, 0.86) : '';
    let out = piece(around(A, { ...o, edge, fine: 0.6 }), M, {
      lit,
      shade: [],
      deep: [],
      moon: o.moon === undefined ? 5 : o.moon,
      warm: o.warm === undefined ? 4 : o.warm,
      w: o.w || 5,
      under: '',
      over:
        F(dark.join(''), M.co) +
        F(shade.join(''), M.c) +
        F(pale.join(''), M.c, 0.6) +
        flush +
        tip +
        (o.dark
          ? F(
              A.strip(0, o.dark, -1.3, t => 1.3 - 0.2 * t),
              M.cn,
              0.62
            )
          : '') +
        ribs(s, blend(M.cj, M.cl, 0.75), 1.5, 0.95) +
        ribs(-s, M.cj, 1.2, 0.75) +
        (etch.leaf ? etch.leaf(vein, s, T, gap, M) : '') +
        midrib +
        (o.over || '')
    });
    for (const [a, b, k, h] of o.turns || []) out += turned(A, a, b, k, h, edge, N || M, M);
    return out;
  };
  // the edge of a leaf rolled over: its inside, and the shadow it throws on the leaf
  const turned = (A, a, b, k, h, edge, N, M) => {
    const m = 22,
      at = i => mix(a, b, i / m),
      roll = i => h * Math.pow(Math.sin((PI * i) / m), 0.8),
      O = [],
      Q = [],
      S = [];
    for (let i = 0; i <= m; i++) {
      const t = at(i),
        e = edge(t, k);
      O.push(A.at(t, k * (e + 0.035 * Math.sin((PI * i) / m))));
      Q.push(A.at(t, k * (e - roll(i))));
      S.push(A.at(t, k * (e - roll(i) * 1.32)));
    }
    const P = [...O, ...Q.slice(1, -1).reverse()],
      in_ = z => path([...Q, ...O.map((p, i) => [mix(p[0], Q[i][0], z), mix(p[1], Q[i][1], z)]).reverse()]);
    return (
      F(path([...Q, ...S.reverse()]), M.cn, 0.5) +
      piece({ P, open: P.map(() => false) }, N, {
        over: etch.turn ? etch.turn(O, Q, N) : '',
        shade: [in_(0.52)],
        lit: [path([...O, ...O.map((p, i) => [mix(p[0], Q[i][0], 0.3), mix(p[1], Q[i][1], 0.3)]).reverse()])],
        moon: 3,
        warm: 3,
        w: 4
      })
    );
  };

  // ---------- lashes, thorns: all in one stroke of ink. L: middle lines [x, y, half width], the last one thin
  const lashes = (L, M, o = {}) => {
    const R = L.map(P => line(P)),
      w = o.w || 4;
    return (
      F(
        R.map(Q => ribbon(Q.map(p => [p[0], p[1], p[2] + w / 2]))).join('') +
          R.map(Q => {
            const p = Q[Q.length - 1];
            return dot(p[0], p[1], p[2] + w * 0.42);
          }).join(''),
        M.t
      ) +
      F(R.map(ribbon).join(''), M.c) +
      F(
        R.map(Q => ribbon(Q.map((p, i) => [p[0] - p[2] * 0.3, p[1] - p[2] * 0.3, p[2] * 0.45 * (1 - (i / Q.length) * 0.4)]))).join(''),
        M.cj
      )
    );
  };
  // ---------- a drop of glue: amber, with its light around it. o.halo: 0 without
  const drop = (x, y, r, o = {}) => {
    const A = MAT.AM,
      c = (dx, dy, q, f, op = 1) => F(dot(x + dx * r, y + dy * r, q * r), f, op);
    return (
      (o.halo === 0 ? '' : c(0, 0, 2.5, A.c, 0.13) + c(0, 0, 1.75, A.c, 0.2)) +
      F(dot(x, y, r + (o.w || 2)), A.t) +
      c(0, 0, 1, A.co) +
      c(-0.1, -0.12, 0.84, A.c) +
      c(-0.22, -0.24, 0.52, A.cj) +
      c(-0.34, -0.38, 0.24, '#ffffff')
    );
  };
  return { MAT, piece, vine, twist, leaf, lashes, drop };
};

// a drawing made k times smaller (or larger) about a point, its lines of ink as thick as they were: only the points of its paths move
const about = (svg, [cx, cy], k) => {
  const z = (v, c) => +(c + (v - c) * k).toFixed(1),
    n = v => +(v * k).toFixed(1);
  const one = d =>
    d
      .replace(/a([\d.]+) [\d.]+ 0 1 0 (-?[\d.]+) 0/g, (_, r, x) => `@${n(r)} ${n(x)}@`)
      .split(/(@[^@]*@)/)
      .map((s, i) => {
        if (i % 2) {
          const [r, x] = s.slice(1, -1).split(' ');
          return `a${r} ${r} 0 1 0 ${x} 0`;
        }
        let j = 0;
        return s.replace(/-?[\d.]+/g, v => z(+v, j++ % 2 ? cy : cx));
      })
      .join('');
  return svg.replace(/ d="([^"]*)"/g, (_, d) => ` d="${one(d)}"`);
};
module.exports = { ...K, about, along, noise, facing, around, sides, dot, pens, ...pens(MAT, K.piece), art: 0 };
