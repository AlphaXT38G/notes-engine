// Varvara's head: an egg of lime wood, a kerchief of vermilion lacquer painted on it, and in its opening a face, as on an icon. The four
// faces (swaps) are four paintings on the same wood: calm, the lids half down; shout: the eyes open, black; hurt: split; closed.
// The face is told from the front, on a flat plane (x to her left, y down, 0 0 between the eyes and the nose), then laid on the egg.
//   module(pens) -> { on(T) -> { kerchief(), face(kind) }, T: turned(); parts() }
const { TURN, AXIS } = require('./varvara-joints.js'),
  PI = Math.PI;
const OPEN = [
  [0, -98],
  [34, -88],
  [57, -56],
  [65, -10],
  [61, 36],
  [42, 74],
  [0, 95],
  [-42, 74],
  [-61, 36],
  [-65, -10],
  [-57, -56],
  [-34, -88]
];
module.exports = K => {
  const { MAT, PAINT, F, turned, lacquer, lip, piece, outline, path, ribbon, line, rnd, blend, crack, chip } = K,
    P = require('./varvara-pattern.js')(K),
    { VR, FL, GO, WD } = MAT;
  const FACE = K.FACE || {
    base: FL.c,
    lit: FL.cj,
    shade: '#b98f86',
    deep: '#86597a',
    line: '#2b1538',
    hair: '#1b1433',
    hairlit: '#4b3f7e',
    lip: '#a52434',
    liplit: '#d8544a',
    cheek: '#d2473c',
    white: '#fff6e4',
    eye: '#140b26'
  };
  const on = T => {
    const f = T.map(-0.44, 285, 101),
      at = L => L.map(q => [...f(q[0], q[1]), ...q.slice(2)]),
      grow = k => OPEN.map(q => [q[0] * k, q[1] * (1 + (k - 1) * 0.72)]),
      area = L => path(outline(L).P.map(q => f(q[0], q[1]))),
      pen = (L, w, a = 0.3, b = 0.3) => {
        const Q = line(
            L.map(q => [q[0], q[1], q[2] === undefined ? 1 : q[2]]),
            7
          ),
          n = Q.length - 1;
        return ribbon(
          Q.map((q, i) => [
            ...f(q[0], q[1]),
            Math.max(0.3, (w / 2) * q[2] * Math.min(1, a + (i / n) * 5) * Math.min(1, b + (1 - i / n) * 5))
          ])
        );
      },
      two = g => g(1) + g(-1), // one side of her face, then the other
      side = (L, s) => L.map(q => [q[0] * s, ...q.slice(1)]);

    // ---------- the kerchief
    const kerchief = () => {
      const g = T.map(0.72, 288, 101),
        opening = (k, c) => F(area(grow(k)), c);
      return piece(T.outline(T.y0, T.y1, { near: 0 }), VR, {
        as: 'lacquer',
        moon: 6,
        warm: 6,
        w: 5.6,
        lit: [T.strip(-1.3, u => -0.4 + 0.1 * Math.sin(u * 5), 156, 400)],
        over:
          P.rowan(
            g,
            [
              [-10, -40],
              [-30, -80],
              [-66, -108]
            ],
            6,
            24,
            P.LB
          ) +
          P.rowan(
            g,
            [
              [0, 40],
              [-14, 74],
              [-40, 98]
            ],
            5,
            22,
            P.LB
          ) +
          P.leaf(
            g,
            [
              [20, -40, 1],
              [44, -70, 8],
              [40, -104, 1]
            ],
            P.LB
          ) +
          P.peony(g, 8, 2, 50, { C: { ...P.GILT, a: PAINT.black, e: PAINT.black }, seed: 3 }) +
          opening(1.24, GO.t) +
          opening(1.22, GO.c) +
          opening(1.17, PAINT.black) +
          dots(1.115, 30) +
          opening(1.06, GO.c) +
          lacquer(T, 172, 400, { t: 0.33, w: 3.4, run: [0, 0.4], low: 0.95, top: T.y0 }) +
          // the window of the workshop, on the top of her head
          F(
            path([...T.down(-0.96, 164, 184), ...T.down(-0.58, 162, 180).reverse()]) +
              path([...T.down(-0.5, 161.5, 178), ...T.down(-0.24, 160.5, 175).reverse()]),
            '#fff3ee',
            0.92
          ) +
          chip(T.map(0.62, 384), 0, 0, 6, 5, { long: 1.8, a: 0.3 }) +
          chip(T.map(1.0, 236), 0, 0, 5, 11, { a: 1.2 }),
        top: lip(T, 396, 11, { k: 1.01 })
      });
      function dots(k, n) {
        const O = outline(grow(k)).P,
          m = O.length;
        let s = '';
        for (let i = 0; i < n; i++) {
          const q = O[Math.round((i / n) * m) % m];
          s += P.blob(f, q[0], q[1], i % 2 ? 1.7 : 2.9);
        }
        return F(s, PAINT.gold);
      }
    };
    // ---------- a face
    const face = kind => {
      const r = rnd(5),
        shout = kind === 'shout',
        hurt = kind === 'hurt',
        closed = kind === 'closed';
      const skin =
        // the hollows, as an icon painter lays his dark ground first
        F(
          two(s =>
            area(
              side(
                [
                  [66, -60, 1],
                  [50, -40],
                  [54, 0],
                  [48, 34],
                  [28, 70],
                  [0, 90, 1],
                  [40, 90, 1],
                  [80, 40, 1]
                ],
                s
              )
            )
          ),
          FACE.shade
        ) +
        F(
          two(s =>
            area(
              side(
                [
                  [5, -30],
                  [16, -40],
                  [36, -42],
                  [52, -28],
                  [50, -8],
                  [36, 5],
                  [18, 4],
                  [8, -6]
                ],
                s
              )
            )
          ),
          FACE.shade,
          0.75
        ) +
        F(
          two(s =>
            area(
              side(
                [
                  [8, -26],
                  [24, -35],
                  [44, -28],
                  [49, -14],
                  [40, -8],
                  [20, -10],
                  [9, -14]
                ],
                s
              )
            )
          ),
          FACE.deep,
          0.42
        ) +
        F(
          area([
            [2, -26, 1],
            [9, -14],
            [10, 10],
            [15, 28],
            [10, 36],
            [2, 34, 1]
          ]),
          FACE.shade
        ) +
        F(
          area([
            [-11, 36, 1],
            [0, 42],
            [11, 36, 1],
            [5, 46],
            [-5, 46]
          ]),
          FACE.shade
        ) +
        F(
          area([
            [-14, 63],
            [0, 60],
            [14, 63],
            [8, 69],
            [-8, 69]
          ]),
          FACE.shade
        ) +
        // then the lights
        F(
          area([
            [-34, -62],
            [-12, -70],
            [14, -68],
            [34, -60],
            [30, -48],
            [10, -48],
            [0, -40],
            [-10, -48],
            [-30, -48]
          ]),
          FACE.lit
        ) +
        F(
          area([
            [-3.4, -34, 1],
            [2.6, -34, 1],
            [3, 6],
            [5, 26],
            [0, 31],
            [-5, 26],
            [-4, 6]
          ]),
          FACE.lit
        ) +
        F(
          two(s =>
            area(
              side(
                [
                  [20, 12],
                  [34, 8],
                  [46, 12],
                  [44, 28],
                  [32, 44],
                  [22, 34]
                ],
                s
              )
            )
          ),
          FACE.lit
        ) +
        F(
          area([
            [-9, 74],
            [0, 71],
            [9, 74],
            [6, 83],
            [-6, 83]
          ]),
          FACE.lit
        );
      // two red cheeks, nearly gone: what is left of a disc
      const cheeks = two(s => {
        const disc = (R, wild) =>
          [...Array(16)].map((_, i) => [
            s * (37 + Math.cos((i / 8) * PI) * R * (1 - wild * r())),
            23 + Math.sin((i / 8) * PI) * R * 0.94 * (1 - wild * r())
          ]);
        // where the colour has come off: along the hairlines of the old varnish
        const bare = [
          [-12, -9, 3.4, 1.6],
          [-5, -13, 4.4, 1.5],
          [10, 7, 4.6, 2.2],
          [3, 13, 3.6, 1.4],
          [13, -4, 2, 2.6],
          [-1, 2, 2.6, 1]
        ]
          .map(([x, y, w, h]) =>
            area(
              [
                [x - w, y, 1],
                [x - w * 0.2, y - h],
                [x + w, y - h * 0.3, 1],
                [x + w * 0.3, y + h * 0.8]
              ].map(q => [s * (37 + q[0]), 23 + q[1], q[2] || 0])
            )
          )
          .join('');
        return F(area(disc(17, 0.16)), FACE.cheek, 0.36) + F(area(disc(12, 0.24)), FACE.cheek, 0.5) + F(bare, FACE.base, 0.9);
      });
      // the hair, parted, under the kerchief
      const hair = two(
        s =>
          F(
            area(
              side(
                [
                  [0, -100, 1],
                  [0, -84, 1],
                  [18, -76],
                  [40, -58],
                  [52, -30],
                  [57, 4],
                  [61, 34, 1],
                  [90, 20, 1],
                  [70, -100, 1]
                ],
                s
              )
            ),
            FACE.hair
          ) +
          F(
            [
              [
                [2, -90],
                [26, -80],
                [48, -54],
                [58, -10]
              ],
              [
                [3, -95],
                [32, -86],
                [54, -58],
                [62.5, -16]
              ]
            ]
              .map(L => pen(side(L, s), 2, 0.1, 0.1))
              .join(''),
            FACE.hairlit
          )
      );
      const eye = s => {
        const L = q => side(q, s);
        // hurt: the lid of the side that did not split is pressed shut
        if (closed || (hurt && s < 0))
          return (
            F(
              area(
                L([
                  [8, -14],
                  [18, -26],
                  [34, -27],
                  [48, -14],
                  [36, -6],
                  [20, -6]
                ])
              ),
              FACE.base
            ) +
            F(
              area(
                L([
                  [13, -18],
                  [20, -24],
                  [34, -24],
                  [42, -17],
                  [28, -19]
                ])
              ),
              FACE.lit
            ) +
            F(
              pen(
                L([
                  [8, -14, 0.6],
                  [18, -7, 1.2],
                  [32, -5, 1.4],
                  [48, -13, 0.9]
                ]),
                4.4
              ),
              FACE.line
            ) +
            F(
              [
                [20, -6],
                [27, -4],
                [34, -5],
                [41, -8]
              ]
                .map(([x, y], i) =>
                  pen(
                    L([
                      [x, y],
                      [x + 1.5 + i, y + 5]
                    ]),
                    1.8,
                    0.8,
                    0.1
                  )
                )
                .join(''),
              FACE.line
            ) +
            F(
              pen(
                L([
                  [12, -24],
                  [28, -33],
                  [48, -22]
                ]),
                1.8
              ),
              FACE.line,
              0.8
            )
          );
        // wide open, long, all black: nothing looks out of them
        if (shout) {
          const L = q =>
            side(
              q.map(([x, y, ...z]) => [7 + (x - 7) * 0.95, -9 + (y + 9) * (y < -9 ? 0.8 : 0.9), ...z]),
              s
            );
          return (
            F(
              area(
                L([
                  [6, -10, 1],
                  [16, -23],
                  [30, -28],
                  [44, -21],
                  [53, -9, 1],
                  [40, -2],
                  [26, 0],
                  [14, -3]
                ])
              ),
              FACE.white
            ) +
            F(
              area(
                L([
                  [9, -10.5, 1],
                  [17, -21],
                  [30, -25.5],
                  [43, -19],
                  [49, -9.6, 1],
                  [39, -4],
                  [26, -2.4],
                  [15, -5]
                ])
              ),
              FACE.eye
            ) +
            F(P.blob(f, s * 28 - 6, -17.4, 1.3), FACE.white, 0.9) +
            F(
              pen(
                L([
                  [4, -9, 0.7],
                  [15, -23, 1.2],
                  [30, -28, 1.5],
                  [45, -21, 1.4],
                  [56, -7, 0.7]
                ]),
                4.4
              ),
              FACE.line
            ) +
            F(
              pen(
                L([
                  [9, -7],
                  [22, -0.5],
                  [38, -1],
                  [50, -7]
                ]),
                1.8
              ),
              FACE.line,
              0.85
            ) +
            F(
              pen(
                L([
                  [8, -26],
                  [28, -37],
                  [53, -23]
                ]),
                2
              ),
              FACE.line,
              0.8
            ) +
            F(
              pen(
                L([
                  [14, 5],
                  [28, 8.6],
                  [44, 2]
                ]),
                1.6
              ),
              FACE.deep
            )
          );
        }
        // half shut: a heavy lid, the dark of the iris cut by it
        return (
          F(
            area(
              L([
                [8, -12, 1],
                [18, -20],
                [32, -22],
                [48, -12, 1],
                [36, -5],
                [22, -4]
              ])
            ),
            FACE.white
          ) +
          F(
            area(
              L([
                [17, -20],
                [36, -20],
                [36, -10],
                [31, -5],
                [23, -5],
                [17, -11]
              ])
            ),
            FACE.eye
          ) +
          F(
            area(
              L([
                [7, -13, 1],
                [16, -26],
                [32, -30],
                [46, -23],
                [50, -12, 1],
                [40, -15],
                [27, -16],
                [15, -14]
              ])
            ),
            blend(FACE.base, FACE.shade, 0.35)
          ) +
          F(
            area(
              L([
                [14, -20],
                [22, -27],
                [34, -27],
                [42, -21],
                [28, -22]
              ])
            ),
            FACE.lit
          ) +
          F(
            pen(
              L([
                [6, -11, 0.7],
                [15, -14, 1.2],
                [27, -15.6, 1.5],
                [40, -14.6, 1.4],
                [51, -10, 0.7]
              ]),
              4.6
            ),
            FACE.line
          ) +
          F(
            pen(
              L([
                [10, -9],
                [22, -3],
                [36, -4],
                [47, -10]
              ]),
              1.8
            ),
            FACE.line,
            0.85
          ) +
          F(
            pen(
              L([
                [10, -23],
                [27, -34],
                [49, -22]
              ]),
              2
            ),
            FACE.line,
            0.8
          ) +
          F(
            pen(
              L([
                [14, 3],
                [28, 6],
                [42, 0]
              ]),
              1.5
            ),
            FACE.deep,
            0.9
          )
        );
      };
      const brow = two(s =>
        F(
          pen(
            side(
              hurt
                ? [
                    [7, -41, 1.2],
                    [20, -42, 1.3],
                    [38, -38, 1],
                    [55, -27, 0.5]
                  ]
                : shout
                  ? [
                      [4, -31, 1.3],
                      [20, -43, 1.4],
                      [40, -49, 1.1],
                      [59, -40, 0.5]
                    ]
                  : [
                      [6, -32, 1],
                      [20, -44, 1.2],
                      [39, -46, 1.1],
                      [57, -34, 0.5]
                    ],
              s
            ),
            4,
            0.5,
            0.1
          ),
          FACE.line
        )
      );
      const nose =
        F(
          pen(
            [
              [7, -30],
              [6, -10],
              [6.5, 12],
              [9.5, 26]
            ],
            2.2,
            0.2,
            0.4
          ),
          FACE.line,
          0.85
        ) +
        F(
          pen(
            [
              [-10, 29, 1.1],
              [-5, 33, 1],
              [0, 35, 1.2],
              [5, 33, 1],
              [10, 29, 1.1]
            ],
            2.6,
            0.7,
            0.7
          ),
          FACE.line
        ) +
        F(
          pen(
            [
              [-11, 25],
              [-12.5, 29],
              [-9, 32]
            ],
            1.8
          ) +
            pen(
              [
                [11, 25],
                [12.5, 29],
                [9, 32]
              ],
              1.8
            ),
          FACE.line,
          0.8
        ) +
        F(
          pen(
            [
              [-0.6, -28],
              [-0.6, 0],
              [-0.4, 25]
            ],
            1.8
          ),
          FACE.white,
          0.9
        );
      const mouth = hurt
        ? F(
            area([
              [-14, 54, 1],
              [-6, 48.4],
              [0, 49.4],
              [6, 48.2],
              [15, 53.4, 1],
              [8, 58],
              [0, 59.4],
              [-7, 58]
            ]),
            FACE.lip
          ) +
          F(
            area([
              [-13, 54, 1],
              [-4, 51.4],
              [4, 51.2],
              [14, 53.4, 1],
              [4, 54.8],
              [-4, 55]
            ]),
            FACE.eye
          ) +
          F(
            pen(
              [
                [-17, 56.6],
                [-12, 53.4],
                [0, 51.2],
                [12, 53],
                [18, 56]
              ],
              2.2,
              0.3,
              0.3
            ),
            FACE.line
          )
        : shout
          ? F(
              pen(
                [
                  [-17, 53],
                  [-8, 51.6],
                  [0, 52],
                  [8, 51.6],
                  [17, 53]
                ],
                4.4,
                0.1,
                0.1
              ),
              FACE.line
            ) +
            F(
              pen(
                [
                  [-15, 53],
                  [0, 52],
                  [15, 53]
                ],
                2.4,
                0.1,
                0.1
              ),
              FACE.liplit
            )
          : F(
              area([
                [-15, 51, 1],
                [-7, 46.6],
                [-3, 46],
                [0, 47.6],
                [3, 46],
                [7, 46.6],
                [15, 51, 1],
                [8, 57],
                [0, 59],
                [-8, 57]
              ]),
              FACE.lip
            ) +
            F(
              area([
                [-7, 53.6],
                [0, 53],
                [7, 53.6],
                [3, 57],
                [-3, 57]
              ]),
              FACE.liplit
            ) +
            F(
              pen(
                [
                  [-17, 52.4],
                  [-8, 50.6],
                  [0, 51.8],
                  [8, 50.6],
                  [17, 52.4]
                ],
                hurt ? 3.4 : 2.2,
                0.3,
                0.3
              ),
              FACE.line
            );
      // the painter's last touch: fine white strokes on the lights
      const fine = F(
        two(s =>
          [0, 1, 2]
            .map(i =>
              pen(
                side(
                  [
                    [24 + i * 3, 9 + i * 4],
                    [34 + i * 2, 7 + i * 4],
                    [43, 11 + i * 4]
                  ],
                  s
                ),
                1.1,
                0.1,
                0.1
              )
            )
            .join('')
        ) +
          [0, 1]
            .map(i =>
              pen(
                [
                  [-20 + i * 4, -64 + i * 5],
                  [0, -67 + i * 5],
                  [20 - i * 4, -64 + i * 5]
                ],
                1.1,
                0.1,
                0.1
              )
            )
            .join(''),
        FACE.white,
        0.75
      );
      const age =
        // two hairlines that follow the grain of the wood, from the crown to the lid, from the cheek to the chin
        crack(
          at([
            [-20, -94],
            [-24, -72],
            [-23, -52],
            [-28, -34],
            [-27, -26]
          ]),
          1.5,
          3,
          { lip: FACE.lit }
        ) +
        crack(
          at([
            [-24, -58],
            [-14, -50],
            [-10, -42]
          ]),
          0.9,
          5,
          { lip: FACE.lit }
        ) +
        crack(
          at([
            [54, 26],
            [47, 40],
            [44, 54],
            [34, 72]
          ]),
          1.3,
          5,
          { lip: FACE.lit }
        ) +
        chip(f, 49, 50, 5.4, 4, { a: -1.1 });
      // split along the grain, from the hair to the jaw, through the eye that stayed open: two lips of pale wood, the dark between them
      const way = [
          [19, -90],
          [21, -74],
          [18.5, -60],
          [22, -46],
          [20.5, -32],
          [25, -18],
          [23, -6],
          [27, 8],
          [24.5, 24],
          [28, 38],
          [25.5, 50],
          [28, 62],
          [26.5, 74]
        ],
        gap = [0.6, 1.8, 2.2, 2.6, 2.4, 3.6, 4.4, 3.8, 3, 3.2, 2.2, 1.4, 0.4],
        lips = k =>
          area([
            ...way.map((q, n) => [q[0] - gap[n] * k, q[1] - (n % 2), 1]),
            ...way.map((q, n) => [q[0] + gap[n] * (0.7 + k * 0.35), q[1] + (n % 2), 1]).reverse()
          ]);
      const split = hurt
        ? F(lips(1.9), WD.cj) +
          F(lips(1), MAT.HOLE) +
          crack(
            at([
              [25, 6],
              [38, 11],
              [50, 9]
            ]),
            1.7,
            8,
            { lip: WD.cj }
          ) +
          crack(
            at([
              [19, -58],
              [9, -52],
              [2, -40]
            ]),
            1.7,
            9,
            { lip: WD.cj }
          ) +
          chip(f, 33, -3, 5, 7, { a: 0.4 })
        : '';
      const O = outline(at(OPEN));
      return piece(
        { P: outline(OPEN).P.map(q => f(q[0], q[1])), open: O.open },
        { ...FL, c: FACE.base },
        {
          as: 'face',
          moon: 0,
          warm: 0,
          w: 3.4,
          over: skin + cheeks + hair + eye(1) + eye(-1) + brow + nose + mouth + fine + age + split
        }
      );
    };
    return { kerchief, face };
  };
  return {
    on,
    parts: () => {
      const H = on(turned(TURN.head, AXIS));
      return {
        head: H.kerchief(),
        face: H.face('calm'),
        faceShout: H.face('shout'),
        faceHurt: H.face('hurt'),
        faceClosed: H.face('closed')
      };
    }
  };
};
