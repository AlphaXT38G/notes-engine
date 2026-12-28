// ── 娃 Varvara: a nesting doll as big as a woman, a wood-turner's chisel in her hand. She glides, she spins ──
// Her own rule, the doll within (`kit`): under two thirds of her life, then under one third, she opens. The halves of what she was fly off
// (they strike) and another steps out, smaller: .86 then .74 of her size, quicker, lower, shorter, and hitting less hard (`forms`,
// postures.js; `become`, engine.js). Parry held for a second opens her sooner. Her empty shell (sp4) takes one blow in her place.
// Her skirt is three hard rings on a chain that her poses lead (`ca` where it points, `cs` how much); `sa` parts them, `wind: "s"` spins them.
const VERM_ = "255,92,58", // her lacquer, lit
  LEAF_ = "255,196,96"; // her gold
// wood: a dry knock; the lathe that turns; the shell that opens, one pop and its echo; three notes of a music box
Object.assign(SND, {
  wood(k = 1, f = 1) {
    noise(0.05, 1150 * f, "bandpass", 0.9 * k, 0, 3, 2);
    tone(235 * f, 0.1, 0.5 * k, 0, 150 * f, "triangle");
    tone(610 * f, 0.05, 0.2 * k, 0, 520 * f);
  },
  lathe(k = 1, l = 0.4) {
    noise(l, 780, "bandpass", 0.32 * k, 0, 2.4, 1);
    tone(92, l, 0.13 * k, 0, 210, "sawtooth");
  },
  opens(k = 1) {
    tone(150, 0.16, 0.7 * k, 0, 480, "triangle");
    noise(0.09, 1700, "bandpass", 0.7 * k, 0.03, 1.4, 2);
    tone(330, 0.3, 0.2 * k, 0.09, 300, "triangle");
  },
  toybox(i = 0, k = 1) {
    const f = [659, 784, 740, 659, 587, 659, 494, 440][i % 8];
    tone(f * 2, 0.9, 0.08 * k);
    tone(f * 4.01, 0.4, 0.035 * k, 0.004);
  }
});
// ── what flies: curls of wood, chips, berries, and the halves of a shell ──
// an extra thrown: it turns, falls, bounces a little, lies there and goes
const flung_ = (n, x, y, vx, vy, z = 0.7, life = 1, w = rnd(-11, 11)) =>
  stand_({
    x,
    y,
    life,
    ro: rnd(0, TAU),
    draw: (g, q, u) => extra_("varvara", g, n, q.x, q.y, z, q.ro, cl(u * 5)),
    step(q, d) {
      vy += 3900 * d;
      q.x += vx * d;
      q.y += vy * d;
      q.ro += w * d;
      if (q.y > F0 - 16 && vy > 0) {
        q.y = F0 - 16;
        vy *= -0.32;
        vx *= 0.5;
        w *= 0.4;
      }
    }
  });
// chips of lacquer: red, gold, black, pale wood
const flecks_ = (x, y, n, v, o = {}) => {
  for (let i = 0; i < n; i++) {
    const a = rnd(0, TAU),
      s = v * rnd(0.25, 1);
    P_("rock", x, y, rnd(0.35, 0.85), rnd(7, 26) * (o.s || 1), 5, {
      vx: Math.cos(a) * s + (o.vx || 0),
      vy: Math.sin(a) * s - (o.up === undefined ? 260 : o.up),
      g: 3300,
      ro: rnd(0, 6),
      vr: rnd(-16, 16),
      asp: rnd(0.4, 1),
      add: 0,
      fade: 4,
      floor: 6,
      rgb: ["206,40,30", "236,176,72", "38,30,66", "240,214,170", "206,40,30"][i % 5]
    });
  }
};
const curls_ = (x, y, n, v, up = 700) => {
  for (let i = 0; i < n; i++)
    flung_(
      i % 4 === 3 ? "berry" : "shaving",
      x,
      y,
      rnd(-1, 1) * v,
      -rnd(0.3, 1) * up - 200,
      i % 4 === 3 ? 0.42 : rnd(0.42, 0.75),
      rnd(0.6, 1)
    );
};
// an extra of her sheet laid behind the fighters, by the same draw() as the scenery
const extraUnder_ = (view, n, x, y, z, an = 0, al = 1, f = 1) => {
  const L = looks.varvara && looks.varvara[SIDE0],
    r = L && L.D.places["x_" + n];
  if (!r || al < 0.01) return;
  const k = r[6] / r[2];
  draw(
    L.tex,
    mul(view, mul(mul(tr(x, y), ro(an)), [z * f * k, 0, -z * f * (r[0] * k + r[6] / 2), 0, z * k, -z * (r[1] * k + r[7] / 2)])),
    L.D.size[0],
    L.D.size[1],
    0,
    { box: [r[0], r[1], r[2], r[3]], al }
  );
};
// the two halves of her shell. Their pictures are smaller than she is drawn; `up`: how high the middle of each is in her, `z`: her size
const HALF_ = {
  shellTop: { k: 1 / 0.833, up: 1052 },
  shellBottom: { k: 1 / 0.6, up: 428 }
};
// a shell closed at x, y (its foot): an: how it leans on its foot, open: how high its top half is lifted
const shell_ = (put, x, y, z, f, an = 0, open = 0, al = 1) => {
  for (const n of ["shellBottom", "shellTop"]) {
    const H = HALF_[n],
      h = (H.up + (n === "shellTop" ? open : 0)) * z;
    put(n, x + Math.sin(an) * h, y - Math.cos(an) * h, z * H.k, an, al, -f);
  }
};
const above_ = g => (n, x, y, z, an, al, f) => extra_("varvara", g, n, x, y, z, an, al, f),
  below_ = view => (n, x, y, z, an, al, f) => extraUnder_(view, n, x, y, z, an, al, f);
// one half thrown (behind: never over them). hit: what it does to the first it meets (none: it only falls); once it lies there it is behind them, then goes
const half_ = (p, n, x, y, z, o = {}) => {
  const H = HALF_[n],
    r = n === "shellTop" ? 250 * z : 330 * z; // its height above the ground once it lies
  let vx = o.vx || 0,
    vy = o.vy || 0,
    w = o.w || 0,
    rest = 0,
    gone = 0; // since when it rolls away
  const f = p.f, // (as she faces now: they do not turn over with her)
    way = Math.sign(vx) || f;
  stand_({
    half: 1,
    of: p,
    x,
    y: y - H.up * z,
    ro: o.ro || 0,
    life: o.life || 1.5,
    draw: (g, q, u) => !rest && !gone && !o.behind && extra_("varvara", g, n, q.x, q.y, z * H.k, q.ro, cl(u * 4), -f),
    under(view, u) {
      if (rest || gone || o.behind) extraUnder_(view, n, this.x, this.y, z * H.k, this.ro, cl(u * 3) * (1 - sm01(0.2, 0.34, gone)), -f);
    },
    step(q, d) {
      // it has met him, or it is about to stop: it goes on behind them and is out of the way in twenty images
      if (o.hit && (gone || q.met || (q.t > 0.12 && Math.abs(vx) < 700))) {
        gone += d;
        vx = way * Math.max(Math.abs(vx), 2100);
        w = (vx / r) * 0.8;
        if (gone > 0.34) q.t = q.life;
      }
      vy += 4600 * d;
      q.x = cl(q.x + vx * d, -ARENA - 500, ARENA + 500);
      q.y += vy * d;
      q.ro += w * d;
      const lo = F0 - (o.lies ? lerp(o.lies, r, cl(gone * 9)) : r);
      if (q.y > lo) {
        if (vy > 500) {
          SND.wood(0.7, 0.8);
          spk(q.x, F0, 8, 520, "dust", 90);
        }
        q.y = lo;
        vy *= -0.3;
        if (!gone) {
          w *= Math.exp(-d * 9);
          vx *= Math.exp(-d * 3.4);
        }
        if (Math.abs(vx) < 260 && Math.abs(vy) < 200) rest = 1;
      }
      const v = other(p),
        h = heights(v),
        up = F0 - q.y;
      if (
        o.hit &&
        !q.met &&
        !rest &&
        !gone &&
        h &&
        Math.abs(v.x - q.x) < 210 * z + (v.c.hurt || 150) &&
        h[0] < up + 260 * z &&
        h[1] > up - 260 * z
      )
        if (land(p, v, { hs: 22, bs: 14, rank: 2, hit: "S", push: 900, ...o.hit }, { x: q.x, f: way })) {
          q.met = 1;
          flecks_(q.x, q.y, 12, 1500);
        }
    }
  });
};
// her waist, the seam of gold where she opens
const seam_ = p => [p.x, F0 + p.y - (768 + p.q.y) * p.c.size];
// ── the painted bird: she throws it, it turns round and comes home. Pressed again while it is out, the skill calls it back ──
const birdOf_ = p => shots.filter(q => q.own === p && q.kind === "bird" && q.t < 9)[0];
// The bird is painted once in pieces (body, wing, two tail feathers), then put together at each image: its wings beat, its tail trails
// behind it and waves. It is made here and not with her other pieces: nothing of it would move there
let birdT_ = {};
const birdPics_ = () => {
  const gold = !!CH.varvara.lines, // (as an icon: leaf, cinnabar, and no blue)
    key = gold ? "gold" : "lacquer";
  if (birdT_[key]) return birdT_[key];
  const C = gold
      ? { ink: "#2a1408", red: "#b8341c", deep: "#6f1a10", or: "#e6ae48", pale: "#fff0c0", eye: "#7a5a26" }
      : { ink: "#150d26", red: "#e23a22", deep: "#8c1414", or: "#f6b23c", pale: "#ffeaae", eye: "#2f7f96" },
    make = (w, h, x, y, fn) => {
      const c = mk(w, h),
        g = c.getContext("2d");
      g.translate(x, y);
      g.lineJoin = g.lineCap = "round";
      fn(g);
      return { c, x, y };
    },
    fill = (g, a, b, x0, y0, x1, y1) => {
      const q = g.createLinearGradient(x0, y0, x1, y1);
      q.addColorStop(0, a);
      q.addColorStop(1, b);
      g.fillStyle = q;
      g.fill();
      g.strokeStyle = C.ink;
      g.lineWidth = 6;
      g.stroke();
    },
    // a feather from 0, 0 along +x: its blade, its spine, a fine white light on its upper edge
    feather = (g, l, w, a, b) => {
      g.beginPath();
      g.moveTo(0, 0);
      g.bezierCurveTo(l * 0.3, -w, l * 0.8, -w * 0.9, l, 0);
      g.bezierCurveTo(l * 0.8, w * 0.7, l * 0.3, w * 0.8, 0, 0);
      fill(g, a, b, 0, 0, l, 0);
      g.strokeStyle = C.pale;
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(l * 0.12, -w * 0.3);
      g.quadraticCurveTo(l * 0.55, -w * 0.78, l * 0.9, -w * 0.18);
      g.stroke();
    },
    // a long feather of the tail: a bent stem with barbs, and an eye at its end
    plume = (l, k) => g => {
      const Y = x => -62 * k * Math.sin((x / l) * 2.7),
        side = (s, w) => {
          for (let i = 0; i <= 12; i++) {
            const u = s > 0 ? 1 - i / 12 : i / 12,
              x = u * (l - 70);
            g.lineTo(x, Y(x) + s * (8 + w * Math.sin(u * Math.PI)));
          }
        };
      g.beginPath();
      side(-1, 11 * k);
      side(1, 11 * k);
      g.closePath();
      fill(g, C.red, C.or, 0, 0, l, 0);
      g.lineWidth = 4;
      for (let x = 60; x < l - 90; x += 22) {
        g.strokeStyle = x % 44 ? C.or : C.red;
        for (const s of [-1, 1]) {
          g.beginPath();
          g.moveTo(x, Y(x));
          g.quadraticCurveTo(x + 24, Y(x + 24) + s * 14, x + 48, Y(x + 48) + s * 31 * k);
          g.stroke();
        }
      }
      g.translate(l - 96, Y(l - 96));
      g.rotate(0.24 * k);
      feather(g, 96, 50 * k, C.red, C.or);
      for (const [r, c] of [
        [25, C.ink],
        [19, C.or],
        [12, C.eye],
        [4, C.pale]
      ]) {
        g.fillStyle = c;
        g.beginPath();
        g.ellipse(44, 0, r * 1.15, r * k, 0, 0, TAU);
        g.fill();
      }
    };
  return (birdT_[key] = {
    // seven long feathers opened like a hand, the short ones laid over them, gold dots on the black of the shoulder
    wing: make(420, 330, 50, 180, g => {
      for (let i = 0; i < 7; i++) {
        g.save();
        g.rotate(0.62 - i * 0.17);
        feather(g, 205 + i * 24, 27, i % 2 ? C.or : C.red, i % 2 ? C.red : C.deep);
        g.restore();
      }
      for (let i = 0; i < 5; i++) {
        g.save();
        g.rotate(0.5 - i * 0.22);
        feather(g, 118 + i * 14, 25, C.ink, C.or);
        g.restore();
      }
      g.beginPath();
      g.ellipse(26, -8, 52, 35, -0.35, 0, TAU);
      fill(g, C.ink, C.deep, 0, -30, 60, 30);
      g.fillStyle = C.or;
      for (let i = 0; i < 6; i++) {
        g.beginPath();
        g.arc(26 + 30 * Math.cos(i * 1.05), -8 + 18 * Math.sin(i * 1.05), 4.5, 0, TAU);
        g.fill();
      }
    }),
    long: make(620, 220, 20, 140, plume(570, 1)),
    short: make(440, 190, 20, 120, plume(390, 0.86)),
    body: make(420, 260, 170, 140, g => {
      // the crest, then the body in one line from the beak to the tail
      for (let i = 0; i < 3; i++) {
        g.save();
        g.translate(128, -58);
        g.rotate(-2.05 - i * 0.36);
        feather(g, 74 - i * 7, 12, C.or, C.red);
        g.restore();
      }
      g.beginPath();
      g.moveTo(-150, 6);
      g.bezierCurveTo(-80, -44, 10, -52, 72, -58);
      g.bezierCurveTo(92, -86, 150, -88, 166, -48);
      g.lineTo(166, -18);
      g.bezierCurveTo(140, 24, 76, 74, 0, 62);
      g.bezierCurveTo(-60, 52, -110, 32, -150, 6);
      fill(g, C.red, C.deep, 0, -60, 0, 70);
      // the beak
      g.beginPath();
      g.moveTo(163, -52);
      g.quadraticCurveTo(212, -52, 222, -6);
      g.quadraticCurveTo(198, -26, 161, -20);
      g.closePath();
      fill(g, C.or, C.pale, 160, 0, 224, 0);
      // scales of gold on its breast
      g.strokeStyle = C.or;
      g.lineWidth = 4;
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 3 - (j > 2); i++) {
          g.beginPath();
          g.arc(92 - j * 36 - (i % 2) * 8, -10 + i * 24, 14, -0.6, 2.2);
          g.stroke();
        }
      // the eye: long, dark, a point of light in it
      g.fillStyle = C.ink;
      g.beginPath();
      g.moveTo(112, -58);
      g.quadraticCurveTo(136, -68, 156, -42);
      g.quadraticCurveTo(134, -36, 112, -58);
      g.fill();
      g.fillStyle = C.or;
      g.beginPath();
      g.arc(136, -50, 6.5, 0, TAU);
      g.fill();
      g.fillStyle = C.ink;
      g.beginPath();
      g.arc(137, -50, 3, 0, TAU);
      g.fill();
      g.strokeStyle = C.pale;
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(-110, -14);
      g.quadraticCurveTo(-10, -40, 74, -46);
      g.stroke();
    })
  });
};
// x, y its breast, f where it goes, t its time in seconds, an: how it leans; fold: its wings closed (in her hand)
const birdDraw_ = (g, x, y, f, t, z = 1, al = 1, an = 0, fold = 0) => {
  if (al < 0.01) return;
  const T = birdPics_(),
    b = t * 17,
    beat = Math.sin(b), // 1: wings up
    put = (n, X, Y, a, sx = 1, sy = 1) => {
      g.save();
      g.translate(X, Y);
      g.rotate(a);
      g.scale(sx, sy);
      g.drawImage(T[n].c, -T[n].x, -T[n].y);
      g.restore();
    },
    // up and back, then down; edge on for a moment as it passes the level
    wing = (o, k) => {
      const u = Math.sin(b - o),
        l = 1.05 * Math.max(0.2, Math.abs(u));
      if (fold) put("wing", 20 - k * 16, -20, 3.02, 0.82, -0.6);
      else put("wing", 20 - k * 22, -24, u > 0 ? -1.95 : 1.9, l, u > 0 ? 1 : -0.9);
    };
  g.save();
  g.translate(x, y - (fold ? 0 : 20 * beat * z));
  g.scale(z * f, z);
  g.rotate(an * f);
  g.globalAlpha = al;
  // the far wing in the shade
  wing(0.25, 1);
  for (let i = 0; i < 5; i++) {
    const w = Math.sin(t * 9 - i * 0.9);
    put(
      i % 2 ? "short" : "long",
      -128,
      4,
      Math.PI + (i - 2) * (fold ? 0.06 : 0.17) + 0.08 * w + (fold ? -0.5 : 0.04),
      fold ? 0.72 : 1,
      (i > 1 ? 1 : -1) * (0.85 + 0.35 * w)
    );
  }
  put("body", 0, 0, 0);
  wing(0, 0);
  g.restore();
};
const birdTrail_ = (x, y, f, z = 1) => {
  P_("flame", x - f * 90 * z, y + rnd(-26, 26), 0.32, 120 * z, 26, {
    vx: -f * 300,
    vy: -90,
    rgb: pick([LEAF_, VERM_, VERM_]),
    ro: rnd(0, 6),
    al: 0.34
  });
  if (Math.random() < 0.5) P_("dot", x, y + rnd(-60, 60), 0.6, 12, 3, { vy: rnd(-60, 200), rgb: LEAF_ });
};
// back to her hand without touching anybody
const birdHome_ = (p, x, y) =>
  stand_({
    x,
    y,
    life: 1.6,
    draw: (g, q, u) => birdDraw_(g, q.x, q.y, p.x > q.x ? 1 : -1, q.t, 1.05 * p.c.size, cl(u * 6)),
    step(q, d) {
      const X = p.x - q.x,
        Y = F0 + p.y - 820 * p.c.size - q.y,
        D = Math.hypot(X, Y) || 1,
        v = 900 + 2600 * q.t;
      q.x += (X / D) * v * d;
      q.y += (Y / D) * v * d;
      if (D < 160) q.t = q.life;
    }
  });
