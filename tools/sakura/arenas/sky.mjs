// What is laid flat behind an arena, in points of the picture: a night in broad facets, its stars, a moon, bands of cloud, sheets of mist.
import { rnd } from "./facets.mjs";

export const ngon = (x, y, q, n, a0 = 0, sy = 1) =>
  Array.from({ length: n }, (_, i) => [x + Math.cos(a0 + (i / n) * 6.2832) * q, y + Math.sin(a0 + (i / n) * 6.2832) * q * sy]);

// cs: its colours, from the top of the picture down to `low`; the last one fills what is under
export const night = (S, cs, { r = rnd(6), low = S.h * 0.8, n = 9, jag = 80 } = {}) => {
  const { w, h } = S,
    Y = i => (i / cs.length) * low;
  S.flat(
    [
      [0, 0],
      [w, 0],
      [w, h],
      [0, h]
    ],
    cs[cs.length - 1]
  );
  cs.forEach((c, i) => {
    for (let k = 0; k < n; k++) {
      const x0 = (k / n) * w,
        x1 = ((k + 1) / n) * w,
        j = () => (r() - 0.5) * jag,
        y = Y(i) - 4;
      S.flat(
        [
          [x0 - 2, y + (i ? j() : -20)],
          [x1 + 2, y + (i ? j() : -20)],
          [x1 + 2, Y(i + 1) + 60],
          [(x0 + x1) / 2, Y(i + 1) + 80 + j()],
          [x0 - 2, Y(i + 1) + 60]
        ],
        c
      );
    }
  });
};
export const stars = (S, n, { r = rnd(3), low = S.h * 0.5, cs = ["#eef2ff", "#ffd9c8"] } = {}) => {
  for (let i = 0; i < n; i++) {
    const x = r() * S.w,
      y = Math.pow(r(), 1.4) * low,
      s = r() > 0.94 ? 3.4 : 1.1 + r() * 0.9;
    S.flat(
      [
        [x, y - s],
        [x + s * 0.5, y],
        [x, y + s],
        [x - s * 0.5, y]
      ],
      r() > 0.8 ? cs[1] : cs[0],
      0.4 + r() * 0.5
    );
  }
};
// t: its tints, from its lit edge to the other; spots: [x, y, radius, points], its seas
export const moon = (S, x, y, R, { r = rnd(9), t, halo = t[1], spots = [], sea = t[t.length - 1], glow = 0.09 } = {}) => {
  [2.7, 1.9, 1.35].forEach((k, i) => S.flat(ngon(x, y, R * k, 18, i * 0.2), halo, glow, { add: true }));
  const n = 24,
    O = ngon(x, y, R, n),
    I = ngon(x, y, R * 0.55, n / 2, 0.2),
    tone = v => t[Math.max(0, Math.min(t.length - 1, Math.round(((v / R + 1.1) / 2.4) * (t.length - 1))))];
  O.forEach((p, i) => {
    const q = O[(i + 1) % n],
      a = I[(i / 2) | 0],
      b = I[(((i / 2) | 0) + 1) % (n / 2)],
      d = (p[0] - x + (p[1] - y)) * 0.8 + (r() - 0.5) * R * 0.35;
    S.flat([p, q, i % 2 ? b : a], tone(d));
    if (i % 2 === 0) {
      S.flat([q, a, b], tone(d + R * 0.12));
      S.flat([a, b, [x - R * 0.1, y - R * 0.08]], tone(d * 0.4));
    }
  });
  for (const [dx, dy, q, m] of spots) S.flat(ngon(x + dx * R, y + dy * R, q * R, m, 0.4), sea, 0.6);
};
// long shards of cloud: y: [from, to], l and t: how long, how thick
export const bands = (S, n, { r = rnd(8), y: [y0, y1], x: [x0, x1] = [0, S.w], l = [120, 460], t = [8, 28], cs, al = 0.28, o = {} }) => {
  for (let i = 0; i < n; i++) {
    const y = y0 + r() * (y1 - y0),
      x = x0 + r() * (x1 - x0),
      L = l[0] + r() * (l[1] - l[0]),
      T = t[0] + r() * (t[1] - t[0]);
    S.flat(
      [
        [x - L, y],
        [x - L * 0.3, y - T],
        [x + L * 0.4, y - T * 0.7],
        [x + L, y + 3],
        [x + L * 0.3, y + T * 0.5],
        [x - L * 0.5, y + T * 0.4]
      ],
      cs[(r() * cs.length) | 0],
      al,
      o
    );
  }
};
// a ray that comes in from above: top [x, width], foot [x, width]
export const ray = (S, [x, d], y0, [X, D], y1, c, al, n = 1) => {
  // n: in how many lengths it fades away
  for (let i = 0; i < n; i++) {
    const [a, b] = [i / n, (i + 1) / n],
      m = (p, q, k) => p + (q - p) * k;
    S.flat(
      [
        [m(x, X, a), m(y0, y1, a)],
        [m(x + d, X + D, a), m(y0, y1, a)],
        [m(x + d, X + D, b), m(y0, y1, b)],
        [m(x, X, b), m(y0, y1, b)]
      ],
      c,
      al * (1 - i / n),
      { over: true, add: true }
    );
  }
};
