// ── The rules: states, inputs, hits, parries, scenes ──
const F0 = 1480,
  ARENA = 2100,
  GRAV = 6400;
// a jump: how high, for a fighter whose `jump` is 2400; fast up, a breath at the top, faster down
const JUMP_H = 1230,
  G_UP = 15600,
  G_TOP = 9500,
  G_DOWN = 17400;
const airG = p => (p.hop ? GRAV * 1.28 : p.vy < -800 ? G_UP : p.vy < 700 ? G_TOP : G_DOWN);
const KI_MAX = 300;
let me,
  him,
  shots = [],
  traps = [],
  fx = [],
  hs = 0,
  shk = 0,
  slowF = 0,
  slowK = 1,
  clk = 0,
  phase = "off",
  pt = 0,
  round = 1,
  timer = 90,
  scene_ = null,
  cine = null,
  ink = 0,
  inkT = 0,
  dim = 0,
  dimT = 0,
  redMoon = 0,
  mode = "vs",
  level = 1,
  wash_ = 0,
  washRGB = "255,255,255";
const cam = { x: 0, y: 0, v: 0.36, fx: 0, fy: 760, z: 0, punch: 0 };
const other = p => (p === me ? him : me),
  looks = {},
  scaleOf = p => p.c.scale || 1; // his size of the moment, for one whose body changes (`forms`, postures.js); 1 for all the others
// ── what only he can do: `kit` in his file, all of it optional ──
//   ask(p, o, c)          a command he gives, before the common rules: true when it was his own, "wait" to keep the key for the images to come
//   step(p, o, d, r)      once per step: d in his own time, r the real one (never during a staged move)
//   touch(p, o, m, g)     a blow of his met the other one (g: on his guard); hurt(p, o, m): one met him
//   ward(p, o, m, front, shot)   a blow no guard stopped is about to hurt him: true when what he wears took it (front: it comes from before him)
//   draw(p, o, g, t)      over the picture
//   headless(p, o, H)     the final blow took his head (H: how it flies)
//   play(p, o, a, c, d)   the computer playing him; against(p, o, a, c, d): the computer (o) facing him. Both change what it asks (c)
// What it remembers is in p.k, empty at each round. p.kitN counts what it did, for sim.mjs.
const kit_ = (p, n, ...a) => {
  const k = p.c.kit;
  return k && k[n] ? k[n](p, other(p), ...a) : undefined;
};
const did = (p, n) => (p.kitN[n] = (p.kitN[n] || 0) + 1);
const stepKits = d => {
  for (const p of [me, him]) if (!scene_) kit_(p, "step", d * rate(p), d);
};
// what the computer asks, then what his mechanic and the other one's change in it
const thinks = (p, a, d) => {
  const c = think(p, a, d);
  if (!scene_) {
    kit_(p, "play", a, c, d);
    kit_(other(p), "against", a, c, d);
  }
  // a high blow would pass over one so small (varvara.js, her last body): he strikes lower. A beginner does not see it
  if (level && c.cmd && p.y === 0) {
    const o = other(p),
      n = c.cmd.id,
      skill = /^sp\d/.test(n),
      m = p.c.mv[skill ? n + (c.cmd.s || 0) : (c.down ? "c" : "") + n];
    if (m && m.hi && o.y === 0 && (o.c.tall || 1420) < band(p, m)[0]) {
      if (skill) c.cmd.id = "sp1";
      else c.down = true;
    }
  }
  return c;
};
const makeFighter = (id, x, f) => {
  const c = buildFighter(id);
  return {
    id,
    c,
    x,
    y: 0,
    vx: 0,
    vy: 0,
    f,
    hp: c.hp,
    max: c.hp,
    ki: 0,
    gd: 100,
    wins: 0,
    st: "idle",
    po: "stand",
    anim: c.po.stand,
    s: 0,
    bt: 9,
    bl: 1,
    walk: 0,
    inv: 0,
    stunT: 0,
    combo: 0,
    comboDmg: 0,
    jug: 0,
    cd: 0,
    air: {},
    buf: null, // the key waiting for its turn, and those behind it
    next: [],
    c0: {},
    body: makeBody(looks[id]),
    rope: c.chain ? makeRope() : null,
    q: { ...FULL },
    qf: { ...FULL },
    lastX: 0,
    whirl: 0,
    trail: [],
    ghosts: [],
    gT: 0,
    push: 0,
    on: true,
    parT: 99,
    hitT: 0,
    x0: x,
    k: {},
    kitN: {},
    seen: 0
  };
};
// another of his bodies, until the round ends: what he is doing goes on in it
const become = (p, i) => {
  const c = p.c.forms[i],
    m = p.mv;
  if (m && p.c.mv[m.key] === m) p.mv = c.mv[m.key];
  p.c = c;
  p.trail.length = 0;
};
// a new pose, reached from the one he is in over `bl` frames
const play_ = (p, anim, bl = 4) => {
  Object.assign(p.qf, p.q);
  p.bl = bl;
  p.bt = 0;
  p.anim = anim;
  p.s = 0;
  p.lastX = 0;
  p.trail.push(null);
};
const setSt = (p, st, po, bl) => {
  p.on = true;
  p.st = st;
  p.mv = null;
  p.stT = 0;
  if (st !== "hit") p.wallT = 0; // a bounce off the wall is owed for this blow only
  if ((po && p.po !== po) || st === "block" || st === "hit") {
    p.po = po;
    play_(p, p.c.po[po], bl);
  }
};
const down_ = p => p.st === "down" || p.st === "rise" || p.st === "lose";
// a blow again without its wind-up: a guard counter, a riposte
const quick = (p, m, st, o) => {
  const h = { ...m, ...o, cut: m.st - st };
  startMove(p, h);
  jumpTo(p, h.cut);
};
// straight to an image of what he is doing, without the ground it covered before
const jumpTo = (p, s) => {
  p.s = s;
  p.lastX = evalAnim(p.anim, s, {}).x;
};
const free = p => p.st === "idle" || p.st === "run" || p.st === "skid" || p.st === "crouch" || p.st === "guard";
const say4 = (p, s, cls) => UI.word(p, s, cls);
const washIt = (rgb, a) => {
  washRGB = rgb;
  wash_ = Math.max(wash_, a);
};
// what flies off: 'hot' sparks, 'petal', 'dust' (painted smoke), 'ink' (effects.js draws them)
const spk = (x, y, n, v, c, up = 0, g) => {
  if (c === "hot") sparks_(x, y, n, v * 1.5, "255,206,130", { up });
  else if (c === "petal") petals_(x, y, n, v, { up, g: g === undefined ? 700 : g * 0.5 });
  else if (c === "dust" && scene_ && scene_.D.dust)
    scene_.D.dust(x, y, n, v); // (a scene indoors: no dust there, varvara.js)
  else if (c === "dust") smoke_(x, y, Math.ceil(n * 0.42), v * 1.2, { s: n > 20 ? 130 : 90, up: up * 0.7, flat: y > F0 - 60 ? 1 : 0 });
  else
    for (let i = 0; i < n; i++) {
      const a = Math.random() * TAU,
        s = v * rnd(0.3, 1.4);
      P_("splash", x, y, rnd(0.4, 0.9), rnd(8, 24), 4, {
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - up,
        g: 3000,
        run: 0.03,
        asp: 0.8,
        add: 0,
        rgb: "200,16,40",
        floor: 6
      });
    }
};
// a blow that lands: a star of light, its colour around it, for five images; then what flies off
const star_ = (x, y, r, rgb, an = 0, l = 0.13) => {
  if (rgb === MG_GLOW) return mgTouch(x, y, r);
  const P = [],
    n = 11,
    k = rnd(0, 9);
  for (let i = 0; i < n * 2; i++) {
    const a = (i / n) * Math.PI,
      o = i % 2 ? 0.26 : 0.55 + 0.45 * Math.abs(Math.sin(k + i * 2.4));
    P.push(Math.cos(a) * o * (1 + 0.5 * Math.abs(Math.cos(a))), Math.sin(a) * o * 0.8);
  }
  fxHit(x, y, r / 300, rgb, Math.cos(an) < 0 ? -1 : 1);
  if (r > 450) {
    wave_(x, y, r / 900, 0.45);
    jolt_(x, y, r / 900);
  }
  fx.push({ c: "star", x, y, r, rgb, an, a: 0, l, P });
};
const line_ = (x, y, an, k, rgb = "255,150,196", l = 0.4) =>
  rgb === MG_GLOW
    ? mgStreak(x, y, an, k, l)
    : rgb === SUMI_
      ? inkCut(x, y, an, 1150 * k, k, l + 0.15)
      : fx.push({ x, y, an, k, a: 0, l, c: "line", rgb });
const ring = (x, y, r, rgb = "255,240,210", l = 0.42, flat = 1) =>
  rgb === MG_GLOW
    ? mgMark("hoop", x, y, r * 0.3, { grow: r * 0.7, flat, l, ro: rnd(0, 6) })
    : fx.push({ x, y, r, a: 0, l, c: "ring", rgb, flat });