// ── what only she can do ──
const LAST_ = 2; // the doll nothing is inside of
const varvaraKit = {
  form: p => p.k.form || 0,
  ask(p, o, c) {
    if (c.id === "sp1" && free(p) && birdOf_(p)) {
      const q = birdOf_(p);
      if (!q.home) {
        q.v = 0;
        did(p, "called");
        SND.toybox(2);
      }
      return true;
    }
    return false;
  },
  // she opens: what she was stands there an instant, closed, then its halves go. hand: she did it herself
  open(p, o, to, hand) {
    const K = p.k,
      z = p.c.size;
    if (p.combo) endCombo(p);
    endCombo(o);
    K.was = { z, x: p.x, y: p.y };
    K.form = to;
    K.hold = 0;
    did(p, hand ? "opened" : "open" + to);
    p.vx = p.vy = p.push = 0;
    p.iced = p.frost = p.bound = 0;
    p.ts = 0;
    p.gd = 100;
    p.f = o.x > p.x ? 1 : -1;
    become(p, to);
    startMove(p, p.c.mv.open_);
    p.bt = p.bl;
    SND.wood(1.2, 0.7);
    say4(p, to === LAST_ ? "The last one" : "The doll within", "good");
  },
  step(p, o, d) {
    const K = p.k,
      m = p.mv,
      key = m && m.key,
      now = varvaraKit.form(p);
    // ── the doll within ──
    const by = p.hp < p.max / 3 ? 2 : p.hp < (p.max * 2) / 3 ? 1 : 0;
    if (phase === "fight" && p.hp > 0 && by > now && key !== "open_") return varvaraKit.open(p, o, now + 1);
    if (p.c0.parry && phase === "fight" && now < LAST_ && p.y === 0 && (free(p) || p.st === "parry")) {
      K.hold = (K.hold || 0) + d;
      if (Math.random() < d * (12 + 40 * K.hold)) {
        const [x, y] = seam_(p);
        P_("dot", x + rnd(-190, 190) * p.c.size, y + rnd(-16, 16), 0.5, 15, 3, { vy: -rnd(100, 600), rgb: LEAF_ });
      }
      if (K.hold > 0.35 && Math.floor(K.hold * 9) !== Math.floor((K.hold - d) * 9)) SND.wood(0.25 + K.hold * 0.4, 0.8 + K.hold * 0.5);
      if (K.hold >= 1) return varvaraKit.open(p, o, now + 1, 1);
    } else K.hold = 0;
    if (key === "open_") {
      // out of the air she comes down by herself, on her feet
      if (p.y < 0) {
        p.vy = 0;
        p.y = K.was.y * (1 - sm01(7, 22, p.s));
        if (p.y > -4) p.y = 0;
      }
    }
    // ── the tumbler: closed, she rolls ──
    if (m && m.roll) {
      const [a, b, v] = m.roll;
      if (p.s >= a && p.s < b) {
        if (K.out) {
          K.out = 0;
          jumpTo(p, b);
        } else {
          const room = Math.max(0, (o.x - p.x) * p.f - gapOf() + 60),
            go = v * d * (m && p.c.haste ? p.c.haste : 1);
          p.x += p.f * (o.y > -500 && !down_(o) && (o.x - p.x) * p.f > 0 ? Math.min(go, room) : go);
          K.roll = (K.roll || 0) + (p.f * go) / (430 * p.c.size);
          if (Math.random() < d * 30) spk(p.x - p.f * 200, F0, 3, 520, "dust", 120);
          if (Math.floor(p.s / 5) !== Math.floor((p.s - d * 60) / 5)) SND.wood(0.5, 0.7);
        }
      }
    } else {
      K.roll = 0;
      K.out = 0;
    }
    // ── the bird ──
    const q = birdOf_(p);
    if (q) {
      if (!q.home) {
        q.v -= q.brake * d;
        if (q.v <= 0 || Math.abs(q.x) > ARENA + 260) {
          q.home = 1;
          q.v = 200;
          q.t = 0;
          SND.toybox(4);
        }
      } else {
        q.f = p.x > q.x ? 1 : -1;
        q.v = Math.min(2700, q.v + 3400 * d);
        q.h += (820 * p.c.size - p.y - q.h) * Math.min(1, d * 5);
        if (Math.abs(p.x - q.x) < 190) {
          q.t = 99;
          did(p, "caught");
          gain(p, 5);
          SND.toybox(6);
        }
      }
      K.bird = q.t < 9 ? [q.x, F0 - q.h] : null;
      if (Math.random() < d * 70 && q.t < 9) birdTrail_(q.x, F0 - q.h, q.f, p.c.size);
    } else if (K.bird) {
      // it met somebody: it comes home all the same
      birdHome_(p, K.bird[0], K.bird[1]);
      K.bird = null;
    }
  },
  touch(p) {
    if (p.mv && p.mv.roll) p.k.out = 1;
  },
  hurt(p) {
    p.k.hold = 0;
  },
  // ── the empty shell: it stands where she was, and the next blow is for it ──
  leave(p) {
    for (const q of STAND) if (q.decoy && q.own === p) q.t = q.life;
    did(p, "shell");
    SND.opens(0.7);
    const z = p.c.size,
      f = p.f;
    stand_({
      decoy: 1,
      own: p,
      x: p.x,
      z,
      life: 5,
      under(view, u) {
        const q = this,
          s = q.t < 0.4 ? 0.1 * Math.sin(q.t * 34) * (1 - q.t / 0.4) : 0.012 * Math.sin(q.t * 2.6);
        shell_(below_(view), q.x, F0 + 6, z, f, s, 0, cl(u * 14));
      },
      draw() {},
      step(q) {
        const o = other(p),
          m = o.mv;
        if (scene_ || phase !== "fight") return;
        // a blow that reaches it before her stops in the wood
        if (
          m &&
          !m.noHit &&
          !m.counter &&
          !m.super &&
          !m.beam &&
          o.s >= m.st &&
          o.s <= m.st + (m.ac || 0) &&
          (o.hits || 0) < (m.multi || 1)
        ) {
          const D = (q.x - o.x) * o.f,
            her = (p.x - o.x) * o.f,
            b = band(o, m);
          if (D > -100 && D < (m.reach || 900) + 120 * z && (her < 0 || her > D - 60) && b[0] < 1300 * z) {
            o.hits = m.multi || 1;
            return varvaraKit.shatter(p, q, o.f);
          }
        }
        for (const r of shots)
          if (r.own === o && r.t < 9 && r.kind !== "quake" && Math.abs(r.x - q.x) < 190) {
            r.t = 99;
            return varvaraKit.shatter(p, q, r.f);
          }
      }
    });
  },
  shatter(p, q, f, x = q.x) {
    q.t = q.life;
    did(p, "taken");
    hs = Math.max(hs, 7);
    shk = Math.max(shk, 12);
    SND.wood(1.6, 0.6);
    SND.crack(0.8);
    half_(p, "shellTop", x, F0, q.z, { vx: f * 700, vy: -1300, w: f * 7, life: 1.1, behind: 1 });
    half_(p, "shellBottom", x, F0, q.z, { vx: f * 420, vy: -300, w: f * 2, life: 1.1, behind: 1 });
    flecks_(x, F0 - 760 * q.z, 34, 2300);
    curls_(x, F0 - 700 * q.z, 5, 900);
    fxHit(x, F0 - 760 * q.z, 1.2, LEAF_, f);
    ring(x, F0 - 760 * q.z, 620, LEAF_, 0.35);
  },
  // the blow was on her: she is where the shell stood, and it is the shell that breaks
  ward(p, o, m) {
    const q = STAND.filter(q => q.decoy && q.own === p && q.t < q.life)[0];
    if (!q || m.super || p.y < 0) return false;
    const x = p.x;
    varvaraKit.shatter(p, q, o.f, x);
    p.x = cl(q.x, -ARENA, ARENA);
    p.f = o.x > p.x ? 1 : -1;
    p.vx = p.push = 0;
    setSt(p, "idle", "stand", 1);
    p.inv = 0.3;
    p.gT = 0.25;
    did(p, "swapped");
    say4(p, "Empty", "good");
    P_("burst", p.x, F0 - 700 * p.c.size, 0.3, 200, 700, { rgb: LEAF_, al: 0.6, back: 1 });
    return true;
  },
  // ── over the picture ──
  draw(p, o, g, t) {
    const K = p.k,
      m = p.mv,
      z = p.c.size;
    if (!m) {
      if (K.hold > 0.1) {
        // the seam lets the light through
        const [x, y] = seam_(p),
          k = cl(K.hold);
        g.save();
        g.globalCompositeOperation = "lighter";
        g.fillStyle = `rgba(${LEAF_},${0.7 * k})`;
        g.beginPath();
        g.ellipse(x + rnd(-6, 6) * k, y, 150 * z * (0.6 + k), (9 + 15 * k) * z, 0, 0, TAU);
        g.fill();
        g.restore();
      }
      return;
    }
    // it sits on her palm before it goes
    if (m.bird && p.s < m.st - 1 && p.b && !birdOf_(p)) {
      const c = at2(p, p.b, p.b.hands.N);
      birdDraw_(g, c[0] + p.f * 20, c[1] - 70 * z, p.f, t, 0.75 * z * cl(p.s / 4), 1, 0, 1);
    }
    if (m.roll && !p.on) shell_(tumble_(g, p.x, F0 - 440 * z, K.roll || 0), p.x, F0 - 440 * z + 630 * z * 0.72, z * 0.72, p.f);
    if (m.key === "open_" && !p.on) {
      const W = K.was,
        k = cl(p.s / 7);
      shell_(above_(g), W.x + rnd(-14, 14) * k, F0 + W.y, W.z, p.f, 0.05 * Math.sin(p.s * 2.4) * (1 + k), 26 * k * k);
      g.save();
      g.globalCompositeOperation = "lighter";
      g.fillStyle = `rgba(255,226,160,${0.85 * k})`;
      g.beginPath();
      g.ellipse(W.x, F0 + W.y - 800 * W.z, 420 * k * W.z, 34 * k * W.z, 0, 0, TAU);
      g.fill();
      g.restore();
    }
  },
  // ── the computer ──
  // far away and whole, it sometimes opens her itself
  play(p, o, a, c, d) {
    const K = p.k,
      D = Math.abs(o.x - p.x),
      m = c.cmd;
    // (what `think` knows by heart are sp1 and sp3 at their strongest: near him, any of the four, and more often the two it knows less. An empty shell is left from afar, never thrown there)
    if (m && m.s === 2 && (m.id === "sp1" || m.id === "sp3") && D < 720) m.id = pick(["sp1", "sp2", "sp2", "sp3", "sp4", "sp4"]);
    else if (m && m.id === "sp4" && D > 900) m.s = Math.min(m.s, 1);
    if (K.will > 0) {
      K.will -= d;
      if (D < 900 || p.st === "hit" || p.st === "block" || varvaraKit.form(p) === LAST_) K.will = 0;
      else {
        c.cmd = null;
        c.dir = 0;
        c.down = false;
        c.parry = true;
      }
    } else if (free(p) && !c.cmd && D > 1500 && p.hp > p.max * 0.4 && varvaraKit.form(p) < 1 && Math.random() < d * 0.12 * (level + 0.5))
      K.will = 1.2;
  },
  // facing her: he breaks the shell, or throws her behind it
  against(p, o, a, c, d) {
    const q = STAND.filter(q => q.decoy && q.own === p)[0];
    if (!q || !free(o) || c.cmd || level < 1) return;
    const D = (q.x - o.x) * o.f;
    if (D > 0 && D < o.c.mv.M.reach && Math.random() < d * 4) c.cmd = { id: pick(["M", "K"]), s: 0 };
    else if (Math.abs(p.x - o.x) < 700 && Math.random() < d * 3) c.cmd = { id: "throw", s: 0 };
  }
};
// the closed shell turned about its middle: what `shell_` puts is turned by a, round x, y
const tumble_ = (g, x, y, a) => (n, X, Y, z, an, al, f) => {
  const c = Math.cos(a),
    s = Math.sin(a),
    dx = X - x,
    dy = Y - y;
  extra_("varvara", g, n, x + dx * c - dy * s, y + dx * s + dy * c, z, an + a, al, f);
};
// ── the winter hall of the Seven Sisters: a stove of painted tiles, three frosted windows, a round rug ──
let hallT_ = null;
const hallPics_ = () => {
  if (hallT_) return hallT_;
  const r = R(4711),
    pic = (w, h, f) => {
      const c = mk(w, h);
      f(c.getContext("2d"), w, h);
      return tex(c);
    },
    // a flower of the stencil on the walls and the tiles
    bloom = (g, x, y, s, c) => {
      g.save();
      g.translate(x, y);
      g.scale(s, s);
      g.strokeStyle = g.fillStyle = c;
      g.lineWidth = 2.4;
      for (let i = 0; i < 8; i++) {
        g.save();
        g.rotate((i / 8) * TAU);
        g.beginPath();
        g.moveTo(0, -6);
        g.quadraticCurveTo(9, -20, 0, -32);
        g.quadraticCurveTo(-9, -20, 0, -6);
        i % 2 ? g.stroke() : g.fill();
        g.restore();
      }
      g.beginPath();
      g.arc(0, 0, 4.5, 0, TAU);
      g.fill();
      g.restore();
    };
  return (hallT_ = {
    night: pic(8, 512, (g, w, h) => {
      const q = g.createLinearGradient(0, 0, 0, h);
      q.addColorStop(0, "#0b1530");
      q.addColorStop(0.62, "#29487a");
      q.addColorStop(1, "#8db4d6");
      g.fillStyle = q;
      g.fillRect(0, 0, w, h);
    }),
    snow: pic(512, 512, (g, w, h) => {
      for (let i = 0; i < 150; i++) {
        const z = 1 + r() * r() * 5,
          x = r() * w,
          y = r() * h;
        g.fillStyle = `rgba(236,246,255,${0.35 + 0.6 * r()})`;
        for (const dx of [-w, 0, w])
          for (const dy of [-h, 0, h]) {
            g.beginPath();
            g.arc(x + dx, y + dy, z, 0, TAU);
            g.fill();
          }
      }
    }),
    // a bay of the wall: one window, open on the night (nothing is painted there)
    wall: pic(1024, 1024, (g, w, h) => {
      const q = g.createLinearGradient(0, 0, 0, h);
      q.addColorStop(0, "#06141c");
      q.addColorStop(0.45, "#12323b");
      q.addColorStop(1, "#1d4a50");
      g.fillStyle = q;
      g.fillRect(0, 0, w, h);
      for (let j = 0; j < 9; j++)
        for (let i = 0; i < 9; i++) bloom(g, 57 + i * 114 + (j % 2 ? 57 : 0), 60 + j * 84, 0.72, "rgba(214,176,96,.17)");
      // the panel of wood below
      g.fillStyle = "#2b1712";
      g.fillRect(0, 780, w, 244);
      for (let i = 0; i < 8; i++) {
        const x = i * 128,
          k = g.createLinearGradient(x, 0, x + 128, 0);
        k.addColorStop(0, "#1b0d0a");
        k.addColorStop(0.12, "#5a3020");
        k.addColorStop(0.9, "#3d2016");
        k.addColorStop(1, "#160a08");
        g.fillStyle = k;
        g.fillRect(x + 6, 806, 116, 200);
        g.strokeStyle = "rgba(232,176,92,.4)";
        g.lineWidth = 2;
        g.strokeRect(x + 20, 824, 88, 160);
        bloom(g, x + 64, 904, 1, "rgba(220,96,52,.55)");
      }
      g.fillStyle = "#c08a3c";
      g.fillRect(0, 776, w, 7);
      g.fillStyle = "rgba(0,0,0,.4)";
      g.fillRect(0, 783, w, 14);
      // the frieze above
      g.fillStyle = "#4b1613";
      g.fillRect(0, 26, w, 74);
      g.fillStyle = "#c08a3c";
      g.fillRect(0, 22, w, 5);
      g.fillRect(0, 100, w, 5);
      for (let i = 0; i < 16; i++) bloom(g, 32 + i * 64, 63, 0.82, i % 2 ? "rgba(240,190,96,.8)" : "rgba(228,90,56,.85)");
      // the window
      const arch = d => {
        g.beginPath();
        g.moveTo(352 - d, 690 + d);
        g.lineTo(352 - d, 330);
        g.arc(512, 330, 160 + d, Math.PI, 0);
        g.lineTo(672 + d, 690 + d);
        g.closePath();
      };
      arch(46);
      g.fillStyle = "#3a1d15";
      g.fill();
      arch(34);
      g.strokeStyle = "#d29c4a";
      g.lineWidth = 5;
      g.stroke();
      for (let i = 0; i < 9; i++) {
        const a = Math.PI + (i / 8) * Math.PI;
        bloom(g, 512 + Math.cos(a) * 183, 330 + Math.sin(a) * 183, 0.42, "rgba(240,190,96,.9)");
      }
      g.globalCompositeOperation = "destination-out";
      arch(0);
      g.fill();
      g.globalCompositeOperation = "source-over";
      // frost grown from the edges of the panes, then the bars
      g.save();
      arch(0);
      g.clip();
      g.strokeStyle = "rgba(226,242,255,.6)";
      for (let i = 0; i < 90; i++) {
        const side = r();
        let x = side < 0.33 ? 352 : side < 0.66 ? 672 : 352 + r() * 320,
          y = side < 0.66 ? 330 + r() * 360 : 690,
          a = side < 0.33 ? rnd(-1, 0.3) : side < 0.66 ? Math.PI + rnd(-0.3, 1) : -Math.PI / 2 + rnd(-0.6, 0.6);
        g.lineWidth = 1 + r() * 2;
        g.beginPath();
        g.moveTo(x, y);
        for (let j = 0; j < 5; j++) {
          a += rnd(-0.35, 0.35);
          x += Math.cos(a) * 18;
          y += Math.sin(a) * 18;
          g.lineTo(x, y);
          g.moveTo(x - 9 * Math.cos(a + 0.9), y - 9 * Math.sin(a + 0.9));
          g.lineTo(x, y);
        }
        g.stroke();
      }
      const f = g.createLinearGradient(0, 480, 0, 690);
      f.addColorStop(0, "rgba(220,238,255,0)");
      f.addColorStop(1, "rgba(226,242,255,.75)");
      g.fillStyle = f;
      g.fillRect(352, 480, 320, 210);
      g.restore();
      g.fillStyle = "#2a130e";
      g.fillRect(505, 172, 14, 518);
      for (const y of [330, 450, 570]) g.fillRect(352, y - 5, 320, 10);
      g.fillStyle = "#6d3b26";
      g.fillRect(292, 700, 440, 24);
      g.fillStyle = "#e8f3fb";
      g.beginPath();
      g.ellipse(512, 692, 158, 11, 0, Math.PI, 0);
      g.fill();
      // a pillar between two windows
      for (const x of [-46, w - 46]) {
        const k = g.createLinearGradient(x, 0, x + 92, 0);
        k.addColorStop(0, "#120705");
        k.addColorStop(0.35, "#83311f");
        k.addColorStop(1, "#1d0b08");
        g.fillStyle = k;
        g.fillRect(x, 105, 92, 680);
        g.fillStyle = "#c08a3c";
        for (const y of [105, 140, 430, 470, 750]) g.fillRect(x - 4, y, 100, 7);
      }
    }),
    // the stove: white tiles painted in blue, a cornice, the fire behind its little door
    stove: pic(640, 1024, (g, w, h) => {
      const tile = (x, y, a, b, n) => {
        const q = g.createLinearGradient(x, y, x + a, y + b);
        q.addColorStop(0, "#fbf7ea");
        q.addColorStop(1, "#c9d3d8");
        g.fillStyle = q;
        g.fillRect(x + 2, y + 2, a - 4, b - 4);
        g.strokeStyle = "#2c5b9c";
        g.lineWidth = 3;
        g.strokeRect(x + 9, y + 9, a - 18, b - 18);
        if (n % 3) bloom(g, x + a / 2, y + b / 2, Math.min(a, b) / 92, n % 3 === 1 ? "#23539a" : "#b8452c");
        else {
          // a bird on its branch
          g.save();
          g.translate(x + a / 2, y + b / 2);
          g.scale(a / 100, b / 100);
          g.fillStyle = "#23539a";
          g.beginPath();
          g.ellipse(-2, 0, 20, 11, -0.35, 0, TAU);
          g.arc(18, -13, 7, 0, TAU);
          g.fill();
          g.beginPath();
          g.moveTo(-14, 4);
          g.quadraticCurveTo(-36, 0, -34, 22);
          g.quadraticCurveTo(-24, 12, -8, 10);
          g.fill();
          g.strokeStyle = "#c8902e";
          g.beginPath();
          g.moveTo(-34, 30);
          g.quadraticCurveTo(0, 18, 36, 28);
          g.stroke();
          g.restore();
        }
      };
      g.fillStyle = "#24384c";
      g.fillRect(60, 60, 520, 950);
      g.fillRect(20, 560, 600, 460);
      let n = 1;
      for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) tile(70 + i * 100, 130 + j * 100, 100, 100, n++ * 2 + j);
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 6; i++) if (!(i > 1 && i < 4 && j > 0 && j < 3)) tile(20 + i * 100, 600 + j * 100, 100, 100, n++ * 2 + j);
      for (const [x, y, a, b] of [
        [36, 60, 568, 34],
        [52, 94, 536, 26],
        [4, 548, 632, 26],
        [14, 574, 612, 22],
        [0, 1000, 640, 24]
      ]) {
        const q = g.createLinearGradient(0, y, 0, y + b);
        q.addColorStop(0, "#fffbe9");
        q.addColorStop(0.5, "#5f8fc4");
        q.addColorStop(1, "#1d3b66");
        g.fillStyle = q;
        g.fillRect(x, y, a, b);
      }
      g.fillStyle = "#fffbe9";
      for (let i = 0; i < 12; i++) {
        g.beginPath();
        g.arc(60 + i * 47, 58, 22, Math.PI, 0);
        g.fill();
      }
      // the mouth of the fire
      g.fillStyle = "#1a0d0a";
      g.beginPath();
      g.moveTo(228, 896);
      g.lineTo(228, 780);
      g.arc(320, 780, 92, Math.PI, 0);
      g.lineTo(412, 896);
      g.fill();
      const f = g.createRadialGradient(320, 880, 8, 320, 850, 130);
      f.addColorStop(0, "#fff0b0");
      f.addColorStop(0.35, "#ff9a34");
      f.addColorStop(1, "rgba(150,30,10,0)");
      g.fillStyle = f;
      g.beginPath();
      g.moveTo(240, 892);
      g.lineTo(240, 782);
      g.arc(320, 782, 80, Math.PI, 0);
      g.lineTo(400, 892);
      g.fill();
      g.strokeStyle = "#c08a3c";
      g.lineWidth = 9;
      g.beginPath();
      g.moveTo(228, 898);
      g.lineTo(228, 780);
      g.arc(320, 780, 92, Math.PI, 0);
      g.lineTo(412, 898);
      g.closePath();
      g.stroke();
      g.lineWidth = 6;
      for (const x of [275, 320, 365]) {
        g.beginPath();
        g.moveTo(x, 706 + Math.abs(x - 320) * 0.3);
        g.lineTo(x, 896);
        g.stroke();
      }
    }),
    // a crown of candles hung from the beams
    crown: pic(768, 512, (g, w, h) => {
      g.strokeStyle = "#8a6128";
      g.lineWidth = 5;
      for (const x of [150, 384, 618]) {
        g.beginPath();
        g.moveTo(384, 0);
        g.lineTo(x, 330);
        g.stroke();
      }
      g.lineWidth = 26;
      g.strokeStyle = "#3b2010";
      g.beginPath();
      g.ellipse(384, 340, 290, 52, 0, 0, TAU);
      g.stroke();
      g.lineWidth = 7;
      g.strokeStyle = "#d8a24c";
      g.beginPath();
      g.ellipse(384, 334, 290, 52, 0, 0, TAU);
      g.stroke();
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * TAU + 0.2,
          x = 384 + Math.cos(a) * 290,
          y = 334 + Math.sin(a) * 52;
        g.fillStyle = "#f6ead0";
        g.fillRect(x - 9, y - 66, 18, 62);
        const f = g.createRadialGradient(x, y - 88, 2, x, y - 88, 52);
        f.addColorStop(0, "rgba(255,244,200,1)");
        f.addColorStop(0.25, "rgba(255,190,90,.8)");
        f.addColorStop(1, "rgba(255,140,50,0)");
        g.fillStyle = f;
        g.fillRect(x - 54, y - 142, 108, 108);
      }
    }),
    floor: pic(1024, 256, (g, w, h) => {
      const q = g.createLinearGradient(0, 0, 0, h);
      q.addColorStop(0, "#1c0e0b");
      q.addColorStop(0.2, "#4a2a1b");
      q.addColorStop(1, "#1d0f0b");
      g.fillStyle = q;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = "rgba(10,4,3,.7)";
      g.lineWidth = 3;
      for (let i = -16; i < 34; i++) {
        g.beginPath();
        g.moveTo(512 + (i - 8) * 64, 0);
        g.lineTo(512 + (i - 8) * 150, h);
        g.stroke();
      }
      g.fillStyle = "rgba(255,190,110,.09)";
      for (let i = 0; i < 26; i++) g.fillRect(r() * w, r() * h, 60 + r() * 120, 3);
    }),
    // the rug under the dance: rings of colour, seen from the side
    rug: pic(1024, 128, (g, w, h) => {
      const C = ["#3a0f12", "#c23a26", "#e0a448", "#17363e", "#c23a26", "#e8d6a8", "#5a1416", "#e0a448", "#a92a1e"];
      C.forEach((c, i) => {
        g.fillStyle = c;
        g.beginPath();
        g.ellipse(512, 64, 510 - i * 54, 63 - i * 6.6, 0, 0, TAU);
        g.fill();
      });
      for (let i = 0; i < 44; i++) {
        const a = (i / 44) * TAU;
        bloom(g, 512 + Math.cos(a) * 372, 64 + Math.sin(a) * 45, 0.3, "#f6e3b4");
      }
    }),
    // a shaft of light, narrow above, wide below, soft at its edges
    lamp: pic(256, 512, (g, w, h) => {
      for (let y = 0; y < h; y += 2) {
        const e = 34 + 90 * (y / h),
          q = g.createLinearGradient(128 - e, 0, 128 + e, 0),
          a = 0.28 + 0.5 * (y / h);
        q.addColorStop(0, "rgba(255,214,140,0)");
        q.addColorStop(0.3, `rgba(255,222,160,${0.6 * a})`);
        q.addColorStop(0.5, `rgba(255,238,204,${a})`);
        q.addColorStop(0.7, `rgba(255,222,160,${0.6 * a})`);
        q.addColorStop(1, "rgba(255,214,140,0)");
        g.fillStyle = q;
        g.fillRect(0, y, w, 2);
      }
    }),
    glow: pic(256, 256, (g, w) => {
      const f = g.createRadialGradient(128, 128, 0, 128, 128, 128);
      f.addColorStop(0, "rgba(255,170,80,.75)");
      f.addColorStop(0.4, "rgba(255,130,50,.26)");
      f.addColorStop(1, "rgba(255,110,40,0)");
      g.fillStyle = f;
      g.fillRect(0, 0, w, w);
    })
  });
};
const hallStage_ = (W, H, gy, t, al, par, view) => {
  const T = hallPics_(),
    c = scene_ || {},
    o = { al, far: 0.001 },
    v = view[0],
    // the place of a thing in the hall: it is a room behind them, it slides a little less than they do
    X = x => (x - (c.x || 0)) * v * 0.86 + view[0] * (c.x || 0) + view[2],
    Y = y => view[4] * (F0 - 60 - y) + view[5],
    dark = 1 - 0.72 * (c.dark || 0);
  draw(T.night, [W / 8, 0, 0, 0, H / 512, 0], 8, 512, 0, o);
  for (const [k, z, s] of [
    [0.7, 1.7, 30],
    [1, 2.6, 62]
  ]) {
    const w = 512 * z * v * 1.6,
      dx = (par * k * 0.4 + 40 * Math.sin(t * 0.5 * k)) % w,
      dy = (t * s * v * 6) % w;
    for (let x = dx - w; x < W; x += w)
      for (let y = dy - w; y < H; y += w) draw(T.snow, [w / 512, 0, x, 0, w / 512, y], 512, 512, 0, { al: al * 0.9, far: 0.001 });
  }
  const bay = 2350,
    q = (bay * v * 0.86) / 1024,
    h = (bay * 1.04 * v) / 1024;
  for (let i = -3; i < 4; i++) {
    const x = X((c.x || 0) + (i - 0.5) * bay);
    if (x < W && x + bay * v > 0) draw(T.wall, [q * 1.002, 0, x, 0, h, Y(0) - 1024 * h], 1024, 1024, 0, o);
  }
  // above the wall, the dark of the roof
  const top = Y(0) - 1024 * h;
  if (top > 0) draw(X_dark_(), [W / 4, 0, 0, 0, (top + 2) / 4, 0], 4, 4, 0, o);
  const sx = X((c.x || 0) + bay * 0.5 * (c.side || 1)),
    z = (2050 * v) / 1024;
  draw(T.stove, [z, 0, sx - 320 * z, 0, z, Y(-20) - 1024 * z], 640, 1024, 0, o);
  const w = 1400 * v * (1 + 0.05 * Math.sin(t * 11) + 0.04 * Math.sin(t * 17.3));
  draw(T.glow, [w / 256, 0, sx - w / 2, 0, w / 256, Y(300) - w / 2], 256, 256, 0, { al: al * (0.75 + 0.12 * Math.sin(t * 9)), far: 0.001 });
  const k = (1500 * v) / 768;
  draw(T.crown, mul(tr(X(c.x || 0), Y(2650)), mul(ro(0.02 * Math.sin(t * 1.1)), [k, 0, -384 * k, 0, k, 0])), 768, 512, 0, {
    al: al * dark,
    far: 0.001
  });
  const f = (3000 * v) / 1024,
    fy = Y(4);
  for (let i = -2; i < 3; i++)
    draw(T.floor, [f * 1.002, 0, X(c.x || 0) + (i - 0.5) * 3000 * v, 0, Math.max(0.2, (H - fy + 4) / 256), fy], 1024, 256, 0, o);
  const g = (2900 * v) / 1024;
  draw(T.rug, [g, 0, view[0] * (c.x || 0) + view[2] - 512 * g, 0, g * 0.9, gy - 52 * g], 1024, 128, 0, o);
  if (c.dark) draw(X_dark_(), [W / 4, 0, 0, 0, H / 4, 0], 4, 4, 0, { al: al * 0.66 * c.dark, far: 0.001 });
  for (const s of c.ring || []) if (s.back) sisterDraw_(view, s, t);
  c.upright = H > W;
};
const X_dark_ = () => X.dark;
// ── her sisters: her own drawing, each with a body of her own, at her size ──
const sisters_ = [];
// s: { i, z its size, x, y, f, anim, s the image of it, al, lit }
const sisterDraw_ = (view, s, t, wh = 0) => {
  const F = CH.varvara,
    L = looks.varvara;
  if (!L || !s.anim || s.al < 0.02) return;
  if (!sisters_[s.i] || sisters_[s.i].sides !== L) sisters_[s.i] = makeBody(L);
  const o = sisters_[s.i],
    Q = evalAnim(s.anim, s.s, { ...FULL }),
    z = s.z,
    dt = cl(t - (o.tt || 0), 1e-4, 0.05);
  o.tt = t;
  Q.Lx -= Q.x;
  Q.Rx -= Q.x;
  Q.x = 0;
  const b = face(o, Q.v, Q.flip).fk(Q, t, F),
    dx = o.px === undefined ? 0 : cl(s.x - o.px, -120, 120);
  o.px = s.x;
  setBones(o, b, F);
  simBody(o, b, t, dt, 0.6, (-dx * s.f) / z, 0, 1480 - s.y / z);
  skinBody(o);
  drawBody(
    { look: o.look, order: o.order, flip: o.flip, vb: o.vb, out: o.out },
    mul(view, [-s.f * z, 0, s.x + s.f * 555 * z, 0, z, F0 * (1 - z) + s.y]),
    s.al,
    wh === 1
      ? [0.02, 0.01, 0.05, 1]
      : wh
        ? [1, 0.77, 0.36, 1]
        : s.lit
          ? [0, 0, 0, 0]
          : [0.05, 0.04, 0.13, lerp(s.row ? 0.12 : s.back ? 0.42 : 0, 0.66, scene_ ? scene_.dark || 0 : 0)]
  );
};
// ── her staged moves ──
// a bird that crosses the scene: from a to b in the images t0..t1, along a curve
const flight_ = (g, t, t0, t1, a, b, up, z) => {
  if (t < t0 || t > t1) return null;
  const u = (t - t0) / (t1 - t0),
    x = lerp(a[0], b[0], u),
    y = lerp(a[1], b[1], u) - up * Math.sin(u * Math.PI),
    f = b[0] >= a[0] ? 1 : -1,
    an = Math.atan2(b[1] - a[1] - up * Math.PI * Math.cos(u * Math.PI), Math.abs(b[0] - a[0]) || 1);
  birdDraw_(g, x, y, f, t / 14, z, 1, cl(an, -1.4, 1.4) * f);
  birdTrail_(x, y, f, z);
  return [x, y];
};
// a ring of her skirt, loose: turning on itself, tilted by a
const loose_ = (g, x, y, z, t, a = 0, al = 1) => extra_("varvara", g, Math.floor(t * 0.7) % 2 ? "ring" : "ringB", x, y, z, a, al);
const PASSES_ = [16, 28, 39, 49],
  SKITTLES_ = [24, 46],
  KNOCKS_ = [30, 44, 58];
