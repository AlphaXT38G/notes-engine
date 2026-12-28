// Varvara's hands: a palm carved in one piece, long fingers of three turned pieces each, strung on small balls. They are told from the
// wrist: u to the fingers, v across, the thumb on the side v < 0. grip, fist: closed on a shaft that leaves by the thumb; rest: as a
// dancer lets her hand hang; open: every finger stretched.
const PI = Math.PI,
  DEG = PI / 180,
  TILT = 52 * DEG, // what she holds crosses her hand so, from the line of her forearm
  PALM = 54; // how far from the wrist it is held
module.exports = K => {
  const { F, piece, ribbon, line, path, mix, far } = K;
  // f: the frame of the wrist; near: we see the back of that hand (else its inside); M: its wood
  return (f, near, M) => {
    const G = L => L.map(q => [...f(q[0], q[1]), ...q.slice(2)]);
    // ---------- a length of finger between two joints, a little thinner at its ends; r: half widths at both
    const bone = (a, b, ra, rb, tip) => {
      const l = far(a, b) || 1,
        x = (b[0] - a[0]) / l,
        y = (b[1] - a[1]) / l,
        q = (t, k, w) => [a[0] + x * l * t - y * w * k, a[1] + y * l * t + x * w * k],
        w = t => mix(ra, rb, t);
      const L = tip
        ? [
            q(0.03, -0.78, ra),
            q(0.3, -1.02, w(0.3)),
            q(0.7, -0.9, w(0.7)),
            q(0.94, -0.5, rb),
            q(1.02, 0, rb),
            q(0.94, 0.5, rb),
            q(0.7, 0.9, w(0.7)),
            q(0.3, 1.02, w(0.3)),
            q(0.03, 0.78, ra)
          ]
        : [
            q(0.06, -0.74, ra),
            q(0.3, -1.02, w(0.3)),
            q(0.7, -1, w(0.7)),
            q(0.95, -0.76, rb),
            q(0.95, 0.76, rb),
            q(0.7, 1, w(0.7)),
            q(0.3, 1.02, w(0.3)),
            q(0.06, 0.74, ra)
          ];
      // the light is on the left and above, whatever way the finger points
      const s = -y * -0.8 + x * -0.6 > 0 ? 1 : -1,
        band = (k0, k1) =>
          path([...[0, 0.25, 0.5, 0.75, 1].map(t => q(t, s * k0, w(t))), ...[1, 0.75, 0.5, 0.25, 0].map(t => q(t, s * k1, w(t)))]);
      return piece(L, M, {
        as: 'wood',
        lit: [band(0.1, 1.3)],
        shade: [band(-0.36, -1.3)],
        over: F(ribbon([0.2, 0.4, 0.6, 0.78].map((t, i) => [...q(t, s * 0.52, w(t)), [0.4, 1.3, 1.2, 0.3][i]])), M.cl),
        moon: 0,
        warm: 2.4,
        w: 3.4,
        min: 0.75
      });
    };
    const knot = (q, r) =>
      `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${(r + 1.5).toFixed(1)}" fill="${M.t}"/>` +
      `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${r.toFixed(1)}" fill="${M.co}"/>` +
      `<circle cx="${(q[0] - r * 0.25).toFixed(1)}" cy="${(q[1] - r * 0.28).toFixed(1)}" r="${(r * 0.55).toFixed(1)}" fill="${M.cj}"/>`;
    // a finger through its joints (told in the frame of the hand); r: half width at its root; the last length is its tip
    const finger = (L, r = 8) => {
      const P = L.map(q => f(q[0], q[1])),
        n = P.length - 1,
        w = i => r * [1, 0.94, 0.84, 0.5][Math.min(3, i + (3 - n))];
      let h = '';
      for (let i = 0; i < n; i++) h += bone(P[i], P[i + 1], w(i), i === n - 1 ? r * 0.42 : w(i + 1), i === n - 1);
      for (let i = 1; i < n; i++) h += knot(P[i], w(i) * 0.66);
      return h;
    };
    // straight fingers from angles: root (u, v), direction a (degrees from u to v), lengths, bend at each joint
    const ray = (u, v, a, L, bend, r) => {
      const P = [[u, v]];
      let d = a * DEG;
      L.forEach((l, i) => {
        const [x, y] = P[P.length - 1];
        P.push([x + Math.cos(d) * l, y + Math.sin(d) * l]);
        d += (bend[i] || 0) * DEG;
      });
      return finger(P, r);
    };
    // ---------- the palm
    const block = (L, o = {}) =>
      piece(G(L), M, {
        as: 'wood',
        moon: 3.4,
        warm: 3,
        w: 4.2,
        lit: [
          G([
            [-20, -40, 1],
            [80, -44, 1],
            [60, -8],
            [30, -4],
            [-20, -4, 1]
          ])
        ],
        shade: [
          G([
            [-20, 10, 1],
            [24, 12],
            [66, 8, 1],
            [70, 60, 1],
            [-20, 60, 1]
          ])
        ],
        ...o
      });
    const flatPalm = () =>
      block(
        [
          [-10, -11, 2],
          [-10, 11, 0],
          [8, 18],
          [30, 26],
          [46, 27],
          [53, 14],
          [55, -2],
          [51, -18],
          [43, -26],
          [22, -21],
          [6, -16]
        ],
        {
          over: near
            ? // the back: the carved strings of the fingers
              F(
                [18, 6, -6, -18]
                  .map(v =>
                    ribbon(
                      line(
                        G([
                          [8, v * 0.4],
                          [26, v * 0.8],
                          [44, v]
                        ])
                      ).map((q, i, a) => [q[0], q[1], 0.3 + 1.1 * Math.sin((PI * i) / a.length)])
                    )
                  )
                  .join(''),
                M.co
              )
            : F(
                [
                  [
                    [14, -14],
                    [26, 0],
                    [30, 20]
                  ],
                  [
                    [42, -20],
                    [36, 0],
                    [40, 18]
                  ]
                ]
                  .map(L => ribbon(line(G(L)).map((q, i, a) => [q[0], q[1], 0.3 + 1.2 * Math.sin((PI * i) / a.length)])))
                  .join(''),
                M.cn
              )
        }
      );
    // ---------- closed on a shaft: s along it to its point, q away from the wrist
    const closed = (tilt, c) => {
      const h = (s, q) => [c + s * Math.cos(tilt) + q * Math.sin(tilt), -s * Math.sin(tilt) + q * Math.cos(tilt)],
        rows = [
          [23, 8.4],
          [7.6, 8.8],
          [-8, 8.4],
          [-22.6, 7.4]
        ];
      const body = block([
        [-10, -11, 2],
        [-10, 11, 0],
        [6, 16],
        h(-32, -3),
        h(-26, 12),
        h(-6, 15),
        h(20, 13),
        h(33, 2),
        h(28, -14),
        [14, -18]
      ]);
      if (near) {
        // its back: the first length of each finger comes towards us and turns over the shaft
        const F1 = [...rows].reverse().map(([s, r]) => finger([h(s * 0.94, -8), h(s, 11), h(s - 1, 25)], r));
        return finger([[8, -13], [24, -24], h(32, -12), h(52, -4)], 8.6) + body + F1.join('');
      }
      // its inside: the ends of the fingers come round the shaft and lie on the palm, the thumb over them
      const F1 = [...rows].reverse().map(([s, r]) => finger([h(s, 17), h(s - 1, 3), h(s - 4, -16)], r));
      return body + F1.join('') + finger([[6, -11], [23, -21], h(27, -12), h(48, -3)], 8.8);
    };
    const thumb = (a, b) => ray(6, -13, a, [22, 26, 22], b, 8.6);
    const open = () => {
      const L = [
        ray(43, 23, 26, [34, 26, 22], [-4, -6], 6.8),
        ray(50, 9, 9, [42, 31, 25], [-3, -5], 7.6),
        ray(52, -5, -5, [45, 33, 26], [-2, -4], 7.9),
        ray(46, -20, -20, [40, 29, 24], [2, 2], 7.6)
      ];
      return near ? thumb(-62, [10, 8]) + L.join('') + flatPalm() : flatPalm() + L.join('') + thumb(-62, [10, 8]);
    };
    const rest = () => {
      // the middle fingers drop, the first one stays a little apart, the last one lifts
      const L = [
        ray(43, 22, 16, [32, 25, 20], [-10, -14], 6.8),
        ray(50, 9, 3, [41, 30, 24], [-16, -20], 7.6),
        ray(52, -5, -8, [44, 32, 25], [-16, -22], 7.9),
        ray(46, -19, -14, [40, 29, 24], [-6, -10], 7.6)
      ];
      return thumb(-34, [16, 14]) + L.join('') + flatPalm();
    };
    return { grip: closed(TILT, PALM), fist: closed(76 * DEG, 46), open: open(), rest: near ? rest() : '' };
  };
};
Object.assign(module.exports, { TILT, PALM });