const quake = (p, at, k) => {
  const x = p.x + p.f * at;
  shk = Math.max(shk, k);
  SND.drum(1);
  SND.boom(k / 40);
  fxGround(x, cl(k / 26, 0.6, 1.5));
  jolt_(x, F0 - 200, k / 40);
};
const shoot = (p, o) => {
  shots = shots.filter(q => q.own !== p);
  shots.push({ own: p, x: p.x + p.f * 420, f: p.f, t: 0, life: 1.6, ...o });
  SND.swish(1);
};
const gain = (p, k) => {
  p.ki = Math.min(KI_MAX, p.ki + k);
};
// what a blow makes where it meets a body: a fist or a foot thuds, a blade cuts
const bang = (p, x, y, k, m) => {
  if (p.c.manga) return mgBang(p, x, y, k, m);
  const dir = p.f,
    h = [].concat(m.hit || "W")[0],
    blunt = (h !== "W" && h !== "C" && h !== "T") || p.c.blunt;
  // (mark: a flurry at the face makes smaller stars, so that the face stays seen)
  star_(x, y, (blunt ? 330 : 270) * k * (m.mark || 1), p.c.glow, blunt ? 0 : -0.6 * dir);
  if (blunt) {
    SND.fist(k);
    ring(x, y, 330 * k * (m.mark || 1), "255,236,214", 0.28);
    spk(x, y, (10 * k) | 0, 1500, "hot", 160);
    if (!m.mark) spk(x, y, 6, 700, "dust", 160);
  } else {
    SND.flesh();
    SND.steel(0.25 * k);
    line_(x, y, m.up ? 1.25 * dir : m.low ? 0.1 : -0.65 * dir + rnd(-0.2, 0.2), k > 1.3 ? 1.7 : 1.05, p.c.glow);
    spk(x, y, (14 * k) | 0, 1500, "petal", 320, 500);
  }
  for (let i = 0; i < 5 * k; i++) {
    const a = rnd(-0.9, 0.9) + (dir > 0 ? 0 : Math.PI),
      v = rnd(1200, 3000);
    fx.push({
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - 300,
      g: 3800,
      a: 0,
      l: rnd(0.25, 0.5),
      c: "drop",
      w: rnd(8, 20) * k,
      rgb: p.c.glow
    });
  }
  if (k > 1.3) {
    SND.drum(0.7);
    wave_(x, y, 0.4 * k, 0.4);
    jolt_(x, y, 0.5 * k);
  }
  if (p.c.pop) p.c.pop(p, x, y, k);
};
// ── blows ──
// crouched, a fighter is two thirds of his height: a high blow (`hi` in his file) goes over his head
const heights = o => {
  const y = -o.y;
  if (down_(o)) return null;
  const T = o.c.tall || 1420;
  return [
    y,
    y + (o.st === "crouch" || o.po === "cguard" || o.po === "cblock" || (o.mv && o.mv.key[0] === "c") ? T * (o.c.duck || 0.7) : T)
  ];
};
const band = (p, m) => {
  const y = -p.y,
    z = scaleOf(p);
  return m.hi
    ? [y + 1100 * z, y + 1900 * z]
    : m.air
      ? [y - 420 * z, y + 1150 * z]
      : m.low
        ? [0, 170 * z]
        : m.up
          ? [250 * z, 2300 * z]
          : m.over
            ? [0, 1500 * z]
            : m.kick
              ? [y + 300 * z, y + 1250 * z]
              : [y + 260 * z, y + 1330 * z];
};
// a blow that goes through him hits all it crossed since it started (fromX), even in one image
const touches = (p, o, m) => {
  if (m.beam) return beamHits(p, o, m);
  let d = (o.x - p.x) * p.f;
  if (m.through && d < 0 && (o.x - p.fromX) * p.f > 0) d = 0;
  const h = heights(o),
    b = band(p, m);
  return h && d > -140 && d < (m.reach || 900) + (o.c.hurt || 150) && h[0] < b[1] && h[1] > b[0];
};
const facing = (o, x) => (x - o.x) * o.f >= -60;
// whoever holds back is behind his guard. Only what comes from above gets over one who crouches; a low blow under one who stands wears his guard out
// it went over his head: he ducks a little lower, and what he answers with in the next moment hits harder
const ducks = (o, x) =>
  o.y === 0 &&
  (o.st === "crouch" || (o.st === "block" && o.po === "cblock") || (o.st === "move" && o.mv && o.mv.key[0] === "c")) &&
  Math.abs(x - o.x) < (o.c.hurt || 150) + 160;
const ducked = (o, p) => {
  o.duckT = 0.75;
  o.dipV = 1500;
  gain(o, 8);
  SND.swish(1.3);
  const y = F0 - 1120;
  for (let i = 0; i < 5; i++)
    P_("streak", o.x + rnd(-260, 260), y + rnd(-70, 90), rnd(0.16, 0.3), rnd(26, 46), 4, {
      vx: p.f * rnd(1800, 3200),
      run: 0.05,
      rgb: p.c.glow
    });
  say4(o, "Ducked", "good");
};
const canGuard = (o, m) =>
  (m.behind ? !!o.c0 && o.c0.dir === o.f : o.back) && o.y === 0 && (free(o) || o.st === "block") && (m.low || !o.low || !(m.air || m.over));
