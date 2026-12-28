// What Hyōga wears: the mino, a ferryman's cape of straw in layers, white with frost; the hemp rope across his chest and its three small
// lanterns of iron (one is lit, ice blue). The cape is a cone round his neck: cone(a, s), a the angle round it (0 to his right on the
// picture, 90 towards us, 180 to the left), s from the neck to the hem. It is open in front, so that his chest shows.
module.exports = K => {
  const { INK, M, F, mix, clamp, stroke, piece, rope, thatch } = K,
    PI = Math.PI,
    DEG = PI / 180;
  const { ROPE, IRON, ICE } = M;
  const cone = (a, s) => {
    const z = Math.pow(clamp(s, 0, 1.6), 0.74),
      x = Math.cos(a * DEG),
      y = Math.sin(a * DEG);
    return [mix(566, 576, s) + mix(158, 268, z) * x, mix(588, 804, s) + mix(34, 78, z) * y];
  };
  // a layer from one angle to another, its roots at s0, its ends at s1
  const layer = (a0, a1, s0, s1, o) => thatch((t, s) => cone(mix(a0, a1, t), mix(s0, s1, s)), o);
  const PTS = {
    strawB: [
      [700, 590],
      [802, 700],
      [872, 834],
      [916, 974]
    ],
    lampA: [
      [418, 852],
      [416, 896],
      [414, 964]
    ],
    lampB: [
      [502, 796],
      [500, 844],
      [498, 924]
    ],
    lampC: [
      [588, 722],
      [588, 762],
      [588, 826]
    ]
  };
  const RING = [
    [398, 574],
    [420, 600],
    [470, 620],
    [534, 630],
    [600, 628],
    [664, 612],
    [712, 586],
    [734, 562]
  ]; // the rope that ties it round his neck
  const mino = () => ({
    // over the two shoulders, before the arms: the longest layer, then a shorter one
    mino:
      layer(152, 197, 0.4, 1.12, { n: 6, w: 31, seed: 3, root: 0.4, dark: 0.2 }) +
      layer(-14, 80, 0.4, 1.2, { n: 10, w: 33, seed: 5, root: 0.4, dark: t => 0.6 - t * 0.5 }) +
      layer(150, 195, 0.1, 0.78, { n: 6, w: 29, seed: 7, root: 0.42, dark: 0.1 }) +
      layer(-12, 86, 0.1, 0.8, { n: 10, w: 30, seed: 9, root: 0.4, dark: t => 0.55 - t * 0.5 }),
    collar:
      layer(128, 200, -0.02, 0.44, { n: 7, w: 26, seed: 11, dark: 0, white: 1 }) +
      layer(-18, 100, -0.02, 0.46, { n: 11, w: 27, seed: 13, dark: t => 0.4 - t * 0.5, white: 0.9 }) +
      rope(RING, 13, ROPE, { w: 5 }) +
      knot() +
      bend(397, 573, 0.87) +
      bend(735, 561, -0.83),
    strawB: back()
  });
  // where that rope goes round behind him: seen from its end
  const bend = (x, y, a) =>
    piece(
      K.put(
        [
          [0, -15],
          [8, -10],
          [10, 2],
          [6, 13],
          [-3, 15],
          [-9, 6],
          [-9, -8]
        ],
        [x, y],
        a
      ),
      ROPE,
      {
        lit: [
          K.put(
            [
              [-12, -17, 1],
              [2, -17, 1],
              [-1, 0],
              [-4, 17, 1],
              [-13, 15, 1]
            ],
            [x, y],
            a
          )
        ],
        moon: 0,
        warm: 0,
        w: 5
      }
    );
  const knot = () =>
    rope(
      [
        [486, 624],
        [476, 660],
        [484, 700]
      ],
      8.5,
      ROPE,
      { w: 4.4 }
    ) +
    rope(
      [
        [498, 626],
        [506, 658],
        [500, 684]
      ],
      8.5,
      ROPE,
      { w: 4.4 }
    ) +
    rope(
      [
        [472, 638],
        [492, 620],
        [514, 642]
      ],
      12,
      ROPE,
      { w: 4.6 }
    );
  // behind him: three long layers thrown back by the wind of the sea
  const back = () => {
    const P = K.along(
        PTS.strawB.map((q, i) => [q[0], q[1], [46, 76, 80, 62][i]]),
        12
      ),
      f = (s0, s1) => (t, s) => {
        const u = mix(s0, s1, s),
          v = mix(1, -1, t) * mix(0.7, 1.12, s);
        if (u <= 1) return P.at(u, v);
        const a = P.at(1, v),
          b = P.at(0.94, v);
        return [a[0] + ((a[0] - b[0]) * (u - 1)) / 0.06, a[1] + ((a[1] - b[1]) * (u - 1)) / 0.06];
      };
    return (
      thatch(f(0.4, 1.16), { n: 6, w: 34, seed: 21, dark: t => 0.9 - t * 0.6, rag: 0.26, root: 0.5 }) +
      thatch(f(0.14, 0.84), { n: 6, w: 33, seed: 23, dark: t => 0.8 - t * 0.6, rag: 0.22, root: 0.46 }) +
      thatch(f(-0.04, 0.52), { n: 6, w: 31, seed: 25, rag: 0.2, dark: t => 0.6 - t * 0.5 })
    );
  };
  // on an arm: a flap of straw that hides the shoulder and moves with it, down to where the elbow starts
  const flap = (A, B, near) => {
    const f = K.frame(A, B),
      W = near ? 66 : 58,
      g = (u0, u1, w0, w1) => (t, s) => {
        const v = mix(-1, 1, t);
        return f(mix(u0, u1 * (1 - 0.12 * v * v), s), v * mix(w0, w1, Math.pow(s, 0.7)) * W);
      },
      dark = t => (near ? 0.1 + 0.6 * t : 0.3);
    return (
      thatch(g(-8, near ? 140 : 128, 0.8, 1.12), { n: near ? 6 : 5, w: 29, seed: near ? 31 : 41, rag: 0.18, root: 0.5, dark }) +
      thatch(g(-34, near ? 84 : 74, 0.6, 1.08), { n: near ? 6 : 5, w: 29, seed: near ? 33 : 43, rag: 0.2, dark })
    );
  };

  // ---------- the rope, and a small lantern of iron: a roof, a cage of six bars, a foot. lit: a cold flame behind panes of ice
  const ROPES = [
    [700, 622],
    [664, 668],
    [588, 722],
    [502, 796],
    [418, 852],
    [352, 884],
    [324, 892]
  ];
  const strap = () => rope(ROPES, 20, ROPE, { w: 6 });
  let lit_ = 0; // each lit lantern its own halo
  const lamp = (P, z, lit) => {
    const [[x0, y0], , [x, y]] = P,
      p = (a, b, f) => [x + a * z, y + b * z, f],
      S = IRON,
      g = { ...ICE };
    const id = `hyglow${lit ? ++lit_ : 0}`,
      glow = lit
        ? `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${78 * z}">` +
          `<stop offset="0" stop-color="#bff3ff" stop-opacity=".75"/>` +
          `<stop offset=".5" stop-color="#7fd6ff" stop-opacity=".28"/>` +
          `<stop offset="1" stop-color="#5fb4ff" stop-opacity="0"/></radialGradient>` +
          `<circle cx="${x}" cy="${y}" r="${78 * z}" fill="url(#${id})"/>`
        : '';
    const pane = piece(
      [p(-25, -30, 1), p(25, -30, 1), p(29, 0), p(24, 32, 1), p(-24, 32, 1), p(-29, 0)],
      lit
        ? { ...g, c: '#8fe6ff', cj: '#d9fbff', co: '#4fb4ea', cn: '#2f7fc4' }
        : { ...S, c: '#262a55', cj: '#3d4580', co: '#171838', cn: '#0d0c24' },
      {
        as: lit ? 'flame' : 'pane',
        lit: lit
          ? [[p(-14, -18, 1), p(0, -28), p(13, -14), p(16, 10), p(8, 26), p(-10, 26), p(-17, 8)]]
          : [[p(-26, -30, 1), p(-6, -30, 1), p(-10, 30, 1), p(-28, 30, 1)]],
        shade: [[p(14, -34, 1), p(30, -34, 1), p(30, 34, 1), p(18, 34, 1), p(21, 0)]],
        bright: lit ? [[p(0, -22, 1), p(7, -2), p(8, 12), p(0, 22), p(-8, 12), p(-6, -2)]] : [],
        moon: 0,
        warm: 0,
        w: 5
      }
    );
    const bars =
      [-15, 0, 15]
        .map((v, i) => stroke([p(v * 0.92, -32), p(v * 1.16, 0), p(v * 0.9, 34)], (i === 1 ? 6 : 5) * z ** 0.5, { a: 0.9, b: 0.9 }))
        .join('') + stroke([p(-30, 0), p(0, 5), p(30, 0)], 5 * z ** 0.5, { a: 0.9, b: 0.9 });
    const roof = piece(
      [
        p(-40, -26, 1),
        p(-30, -38),
        p(-14, -48),
        p(-8, -58, 1),
        p(8, -58, 1),
        p(14, -48),
        p(30, -38),
        p(40, -26, 1),
        p(22, -21),
        p(0, -19),
        p(-22, -21)
      ],
      S,
      {
        lit: [[p(-42, -24, 1), p(-30, -40), p(-10, -56, 1), p(-1, -58, 1), p(-6, -40), p(-16, -20, 1)]],
        shade: [[p(10, -60, 1), p(14, -40), p(18, -16, 1), p(46, -20, 1), p(30, -44)]],
        bright: [[p(-31, -32, 1), p(-22, -39), p(-12, -46, 1), p(-18, -34)]],
        moon: 3,
        warm: 3.4,
        w: 5
      }
    );
    const base = piece([p(-29, 27, 1), p(0, 31), p(29, 27, 1), p(32, 38), p(24, 47, 1), p(0, 50), p(-24, 47, 1), p(-32, 38)], S, {
      lit: [[p(-32, 26, 1), p(-8, 30, 1), p(-10, 50, 1), p(-32, 46, 1)]],
      shade: [[p(10, 28, 1), p(36, 24, 1), p(32, 52, 1), p(12, 52, 1)]],
      moon: 3,
      warm: 3.4,
      w: 5
    });
    // hung from the rope by a short chain
    const n = Math.max(2, Math.round((y - 66 * z - y0) / 13));
    let links = '';
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n,
        cx = mix(x0, x, t),
        cy = mix(y0 - 4, y - 66 * z, t),
        rx = i % 2 ? 2.4 : 6;
      links +=
        `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx}" ry="8.6" fill="none" stroke="${INK}" stroke-width="7.4"/>` +
        `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${rx}" ry="8.6" fill="none" stroke="${S.cj}" stroke-width="3"/>`;
    }
    const ring =
      `<circle cx="${x}" cy="${(y - 64 * z).toFixed(1)}" r="${(8 * z).toFixed(1)}" fill="none" stroke="${INK}" stroke-width="9"/>` +
      `<circle cx="${x}" cy="${(y - 64 * z).toFixed(1)}" r="${(8 * z).toFixed(1)}" fill="none" stroke="${S.cj}" stroke-width="3.6"/>`;
    return glow + links + ring + pane + F(bars, INK) + roof + base;
  };
  return { PTS, ROPES, cone, mino, flap, strap, lamp };
};
