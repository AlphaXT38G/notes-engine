// What grows in the garden (garden.mjs), in facets: leaves, ferns, bamboo, a tree and its foliage, pitcher plants, sundews, lotus.
import { sub, add, mul, cross, unit, lerp, lerp3, hex } from "./facets.mjs";
import { at, quad, tube, chunk } from "./shapes.mjs";

const side = (d, up) => {
  const s = cross(d, up);
  return Math.hypot(...s) < 0.05 ? [1, 0, 0] : unit(s);
};
// one leaf from p towards dir: a spine that droops, two halves folded along it; notch: how deep its edge is cut (a torn leaf)
export const leaf = (S, p, dir, len, w, m, { droop = 0.45, n = 4, fold = 0.3, up = [0, 1, 0], notch = 0, m2 = m } = {}) => {
  const d = unit(dir),
    s = side(d, up),
    u = cross(s, d),
    P = k => add(add(p, mul(d, len * k)), mul(up, -droop * len * k * k)),
    W = k => w * Math.pow(Math.sin(Math.PI * Math.min(1, 0.08 + 0.92 * Math.pow(k, 0.72))), 0.8);
  for (let i = 0; i < n; i++) {
    const [k0, k1] = [i / n, (i + 1) / n],
      [a, b] = [P(k0), P(k1)];
    for (const q of [-1, 1]) {
      const e = (k, o, cut) => add(o, add(mul(s, q * W(k) * 0.5 * cut), mul(u, fold * W(k) * 0.5)));
      if (notch && i > 0 && i < n - 1) {
        // a finger of the leaf, then the gap before the next one
        S.tri(a, b, e(k0, a, 1 - notch), q < 0 ? m : m2);
        S.tri(b, e(k0, a, 1 - notch), e(lerp(k0, k1, 0.85), lerp3(a, b, 0.7), 1), q < 0 ? m : m2);
      } else quad(S, a, b, e(k1, b, 1), e(k0, a, 1), q < 0 ? m : m2);
    }
  }
};
// a kite of two facets: the smallest leaf there is
export const kite = (S, p, d, len, w, m, up = [0, 1, 0]) => {
  const s = side(d, up),
    t = add(p, mul(d, len)),
    c = add(p, mul(d, len * 0.42));
  S.tri(p, t, add(c, mul(s, w / 2)), m);
  S.tri(p, t, add(c, mul(s, -w / 2)), m);
};
export const fern = (S, p, dir, len, m, { pairs = 13, droop = 0.7, w = 0.34 } = {}) => {
  const d = unit(dir),
    P = k => add(add(p, mul(d, len * k)), [0, -droop * len * k * k, 0]);
  for (let i = 1; i <= pairs; i++) {
    const k = i / (pairs + 1),
      a = P(k),
      t = unit(sub(P(k + 0.02), P(k - 0.02))),
      s = side(t, [0, 1, 0]),
      l = len * w * Math.pow(Math.sin(Math.PI * Math.min(1, 0.16 + 0.84 * k)), 0.8);
    for (const q of [-1, 1]) kite(S, a, unit(add(mul(s, q), add(mul(t, 0.55), [0, -0.22 + S.r() * 0.14, 0]))), l, (len / pairs) * 0.95, m);
  }
  tube(S, [0, 0.25, 0.5, 0.75, 1].map(P), k => len * 0.012 * (1.2 - k), m, { n: 3, caps: false });
};
export const ferns = (S, p, len, m, n = 9) => {
  const a0 = S.r() * 6;
  for (let i = 0; i < n; i++) {
    const a = a0 + (i / n) * Math.PI * 2 + (S.r() - 0.5) * 0.5;
    fern(S, p, [Math.cos(a), 0.75 + S.r() * 0.7, Math.sin(a)], len * (0.7 + S.r() * 0.5), m);
  }
};
export const tuft = (S, p, h, m, n = 7) => {
  for (let i = 0; i < n; i++) {
    const a = S.r() * 6.28,
      l = h * (0.5 + S.r() * 0.6),
      b = add(p, [Math.cos(a) * h * 0.18, 0, Math.sin(a) * h * 0.18]),
      w = h * 0.05;
    S.tri(add(b, [-w, 0, 0]), add(b, [w, 0, 0]), add(b, [Math.cos(a) * l * 0.5, l, Math.sin(a) * l * 0.4]), m);
  }
};
export const bamboo = (S, [x, y, z], h, lean, M) => {
  const n = Math.round(h / 0.62),
    P = k => [x + lean * h * k * k, y + h * k, z],
    r = 0.075 + h * 0.004;
  for (let i = 0; i < n; i++) {
    const a = P(i / n),
      b = P((i + 0.94) / n);
    tube(S, [a, b], r * (1.05 - (0.5 * i) / n), M.bamboo, { n: 6, caps: false });
    tube(S, [b, P((i + 1) / n)], r * (1.25 - (0.5 * i) / n), M.bamboo2, { n: 6, caps: false });
    if (i > n * 0.38)
      for (let j = 0; j < 2; j++) {
        const s = S.r() * 6.28,
          e = add(b, [Math.cos(s) * (0.5 + S.r() * 0.6), 0.25 + S.r() * 0.3, Math.sin(s) * 0.5]);
        tube(S, [b, e], 0.014, M.bamboo2, { n: 3, caps: false });
        for (let q = 0; q < 5; q++)
          kite(
            S,
            lerp3(b, e, 0.5 + q * 0.12),
            unit([Math.cos(s) * 0.7 + (S.r() - 0.5), -0.45 - S.r() * 0.5, (S.r() - 0.5) * 1.2]),
            0.5 + S.r() * 0.3,
            0.09,
            S.r() < 0.5 ? M.leaf : M.leaf2
          );
      }
  }
};
// an old trunk: ridges of bark that run along it, turn a little, open here and there
export const trunk = (S, pts, r, m, { n = 13, m2 = m, sub: q = 5, deep = 0.22 } = {}) => {
  const P = smooth(pts, q),
    last = P.length - 1,
    f = Array.from({ length: n }, () => [S.r() * 6.28, 0.5 + S.r()]),
    // the moss keeps to a few long patches
    [ma, mb] = [S.r() * 6.28, S.r() * 6.28],
    moss = (i, j) => Math.sin((j / n) * 6.283 + ma + i * 0.12) + 0.8 * Math.sin(i * 0.37 + mb) > 1.25 + S.r() * 0.3;
  let A = null;
  P.forEach((p, i) => {
    const d = unit(sub(P[Math.min(last, i + 1)], P[Math.max(0, i - 1)])),
      x = side(d, [0.02, 0, 1]),
      y = cross(d, x),
      R = r(i / last),
      B = f.map(([a, w], j) => {
        const t = ((j + (S.r() - 0.5) * 0.35) / n) * 6.283 + i * 0.045,
          g = R * (1 + deep * (j % 2 ? -1 : 0.6) * w + deep * 0.5 * Math.sin(i * 0.8 + a));
        return add(p, add(mul(x, Math.cos(t) * g), mul(y, Math.sin(t) * g)));
      });
    if (A) for (let j = 0; j < n; j++) quad(S, A[j], A[(j + 1) % n], B[(j + 1) % n], B[j], moss(i, j) ? m2 : m);
    A = B;
  });
};
// more points on a line, so that it bends without a corner
export const smooth = (P, n = 4) => {
  const O = [];
  for (let i = 0; i + 1 < P.length; i++)
    for (let j = 0; j < n; j++) {
      const k = j / n,
        [a, b, c, d] = [P[Math.max(0, i - 1)], P[i], P[i + 1], P[Math.min(P.length - 1, i + 2)]];
      O.push(
        [0, 1, 2].map(
          v =>
            0.5 *
            (2 * b[v] +
              (c[v] - a[v]) * k +
              (2 * a[v] - 5 * b[v] + 4 * c[v] - d[v]) * k * k +
              (3 * b[v] - a[v] - 3 * c[v] + d[v]) * k * k * k)
        )
      );
    }
  O.push(P[P.length - 1]);
  return O;
};
// a head of leaves: a dark heart, and leaves all around it that catch the light
export const foliage = (S, p, r, M, n = 34, pick = () => (S.r() < 0.68 ? M.leaf : M.leaf2)) => {
  if (r > 0.7)
    chunk(S, at(p[0], p[1] - r * 0.62, p[2], { ry: S.r() * 360 }), [r * 1.5, r * 1.15, r * 1.4], M.leafDark, { cuts: 10, foot: false });
  for (let i = 0; i < n; i++) {
    const u = S.r() * 2 - 1,
      a = S.r() * 6.283,
      q = Math.sqrt(1 - u * u),
      d = [Math.cos(a) * q, u * 0.8, Math.sin(a) * q],
      o = add(p, mul(d, r * (0.5 + S.r() * 0.3)));
    leaf(S, o, unit(add(d, [0, -0.15, 0])), r * (0.55 + S.r() * 0.3), r * (0.32 + S.r() * 0.14), pick(d), {
      n: 2,
      droop: 0.35,
      fold: 0.35
    });
  }
};
// a tree: it forks, each fork thinner; ends: what is hung at the tips
export const grow = (S, p, d, len, r, depth, m, ends, { spread = 0.62, lift = 0.12 } = {}) => {
  const P = [p];
  let q = p,
    v = unit(d);
  for (let i = 0; i < 4; i++) {
    v = unit(add(v, [(S.r() - 0.5) * 0.34, (S.r() - 0.5) * 0.2 + lift * 0.4, (S.r() - 0.5) * 0.34]));
    q = add(q, mul(v, len / 4));
    P.push(q);
  }
  tube(S, P, k => r * (1 - 0.34 * k), m, { n: depth > 2 ? 8 : 5, caps: false });
  if (depth <= 0) return ends(q, v, r);
  if (depth === 1) ends(q, v, r);
  const n = S.r() < 0.4 ? 3 : 2,
    a0 = S.r() * 6.28;
  for (let i = 0; i < n; i++) {
    const a = a0 + (i / n) * 6.283,
      s = side(v, [0.1, 1, 0]),
      u = cross(s, v),
      o = add(mul(s, Math.cos(a)), mul(u, Math.sin(a)));
    grow(S, q, unit(add(v, mul(o, spread * (0.8 + S.r() * 0.6)))), len * (0.7 + S.r() * 0.16), r * 0.64, depth - 1, m, ends, {
      spread,
      lift
    });
  }
};
// a hanging vine with its little leaves, sometimes a flower at its end
export const vine = (S, p, len, M, { flower = 0.4, k = 1 } = {}) => {
  const P = [];
  for (let i = 0; i <= 6; i++) P.push(add(p, [Math.sin(i * 1.3 + p[0]) * 0.06 * k * i * 0.4, (-len * i) / 6, (S.r() - 0.5) * 0.05 * k]));
  tube(S, P, 0.012 * k, M.vine, { n: 3, caps: false });
  const n = Math.round(len / (0.17 * k));
  for (let i = 1; i < n; i++) {
    const a = (i / n) * 6,
      j = Math.min(5, Math.floor(a));
    kite(S, lerp3(P[j], P[j + 1], a - j), unit([S.r() - 0.5, -0.55, S.r() - 0.7]), 0.2 * k, 0.11 * k, S.r() < 0.6 ? M.leaf : M.leaf2);
  }
  if (S.r() < flower) bloom(S, P[6], 0.17 * k, M.petal, [0, -1, -0.4]);
};
export const bloom = (S, p, r, m, d = [0, 1, -0.5], n = 5) => {
  const v = unit(d),
    s = side(v, [0.2, 1, 0.1]),
    u = cross(s, v);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283;
    kite(S, p, unit(add(add(mul(s, Math.cos(a)), mul(u, Math.sin(a))), mul(v, 0.45))), r, r * 0.62, m, v);
  }
};
// ── those that eat ──
// a pitcher: its belly, its ribbed lip (lower in front), its lid; the light it lures with comes out of its mouth
export const pitcher = (S, f, M, { light = 1, R = 3, hr = 1, halo = 0.8, c = "#ff7f9e", open = 0.55, foot } = {}) => {
  const n = 10,
    // its axis leans as it goes down; the mouth is cut at a slant
    prof = [
      [0.04, -1.3, 0.05],
      [0.17, -1.22, 0.03],
      [0.28, -1.02, 0],
      [0.32, -0.76, -0.01],
      [0.29, -0.48, 0],
      [0.23, -0.22, 0.01],
      [0.25, 0, 0]
    ],
    ring = ([r, y, z], i) =>
      Array.from({ length: n }, (_, j) => {
        const a = ((j + (i % 2) * 0.5) / n) * 6.283,
          sl = i === prof.length - 1 ? 0.3 : i === prof.length - 2 ? 0.12 : 0;
        return f([Math.cos(a) * r, y + Math.sin(a) * r * sl * 1.6, z + Math.sin(a) * r]);
      }),
    Rn = prof.map(ring);
  for (let i = 1; i < Rn.length; i++)
    for (let j = 0; j < n; j++)
      quad(S, Rn[i - 1][j], Rn[i - 1][(j + 1) % n], Rn[i][(j + 1) % n], Rn[i][j], S.r() < 0.16 ? M.spot : i > 3 ? M.pitcher : M.pitcher2);
  // the two wings that run down its front
  for (const s of [-0.1, 0.1])
    for (let i = 1; i < 6; i++) {
      const w = k => {
        const [r, y, z] = prof[k];
        return [
          [s, y, z - Math.sqrt(Math.max(0, r * r - s * s))],
          [s * 1.8, y, z - r - 0.07]
        ].map(f);
      };
      const [a, b] = w(i),
        [d, e] = w(i + 1 > 6 ? 6 : i + 1);
      quad(S, a, b, e, d, M.lip2);
    }
  // the lip, rib by rib
  const N = 22,
    lip = (j, r, up) => {
      const a = (j / N) * 6.283;
      return f([Math.cos(a) * r, Math.sin(a) * r * 0.48 + up, Math.sin(a) * r]);
    };
  for (let j = 0; j < N; j++) {
    const m = j % 2 ? M.lip : M.lip2;
    quad(S, lip(j, 0.24, 0), lip(j + 1, 0.24, 0), lip(j + 1, 0.35, 0.05), lip(j, 0.35, 0.05), m);
    quad(S, lip(j, 0.35, 0.05), lip(j + 1, 0.35, 0.05), lip(j + 1, 0.31, -0.06), lip(j, 0.31, -0.06), m);
    S.tri(lip(j, 0.24, 0), lip(j + 1, 0.24, 0), f([0, -0.1, 0]), M.maw);
  }
  // the lid, held up behind
  leaf(
    S,
    f([0, 0.14, 0.27]),
    sub(f([0, 0.14 + open, 0.27 - (1 - open) * 1.1]), f([0, 0.14, 0.27])),
    0.78 * Math.hypot(...sub(f([0, 1, 0]), f([0, 0, 0]))),
    0.62 * Math.hypot(...sub(f([1, 0, 0]), f([0, 0, 0]))),
    M.lid,
    { droop: 0.3, up: unit(sub(f([0, 0.4, 1]), f([0, 0, 0]))), m2: M.pitcher }
  );
  if (foot) tube(S, foot(f([0, -1.3, 0.05])), k => 0.05 * (1.1 - k * 0.4), M.vine, { n: 5 });
  if (light) S.light(f([0, 0.12, -0.12]), { R, k: light, hr, halo, c: hex(c), via: [150, 60, 130] });
};
// a sundew: a stalk that curls, its tentacles, a drop of light at the end of each
export const sundew = (S, p, h, M, lean = 0.4) => {
  const P = [];
  for (let i = 0; i <= 12; i++) {
    const k = i / 12,
      a = Math.max(0, k - 0.62) * 13;
    P.push(
      k < 0.62
        ? add(p, [lean * h * k * k, h * k * 1.25, 0])
        : add(P[7], [lean * h * 0.1 + h * 0.13 * Math.sin(a) + h * 0.05 * a * 0.2, h * 0.13 * (1 - Math.cos(a)) * 0.9 + h * 0.06, 0.02 * a])
    );
  }
  tube(S, P, k => h * 0.02 * (1.2 - 0.6 * k), M.vine, { n: 5 });
  for (let i = 4; i < 12; i++)
    for (let j = 0; j < 3; j++) {
      const a = (j / 3) * 6.28 + i,
        o = lerp3(P[i], P[i + 1], S.r()),
        e = add(o, [Math.cos(a) * h * 0.09, Math.sin(a) * h * 0.09, -S.r() * h * 0.05]);
      tube(S, [o, e], h * 0.0045, M.lip, { n: 3, caps: false });
      chunk(S, at(e[0], e[1] - h * 0.013, e[2]), [h * 0.022, h * 0.022, h * 0.022], S.r() < 0.4 ? M.dew : M.lip, { cuts: 4 });
    }
};
export const lotus = (S, p, r, M) => {
  for (const [n, k, up] of [
    [8, 1, 0.35],
    [7, 0.85, 0.9],
    [5, 0.65, 2]
  ])
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283 + k * 3;
      leaf(S, p, [Math.cos(a), up, Math.sin(a)], r * k, r * 0.5, M.petal, { n: 2, droop: -0.2, fold: 0.5 });
    }
  chunk(S, at(...p), [r * 0.3, r * 0.35, r * 0.3], M.fire, { cuts: 5 });
};
export const pad = (S, [x, y, z], r, m) => {
  const n = 9,
    a0 = S.r() * 6.28;
  for (let i = 0; i < n - 1; i++) {
    const q = j => [x + Math.cos(a0 + (j / n) * 6.283) * r, y + 0.02 + S.r() * r * 0.07, z + Math.sin(a0 + (j / n) * 6.283) * r];
    S.tri([x, y, z], q(i), q(i + 1), m);
  }
};
// a mushroom that glows a little
export const shroom = (S, p, h, M) => {
  const f = at(...p, { rz: (S.r() - 0.5) * 24 });
  tube(S, [f([0, 0, 0]), f([0, h, 0])], k => h * 0.1 * (1.2 - 0.4 * k), M.stem, { n: 5 });
  const n = 7,
    e = j => f([Math.cos((j / n) * 6.283) * h * 0.46, h * 0.82, Math.sin((j / n) * 6.283) * h * 0.46]);
  for (let i = 0; i < n; i++) {
    S.tri(e(i), e(i + 1), f([0, h * 1.26, 0]), M.cap);
    S.tri(e(i), e(i + 1), f([0, h * 0.9, 0]), M.dew);
  }
};