const endCombo = p => {
  const o = other(p);
  if (p.combo > 1) UI.comboEnd(p);
  p.combo = 0;
  p.comboDmg = 0;
  o.jug = 0;
};
const hurt = (p, o, dmg, raw) => {
  const k = raw ? 1 : Math.max(0.28, 1 - 0.1 * Math.max(0, p.combo - 2));
  const d = Math.max(1, Math.round(dmg * k * (p.c.power || 1) * (p.weak || 1) * (raw ? 0.8 : 0.72)));
  if (mode !== "train" || o === me) o.hp -= d;
  p.comboDmg += d;
  if (mode === "train" && o === me) o.hp = Math.max(o.hp, 1);
  return d;
};
const clash = (x, y, k = 1) => {
  sparks_(x, y, (34 * k) | 0, 3900, "255,206,130", { up: 200 });
  P_("flare", x, y, 0.24, 260 * k, 420 * k, { ro: 0.4 });
  P_("glow", x, y, 0.35, 260 * k, 520 * k, { rgb: "255,214,150" });
  wave_(x, y, 0.45 * k, 0.35);
  jolt_(x, y, 0.55 * k);
  ring(x, y, 300 + 230 * k, "255,232,180");
  line_(x, y, 1.2 + rnd(-0.4, 0.4), 0.9 * k, "255,214,140");
};
// a blow lands. shot: the wave, quake or trap that carries it
const land = (p, o, m, shot) => {
  const sx = shot ? shot.x : p.x,
    cx = o.x + o.f * 60,
    z = scaleOf(o),
    cy = F0 + o.y - z * (m.low ? 260 : m.up ? 1050 : m.kick ? 760 : 820),
    front = facing(o, !shot && m.through ? p.fromX : sx),
    dir = shot ? shot.f || p.f : p.f;
  // nothing lands on one who already lost, nor in the middle of a scene
  if (phase !== "fight" || scene_) return false;
  if (o.flurry > 0) return false;
  if (o.inv > 0) {
    if (o.st === "bdash" && !o.dodged) {
      o.dodged = true;
      slowF = 0.12;
      slowK = 0.4;
      say4(o, "Dodge");
      gain(o, 14);
    }
    return false;
  }
  // his counter stance turns the blow back
  const cw = o.mv && o.mv.counter;
  if (cw && !shot && front && o.s >= cw[0] && o.s <= cw[1]) {
    riposte(o, p, o.mv);
    return true;
  }
  // the parry
  if (o.st === "parry" && front && o.stT <= (o.held ? 22 : 11)) {
    beat(o, p, m, cx, cy, shot);
    return true;
  }
  // through the armour of a heavy move
  const ar = o.mv && o.mv.armor;
  if (ar && o.s >= ar[0] && o.s <= ar[1] && !m.super && !o.arm) {
    o.arm = true;
    hurt(p, o, m.dmg * 0.7);
    if (o.hp <= 0) {
      ko(p, o, m);
      return true;
    }
    hs = 6;
    shk = 8;
    spk(cx, cy, 24, 1500, "hot", 100);
    SND.steel(0.7);
    o.flash = 1;
    say4(o, "Armoured");
    return true;
  }
  if (canGuard(o, m)) {
    const big = m.big || m.super,
      poor = m.low && !o.low;
    // (gd: what one blow of a throw in several parts takes, so that together they take what a `multi` does)
    o.gd -= (m.gd || (m.multi ? 36 / m.multi : big ? 24 : m.rank > 1 ? 14 : 8)) * (poor ? 2 : 1) * (o.c.frail || 1);
    hs = big ? 7 : 4;
    shk = big ? 10 : 5;
    const y = F0 - z * (m.low ? 300 : 880);
    spk(o.x + o.f * 170, y, big ? 30 : 16, 1500, "hot", 120);
    SND.steel(big ? 1 : 0.65);
    P_("arc", o.x + o.f * 120, y, 0.24, big ? 330 : 240, big ? 470 : 350, { rgb: o.c.glow, ro: o.f > 0 ? 0 : Math.PI, e: 0.3 });
    if (m.rank > 3 || poor) hurt(p, o, m.dmg * 0.12, 1);
    if (o.hp <= 0) {
      ko(p, o, m);
      return true;
    }
    gain(p, 6);
    gain(o, 4);
    if (!shot) kit_(p, "touch", m, true);
    o.push = dir * (big ? 1150 : 720);
    if (o.gd <= 0) {
      o.gd = 55;
      setSt(o, "hit", "stun", 3);
      o.stunT = 66;
      hs = 14;
      shk = 20;
      ring(cx, cy, 700, "255,190,90");
      say4(o, "Guard broken", "bad");
      SND.drum();
      return true;
    }
    o.stunT = m.bs || 13;
    setSt(o, "block", o.low ? "cblock" : "block", 2);
    return true;
  }
  // what he wears takes it (heike.js: his shell)
  if (kit_(o, "ward", m, front, shot)) return true;
  // it hurts
  const late = p.combo === 0 && o.st === "move" && o.mv && !o.mv.counter && o.y === 0 && o.s > o.mv.st + (o.mv.ac || 0) + 2;
  const wrong = p.combo === 0 && o.back && o.y === 0 && (free(o) || o.st === "block") && o.low && (m.air || m.over);
  const counter = p.combo === 0 && (p.duckT > 0 || (o.mv && !o.mv.counter && o.s < o.mv.st + (o.mv.ac || 0) && o.y === 0));
  p.duckT = 0;
  o.free = 0;
  p.combo++;
  p.cdT = 0;
  const d = hurt(p, o, m.dmg * (counter ? 1.2 : 1));
  gain(p, m.rank > 3 ? 9 : 7 + m.rank * 3);
  gain(o, 5 + m.rank * 2);
  if (p.c.struck) p.c.struck(p, o, m, d);
  kit_(o, "hurt", m);
  if (!shot) kit_(p, "touch", m, false);
  UI.combo(p);
  const big = m.big || m.super || m.rank > 3;
  hs = big ? 11 : m.rank > 1 ? 8 : 6;
  shk = Math.max(shk, big ? 20 : 9);
  cam.punch = big ? 1 : 0.45;
  o.flash = 1;
  if (counter) {
    hs += 6;
    say4(p, "Counter!", "good");
  } else if (late) {
    hs += 3;
    say4(p, "Punish", "good");
  } else if (wrong) say4(o, "Guard high", "bad");
  bang(
    p,
    cx - dir * 40,
    p.b && !shot && m.hit ? cl(at2(p, p.b, strikeAt(p.b, [].concat(m.hit)[0], p.c.weapon))[1], cy - 420 * z, cy + 420 * z) : cy,
    big ? 1.6 : m.rank > 1 ? 1.15 : 0.85,
    m
  );
  if (o === me) washIt("190,0,30", 0.16);
  if (
    m.cine &&
    (shot ? o.y === 0 && !me.ts && !him.ts : p.mv === (m.of || m)) &&
    (!m.multi || (m.last && m.last.stage)) &&
    p.c.scenes &&
    p.c.scenes[m.cine]
  ) {
    const left = o.hp;
    p.touched = true;
    if (shot) p.y = 0; // (he may have jumped since it left his hands)
    startScene(p, m.cine, { dmg: m.dmg, name: m.name, left });
    return true;
  }
  const st = Math.max(9, (m.hs || 18) + (counter ? 8 : 0) - Math.max(0, p.combo - 5));
  o.push = o.y < 0 ? dir * 420 : dir * (m.push || (big ? 820 : 520));
  o.f = sx > o.x ? 1 : -1;
  if (m.pull) {
    const to = p.x + p.f * m.pull,
      k = (to - o.x) * 8.6;
    o.push = k;
    o.pulled = 1;
  }
  if (o.iced > 0) shatter(p, o, m);
  const lift = m.launch || ((o.y < 0 || m.kd) && -(m.kd && o.y === 0 ? 1050 : 1150));
  if (o.hp <= 0) {
    ko(p, o, m);
    return true;
  }
  if (lift) {
    o.jug++;
    o.vy = m.spike && o.y < 0 ? 2300 : lift * (o.jug > 5 ? 0.55 : m.launch && !m.air ? 1.2 : 1);
    o.y = Math.min(o.y, -2);
    o.vx = dir * (m.kd ? 620 : m.spike ? 500 : 300);
    o.push = 0;
    setSt(o, "juggle", "fly", 3);
    if (o.jug > 7) o.inv = 1.2;
  } else {
    setSt(o, "hit", o.low && o.st === "crouch" ? "hitC" : m.low || m.kick ? "hitL" : "hitH", 2);
    o.stunT = st;
    o.wallT = m.wall ? 1 : 0;
    if (m.wall) {
      o.stunT = Math.max(st, 34);
    }
  }
  if (m.frost) chill(p, o);
  return true;
};
// ── the parry: his blade beaten aside, everything stops ──
const beat = (o, p, m, cx, cy, shot) => {
  const perfect = o.stT <= 5 && !o.held,
    k = m.low ? 2 : m.up || m.air || m.over ? 1 : (o.beat = ((o.beat || 0) + 1) % 3),
    y = F0 - scaleOf(o) * (m.low ? 420 : m.over || m.air ? 1220 : 860),
    x = o.x + o.f * 330 * scaleOf(o);
  setSt(o, "beat", "beat" + k, 1);
  o.inv = 0.1;
  gain(o, perfect ? 46 : 20);
  o.gd = Math.min(100, o.gd + (perfect ? 30 : 10));
  clash(x, y, perfect ? 2 : 1);
  spk(x, y, perfect ? 26 : 10, 1300, "petal", 240, 420);
  SND.steel(perfect ? 1.3 : 0.9);
  if (perfect) {
    hs = 17;
    shk = 15;
    dim = 0.72;
    cam.punch = 1.5;
    cam.fx = x;
    ring(x, y, 1100, o.c.glow, 0.6);
    ring(x, y, 640, "255,255,255", 0.4);
    line_(x, y, 0.5, 1.8, o.c.glow, 0.5);
    line_(x, y, -0.9, 1.6, "255,255,255", 0.5);
    kanji("弾", "#ffe9a8", 420);
    say4(o, "Perfect parry", "good");
    UI.count(o, "parry");
    SND.bell();
    o.free = 10;
    if (!shot) {
      setSt(p, "hit", "recoil", 2);
      p.stunT = 44;
      p.push = -p.f * 560;
      p.vx = 0;
      if (p.y < 0) {
        p.vy = -900;
        setSt(p, "juggle", "fly", 3);
      }
    }
  } else {
    hs = 9;
    shk = 9;
    dim = Math.max(dim, 0.3);
    say4(o, "Parry");
    o.free = 13;
    if (!shot && p.y === 0) {
      p.push = -p.f * 620;
    }
  }
};
const riposte = (o, p, m) => {
  o.f = p.x > o.x ? 1 : -1;
  hs = 20;
  shk = 12;
  dim = 0.85;
  cam.punch = 1.4;
  SND.steel(1.2);
  SND.bell();
  clash(o.x + o.f * 300, F0 - 820, 1.6);
  kanji("返", "rgb(" + o.c.glow + ")", 420);
  say4(o, m.name, "good");
  o.inv = 0.35;
  p.vx = 0;
  if (m.staged && o.c.scenes && o.c.scenes[m.staged]) {
    hs = 8;
    startScene(o, m.staged, { dmg: m.cdmg });
    return;
  }
  quick(o, o.c.mv[m.back || "H"], 5, { key: "H", dmg: m.cdmg, rank: 4, kd: 1, reach: 1700, big: 1, through: 1, hs: 30, ghost: 1 });
  p.vx = 0;
  setSt(p, "hit", "recoil", 2);
  p.stunT = 30;
};
const ko = (p, o, m) => {
  o.hp = 0;
  p.ki = Math.min(KI_MAX, p.ki + 20);
  const last = p.wins >= 1 || mode === "sudden";
  // the last round is won standing: he staggers, waiting for the final blow
  if (last && phase === "fight" && !scene_ && mode !== "train") {
    phase = "finish";
    pt = 0;
    o.y = o.vy = o.vx = 0;
    setSt(o, "dizzy", "stun", 4);
    hs = 16;
    slowF = 0.6;
    slowK = 0.35;
    shk = 24;
    dim = 0.5;
    washIt("255,255,255", 0.7);
    p.push = 0;
    forget(p, o);
    UI.finish(p);
    SND.drum(1.3);
    SND.bell();
    return;
  }
  endRound(p, o, m);
};
let wonBy = null;
// fly: false for one who is already on the ground, or whom nobody touched
const endRound = (p, o, m, fly = true) => {
  if (phase === "ko") return;
  phase = "ko";
  pt = 0;
  wonBy = p;
  p.wins++;
  UI.marks();
  hs = 20;
  slowF = 1.3;
  slowK = 0.28;
  shk = 34;
  washIt("255,255,255", 0.85);
  kanji("斬", "#d3122b", 900);
  SND.drum(1.3);
  SND.steel();
  UI.koName(p);
  if (!scene_ && fly) {
    o.vy = -1500;
    o.y = Math.min(o.y, -2);
    o.vx = p.f * 780;
    setSt(o, "juggle", "fly", 3);
  }
};
// ── the perfect dodge: at the last moment before the blow, time slows for the other one, and every blow is his ──
// would he be struck within w images?
const danger = (p, w) => {
  const o = other(p),
    m = o.mv;
  if (o.st === "move" && m && !m.noHit && !m.counter && !m.grab && !o.still) {
    const left = m.st - o.s,
      d = (p.x - o.x) * o.f;
    if (left <= w && o.s <= m.st + (m.ac || 0) * 0.6 && d > -260 && d < (m.reach || 900) + (p.c.hurt || 150) + 240) return true;
  }
  return (
    shots.some(q => q.own === o && (p.x - q.x) * q.f > -60 && ((Math.abs(p.x - q.x) - 230) / q.v) * 60 < w) ||
    traps.some(q => q.own === o && q.t > 0.72 - w / 60 && q.t < 0.8 && Math.abs(q.x - p.x) < 400)
  );
};
const DODGE = [14, 11, 9];
const evade = p => {
  const o = other(p);
  setSt(p, "evade", "evade", 1);
  p.inv = 0.6;
  p.flurry = 1.9;
  traps = traps.filter(q => q.own !== o); // the trap he has just dodged will not wait for him
  o.ts = 2.3;
  o.tk = 0.085;
  slowF = 0.34;
  slowK = 0.2;
  hs = 3;
  cam.punch = 1;
  washIt("150,205,255", 0.55);
  gain(p, 34);
  p.gT = 0.7;
  SND.slowIn();
  SND.bell();
  p.aura = 2;
  wave_(p.x, F0 - 760, 1.2, 0.8);
  jolt_(p.x, F0 - 760, 1);
  P_("flare", p.x, F0 - 1100, 0.4, 500, 700, { rgb: "190,225,255" });
  ring(p.x, F0 - 760, 980, "170,215,255", 0.5);
  kanji("見", "#bfe2ff", 420);
  say4(p, "Perfect dodge", "good");
  UI.count(p, "dodge");
};
// ── moves ──
const startMove = (p, m) => {
  p.fromX = p.x;
  p.st = "move";
  p.po = "";
  p.mv = m;
  p.stT = 0;
  p.hits = 0;
  p.over = 0;
  p.touched = false;
  p.arm = false;
  p.evI = 0;
  play_(p, m.anim, m.rank > 1 ? 4 : 2);
  if (p.y === 0) p.vx = 0;
  if (m.inv) p.inv = 0;
  if (m.name && m.rank === 4) {
    UI.move(p, m.name);
    SND.swish(0.5);
  }
  if (m.ghost || m.rank >= 4) p.gT = 0.3;
  // the stronger form costs a bar
  if (m.ex && !m.cut) {
    const y = F0 + p.y - 760 * scaleOf(p);
    p.ki = Math.max(0, p.ki - 100);
    p.flash = 1;
    p.gT = 0.6;
    hs = Math.max(hs, 5);
    dim = Math.max(dim, 0.55);
    ring(p.x, y, 760, p.c.glow, 0.36);
    spk(p.x, y + 60, 22, 1500, "hot", 300);
    SND.star(3);
    SND.drum(0.6);
    p.aura = 0.8;
    fxCharge(p.x, y, 26, p.c.glow, 0.22);
    P_("flare", p.x, y - 140, 0.3, 420, 520, { rgb: p.c.glow });
    wave_(p.x, y, 0.5, 0.4);
    jolt_(p.x, y, 0.6);
  }
};
const pickMove = (p, c) => {
  const d = p.c0,
    b = c.id,
    V = p.c.mv;
  if (/^sp\d$/.test(b)) return p.y < 0 ? V.jS : V[b + (c.s || 0)];
  if (p.y < 0) return b === "S" ? V.jS : V["j" + b] || (b === "jL" ? V.jL : null);
  if (b === "H" && d.dir === p.f && !d.down) return V.fH;
  return V[(d.down ? "c" : "") + b] || V[b];
};
const cancels = (p, m) => {
  const a = p.mv;
  if (!a || a.noHit || a.rank >= 4) return false;
  // a technique also comes out of a blow that met nothing, once it is over
  if (!p.touched) return m.rank === 4 && p.s > a.st + a.ac;
  if (p.s > a.st + a.ac + (m.rank > 3 ? 12 : 9)) return false;
  return (
    m.rank > a.rank ||
    (m.rank === a.rank &&
      (a.rank === 1 ? (p.chain < 3 && m.key !== a.key) || (a.key === "L" && p.chain < 3) : !!a.kick !== !!m.kick && p.chain < 2))
  );
};
const doCmd = (p, c) => {
  const o = other(p),
    air = p.y < 0,
    sp = /^sp\d/.test(c.id);
  const own = phase === "fight" && !scene_ && kit_(p, "ask", c);
  if (own) return own !== "wait";
  // the same key again after a blow that landed: what this blow leads to (`next`)
  if (c.id === "H" && p.st === "move" && p.mv.next && p.touched && p.s <= p.mv.st + p.mv.ac + 14) {
    const m = p.c.mv[p.mv.next];
    startMove(p, m);
    jumpTo(p, m.st - 10);
    return true;
  }
  // his moment: any blow after a perfect dodge
  if (p.flurry > 0 && !air && phase === "fight" && (sp || /^[LMHK]$/.test(c.id)) && (free(p) || (p.st === "evade" && p.stT > 5))) {
    p.f = o.x > p.x ? 1 : -1;
    startScene(p, "flurry");
    return true;
  }
  // the skill key twice: the stronger form (1 bar), decided while it winds up
  if (sp && c.k && p.st === "move" && /^sp\d[01]/.test(p.mv.key) && p.s < (p.mv.counter ? 16 : p.mv.st - 1)) {
    if (p.ki < 100) return false;
    const s = p.s,
      m = p.c.mv[p.mv.key.slice(0, 3) + "2"];
    startMove(p, m);
    if (!m.counter) jumpTo(p, Math.min(s, m.st - 4));
    return true;
  }
  if (sp && c.s === 2 && p.ki < 100) c.s = 1;
  if (c.id === "super") {
    if (p.ki < 200 && phase === "fight" && p === me && !(p.sayT > clk)) {
      p.sayT = clk + 0.8;
      say4(p, "The super needs 2 bars", "bad");
    }
    if (air || p.ki < 200 || phase !== "fight") return false;
    const ok = free(p) || (p.st === "move" && p.touched && p.mv.rank < 5) || p.free > 0;
    if (!ok) return false;
    p.ki -= 200;
    p.f = o.x > p.x ? 1 : -1;
    cineStart(p);
    startMove(p, p.c.mv.super);
    return true;
  }
  if (c.id === "dash" || c.id === "bdash") {
    if (air) return false;
    if (p.st === "move" && p.touched && p.mv.rank < 4 && p.ki >= 100 && c.id === "dash") {
      p.ki -= 100;
      p.f = o.x > p.x ? 1 : -1;
      setSt(p, "dash", "dash", 2);
      p.gT = 0.3;
      hs = 8;
      dim = 0.4;
      ring(p.x, F0 - 800, 620, p.c.glow, 0.4);
      say4(p, "Break", "good");
      SND.bell();
      return true;
    }
    if (!free(p) || p.cd > 0) return false;
    if (
      c.id === "bdash" &&
      phase === "fight" &&
      danger(p, p === me ? DODGE[level] : 5) &&
      (p === me || Math.random() < [0, 0.12, 0.3][level])
    ) {
      evade(p);
      return true;
    }
    setSt(p, c.id, c.id, 2);
    if (c.id === "bdash") {
      p.inv = 0.18;
      p.dodged = false;
    }
    p.gT = 0.24;
    p.cd = 0.1;
    SND.swish(0.6);
    spk(p.x, F0, 12, 500, "dust", 90);
    return true;
  }
  if (c.id === "parry") {
    if (air) return false;
    if (p.st === "block") {
      if (p.ki < 100) return false;
      p.ki -= 100;
      say4(p, "Guard counter", "good");
      setSt(p, "idle", "stand");
      p.f = o.x > p.x ? 1 : -1;
      quick(p, p.c.mv.H, 5, { inv: [p.c.mv.H.st - 5, p.c.mv.H.st + 4], kd: 1, dmg: 45 });
      return true;
    }
    if (!free(p) && !(p.free > 0) && !(p.st === "beat")) return false;
    p.f = o.x > p.x ? 1 : -1;
    setSt(p, "parry", "parry", 1);
    p.held = false;
    return true;
  }
  if (c.id === "jump") {
    if (!free(p) && !(p.st === "move" && p.touched && p.mv.launch && p.mv.key === "cH")) return false;
    p.jd = c.dir || 0;
    p.air = {};
    p.hop = p.st === "move";
    p.jr = p.st === "run";
    if (p.hop || !p.jr) p.vx = 0;
    setSt(p, "pre", "pre", 2);
    return true;
  }
  if (c.id === "throw") {
    if (air || (!free(p) && !(p.free > 0))) return false;
    p.f = o.x > p.x ? 1 : -1;
    p.vx = p.inv = 0;
    setSt(p, "grab", "grab", 2);
    return true;
  }
  const m = pickMove(p, c);
  if (!m) return false;
  if (air) {
    if (m.rank > 3 && !m.dive) return false;
    const ok = p.st === "air" || (p.st === "move" && p.mv.air && !p.mv.dive && p.touched && m.rank >= p.mv.rank);
    if (!ok || p.air[m.key]) return false;
    p.air[m.key] = 1;
    startMove(p, m);
    return true;
  }
  if (free(p) || (p.free > 0 && p.st === "beat")) {
    p.inv = 0;
    p.chain = 1;
    p.f = o.x > p.x ? 1 : -1;
    startMove(p, m);
    return true;
  }
  if (p.st === "move" && cancels(p, m)) {
    p.chain = m.rank === p.mv.rank ? p.chain + 1 : 1;
    startMove(p, m);
    return true;
  }
  return false;
};
// pushed away from each other: the throw is escaped, at once or once the hand is on him (freed)
const apart = (p, o) => {
  hs = 10;
  clash((p.x + o.x) / 2, F0 - 820, 1);
  say4(o, "Escaped");
  for (const q of [p, o]) {
    setSt(q, "idle", "stand", 6);
    q.push = -q.f * 1100;
  }
};
// (the hand is on him, the scene has begun: he still gets away)
const freed = () => {
  const { p, v } = scene_;
  scene_ = null;
  dimT = 0;
  p.y = v.y = 0;
  p.vy = v.vy = 0;
  v.f = -p.f;
  v.fell = false;
  p.combo = 0;
  apart(p, v);
};
// ── throws ──
const tryGrab = (p, range, dmg, name, scene) => {
  const o = other(p),
    d = (o.x - p.x) * p.f;
  if (phase !== "fight" || d < 0 || d > range || o.y < 0 || o.inv > 0 || down_(o) || (o.st === "hit" && !name) || o.st === "pre")
    return false;
  if (!name && (o.st === "grab" || o.techT > 0)) {
    apart(p, o);
    return true;
  }
  startScene(p, scene || "throw", { dmg, name });
  return true;
};
// ── scenes: throws, supers, finishers. A list of [frame, what happens] ──
const act = (p, k, bl = 2) => {
  const m = p.c.po[k] ? null : p.c.mv[k],
    a = p.c.po[k] || m.anim;
  if (m) a.hitAt = m.st;
  p.po = "";
  p.shown = m;
  play_(p, a, bl);
};
// ── the keys typed ahead ──
// A key of a higher rank waits behind the one before it (two at most): light, medium, heavy typed fast are three blows. The same key again
// takes its own place, so hammering adds nothing. Nothing gets old while the blow before is still on its way.
const forget = (...L) => {
  for (const p of L) {
    p.buf = null;
    p.next.length = 0;
  }
};
const BLOW_ = { L: 1, M: 2, K: 2, H: 3 },
  rankOf = c => BLOW_[c.id] || (/^sp/.test(c.id) ? 4 : c.id === "super" ? 5 : 0);
