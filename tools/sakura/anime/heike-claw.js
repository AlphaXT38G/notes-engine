// Heike's great pincer, as long as his body: dark red, going to ivory at its ends, its crest grained, its belly pale, toothed like a trap,
// crossed by old cuts. It is his far forearm and hand in one: the game bends it at the elbow (the carpus, a knob of shell with thorns, an
// iron shackle round it), and the upper finger turns by itself on its hinge: that finger is the `weapon` of the drawing.
//   palm(): forearm, palm and fixed finger (bone S2); finger(): the moving one, in the drawing's own frame; carpus(): its elbow, a knob,
//   all that is left when the pincer has been thrown; tell(u, v): a point along the forearm (u, from the elbow) and across it (v < 0: up).
const { J } = require('./heike-joints.js');
// It is drawn first a little smaller, its hinge there, then made larger from the elbow
const HINGE = [54, 566],
  SIZE = 1.14;
module.exports = K => {
  const { MAT, F, mix, flat, line, ribbon, stroke, piece, grains, frame, rnd, barnacles, oval, shrink, shift, claw } = K,
    { PN, IV, BO } = MAT;
  const [, E] = J.sword,
    f = frame(E, HINGE),
    L_ = f.len,
    g = L => f.L(L);
  // ---------- what both fingers share: the ivory that comes up from the tip in points, u from where
  const ivory = (u0, seed, lo, hi) => {
    const r = rnd(seed),
      z = [...Array(15)].map((_, i) => {
        const v = mix(lo, hi, i / 14);
        return [u0 + (i % 2 ? 26 : -20) * (0.5 + r()) + 20 * Math.sin(i * 0.9), v, i % 2 ? 0 : 1];
      });
    const edge = d => flat(g([...z.map(p => [p[0] + d, p[1], p[2]]), [760, hi, 1], [760, lo, 1]]));
    return F(edge(-46), PN.cj, 0.6) + F(edge(-16), BO.co) + F(edge(6), IV.c);
  };
  // the mottling of an old shell: pale rings scattered on the red
  const mottle = (P, seed) => {
    const r = rnd(seed);
    return F(
      P.map(([u, v, q]) => {
        const O = oval(u, v, q * (0.9 + r() * 0.3), q * (0.7 + r() * 0.3), r() * 3, 8);
        return flat(g(O)) + flat(g([...shrink(O, 0.62)].reverse()));
      }).join(''),
      PN.cj,
      0.42
    );
  };
  // an old cut: its lips pale, its bottom dark
  const scar = (L, w = 7) =>
    F(stroke(g(shift(L, 3, 5)), w * 1.5, { a: 0.3, b: 0.2 }), PN.cl, 0.9) + F(stroke(g(L), w, { a: 0.3, b: 0.2 }), PN.cn);

  const PALM = [
    [-20, -36],
    [40, -72],
    [110, -104],
    [180, -108],
    [234, -88],
    [276, -56, 1],
    [292, -14],
    [288, 34],
    [304, 58, 1],
    [326, 70],
    [340, 60, 1],
    [364, 84],
    [384, 66],
    [404, 60, 1],
    [424, 92],
    [446, 88],
    [460, 76, 1],
    [476, 92],
    [496, 86],
    [508, 70, 1],
    [528, 74],
    [566, 44],
    [592, -4, 1],
    [604, 40],
    [588, 96],
    [540, 146],
    [462, 180],
    [370, 196],
    [270, 200],
    [170, 184],
    [84, 144],
    [20, 88],
    [-22, 40]
  ];
  const palm = () =>
    piece(g(PALM), PN, {
      as: 'claw',
      w: 6.4,
      moon: 10,
      warm: 8,
      lit: [
        g([
          [-30, -60, 1],
          [60, -110, 1],
          [250, -130, 1],
          [280, -60],
          [240, -30],
          [150, -34],
          [60, -10],
          [-20, 10, 1]
        ])
      ],
      shade: [
        g([
          [-40, 40, 1],
          [60, 84],
          [160, 122],
          [280, 134],
          [400, 132],
          [500, 116],
          [610, 50, 1],
          [640, 220, 1],
          [100, 240, 1],
          [-60, 120, 1]
        ])
      ],
      deep: [
        g([
          [60, 130, 1],
          [150, 166],
          [280, 178],
          [420, 164],
          [540, 124],
          [620, 60, 1],
          [620, 240, 1],
          [60, 240, 1]
        ]),
        // the hollow where the finger turns
        g([
          [262, -76, 1],
          [270, -30],
          [262, 20],
          [276, 62, 1],
          [320, 80, 1],
          [330, -80, 1]
        ])
      ],
      bright: [
        g([
          [60, -78],
          [120, -96],
          [190, -98],
          [224, -84],
          [180, -84],
          [110, -78]
        ])
      ],
      over:
        mottle(
          [
            [110, -20, 24],
            [160, 20, 30],
            [90, 40, 24],
            [220, 60, 26],
            [150, 84, 24],
            [230, -20, 18],
            [60, 10, 16],
            [300, 110, 26],
            [370, 126, 22],
            [200, 126, 24]
          ],
          5
        ) +
        ivory(452, 8, 30, 240) +
        // the light and the shade of its ivory end
        F(
          flat(
            g([
              [470, 104, 1],
              [540, 84],
              [584, 30],
              [592, -10, 1],
              [600, 30],
              [574, 90],
              [520, 122],
              [462, 134, 1]
            ])
          ),
          IV.cj
        ) +
        F(
          flat(
            g([
              [430, 170, 1],
              [520, 146],
              [580, 98],
              [606, 40, 1],
              [640, 200, 1],
              [440, 230, 1]
            ])
          ),
          IV.co
        ) +
        // the teeth: ivory, each with its shadow
        [
          [340, 62, 17],
          [404, 64, 21],
          [460, 80, 15],
          [508, 74, 13]
        ]
          .map(([u, v, r]) =>
            piece(
              g([
                [u - r, v + r * 1.15],
                [u - r * 0.7, v + 2],
                [u, v - 5],
                [u + r * 0.7, v + 2],
                [u + r, v + r * 1.15],
                [u, v + r * 1.6]
              ]),
              IV,
              {
                w: 3,
                moon: 2.4,
                warm: 0,
                as: 'tooth',
                shade: [
                  g([
                    [u + r * 0.2, v - 8, 1],
                    [u + r * 0.3, v + r * 2, 1],
                    [u + r * 2, v + r * 2, 1],
                    [u + r * 2, v - 8, 1]
                  ])
                ]
              }
            )
          )
          .join('') +
        scar([
          [96, -58],
          [132, -20],
          [150, 34],
          [152, 90]
        ]) +
        scar([
          [140, -70],
          [176, -26],
          [196, 30],
          [200, 74]
        ]) +
        scar(
          [
            [330, 104],
            [374, 118],
            [420, 116]
          ],
          5
        ) +
        // the grains of its crest, in rows, larger towards the top
        grains(
          [...Array(26)].map((_, i) => {
            const t = (i % 13) / 13,
              row = Math.floor(i / 13);
            const u = mix(16, 250, t) + row * 9,
              top = -50 - 56 * Math.sin(Math.PI * Math.min(1, t * 0.86 + 0.14));
            const p = f(u, top + 12 + row * 17);
            return [p[0], p[1], 7.4 - row * 1.8 + (i % 3)];
          }),
          PN
        ) +
        grains(
          [...Array(12)].map((_, i) => {
            const p = f(mix(230, 430, i / 11), 158 + 6 * Math.sin(i * 1.1));
            return [p[0], p[1], 4.4 + (i % 3)];
          }),
          PN
        ) +
        // the lip that covers the hinge
        F(
          ribbon(
            line(
              g([
                [272, -60],
                [286, -16],
                [282, 34],
                [300, 60]
              ])
            ).map(p => [p[0], p[1], 5])
          ),
          PN.cj
        )
    });

  // ---------- the moving finger, shut
  const FINGER = [
    [206, 2],
    [216, -38],
    [252, -60],
    [310, -76],
    [380, -82],
    [452, -70],
    [522, -34],
    [578, 22],
    [600, 74, 1],
    [566, 58],
    [540, 44],
    [524, 58, 1],
    [508, 40],
    [484, 34],
    [462, 56, 1],
    [444, 36],
    [416, 26],
    [388, 48],
    [368, 50, 1],
    [352, 30],
    [326, 36],
    [300, 48],
    [262, 56],
    [222, 42]
  ];
  const finger = () =>
    piece(g(FINGER), PN, {
      as: 'claw',
      w: 6.2,
      moon: 9,
      warm: 7,
      lit: [
        g([
          [200, -50, 1],
          [300, -90, 1],
          [460, -90, 1],
          [560, -20, 1],
          [500, -20],
          [400, -44],
          [300, -36],
          [210, -6, 1]
        ])
      ],
      shade: [
        g([
          [200, 24, 1],
          [280, 24],
          [360, 10],
          [450, 14],
          [530, 34],
          [610, 80, 1],
          [560, 100, 1],
          [200, 100, 1]
        ])
      ],
      over:
        mottle(
          [
            [330, -26, 18],
            [380, -34, 16],
            [290, -10, 16],
            [420, -22, 14]
          ],
          9
        ) +
        ivory(440, 21, -110, 120) +
        F(
          flat(
            g([
              [470, -70, 1],
              [540, -26],
              [590, 34],
              [602, 78, 1],
              [566, 36],
              [520, 0],
              [462, -26, 1]
            ])
          ),
          IV.cj
        ) +
        F(
          flat(
            g([
              [440, 24, 1],
              [500, 22],
              [560, 46],
              [604, 80, 1],
              [560, 110, 1],
              [440, 100, 1]
            ])
          ),
          IV.co
        ) +
        [
          [368, 36, 15],
          [462, 42, 13],
          [524, 46, 10]
        ]
          .map(([u, v, r]) =>
            piece(
              g([
                [u - r, v - r],
                [u - r * 0.8, v + r * 0.4],
                [u, v + r * 1.05],
                [u + r * 0.7, v + r * 0.4],
                [u + r, v - r],
                [u, v - r * 1.4]
              ]),
              IV,
              {
                w: 3,
                moon: 0,
                warm: 0,
                as: 'tooth',
                shade: [
                  g([
                    [u + r * 0.1, v - r * 2, 1],
                    [u + r * 0.2, v + r * 2, 1],
                    [u + r * 2, v + r * 2, 1],
                    [u + r * 2, v - r * 2, 1]
                  ])
                ]
              }
            )
          )
          .join('') +
        grains(
          [...Array(13)].map((_, i) => {
            const t = i / 12,
              p = f(mix(262, 440, t), -52 - 16 * Math.sin(Math.PI * Math.min(1, t + 0.1)));
            return [p[0], p[1], 6.6 - 2.6 * t + (i % 2)];
          }),
          PN
        )
    });

  // ---------- the carpus: a knob of shell with thorns, over the elbow, and the shackle of the anchor's chain
  const carpus = () => {
    const thorn = (a, r, l) => {
      const c = Math.cos(a),
        s = Math.sin(a);
      return piece(
        g([
          [c * r - s * 15, s * r + c * 15, 2],
          [c * r + s * 15, s * r - c * 15, 1],
          [c * (r + l) + 6, s * (r + l), 1]
        ]),
        PN,
        { w: 4, moon: 3, warm: 2, as: 'thorn', shade: [] }
      );
    };
    const O = [
      [-62, 6],
      [-52, -44],
      [-8, -70],
      [40, -64],
      [72, -34],
      [78, 14],
      [66, 62],
      [22, 84],
      [-30, 68]
    ];
    return (
      thorn(-1.2, 54, 40) +
      thorn(-1.9, 54, 32) +
      piece(g(O), PN, {
        as: 'claw',
        w: 5.6,
        moon: 8,
        warm: 6,
        lit: [g(shift(shrink(O, 0.8), -4, -22))],
        shade: [
          g([
            [-70, 40, 1],
            [0, 46],
            [80, 24, 1],
            [90, 110, 1],
            [-70, 110, 1]
          ])
        ],
        bright: [g(oval(4, -44, 24, 9, 0.1))],
        over: grains(
          [
            [-30, -16, 6],
            [-8, -6, 7],
            [18, -10, 6],
            [40, 2, 7],
            [-20, 14, 5],
            [10, 22, 6],
            [34, 32, 5]
          ].map(([u, v, r]) => [...f(u, v), r]),
          PN
        )
      }) +
      barnacles([
        [...f(-26, 52), 15],
        [...f(2, 62), 12],
        [...f(-40, 34), 9]
      ])
    );
  };
  const large = svg => K.place(svg, SIZE, E),
    tell = (u, v) => f(u * SIZE, v * SIZE);
  return { f, tell, palm: () => large(palm() + carpus()), finger: () => large(finger()), carpus: () => large(carpus()), len: L_ * SIZE };
};
Object.assign(module.exports, { SIZE });
