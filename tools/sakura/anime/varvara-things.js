// What Varvara holds and what she throws. weapon(): a wood-turner's long gouge, its handle worn by two centuries of hands, its blade
// bright; its frame is that of the hand that holds it: x to the point, y down.
// extra(): the two halves of the shell she steps out of, a berry, the bird of split wood, a ring of her skirt, a shaving, a splinter.
//   module(pens) -> { weapon(), extra() }
const { TURN, AXIS } = require('./varvara-joints.js'),
  PI = Math.PI;
module.exports = K => {
  const { MAT, PAINT, F, piece, spindle, turned, lacquer, lip, line, ribbon, path, mix, clamp } = K,
    P = require('./varvara-pattern.js')(K),
    { WD, GO, ST, BL, VR } = MAT;
  const moved = (s, dx, dy) => `<g transform="translate(${dx} ${dy})">${s}</g>`;
  const weapon = () => {
    // ---------- the handle: ash wood, polished, black at its end where it was painted once
    const handle = spindle(
      [-214, 0],
      [92, 0],
      [
        [0, 7],
        [4, 14],
        [14, 18],
        [26, 17],
        [34, 11],
        [42, 15],
        [50, 15],
        [58, 11],
        [110, 17],
        [176, 14],
        [232, 11.5],
        [258, 16],
        [268, 17],
        [276, 13],
        [306, 12]
      ],
      MAT.HD,
      {
        bulge: 0.12,
        bands: [
          [2, 33, BL],
          [41, 51, GO],
          [257, 269, VR]
        ],
        grooves: [70, 78, 226, 240],
        shine: [
          [0.24, 0.56],
          [0.62, 0.82]
        ],
        w: 4.6,
        over: f =>
          F(
            [
              [96, 0.1, 40],
              [128, 0.42, 52],
              [88, 0.62, 30],
              [150, -0.1, 44]
            ]
              .map(([u, v, l]) => ribbon([0, 0.5, 1].map(t => [...f.at(u + l * t, v + 0.05 * Math.sin(t * 6)), [0.3, 1, 0.3][t * 2]])))
              .join(''),
            MAT.HD.vein,
            0.8
          )
      }
    ).svg;
    // the ferrule
    const ferrule = spindle(
      [80, 0],
      [116, 0],
      [
        [0, 13],
        [3, 15],
        [28, 13],
        [32, 14.5],
        [36, 13]
      ],
      GO,
      { bulge: 0.12, grooves: [8, 24], shine: [[0.2, 0.8]], w: 4.2 }
    ).svg;
    // ---------- the blade: a round neck, then a long bar with a hollow in it, its end ground on the slant: a skew
    const half = x => {
        const L = [
          [112, 7.5],
          [150, 7],
          [190, 8.5],
          [240, 15],
          [300, 18.5],
          [420, 19],
          [500, 18]
        ];
        for (let i = 1; i < L.length; i++)
          if (x <= L[i][0]) return mix(L[i - 1][1], L[i][1], K.sm(0, 1, (x - L[i - 1][0]) / (L[i][0] - L[i - 1][0])));
        return 18;
      },
      X = [...Array(40)].map((_, i) => 112 + (i * (506 - 112)) / 39),
      top = X.map(x => [x, -half(x)]),
      low = X.map(x => [x, half(x)]).reverse(),
      P = [...top, [540, -18.4], [579, -18], [581, -15], [522, 18], ...low],
      strip = (a, b, x0, x1) => {
        const N = 24,
          f = (k, t) => (typeof k === 'function' ? k(t) : k),
          A = [...Array(N + 1)].map((_, i) => [mix(x0, x1, i / N), half(mix(x0, x1, i / N)) * f(a, i / N)]),
          B = [...Array(N + 1)].map((_, i) => [mix(x0, x1, i / N), half(mix(x0, x1, i / N)) * f(b, i / N)]);
        return path([...A, ...B.reverse()]);
      };
    const s1 = t => Math.sin(PI * clamp(t, 0, 1));
    const blade = piece({ P, open: P.map(() => false) }, ST, {
      as: 'steel',
      moon: 0,
      warm: 0,
      w: 4.6,
      lit: [strip(-1.1, -0.42, 100, 520)],
      shade: [strip(0.36, 1.1, 100, 520)],
      over:
        // the hollow
        F(
          strip(
            t => -0.1 - 0.34 * Math.sqrt(s1(t * 0.94)),
            t => -0.1 + 0.46 * Math.sqrt(s1(t * 0.94)),
            196,
            512
          ),
          ST.cn
        ) +
        F(
          strip(
            t => 0.08,
            t => 0.08 + 0.26 * Math.sqrt(s1(t)),
            220,
            500
          ),
          ST.rf
        ) +
        // the bevel at the end, freshly ground
        F(
          path([
            [538, -30],
            [482, 30],
            [600, 30],
            [600, -30]
          ]),
          ST.cj
        ) +
        F(
          path([
            [566, -30],
            [512, 30],
            [600, 30],
            [600, -30]
          ]),
          '#ffffff'
        ) +
        F(
          ribbon([
            [541, -20, 0.8],
            [505, 6, 1.3],
            [488, 20, 0.8]
          ]),
          ST.cn
        ) +
        F(strip(-0.8, -0.6, 130, 300) + strip(-0.8, -0.62, 326, 400), '#ffffff') +
        F(strip(0.78, 0.94, 240, 500), '#ffcf8a', 0.8) +
        // hours of grinding
        F(
          [330, 346, 384, 440, 452]
            .map(x =>
              ribbon([
                [x, -half(x) * 0.5, 0.4],
                [x - 5, 0, 0.9],
                [x - 2, half(x) * 0.4, 0.4]
              ])
            )
            .join(''),
          ST.cl,
          0.5
        )
    });
    const box = [-226, -34, 800, 68];
    return { svg: moved(blade + handle + ferrule, -box[0], -box[1]), x: box[0], y: box[1], w: box[2], h: box[3], tip: [576, -15] };
  };

  // ---------- what flies, what is left behind. Each: { svg, w, h }, and k: how large it is drawn next to her (1: her own size)
  const flat = (x, y) => [x, y],
    whole = (T, y, k = 1) => path(T.round(y, -PI, PI, k)),
    // the mouth of an empty shell: the thickness of the wood, the dark, the last groove the light reaches
    mouth = (T, y, k = 1) =>
      F(whole(T, y, 1.03 * k), MAT.GO.t) +
      F(whole(T, y, 1.0 * k), WD.cj) +
      F(whole(T, y, 0.95 * k), WD.co) +
      F(whole(T, y, 0.86 * k), WD.cn) +
      F(whole(T, y, 0.82 * k), MAT.HOLE);
  const sized = (svg, [x, y, w, h], k) => ({
    svg: `<g transform="scale(${k}) translate(${-x} ${-y})">${svg}</g>`,
    w: Math.round(w * k),
    h: Math.round(h * k),
    k
  });
  const shells = () => {
    // the top half, thrown up: seen from below, the cups of her arms empty
    const below = () => -0.24,
      B = turned(TURN.chest, AXIS, below),
      H = require('./varvara-head.js')(K).on(turned(TURN.head, AXIS, below)),
      BODY = require('./varvara-body.js')(K),
      cup = (x, y, rx, ry) =>
        [
          [1.24, MAT.GO.t],
          [1.18, GO.co],
          [1.12, GO.c],
          [1, MAT.HOLE]
        ]
          .map(([q, c]) => `<ellipse cx="${x}" cy="${y}" rx="${(rx * q).toFixed(1)}" ry="${(ry * q).toFixed(1)}" fill="${c}"/>`)
          .join('');
    const top = mouth(B, 671) + BODY.bust(B) + cup(662, 496, 23, 29) + cup(416, 500, 8, 27) + H.kerchief() + H.face('calm');
    // the lower half: the bell, open at the waist
    const S = require('./varvara-skirt.js')(K),
      W = turned(
        TURN.belly.filter(q => q[0] > 655),
        AXIS,
        () => 0.2
      );
    const low = S.well3 + S.well2 + S.well1 + BODY.waist(W) + mouth(W, 661, 1.02) + S.ring1a + S.ring2a + S.ring3a;
    return { shellTop: sized(top, [394, 142, 316, 552], 0.833), shellBottom: sized(low, [165, 640, 775, 752], 0.6) };
  };
  const berry = () => ({
    svg:
      F(
        ribbon(
          line(
            [
              [44, 22, 2.6],
              [50, 10, 2.2],
              [62, 4, 3]
            ],
            6
          )
        ),
        MAT.BL.t
      ) +
      F(
        ribbon(
          line(
            [
              [44, 22, 1.4],
              [50, 10, 1.1],
              [61, 5, 1.6]
            ],
            6
          )
        ),
        PAINT.gold
      ) +
      P.leaf(flat, [
        [47, 15, 1],
        [30, 6, 5],
        [12, 10, 0.6]
      ]) +
      P.berry(flat, 45, 52, 32, P.RED) +
      F(
        P.thin(
          flat,
          [
            [20, 62],
            [32, 77],
            [52, 81],
            [68, 70]
          ],
          3
        ),
        '#ffb36a',
        0.8
      ),
    w: 90,
    h: 90,
    k: 1
  });
  // a bird of split lime wood: its body turned, its wings and its tail fans of thin slats held by a red thread
  const bird = () => {
    const slat = (x, y, a, l, w, o = {}) => {
      const c = Math.cos(a),
        s = Math.sin(a),
        q = (u, v) => [x + c * u - s * v, y + s * u + c * v],
        W = o.dark ? { ...WD, c: WD.co, cj: WD.c, co: WD.cn } : WD,
        L = [
          q(0, -1.6),
          q(l * 0.3, -w * 0.3),
          q(l * 0.62, -w * 0.5),
          [...q(l * 0.72, -w * 0.3), 1],
          q(l * 0.86, -w * 0.62),
          [...q(l, 0), 1],
          q(l * 0.86, w * 0.62),
          [...q(l * 0.72, w * 0.3), 1],
          q(l * 0.62, w * 0.5),
          q(l * 0.3, w * 0.3),
          q(0, 1.6)
        ],
        zone = (u, v, k = 1) => path([q(u, -w * k), q(v, -w * k), q(v, w * k), q(u, w * k)]);
      return piece(L, W, {
        as: 'wood',
        moon: 0,
        warm: 0,
        w: 2.8,
        lit: [path([q(0, -w), q(l * 1.1, -w), q(l * 1.1, -w * 0.02), q(0, -w * 0.02)])],
        over:
          F(zone(l * 0.76, l * 1.1), o.dark ? PAINT.wine : PAINT.red) +
          F(zone(l * 0.7, l * 0.76), PAINT.gold) +
          F(P.blob(flat, ...q(l * 0.88, 0), w * 0.16), PAINT.light)
      });
    };
    const fan = (x, y, a0, a1, n, l, w, o = {}) => {
      const A = [...Array(n)].map((_, i) => mix(a0, a1, i / (n - 1))),
        at = (a, u) => [x + Math.cos(a) * u, y + Math.sin(a) * u],
        l1 = i => l * (0.86 + 0.14 * Math.sin((PI * (i + 1)) / (n + 1)));
      const thread = A.map((a, i) => [...at(a, l1(i) * (0.5 + (i % 2) * 0.05)), 1.3]);
      return (
        A.map((a, i) => slat(x, y, a, l1(i), w, o)).join('') +
        F(ribbon(line(thread, 4).map(q => [q[0], q[1], 2])), MAT.BL.t) +
        F(ribbon(line(thread, 4).map(q => [q[0], q[1], 1.1])), PAINT.red)
      );
    };
    const D = Math.PI / 180;
    const trunk = [
      [8, 131, 1],
      [26, 123],
      [38, 113],
      [54, 108],
      [68, 115],
      [82, 124],
      [112, 128],
      [142, 134],
      [172, 142, 1],
      [172, 151, 1],
      [138, 162],
      [104, 168],
      [74, 162],
      [54, 148],
      [38, 137]
    ];
    const body = piece(trunk, VR, {
      as: 'lacquer',
      moon: 4,
      warm: 4,
      w: 4,
      lit: [
        [
          [0, 130, 1],
          [36, 104],
          [60, 100],
          [90, 118],
          [176, 136, 1],
          [176, 144, 1],
          [110, 140],
          [70, 132],
          [46, 122]
        ]
      ],
      shade: [
        [
          [40, 142, 1],
          [74, 152],
          [110, 156],
          [176, 147, 1],
          [176, 180, 1],
          [60, 180, 1]
        ]
      ],
      over:
        F(
          P.shape(flat, [
            [0, 131, 1],
            [27, 119, 1],
            [31, 134, 1]
          ]),
          PAINT.gold
        ) +
        F(
          ribbon([
            [27, 118, 1],
            [31, 136, 1]
          ]),
          MAT.BL.t
        ) +
        F(
          P.shape(flat, [
            [60, 104],
            [74, 114],
            [62, 152],
            [48, 146]
          ]),
          PAINT.black
        ) +
        F(
          P.thin(
            flat,
            [
              [60, 106],
              [55, 126],
              [48, 145]
            ],
            2.6
          ) +
            P.thin(
              flat,
              [
                [75, 114],
                [72, 134],
                [62, 154]
              ],
              2.6
            ),
          PAINT.gold
        ) +
        F(
          [
            [62, 114],
            [60, 127],
            [57, 140]
          ]
            .map(q => P.blob(flat, q[0] + 3, q[1], 2.4))
            .join(''),
          PAINT.light
        ) +
        P.leaf(flat, [
          [82, 142, 1],
          [104, 132, 7],
          [128, 140, 0.6]
        ]) +
        P.leaf(flat, [
          [82, 146, 1],
          [106, 156, 7],
          [132, 150, 0.6]
        ]) +
        F(
          [
            [138, 142],
            [148, 146],
            [138, 153],
            [158, 146]
          ]
            .map(q => P.blob(flat, q[0], q[1], 2))
            .join(''),
          PAINT.light
        ) +
        // a painted eye, long and half shut, like hers
        F(
          P.shape(flat, [
            [35, 121, 1],
            [42, 115.4],
            [50, 118, 1],
            [44, 123.4]
          ]),
          PAINT.light
        ) +
        F(
          P.shape(flat, [
            [38, 119.4, 1],
            [43, 117],
            [47.6, 118.4, 1],
            [43, 122.4]
          ]),
          PAINT.black
        ) +
        F(
          P.thin(
            flat,
            [
              [33, 120.6],
              [42, 114.6],
              [53, 117.6]
            ],
            2.6
          ),
          PAINT.black
        ) +
        F(
          P.thin(
            flat,
            [
              [58, 111],
              [74, 121],
              [96, 129]
            ],
            4
          ),
          '#fff3ee'
        )
    });
    return {
      svg:
        fan(150, 146, 34 * D, -26 * D, 7, 98, 17, {}) +
        fan(92, 128, -128 * D, -40 * D, 8, 104, 18, { dark: 1 }) +
        body +
        fan(104, 144, -112 * D, -12 * D, 9, 128, 20, {}) +
        K.ball(104, 144, 8.5, GO, { pin: 0 }),
      w: 260,
      h: 210,
      k: 1
    };
  };
  // a ring of the skirt, alone in the air: its outside in front, its inside behind. ring, then ringB: half a motif further
  const ring = phase => {
    const T = turned(
        [
          [30, 188],
          [44, 196],
          [64, 201],
          [84, 200],
          [92, 197]
        ],
        210,
        () => 0.13
      ),
      n = 10,
      per = (2 * PI) / n;
    let paint = '';
    for (let i = -n; i <= n; i++) {
      const t = (i + phase) * per + 0.12;
      if (Math.abs(t) > PI / 2 + per) continue;
      const f = T.map(t, 62);
      paint +=
        P.leaf(f, [
          [18, 8, 1],
          [42, -10, 5],
          [68, -8, 0.6]
        ]) +
        P.leaf(f, [
          [18, 0, 1],
          [44, 14, 5],
          [72, 8, 0.6]
        ]) +
        P.berries(f, 62, -14, 4, 5.4, { seed: 3 }) +
        P.peony(f, 0, 0, 23, { seed: 3, C: { ...P.GILT, a: PAINT.black, e: PAINT.black } });
    }
    const inside =
      F(whole(T, 30, 1.02), GO.t) +
      F(whole(T, 30, 1.005), WD.cj) +
      F(whole(T, 30, 0.965), WD.cn) +
      [36, 46, 56].map((y, i) => F(ribbon(T.round(y, PI * 0.56, PI * 1.44, 0.95).map(q => [q[0], q[1], 1.6])), i ? WD.co : WD.c)).join('');
    return {
      svg:
        inside +
        piece(T.outline(30, 92, { near: 1 }), VR, {
          as: 'lacquer',
          moon: 4,
          warm: 4,
          w: 4.8,
          lit: [T.strip(-1.36, -0.66)],
          over: paint + lacquer(T, 36, 88, { w: 5 }),
          top: lip(T, 29, 8) + lip(T, 85, 7)
        }),
      w: 420,
      h: 124,
      k: 1
    };
  };
  // a curl of wood, as the chisel throws it: a thin band rolled round an axis that rises to the right, tighter and tighter. Its turns
  // behind show its inside, those in front its outside
  const shaving = () => {
    const tilt = -0.42,
      e = [Math.cos(tilt), Math.sin(tilt)],
      END = 8.6 * PI,
      at = (a, k) => {
        const t = a / END,
          R = mix(41, 13, Math.pow(t, 0.8)),
          along = mix(26, 122, Math.pow(t, 0.9)) + Math.cos(a) * R * 0.3 + k * mix(17, 8, t) * Math.min(1, (END - a) / 1.6, 0.25 + a / 1.2),
          up = -Math.sin(a) * R;
        return [10 + e[0] * along - e[1] * up, 84 + e[1] * along + e[0] * up];
      },
      strip = (a, b, k0, k1) => {
        const A = [...Array(25)].map((_, i) => mix(a, b, i / 24));
        return path([...A.map(q => at(q, k0)), ...A.map(q => at(q, k1)).reverse()]);
      },
      // (strokes with round ends: where a turn goes behind, two edges meet)
      edge = (a, b, k, w, c) =>
        `<path d="M${[...Array(25)].map((_, i) => at(mix(a, b, i / 24), k).map(v => v.toFixed(1))).join('L')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const runs = [];
    for (let a = 0; a < END; a = (Math.floor(a / PI + 0.5 + 1e-6) + 0.5) * PI)
      runs.push([a, Math.min(END, (Math.floor(a / PI + 0.5 + 1e-6) + 0.5) * PI)]);
    const draw = ([a, b]) => {
      const front = Math.cos((a + b) / 2) > 0,
        g = u => mix(a, b, u),
        up = front === Math.sin(b) > Math.sin(a) ? 1 : -1, // where the light of the moon falls: high on each turn
        hi = up > 0 ? [0.55, 0.9] : [0.1, 0.45],
        lo = up > 0 ? [0, 0.24] : [0.76, 1];
      return (
        edge(a, b, 0, 5, MAT.BL.t) +
        edge(a, b, 1, 5, MAT.BL.t) +
        F(strip(a, b, 0, 1), front ? WD.c : WD.cn) +
        F(strip(g(lo[0]), g(lo[1]), 0, 1), front ? WD.co : MAT.WF.cn) +
        F(strip(g(hi[0]), g(hi[1]), 0, 1), front ? WD.cj : WD.co) +
        (front ? F(strip(g(hi[0] + 0.1), g(hi[1] - 0.1), 0.12, 0.42), '#fff7e2') : '') +
        edge(g(0.06), g(0.94), 0.72, 1, front ? WD.co : WD.cn)
      );
    };
    const back = runs.filter(r => Math.cos((r[0] + r[1]) / 2) < 0),
      front = runs.filter(r => Math.cos((r[0] + r[1]) / 2) >= 0);
    return { svg: back.map(draw).join('') + front.map(draw).join(''), w: 160, h: 124, k: 1 };
  };
  // a splinter of the shell when it breaks: lacquer, gold, and the pale wood of its edge
  const shard = () => ({
    svg:
      piece(
        [
          [6, 40, 1],
          [30, 14, 1],
          [62, 6, 1],
          [104, 22, 1],
          [84, 40, 1],
          [92, 58, 1],
          [48, 54, 1]
        ],
        WD,
        {
          as: 'wood',
          moon: 0,
          warm: 3,
          w: 4,
          lit: [
            [
              [6, 40, 1],
              [40, 60, 1],
              [100, 62, 1],
              [80, 44, 1]
            ]
          ]
        }
      ) +
      piece(
        [
          [8, 36, 1],
          [31, 12, 1],
          [62, 5, 1],
          [100, 18, 1],
          [78, 33, 1],
          [83, 48, 1],
          [48, 44, 1]
        ],
        BL,
        {
          as: 'lacquer',
          moon: 3,
          warm: 0,
          w: 3.4,
          lit: [
            [
              [0, 34, 1],
              [30, 8, 1],
              [56, 0, 1],
              [30, 44, 1]
            ]
          ],
          over:
            P.leaf(flat, [
              [20, 36, 1],
              [44, 22, 6],
              [74, 20, 0.6]
            ]) +
            P.berry(flat, 70, 34, 7, P.RED) +
            F(
              P.thin(
                flat,
                [
                  [34, 16],
                  [48, 11],
                  [64, 9]
                ],
                4
              ),
              '#f6f8ff'
            )
        }
      ),
    w: 112,
    h: 68,
    k: 1
  });
  const extra = () => ({ ...shells(), berry: berry(), bird: bird(), ring: ring(0), ringB: ring(0.5), shaving: shaving(), shard: shard() });
  return { weapon, extra };
};