// when each of the seven strikes; then the last one again
const SEVEN_ = [112, 132, 150, 166, 180, 192, 204],
  LASTLY_ = 312,
  LEAP_ = 26, // how long the last one is in the air
  HOME_ = 344,
  SIZES_ = [1, 0.86, 0.74, 0.63, 0.53, 0.44, 0.36],
  STEPS_ = ["", "M", "fH", "cM", "H", "K", "jS"];
// how far from him the i-th of the row stands, at size 1: her own skirt, a gap, the skirts of all the smaller ones
const rowAt_ = i => {
  let x = 900;
  for (let j = 5; j > i; j--) x += 800 * SIZES_[j] + 80;
  return x + 400 * SIZES_[i];
};
// the light on the last one: it comes down from the roof, and lies on the rug at her feet
const lampOn_ = (view, s, k) => {
  const T = hallPics_(),
    w = 620,
    h = 3400;
  gl.blendFunc(gl.ONE, gl.ONE);
  draw(T.lamp, mul(view, [w / 256, 0, s.x - w / 2, 0, h / 512, F0 - h + 20]), 256, 512, 0, { al: 0.5 * k, far: 0.001 });
  draw(T.glow, mul(view, [900 / 256, 0, s.x - 450, 0, 150 / 256, F0 - 70]), 256, 256, 0, { al: 0.9 * k, far: 0.001 });
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
};
// where the shell of `skittles` is at image t: through him and out, back from there, back again, then one great bounce.
// (Told by the time alone: the rules need it on images that nobody draws)
const bounce_ = (p, t) => {
  const X = scene_.x,
    f = scene_.f0,
    y = F0 - 440 * p.c.size;
  if (t < 12) return [X + f * lerp(-100, 1500, t / 12), y];
  if (t < 36) return [X + f * lerp(1500, -1500, sm01(0, 1, (t - 12) / 24) * 0.4 + ((t - 12) / 24) * 0.6), y];
  if (t < 56) return [X + f * lerp(-1500, 700, (t - 36) / 20), y];
  const u = cl((t - 56) / 22);
  return [X + f * lerp(700, -200, u), y - 1900 * Math.sin((u * Math.PI) / 2)];
};
const varvaraScenes = {
  // the throw: he is turned on the lathe, held by the collar, and her chisel takes its curls; then one palm sends him off
  throw: {
    len: 88,
    steps: o =>
      steps_(
        [
          0,
          (p, v) => {
            act(p, "lathe_", 3);
            act(v, "held", 2);
            v.f = -p.f;
            scene_.x0 = v.x;
            look_("mid", 780, 1800, 9);
            SND.wood(1);
          }
        ],
        [12, () => SND.lathe(1.2, 0.75)],
        ...[18, 24, 30, 36, 41].map((t, i) => [
          t,
          (p, v, k) => {
            k(o.dmg * 0.1);
            const x = v.x - p.f * 130,
              y = F0 + v.y - 720 * p.c.size;
            sparks_(x, y, 12, 1700, LEAF_, { up: 300 });
            flung_("shaving", x, y, -p.f * rnd(300, 1100), -rnd(700, 1500), 0.75, 0.9);
            flecks_(x, y, 5, 1100);
            shk = Math.max(shk, 5 + i);
            if (i === 2) SND.lathe(1.5, 0.5);
          }
        ]),
        [
          50,
          (p, v, k) => {
            k(o.dmg * 0.5);
            act(v, "fly", 2);
            v.f = -p.f;
            v.vx = p.f * 1750;
            v.vy = -1000;
            SND.fist(1.3);
            SND.wood(1.4, 0.6);
            curls_(v.x, F0 + v.y - 700, 6, 900);
            star_(v.x, F0 + v.y - 760, 460, p.c.glow);
            shk = Math.max(shk, 16);
            hs = 6;
            look_("mid", 820, 2300, 9);
          }
        ],
        [74, () => {}]
      ),
    each(p, v, t) {
      if (t >= 50) return;
      const e = sm01(0, 10, t),
        a = Math.pow(Math.max(0, t - 9), 1.75) * 0.045;
      v.x = lerp(scene_.x0, p.x + p.f * 470 * p.c.size, e);
      v.y = -190 * e * p.c.size;
      if (t > 9) v.f = -p.f * (Math.cos(a) < 0 ? -1 : 1);
    }
  },
  // the bird, stronger: it goes through him four times, takes him up, and falls on him alight
  firebird: {
    len: 142,
    beats: [98],
    k: 1.5,
    steps: () =>
      steps_(
        [
          0,
          (p, v, k) => {
            k(20);
            stage_("speed", VERM_);
            v.f = -p.f;
            v.y = -60;
            act(v, "fly", 2);
            act(p, "call_", 6);
            scene_.x = v.x;
            look_("mid", 900, 2300, 10);
            SND.toybox(0, 1.4);
          }
        ],
        ...PASSES_.map((t, i) => [
          t,
          (p, v, k) => {
            const y = F0 + v.y - 720;
            k(9);
            act(v, i % 2 ? "hitL" : "hitH", 1);
            v.f = (i % 2 ? 1 : -1) * scene_.f0;
            hs = 3;
            shk = Math.max(shk, 9 + 2 * i);
            star_(v.x, y, 360, p.c.glow, i % 2 ? Math.PI : 0);
            line_(v.x, y, (i % 2 ? -0.35 : 0.35) * p.f, 1.2, LEAF_, 0.3);
            flecks_(v.x, y, 8, 1500);
            SND.toybox(i + 1, 1.5);
            SND.swish(1);
          }
        ]),
        [
          58,
          (p, v) => {
            stage_("void");
            act(v, "stun", 5);
            look_("mid", 1180, 3100, 6);
            SND.wind();
          }
        ],
        [76, () => (slow_(0.25, 0.45), SND.slowIn())],
        [90, p => act(p, "send_", 5)],
        [
          98,
          (p, v, k) => {
            k(54);
            stage_("burst", VERM_);
            v.f = -p.f;
            v.y = 0;
            act(v, "fall", 1);
            v.s = 5;
            crash_(p, v.x, F0 - 260, 1.2, { n: 7, hs: 13 });
            fxBoom(v.x, F0 - 200, 0.9, "255,130,50");
            quake(p, (v.x - p.x) * p.f, 30);
            embers_(v.x, F0 - 200, 46, "255,160,70", { w: 700, h: 500 });
            flecks_(v.x, F0 - 160, 40, 3000, { up: 900 });
            SND.fire(1.6);
            SND.toybox(7, 2);
            look_("mid", 700, 2300, 12);
          }
        ],
        [122, () => stage_("burst", VERM_, 0)]
      ),
    each(p, v, t) {
      if (t < 98) {
        v.x = scene_.x;
        v.y = -60 - 620 * sm01(4, 60, t) - 26 * Math.sin(t * 0.12);
      }
    },
    over(g, p, v, t) {
      const f = scene_.f0,
        X = scene_.x,
        Y = u => F0 - 780 - 620 * sm01(4, 60, u);
      let side = 1;
      PASSES_.forEach((T, i) => {
        const A = [X - f * side * (i ? 900 : 200), Y(T) + (i % 2 ? -260 : 200)],
          B = [X + f * side * 900, Y(T) + (i % 2 ? 260 : -200)];
        flight_(g, t, i ? T - 6 : 0, T + 6, A, B, 0, 1.1 + 0.08 * i);
        side = -side;
      });
      // up out of sight, then straight down, alight
      if (t > 55 && t < 78) flight_(g, t, 55, 78, [X - f * 900, F0 - 900], [X - f * 80, F0 - 3300], 0, 1.4);
      if (t > 82 && t < 98) {
        const u = (t - 82) / 16,
          y = lerp(F0 - 3500, F0 - 700, u * u);
        for (let i = 0; i < 4; i++)
          P_("flame", X + rnd(-150, 150), y - rnd(0, 380), 0.34, rnd(260, 420), 60, {
            vy: -900,
            rgb: i % 2 ? VERM_ : LEAF_,
            ro: rnd(0, 6),
            al: 0.8
          });
        birdDraw_(g, X, y, f, t / 9, 1.8, 1, 1.35 * f);
      }
      if (t > 104 && t < 136) flight_(g, t, 104, 136, [X, F0 - 300], [p.x, F0 - 860 * p.c.size], 700, 0.8);
    }
  },
  // the spindle, stronger: the rings leave her skirt, take him in the air one above the other, and she comes up through them
  rings: {
    len: 130,
    beats: [90],
    k: 1.5,
    steps: () =>
      steps_(
        [
          0,
          (p, v, k) => {
            k(20);
            stage_("void");
            v.f = -p.f;
            act(v, "fly", 2);
            act(p, "whirl_", 3);
            scene_.x = v.x;
            scene_.y = Math.min(v.y, -120);
            look_("mid", 1000, 2300, 10);
            SND.lathe(1.4, 1);
          }
        ],
        ...[22, 34, 46].map((t, i) => [
          t,
          (p, v, k) => {
            const y = F0 + v.y - 420 - 330 * i;
            k(12);
            act(v, "held", 2);
            hs = 4;
            shk = Math.max(shk, 10 + 3 * i);
            SND.wood(1.5, 0.7 + 0.16 * i);
            SND.toybox(i * 2, 1.4);
            ring(v.x, y, 520, LEAF_, 0.35, 0.3);
            sparks_(v.x, y, 18, 2100, LEAF_, { up: 120 });
            flecks_(v.x, y, 8, 1500);
          }
        ]),
        [
          62,
          (p, v, k) => {
            k(9);
            act(v, "hitC", 2);
            SND.lathe(1.8, 0.5);
            slow_(0.35, 0.45);
            look_("mid", 1000, 2900, 7);
          }
        ],
        cut_(90, "cH", {
          dmg: 52,
          lead: 11,
          hs: 13,
          shk: 26,
          big: 1,
          v: "fly",
          d: 460,
          fx(p, v, x, y) {
            scene_.off = 1;
            stage_("burst", VERM_);
            crash_(p, x, y, 1.2, { n: 7 });
            for (let i = 0; i < 3; i++)
              flung_(
                i % 2 ? "ring" : "ringB",
                v.x,
                F0 + v.y - 420 - 330 * i,
                (i - 1) * 1700 + rnd(-300, 300),
                -rnd(1300, 2300),
                1,
                1.1,
                rnd(-9, 9)
              );
            curls_(x, y, 9, 1500, 1500);
            flecks_(x, y, 40, 3000);
            v.vy = -1900;
            v.vx = p.f * 800;
            look_("mid", 1050, 2800, 12);
          }
        }),
        [112, () => stage_("burst", VERM_, 0)]
      ),
    each(p, v, t) {
      if (t < 90) {
        v.x = scene_.x;
        v.y = scene_.y + (-460 - scene_.y) * sm01(0, 30, t) - 24 * Math.sin(t * 0.14);
      }
    },
    over(g, p, v, t) {
      if (scene_.off) return;
      for (let i = 0; i < 3; i++) {
        const T = 22 + i * 12;
        if (t < T - 14) continue;
        const u = sm01(T - 14, T, t),
          tight = 1 - 0.28 * sm01(56, 64, t) + 0.03 * Math.sin(t * 0.9 + i),
          y = F0 + v.y - 420 - 330 * i;
        loose_(
          g,
          lerp(p.x, v.x, u),
          lerp(F0 - 300 - 170 * i, y, u) - 260 * Math.sin(u * Math.PI),
          lerp(0.7, 1.25, u) * tight,
          t + i,
          0.08 * Math.sin(t * 0.3 + i * 2)
        );
      }
    }
  },
  // the tumbler, stronger: she goes through him like a ball through skittles, comes back, bounces, opens in the sky and falls out of it
  skittles: {
    len: 134,
    beats: [96],
    k: 1.5,
    steps: () =>
      steps_(
        [
          0,
          (p, v, k) => {
            k(20);
            stage_("speed", LEAF_);
            v.f = -p.f;
            p.on = false;
            act(p, "stand", 1);
            scene_.x = v.x;
            scene_.lift = 0;
            act(v, "fly", 1);
            look_("mid", 900, 2300, 10);
            SND.wood(1.6, 0.6);
            crash_(p, v.x, F0 - 600, 0.5, { n: 3, hs: 5 });
          }
        ],
        ...SKITTLES_.map((t, i) => [
          t,
          (p, v, k) => {
            k(14);
            scene_.lift = t;
            act(v, i ? "hitH" : "fly", 1);
            v.f = i ? -p.f : p.f;
            hs = 5;
            shk = Math.max(shk, 15);
            SND.wood(1.8, 0.7 + 0.2 * i);
            SND.fist(1.1);
            star_(v.x, F0 + v.y - 420, 420, p.c.glow, i ? 0 : Math.PI);
            flecks_(v.x, F0 + v.y - 400, 14, 1900);
          }
        ]),
        [62, () => (stage_("void"), look_("mid", 1500, 3500, 7), SND.swish(1.3))],
        [
          78,
          (p, v) => {
            // it opens up there
            const [x, y] = bounce_(p, 78);
            SND.opens(1.4);
            slow_(0.3, 0.4);
            scene_.open = 1;
            for (const [n, s] of [
              ["shellTop", -1],
              ["shellBottom", 1]
            ])
              half_(p, n, x, y + 700 * p.c.size, p.c.size, { vx: s * p.f * 1250, vy: -700, w: s * 5, life: 1.2 });
            P_("burst", x, y, 0.5, 300, 1300, { rgb: LEAF_, e: 0.3 });
            curls_(x, y, 8, 1500);
            p.on = true;
            p.y = y - F0 + 640 * p.c.size;
            act(p, "jS", 1);
            jumpTo(p, 9);
          }
        ],
        [
          96,
          (p, v, k) => {
            k(54);
            p.y = 0;
            p.x = v.x - p.f * 260;
            v.y = 0;
            act(v, "fall", 1);
            v.s = 5;
            act(p, "heavy", 2);
            stage_("burst", LEAF_);
            crash_(p, v.x, F0 - 220, 1.25, { n: 7, hs: 13 });
            quake(p, 200, 34);
            P_("crack", v.x, F0 + 10, 2.4, 260, 700, { add: 0, fade: 4, back: 1, asp: 2.6 });
            flecks_(v.x, F0 - 120, 44, 3200, { up: 1000 });
            SND.wood(2, 0.5);
            look_("mid", 640, 2100, 12);
          }
        ],
        [118, () => stage_("burst", LEAF_, 0)]
      ),
    each(p, v, t) {
      if (t < 96) {
        v.x = scene_.x;
        const L = Math.max(0, t - (scene_.lift || 0)),
          T = scene_.lift === SKITTLES_[1] ? 50 : 22;
        v.y = -20 - (scene_.lift === SKITTLES_[1] ? 420 : 300) * Math.sin(cl(L / T) * Math.PI);
      }
      if (t >= 78 && t < 96) {
        const u = (t - 78) / 18;
        p.x = lerp(scene_.x - p.f * 420, v.x - p.f * 260, u);
        p.y = lerp(bounce_(p, 78)[1] - F0 + 640 * p.c.size, -40, u * u);
      }
    },
    over(g, p, v, t) {
      if (scene_.open) return;
      const f = scene_.f0,
        z = 0.72 * p.c.size,
        X = scene_.x,
        [x, y] = bounce_(p, t),
        a = (x - X) / (430 * p.c.size) + (t > 56 ? t * 0.3 : 0);
      shell_(tumble_(g, x, y, a), x, y + 630 * z, z, f);
      if (t < 56 && Math.random() < 0.7) spk(x, F0, 4, 700, "dust", 200);
    }
  },
  // the empty shell, stronger: it closes on him. She knocks, listens, and opens it her own way
  nested: {
    len: 146,
    beats: [104],
    k: 1.5,
    steps: (o, p) =>
      steps_(
        [
          0,
          (p, v, k) => {
            k(16);
            stage_("void");
            v.f = -p.f;
            v.y = 0;
            act(v, "crouch", 3);
            act(p, "call_", 5);
            scene_.x = v.x;
            scene_.z = 1.08 * Math.max(0.95, (v.c.tall || 1420) / 1330);
            scene_.hit = -99;
            look_("mid", 860, 2500, 10);
            SND.opens(1);
          }
        ],
        [
          12,
          (p, v, k) => {
            k(12);
            v.on = false;
            v.ts = 9;
            v.tk = 0;
            scene_.shut = 1;
            quake(p, (v.x - p.x) * p.f, 22);
            SND.wood(2, 0.45);
            smoke_(v.x, F0 - 20, 10, 1500, { flat: 1, s: 130 });
            flecks_(v.x, F0 - 800 * scene_.z, 12, 1300);
          }
        ],
        ...KNOCKS_.map((t, i) =>
          cut_(t, "L", {
            // (at the wood, not at him)
            dmg: 12,
            lead: 6,
            d: 300 + m_(p, "L").reach * 0.7,
            v: 0,
            hs: 3,
            shk: 9 + 3 * i,
            fx(p, v) {
              const x = v.x - p.f * 300 * scene_.z;
              scene_.hit = scene_.t;
              scene_.amp = 0.1 + 0.05 * i;
              v.flash = 0;
              SND.wood(1.6, 0.9 - 0.12 * i);
              ring(x, F0 - 800, 360 + 120 * i, LEAF_, 0.35);
              flecks_(x, F0 - 800, 8 + 4 * i, 1500);
            }
          })
        ),
        // she listens
        [
          70,
          p => {
            act(p, "listen_", 9);
            look_("mid", 900, 1750, 5);
            SND.wind();
          }
        ],
        [84, () => (SND.wood(0.5, 1.5), (scene_.hit = 84), (scene_.amp = 0.03))],
        [90, () => slow_(0.2, 0.5)],
        cut_(104, "H", {
          dmg: 54,
          lead: 12,
          hs: 14,
          shk: 28,
          big: 1,
          v: 0,
          fx(p, v) {
            const z = scene_.z;
            v.on = true;
            v.ts = 0;
            v.tk = 1;
            scene_.gone = 1;
            stage_("burst", LEAF_);
            crash_(p, v.x, F0 - 780, 1.3, { n: 7 });
            half_(p, "shellTop", v.x, F0, z, { vx: p.f * 900, vy: -2300, w: p.f * 9, life: 1.1 });
            half_(p, "shellBottom", v.x, F0, z, { vx: -p.f * 300, vy: -500, w: -p.f * 2.4, life: 1.1 });
            curls_(v.x, F0 - 700, 10, 1700, 1500);
            flecks_(v.x, F0 - 700, 50, 3300);
            SND.wood(2, 0.5);
            SND.crack(1.5);
            act(v, "fly", 1);
            v.y = -60;
            v.vy = -1500;
            v.vx = p.f * 1400;
            look_("mid", 900, 2700, 12);
          }
        }),
        [128, () => stage_("burst", LEAF_, 0)]
      ),
    each(p, v, t) {
      if (t < 104) v.x = scene_.x;
    },
    over(g, p, v, t) {
      if (scene_.gone) return;
      const z = scene_.z,
        X = scene_.x,
        f = scene_.f0,
        put = above_(g);
      if (!scene_.shut) {
        // the bell of wood slides under him, the head comes down over it
        const u = sm01(0, 9, t),
          w = sm01(3, 12, t);
        extra_("varvara", g, "shellBottom", X + f * 900 * (1 - u), F0 - 428 * z + 6, z / 0.6, 0, u, -f);
        extra_("varvara", g, "shellTop", X, F0 - 1052 * z + 6 - 1500 * (1 - w * w), z / 0.833, 0.3 * (1 - w) * f, w, -f);
        return;
      }
      const e = t - scene_.hit,
        a = e < 26 ? scene_.amp * Math.sin(e * 0.5) * Math.exp(-e * 0.1) * f : 0;
      shell_(put, X, F0 + 6, z, f, a);
      // the gold of the seam, brighter as the end comes
      const k = sm01(70, 104, t);
      if (k > 0) {
        g.save();
        g.globalCompositeOperation = "lighter";
        g.fillStyle = `rgba(255,214,130,${0.8 * k})`;
        g.beginPath();
        g.ellipse(X, F0 - 800 * z, 190 * z * k, 16 * z * k, 0, 0, TAU);
        g.fill();
        g.restore();
      }
    }
  },
  // Seven Sisters: they step out of one another, dance around him, and each strikes once; the last, no bigger than a child, once more
  super: {
    len: 384,
    beats: [204, LASTLY_],
    k: 2.4,
    // a carpet, no dust: chips of lacquer
    dust: (x, y, n, v) => flecks_(x, y, Math.ceil(n * 0.4), v * 1.4, { s: 0.8, up: 300 }),
    steps: () =>
      steps_(
        [
          0,
          (p, v, k) => {
            k(16);
            v.f = -p.f;
            v.y = 0;
            act(v, "hitH", 2);
            v.ts = 9;
            v.tk = 0.35;
            stage_("void");
            scene_.x = cl(v.x, -ARENA + 500, ARENA - 500);
            scene_.side = -p.f;
            scene_.ring = [];
            scene_.dark = 0;
            // where the camera is: he is always in it, and the row as it forms
            scene_.eye = { x: scene_.x };
            act(p, "whirl_", 6);
            look_("mid", 800, 2100, 9);
            SND.lathe(1.6, 1.2);
          }
        ],
        [
          16,
          (p, v) => {
            stage_("hall");
            washIt("255,244,220", 0.6);
            SND.gong();
            SND.wind();
            kanji("娃", "#ffd48a", 900);
            look_(scene_.eye, 900, 2700, 7);
          }
        ],
        // out of one another
        ...[1, 2, 3, 4, 5, 6].map((i, n) => [
          26 + n * 9,
          p => {
            SND.opens(0.8 + 0.05 * i);
            SND.toybox(i, 1.4);
            const y = F0 - 780 * p.c.size;
            P_("burst", p.x, y, 0.35, 160, 620, { rgb: LEAF_, al: 0.7, back: 1 });
            flecks_(p.x, y, 7, 1300);
            scene_.ring.push({
              i,
              t0: 26 + n * 9,
              at: SEVEN_[i],
              z: SIZES_[i] * p.c.size,
              x: p.x,
              y: 0,
              f: p.f,
              al: 1,
              s: 0,
              lit: 1,
              anim: p.c.po.dance_,
              x0: p.x
            });
          }
        ]),
        [84, p => (act(p, "dance_", 8), look_(scene_.eye, 860, 2500, 5))],
        // the eldest first
        cut_(SEVEN_[0], "H", { dmg: 12, lead: 9, hs: 4, shk: 11, fx: () => SND.wood(1.4, 0.55) }),
        // (from here she is drawn as her sisters are: the row is longer than the place where they fight, and she is its head)
        [
          SEVEN_[0] + 14,
          p => {
            p.on = false;
            scene_.ring.push({ i: 0, t0: 0, at: SEVEN_[0], z: p.c.size, x: p.x, y: 0, f: p.f, al: 1, s: 0, lit: 0, x0: p.x });
          }
        ],
        // then the six others, faster and faster, each smaller
        ...[1, 2, 3, 4, 5, 6].map(i => [
          SEVEN_[i],
          (p, v, k) => {
            const s = scene_.ring[i - 1],
              y = F0 - Math.max(260, 860 * s.z),
              big = i === 6;
            k(11);
            act(v, y > F0 - 560 ? "hitL" : i % 2 ? "hitH" : "hitL", 1);
            v.f = -s.f;
            hs = 3;
            shk = Math.max(shk, 10);
            star_(v.x - s.f * 60, y, big ? 300 : 380, p.c.glow, s.f > 0 ? 0 : Math.PI);
            line_(v.x, y, 0.3 * (i % 2 ? 1 : -1), 0.9, LEAF_, 0.26);
            flecks_(v.x, y, 9, 1600);
            SND.wood(1.3, 0.6 + 0.13 * i);
            SND.fist(0.8);
            SND.toybox(i, 1.6);
          }
        ]),
        // the row is whole, from the tallest to the smallest. All stop, and the lights go down but for one
        [205, () => look_(scene_.eye, 820, 3060, 6)],
        [
          224,
          (p, v) => {
            act(v, "stun", 8);
            v.f = -p.f;
            v.tk = 0.5;
            SND.wind();
          }
        ],
        // low, near her: the last one looks up at him
        [246, () => look_(scene_.eye, 330, 1180, 4.5)],
        [254, () => SND.toybox(0, 1.6)],
        [263, () => SND.toybox(2, 1.6)],
        [272, () => (SND.toybox(7, 2), SND.lathe(1.2, 0.5))],
        // she leaps
        [
          LASTLY_ - LEAP_,
          p => {
            const s = scene_.ring[5];
            SND.wood(1.2, 1.5);
            SND.swish(1.4);
            if (s) flecks_(s.x, F0 - 20, 12, 1200, { s: 0.7, up: 500 });
            look_(scene_.eye, 940, 2080, 9);
          }
        ],
        [LASTLY_ - 13, () => slow_(0.3, 0.32)],
        [
          LASTLY_,
          (p, v, k) => {
            v.ts = 0;
            v.tk = 1;
            scene_.dark = 0;
            k(120);
            kanji("七", "#ffd48a", 900);
            stage_("burst", VERM_);
            crash_(p, v.x, F0 - 880, 1.6, { n: 10, hs: 24, clean: 1 });
            jolt_(v.x, F0 - 200, 0.9);
            SND.drum(1);
            curls_(v.x, F0 - 700, 14, 2400, 2200);
            flecks_(v.x, F0 - 800, 90, 4600, { up: 700 });
            for (let i = 0; i < 9; i++) flung_("shard", v.x, F0 - 800, rnd(-1, 1) * 2600, -rnd(500, 2300), rnd(0.5, 0.9), rnd(0.6, 1));
            embers_(v.x, F0 - 700, 40, "255,190,90", { w: 900, h: 900 });
            SND.wood(2.2, 0.4);
            SND.gong();
            SND.boom(1.1);
            act(v, "fly", 1);
            v.f = -p.f;
            v.y = -4;
            v.vy = -2200;
            v.vx = p.f * 900;
            look_(scene_.eye, 1000, 2900, 14);
          }
        ],
        [LASTLY_ + 18, () => stage_("hall")],
        [LASTLY_ + 26, () => look_(scene_.eye, 860, 2700, 6)],
        ...[6, 5, 4, 3, 2, 1].map((i, n) => [HOME_ + n * 5, () => SND.wood(0.7, 1.4 - 0.13 * i)]),
        [
          HOME_ + 32,
          p => {
            p.on = true;
            act(p, "stand", 0);
            scene_.ring = [];
            stage_("hall", "", 0);
          }
        ]
      ),
    each(p, v, t, f) {
      const C = scene_.x,
        F = p.f,
        z = p.c.size,
        P0 = C - F * 1150,
        slide = (a, b, k, top) => a + cl(glide_(a, b, k, f) - a, -top * f, top * f);
      if (t < LASTLY_) v.x = C;
      // she stays at the edge of the rug, but for her own blow
      if (t < SEVEN_[0] - 10) p.x = glide_(p.x, P0, t < 84 ? 0.03 : 0.07, f);
      else if (t > SEVEN_[0] + 14) p.x = P0;
      scene_.dark += ((t > 230 && t < LASTLY_ ? 1 : 0) - scene_.dark) * Math.min(1, f * 0.09);
      // the camera stays on him as long as he is struck, then draws back to the whole row, comes down near the last one, and goes up with her
      const last = scene_.ring[5],
        narrow = scene_.upright ? 0.22 : 1,
        eye =
          t < 150
            ? C
            : t < 205
              ? C - F * 600 * z * narrow
              : t < 246
                ? C - F * 2150 * z * narrow
                : t < LASTLY_ - LEAP_
                  ? C - F * 400 * z
                  : t < LASTLY_
                    ? C - F * 260 * z
                    : C - F * 200 * narrow;
      scene_.eye.x = glide_(scene_.eye.x, eye, t < 205 ? 0.03 : t < 246 ? 0.08 : 0.055, f);
      for (const s of scene_.ring) {
        const m = m_(p, STEPS_[s.i]),
          w = 0.028 + 0.012 * sm01(60, 110, t),
          a = (t - s.t0) * w + s.i * 0.95 + 2.2,
          e = sm01(s.t0, s.t0 + 26, t),
          rx = C + 900 * Math.cos(a),
          strike = s.at - 11,
          T = LASTLY_ - t;
        s.lit = 0;
        s.row = 0;
        if (t < strike) {
          // her place in the round
          s.x = lerp(s.x0, rx, e);
          s.back = Math.sin(a) < 0 || e < 0.6;
          s.y = s.back ? -46 * Math.max(0, -Math.sin(a)) : 26 * Math.sin(a);
          s.f = Math.sin(a) < 0 ? 1 : -1;
          s.s += f * 1.2;
          s.from = null;
        } else if (t < s.at + (s.i === 6 ? 9 : 14)) {
          // out of the round, through him
          if (!s.from) {
            s.from = [s.x, s.y];
            s.f = s.x < C ? 1 : -1;
            s.anim = m.anim;
          }
          const u = sm01(strike, s.at - 1, t),
            air = s.i === 6 ? 1 : 0;
          s.s = t < s.at ? Math.max(0, m.st - (s.at - t)) : Math.min(m.at + (t - s.at) * 0.5, m.len);
          s.x = lerp(s.from[0], C - s.f * Math.max(230, (m.reach / z) * s.z * 0.72 - 150), u) + s.f * Math.max(0, t - s.at) * 9;
          s.y = lerp(s.from[1], 0, u) - air * 620 * Math.sin(cl((t - strike) / (s.at - strike + 7)) * Math.PI);
          s.back = false;
          s.lit = 1;
        } else if (s.i < 6 && t < HOME_) {
          // then to her own place in the row: from the tallest to the smallest, each beside the next, nobody behind anybody
          if (s.anim !== p.c.po.row_) {
            s.anim = p.c.po.row_;
            s.s = 0;
          }
          s.back = true;
          s.row = 1;
          s.x = slide(s.x, C - F * rowAt_(s.i) * z, 0.07, 70);
          s.y = glide_(s.y, 0, 0.12, f);
          s.f = F;
          s.s += f * 0.3;
        } else if (s.i === 6 && t < HOME_) {
          // the last one, alone before him
          const X0 = C - F * 640 * z;
          s.back = false;
          s.lit = 1;
          s.f = F;
          if (T > LEAP_) {
            s.x = slide(s.x, X0, 0.12, 80);
            s.y = glide_(s.y, 0, 0.14, f);
            if (s.anim !== p.c.po.stand && s.anim !== p.c.po.leap_) {
              s.anim = p.c.po.stand;
              s.s = 0;
            }
            if (T < LEAP_ + 9 && s.anim === p.c.po.stand) {
              s.anim = p.c.po.leap_;
              s.s = 0;
            }
            s.s += f * (s.anim === p.c.po.leap_ ? 1 : 0.3);
          } else if (T > 0) {
            // up above his head, turning, then down on him
            const u = 1 - T / LEAP_;
            s.s = 9 + LEAP_ - T;
            s.x = lerp(X0, C - F * 330 * z, Math.pow(u, 1.15));
            s.y = u < 0.6 ? -1330 * Math.sin((u / 0.6) * (Math.PI / 2)) : lerp(-1330, -800, Math.pow((u - 0.6) / 0.4, 2));
          } else {
            // thrown back by her own blow, she lands on her feet
            const u = cl(-T / 17);
            s.s = 9 + LEAP_ - T;
            s.x = lerp(C - F * 330 * z, X0, u);
            s.y = -800 * (1 - u * u) - 420 * Math.sin(u * Math.PI) * (1 - u);
            if (u === 1 && s.anim !== p.c.po.stand) {
              s.anim = p.c.po.stand;
              s.s = 0;
            }
          }
        }
        // and back into one another, the smallest first
        const out = HOME_ + (6 - s.i) * 5;
        if (t > HOME_ - 6) {
          s.back = true;
          s.row = 1;
          s.x = slide(s.x, p.x, 0.16, 120);
          s.f = p.x > s.x ? 1 : -1;
          if (s.i) s.al = 1 - sm01(out, out + 9, t);
        }
      }
      // a thread of gold behind her as she goes up and comes down
      if (last && t > LASTLY_ - LEAP_ && t < LASTLY_)
        for (let i = 0; i < 2; i++)
          P_("glow", last.x + rnd(-50, 50), F0 + last.y - 130 * Math.random(), 0.5, rnd(30, 80), 6, {
            rgb: i ? LEAF_ : "255,240,200",
            al: 0.6,
            back: 1
          });
    },
    front(view, t, wh) {
      if (!wh && scene_.dark > 0.02 && scene_.ring[5]) lampOn_(view, scene_.ring[5], scene_.dark);
      for (const s of scene_.ring || []) if (!s.back) sisterDraw_(view, s, t, wh);
    }
  }
};
// she turns on herself: her two sides from image a to b, n images each, the paint of her rings one blur; then it is read again
const spins_ = (a, b, n = 1.7) => {
  const K = [[a, { wind: "s", flip: 1 }]];
  let f = -1;
  for (let t = a + n; t < b - n * 0.5; t += n) {
    K.push([t, { flip: f }, "l"]);
    f = -f;
  }
  K.push([b, { flip: 1, wind: "" }]);
  return K;
};
const FOLD_ = { Lk: 1, Lh: -82, Ln: 150, Rk: 1, Rh: -98, Rn: 150 },
  HURT_ = { f: "hurt", Nk: 0, Na: 0, cs: 0 },
  // on her back: a bell on its side, its rim and her head on the ground
  LIE_ = {
    rot: -100,
    y: -335,
    p: -4,
    l: -3,
    n: -8,
    Lk: 1,
    Lh: -88,
    Ln: 6,
    Rk: 1,
    Rh: -94,
    Rn: 4,
    Su: -150,
    Sf: 18,
    Nu: -40,
    Nf: 20,
    w: -98,
    f: "closed",
    N: "open"
  };