// ── at the water's edge (pool.mjs) ──
// a branch of willow that hangs: P its line, long thin leaves on both sides
export const strand = (S, p, len, M, { k = 1, sway = 0.12, step = 0.16, thin = 1 } = {}) => {
  const n = 6,
    a = S.r() * 6.28,
    s = (S.r() - 0.3) * sway,
    P = Array.from({ length: n + 1 }, (_, i) => {
      const q = i / n;
      return add(p, [(s * q * q + 0.02 * Math.sin(q * 7 + a)) * len, -len * q, Math.cos(a) * 0.03 * q * len]);
    });
  tube(S, P, 0.012 * k, M.vine, { n: 3, caps: false });
  const c = Math.max(4, Math.round(len / (step * k)));
  for (let i = 1; i < c; i++) {
    const q = (i / c) * n,
      j = Math.min(n - 1, Math.floor(q)),
      e = i % 2 ? 1 : -1;
    kite(
      S,
      lerp3(P[j], P[j + 1], q - j),
      unit([e * (0.45 + S.r() * 0.35), -0.85, (S.r() - 0.5) * 0.9]),
      (0.26 + S.r() * 0.12) * k,
      0.055 * k * thin,
      S.r() < 0.55 ? M.willow : S.r() < 0.6 ? M.willow2 : M.leaf
    );
  }
};
// an old willow: limbs that go up and out, then a rain of strands. reach(x, y, z): how far down a strand may go
export const willow = (S, p, h, M, { n = 150, lean = 0, reach = () => h, k = 1, wide = 1, r = S.r } = {}) => {
  const top = add(p, [lean * h * 0.3, h * 0.5, 0]);
  trunk(
    S,
    [add(p, [-lean * 0.3, -0.4, 0]), add(p, [-0.05 * h, h * 0.2, 0]), add(p, [lean * h * 0.12, h * 0.36, 0]), top],
    q => h * (0.075 - 0.028 * q),
    M.bark,
    {
      n: 13,
      m2: M.moss
    }
  );
  const from = [];
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * 6.283 + r() * 0.5,
      l = h * (0.34 + r() * 0.24) * wide,
      P = smooth(
        [
          top,
          add(top, [Math.cos(a) * l * 0.35, h * (0.2 + r() * 0.12), Math.sin(a) * l * 0.35]),
          add(top, [Math.cos(a) * l * 0.8, h * (0.28 + r() * 0.16), Math.sin(a) * l * 0.8]),
          add(top, [Math.cos(a) * l * 1.2, h * (0.2 + r() * 0.12), Math.sin(a) * l * 1.2])
        ],
        4
      );
    tube(S, P, q => h * (0.03 - 0.023 * q), M.bark, { n: 6, caps: false });
    from.push(P);
  }
  for (let i = 0; i < n; i++) {
    const P = from[i % 9],
      q = 0.25 + Math.sqrt(r()) * 0.75,
      j = Math.min(P.length - 2, Math.floor(q * (P.length - 1))),
      o = add(P[j], [(r() - 0.5) * h * 0.16, (r() - 0.3) * h * 0.05, (r() - 0.5) * h * 0.16]),
      l = Math.min(reach(...o), h * (0.24 + r() * 0.5));
    if (l > 0.3) strand(S, o, l, M, { k });
  }
};
// reeds: blades that bend, a few brown heads
export const reeds = (S, p, h, M, n = 12) => {
  for (let i = 0; i < n; i++) {
    const a = S.r() * 6.283,
      l = h * (0.55 + S.r() * 0.55),
      b = add(p, [Math.cos(a) * h * 0.13 * S.r() * 2, 0, Math.sin(a) * h * 0.1]),
      dx = Math.cos(a) * l * (0.08 + S.r() * 0.2),
      dz = Math.sin(a) * l * 0.12,
      w = h * 0.016 + 0.008,
      m1 = add(b, [dx * 0.35, l * 0.62, dz * 0.4]),
      m = S.r() < 0.5 ? M.leaf : S.r() < 0.5 ? M.willow : M.leaf2;
    if (i % 4 === 0) {
      const t = add(b, [dx * 0.4, l, dz * 0.4]);
      tube(S, [b, m1, t], 0.008 + h * 0.003, m, { n: 3, caps: false });
      tube(S, [add(t, [0, -l * 0.17, 0]), add(t, [0, -l * 0.02, 0])], 0.012 + h * 0.016, M.cat || M.bark, { n: 5 });
      continue;
    }
    quad(S, add(b, [-w, 0, 0]), add(b, [w, 0, 0]), add(m1, [w, 0, 0]), add(m1, [-w, 0, 0]), m);
    S.tri(add(m1, [-w, 0, 0]), add(m1, [w, 0, 0]), add(b, [dx * 1.5, l * (0.86 + S.r() * 0.16), dz]), m);
  }
};
// an iris: a fan of swords; its flower: three petals up, three that fall, a touch of gold on each
export const iris = (S, p, h, M, { flower = 1, m = M.iris } = {}) => {
  for (let i = 0; i < 6; i++) {
    const a = (i / 5 - 0.5) * 0.9 + (S.r() - 0.5) * 0.2,
      l = h * (0.6 + S.r() * 0.35);
    leaf(
      S,
      add(p, [a * h * 0.08, 0, (S.r() - 0.5) * 0.08 * h]),
      [a * 0.5, 1, (S.r() - 0.5) * 0.3],
      l,
      h * 0.085,
      S.r() < 0.6 ? M.leaf : M.leaf2,
      {
        n: 3,
        droop: 0.05,
        up: [0, 0, 1],
        fold: 0.2
      }
    );
  }
  for (let q = 0; q < flower; q++) {
    const t = add(p, [(S.r() - 0.5) * h * 0.22, h * (0.92 + S.r() * 0.2), (S.r() - 0.5) * h * 0.1]),
      s = h * 0.2,
      a0 = S.r() * 6.28;
    tube(S, [p, lerp3(p, t, 0.6), t], h * 0.012, M.vine, { n: 3, caps: false });
    for (let i = 0; i < 3; i++) {
      const a = a0 + (i / 3) * 6.283,
        d = [Math.cos(a), 0.35, Math.sin(a)];
      leaf(S, t, d, s * 1.25, s * 0.85, m, { n: 3, droop: 0.95, fold: 0.1 });
      kite(S, add(t, [d[0] * s * 0.12, s * 0.09, d[2] * s * 0.12]), unit(d), s * 0.42, s * 0.16, M.gold);
      const b = a + 1.047;
      leaf(S, t, [Math.cos(b) * 0.4, 1, Math.sin(b) * 0.4], s * 0.95, s * 0.5, m, { n: 2, droop: -0.1, fold: 0.5 });
    }
  }
};
// a leaf of lotus held over the water on its stalk: a shallow cup, its veins
export const lotusLeaf = (S, p, h, r, M, m = M.leaf) => {
  const n = 11,
    lean = [(S.r() - 0.5) * 0.7, 1, -0.25 - S.r() * 0.35],
    u = unit(lean),
    x = side(u, [0, 0, 1]),
    y = cross(u, x),
    c = add(p, [(S.r() - 0.5) * h * 0.3, h, 0]);
  tube(S, [p, lerp3(p, c, 0.5), c], 0.015 + r * 0.03, M.vine, { n: 4, caps: false });
  const e = (i, k, up) => {
    const a = (i / n) * 6.283;
    return add(c, add(add(mul(x, Math.cos(a) * r * k), mul(y, Math.sin(a) * r * k)), mul(u, r * up)));
  };
  const rim = Array.from({ length: n }, () => 0.16 + S.r() * 0.2),
    wide = Array.from({ length: n }, () => 0.9 + S.r() * 0.18);
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n,
      mm = i % 2 ? m : M.leaf2;
    S.tri(c, e(i, 0.55, 0.13), e(j, 0.55, 0.13), mm);
    quad(S, e(i, 0.55, 0.13), e(j, 0.55, 0.13), e(j, wide[j], rim[j]), e(i, wide[i], rim[i]), mm);
  }
};
// a pine that has held on to its rock: a crooked trunk, its needles in flat clouds
export const pine = (S, p, h, lean, M, { clouds = 7, r = S.r, dense = 26 } = {}) => {
  const P = smooth(
    [
      p,
      add(p, [lean * h * 0.18, h * 0.28, (r() - 0.5) * h * 0.1]),
      add(p, [lean * h * 0.05, h * 0.55, (r() - 0.5) * h * 0.1]),
      add(p, [lean * h * 0.42, h * 0.78, 0]),
      add(p, [lean * h * 0.5, h, 0])
    ],
    3
  );
  tube(S, P, q => h * 0.045 * (1.15 - 0.85 * q), M.bark, { n: 6, caps: false });
  const cloud = (c, R) => {
    chunk(S, at(c[0], c[1] - R * 0.18, c[2], { ry: r() * 360 }), [R * 1.7, R * 0.42, R * 1.5], M.leafDark, { cuts: 8, foot: false, r });
    for (let i = 0; i < dense; i++) {
      const a = r() * 6.283,
        q = Math.sqrt(r()),
        o = add(c, [Math.cos(a) * R * q * 0.95, R * 0.22 * (1 - q * q), Math.sin(a) * R * q * 0.8]);
      for (let j = 0; j < 2; j++)
        kite(
          S,
          o,
          unit([Math.cos(a) * q + (r() - 0.5) * 0.9, 0.55 + r() * 0.5 - q * 0.25, Math.sin(a) * q + (r() - 0.5) * 0.9]),
          R * (0.3 + r() * 0.2),
          R * 0.13,
          r() < 0.55 ? M.pine : M.leaf2
        );
    }
  };
  for (let i = 0; i < clouds; i++) {
    const k = 0.36 + (0.64 * i) / (clouds - 1),
      j = Math.min(P.length - 1, Math.round(k * (P.length - 1))),
      s = i % 2 ? 1 : -1,
      l = h * (0.34 - 0.24 * k) * (0.7 + r() * 0.6) * (i === clouds - 1 ? 0 : 1),
      c = add(P[j], [s * l, h * 0.05 + l * 0.12, (r() - 0.5) * h * 0.14]);
    if (l) tube(S, [P[j], add(lerp3(P[j], c, 0.6), [0, -h * 0.02, 0]), c], h * 0.012, M.bark, { n: 4, caps: false });
    cloud(c, h * (0.2 - 0.08 * k) * (0.8 + r() * 0.4));
  }
};
// a tree seen from afar, a bush on a ledge: lumps of leaves lit from above, a few that stick out
export const clump = (S, p, r, M, { n = 5, stray = 12, r: q = S.r, top = M.leaf, body = M.leafDark, leaves = [M.leaf, M.leaf2] } = {}) => {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283 + q(),
      d = i ? r * (0.42 + q() * 0.3) : 0,
      s = r * (i ? 0.62 + q() * 0.35 : 0.95);
    chunk(
      S,
      at(p[0] + Math.cos(a) * d, p[1] + (i ? (q() - 0.75) * r * 0.6 : 0) - s * 0.3, p[2] + Math.sin(a) * d * 0.7, {
        ry: q() * 360,
        rz: (q() - 0.5) * 30
      }),
      [s * 1.25, s * 0.95, s * 1.15],
      body,
      {
        cuts: 11,
        bite: 0.42,
        foot: false,
        r: q,
        top
      }
    );
  }
  for (let i = 0; i < stray; i++) {
    const a = q() * 6.283,
      u = q() * 1.4 - 0.4,
      c = Math.sqrt(Math.max(0, 1 - u * u)),
      d = [Math.cos(a) * c, u, -Math.abs(Math.sin(a)) * c];
    kite(
      S,
      add(p, mul(d, r * 0.62)),
      unit(add(d, [(q() - 0.5) * 0.8, -0.1, 0])),
      r * (0.3 + q() * 0.22),
      r * 0.17,
      leaves[(q() * leaves.length) | 0]
    );
  }
};