const keep = (p, c, t) => {
  const q = p.next,
    last = p.buf && (q[q.length - 1] || p.buf);
  // a super typed while a skill still waits takes its place: the dearest key is never the one that is lost
  if (last && c.id === "super" && rankOf(last) === 4) {
    last.id = "super";
    last.s = 0;
    last.t = t;
    return;
  }
  if (p.buf && p.st === "move" && rankOf(last) && rankOf(c) > rankOf(last) && q.length < 2) {
    q.push({ ...c, t: Math.max(t, 0.2) });
    p.chained = 1;
  } else {
    p.buf = { ...c, t };
    q.length = 0;
    p.chained = p.st === "move" && p.mv && rankOf(c) > p.mv.rank;
  }
};
// ── one step of one fighter. c: what he asks for ──
const control = (p, c, d) => {
  const o = other(p);
  p.c0 = c;
  p.back = c.dir === -p.f;
  p.low = !!c.down;
  p.techT = c.cmd && c.cmd.id === "throw" ? 0.15 : Math.max(0, (p.techT || 0) - d);
  if (c.cmd) keep(p, c.cmd, c.cmd.id[0] === "s" ? 0.36 : 0.16);
  if (p.buf) {
    const winding = p.st === "move" && !p.touched && p.s <= p.mv.st + (p.mv.ac || 0);
    if (doCmd(p, p.buf)) p.buf = p.next.shift() || null;
    else if (!(winding && p.chained) && (p.buf.t -= d) <= 0) forget(p);
  }
  if (p.st === "parry") {
    p.held = p.stT > 11 && c.parry;
    if (p.held) {
      p.ki = Math.max(0, p.ki - d * 70);
    }
    if (p.stT > (p.held && p.ki > 0 ? 26 : 20)) {
      setSt(p, "idle", "stand", 5);
      p.cd = 0.05;
    }
    return;
  }
  if (!free(p)) return;
  // (never towards one whose dash is going through him: his guard would be taken from behind)
  if (Math.abs(o.x - p.x) > 40 && o.st !== "scene" && !(o.mv && o.mv.through && o.s <= o.mv.st + o.mv.ac)) {
    const f = o.x > p.x ? 1 : -1;
    if (f !== p.f) {
      p.f = f;
      p.back = c.dir === -f;
      p.turn = 1;
      if (p.st === "run") setSt(p, "idle", "stand", 6);
    }
  }
  // he holds back while a blow comes: the guard goes up by itself
  const threat =
    p.back &&
    ((o.mv && !o.mv.counter && o.s < o.mv.st + (o.mv.ac || 0) + 2 && Math.abs(o.x - p.x) < (o.mv.reach || 900) + 520) ||
      shots.some(q => q.own === o && (p.x - q.x) * q.f > -100 && Math.abs(p.x - q.x) < 900) ||
      traps.some(q => q.own === o && q.t > 0.35 && Math.abs(q.x - p.x) < 420));
  if (threat) {
    p.vx = 0;
    const k = c.down ? "cguard" : "guard";
    if (p.po !== k) setSt(p, "guard", k, 3);
    return;
  }
  // he runs as long as the way is held and there is room, then brakes
  if (p.st === "run") {
    if (c.dir === p.f && !c.down && (o.x - p.x) * p.f > 760) {
      p.vx += (p.f * p.c.walk * 2.5 - p.vx) * Math.min(1, d * 9);
      return;
    }
    if (!c.down && c.dir !== -p.f) {
      setSt(p, "skid", "skid", 3);
      return;
    }
  }
  if (p.st === "skid" && !c.down && p.stT < 11) {
    p.vx *= Math.exp(-d * 13);
    return;
  }
  if (c.down) {
    if (p.st !== "crouch" || p.po !== "crouch") setSt(p, "crouch", "crouch", 5);
    p.vx = 0;
    return;
  }
  if (p.st !== "idle" || p.po !== "stand") setSt(p, "idle", "stand", 6);
  const w = c.dir ? c.dir * (c.dir === p.f ? p.c.walk : p.c.back) : 0;
  p.vx += (w - p.vx) * Math.min(1, d * 16);
};
// ── the pose of an image: his move, or his steps, his weight, and the way from the pose before ──
const qI = { ...FULL };
// the guard over other legs: all of its pose but where the feet and the whole body are
const GUARDED = PK.filter(n => !/^([LR]|x$|rot|flip|sq)/.test(n)),
  guardPose = (F, k) => {
    const G = F.held_ || (F.held_ = {});
    return G[k] || (G[k] = evalAnim(F.po[k], 1e3, { ...FULL }));
  };
