// Arnaud's arms: sleeves of oxblood leather, open in long panes over his shirt down to the elbow, close and buttoned below, a deep cuff of
// lace turned back from the wrist (the near one torn), a small wing of leather on the shoulder. The hands: arnaud-hands.js.
module.exports = K => {
  const { F, M, mix, piece, frame, limb, braid, button, rings, scallops } = K,
    PI = Math.PI,
    HANDS = require('./arnaud-hands.js')(K);
  const tones = far_ => ({
    X: far_ ? M.OF : M.OX,
    L: far_ ? { ...M.LA, c: K.blend(M.LA.c, M.LA.co, 0.5), cj: K.blend(M.LA.cj, M.LA.c, 0.6) } : M.LA
  });

  const upper = ([A, B], near) => {
    const { X, L } = tones(!near),
      f = limb(A, B, {
        ra: 45,
        rb: 33,
        front: [
          [0, -45],
          [40, -52],
          [90, -53],
          [140, -45],
          [190, -34],
          [219, -32]
        ],
        back: [
          [0, 45],
          [40, 51],
          [90, 52],
          [140, 45],
          [190, 35],
          [219, 33]
        ]
      }),
      l = f.len;
    const shirt = piece(f.O, L, {
      lit: [f.band(-50, 250, -0.1, t => 0.36 + 0.06 * Math.sin(t * 9))],
      shade: [f.band(-50, 250, t => 0.64 + 0.05 * Math.sin(t * 8), 1.1)],
      deep: [f.band(150, 260, -0.1, 1.1), f.band(-50, 24, -0.1, 1.1)],
      moon: 5,
      warm: 4,
      flow: rings(f, -50, 260, 8)
    });
    // the panes: strips of leather between the shoulder and a band above the elbow, bowed out
    const pane = (k0, k1, o) => {
      const n = 14,
        e = (k, s) =>
          [...Array(n + 1)].map((_, i) => {
            const t = i / n,
              u = mix(-20, 176, t),
              w = Math.sin(PI * t);
            return [...f(u, f.v(Math.max(0, u), k + s * 0.034 * w) * (1 + 0.03 * w)), i === 0 || i === n ? 1 : 0];
          });
      const P = [...e(k0, 1), ...e(k1, -1).reverse()],
        mid = (a, b) => f.band(-24, 180, a, b);
      return piece(P, X, {
        lit: o.lit ? [mid(k0 - 0.1, mix(k0, k1, o.lit))] : [],
        shade: o.shade ? [mid(mix(k0, k1, o.shade), k1 + 0.1)] : [],
        deep: [f.band(-24, 26, -0.1, 1.1), ...(o.deep ? [mid(mix(k0, k1, o.deep), k1 + 0.1)] : [])],
        over: braid(
          e(k0, 1)
            .map(p => p.slice(0, 2))
            .filter((_, i) => i % 3 === 1)
            .map((p, i, a) => {
              const q = e(k1, -1)
                .map(z => z.slice(0, 2))
                .filter((_, j) => j % 3 === 1)[i];
              return [mix(p[0], q[0], 0.14), mix(p[1], q[1], 0.14)];
            }),
          2,
          M.SIL.co,
          0.9
        ),
        moon: o.moon === undefined ? 3.4 : o.moon,
        warm: o.warm || 0,
        w: 4.4,
        flow: rings(f, -30, 190, 8)
      });
    };
    const panes =
      pane(-0.03, 0.2, { lit: 0.7, moon: 7 }) +
      pane(0.27, 0.47, { lit: 0.6 }) +
      pane(0.54, 0.73, { shade: 0.5 }) +
      pane(0.8, 1.03, { shade: 0.1, deep: 0.62, moon: 0, warm: 6 });
    // the band that holds them, then the leather that goes down over the elbow
    const low = piece(
      f.L([
        [158, -46, 1],
        [190, -37],
        [219, -34],
        [244, -22],
        [252, 0],
        [244, 23],
        [219, 35],
        [190, 38],
        [158, 46, 1],
        [168, 0]
      ]),
      X,
      {
        lit: [f.band(150, 262, -0.2, t => 0.3 + 0.06 * Math.sin(t * 7))],
        shade: [f.band(150, 262, 0.66, 1.2)],
        deep: [f.band(150, 262, 0.86, 1.2)],
        folds: [
          [
            f.L([
              [196, -34],
              [210, -10],
              [206, 14]
            ]),
            9,
            { c: -1, t: 3.6 }
          ],
          [
            f.L([
              [226, 32],
              [230, 8],
              [222, -10]
            ]),
            8,
            { c: 1, t: 3.6 }
          ]
        ],
        moon: 6,
        warm: 5,
        flow: rings(f, 140, 262, 9)
      }
    );
    const band = piece(
      f.L([
        [150, -47, 1],
        [166, -44, 1],
        [178, 0],
        [166, 44, 1],
        [150, 47, 1],
        [161, 0]
      ]),
      M.BL,
      {
        lit: [f.band(140, 186, -0.2, 0.42)],
        shade: [f.band(140, 186, 0.66, 1.2)],
        moon: 3,
        warm: 3,
        w: 4.2,
        flow: 90
      }
    );
    return shirt + panes + low + band;
  };
  // the wing: a roll of leather in small tabs over the top of the sleeve
  const wing = ([A, B], near) => {
    const { X } = tones(!near),
      f = frame(A, B);
    let tabs = '';
    for (let i = 0; i < 5; i++) {
      const v0 = mix(-52, 34, i / 4) - 1,
        v1 = v0 + 21,
        d = z => 26 * Math.sin((PI * (z + 58)) / 118) - 4;
      tabs += piece(
        f.L([
          [-30 + d(v0) * 0.3, v0 * 0.86, 1],
          [8 + d(v0), v0, 1],
          [15 + d((v0 + v1) / 2), (v0 + v1) / 2],
          [8 + d(v1), v1, 1],
          [-30 + d(v1) * 0.3, v1 * 0.86, 1]
        ]),
        X,
        {
          lit:
            i < 3
              ? [
                  f.L([
                    [-34, v0 - 3, 1],
                    [40, v0 - 3, 1],
                    [40, v0 + 11, 1],
                    [-34, v0 + 8, 1]
                  ])
                ]
              : [],
          shade: [
            f.L([
              [-34, v0 + 14 - (i > 2 ? 9 : 0), 1],
              [44, v0 + 15 - (i > 2 ? 9 : 0), 1],
              [44, v1 + 4, 1],
              [-34, v1 + 4, 1]
            ])
          ],
          moon: 3,
          warm: i === 4 ? 4 : 0,
          w: 4.2,
          flow: 90
        }
      );
    }
    return tabs;
  };

  const fore = ([, A, B], near) => {
    const { X, L } = tones(!near),
      f = limb(A, B, {
        ra: 34,
        rb: 21,
        front: [
          [0, -34],
          [36, -37],
          [80, -34],
          [130, -27],
          [206, -21]
        ],
        back: [
          [0, 34],
          [36, 37],
          [80, 35],
          [130, 28],
          [206, 21]
        ]
      }),
      l = f.len;
    // its end stays under the linen, the hand turns inside
    const s = limb(A, f(l - 34, 0), {
      ra: 34,
      rb: 18,
      front: [
        [0, -34],
        [36, -37],
        [80, -34],
        [130, -27],
        [170, -22]
      ],
      back: [
        [0, 34],
        [36, 37],
        [80, 35],
        [130, 28],
        [170, 22]
      ]
    });
    const sleeve = piece(s.O, X, {
      lit: [f.band(-40, l, -0.1, t => 0.28 + 0.05 * Math.sin(t * 8)), f.band(20, 130, 0.42, t => 0.42 + 0.12 * Math.sin(PI * t))],
      shade: [f.band(-40, l + 20, t => 0.68 + 0.05 * Math.sin(t * 9), 1.1)],
      deep: [f.band(-40, l + 20, 0.88, 1.1), f.band(104, l + 20, -0.1, 1.1)],
      folds: [
        [
          f.L([
            [2, -34],
            [20, -10],
            [22, 14]
          ]),
          9,
          { c: -1, t: 3.8 }
        ],
        [
          f.L([
            [44, 36],
            [58, 12],
            [52, -10]
          ]),
          9,
          { c: 1, t: 3.8 }
        ]
      ],
      moon: 7,
      warm: 5,
      flow: rings(f, -40, l + 24, 8)
    });
    const bt = [...Array(5)].map((_, i) => button(...f(20 + i * 20, f.v(20 + i * 20, 0.62)), 3.8)).join('');
    // the cuff: linen turned back over the sleeve, lace at its edge; it opens towards the elbow
    const e = scallops(
        f.L([
          [114, -45],
          [102, -22],
          [97, 0],
          [102, 23],
          [114, 46]
        ]),
        { long: 15, gap: 20, side: 1, torn: near ? [[0.34, 0.62, 17]] : [] }
      ),
      cuff = piece(
        [
          ...f.L([
            [l + 4, 22, 1],
            [l + 12, 0],
            [l + 4, -22, 1],
            [170, -28]
          ]),
          ...e.pts,
          ...f.L([[170, 29]])
        ],
        L,
        {
          lit: [
            f.L([
              [80, -60, 1],
              [l + 10, -26, 1],
              [l + 14, -6, 1],
              [150, -10],
              [80, -8, 1]
            ])
          ],
          shade: [
            f.L([
              [80, 18, 1],
              [150, 16],
              [l + 14, 8, 1],
              [l + 6, 30, 1],
              [80, 64, 1]
            ])
          ],
          deep: [
            f.L([
              [80, 38, 1],
              [160, 23],
              [l + 10, 16, 1],
              [l + 6, 40, 1],
              [80, 70, 1]
            ])
          ],
          folds: [
            [
              f.L([
                [l - 2, -8],
                [164, -14],
                [118, -24]
              ]),
              7,
              { c: 1, t: 2.8, ouvert: 1 }
            ],
            [
              f.L([
                [l - 2, 2],
                [160, 2],
                [112, 2]
              ]),
              7,
              { c: 1, t: 2.8, ouvert: 1 }
            ]
          ],
          over:
            F(e.holes, L.cn, 0.9) +
            braid(
              f.L([
                [128, -40],
                [118, -20],
                [114, 0],
                [118, 21],
                [128, 41]
              ]),
              1.4,
              L.co
            ),
          moon: 5,
          warm: 5,
          w: 4.6,
          flow: rings({ ring: (u, w, b, t) => f.ring(u, w, b, t, -0.5, 1.5) }, 90, l + 16, 6)
        }
      );
    const wrist = piece(
      f.L([
        [l - 16, -25, 1],
        [l + 2, -24, 1],
        [l + 9, 0],
        [l + 2, 24, 1],
        [l - 16, 25, 1],
        [l - 9, 0]
      ]),
      L,
      {
        lit: [f.band(l - 30, l + 14, -0.3, 0.44)],
        shade: [f.band(l - 30, l + 14, 0.7, 1.3)],
        moon: 3,
        warm: 3,
        w: 4,
        flow: 90
      }
    );
    return sleeve + bt + cuff + wrist;
  };
  return { upper, wing, fore, hands: (limb_, near) => HANDS(limb_, near) };
};
