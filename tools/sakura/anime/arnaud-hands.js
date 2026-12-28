// Arnaud's hands, drawn in the frame of the wrist (as Kage's: u from the wrist to the fingers, v across, the thumb on the side v < 0).
// The right one (far) keeps its glove of tan leather, the left one (near) is bare. hands(limb, near) -> { rest, fist, grip, open }.
// Right, grip: round the hilt of the rapier, that leaves the hand at SLANT from the forearm; the guard is drawn over it (arnaud-sword.js).
// Left, grip: round the dagger, which belongs to that drawing. GRIP: where the middle of a hilt is in the hand.
const GRIP = 58,
  Z = 1.1;
module.exports = K => {
  const { F, M, mix, far, path, flat, line, stroke, piece, frame } = K,
    PI = Math.PI,
    SWORD = require('./arnaud-sword.js');
  return ([, E, W], near) => {
    const fr = frame(E, W),
      f = (u, v) => fr(fr.len + u * Z, v * Z),
      S = near ? M.SK : M.GL,
      g = L => L.map(q => [...f(q[0], q[1]), ...q.slice(2)]),
      A0 = (Math.atan2(W[1] - E[1], W[0] - E[0]) * 180) / PI;
    // points turned about the middle of the hilt (degrees)
    const turn = (L, a, c = [GRIP - 8, 0]) => {
      const s = Math.sin((a * PI) / 180),
        k = Math.cos((a * PI) / 180);
      return L.map(q => [c[0] + (q[0] - c[0]) * k - (q[1] - c[1]) * s, c[1] + (q[0] - c[0]) * s + (q[1] - c[1]) * k, ...q.slice(2)]);
    };
    // a finger: its middle line from the root to the tip, with half widths; the root is open. bend: where its joints crease; nail: seen
    const finger = (P, o = {}) => {
      const Q = line(P, 6),
        n = Q.length - 1,
        side = s =>
          Q.map((p, i) => {
            const a = Q[Math.max(0, i - 1)],
              b = Q[Math.min(n, i + 1)],
              d = far(a, b) || 1;
            return [p[0] - ((b[1] - a[1]) / d) * p[2] * s, p[1] + ((b[0] - a[0]) / d) * p[2] * s];
          }),
        at = (t, k) => side(k)[Math.round(t * n)],
        e = Q[n],
        w = Q[n - 1],
        d = far(e, w) || 1,
        x = (e[0] - w[0]) / d,
        y = (e[1] - w[1]) / d,
        r = e[2];
      const tip = [...Array(11)].map((_, i) => {
        const a = ((i + 1) / 12) * PI;
        return [e[0] + x * Math.sin(a) * r * 1.05 + y * Math.cos(a) * r, e[1] + y * Math.sin(a) * r * 1.05 - x * Math.cos(a) * r];
      });
      const pts = [...side(-1), ...tip, ...side(1).reverse()],
        cut = (a, b, s, z) =>
          path(
            g([
              ...side(s).slice(Math.round(a * n), Math.round(b * n) + 1),
              ...side(z)
                .slice(Math.round(a * n), Math.round(b * n) + 1)
                .reverse()
            ])
          );
      let over = (o.bend || [])
        .map(t => F(stroke(g([at(t - 0.02, -0.5), at(t, 0.1), at(t - 0.01, 0.8)]), 1.8, { a: 0.2, b: 0.2 }), o.soft ? S.co : S.t))
        .join('');
      if (o.nail && near) {
        const N = [
          [0.8, 0.1],
          [0.2, 0.62],
          [-0.55, 0.5],
          [-0.6, -0.4],
          [0.15, -0.55]
        ].map(([a, b]) => [e[0] + x * r * a - y * r * b, e[1] + y * r * a + x * r * b]);
        over += F(flat(g(N)), S.cj === M.SK.cj ? '#fbe9e4' : S.cj) + F(stroke(g([N[2], N[3]]), 1.3, { a: 0.5, b: 0.5 }), S.co);
      }
      // the seam of the glove
      if (!near) over += F(stroke(g([at(0.1, 0.62), at(0.5, 0.66), at(0.9, 0.5)]), 1.4, { a: 0.4, b: 0.4 }), S.cn, 0.8);
      return piece({ P: g(pts), open: pts.map((_, i) => i === pts.length - 1) }, S, {
        lit: [cut(0, 1, -1.1, -0.1)],
        shade: [cut(0, 1, 0.38, 1.2)],
        over,
        moon: 3.2,
        warm: 2.4,
        w: 3.8,
        flow: A0 + 70
      });
    };
    // the back of the hand, or its palm: from the wrist to the roots of the fingers
    const palm = (o = {}) => {
      const end = o.end || 54;
      return piece(
        g([
          [-20, -18, 2],
          [-24, 0, 2],
          [-20, 18, 0],
          [-2, 20],
          [18, 26],
          [38, 31],
          [end, 31, near ? 3 : 1],
          [end + 4, 0, near ? 2 : 0],
          [end, -33, 1],
          [38, -35],
          [20, -30],
          [2, -21]
        ]),
        S,
        {
          lit: [
            g([
              [-24, -30, 1],
              [60, -44, 1],
              [60, -12, 1],
              [24, -8],
              [-24, -4, 1]
            ])
          ],
          shade: [
            g([
              [-24, 8, 1],
              [20, 13],
              [70, 14, 1],
              [70, 44, 1],
              [-24, 44, 1]
            ])
          ],
          deep: o.deep ? [g(o.deep)] : [],
          lines: near
            ? [
                [
                  g([
                    [14, -6],
                    [30, -11],
                    [42, -14]
                  ]),
                  1.8,
                  S.co
                ],
                [
                  g([
                    [16, 4],
                    [30, 2],
                    [44, 1]
                  ]),
                  1.8,
                  S.co
                ],
                [
                  g([
                    [14, 13],
                    [28, 14],
                    [42, 16]
                  ]),
                  1.8,
                  S.co
                ],
                ...[-24, -9, 7, 22].map(v => [
                  g([
                    [50, v - 6],
                    [54, v],
                    [51, v + 5]
                  ]),
                  1.9
                ])
              ]
            : [
                [
                  g([
                    [-12, -12],
                    [14, -16],
                    [44, -20]
                  ]),
                  1.8,
                  S.cn
                ],
                [
                  g([
                    [-14, 0],
                    [14, 0],
                    [46, 0]
                  ]),
                  1.8,
                  S.cn
                ],
                [
                  g([
                    [-12, 12],
                    [14, 14],
                    [44, 18]
                  ]),
                  1.8,
                  S.cn
                ]
              ],
          moon: 4.4,
          warm: 3.4,
          w: 4.4,
          flow: A0 + 80
        }
      );
    };
    // four fingers closed round something that goes across the hand: we see them come over it, the first joints in the light
    const wrapped = (a, o = {}) =>
      [
        [26, 8.6, 74, 36],
        [9.6, 9.8, 82, 33],
        [-8.4, 10.2, 85, 33],
        [-26, 9.8, 81, 37]
      ]
        .map(([v, r, top, end]) => {
          const T = L => g(turn(L, a));
          return piece(
            T([
              [top - 7, v - r],
              [top, v - r * 0.5],
              [top + 1, v + r * 0.4],
              [top - 6, v + r],
              [mix(top, end, 0.6), v + r],
              [end + 6, v + r * 0.98],
              [end, v + r * 0.5],
              [end - 2, v - r * 0.2],
              [end + 4, v - r * 0.86],
              [end + 15, v - r]
            ]),
            S,
            {
              lit: [
                T([
                  [end - 5, v - r - 2, 1],
                  [top - 10, v - r - 2, 1],
                  [top - 13, v],
                  [end + 12, v + r * 0.1],
                  [end - 5, v + r * 0.3, 1]
                ])
              ],
              shade: [
                T([
                  [top - 9, v - r - 2, 1],
                  [top - 6, v],
                  [top - 11, v + r * 0.4],
                  [end + 8, v + r * 0.55],
                  [end - 5, v + r, 1],
                  [end, v + r + 3, 1],
                  [top + 6, v + r + 3, 1],
                  [top + 6, v - r - 2, 1]
                ])
              ],
              lines: [
                [
                  T([
                    [top - 14, v - r * 0.5],
                    [top - 11, v + r * 0.1],
                    [top - 13, v + r * 0.7]
                  ]),
                  1.9
                ],
                [
                  T([
                    [end + 15, v - r * 0.2],
                    [end + 16, v + r * 0.7]
                  ]),
                  1.7,
                  S.co
                ]
              ],
              moon: 3,
              warm: 2.4,
              w: 3.8,
              flow: A0 + 80
            }
          );
        })
        .join('');
    // the back of a closed hand: the first joints roll away from us
    const rolled = a =>
      [
        [23.6, 8.8, 74],
        [8.6, 10, 82],
        [-8.6, 10.4, 85],
        [-25.6, 10, 81]
      ]
        .map(([v, r, top]) => {
          const T = L => g(turn(L, a, [30, 0]));
          return piece(
            T([
              [44, v - r, 2],
              [44, v + r, 0],
              [60, v + r + 0.4],
              [top - 8, v + r - 0.4],
              [top, v + r * 0.4],
              [top, v - r * 0.5],
              [top - 8, v - r],
              [60, v - r - 0.2]
            ]),
            S,
            {
              lit: [
                T([
                  [40, v - r - 2, 1],
                  [top - 4, v - r - 2, 1],
                  [top - 9, v - 1],
                  [58, v + 1],
                  [40, v + 1, 1]
                ])
              ],
              shade: [
                T([
                  [top - 14, v - r - 2, 1],
                  [top - 10, v],
                  [top - 15, v + r + 2, 1],
                  [top + 8, v + r + 2, 1],
                  [top + 8, v - r - 2, 1]
                ]),
                T([
                  [40, v + r * 0.5, 1],
                  [top, v + r * 0.4, 1],
                  [top, v + r + 3, 1],
                  [40, v + r + 3, 1]
                ])
              ],
              lines: [
                [
                  T([
                    [top - 15, v - r * 0.7],
                    [top - 12, v],
                    [top - 15, v + r * 0.7]
                  ]),
                  1.9
                ],
                [
                  T([
                    [50, v - r * 0.6],
                    [54, v],
                    [50, v + r * 0.5]
                  ]),
                  1.6,
                  S.co
                ]
              ],
              moon: 3,
              warm: 2.6,
              w: 3.8,
              flow: A0 + 80
            }
          );
        })
        .join('');
    const DEEP = [
        [34, -46, 1],
        [30, 0],
        [34, 42, 1],
        [70, 42, 1],
        [70, -46, 1]
      ],
      FAN = [
        [
          [46, 20, 8.8],
          [64, 27, 8.2],
          [82, 33, 7.4],
          [97, 38, 6.2]
        ],
        [
          [52, 7, 9.6],
          [75, 10, 8.8],
          [96, 12, 8],
          [113, 12, 6.6]
        ],
        [
          [54, -8, 9.8],
          [79, -11, 9.2],
          [101, -15, 8.2],
          [120, -21, 6.8]
        ],
        [
          [50, -22, 9.6],
          [73, -31, 9],
          [93, -40, 8],
          [109, -50, 6.6]
        ]
      ],
      THUMB = [
        [10, -16, 13],
        [28, -34, 12],
        [43, -50, 10],
        [54, -66, 8.2]
      ];
    const fan = o => FAN.map(P => finger(P, { bend: [0.4, 0.74], soft: 1, ...o })).join('');

    if (!near) {
      const a = 90 - SWORD.SLANT;
      return {
        grip:
          palm({ end: 50, deep: DEEP }) +
          wrapped(a * 0.8) +
          finger(
            [
              [8, -16, 13],
              [26, -33, 12],
              [45, -42, 10.4],
              [66, -42, 8.8]
            ],
            { bend: [0.6] }
          ),
        fist:
          palm({ end: 50, deep: DEEP }) +
          wrapped(0) +
          finger(
            [
              [12, -12, 13],
              [32, -26, 12],
              [50, -22, 10],
              [64, -8, 8.6]
            ],
            { bend: [0.6] }
          ),
        open: fan() + palm({ end: 50 }) + finger(THUMB, { bend: [0.62] })
      };
    }
    // at rest: the fingers hang, a little bent
    const hang = [
        [
          [44, 21, 8.6],
          [62, 25, 8.2],
          [78, 22, 7.4],
          [90, 15, 6.2]
        ],
        [
          [50, 9, 9.4],
          [72, 13, 8.8],
          [92, 9, 8],
          [106, 1, 6.6]
        ],
        [
          [52, -6, 9.8],
          [76, -5, 9.2],
          [98, -9, 8.2],
          [113, -17, 6.8]
        ],
        [
          [48, -21, 9.6],
          [72, -24, 9],
          [92, -29, 8],
          [106, -37, 6.6]
        ]
      ],
      d = SWORD.dagger(K, (x, y) => {
        const s = Math.sin((-SWORD.LOW * PI) / 180),
          k = Math.cos((SWORD.LOW * PI) / 180);
        return fr(fr.len + GRIP * Z + (x * k - y * s), x * s + y * k);
      });
    return {
      rest:
        hang.map(P => finger(P, { bend: [0.42, 0.74], nail: 1, soft: 1 })).join('') +
        palm() +
        finger(
          [
            [10, -17, 13],
            [30, -30, 11.6],
            [50, -38, 9.8],
            [68, -41, 8]
          ],
          { bend: [0.6], nail: 1 }
        ),
      fist:
        finger(
          [
            [10, -18, 12.6],
            [32, -32, 11.6],
            [50, -38, 10],
            [68, -35, 8.6]
          ],
          { bend: [0.62], nail: 1 }
        ) +
        rolled(0) +
        palm({ end: 52 }),
      grip:
        d.blade +
        finger(
          [
            [10, -18, 12.6],
            [30, -34, 11.6],
            [48, -42, 10],
            [67, -42, 8.6]
          ],
          { bend: [0.62], nail: 1 }
        ) +
        d.hilt +
        rolled((90 - SWORD.LOW) * 0.7) +
        palm({ end: 52 }) +
        d.guard,
      open: finger(THUMB, { bend: [0.62], nail: 1 }) + fan({ nail: 1 }) + palm()
    };
  };
};
module.exports.PALM = GRIP * Z;