const posed = (p, t, out) => {
  const q = out,
    F = p.c,
    st_ = F.step,
    b_ = p.anim.hitAt || 0,
    s_ = st_ ? Math.max(0, b_ + Math.floor((p.s - b_) / st_ + 0.01) * st_) : p.s;
  evalAnim(p.anim, s_, q);
  const run = p.st === "run",
    on = run || (p.st === "idle" && p.po === "stand");
  if (on) {
    const G = F.G,
      k = st_ ? +(Math.abs(p.vx) > 120) : cl(Math.abs(p.vx) / (run ? 900 : 330));
    if (k > 0) {
      const fw = p.vx * p.f > 0,
        wk = st_ ? Math.floor(p.walk * (run ? 6 : 8)) / (run ? 6 : 8) : p.walk,
        s = run ? G.run : G.s,
        up = run ? G.runUp : G.up,
        st = run ? 0.36 : 0.6;
      evalAnim(run ? F.goR : fw ? F.goF : F.goB, wk, qI);
      // each foot: set down in front on its heel, carried back by the ground, then lifted off its toes and thrown forward
      const foot = (u, n) => {
        u -= Math.floor(u);
        let x,
          y = 0,
          r;
        if (u < st) {
          const v = u / st;
          x = s - 2 * s * v;
          r = v < 0.18 ? 16 * (1 - v / 0.18) : v > 0.68 ? (-46 * (v - 0.68)) / 0.32 : 0;
        } else {
          const v = (u - st) / (1 - st),
            e = v * v * (3 - 2 * v);
          x = 2 * s * e - s;
          y = Math.sin(v * Math.PI) * up * (run ? 1.15 - 0.5 * v : 1);
          r = -46 * (1 - v) * (1 - v) + 16 * v * v;
        }
        qI[n + "x"] = x + (run ? 0 : F.S[n + "x"] * 0.38);
        qI[n + "y"] = y;
        qI[n + "r"] = r * (run ? 1.25 : 0.8);
        qI[n + "k"] = 0;
      };
      foot(wk, "L");
      foot(wk + 0.5, "R");
      mixPose(q, qI, k);
    }
  }
  // stepping back, or crouched and holding back: behind his guard, whatever his feet do
  const gk = st_ ? Math.round(p.gk || 0) : p.gk || 0;
  if (gk > 0.01 && ((on && !run) || p.st === "crouch")) {
    const G = guardPose(F, p.st === "crouch" ? "cguard" : "guard");
    for (const n of GUARDED) {
      let v = G[n] - q[n];
      if (TURNS.indexOf(n) >= 0) v -= 360 * Math.round(v / 360);
      q[n] += v * gk;
    }
    if (gk > 0.5) for (const n of PD) q[n] = G[n];
  }
  // his weight: knees that give when he lands or stops, a body that leans into its starts and brakes
  if (on || p.st === "land" || p.st === "crouch" || p.st === "skid") {
    q.y -= p.dip || 0;
    q.l += (p.dip || 0) * 0.034 + (p.lean || 0) * 57;
    q.p += (p.lean || 0) * 26;
  }
  // turning round: the body goes through its profile
  if (p.turn > 0 && p.st !== "scene") {
    const u = 1 - p.turn;
    q.flip *= u < 0.5 ? -(1 - 2 * u) : 2 * u - 1;
    q.y -= 26 * Math.sin(u * Math.PI);
  }
  // the weight whirls by itself in her guard only: between two poses it goes to one or to the other, or a blow would tremble
  if (F.chain && q.cs > 0.8) {
    let d = p.whirl - q.ca;
    d -= 360 * Math.round(d / 360);
    q.ca += d * (q.cs - 0.8) * 5;
  }
  if (p.beam) q.n += cl(p.beam.a * 50, -16, 34);
  const x = q.x;
  q.x = 0;
  q.Lx -= x;
  q.Rx -= x;
  if (p.bt < p.bl && !st_) {
    const u = 1 - p.bt / p.bl,
      k = u * u * (1.6 - 0.6 * u),
      f = p.qf;
    for (const n of PK) {
      if (n === "flip") continue;
      let d = f[n] - q[n];
      if (TURNS.indexOf(n) >= 0) d -= 360 * Math.round(d / 360);
      if ((n === "Lx" || n === "Rx") && Math.abs(d) > 40 && q[n[0] + "k"] < 0.5 && q[n[0] + "y"] < 8)
        q[n[0] + "y"] += Math.sin(u * Math.PI) * Math.min(46, Math.abs(d) * 0.2);
      q[n] += d * k;
    }
  }
  return x;
};
// a point of his drawing, in the room
const wp = (p, v) => [p.x + p.f * p.c.size * (555 - v[0]), p.y + F0 + (v[1] - F0) * p.c.size],
  at2 = (p, b, v) => wp(p, ap(b.FLIP, v[0], v[1]));
const qt = { ...FULL },
  spdOf = 0.0019;