CH.varvara = {
  name: "VARVARA",
  kanji: "娃",
  style: "Doll",
  line: "Lacquered wood, and nobody inside. Strike her, and somebody comes out: smaller, quicker, older.",
  superName: "Seven Sisters",
  own: {
    name: "The doll within",
    keys: ["~hold", "P"],
    text: "Under two thirds of her life, then one third, she opens: the halves fly, a smaller doll steps out, quicker, shorter, lighter of hand. Hold Parry a second and she opens now."
  },
  place: "ice", // the ice, white and blue, behind black lacquer and vermilion
  size: 1,
  hp: 1100,
  power: 1.12,
  walk: 620,
  back: 540,
  jump: 2380,
  w: 520,
  tall: 1330,
  hurt: 160,
  eye: 120,
  leg: 0.7,
  lie: -335,
  lieW: -98,
  glow: LEAF_,
  core: "255,246,220",
  stars: [3, 4, 4],
  weapon: { tip: [574, -14], near: [240, -14], butt: -226 },
  // the dolls inside of her
  forms: [
    { k: 0.86, walk: 1.14, power: 0.9, haste: 1.1 },
    { k: 0.74, walk: 1.3, power: 0.81, haste: 1.22 }
  ],
  // upright, hardly there; the chisel low before her
  S: { y: -14, p: -1, l: -3, n: 5, tw: 0.1, Su: -52, Sf: 40, w: 10, Nu: -132, Nf: 34, Lx: 74, Rx: -66 },
  // crouched she sits in her skirt, her legs folded inside
  C: { y: -380, p: 2, l: 12, n: 8, tw: 0.1, Su: -26, Sf: 56, w: 16, Nu: -130, Nf: 46, Lx: 92, Rx: -90, ...FOLD_ },
  AIR: { l: 4, p: 2, n: 0, Lh: -76, Ln: 34, Rh: -104, Rn: 30, Lr: -40, Rr: -50, Su: -20, Sf: 34, w: 26, Nu: 176, Nf: 14, N: "open" },
  TUCK: { Lh: -60, Ln: 60, Rh: -90, Rn: 64, l: 8 },
  BALL: { Lh: -40, Ln: 90, Rh: -60, Rn: 92, l: 20, n: 26, Su: -40, Sf: 90, w: 110, Nu: -60, Nf: 100 },
  DROP: { Lh: -84, Ln: 10, Rh: -98, Rn: 12, Lr: -30, Rr: -36, l: 3 },
  // the blade upright before her face, the other hand flat behind it
  GUARD: { y: -40, l: -7, p: -2, n: 12, tw: 0.3, Su: -30, Sf: 88, w: 96, Nu: -34, Nf: 96, N: "open", Lx: 90, Rx: -96, o: "front" },
  CGUARD: { y: -430, l: 6, p: 4, n: 18, Su: -24, Sf: 84, w: 94, Nu: -34, Nf: 92, N: "open", Lx: 92, Rx: -90, o: "front" },
  JOLT: { Su: -40, Sf: 100, w: 112 },
  PARRY: { y: -30, l: -10, n: 2, tw: -0.4, Su: -30, Sf: 92, w: 124, Nu: -150, Nf: 40, Lx: 86, Rx: -90, f: "closed" },
  BEAT: [
    [{ w: 136 }, { y: -50, l: 8, tw: 0.6, Su: 0, Sf: 12, w: 14, x: 40 }, { w: 4 }],
    [{ Su: -70, w: -30 }, { y: -10, l: -8, tw: 0.4, Su: 66, Sf: 12, w: 78, x: 26 }, { w: 88 }],
    [{ Su: 30, Sf: 60, w: 140 }, { y: -170, l: 18, tw: 0.4, Su: -46, Sf: 10, w: -40, x: 30 }, { w: -48 }]
  ],
  G: { s: 96, up: 16, run: 170, runUp: 30, f: "twirl", b: "twirlB" },
  gait: { bob: 3, sway: 0.8, a: { ca: -96, cs: 0.6 }, b: { ca: -96, cs: 0.6 } },
  RUN: { y: -40, l: 20, p: 10, n: 6, Su: -146, Sf: 40, w: -150, Nu: -160, Nf: 24, N: "open", ca: -116, cs: 1 },
  stride: { bob: 8, tw: 0.1 },
  last: { move: "H", from: 940, line: -0.04 },
  ai: { far: ["sp1", "sp3", "sp1", "sp4"] },
  rush: { keys: ["L", "M", "K", "L", "cM", "H"], gap: 18, end: "cH" },
  kit: varvaraKit,
  stages: { hall: hallStage_ },
  // the bird, on its way out or home
  shot(g, s, t) {
    if (s.kind !== "bird") return false;
    birdDraw_(g, s.x, F0 - s.h, s.f, t, 1.1 * (s.z || 1), 1, 0);
    return true;
  },
  pop(p, x, y, k) {
    flecks_(x, y, (9 * k) | 0, 1900 * k);
    if (k > 1) curls_(x, y, 2, 900 * k);
    SND.wood(0.8 * k, k > 1.3 ? 0.7 : rnd(0.95, 1.2));
  },
  po(S, C, c, back) {
    const turned = (a, o = {}) => ({
      ...this.AIR,
      rot: 0,
      Su: 12,
      Sf: 6,
      w: 10,
      Nu: 168,
      Nf: 6,
      N: "open",
      Lh: -84,
      Ln: 20,
      Rh: -96,
      Rn: 22,
      l: a,
      ...o
    });
    return {
      // she does not breathe: her head turns, very little, and stops
      stand: cycle(
        S,
        [
          [0, { y: S.y, l: S.l, n: S.n, w: S.w }],
          [0.22, { n: S.n + 1 }],
          [0.3, { n: S.n + 9 }],
          [0.55, { y: S.y + 3, l: S.l + 0.8, n: S.n + 9, w: S.w + 2 }],
          [0.63, { n: S.n - 1 }],
          [0.85, { n: S.n - 1, w: S.w - 1 }]
        ],
        230
      ),
      // jumps: upright, turning like a top, never head over heels
      twirl: c(
        [
          [0, { ...turned(8), Lh: -80, Ln: 10, Rh: -100, Rn: 10, Lr: -52, Rr: -62, y: 26 }],
          [8, turned(10, { sa: 20 })],
          ...spins_(8, 38, 3),
          [36, turned(4, { sa: 20 })],
          [48, { ...this.AIR, ...this.DROP, sa: 0 }]
        ],
        60,
        { ...S, y: 0 }
      ),
      twirlB: c(
        [
          [0, { ...turned(-10), Lh: -76, Ln: 10, Rh: -96, Rn: 10, Lr: -40, Rr: -62, y: 26 }],
          [8, turned(-10, { sa: 20 })],
          ...spins_(8, 38, 3),
          [36, turned(-4, { sa: 20 })],
          [48, { ...this.AIR, ...this.DROP, sa: 0 }]
        ],
        60,
        { ...S, y: 0 }
      ),
      // the dash: she slides, straight, her skirt behind her
      dash: c(
        [
          [2, { y: S.y - 30, l: 10, p: 6 }],
          [6, { y: S.y - 40, l: 22, p: 12, n: 2, Su: -140, Sf: 30, w: -150, Nu: -160, Nf: 20, N: "open", ca: -122, cs: 1, Rr: -40 }, "x"],
          [13, { l: 16, ca: -112 }],
          [19, { ...back, ca: -90, cs: 0 }, "s"]
        ],
        19
      ),
      bdash: c(
        [
          [2, { y: S.y - 30, l: 4 }],
          [7, { y: S.y + 16, l: -12, p: -6, n: 8, Su: -30, Sf: 30, w: 20, Nu: -20, Nf: 40, N: "open", ca: -62, cs: 1 }, "x"],
          [14, { y: S.y - 20, l: -4, ca: -74 }],
          [23, { ...back, ca: -90, cs: 0 }, "s"]
        ],
        23
      ),
      skid: c(
        [
          [3, { y: S.y - 40, l: -16, p: -10, n: 6, Su: -20, Sf: 40, w: 30, Nu: -10, Nf: 40, N: "open", ca: -60, cs: 1, Lr: 14 }],
          [10, { l: -10, ca: -72 }],
          [18, { ...back, ca: -90, cs: 0 }, "s"]
        ],
        18
      ),
      // a round top pushed over: it leans as far as it can, and comes back by itself
      hitH: c(
        [
          [
            2.4,
            {
              ...HURT_,
              y: S.y - 12,
              l: -24,
              p: -12,
              n: -40,
              tw: -0.45,
              Su: -30,
              Sf: 40,
              Nu: -44,
              Nf: 44,
              w: -24,
              Rx: S.Rx - 60,
              ca: -66,
              cs: 1,
              Lr: 14
            },
            "x"
          ],
          [7, { l: -18, n: -26, ca: -70 }],
          [14, { l: 8, n: 12, ca: -100, Lr: 0 }],
          [20, { l: -7, n: 2, ca: -84, f: "calm" }],
          [27, { ...back, ca: -90, cs: 0 }, "s"]
        ],
        27
      ),
      hitL: c(
        [
          [
            2.4,
            {
              ...HURT_,
              y: S.y - 70,
              l: 38,
              p: 6,
              n: 30,
              tw: 0.2,
              Su: -120,
              Sf: 70,
              Nu: -104,
              Nf: 80,
              w: -64,
              Rx: S.Rx - 40,
              ca: -112,
              cs: 1
            },
            "x"
          ],
          [9, { l: 28, n: 18, ca: -106 }],
          [16, { l: -8, n: -8, ca: -80, f: "calm" }],
          [27, { ...back, ca: -90, cs: 0 }, "s"]
        ],
        27
      ),
      fly: c(
        [
          [0, { y: 0 }],
          [
            4,
            {
              ...HURT_,
              rot: -30,
              l: -16,
              n: -34,
              Lk: 1,
              Rk: 1,
              Lh: -56,
              Ln: 14,
              Rh: -84,
              Rn: 24,
              Su: 18,
              Sf: 22,
              Nu: 60,
              Nf: 24,
              N: "open",
              w: 40
            },
            "x"
          ],
          [18, { rot: -60, Lh: -64, Rh: -92, Su: 44, Nu: 88, sa: 18 }],
          [40, { rot: -88, l: -6, n: -12, Lh: -80, Ln: 12, Rh: -92, Rn: 14, Su: 70, Nu: 104, sa: 0 }]
        ],
        60,
        { ...S, y: 0, Lk: 1, Rk: 1 }
      ),
      fall: c(
        [
          [0, { ...LIE_, rot: -80, y: -200, n: -20, Su: 40, Nu: 70, f: "hurt" }],
          [3, { ...LIE_, l: 5, Su: -30, Nu: 10 }, "x"],
          [8, { ...LIE_, rot: -92, y: -225, Su: -110 }],
          [14, LIE_, "x"]
        ],
        17,
        { ...S, ...LIE_ }
      ),
      lie: cycle(
        { ...S, ...LIE_ },
        [
          [0, { l: LIE_.l }],
          [0.5, { l: LIE_.l + 1 }]
        ],
        110
      ),
      rise: c(
        [
          [0, LIE_],
          [7, { rot: -58, y: -190, l: 16, n: 22, Lh: -70, Ln: 20, Rh: -92, Rn: 26, Su: -130, Nu: -150, w: -140, f: "closed" }],
          [13, { rot: -10, y: -250, l: 22, n: 10, Lk: 0, Rk: 0, Lx: 90, Rx: -100, Su: -100 }],
          [18, { rot: 5, y: -60, l: -4, n: -4, f: "calm" }],
          [25, { ...S, rot: 0 }, "s"]
        ],
        25,
        { ...S, ...LIE_ }
      ),
      // she rolls up on the edge of her skirt, like a coin
      tech: c(
        [
          [0, LIE_],
          [5, { rot: -40, y: -230, l: 10, n: 10, Su: 10, Sf: 10, w: 8, Nu: 170, Nf: 10, wind: "s" }],
          [9, { rot: 10, y: -120, flip: -1 }],
          [12, { rot: -4, y: -40, flip: 1, Lk: 0, Rk: 0 }],
          [15, { flip: -1 }],
          [17, { flip: 1, wind: "" }],
          [21, { ...S, rot: 0 }, "s"]
        ],
        21,
        { ...S, ...LIE_ }
      ),
      // closed, eyes shut; one knock from inside, and she looks
      intro: c(
        [
          [24, {}],
          [27, { l: 3, n: 26, Su: -84 }],
          [31, { l: -2, n: 20 }],
          [42, { n: 22 }],
          [45, { l: -4, n: 6, f: "shout" }],
          [52, { f: "calm", Su: -20, Sf: 20, w: 20, Nu: -160, Nf: 20, y: -10 }, "x"],
          ...spins_(54, 68, 2.4),
          [70, { ...S, Su: -40 }],
          [84, { ...S }, "s"]
        ],
        88,
        { ...S, y: -160, l: 2, n: 20, Su: -86, Sf: 8, w: -84, Nu: -94, Nf: 8, f: "closed" }
      ),
      // the dance is over: one turn, her arms open, and she goes down into her skirt until only a doll is left
      win: c(
        [
          [10, { y: 0, l: -4, n: -6, Su: 10, Sf: 6, w: 14, Nu: 170, Nf: 6, N: "open", sa: 26 }],
          ...spins_(12, 34, 2.4),
          [38, { l: 0, n: 4, sa: 0 }],
          [60, { ...FOLD_, y: -300, l: 4, n: 26, Su: -60, Sf: 30, w: -60, Nu: -120, Nf: 30 }, "s"],
          [76, { y: -400, n: 32, Su: -84, Sf: 10, w: -86, Nu: -96, Nf: 10 }, "s"],
          [80, { f: "closed" }]
        ],
        1e6
      ),
      lose: c(
        [
          [12, { ...HURT_, y: S.y - 60, l: 20, n: 26, Su: -104, Sf: 40, Nu: -104, Nf: 50, w: -80 }],
          [38, { ...FOLD_, y: -420, l: 14, n: 40, Su: -96, Sf: 14, Nu: -98, Nf: 20 }, "x"],
          [60, { y: -450, l: 22, n: 58, f: "closed" }]
        ],
        1e6
      ),
      grab: c(
        [
          [
            4,
            {
              Lx: S.Lx + 90,
              x: 70,
              y: -40,
              l: 14,
              p: 8,
              tw: 0.9,
              Nu: 6,
              Nf: 4,
              N: "open",
              Su: -140,
              Sf: 40,
              w: 60,
              ca: -112,
              cs: 1,
              f: "shout"
            },
            "x"
          ],
          [12, { Nu: 8 }],
          [18, { Lx: S.Lx + 90 }],
          [29, { ...back, x: 70, Lx: S.Lx + 70, Rx: S.Rx + 70, ca: -90, cs: 0 }, "s"]
        ],
        29
      ),
      // he is held at arm's length and turned; the chisel leans on him
      lathe_: c(
        [
          [6, { y: -10, l: -8, p: -4, n: 6, tw: 0.8, Nu: 22, Nf: 6, N: "fist", Su: -120, Sf: 110, w: 10, Lx: 100, Rx: -110, Lr: 0 }],
          [15, { l: 6, Su: -70, Sf: 66, w: 4, tw: 0.4 }],
          [40, { l: 14, Su: -56, Sf: 50, w: 2, n: 14 }],
          [46, { l: -12, p: -6, tw: -0.4, Nu: -160, Nf: 110, N: "open", Su: -150, Sf: 40, w: -140 }],
          [51, { x: 120, y: -70, l: 24, p: 10, n: 8, tw: 1, Nu: 2, Nf: 0, Lx: 220, Rx: -100, ca: -120, cs: 1, f: "shout" }, "x"],
          [60, { l: 26 }],
          [76, { ...back, N: "", ca: -90, cs: 0 }, "s"]
        ],
        76
      ),
      // both arms up: she calls; then they come down, and it falls
      call_: c(
        [[7, { y: 6, l: -10, n: -16, Su: 96, Sf: 10, w: 100, Nu: 78, Nf: 10, N: "open", o: "up", Lx: 60, Rx: -60, f: "shout" }, "x"]],
        1e6
      ),
      send_: c(
        [
          [
            4,
            {
              y: -180,
              l: 26,
              p: 8,
              n: 24,
              Su: -10,
              Sf: 10,
              w: -30,
              Nu: -30,
              Nf: 6,
              N: "open",
              o: "",
              tw: 0.6,
              Lx: 150,
              Rx: -120,
              ca: -116,
              cs: 1,
              f: "shout"
            },
            "x"
          ],
          [26, { l: 24 }],
          [48, { ...S, ca: -90, cs: 0 }, "s"]
        ],
        48,
        { ...S, l: -10, Su: 96, w: 100, Nu: 78, o: "up" }
      ),
      whirl_: cycle(
        {
          ...S,
          y: 14,
          l: 0,
          n: -2,
          p: 0,
          Su: 8,
          Sf: 0,
          w: 6,
          Nu: 172,
          Nf: 0,
          N: "open",
          sa: 74,
          wind: "s",
          Lx: 10,
          Rx: -10,
          Lr: -40,
          Rr: -40,
          f: "shout"
        },
        [
          [0, { flip: 1 }],
          [0.5, { flip: -1 }]
        ],
        7
      ),
      // the round dance: arms open to the ones beside her, a step, a sway
      dance_: cycle(
        { ...S, y: -10, l: 0, n: 4, Su: -14, Sf: 20, w: -40, Nu: -166, Nf: 20, N: "open", cs: 1, ca: -90, f: "calm" },
        [
          [0, { l: -7, n: -4, ca: -78, y: -26 }],
          [0.25, { y: 6 }],
          [0.5, { l: 7, n: 12, ca: -102, y: -26 }],
          [0.75, { y: 6 }]
        ],
        44
      ),
      curtsy_: c(
        [[14, { ...FOLD_, y: -300, l: 16, n: 40, Su: -100, Sf: 14, w: -110, Nu: -150, Nf: 14, N: "open", f: "closed" }, "s"]],
        1e6
      ),
      // in the row: straight, the chisel upright before her, as one presents arms
      row_: cycle(
        { ...S, l: -2, n: 2, Su: -62, Sf: 118, w: 91, Nu: -76, Nf: 92, N: "open", f: "closed" },
        [
          [0, { n: 2 }],
          [0.5, { n: 4 }]
        ],
        240
      ),
      // the last of the seven: folded, up like a spear, turning, then the chisel first
      leap_: c(
        [
          [0, { y: S.y }],
          [7, { ...FOLD_, y: -330, l: 18, n: 26, Su: -130, Sf: 40, w: -150, Nu: -160, Nf: 30, N: "open", f: "closed" }, "s"],
          [9, { y: -350 }],
          [
            12,
            {
              y: 10,
              Lk: 1,
              Lh: -88,
              Ln: 4,
              Rk: 1,
              Rh: -94,
              Rn: 4,
              Lr: -60,
              Rr: -60,
              l: -4,
              n: -14,
              Su: 94,
              Sf: 2,
              w: 96,
              Nu: 112,
              Nf: 4,
              sa: 90,
              f: "shout"
            },
            "x"
          ],
          ...spins_(13, 24, 1.8),
          [23, { Su: 138, Sf: 44, w: 176, Nu: 40, Nf: 20, l: -14, n: 2, sa: 20 }],
          [30, { Su: 146, w: 184, l: -18 }],
          [35, { Su: -38, Sf: 0, w: -46, Nu: 158, Nf: 4, l: 34, p: 12, n: 10, tw: 0.8, ca: -130, cs: 1, sa: 60 }, "x"],
          [42, { Su: -44, w: -52 }],
          [52, { ...S, y: 0, sa: 0, ca: -90, cs: 0, Lk: 0, Rk: 0, l: 0, p: 0, f: "calm" }]
        ],
        60
      ),
      // her ear against the wood
      listen_: c(
        [
          [
            8,
            {
              x: 90,
              y: -120,
              l: 30,
              p: 8,
              n: 34,
              tw: 0.7,
              Nu: 10,
              Nf: 30,
              N: "open",
              Su: -150,
              Sf: 40,
              w: 160,
              Lx: 170,
              Rx: -60,
              ca: -108,
              cs: 1,
              f: "closed"
            },
            "s"
          ]
        ],
        1e6
      )
    };
  },
  scenes: varvaraScenes,
  blows(S, C) {
    const F = this,
      B = (o, base = S) => blow(F, o, base),
      D = o => B(o, C),
      J = o => blow(F, { air: 1, ...o });
    return {
      // the flat of a wooden hand, the arm straight as a stick
      L: B({
        hit: "N",
        st: 5,
        ac: 3,
        rc: 10,
        dmg: 32,
        hs: 15,
        bs: 11,
        keys: [
          [2.6, { l: -8, tw: -0.5, Nu: -206, Nf: 26, N: "open" }],
          [
            5.8,
            {
              x: 190,
              l: 12,
              p: 6,
              n: 2,
              tw: 1,
              Nu: 6,
              Nf: 0,
              y: -40,
              Lx: S.Lx + 230,
              Rx: S.Rx + 110,
              Su: -132,
              Sf: 40,
              w: -20,
              ca: -112,
              cs: 1
            },
            "x"
          ],
          [9, { Nu: 9 }],
          [12, { ca: -96 }]
        ]
      }),
      // the chisel pushed straight, as into the wood
      M: B({
        st: 9,
        ac: 3,
        rc: 16,
        dmg: 58,
        hs: 20,
        bs: 14,
        push: 620,
        keys: [
          [5.4, { x: -24, l: -10, p: -4, n: 4, tw: -0.6, Su: -136, Sf: 126, w: 3, Nu: -60, Nf: 40, N: "open", y: -30, ca: -80, cs: 1 }],
          [7.4, { x: -30 }],
          [
            9.8,
            {
              x: 330,
              Lx: S.Lx + 420,
              Rx: S.Rx + 230,
              y: -150,
              l: 24,
              p: 10,
              n: 8,
              tw: 0.9,
              Su: 0,
              Sf: 1,
              w: 1,
              Nu: -174,
              Nf: -10,
              ca: -118,
              cs: 1,
              f: "shout"
            },
            "x"
          ],
          [14, { w: -1, f: "calm" }],
          [18, { ca: -98 }]
        ]
      }),
      // she winds herself up, turns once whole, and the blade comes round with her arms wide
      H: B({
        st: 18,
        ac: 4,
        rc: 26,
        dmg: 86,
        hs: 26,
        bs: 18,
        push: 860,
        big: 1,
        keys: [
          [
            8,
            { x: -20, y: -90, l: 6, p: 2, n: 0, tw: -1, Su: -176, Sf: 30, w: -196, Nu: -56, Nf: 40, N: "open", f: "closed", Lx: S.Lx - 20 }
          ],
          [12.6, { x: -26, y: -110, l: 8, w: -204 }],
          [13.4, { wind: "s", flip: 1, y: -60 }],
          [14.8, { flip: -1, x: 60 }, "l"],
          [16.6, { flip: 1, x: 190, Lx: S.Lx + 180, Rx: S.Rx + 90, Su: -60, w: -60, Nu: -150, Nf: 10, f: "shout" }, "l"],
          [
            18.8,
            {
              x: 330,
              Lx: S.Lx + 380,
              Rx: S.Rx + 230,
              y: -30,
              l: -6,
              p: 2,
              n: -4,
              tw: 1,
              Su: 4,
              Sf: 0,
              w: 3,
              Nu: -184,
              Nf: 0,
              ca: -104,
              cs: 1
            },
            "x"
          ],
          [22, { wind: "", w: 10, Su: 8 }],
          [28, { f: "calm", ca: -92 }]
        ],
        ev: [[13, () => SND.lathe(0.8, 0.25)]]
      }),
      // the whole bell swung up from the waist, a foot at the end of it
      K: B({
        kick: 1,
        hit: "L",
        st: 8,
        ac: 4,
        rc: 15,
        dmg: 52,
        hs: 19,
        bs: 13,
        push: 760,
        keys: [
          [
            4.8,
            { y: -30, l: 6, Lk: 1, Lh: -106, Ln: 40, Lr: -20, Rx: S.Rx + 30, ca: -112, cs: 1, Su: -130, Sf: 40, w: 40, Nu: -140, Nf: 40 }
          ],
          [
            8.8,
            {
              x: 230,
              Rx: S.Rx + 260,
              y: 4,
              p: -14,
              l: -20,
              n: 14,
              Lh: -34,
              Ln: 1,
              Lr: 50,
              ca: -40,
              cs: 1,
              Su: -150,
              Sf: 40,
              w: 66,
              Nu: -172,
              Nf: 24,
              N: "open",
              f: "shout"
            },
            "x"
          ],
          [13, { Lh: -36, ca: -44 }],
          [18, { Lh: -76, Ln: 30, ca: -84, f: "calm" }]
        ]
      }),
      // sunk in her skirt: the hand along the ground
      cL: D({
        low: 1,
        hit: "N",
        st: 5,
        ac: 3,
        rc: 11,
        dmg: 28,
        hs: 14,
        bs: 10,
        keys: [
          [2.6, { tw: -0.4, Nu: -190, Nf: 50, N: "open", l: 8 }],
          [
            5.8,
            { x: 150, y: -430, l: 40, p: 10, n: -12, tw: 1, Nu: -26, Nf: 0, Lx: C.Lx + 160, Rx: C.Rx + 90, Su: -150, Sf: 40, w: -30 },
            "x"
          ],
          [9, { Nu: -29 }]
        ]
      }),
      // the blade drawn flat round the hem
      cM: D({
        low: 1,
        st: 10,
        ac: 4,
        rc: 18,
        dmg: 54,
        hs: 20,
        bs: 13,
        keys: [
          [6, { l: 2, tw: -1, y: -400, Su: -166, Sf: 24, w: -98, Nu: -50, Nf: 50, N: "open" }],
          [8.4, { w: -182, l: 0 }],
          [
            11,
            {
              x: 190,
              y: -420,
              l: 38,
              p: 12,
              n: -14,
              tw: 1,
              Su: -36,
              Sf: 0,
              w: -15,
              Nu: -204,
              Nf: 10,
              Lx: C.Lx + 210,
              Rx: C.Rx + 110,
              ca: -112,
              cs: 1,
              f: "shout"
            },
            "x"
          ],
          [17, { Su: -34, w: -12, f: "calm" }]
        ]
      }),
      // out of the crouch: she draws herself out like a spyglass, the blade at the very top
      cH: D({
        up: 1,
        st: 11,
        ac: 5,
        rc: 27,
        dmg: 86,
        hs: 26,
        bs: 16,
        reach: 760,
        launch: -2100,
        big: 1,
        keys: [
          [6, { y: -470, l: 16, n: 22, Su: -100, Sf: 90, w: 20, Nu: -110, Nf: 90, f: "closed" }],
          [9.6, { y: -484, n: 26 }],
          [10, { o: "up", f: "shout", wind: "s" }],
          [
            12.6,
            {
              x: 170,
              Lk: 0,
              Rk: 0,
              y: 20,
              l: 4,
              p: 4,
              n: -12,
              Su: 74,
              Sf: 0,
              w: 76,
              Nu: 104,
              Nf: 0,
              N: "open",
              sa: 92,
              Lx: C.Lx + 150,
              Rx: C.Rx + 170,
              Lr: -46,
              Rr: -50
            },
            "x"
          ],
          [17, { y: 34, sa: 100, w: 80 }],
          [22, { sa: 60, wind: "" }],
          [28, { sa: 0, y: -20, f: "calm", Lr: 0, Rr: 0 }]
        ],
        ev: [[10, () => SND.opens(0.7)]]
      }),
      // seated in her own rings: one foot out from under the hem
      cK: D({
        kick: 1,
        hit: "L",
        low: 1,
        kd: 1,
        st: 9,
        ac: 5,
        rc: 22,
        dmg: 52,
        hs: 20,
        bs: 12,
        reach: 820,
        keys: [
          [5, { y: -440, l: 18, n: 20, Lk: 1, Lh: -66, Ln: 140, Lr: 0, Su: -140, Sf: 60, w: 40, Nu: -150, Nf: 60 }],
          [
            10,
            {
              x: 260,
              Rx: C.Rx + 240,
              y: -470,
              p: -10,
              l: -26,
              n: 26,
              Lh: -12,
              Ln: 0,
              Lr: 40,
              ca: -74,
              cs: 1,
              Su: 160,
              Sf: 10,
              w: 168,
              Nu: -170,
              Nf: 10,
              N: "open",
              f: "shout"
            },
            "x"
          ],
          [16, { x: 270, Lh: -13 }],
          [22, { Ln: 130, Lh: -60, f: "calm" }]
        ]
      }),
      // both arms up, still, too long; then the chisel falls
      fH: B({
        over: 1,
        st: 22,
        ac: 4,
        rc: 25,
        dmg: 98,
        hs: 25,
        bs: 16,
        big: 1,
        keys: [
          [
            9,
            {
              x: 0,
              y: 4,
              l: -12,
              p: -6,
              n: -10,
              tw: 0.2,
              Su: 96,
              Sf: 14,
              w: 138,
              Nu: 82,
              Nf: 14,
              N: "open",
              o: "up",
              f: "closed",
              ca: -80,
              cs: 1
            }
          ],
          [19, { x: 16, y: 10, l: -18, n: -16, w: 152, Lr: -20, Rr: -20 }],
          [20.4, { x: 90, Lx: S.Lx + 130, f: "shout" }],
          [21.4, { o: "", Su: 60, w: 80 }],
          [
            23,
            {
              x: 320,
              Lx: S.Lx + 400,
              Rx: S.Rx + 180,
              y: -170,
              l: 36,
              p: 14,
              n: 26,
              tw: 0.8,
              Su: -4,
              Sf: 0,
              w: -12,
              Nu: -196,
              Nf: 10,
              ca: -122,
              cs: 1,
              Lr: 0,
              Rr: -30
            }
          ],
          [25, { x: 330, y: -240, l: 48, n: 34, Su: -36, w: -42 }],
          [34, { w: -44, f: "calm" }]
        ],
        ev: [[25, p => (quake(p, 780 * p.c.size, 13), SND.wood(1.6, 0.5), curls_(p.x + p.f * 820 * p.c.size, F0 - 30, 4, 900, 900))]]
      }),
      // ── in the air ──
      jL: J({
        hit: "N",
        st: 5,
        ac: 7,
        rc: 9,
        dmg: 30,
        hs: 17,
        bs: 11,
        keys: [
          [2.6, { Nu: 150, Nf: 40, tw: -0.5, N: "open" }],
          [6, { Nu: -34, Nf: 0, l: 24, n: 6, tw: 1, Su: 170, w: 170 }, "x"],
          [13, {}]
        ]
      }),
      jM: J({
        st: 8,
        ac: 6,
        rc: 13,
        dmg: 56,
        hs: 20,
        bs: 13,
        keys: [
          [5, { Su: 120, Sf: 60, w: 170, l: -10, tw: -0.5, Nu: 20, Nf: 30 }],
          [8.8, { Su: -34, Sf: 0, w: -40, l: 24, n: 14, tw: 0.9, Nu: 160, ca: -116, cs: 1, f: "shout" }, "x"],
          [16, { Su: -50, w: -58 }]
        ]
      }),
      // a top in the air: arms wide, one turn and a half
      jH: J({
        st: 12,
        ac: 8,
        rc: 15,
        dmg: 84,
        hs: 24,
        bs: 16,
        spike: 1,
        big: 1,
        keys: [
          [7, { l: 4, tw: -1, Su: -176, Sf: 30, w: -190, Nu: -14, Nf: 60, N: "open", f: "closed" }],
          ...spins_(8, 21, 2.2),
          [10.5, { Su: -60, w: -60, Nu: 200, sa: 40, f: "shout" }],
          [13, { Su: -12, Sf: 0, w: -14, Nu: 166, Nf: 0, l: 10, n: 6, tw: 1, sa: 60 }],
          [21, { Su: -16, w: -20 }],
          [28, { sa: 0 }]
        ],
        ov: 0.6
      }),
      // the bell first
      jK: J({
        kick: 1,
        hit: "L",
        st: 6,
        ac: 11,
        rc: 9,
        dmg: 52,
        hs: 19,
        bs: 12,
        keys: [
          [3, { l: 12, Lh: -100, Ln: 40, Rh: -110, Rn: 40, ca: -112, cs: 1 }],
          [
            7,
            {
              rot: -16,
              l: -20,
              p: -12,
              n: 8,
              Lh: -34,
              Ln: 0,
              Lr: 46,
              Rh: -42,
              Rn: 12,
              Rr: 10,
              ca: -40,
              cs: 1,
              Su: 150,
              Sf: 10,
              w: 160,
              Nu: 176,
              Nf: 6,
              f: "shout"
            },
            "x"
          ],
          [17, {}]
        ]
      }),
      // ── she opens: closed an instant, then the halves are gone and the one who was inside stands up ──
      open_: {
        ...B({
          name: "",
          st: 34,
          ac: 0,
          rc: 0,
          dmg: 0,
          noHit: 1,
          rank: 5,
          inv: [0, 34],
          gone: [0, 7],
          ov: 0.4,
          keys: [
            [0, { ...FOLD_, y: -440, l: 14, n: 30, Su: -86, Sf: 30, w: -80, Nu: -96, Nf: 30, f: "closed" }],
            [7, { y: -450 }],
            [7.4, { f: "shout", wind: "s", o: "up" }],
            [12, { Lk: 0, Rk: 0, y: 14, l: -6, n: -14, Su: 58, Sf: 4, w: 62, Nu: 122, Nf: 4, N: "open", sa: 56 }, "x"],
            [18, { l: -4, sa: 40 }],
            [22, { wind: "", o: "", f: "calm" }],
            [27, { sa: 0, Su: -20, w: 20, Nu: -160, y: -30 }]
          ],
          ev: [
            [
              7,
              p => {
                const W = p.k.was,
                  f = p.f,
                  y = F0 + W.y - 760 * W.z;
                half_(p, "shellTop", W.x, F0 + W.y, W.z, { vx: f * 1500, vy: -1250, w: f * 8, hit: { dmg: 34, kd: 1 } });
                half_(p, "shellBottom", W.x, F0 + W.y, W.z, { vx: f * 1150, vy: -150, w: f * 1.2, lies: 428 * W.z - 6, hit: { dmg: 30 } });
                SND.opens(1.5);
                SND.toybox(3 * p.k.form, 2);
                SND.boom(0.5);
                P_("burst", W.x, y, 0.4, 300, 1150 * W.z, { rgb: LEAF_, al: 0.5, back: 1, e: 0.3 });
                P_("flare", W.x, y, 0.3, 400, 700);
                ring(W.x, y, 900 * W.z, LEAF_, 0.45);
                wave_(W.x, y, 0.8, 0.5);
                flecks_(W.x, y, 40, 2600);
                curls_(W.x, y, 9, 1300, 1300);
                shk = Math.max(shk, 14);
                hs = Math.max(hs, 4);
                p.gT = 0.35;
              }
            ]
          ]
        }),
        name: ""
      },
      // ── her skills ──
      // the painted bird: out, round, and home; it strikes on both ways
      ...three("sp1", s =>
        B({
          name: "Firebird",
          bird: 1,
          st: 15 - s,
          ac: 3,
          rc: 22,
          dmg: 0,
          noHit: 1,
          trace: "N",
          keys: [
            [6, { l: -12, p: -4, n: -14, tw: -0.4, Nu: 128, Nf: 30, N: "open", Su: -40, Sf: 30, w: 30, y: -30, o: "up" }],
            [11 - s, { l: -16, Nu: 138, y: -36 }],
            [
              15 - s,
              {
                x: 90,
                l: 24,
                p: 8,
                n: 8,
                tw: 1,
                Nu: 2,
                Nf: 0,
                y: -60,
                Lx: S.Lx + 170,
                Su: -140,
                Sf: 30,
                w: -30,
                o: "",
                ca: -118,
                cs: 1,
                f: "shout"
              },
              "x"
            ],
            [24, { Nu: 6, f: "calm" }]
          ],
          ev: [
            [
              15 - s,
              p => {
                const v = [2350, 2900, 2900][s],
                  far = [1250, 1900, 1900][s],
                  z = p.c.size;
                shoot(p, {
                  kind: "bird",
                  x: p.x + p.f * 420 * z,
                  h: 830 * z,
                  z,
                  v,
                  brake: (v * v) / (2 * far),
                  life: 4,
                  dmg: 66 + 8 * s,
                  hs: 22,
                  bs: 14,
                  hit: "S",
                  cine: s === 2 ? "firebird" : 0
                });
                SND.toybox(0, 1.6);
                SND.swish(1);
              }
            ]
          ]
        })
      ),
      // the spindle: a top that goes up, its rings apart
      ...three("sp2", s =>
        B({
          name: "Spindle",
          up: 1,
          hit: "S",
          st: 7,
          ac: 15,
          rc: 28 + 3 * s,
          dmg: 26 + 3 * s,
          hs: 28,
          bs: 16,
          multi: 3,
          gap: 5,
          last: { dmg: 46 + 8 * s, launch: -2150, big: 1, stage: 1 },
          reach: 620,
          launch: -2150,
          inv: [0, 8 + 2 * s],
          leap: [6, 36, -430 - 80 * s],
          cine: s === 2 ? "rings" : 0,
          keys: [
            [4, { ...FOLD_, y: -440, l: 8, n: 20, Su: -60, Sf: 110, w: 60, Nu: -120, Nf: 110, f: "closed" }],
            [6, { Lh: -90, Rh: -90, Ln: 10, Rn: 10, Lr: -50, Rr: -50, f: "shout" }],
            [8, { x: 120, y: 10, l: 0, n: -4, p: 0, Su: 10, Sf: 0, w: 8, Nu: -190, Nf: 0, N: "open", sa: 96 }, "x"],
            ...spins_(7, 32, 1.8),
            [22, { x: 240, sa: 90 }],
            [32, { sa: 20, Su: -20, w: 0, f: "calm" }],
            [37, { y: -190, Lk: 0, Rk: 0, sa: 0, x: 250, Lx: S.Lx + 250, Rx: S.Rx + 250, l: 8 }]
          ],
          ov: 0.3,
          ev: [[6, () => SND.lathe(1.2, 0.5)]]
        })
      ),
      // the tumbler: the shell closes, rolls, and she is where it stops
      ...three("sp3", s =>
        B({
          name: "Tumbler",
          hit: "S",
          st: 11 - s,
          ac: 21 + 2 * s,
          rc: 23,
          dmg: 76 + 9 * s,
          hs: 26,
          bs: 17,
          big: 1,
          kd: 1,
          reach: 420,
          roll: [10 - s, 32 + s, 1900 + 260 * s],
          gone: [10 - s, 32 + s],
          cine: s === 2 ? "skittles" : 0,
          keys: [
            [7, { ...FOLD_, y: -470, l: 24, n: 40, Su: -70, Sf: 110, w: 84, Nu: -80, Nf: 110, f: "closed" }],
            [32 + s, { y: -470 }],
            [36 + s, { Lk: 0, Rk: 0, y: 10, l: -8, n: -12, Su: 50, Sf: 6, w: 54, Nu: 130, Nf: 6, N: "open", o: "up", f: "shout" }, "x"],
            [42 + s, { l: -6, f: "calm" }]
          ],
          ev: [
            [10 - s, () => SND.opens(0.8)],
            [
              32 + s,
              p => {
                const z = p.c.size;
                SND.opens(1);
                half_(p, "shellTop", p.x, F0 - 200 * z, 0.72 * z, { vx: p.f * 500, vy: -1300, w: p.f * 8, life: 0.9, behind: 1 });
                half_(p, "shellBottom", p.x, F0, 0.72 * z, { vx: -p.f * 500, vy: -500, w: -p.f * 3, life: 0.9, behind: 1 });
              }
            ]
          ]
        })
      ),
      // the empty shell: she slips out of it, backwards, or past him. Stronger, it is thrown over him
      ...three("sp4", s =>
        s < 2
          ? B({
              name: "Empty Shell",
              st: 14,
              ac: 0,
              rc: 12,
              dmg: 0,
              noHit: 1,
              inv: [2, 15],
              through: s,
              keys: [
                [2.6, { y: -200, l: 6, n: 20, Su: -84, Sf: 20, w: -84, Nu: -96, Nf: 20, f: "closed" }],
                [
                  12,
                  s
                    ? {
                        x: 900,
                        y: -60,
                        Lx: S.Lx + 900,
                        Rx: S.Rx + 900,
                        l: 18,
                        p: 8,
                        n: 4,
                        Su: -150,
                        Sf: 20,
                        w: -160,
                        Nu: -170,
                        Nf: 10,
                        N: "open",
                        ca: -124,
                        cs: 1
                      }
                    : {
                        x: -560,
                        y: -40,
                        Lx: S.Lx - 560,
                        Rx: S.Rx - 560,
                        l: -12,
                        p: -6,
                        n: 10,
                        Su: -10,
                        Sf: 20,
                        w: 16,
                        Nu: 10,
                        Nf: 30,
                        N: "open",
                        ca: -56,
                        cs: 1
                      }
                ],
                [17, { ca: -90, l: 0, f: "calm" }]
              ],
              ev: [
                [
                  3,
                  p => {
                    varvaraKit.leave(p);
                    p.gT = 0.3;
                  }
                ]
              ]
            })
          : B({
              name: "Empty Shell",
              hit: "N",
              st: 15,
              ac: 5,
              rc: 26,
              dmg: 84,
              hs: 26,
              bs: 18,
              big: 1,
              cine: "nested",
              keys: [
                [8, { y: -220, l: -4, n: 10, tw: -0.8, Su: 150, Sf: 40, w: 150, Nu: 160, Nf: 40, N: "open", f: "closed", ca: -76, cs: 1 }],
                [13, { y: -240, x: -20 }],
                [
                  16,
                  {
                    x: 420,
                    Lx: S.Lx + 520,
                    Rx: S.Rx + 300,
                    y: -110,
                    l: 26,
                    p: 10,
                    n: 6,
                    tw: 0.5,
                    Su: 14,
                    Sf: 0,
                    w: 60,
                    Nu: 2,
                    Nf: 0,
                    ca: -124,
                    cs: 1,
                    f: "shout"
                  },
                  "x"
                ],
                [24, { l: 24, f: "calm" }]
              ]
            })
      ),
      super: B({
        name: "",
        rank: 5,
        super: 1,
        st: 9,
        ac: 9,
        rc: 40,
        dmg: 50,
        hs: 40,
        bs: 24,
        big: 1,
        inv: [0, 14],
        keys: [
          [5, { x: -20, y: -180, l: 6, n: 10, tw: -1, Su: -176, Sf: 20, w: -186, Nu: -20, Nf: 50, N: "open", f: "closed" }],
          [6, { wind: "s", flip: 1, f: "shout" }],
          [7.6, { flip: -1 }, "l"],
          [
            9.6,
            {
              flip: 1,
              x: 470,
              Lx: S.Lx + 540,
              Rx: S.Rx + 380,
              y: 0,
              l: 4,
              p: 4,
              n: -4,
              tw: 1,
              Su: 2,
              Sf: 0,
              w: 2,
              Nu: -182,
              Nf: 0,
              sa: 60,
              ca: -112,
              cs: 1
            },
            "x"
          ],
          [18, { x: 490, wind: "", sa: 20 }]
        ]
      }),
      // the bell: she falls as it does, wide end first
      jS: J({
        name: "The Bell",
        rank: 4,
        dive: 1,
        hit: "L",
        st: 10,
        ac: 34,
        rc: 10,
        dmg: 84,
        hs: 27,
        bs: 16,
        big: 1,
        kd: 1,
        reach: 420,
        ev: DIVE,
        keys: [
          [
            7,
            {
              l: 0,
              n: -8,
              Su: 40,
              Sf: 90,
              w: 110,
              Nu: 140,
              Nf: 90,
              N: "open",
              o: "up",
              Lh: -70,
              Ln: 70,
              Rh: -80,
              Rn: 70,
              f: "closed",
              sa: 0
            }
          ],
          [8, { wind: "s", f: "shout" }],
          [
            11,
            { rot: -24, l: -4, n: 12, Su: 118, Sf: 0, w: 120, Nu: 128, Nf: 0, Lh: -58, Ln: 0, Rh: -66, Rn: 0, Lr: 20, Rr: 20, sa: 74 },
            "x"
          ],
          [44, { rot: -26 }]
        ]
      })
    };
  }
};
