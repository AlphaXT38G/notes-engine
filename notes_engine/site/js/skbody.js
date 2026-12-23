// ── Sakura: the samurai's body ──────────────────────────────────────────────────────────────────
// The painted samurai, cut into 15 parts at his joints (img/sakura/body.webp, all the parts on one
// sheet; tools/sakura/rig/), on a skeleton. Nothing is drawn here: skBody.step() works out his pose,
// then skBody.mesh() where every corner of every part goes; sklive.js draws them.
// Space: the pixels of the painting he was cut from (1024 x 1536, his feet near y = 1480).
//   - the bones: hips, torso, head, hat; arms and legs of two bones, solved to reach a point (ik);
//   - the hakama is carried by both legs, and a net of springs over it gives it its weight, as one
//     spring gives to each sleeve and to his hair (wind, lag, overshoot);
//   - the sword arm passes in front of him, on his far side: a copy of the sleeve and hand that show;
//   - the actions (SKB_ACTIONS) are lists of keys: [time, easing towards it, what changes].
const skBody = (() => {
  // each part on the sheet: x, y, w, h there, then x, y, w, h in the painting (tools/sakura/rig/site.py)
  const SHEET_W = 1024, SHEET_H = 512;
  const SHEET = {
    skirt: [3, 3, 358, 403, 268, 595, 715, 806],
    sleeveN: [367, 3, 92, 235, 298, 267, 185, 470],
    torso: [367, 244, 150, 229, 394, 185, 299, 458],
    sleeveR: [465, 3, 101, 214, 598, 289, 202, 429],
    legL: [523, 223, 98, 191, 309, 1128, 196, 382],
    legR: [572, 3, 66, 176, 593, 1148, 132, 353],
    saya: [644, 3, 218, 143, 263, 664, 435, 286],
    handN: [627, 185, 44, 132, 324, 558, 89, 264],
    head: [627, 323, 92, 102, 408, 60, 184, 205],
    skirtIn: [3, 412, 262, 82, 268, 1178, 525, 165],
    hatF: [523, 431, 218, 76, 271, 20, 436, 153],
    obi: [271, 412, 81, 68, 471, 496, 162, 135],
    hilt: [677, 152, 60, 58, 234, 562, 120, 115],
    pony: [677, 216, 54, 44, 555, 157, 107, 88],
    hatU: [677, 266, 218, 44, 271, 103, 435, 88],
    blade: [743, 152, 256, 24],
  };

  // ── The pose: what the keys change ──
  // rx, ry: the hips; rot: the whole body turning; flip: 1 facing left, -1 right; sq: stretch;
  // tA, hA: torso and head leaning; Lx, Ly, Lr / Rx, Ry, Rr: each foot; fo: the feet follow the body
  // (in the air) rather than the ground; sA: the scabbard; rA: the far sleeve; arm: the sword arm
  // out; sx, sy: its shoulder; hx, hy, sw: the hand and the angle of the sword; vis: the blade drawn
  const REST = {
    rx: 0, ry: 0, rot: 0, flip: 1, sq: 0, tA: 0, hA: 0, Lx: 0, Ly: 0, Lr: 0, Rx: 0, Ry: 0, Rr: 0, fo: 0,
    sA: 0, rA: 0, arm: 0, sx: 470, sy: 315, hx: 292, hy: 606, sw: .655, vis: 0,
  };
  const EASE = {
    l: u => u, o: u => 1 - Math.pow(1 - u, 3), i: u => u * u * u, s: u => u * u * (3 - 2 * u),
    x: u => u >= 1 ? 1 : 1 - Math.pow(2, -11 * u),  // explosive: almost there at once
  };
  // the sword back into its scabbard, from time t
  const SHEATHE = (t, o = {}) => [
    [t, "s", Object.assign({ hx: 150, hy: 520, sw: 2.2, tA: .02, ry: 25 }, o)],
    [t + .28, "s", { hx: 225, hy: 520, sw: .80, sy: 315, sx: 470 }],
    [t + .36, "s", { hx: 196, hy: 530, sw: .66 }],
    [t + .66, "s", { hx: 292, hy: 606, sw: .655, vis: 1, hA: -.06 }],
    [t + .67, "l", { vis: 0 }],
    [t + .85, "s", { arm: 1, hA: 0 }],
    [t + 1.1, "s", { arm: 0, rx: 0, ry: 0, tA: 0, Lx: 0, Ly: 0, Rx: 0, Ry: 0, sA: 0, rA: 0 }],
  ];
  // ev: what happens at a time (sklive.js: sounds, dust, the petals cut or blown)
  const ACTIONS = {
    iai: {
      len: 3.3,
      keys: [
        [.30, "o", { ry: 78, rx: 34, tA: -.13, hA: .08, Lx: -70, Rx: 58, sA: -.10, arm: 1, rA: -.12 }],
        [.62, "l", { ry: 92, rx: 42, tA: -.16, hx: 286, hy: 600, sA: -.13 }],
        [.66, "l", { hx: 240, hy: 565, vis: 1, sw: .7 }],
        [.74, "x", { rx: -330, ry: 96, tA: -.05, Lx: -440, Rx: -150, hx: 30, hy: 500, sx: 430, sw: 3.25, rA: .35, hA: -.05 }],
        [.80, "x", { hx: -10, hy: 300, sw: 4.05 }],
        [1.45, "o", { hx: 0, hy: 285, sw: 4.15, rx: -345, ry: 88, rA: .2 }],
        [1.62, "x", { hx: 40, hy: 520, sw: 2.75 }],
        [1.85, "s", { hx: 50, hy: 510, sw: 2.7, ry: 60 }],
        ...SHEATHE(2.1),
      ],
      ev: [[.655, "cut"], [.70, "dash"], [.78, "hit"], [1.55, "swish"]],
    },
    combo: {
      len: 4.2,
      keys: [
        [.18, "o", { ry: 55, rx: 20, tA: -.10, Lx: -60, Rx: 40, arm: 1, sA: -.08 }],
        [.26, "l", { hx: 245, hy: 570, vis: 1, sw: .7 }],
        [.35, "x", { rx: -120, hx: 10, hy: 330, sx: 430, sw: 3.95, tA: .03, Lx: -190, ry: 45, rA: .2 }],
        [.56, "o", { hx: 150, hy: 70, sy: 285, sw: 4.95, tA: .10, rx: -110, ry: 10, hA: .05 }],
        [.66, "x", { rx: -240, hx: 30, hy: 640, sy: 330, sw: 2.15, tA: -.20, Lx: -350, Rx: -70, ry: 105, rA: -.2, hA: .1 }],
        [.88, "s", { hx: 250, hy: 480, sw: 2.6, rx: -215, ry: 80, tA: -.10 }],
        [.96, "i", { hx: 80, hy: 440, sw: 3.1, flip: 0 }],
        [1.02, "l", { flip: -1 }],
        [1.10, "l", { flip: 0 }],
        [1.17, "o", { flip: 1, rx: -330, hx: -40, hy: 400, sw: 3.2, tA: -.04, Lx: -420, Rx: -160, ry: 70 }],
        [1.36, "s", { hx: 230, hy: 380, sw: 3.18, rx: -300, ry: 85, sx: 520, tA: .05 }],
        [1.46, "x", { hx: -70, hy: 385, sx: 400, rx: -470, Lx: -580, Rx: -260, sw: 3.16, tA: -.14, ry: 95, rA: .5 }],
        [2.15, "o", { rx: -478, hx: -62 }],
        [2.6, "s", { hx: 40, hy: 520, sw: 2.7, rx: -420, ry: 50, Lx: -480, Rx: -330, tA: 0, rA: 0 }],
        ...SHEATHE(2.95, { rx: -300, Lx: -310, Rx: -290 }),
      ],
      ev: [[.25, "cut"], [.34, "hit"], [.58, "cut"], [.67, "hit"], [.94, "cut"], [1.16, "hit"], [1.40, "cut"], [1.46, "big"]],
    },
    jump: {
      len: 4.0,
      keys: [
        [.28, "o", { ry: 125, tA: -.16, Lx: -40, Rx: 40, arm: 1, sA: -.1, hA: .1, sq: -.03 }],
        [.36, "l", { fo: 0, ry: 20, sq: .05 }],
        [.40, "l", { fo: 1, vis: 1, hx: 200, hy: 540, sw: .8 }],
        [.66, "o", { ry: -560, rx: -90, tA: -.12, Lx: -50, Ly: -190, Lr: .5, Rx: 30, Ry: -150, Rr: .7, hx: 140, hy: 130, sy: 290, sw: 4.6, rot: 0, sq: 0 }],
        [.98, "s", { rot: -6.2832, ry: -600, rx: -200, hx: 150, hy: 60, sw: 4.9 }],
        [1.02, "l", { tA: .12 }],
        [1.13, "i", { ry: 120, rx: -300, fo: 1, Lx: -90, Ly: -70, Lr: 0, Rx: 80, Ry: -90, Rr: .2, hx: 20, hy: 690, sy: 340, sw: 2.0, tA: -.26, hA: .12 }],
        [1.16, "l", { fo: 0, Lx: -420, Ly: 0, Rx: -180, Ry: 0, Rr: 0, ry: 150, sq: -.04 }],
        [1.75, "o", { ry: 135, sq: 0 }],
        [1.76, "l", { rot: -6.2832 }],
        [2.3, "s", { ry: 40, tA: 0, hA: 0, hx: 40, hy: 520, sw: 2.7, Lx: -360, Rx: -250 }],
        ...SHEATHE(2.65, { rx: -240, Lx: -260, Rx: -230 }),
      ],
      ev: [[.36, "dust"], [.62, "cut"], [1.02, "cut"], [1.13, "slam"]],
    },
    dash: {
      len: 3.4,
      keys: [
        [.20, "o", { ry: 80, rx: 40, tA: -.20, Lx: -60, Rx: 90, arm: 1, sA: -.1 }],
        [.25, "l", { hx: 245, hy: 570, vis: 1, sw: .72 }],
        [.36, "x", { rx: -900, ry: 96, tA: -.26, Lx: -1010, Rx: -700, hx: -20, hy: 470, sx: 420, sw: 3.2, rA: .6 }],
        [.62, "o", { rx: -930 }],
        [.68, "l", { flip: 0 }],
        [.74, "l", { flip: -1, tA: -.12 }],
        [.92, "s", { ry: 110, hx: 220, hy: 420, sw: 3.0 }],
        [1.05, "x", { rx: 260, Lx: 370, Rx: 60, hx: -30, hy: 430, sw: 3.35, tA: -.2 }],
        [1.6, "o", { rx: 280 }],
        [1.70, "l", { flip: 0 }],
        [1.78, "l", { flip: 1, tA: 0, rA: 0, Lx: 200, Rx: 330 }],
        ...SHEATHE(2.1, { rx: 140, Lx: 120, Rx: 160 }),
      ],
      ev: [[.24, "cut"], [.27, "dash"], [.36, "hit"], [.94, "cut"], [.95, "dash"], [1.05, "big"]],
    },
    guard: {
      len: 3.4,
      keys: [
        [.16, "o", { ry: 40, tA: -.05, arm: 1, Lx: -50, Rx: 50 }],
        [.24, "l", { hx: 245, hy: 570, vis: 1, sw: .7 }],
        [.36, "x", { hx: 110, hy: 430, sx: 430, sw: 4.95, tA: .03, ry: 60 }],
        [.60, "l", {}],
        [.64, "x", { rx: 70, Lx: 20, Rx: 120, tA: .12, hx: 150, sw: 5.1 }],
        [.9, "s", { rx: 60, tA: .03, hx: 110, sw: 4.9 }],
        [1.02, "l", {}],
        [1.06, "x", { rx: 130, Lx: 70, Rx: 190, hx: 160, hy: 470, tA: .14, sw: 5.2 }],
        [1.3, "s", { ry: 85, tA: -.08, hx: 240, hy: 400, sw: 3.2 }],
        [1.38, "x", { rx: -150, Lx: -260, Rx: 10, hx: -50, hy: 400, sx: 410, sw: 3.2, tA: -.14 }],
        [1.8, "o", { rx: -158 }],
        ...SHEATHE(2.1, { rx: -90, Lx: -100, Rx: -60 }),
      ],
      ev: [[.63, "spark"], [1.05, "spark"], [1.31, "cut"], [1.38, "big"]],
    },
    bow: {
      len: 3.4,
      keys: [
        [.9, "s", { tA: -.42, hA: -.14, ry: 4 }],
        [1.9, "s", { tA: -.42, hA: -.16 }],
        [3.0, "s", { tA: 0, hA: 0, ry: 0 }],
      ],
      ev: [],
    },
    // provoked: he turns to us, draws, holds his guard, then gives up and bows
    face: {
      len: 10.6,
      keys: [
        [.18, "l", { flip: 0 }],
        [.34, "o", { flip: -1 }],
        [3.0, "l", { arm: 0, vis: 0, ry: 0, Lx: 0, Rx: 0 }],
        [3.2, "o", { ry: 40, tA: -.05, arm: 1, Lx: -50, Rx: 50 }],
        [3.3, "l", { hx: 245, hy: 570, vis: 1, sw: .7 }],
        [3.45, "x", { hx: 60, hy: 430, sx: 430, sw: 4.3, tA: -.03, ry: 70, Lx: -120, Rx: 60 }],
        [6.2, "s", { hx: 70, hy: 440, sw: 4.35 }],
        ...SHEATHE(6.6),
        [7.8, "s", { tA: 0, hA: 0 }],
        [8.5, "s", { tA: -.36, hA: -.14 }],
        [9.0, "l", { tA: -.36, hA: -.14 }],
        [9.9, "s", { tA: 0, hA: 0, flip: -1 }],
        [10.05, "l", { flip: 0 }],
        [10.2, "o", { flip: 1 }],
      ],
      ev: [[3.32, "draw"], [7.26, "click"]],
    },
  };
  // each parameter's own track: [time, easing, value]
  Object.keys(ACTIONS).forEach(name => {
    const a = ACTIONS[name];
    a.tracks = {};
    a.keys.forEach(([t, ease, o]) => Object.keys(o).forEach(p => {
      if (!a.tracks[p]) a.tracks[p] = [[0, "l", REST[p]]];
      a.tracks[p].push([t, ease, o[p]]);
    }));
  });
  const lerp = (a, b, k) => a + (b - a) * k;
  const poseAt = (name, s) => {
    const q = Object.assign({}, REST);
    if (!name) return q;
    const T = ACTIONS[name].tracks;
    Object.keys(T).forEach(p => {
      const K = T[p];
      let i = K.length - 1;
      while (i > 0 && K[i - 1][0] > s) i--;
      const to = K[i];
      if (s >= to[0]) { q[p] = to[2]; return; }
      const from = K[i - 1];
      q[p] = lerp(from[2], to[2], EASE[to[1]](skClamp((s - from[0]) / (to[0] - from[0] || 1), 0, 1)));
    });
    return q;
  };

  // ── Matrices: [a, b, c, d, e, f] sends (x, y) to (ax + by + c, dx + ey + f) ──
  const mul = (A, B) => [
    A[0] * B[0] + A[1] * B[3], A[0] * B[1] + A[1] * B[4], A[0] * B[2] + A[1] * B[5] + A[2],
    A[3] * B[0] + A[4] * B[3], A[3] * B[1] + A[4] * B[4], A[3] * B[2] + A[4] * B[5] + A[5],
  ];
  const move = (x, y) => [1, 0, x, 0, 1, y], size = (a, b) => [a, 0, 0, 0, b, 0];
  const turn = a => [Math.cos(a), -Math.sin(a), 0, Math.sin(a), Math.cos(a), 0];
  const about = (a, x, y) => mul(mul(move(x, y), turn(a)), move(-x, -y));
  const at = (m, x, y) => [m[0] * x + m[1] * y + m[2], m[3] * x + m[4] * y + m[5]];

  // Two bones from A towards T: the turn of each from its rest (shoulder a0, elbow j0, hand h0);
  // out of reach they stretch a little; bend: which side the joint goes
  const ik = (A, T, a0, j0, h0, bend) => {
    const l1 = Math.hypot(j0[0] - a0[0], j0[1] - a0[1]), l2 = Math.hypot(h0[0] - j0[0], h0[1] - j0[1]);
    const reach = (l1 + l2) * .9995;
    let dx = T[0] - A[0], dy = T[1] - A[1], d = Math.hypot(dx, dy) || 1, st = 1;
    if (d > reach) {
      st = Math.min(1.14, d / reach);
      if (d > reach * st) { dx *= reach * st / d; dy *= reach * st / d; d = reach * st; }
    }
    const D = d / st, b = Math.atan2(dy, dx) + bend * Math.acos(skClamp((l1 * l1 + D * D - l2 * l2) / (2 * l1 * D), -1, 1));
    const J = [A[0] + Math.cos(b) * l1 * st, A[1] + Math.sin(b) * l1 * st], E = [A[0] + dx, A[1] + dy];
    const up = b - Math.atan2(j0[1] - a0[1], j0[0] - a0[0]);
    const low = Math.atan2(E[1] - J[1], E[0] - J[0]) - Math.atan2(h0[1] - j0[1], h0[0] - j0[0]);
    return { end: E, U: mul(mul(move(A[0], A[1]), turn(up)), move(-a0[0], -a0[1])), L: mul(mul(move(J[0], J[1]), turn(low)), move(-j0[0], -j0[1])) };
  };

  // ── The skeleton ──
  const SHOULDER = [425, 295], ELBOW = [398, 455], HAND = [355, 775], GRIP = [292, 606];
  const LEGS = { L: [[480, 760], [462, 1090], [447, 1430]], R: [[625, 760], [652, 1095], [668, 1430]] };  // hip, knee, ankle
  // the ground under him, a slope: how far below his place it is at x (sklive.js gives the knoll's)
  let ground = () => 0, stride = 1;  // stride: how much of his moves he makes (less in a narrow margin)
  const pose = (name, s, t) => {
    const q = poseAt(name, s), less = q.rx * (1 - stride);
    q.rx -= less; q.Lx -= less; q.Rx -= less;
    // the feet stand on the slope, the hips follow them; in the air (fo) the slope counts no more
    const gl = ground(447 + q.Lx, 447), gr = ground(668 + q.Rx, 668), g = ground(555 + q.rx, 555);
    q.Ly += gl * (1 - q.fo);
    q.Ry += gr * (1 - q.fo);
    q.ry += lerp(Math.max(g, (gl + gr) / 2 - 20), g, q.fo);
    const breath = Math.sin(t * 1.6) * (1 - q.arm * .6), b = { q };
    b.root = mul(mul(move(q.rx, q.ry), about(q.rot, 555, 700)), mul(mul(move(555, 1480), size(1 - q.sq * .6, 1 + q.sq)), move(-555, -1480)));
    b.torso = mul(b.root, mul(about(q.tA + breath * .004, 550, 640), mul(mul(move(550, 640), size(1 + breath * .003, 1 + breath * .005)), move(-550, -640))));
    b.head = mul(b.torso, about(q.hA + Math.sin(t * .4) * .025 * (1 - q.arm), 520, 222));
    b.hat = mul(b.head, about(Math.sin(t * .9 + 1) * .008, 488, 130));
    ["L", "R"].forEach(k => {
      const [hip, knee, ankle] = LEGS[k], x = ankle[0] + q[k + "x"], y = ankle[1] + q[k + "y"], air = at(b.root, x, y);
      const e = ik(at(b.root, hip[0], hip[1]), [lerp(x, air[0], q.fo), lerp(y, air[1], q.fo)], hip, knee, ankle, 1);
      e.F = mul(mul(move(e.end[0], e.end[1]), turn(q[k + "r"] + q.rot * q.fo)), move(-ankle[0], -ankle[1]));
      b[k] = e;
    });
    b.saya = mul(b.root, about(q.sA + breath * .004, 410, 735));
    b.near = ik(at(b.torso, SHOULDER[0], SHOULDER[1]), at(b.saya, HAND[0], HAND[1]), SHOULDER, ELBOW, HAND, -1);  // his hand on the scabbard
    b.far = mul(b.torso, about(q.rA + breath * .008, 660, 320));
    b.sword = ik(at(b.torso, q.sx, q.sy), at(b.root, q.hx, q.hy), SHOULDER, ELBOW, HAND, -1);
    b.hilt = b.saya;
    if (q.arm > .02 && (q.vis > .5 || q.hx !== GRIP[0])) b.hilt = mul(mul(move(b.sword.end[0], b.sword.end[1]), turn(q.sw + q.rot - .655)), move(-GRIP[0], -GRIP[1]));
    const h = at(b.hilt, GRIP[0], GRIP[1]);
    b.blade = mul(mul(move(h[0], h[1]), turn(Math.atan2(b.hilt[3], b.hilt[0]) + .655)), move(54, 0));
    // turning round: narrowed for an instant, then the other way
    b.flip = mul(mul(move(555 + q.rx, 0), size((q.flip < 0 ? -1 : 1) * (.58 + .42 * Math.abs(q.flip)), 1)), move(-555 - q.rx, 0));
    return b;
  };
  // the edge of the blade on the scene, near the guard and at its point
  const edge = b => [[150, 2], [430, -14]].map(p => { const w = at(b.blade, p[0], p[1]); return at(b.flip, w[0], w[1]); });

  // ── Where a point of each part goes ──
  const blend = (A, B, k) => [lerp(A[0], B[0], k), lerp(A[1], B[1], k)];
  const trunk = (b, x, y) => blend(at(b.root, x, y), at(b.torso, x, y), 1 - skSmooth(520, 665, y));
  const onLeg = (b, k, x, y) => {
    const [hip, knee] = LEGS[k], e = b[k], A = at(b.root, x, y);
    if (y < hip[1]) return A;
    return blend(A, blend(at(e.U, x, y), at(e.L, x, y), skSmooth(knee[1] - 110, knee[1] + 110, y)), skSmooth(hip[1], hip[1] + 130, y));
  };
  const hakama = (b, x, y) => {
    if (y < 665) return trunk(b, x, y);
    // the panels blown away from him follow the hips more than the legs
    return blend(blend(onLeg(b, "L", x, y), onLeg(b, "R", x, y), skSmooth(430, 690, x)), at(b.root, x, y), skSmooth(700, 900, x) * .55);
  };
  const foot = k => (b, x, y) => {
    const e = b[k], leg = blend(at(e.L, x, y), at(e.U, x, y), 1 - skSmooth(1035, 1155, y));
    return blend(leg, at(e.F, x, y), skSmooth(1395, 1450, y));
  };

  // ── The cloth: a net of springs over the hakama, one spring for each sleeve and for the hair ──
  const NX = 9, NY = 9, X0 = 250, X1 = 1000, Y0 = 585, Y1 = 1420, CARRY = .8;  // CARRY: how much of his move the cloth shares at once
  const net = [];
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const x = lerp(X0, X1, i / (NX - 1)), y = lerp(Y0, Y1, j / (NY - 1)), low = skSmooth(640, 1330, y), out = skSmooth(660, 960, x);
    net.push({
      x, y, px: 0, py: 0, vx: 0, vy: 0, ox: 0, oy: 0, tx: 0, ty: 0,
      k: lerp(1500, 150, Math.min(1, low * 1.05)) * lerp(1, .42, out * Math.min(1, low * 3)),  // stiff at the waist, loose at the hem
      wind: Math.min(1, low * .75 + out * skSmooth(690, 820, y) * .9), max: 30 + 105 * Math.max(low * .8, out),
    });
  }
  const spring = (place, k, max, wind) => ({ place, k, max, wind, px: 0, py: 0, vx: 0, vy: 0, ox: 0, oy: 0, tx: 0, ty: 0 });
  const hems = {
    near: spring(b => at(b.near.L, 440, 700), 190, 110, 1), sword: spring(b => at(b.sword.L, 440, 700), 150, 110, 1),
    far: spring(b => at(b.far, 760, 680), 170, 110, 1), hair: spring(b => at(b.head, 660, 205), 120, 70, 1.5),
  };
  const hemList = Object.keys(hems).map(k => hems[k]);
  let settled = false, lastRoot = null;
  const pull = (e, h, damp, fx, fy) => {
    e.vx += h * ((e.tx - e.px) * e.k - e.vx * damp + fx);
    e.vy += h * ((e.ty - e.py) * e.k - e.vy * damp + fy);
    e.px += h * e.vx;
    e.py += h * e.vy;
    const dx = e.px - e.tx, dy = e.py - e.ty;
    if (Math.abs(dx) > e.max) { e.px = e.tx + Math.sign(dx) * e.max; e.vx *= .5; }
    if (Math.abs(dy) > e.max) { e.py = e.ty + Math.sign(dy) * e.max; e.vy *= .5; }
  };
  // Every point is carried by a few bones, each with a weight that never changes: hakama, trunk, foot...
  // say which, and carried() asks them once, a bone at a time. After that a frame is only sums, no
  // array made for each of the 900 points (sixty times a second, that fed the garbage collector).
  // A list for one point: bone, weight, bone, weight...
  const BONES = [["root"], ["torso"], ["head"], ["hat"], ["saya"], ["hilt"], ["blade"], ["far"], ["near", "U"], ["near", "L"], ["sword", "U"], ["sword", "L"], ["L", "U"], ["L", "L"], ["L", "F"], ["R", "U"], ["R", "L"], ["R", "F"]];
  const NIL = [0, 0, 0, 0, 0, 0], ONE = [0, 0, 1, 0, 0, 0];  // ONE sends every point to (1, 0): what comes out is the weight
  const probe = {};
  BONES.forEach(([k, l]) => { if (l) { probe[k] = probe[k] || {}; probe[k][l] = NIL; } else probe[k] = NIL; });
  const carried = (to, x, y) => {
    const out = [];
    BONES.forEach(([k, l], i) => {
      const of = l ? probe[k] : probe, key = l || k;
      of[key] = ONE;
      const w = to(probe, x, y)[0];
      of[key] = NIL;
      if (Math.abs(w) > 1e-6) out.push(i, w);
    });
    return out;
  };
  const bones = BONES.map(() => NIL);
  const readBones = b => { for (let i = 0; i < BONES.length; i++) { const k = BONES[i]; bones[i] = k[1] ? b[k[0]][k[1]] : b[k[0]]; } };
  net.forEach(e => { e.by = carried(hakama, e.x, e.y); });
  const all = net.concat(hemList);
  const cloth = (b, t, dt, wind) => {
    readBones(b);
    for (let i = 0; i < net.length; i++) {
      const e = net[i], by = e.by;
      let x = 0, y = 0;
      for (let j = 0; j < by.length; j += 2) { const m = bones[by[j]], w = by[j + 1]; x += w * (m[0] * e.x + m[1] * e.y + m[2]); y += w * (m[3] * e.x + m[4] * e.y + m[5]); }
      e.tx = x; e.ty = y;
    }
    hemList.forEach(e => { const p = e.place(b); e.tx = p[0]; e.ty = p[1]; });
    const root = at(b.root, 555, 900);
    if (!settled) { settled = true; all.forEach(e => { e.px = e.tx; e.py = e.ty; e.vx = e.vy = 0; }); }
    else {
      const cx = (root[0] - lastRoot[0]) * CARRY, cy = (root[1] - lastRoot[1]) * CARRY;
      all.forEach(e => { e.px += cx; e.py += cy; });
    }
    lastRoot = root;
    const n = Math.max(1, Math.ceil(dt / .0085)), h = dt / n;  // small steps: stiff springs would burst
    for (let s = 0; s < n; s++) {
      const u = t - dt + h * (s + 1);
      net.forEach(e => {
        const ph = u * 3.3 - e.x * .010 - e.y * .0065, w = wind * e.wind * e.k;
        pull(e, h, 2 * Math.sqrt(e.k) * .36, w * (9 * Math.sin(ph) + 5 * Math.sin(ph * .57 + 2) + 5), w * (13 * Math.sin(ph * 1.05 + .9) + 6 * Math.sin(ph * 1.7) - 3));
      });
      hemList.forEach((e, i) => {
        const ph = u * 3.1 + i * 5, w = wind * e.k * e.wind;
        pull(e, h, 2 * Math.sqrt(e.k) * .3, w * (5 * Math.sin(ph) + 4), w * 6 * Math.cos(ph * 1.1));
      });
    }
    all.forEach(e => { e.ox = e.px - e.tx; e.oy = e.py - e.ty; });
  };
  // the net's points that move a point of the cloth, and how much each (a bicubic patch)
  const cubic = u => [(-u + 2 * u * u - u * u * u) / 2, (2 - 5 * u * u + 3 * u * u * u) / 2, (u + 4 * u * u - 3 * u * u * u) / 2, (-u * u + u * u * u) / 2];
  const weights = (x, y) => {
    const gx = skClamp((x - X0) / (X1 - X0) * (NX - 1), 0, NX - 1.001), gy = skClamp((y - Y0) / (Y1 - Y0) * (NY - 1), 0, NY - 1.001);
    const i = Math.floor(gx), j = Math.floor(gy), a = cubic(gx - i), b = cubic(gy - j), loose = skSmooth(610, 780, y), out = [];
    for (let m = -1; m < 3; m++) for (let n = -1; n < 3; n++) out.push([net[skClamp(j + m, 0, NY - 1) * NX + skClamp(i + n, 0, NX - 1)], a[n + 1] * b[m + 1] * loose]);
    return out;
  };
  const skirt = (b, x, y) => hakama(b, x, y);  // then the net's pull (weights), added in mesh()
  const hang = (p, e, w) => { p[0] += e.ox * w; p[1] += e.oy * w; return p; };
  const sleeve = (arm, e) => (b, x, y) =>
    hang(blend(at(b[arm].U, x, y), at(b[arm].L, x, y), skSmooth(395, 520, y)), e, Math.pow(skSmooth(430, 740, y), 1.5) * (.45 + .55 * skSmooth(330, 470, x)));

  // ── The parts, from the back to the front ──
  // [part of the sheet, columns and rows of its mesh, where a point goes, when it shows, its opacity]
  const drawn = b => b.q.arm > .02, fade = b => Math.min(1, b.q.arm * 4);
  const PARTS = [
    ["blade", 1, 1, (b, x, y) => at(b.blade, x, y), b => b.q.vis > .5],
    ["hilt", 1, 1, (b, x, y) => at(b.hilt, x, y), drawn],
    ["handN", 1, 5, (b, x, y) => at(b.sword.L, x, y), drawn, fade],
    ["sleeveN", 5, 11, sleeve("sword", hems.sword), drawn, fade],
    ["sleeveR", 5, 10, (b, x, y) => hang(at(b.far, x, y), hems.far, Math.pow(skSmooth(400, 710, y), 1.5))],
    ["hatU", 2, 1, (b, x, y) => at(b.hat, x, y)],
    ["head", 2, 3, (b, x, y) => blend(at(b.head, x, y), at(b.torso, x, y), skSmooth(200, 262, y))],
    ["skirtIn", 10, 3, skirt],
    ["legR", 2, 12, foot("R")],
    ["legL", 2, 12, foot("L")],
    ["skirt", 18, 20, skirt],
    ["torso", 5, 9, trunk],
    ["obi", 3, 3, trunk],
    ["pony", 6, 3, (b, x, y) => hang(at(b.head, x, y), hems.hair, Math.pow(skSmooth(562, 680, x), 1.4))],
    ["saya", 1, 1, (b, x, y) => at(b.saya, x, y)],
    ["hilt", 1, 1, (b, x, y) => at(b.saya, x, y), b => !drawn(b)],
    ["handN", 1, 6, (b, x, y) => at(b.near.L, x, y)],
    ["sleeveN", 5, 11, sleeve("near", hems.near)],
    ["hatF", 4, 2, (b, x, y) => at(b.hat, x, y)],
  ].map(([name, nx, ny, to, when, alpha]) => ({ name, nx, ny, to, when, alpha }));
  const rest = [], uv = [], index = [], by = [], pulls = [];
  PARTS.forEach(p => {
    const [sx, sy, sw, sh] = SHEET[p.name], [x, y, w, h] = p.name === "blade" ? [-8, -19, 512, 48] : SHEET[p.name].slice(4);
    p.from = rest.length / 2;
    p.first = index.length;
    for (let j = 0; j <= p.ny; j++) for (let i = 0; i <= p.nx; i++) {
      const u = i / p.nx, v = j / p.ny, X = x + w * u, Y = y + h * v;
      rest.push(X, Y);
      uv.push((sx + sw * u) / SHEET_W, (sy + sh * v) / SHEET_H);
      by.push(carried(p.to, X, Y));
      // the springs that pull it: the net's for the hakama, a hem's or the hair's for the others
      if (p.to === skirt) pulls.push(weights(X, Y));
      else pulls.push(hemList.map(e => { e.ox = 1; const w = p.to(probe, X, Y)[0]; e.ox = 0; return [e, w]; }).filter(q => Math.abs(q[1]) > 1e-6));
    }
    for (let j = 0; j < p.ny; j++) for (let i = 0; i < p.nx; i++) {
      const a = p.from + j * (p.nx + 1) + i, c = a + p.nx + 1;
      index.push(a, a + 1, c, a + 1, c + 1, c);
    }
    p.to_ = rest.length / 2;
    p.count = index.length - p.first;
  });
  // the corners of every part that shows, in this pose, and the parts to draw: [first index, count,
  // opacity]; written in `points` when given (an array of a frame gone, used again)
  const mesh = (b, points = new Float32Array(rest.length)) => {
    const parts = [], f = b.flip;
    readBones(b);
    PARTS.forEach(p => {
      if (p.when && !p.when(b)) return;
      for (let i = p.from; i < p.to_; i++) {
        const X = rest[2 * i], Y = rest[2 * i + 1], c = by[i], s = pulls[i];
        let x = 0, y = 0;
        for (let j = 0; j < c.length; j += 2) { const m = bones[c[j]], w = c[j + 1]; x += w * (m[0] * X + m[1] * Y + m[2]); y += w * (m[3] * X + m[4] * Y + m[5]); }
        for (let j = 0; j < s.length; j++) { const e = s[j][0], w = s[j][1]; x += e.ox * w; y += e.oy * w; }
        points[2 * i] = f[0] * x + f[2];
        points[2 * i + 1] = y;
      }
      parts.push([p.first, p.count, p.alpha ? p.alpha(b) : 1]);
    });
    return { points, parts };
  };
  return {
    ACTIONS, SHEET, SHEET_W, SHEET_H, uv, index, pose, edge, cloth, mesh, mul, move, size,
    setGround: fn => { ground = fn; },
    setStride: k => { stride = k; },
    reset: () => { settled = false; },
  };
})();