// what leaves a trail behind it: the blade from its middle to its tip, or a fist, a foot, a weight, as wide as it is
const traceOf = p => {
  const m = p.mv || (p.st === "scene" ? p.shown : null);
  if (m) {
    if (m.point) return ""; // a thrust: a line of light, not an arc (arnaud.js)
    if (p.s < m.st - 3.5 || p.s > m.st + (m.ac || 0) + 3.5 || (m.noHit && !m.trace)) return "";
    return m.trace || [].concat(m.hit)[0];
  }
  return p.st === "beat" && p.c.weapon ? "W" : "";
};
const leave = (p, b, k, t, dt) => {
  const l = p.trail[p.trail.length - 1],
    W = p.c.weapon;
  let A, B;
  if (k === "W") {
    if (b.q.vis < 0.5) return;
    A = at2(p, b, ap(b.blade, ...nearOf(b, W)));
    B = at2(p, b, ap(b.blade, ...tipOf(b, W)));
  } else {
    const c = at2(p, b, strikeAt(b, k, W)),
      o = l ? l.c : c,
      dx = c[0] - o[0],
      dy = c[1] - o[1],
      d = Math.hypot(dx, dy) || 1,
      w = (k === "C" ? 46 : k === "L" || k === "R" ? 74 : 60) * p.c.size,
      m0 = [(-dy / d) * w, (dx / d) * w],
      dot = l && l.n ? (m0[0] * l.n[0] + m0[1] * l.n[1]) / w / w : 1,
      // it turns back (a weight at the end of its chain): the trail stops there, its sides would cross; so does the blade's, before a fist's
      back = !!l && (!l.n || (d >= 1 && dot < 0.2)),
      q = l && !back && (l.n[0] || l.n[1]) ? 0.45 : 0,
      n = !l || back ? m0 : d < 1 ? l.n : [lerp(m0[0], l.n[0], q), lerp(m0[1], l.n[1], q)];
    A = [c[0] - n[0], c[1] - n[1]];
    B = [c[0] + n[0], c[1] + n[1]];
    p.trail.push({ a: A, p: B, c, n, t, sp: l ? (d / dt) * (k === "C" ? 0.8 : 1.5) : 0, j: !!l && !back && t - l.t < 0.05, limb: 1 });
    return;
  }
  p.trail.push({
    a: A,
    p: B,
    c: B,
    t,
    sp: l ? Math.hypot(B[0] - l.p[0], B[1] - l.p[1]) / dt : 0,
    j: !!l && t - l.t < 0.05 && Math.hypot(B[0] - l.p[0], B[1] - l.p[1]) < 900
  });
};
const gapOf = () => (me.c.w + him.c.w) / 2;
const stepF = (p, d, t) => {
  const o = other(p),
    m = p.mv,
    f = d * 60 * ((m && p.c.haste) || 1), // (a smaller body strikes faster: varvara.js)
    was = p.s;
  p.stT += f;
  p.turn = Math.max(0, (p.turn || 0) - f / 7);
  p.dipV = (p.dipV || 0) - ((p.dip || 0) * 330 + (p.dipV || 0) * 17) * Math.min(d, 0.02);
  p.dip = (p.dip || 0) + p.dipV * d;
  p.vs = (p.vs || 0) + (p.vx - (p.vs || 0)) * Math.min(1, d * 8);
  p.lean = cl(((p.vx - p.vs) * p.f) / 1100, -1, 1) * 0.17;
  p.inv -= d;
  p.cd -= d;
  p.duckT = Math.max(0, (p.duckT || 0) - d);
  p.gT -= d;
  p.gk =
    (p.gk || 0) +
    ((p.st === "block" || (p.back && phase === "fight" && (p.st === "idle" || p.st === "crouch" || p.st === "guard")) ? 1 : 0) -
      (p.gk || 0)) *
      Math.min(1, d * 18);
  if (p.free > 0) p.free -= f;
  if (p.flurry > 0) {
    p.flurry -= d;
    if (p.flurry <= 0) {
      o.ts = 0;
      SND.slowOut();
    }
  }
  if (p.st !== "block") p.gd = Math.min(100, p.gd + d * 11);
  if (m && m.inv && was >= m.inv[0] && was <= m.inv[1]) p.inv = Math.max(p.inv, 0.02);
  if (p.c.past) {
    const H = (p.past = p.past || []);
    H.push([clk, p.x, p.y, p.hp]);
    while (H.length && clk - H[0][0] > 1.15) H.shift();
    if (Math.abs(p.vx) > 200 || m) p.gT = Math.max(p.gT, 0.03);
  }
  if (p.c.chain) p.whirl -= (p.c.spin || 22) * f;
  // the pose moves on; small steps while something cuts the air, for its trail
  const tr_ = traceOf(p),
    n = tr_ ? Math.max(1, Math.min(9, Math.ceil(d / spdOf))) : 1,
    look = face(p.body, p.q.v, p.q.flip);
  let rx = 0;
  for (let i = 1; i <= n; i++) {
    p.s = was + (f * i) / n;
    p.bt += f / n;
    rx = posed(p, t, i === n ? p.q : qt);
    const go = rx - p.lastX;
    p.lastX = rx;
    if (go) {
      const room = (o.x - p.x) * p.f - gapOf();
      p.x +=
        (go > 0 && room > -420 && o.y > -700 && !down_(o) && !(m && m.through) && p.st !== "scene" ? Math.min(go, Math.max(0, room)) : go) *
        p.f *
        p.c.size;
    }
    const b = look.fk(i === n ? p.q : qt, t, p.c);
    if (i === n) p.b = b;
    if (tr_) leave(p, b, tr_, clk + (d * i) / n, d / n || 1);
  }
  while (p.trail.length && (!p.trail[0] || clk - p.trail[0].t > 0.15)) p.trail.shift();
  if (p.st === "scene") {
    if (scene_ && p === scene_.v && p.vy) {
      p.vy += GRAV * d;
      p.y += p.vy * d;
      p.x += p.vx * d;
      if (p.y >= 0) {
        p.y = 0;
        p.vy = 0;
        p.vx = 0;
        // (only one who was falling lies down: a scene may hold him in the air for its own reasons)
        if (p.anim === p.c.po.fly) {
          p.fell = true;
          act(p, "fall", 2);
          p.po = "lie";
          SND.drum(0.5);
          spk(p.x, F0, 24, 700, "dust", 160);
        }
      }
    }
    p.x = cl(p.x, -ARENA - 300, ARENA + 300);
    return;
  }
  if (m) stepMove(p, m, was, d);
  // on his feet: the steps follow the ground covered, so that a foot set down does not slide
  if (p.st === "idle" || p.st === "run" || p.st === "skid") {
    p.x += p.vx * d;
    const run = p.st === "run",
      w = p.walk,
      G = p.c.G;
    p.walk += (p.vx * p.f * d * (run ? 0.48 : 0.6)) / (2 * (run ? G.run : G.s) * p.c.size);
    if (Math.floor(w * 2) !== Math.floor(p.walk * 2) && Math.abs(p.vx) > 200 && p.st !== "skid") {
      SND.step();
      if (p.c.brush) blot_(p.x + p.f * 60, run ? 64 : 44);
      if (run || G.heavy) spk(p.x - p.f * 60, F0, run ? 9 : 5, run ? 520 : 300, "dust", run ? 150 : 70);
      if (G.heavy) p.dipV = (p.dipV || 0) + 500;
    }
    if (p.st === "skid" && Math.random() < d * 70) spk(p.x + p.f * 170, F0, 2, 420, "dust", 90);
  } else if (p.st === "dash") {
    const k = 1 - p.stT / 22;
    p.x += p.f * 2850 * d * k * Math.min(1, Math.max(0, ((o.x - p.x) * p.f - gapOf()) / 200) || (o.y < -700 ? 1 : 0));
    if ((p.stT > 10 && p.buf) || p.stT >= 16) {
      if (!p.buf && p.c0 && p.c0.dir === p.f && (o.x - p.x) * p.f > 1000) {
        setSt(p, "run", "run", 5);
        p.vx = p.f * 1500;
      } else setSt(p, "idle", "stand", 7);
    }
  } else if (p.st === "bdash") {
    p.x -= p.f * 2700 * d * (1 - p.stT / 24);
    if (was < 12 && p.s >= 12) {
      spk(p.x, F0, 12, 480, "dust", 90);
      SND.step();
      p.dipV = 900;
    }
    if (p.stT >= 20) setSt(p, "idle", "stand", 7);
  } else if (p.st === "evade") {
    if (p.stT >= 24) setSt(p, "idle", "stand", 7);
  } else if (p.st === "pre") {
    if (p.stT >= 4) {
      const G = p.c.G,
        k = p.c.jump / 2400;
      p.vy = p.hop ? -p.c.jump * 1.47 : -Math.sqrt(2 * G_UP * (JUMP_H - ((G_UP / G_TOP - 1) * 800 * 800) / 2 / G_UP)) * k;
      p.y = -1;
      p.vx = p.jd * (p.hop ? 880 : p.jr ? 1900 : 1240);
      setSt(p, "air", p.hop || !p.jd ? "up" : p.jd === p.f ? G.f || "flipF" : G.b || "flipB", 3);
      SND.swish(0.55);
      spk(p.x - p.jd * 90, F0, G.heavy ? 26 : 18, 620, "dust", 120);
      ring(p.x, F0 - 6, G.heavy ? 430 : 300, "255,226,236", 0.3, 0.18);
      spk(p.x, F0, 7, 700, "petal", 620, 500);
      if (G.ghost) p.gT = 0.3;
    }
  } else if (p.st === "land") {
    if (p.stT >= (p.lag || 5)) {
      p.lag = 0;
      setSt(p, "idle", "stand", 5);
    }
  } else if (p.st === "beat") {
    if (p.stT >= (p.po === "beat2" ? 20 : 19)) setSt(p, "idle", "stand", 7);
  } else if (p.st === "block") {
    p.stunT -= f;
    if (p.stunT <= 0) setSt(p, "idle", "stand", 5);
  } else if (p.st === "hit") {
    p.stunT -= f;
    if (p.stunT <= 0) {
      setSt(p, "idle", "stand", 6);
      endCombo(o);
    }
  } else if (p.st === "grab") {
    if (p.stT >= 5 && p.stT <= 8 && was < 20 && tryGrab(p, 780 * scaleOf(p), 118)) return;
    if (p.stT >= 30) setSt(p, "idle", "stand", 6);
  } else if (p.st === "down") {
    if (p.stT > (p.hp <= 0 ? 1e9 : (p.c0 && p.c0.cmd) || p.quick ? 8 : 26)) {
      p.quick = false;
      setSt(p, "rise", p.c0 && p.c0.dir === -p.f ? "tech" : "rise", 4);
      p.inv = 0.55;
    }
  } else if (p.st === "rise") {
    if (p.po === "tech" && p.stT < 14) p.x -= p.f * 950 * d;
    p.inv = Math.max(p.inv, 0.05);
    if (p.stT >= (p.po === "tech" ? 20 : 24)) setSt(p, "idle", "stand", 6);
  }
  // in the air
  if (p.y < 0) {
    const m_ = p.mv;
    p.vy +=
      (p.st === "juggle" ? GRAV * 0.82 : m_ && m_.dive ? (p.s < 9 ? 600 : 3000) : p.st === "air" || (m_ && m_.air) ? airG(p) : GRAV) * d;
    if (p.float) {
      if (p.mv && p.mv.jump) p.vy = Math.min(p.vy, 760);
      else p.float = 0;
    }
    p.y += p.vy * d;
    p.x += p.vx * d;
    if (p.st === "air" && p.c0 && p.c0.dir) p.vx += p.c0.dir * 700 * d;
    if (p.y >= 0) {
      const fell = p.vy;
      p.y = 0;
      p.vy = 0;
      if (p.st === "juggle") {
        SND.drum(0.5);
        spk(p.x, F0, 26, 700, "dust", 170);
        shk = Math.max(shk, 8);
        p.vx = 0;
        p.st = "down";
        p.mv = null;
        p.stT = 0;
        p.po = "lie";
        play_(p, p.c.po.fall, 2);
        p.s = 5;
        endCombo(o);
      } else {
        const hv = p.c.G.heavy,
          dive = p.mv && p.mv.dive;
        spk(p.x, F0, dive || hv ? 30 : 18, dive || hv ? 900 : 640, "dust", 150);
        ring(p.x, F0 - 6, dive || hv ? 560 : 360, "255,226,236", 0.34, 0.18);
        SND.step();
        if (dive || hv) {
          SND.drum(dive ? 0.8 : 0.45);
          shk = Math.max(shk, dive ? 12 : 6);
        }
        p.dipV = Math.min(4200, fell * 0.8);
        const air = p.mv && p.mv.air,
          hit = p.mv && p.mv.jump;
        p.vx = 0;
        if (p.mv && hit) {
          p.lag = 9;
        } else p.lag = dive ? 15 : hv ? 6 : air ? 4 : 3;
        p.hop = false;
        if (!(p.mv && p.mv.leap)) {
          setSt(p, "land", dive || hv ? "heavy" : "land", 2);
        }
      }
    }
  }
  if (p.push) {
    const k = Math.min(1, d * 60);
    p.x += p.push * d;
    p.push *= Math.exp(-d * 9);
    if (Math.abs(p.push) < 8) p.push = 0;
    // thrown against the edge: he bounces, open to one more blow
    if (p.wallT > 0 && Math.abs(p.x) >= ARENA - 20 && p.st === "hit") {
      p.wallT = 0;
      p.push = 0;
      p.y = -2;
      p.vy = -1350;
      p.vx = -Math.sign(p.x) * 560;
      setSt(p, "juggle", "fly", 2);
      hs = 8;
      fxBoom(p.x, F0 - 760, 0.45, o.c.glow);
      SND.boom(0.6);
      shk = 22;
      P_("crack", p.x + Math.sign(p.x) * 90, F0 - 780, 3, 140, 430, { add: 0, fade: 4, back: 1 });
      say4(o, "Wall", "good");
    }
    // against the edge, the push goes back to the one who strikes
    if (Math.abs(p.x) > ARENA && (p.st === "hit" || p.st === "block") && o.y === 0 && k) {
      o.x -= Math.sign(p.x) * Math.abs(p.push) * d * 0.8;
    }
  }
  // left outside by a scene, he is brought back over a few images, never in one jump
  const rim = Math.abs(p.x) - ARENA;
  if (rim > 0) p.x -= Math.sign(p.x) * (rim > 40 ? Math.min(rim, 2600 * d) : rim);
};
const stepMove = (p, m, was, d) => {
  const o = other(p),
    s = p.s;
  if (m.beam) stepBeam(p, o, s, d, m);
  if (m.ev)
    while (p.evI < m.ev.length && s >= m.ev[p.evI][0]) {
      m.ev[p.evI][1](p);
      p.evI++;
      if (p.mv !== m) return;
    }
  p.on = !(m.gone && s >= m.gone[0] && s < m.gone[1]);
  if (m.jump && was < m.jump[0] && s >= m.jump[0]) {
    p.vy = m.jump[1];
    p.y = Math.min(p.y, -1);
    p.vx = p.f * m.jump[2];
  }
  if (m.leap) {
    const [a, b, h] = m.leap;
    p.y = s > a && s < b ? h * Math.sin(((s - a) / (b - a)) * Math.PI) : 0;
  }
  if (was < m.st && s >= m.st) {
    if (!m.kick && !m.counter) SND.swish(m.big ? 1 : 0.7);
    else if (m.kick) SND.swish(0.5);
    if (m.flash) {
      line_(p.x + p.f * (500 + m.reach * 0.42), F0 - 800, 0, m.reach / 780, p.c.glow, 0.32);
      line_(p.x + p.f * (500 + m.reach * 0.42), F0 - 800, 0, m.reach / 1000, "255,255,255", 0.2);
    }
    if (m.moon) fx.push({ c: "moon", x: p.x + p.f * 330, y: F0 - 1150, f: p.f, a: 0, l: 0.42, rgb: p.c.glow });
  }
  // wheel: his waves are swept away
  if (m.wheel && s >= m.st && s <= m.st + m.ac) {
    for (const q of shots)
      if (q.own !== p && Math.abs(q.x - p.x - p.f * 420) < 430 && q.t < 9) {
        q.t = 99;
        clash(q.x, F0 - 760, 1);
      }
  }
  if (m.grab && s >= m.st && s <= m.st + m.ac && tryGrab(p, m.grab.range, m.grab.dmg, m.name, m.grab.scene)) return;
  if (!m.noHit && s >= m.st && was <= m.st + m.ac) {
    const n = m.multi || 1,
      i = p.hits;
    if (i < n && s >= m.st + i * (m.gap || 0) && touches(p, o, m)) {
      let h = m;
      if (m.multi && i === n - 1 && m.last) h = { ...m, ...m.last, of: m };
      else if (m.multi && i < n - 1) h = { ...m, launch: m.launch && -900, kd: 0, big: 0 };
      if (m.super) {
        if (o.ts) o.ts = 0;
        if (land(p, o, h)) {
          p.hits++;
          p.touched = true;
          if (o.st === "hit" || o.st === "juggle" || phase === "finish") {
            // (killed by the first blow: he falls as anybody)
            if (phase === "fight") {
              o.y = o.vy = 0;
              startScene(p, "super");
            }
          }
        }
        return;
      }
      if (land(p, o, h)) {
        p.hits++;
        p.touched = true;
        if (!m.multi && p.mv === m && p.s < m.at) lead_ = p;
      } else p.hits += m.multi ? 1 : 0;
    }
  }
  if (
    m.hi &&
    !p.over &&
    !p.hits &&
    s >= m.st + 1 &&
    was <= m.st + m.ac &&
    (o.x - p.x) * p.f > 0 &&
    ducks(o, cl(o.x, p.x - (m.reach || 900), p.x + (m.reach || 900)))
  ) {
    p.over = 1;
    ducked(o, p);
  }
  if (p.mv === m && s >= m.len) {
    p.on = true;
    if (p.y < 0) {
      setSt(p, "air", "drop", 8);
    } else {
      p.lag = 0;
      setSt(p, "idle", "stand", 5);
    }
  }
};
// a fighter's own time: one who was dodged at the last moment is slowed
// (still: he stops his own image, all that is his waits with him)
// the one whose blow has just landed: while everything stops he goes on to the image where it touches (main.js)
let lead_ = null;
const rate = p => (p.still ? 0 : p.ts > 0 ? p.tk : 1);
const stepShots = d0 => {
  for (let i = shots.length; i--;) {
    const q = shots[i],
      o = other(q.own),
      d = d0 * rate(q.own);
    q.t += d;
    q.x += q.f * q.v * d;
    // thrown in an arc: h its height, vh how fast it goes up, g what draws it down
    if (q.vh !== undefined) {
      q.vh -= (q.g || 0) * d;
      q.h += q.vh * d;
      if (q.h < 40 && q.vh < 0) {
        if (q.bounce) {
          q.bounce--;
          q.h = 40;
          q.vh *= -0.62;
          SND.step();
        } else {
          if (q.end) q.end(q);
          q.t = 99;
        }
      }
    }
    for (const r of shots)
      if (r !== q && r.own !== q.own && Math.abs(r.x - q.x) < 220 && q.t < 9 && r.t < 9) {
        q.t = r.t = 99;
        clash(q.x, F0 - 700, 1.2);
      }
    if (q.hi && !q.over && q.t < 9 && ducks(o, q.x)) {
      q.over = 1;
      ducked(o, q.own);
    }
    if (q.t < 9) {
      const h = heights(o);
      if (
        h &&
        Math.abs(o.x - q.x) < 230 &&
        (q.kind === "quake"
          ? h[0] < 260
          : q.h !== undefined
            ? h[0] < q.h + 170 && h[1] > q.h - 170
            : h[0] < 900 && h[1] > (q.hi ? 1100 : 420))
      ) {
        if (
          land(
            q.own,
            o,
            {
              dmg: q.dmg,
              gd: q.gd,
              hs: q.hs,
              bs: q.bs,
              rank: 4,
              low: q.low,
              kd: q.kd,
              big: 1,
              push: 900,
              launch: q.launch,
              hit: q.hit,
              frost: q.frost,
              cine: q.cine
            },
            q
          )
        )
          q.t = 99;
      }
    }
    if (q.kind === "quake" && q.t < 9 && Math.random() < d * 50) spk(q.x, F0, 3, 700, Math.random() < 0.4 ? "hot" : "dust", 420);
    if (q.t > q.life || Math.abs(q.x) > ARENA + 900) shots.splice(i, 1);
  }
  for (let i = traps.length; i--;) {
    const q = traps[i],
      o = other(q.own),
      w = q.t,
      d = d0 * rate(q.own);
    q.t += d;
    if (w < 0.72 && q.t >= 0.72) {
      SND.swish(1);
      SND.drum(0.6);
      spk(q.x, F0 - 300, 44, 1500, "petal", 1300, 500);
      const h = heights(o);
      if (q.kind === "web") {
        fxGround(q.x, 0.5, q.own.c.glow);
        SND.chain(1.4);
      }
      if (q.boom) q.boom(q);
      if (
        h &&
        Math.abs(o.x - q.x) < (q.r || 330) &&
        h[0] < 1300 &&
        land(
          q.own,
          o,
          {
            dmg: q.dmg || 84,
            hs: q.kind === "web" ? 52 : 28,
            bs: 18,
            rank: 4,
            launch: q.kind === "web" ? 0 : -2000,
            big: 1,
            push: 1,
            frost: q.frost,
            hit: q.hit,
            cine: q.cine
          },
          { x: q.x + q.own.f * -1, f: q.own.f }
        ) &&
        q.kind === "web" &&
        o.st === "hit"
      ) {
        setSt(o, "hit", "held", 2);
        o.stunT = 52;
      }
    }
    if (q.t > (q.stay || 1.1)) traps.splice(i, 1);
  }
};
// ── the one who plays against you ──
const LV = [
  { think: 1, re: [0.3, 0.5], guard: 0.14, parry: 0, combo: 0.06, agg: 0.26, sup: 0.05, rest: 1.6, pun: 0.12 },
  { think: 0.28, re: [0.13, 0.26], guard: 0.66, parry: 0.1, combo: 0.8, agg: 0.62, sup: 0.8, rest: 0.45, pun: 0.4 },
  { think: 0.15, re: [0.07, 0.16], guard: 0.7, parry: 0.24, combo: 1, agg: 0.8, sup: 1, rest: 0.12, pun: 0.65 }
];
const brain = () => ({ t: 0.5, dir: 0, down: false, hold: 0, plan: null, re: 0, seen: null, q: [] });
const think = (p, a, d) => {
  const L_ = LV[level],
    o = other(p),
    c = { dir: 0 },
    D = Math.abs(o.x - p.x),
    near = p.c.mv.M.reach + 100,
    cmd = (id, s) => {
      c.cmd = { id, s: s || 0 };
    };
  a.t -= d;
  a.hold -= d;
  // a blow or a wave comes: he sees it after a moment
  const sign = o.mv ? o.mv.key + o.combo + (o.chain || 0) : shots.some(q => q.own === o) ? "shot" : "";
  if (sign && sign !== a.seen) {
    a.seen = sign;
    const q = shots.find(q => q.own === o),
      dist = q ? Math.abs(q.x - p.x) : D;
    if (dist < ((o.mv && o.mv.reach) || 1200) + 700) {
      const r = Math.random();
      a.plan = r < L_.parry ? "parry" : r < L_.parry + L_.guard ? "guard" : r < L_.parry + L_.guard + 0.08 ? "bdash" : "";
      if ((q ? q.hi : o.mv && o.mv.hi) && !p.y && Math.random() < 0.2 + level * 0.18) a.plan = "duck";
      a.re = rnd(...L_.re);
      a.lowG =
        o.mv && o.mv.low
          ? Math.random() < 0.45 + level * 0.27
          : o.mv && (o.mv.over || o.mv.air)
            ? Math.random() > 0.4 + level * 0.28
            : Math.random() < 0.5;
    }
  }
  if (!sign) a.seen = null;
  if (a.plan) {
    a.re -= d;
    if (a.re <= 0) {
      if (a.plan === "guard") a.hold = 0.42;
      else if (a.plan === "duck") {
        a.hold = 0.4;
        a.duck = 1;
      } else if (a.plan === "parry") cmd("parry");
      else cmd("bdash");
      a.plan = null;
    }
  }
  // dodged at the last moment: his turn, at once
  if (p.flurry > 0) {
    if ((p.st !== "evade" || p.stT > 12) && o.y >= 0) cmd("H");
    return c;
  }
  if (a.duck) {
    if (a.hold <= 0 || (p.st !== "crouch" && !free(p))) a.duck = 0;
    else {
      c.down = true;
      if (p.duckT > 0 && D < near + 120) {
        a.duck = 0;
        a.hold = 0;
        cmd(Math.random() < 0.5 ? "M" : "H");
      }
      return c;
    }
  }
  if (p.st === "block") {
    c.dir = -p.f;
    c.down = a.lowG;
    if (level === 2 && p.ki >= 100 && Math.random() < d * 1.2) cmd("parry");
    return c;
  }
  // the other one is open after his blow: he takes it or not, drawn once for each opening
  if (o.st === "move" && o.mv && o.s > o.mv.st + (o.mv.ac || 0) + 1 && o.y === 0) {
    if (a.open !== o.mv) {
      a.open = o.mv;
      a.pun = Math.random() < L_.pun;
    }
    if (a.pun && free(p)) {
      const left = o.mv.len - o.s,
        best = ["H", "M", "L"].find(k => p.c.mv[k].st + 1 < left && D < p.c.mv[k].reach + 60);
      if (best) {
        a.hold = 0;
        a.pun = false;
        cmd(best);
        return c;
      }
    }
  } else a.open = null;
  if (a.hold > 0) {
    c.dir = -p.f;
    c.down = a.lowG;
    return c;
  }
  // a combo or a throw of his is over: he lets the other one breathe
  if (a.was && !p.combo) a.rest = L_.rest * rnd(0.7, 1.3);
  a.was = p.combo;
  if (a.rest > 0 && free(p)) {
    a.rest -= d;
    c.dir = D < 1500 ? -p.f : 0;
    return c;
  }
  // what he started, he carries on
  if (p.st === "move" && p.touched && o.st !== "block" && Math.random() < L_.combo * d * 45) {
    const r = p.mv.rank;
    if (p.mv.key === "cH" && Math.random() < 0.7) {
      cmd("jump");
      c.cmd.dir = p.f;
    } else if (p.y < 0) cmd(r === 1 ? "M" : "H");
    else if (p.ki >= 200 && r >= 2 && Math.random() < L_.sup * 0.5) cmd("super");
    else if (r === 1) cmd("M");
    else if (r === 2) Math.random() < 0.45 ? ((c.down = true), cmd("H")) : Math.random() < 0.5 ? cmd("H") : cmd("sp" + pick([1, 2, 3]), 1);
    else if (p.mv.next && p.s <= p.mv.st + p.mv.ac + 14 && Math.random() < 0.5) cmd("H");
    else if (r === 3 && p.mv.key !== "cH") cmd("sp" + pick([1, 3]), 2);
    return c;
  }
  if (p.st === "air") {
    if (p.vy > -300 && D < 1250 && Math.random() < d * 14) cmd(o.y < 0 ? pick(["L", "M"]) : pick(["M", "H", "K"]));
    c.dir = p.f;
    return c;
  }
  if (!free(p) && p.st !== "beat") return c;
  if (p.st === "beat" || o.po === "recoil" || (o.po === "stun" && o.st === "hit")) {
    if (D < near + 200) cmd(p.ki >= 200 && Math.random() < L_.sup ? "super" : pick(["H", "M"]));
    else c.dir = p.f;
    return c;
  }
  if (o.y < -300 && D < 950 && o.st === "air" && Math.random() < d * (2 + level * 5)) {
    if (Math.random() < 0.5) cmd("sp2", 1);
    else {
      c.down = true;
      cmd("H");
    }
    return c;
  }
  if (a.t <= 0) {
    a.t = rnd(0.6, 1.4) * L_.think + 0.08;
    a.down = false;
    const r = Math.random(),
      g = L_.agg;
    if (D > 1700) {
      if (r < 0.36) cmd(pick((p.c.ai && p.c.ai.far) || ["sp1"]), pick([0, 1, 2]));
      else if (r < 0.6) cmd("dash");
      else a.dir = r < 0.9 ? p.f : 0;
    } else if (D > near + 80) {
      if (r < 0.16) {
        cmd("jump");
        c.cmd.dir = p.f;
      } else if (r < 0.3) cmd("sp" + pick([1, 3]), pick([0, 1, 2]));
      else if (r < 0.44) cmd("dash");
      else if (r < 0.44 + g * 0.5) a.dir = p.f;
      else a.dir = r < 0.92 ? -p.f : 0;
    } else if (D < 800 && r < (o.st === "crouch" ? 0.3 : 0.14)) cmd("throw");
    else if (o.st === "crouch" && r < g + 0.1) {
      if (Math.random() < 0.62) {
        c.down = true;
        cmd(pick(["L", "M", "K"]));
      } else {
        c.dir = p.f;
        cmd("H");
      }
    } else if (r < g) {
      const k = Math.random();
      if (k < 0.34) cmd("L");
      else if (k < 0.5) {
        c.down = true;
        cmd(pick(["L", "M", "K"]));
      } else if (k < 0.66) cmd("M");
      else if (k < 0.74) cmd("K");
      else if (k < 0.84) cmd("H");
      else if (k < 0.92) {
        c.dir = p.f;
        cmd("H");
      } else cmd("sp" + pick([1, 2, 3, 4]), pick([0, 1]));
    } else if (r < g + 0.12) {
      a.hold = rnd(0.2, 0.5);
      a.lowG = Math.random() < 0.5;
    } else a.dir = -p.f;
  }
  // a blow too short for where he stands: he steps in instead (a beginner swings at the air)
  if (level && c.cmd && free(p) && /^[LMK]$/.test(c.cmd.id)) {
    const m = p.c.mv[(c.down ? "c" : "") + c.cmd.id];
    if (D > m.reach + (o.c.hurt || 150) - 40) {
      c.cmd = null;
      c.down = false;
      a.dir = p.f;
    }
  }
  if (!c.dir && !c.down) c.dir = D < 680 && a.dir === p.f ? 0 : a.dir;
  // something of the other one's stands in his way: he cuts it, jumps over it, or did not see it
  if (c.dir === p.f && !c.cmd) {
    const q = STAND.find(q => q.bites && q.own === o && (q.x - p.x) * p.f > 0 && Math.abs(q.x - p.x) < 620);
    if (q && !q.known) q.known = Math.random() < 0.35 + level * 0.3 ? 1 : 2;
    if (q && q.known === 1) {
      if (Math.random() < 0.6) {
        c.down = true;
        c.dir = 0;
        cmd("M");
      } else {
        cmd("jump");
        c.cmd.dir = p.f;
      }
    }
  }
  return c;
};
