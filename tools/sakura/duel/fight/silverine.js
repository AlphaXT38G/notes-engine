// ── 銀 Silverine: a silver fork from a drowned banquet. Very upright, slow, then one blow like a spring ──
// Her own rule, on the tines (`kit`): her bow (H) and her long thrust (sp1) keep on the fork the one who did not guard. She lifts him,
// and the arrow held then says where he goes: far away, behind her, up, or into the ground. Her napkin is a chain that her poses lead
// (`ca` where it points, `cs` how much, body.js): it is what L, cL, cM and jL strike with (hit "C").
const SILV_ = "255,232,196", // the light of her candle
  SILV_COLD = "186,204,246"; // the shine of the silver
// silver struck: one clear partial, a colder one, and the ring that lasts
Object.assign(SND, {
  silver(k = 1, f = 1) {
    tone(2350 * f, 0.9, 0.07 * k);
    tone(3530 * f, 0.6, 0.05 * k, 0.004);
    tone(5210 * f, 0.35, 0.03 * k, 0.008);
    noise(0.03, 6400, "highpass", 0.18 * k);
  },
  cloth(k = 1) {
    noise(0.05, 2600, "bandpass", 0.5 * k, 0, 0.9, 2);
    noise(0.16, 900, "bandpass", 0.3 * k, 0.012, 0.7, 1.4);
  },
  cover() {
    tone(392, 2.6, 0.22, 0, 388);
    tone(1046, 1.9, 0.1);
    tone(1661, 1.3, 0.06);
    tone(2637, 0.8, 0.04);
    noise(0.05, 3000, "bandpass", 0.4);
  }
});
// ── the bell-cover: a dome of silver, drawn as her armour is: flat tones, a sharp light, a line of ink ──
// x, y: the middle of its rim. shut: 1 the light is out inside, only the edge shines
const cover_ = (g, x, y, w, h, al = 1, a = 0, shut = 0) => {
  if (al < 0.01 || w < 4) return;
  const dome = k => {
    g.beginPath();
    g.moveTo(-0.5 * w * k, 0);
    g.bezierCurveTo(-0.5 * w * k, -0.66 * h * k, -0.3 * w * k, -0.92 * h * k, 0, -0.92 * h * k);
    g.bezierCurveTo(0.3 * w * k, -0.92 * h * k, 0.5 * w * k, -0.66 * h * k, 0.5 * w * k, 0);
    g.closePath();
  };
  g.save();
  g.translate(x, y);
  g.rotate(a);
  g.globalAlpha = al;
  const L = shut ? ["#171331", "#262452", "#3b3d74", "#8f97c8"] : ["#2a2857", "#6c78b4", "#a9b6de", "#f4f6ff"],
    band = (x0, x1, c) => {
      g.fillStyle = c;
      g.beginPath();
      g.moveTo(x0 * w, 20);
      g.bezierCurveTo(x0 * w, -0.66 * h, x0 * 0.62 * w, -0.92 * h, x0 * 0.1 * w, -0.95 * h);
      g.lineTo(x1 * 0.1 * w, -0.95 * h);
      g.bezierCurveTo(x1 * 0.62 * w, -0.92 * h, x1 * w, -0.66 * h, x1 * w, 20);
      g.fill();
    };
  // its handle, a small pear
  g.fillStyle = L[1];
  g.strokeStyle = "#151130";
  g.lineWidth = 9;
  g.lineJoin = "round";
  g.beginPath();
  g.moveTo(-0.028 * w, -0.9 * h);
  g.quadraticCurveTo(-0.01 * w, -0.96 * h, -0.05 * w, -h);
  g.bezierCurveTo(-0.08 * w, -1.1 * h, 0.08 * w, -1.1 * h, 0.05 * w, -h);
  g.quadraticCurveTo(0.01 * w, -0.96 * h, 0.028 * w, -0.9 * h);
  g.fill();
  g.stroke();
  g.save();
  dome(1);
  g.clip();
  g.fillStyle = L[1];
  g.fillRect(-w, -1.1 * h, 2 * w, 1.2 * h);
  band(-0.52, -0.43, L[0]);
  band(-0.36, -0.16, L[2]);
  band(-0.3, -0.225, L[3]);
  band(-0.19, -0.175, L[3]);
  band(0.16, 0.52, L[0]);
  // the candles seen in it
  g.fillStyle = shut ? "rgba(255,190,110,.12)" : "rgba(255,190,110,.5)";
  band(0.33, 0.4, g.fillStyle);
  // the rim's shade
  g.fillStyle = L[0];
  g.fillRect(-w, -0.075 * h, 2 * w, 0.02 * h);
  g.restore();
  dome(1);
  g.stroke();
  g.fillStyle = L[2];
  g.beginPath();
  g.moveTo(-0.54 * w, -0.045 * h);
  g.lineTo(0.54 * w, -0.045 * h);
  g.quadraticCurveTo(0.565 * w, -0.012 * h, 0.54 * w, 0.02 * h);
  g.lineTo(-0.54 * w, 0.02 * h);
  g.quadraticCurveTo(-0.565 * w, -0.012 * h, -0.54 * w, -0.045 * h);
  g.fill();
  g.stroke();
  g.fillStyle = L[3];
  g.fillRect(-0.44 * w, -0.034 * h, 0.4 * w, 0.014 * h);
  g.restore();
};
// ── the table cloth: a long width of damask that runs along the ground from her hand ──
// from her hand (x0, y0) to x1, h how high its waves stand, w how far they have run. Each piece is a fold: lit, or in the shade
const drape_ = (g, x0, y0, x1, h, w, al = 1) => {
  if (al < 0.01 || Math.abs(x1 - x0) < 40) return;
  const N = 46,
    top = [],
    low = [],
    lit = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N,
      x = lerp(x0, x1, u),
      e = sm01(0, 0.16, u), // gathered in her hand, then it opens
      run = u * 15 - w * 13,
      wave = Math.sin(run) * (0.6 + 0.4 * Math.sin(u * 5)),
      y = lerp(y0, F0 - 6, 1 - Math.pow(1 - cl(u / 0.3), 2.4)),
      t = lerp(12, 74 + 22 * u, e);
    top.push([x, y - t - h * e * (1 - 0.4 * u) * Math.max(0, wave)]);
    low.push([x, Math.min(F0 + 10, y + 16 - h * 0.45 * e * Math.max(0, wave))]);
    lit.push(Math.cos(run) + 0.5 * Math.sin(u * 61));
  }
  const path = (a, z) => {
    g.beginPath();
    for (let i = a; i <= z; i++) g.lineTo(top[i][0], top[i][1]);
    for (let i = z; i >= a; i--) g.lineTo(low[i][0], low[i][1]);
    g.closePath();
  };
  g.save();
  g.globalAlpha = al;
  g.lineJoin = "round";
  for (let i = 0; i < N; i++) {
    const far = i / N,
      s = lit[i],
      wine = far > 0.86 + 0.03 * Math.sin(i * 2.1) ? 2 : far > 0.77 + 0.03 * Math.sin(i * 1.7) ? 1 : 0;
    g.fillStyle = [
      ["#8d85ba", "#c9c2e2", "#fff8ec"],
      ["#7d3c68", "#b35a7c", "#d98a9a"],
      ["#4e1238", "#7a1b40", "#a32c52"]
    ][wine][s > 0.55 ? 2 : s > -0.3 ? 1 : 0];
    path(i, i + 1);
    g.fill();
    g.strokeStyle = g.fillStyle;
    g.lineWidth = 2;
    g.stroke();
  }
  // the lines of its folds, then its outline
  g.strokeStyle = "rgba(70,56,120,.55)";
  g.lineWidth = 4;
  for (const [k, a, z] of [
    [0.3, 5, 34],
    [0.62, 9, 43]
  ]) {
    g.beginPath();
    for (let i = a; i < z; i++) g.lineTo(top[i][0], lerp(top[i][1], low[i][1], k + 0.12 * Math.sin(i * 0.7)));
    g.stroke();
  }
  path(0, N);
  g.strokeStyle = "#1b1238";
  g.lineWidth = 8;
  g.stroke();
  // its lace
  const d = Math.sign(x1 - x0);
  for (let i = 0; i < 5; i++) {
    const y = lerp(top[N][1], low[N][1], (i + 0.5) / 5);
    g.fillStyle = "#1b1238";
    g.beginPath();
    g.arc(x1 + d * 6, y, 15, 0, TAU);
    g.fill();
    g.fillStyle = "#c2607c";
    g.beginPath();
    g.arc(x1 + d * 6, y, 7, 0, TAU);
    g.fill();
  }
  g.restore();
};
// ── on the tines ──
// where he hangs, so that his belly is on them
const TINES_ = { T: 740, W: 800 },
  // the arrow, as it is asked for: up (or a jump), down, forward, back
  whither_ = (p, c) => (c.up || p.k.on.up ? "up" : c.down ? "down" : c.dir === p.f ? "far" : c.dir === -p.f ? "back" : ""),
  unhook_ = (p, o, vy = -500) => {
    p.k.on = null;
    if (o.st !== "hit" || o.po !== "held") return;
    o.y = Math.min(o.y, -4);
    o.vy = vy;
    o.vx = p.f * 260;
    setSt(o, "juggle", "fly", 5);
  },
  // the small lights at the four sides
  lozenge_ = (g, x, y, r, a, al, rgb) => {
    g.save();
    g.translate(x, y);
    g.rotate(a);
    g.globalAlpha = al;
    for (const [z, c] of [
      [1.7, `rgba(${rgb},.3)`],
      [1, `rgb(${rgb})`],
      [0.5, "#fff"]
    ]) {
      g.fillStyle = c;
      g.beginPath();
      g.moveTo(r * 1.5 * z, 0);
      g.quadraticCurveTo(r * 0.1 * z, -r * 0.1 * z, 0, -r * 0.62 * z);
      g.quadraticCurveTo(-r * 0.1 * z, -r * 0.1 * z, -r * 0.62 * z, 0);
      g.quadraticCurveTo(-r * 0.1 * z, r * 0.1 * z, 0, r * 0.62 * z);
      g.quadraticCurveTo(r * 0.1 * z, r * 0.1 * z, r * 1.5 * z, 0);
      g.fill();
    }
    g.restore();
  };
const silverineKit = {
  // while she holds him, her keys are the four ways out; a skill or the super drops him and strikes him as he falls
  ask(p, o, c) {
    const N = p.k.on;
    if (!N) {
      // thrown up: she follows him, as after a launcher
      if (c.id === "jump" && p.k.sent > 0 && p.st === "move" && p.s > p.mv.go) {
        p.k.sent = 0;
        p.jd = c.dir || 0;
        p.air = {};
        p.hop = true;
        p.vx = 0;
        setSt(p, "pre", "pre", 2);
        return true;
      }
      return false;
    }
    if (c.id === "jump") {
      N.up = 1;
      return true;
    }
    if (N.way !== undefined) return "wait";
    if (/^sp/.test(c.id) || (c.id === "super" && p.ki >= 200)) {
      unhook_(p, o, -700);
      setSt(p, "idle", "stand", 4);
      return false;
    }
    return "wait";
  },
  touch(p, o, m, g) {
    if (m.skewer && !g && o.hp > 0 && !p.k.had && !o.iced && phase === "fight") {
      p.k.on = { by: m.skewer, t: 0 };
      p.k.had = 1; // once in a combo
    }
    if (m.tug && !g) p.k.tug = 1;
  },
  hurt(p, o) {
    if (p.k.on) unhook_(p, o);
    p.k.tug = 0;
  },
  step(p, o, d) {
    const K = p.k,
      f = d * 60;
    if (!p.combo) K.had = 0;
    if (K.sent > 0) K.sent -= f;
    // the cloth pulled from under him: he falls towards her
    if (K.tug) {
      K.tug = 0;
      if (o.st === "juggle") {
        o.vx = -p.f * cl((Math.abs(o.x - p.x) - 520) * 1.5, 0, 1500);
        o.vy = -1250;
      }
    }
    // thrown far: the edge of the ground sends him back
    if (K.far) {
      if (o.st !== "juggle") K.far = 0;
      else if (Math.abs(o.x) >= ARENA - 30) {
        K.far = 0;
        o.vy = -1300;
        o.vx = -Math.sign(o.x) * 520;
        hs = 8;
        shk = 22;
        fxBoom(o.x, F0 + o.y - 760, 0.45, p.c.glow);
        SND.boom(0.6);
        say4(p, "Wall", "good");
      }
    }
    // the dive ends in the ground, on her tines: a moment upside down
    if (p.st === "land" && K.dive) {
      K.dive = 0;
      startMove(p, p.c.mv.plant_);
      p.touched = false;
    }
    if (p.mv && p.mv.key === "jS") K.dive = p.s > 9 ? 1 : 0;
    else if (p.st !== "land") K.dive = 0;
    const N = K.on;
    // (first the stop, on the image where the tines go in)
    if (!N || (!N.t && hs > 0)) return;
    if (phase !== "fight" || o.hp <= 0 || (N.t && (p.st !== "move" || !p.mv.tines))) {
      if (o.hp > 0) unhook_(p, o);
      K.on = null;
      return;
    }
    if (!N.t) {
      // (the blow is over, the stop too: she takes him up)
      startMove(p, p.c.mv["on" + N.by + "_"]);
      setSt(o, "hit", "held", 4);
      o.f = -p.f;
      o.vx = o.vy = o.push = 0;
      N.y = o.y;
      N.x = o.x;
      did(p, "caught");
      say4(p, "On the tines", "good");
      SND.silver(1.2);
    }
    N.t += f;
    o.stunT = 60;
    o.push = o.vx = o.vy = 0;
    // seen in time, he gets off, as from a throw
    if (N.t < 11 && o.techT > 0 && N.way === undefined) {
      K.on = null;
      o.y = 0;
      forget(o);
      apart(p, o);
      did(p, "off");
      return;
    }
    const at = at2(p, p.b, strikeAt(p.b, N.by, p.c.weapon)),
      u = sm01(0, 9, N.t),
      z = N.t < 24 ? Math.sin(N.t * 1.3) * 9 * (1 - N.t / 24) : 0;
    o.x = lerp(N.x, at[0] + p.f * 30, u) + z;
    o.y = Math.min(-30, lerp(N.y, at[1] - F0 + TINES_[N.by] * o.c.size, u));
    if (N.way === undefined && N.t >= 20) {
      N.way = whither_(p, p.c0 || {});
      startMove(p, p.c.mv[(N.way || "set") + N.by + "_"]);
      did(p, N.way || "set");
      SND.swish(0.5);
    }
    if (N.way !== undefined && p.s >= p.mv.go) silverineKit.send(p, o, N);
  },
  // the fork lets him go
  send(p, o, N) {
    const w = N.way,
      f = p.f;
    p.k.on = null;
    if (!w) {
      // let down on his feet; she is the first to move
      o.y = 0;
      setSt(o, "hit", "hitC", 5);
      o.stunT = p.mv.len - p.s + 9;
      return;
    }
    const y = o.y;
    o.inv = 0;
    land(p, o, {
      dmg: { far: 56, back: 46, up: 24, down: 62 }[w],
      hs: 24,
      rank: 3,
      big: 1,
      launch: w === "up" ? -2100 : w === "down" ? 0 : -900,
      spike: w === "down",
      hit: N.by,
      push: 1
    });
    if (scene_ || o.st !== "juggle") return;
    o.y = y;
    if (w === "far") {
      o.vx = f * 2700;
      o.vy = -760;
      p.k.far = 1;
    } else if (w === "back") {
      o.vx = -f * 1500;
      o.vy = -900;
    } else if (w === "up") {
      o.vx = f * 190;
      p.k.sent = 40;
    } else {
      o.y = -12;
      o.vx = f * 120;
      quake(p, (o.x - p.x) * f, 24);
      P_("crack", o.x, F0 + 10, 2.4, 200, 520, { add: 0, fade: 4, back: 1, asp: 2.6 });
      smoke_(o.x, F0 - 20, 9, 1500, { flat: 1, s: 130 });
    }
    SND.silver(1.1, 0.7);
  },
  draw(p, o, g, t) {
    const N = p.k.on;
    if (N && N.t && p.b) {
      const x = o.x,
        y = F0 + o.y - TINES_[N.by] * o.c.size,
        way = N.way === undefined ? whither_(p, p.c0 || {}) : N.way,
        al = cl(N.t / 6);
      for (const [w, a] of [
        ["far", p.f > 0 ? 0 : Math.PI],
        ["back", p.f > 0 ? Math.PI : 0],
        ["up", -Math.PI / 2],
        ["down", Math.PI / 2]
      ]) {
        const on = way === w,
          r = 430 + (on ? 40 : 0) + 14 * Math.sin(t * 9);
        if (N.way !== undefined && !on) continue;
        lozenge_(g, x + Math.cos(a) * r, y + Math.sin(a) * r, on ? 92 : 58, a, al * (on ? 1 : 0.72), p.c.glow);
      }
    }
    // the cloth along the ground
    const m = p.mv;
    if (m && m.cloth && p.b) {
      const [a, b, z, far] = m.cloth,
        s = p.s;
      if (s > a && s < z) {
        const h = at2(p, p.b, p.b.hands.N),
          k = s < b ? 1 - Math.pow(1 - (s - a) / (b - a), 3) : 1 - 0.55 * sm01(b + 3, z, s);
        drape_(g, h[0], h[1], h[0] + p.f * far * k, 90, s / 60, cl((z - s) / 5));
      }
    }
    // the cover that rises around her
    if (m && m.cover && p.b) {
      const [a, z, k] = m.cover,
        s = p.s;
      if (s > a && s < z) {
        const u = 1 - Math.pow(1 - cl((s - a) / 6), 3),
          e = cl((z - s) / 6);
        cover_(g, p.x + p.f * 60, F0 + 14 - (1 - e) * 260, 1120 * k * (0.7 + 0.3 * u), 1640 * k * u, 0.82 * e, (1 - u) * 0.1);
      }
    }
  },
  // the computer: against the edge he goes far, with room behind him she sends him up, or down when a little is enough
  play(p, o, a, c) {
    const N = p.k.on;
    if (N && N.t) {
      if (!N.ai) {
        const edge = ARENA - o.x * p.f;
        N.ai =
          level < 1 ? pick(["", "far", "down"]) : edge < 1100 ? pick(["far", "far", "down"]) : pick(["up", "up", "down", "back", "far"]);
      }
      c.cmd = null;
      c.dir = N.ai === "far" ? p.f : N.ai === "back" ? -p.f : 0;
      c.down = N.ai === "down";
      c.up = N.ai === "up";
    } else if (p.k.sent > 0 && p.st === "move" && p.s > p.mv.go + 1 && Math.random() < 0.2) c.cmd = { id: "jump", dir: p.f, s: 0 };
  },
  // and the one she holds: he knows a throw when he sees one
  against(p, o, a, c) {
    const N = p.k.on;
    if (!N || !N.t || N.out) return;
    if (N.t > 4) {
      N.out = 1;
      if (Math.random() < [0.02, 0.14, 0.3][level]) c.cmd = { id: "throw", s: 0 };
    }
  }
};
// ── the things of the table that stand in the room ──
// a table fork, as long as one of her tines (620), its points up: drawn once, in the faces and the ink line of the drawings
let fork__ = null;
const forkPic_ = () => {
  if (fork__) return fork__;
  const c = (fork__ = document.createElement("canvas"));
  c.width = 200;
  c.height = 660;
  const g = c.getContext("2d");
  g.translate(100, 20);
  g.lineJoin = g.lineCap = "round";
  const body = () => {
    g.beginPath();
    g.moveTo(-60, 4);
    g.quadraticCurveTo(-72, 120, -62, 190);
    g.quadraticCurveTo(-52, 262, -15, 284);
    g.quadraticCurveTo(-8, 330, -10, 400);
    g.quadraticCurveTo(-24, 500, -30, 566);
    g.quadraticCurveTo(-28, 616, 0, 620);
    g.quadraticCurveTo(28, 616, 30, 566);
    g.quadraticCurveTo(24, 500, 10, 400);
    g.quadraticCurveTo(8, 330, 15, 284);
    g.quadraticCurveTo(52, 262, 62, 190);
    g.quadraticCurveTo(72, 120, 60, 4);
    // the three gaps, from the right to the left
    for (const x of [36, 0, -36]) {
      g.lineTo(x + 11, 150);
      g.quadraticCurveTo(x, 172, x - 11, 150);
      if (x > -30) {
        g.lineTo(x - 13, 0);
        g.lineTo(x - 23, 0);
      }
    }
    g.closePath();
  };
  body();
  g.strokeStyle = "#1b1238";
  g.lineWidth = 14;
  g.stroke();
  g.fillStyle = "#8f9fd2";
  g.fill();
  g.save();
  g.clip();
  // lit from the left, night blue on the right, a thread of candle light at its edge
  for (const [x, w, c] of [
    [-80, 34, "#f6f8ff"],
    [-46, 14, "#c3cdf0"],
    [-20, 10, "#eef2ff"],
    [16, 12, "#eef2ff"],
    [28, 60, "#3c4a8c"],
    [56, 8, "#e8b56a"]
  ]) {
    g.fillStyle = c;
    g.fillRect(x, 0, w, 270);
  }
  g.fillStyle = "#f6f8ff";
  g.fillRect(-30, 270, 22, 360);
  g.fillStyle = "#3c4a8c";
  g.fillRect(6, 270, 26, 360);
  g.fillStyle = "#e8b56a";
  g.fillRect(21, 440, 5, 180);
  g.restore();
  g.fillStyle = "#e8b56a";
  g.strokeStyle = "#1b1238";
  g.lineWidth = 5;
  g.beginPath();
  g.rect(-17, 296, 34, 16);
  g.fill();
  g.stroke();
  g.beginPath();
  g.ellipse(0, 578, 13, 24, 0, 0, TAU);
  g.fill();
  g.stroke();
  return c;
};
const piece_ = (g, n, x, y, z, a, al = 1) => {
  if (n !== "fork") return extra_("silverine", g, n, x, y, z, a, al);
  g.save();
  g.translate(x, y);
  g.rotate(a);
  g.scale(z, z);
  g.globalAlpha = al;
  g.drawImage(forkPic_(), -100, -330);
  g.restore();
};
// a knife, a fork planted in the ground: it comes up (or down from the sky, from: how high), it shivers, it goes back
const planted_ = (n, x, z, life, o = {}) =>
  stand_({
    x,
    life,
    own: o.own,
    draw(g, q, u) {
      const t = q.t,
        d = o.from ? o.from * (1 - cl(t / 0.13)) : 0,
        up = o.from ? 1 : 1 - Math.pow(1 - cl(t / 0.09), 3),
        e = o.from ? cl(u * 9) : cl(u * 7),
        a = (o.a || 0) + 0.07 * Math.exp(-7 * Math.max(0, t - 0.12)) * Math.sin(t * 74),
        L = n === "knife" ? 520 : 620;
      g.save();
      g.beginPath();
      g.rect(q.x - 900, F0 - 6000, 1800, 6000 + 16 + (o.dy || 0));
      g.clip();
      piece_(
        g,
        n,
        q.x + Math.sin(a) * L * z * 0.36,
        F0 + (o.dy || 0) - d - (L * 0.43 - L * (1 - up * e)) * z,
        z,
        n === "knife" ? (o.from ? Math.PI / 2 : -Math.PI / 2) + a : (o.from ? Math.PI : 0) + a
      );
      g.restore();
    }
  });
// something of the table thrown in the air: it turns and falls
const tossed_ = (n, x, y, vx, vy, z = 0.7, life = 1.1) =>
  stand_({
    x,
    y,
    vx,
    vy,
    life,
    vr: rnd(-11, 11),
    r: rnd(0, 6),
    step(q, d) {
      q.vy += 4200 * d;
      q.x += q.vx * d;
      q.y += q.vy * d;
      q.r += q.vr * d;
      if (q.y > F0 - 20 && q.vy > 0) {
        if (n === "plate" && !q.broke) {
          q.broke = 1;
          q.t = q.life;
          shards_(q.x, F0 - 30, 7, 900);
          return;
        }
        q.y = F0 - 20;
        q.vy *= -0.4;
        q.vx *= 0.6;
        SND.silver(0.4, rnd(0.8, 1.3));
      }
    },
    draw(g, q, u) {
      piece_(g, n, q.x, q.y, z, q.r, cl(u * 6));
    }
  });
// porcelain that breaks
const shards_ = (x, y, n, v) => {
  for (let i = 0; i < n; i++) {
    const a = rnd(0, TAU),
      s = v * rnd(0.4, 1.3);
    P_("rock", x, y, rnd(0.5, 1), rnd(22, 54), 14, {
      add: 0,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - v * 0.6,
      g: 3600,
      ro: rnd(0, 6),
      vr: rnd(-14, 14),
      asp: rnd(0.4, 0.8),
      fade: 5,
      floor: 4,
      rgb: i % 3 ? "250,248,255" : "120,146,214"
    });
  }
  noise(0.12, 3600, "highpass", 0.3, 0, 1, 2);
  SND.silver(0.5, 1.6);
};
// drops of wax, sparks of a candle
const wax_ = (x, y, n, v, o = {}) => {
  for (let i = 0; i < n; i++) {
    const a = rnd(0, TAU),
      s = v * rnd(0.2, 1.2);
    P_(i % 3 ? "dot" : "streak", x, y, rnd(0.25, 0.7), rnd(8, 22), 3, {
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - (o.up || 200),
      g: 1500,
      drag: 1.4,
      run: i % 3 ? 0 : 0.05,
      rgb: i % 4 ? "255,206,130" : "255,246,226"
    });
  }
};
// ── her staged moves ──
// he hangs on what she holds him with (by: "T" the tines, "W" the fork)
const hung_ = (p, v, by, k = 1) => {
  if (!p.b) return;
  const at = at2(p, p.b, strikeAt(p.b, by, p.c.weapon));
  v.x = lerp(v.x, at[0] + p.f * 30, k);
  v.y = Math.min(-20, lerp(v.y, at[1] - F0 + TINES_[by] * v.c.size, k));
};
// a cover that falls from the sky on x (at once `down` images later) and stays: q.hit makes it ring, q.up takes it away
const lid_ = (x, life, o = {}) => {
  const q = {
    x,
    life,
    hit: -9,
    up: 1e9,
    draw(g, q) {
      const s = q.t * 60,
        d = 2700 * Math.pow(1 - cl(s / (o.down || 9)), 2),
        u = Math.max(0, s - q.up),
        e = s - q.hit,
        a = 0.05 * Math.exp(-e * 0.14) * Math.sin(e * 1.1) + u * (o.spin || 0) * 0.02;
      cover_(
        g,
        q.x + u * (o.spin || 0) * 16,
        F0 + 22 - d - u * u * (o.rise || 5) - u * 40,
        1240,
        1760,
        o.al ? lerp(1, o.al, sm01(12, 26, s)) : 1,
        a,
        o.shut ? sm01(6, 26, s) : 0
      );
      // one gleam goes round it
      if (o.shut && s > 24 && u <= 0) {
        const z = cl((s - 24) / 26),
          X = q.x - 560 + 400 * z,
          Y = F0 - 300 - 1000 * Math.sin(z * 1.5);
        lozenge_(g, X, Y, 90 + 60 * Math.sin(z * Math.PI), Math.PI / 2, Math.sin(z * Math.PI), SILV_);
        lozenge_(g, X, Y, 60 * Math.sin(z * Math.PI), 0, Math.sin(z * Math.PI), "255,255,255");
      }
    }
  };
  stand_(q);
  return STAND[STAND.length - 1];
};
// his plate: porcelain as wide as he is tall. What is behind his feet is left out: the picture is laid over him
const plate_ = (x, life) =>
  stand_({
    x,
    life,
    draw(g, q, u) {
      const k = cl((q.t * 60) / 5),
        w = 900 * (k + 0.12 * Math.sin(k * Math.PI)),
        h = 96;
      g.save();
      g.globalAlpha = cl(u * 8);
      g.beginPath();
      g.rect(q.x - 1000, F0 - 200, 720, 400);
      g.rect(q.x + 280, F0 - 200, 720, 400);
      g.rect(q.x - 281, F0 + 14, 562, 200);
      g.clip();
      for (const [z, c, y] of [
        [1, "#15102c", 16],
        [0.985, "#8f9acb", 9],
        [0.975, "#f3f0fb", 0],
        [0.93, "#3f58ae", 0],
        [0.9, "#f3f0fb", 0],
        [0.87, "#d3a65c", 0],
        [0.86, "#f8f5ff", 0],
        [0.64, "#b6b1d2", 3],
        [0.62, "#e6e2f2", 7]
      ]) {
        g.fillStyle = c;
        g.beginPath();
        g.ellipse(q.x, F0 + 14 + y, w * z, h * z, 0, 0, TAU);
        g.fill();
      }
      g.fillStyle = "rgba(63,88,174,.8)";
      for (let i = 0; i < 44; i++) {
        const a = (i / 44) * TAU;
        g.beginPath();
        g.ellipse(q.x + Math.cos(a) * w * 0.75, F0 + 14 + Math.sin(a) * h * 0.75, 22, 6, 0, 0, TAU);
        g.fill();
      }
      g.restore();
    }
  });
// a candle that lights: its stick, its flame, its light on what is around
const candle_ = (x, z, life, i) => {
  stand_({
    x,
    life,
    draw(g, q, u) {
      const e = cl(q.t / 0.08) * cl(u * 7);
      extra_("silverine", g, "candle", q.x, F0 + 30 - 210 * z, z, 0, e);
    }
  });
  P_("glow", x, F0 - 400 * z, life, 300 * z, 560 * z, { rgb: "255,176,92", al: 0.7, back: 1 });
  wax_(x, F0 - 420 * z, 7, 700);
  SND.star(i % 9);
};
const silverine_ = {
  // the throw: taken at the collar, one turn of a waltz, and let go
  throw: {
    len: 76,
    steps: o =>
      steps_(
        [
          0,
          (p, v) => {
            act(p, "waltz", 3);
            act(v, "held", 2);
            v.f = -p.f;
            scene_.x0 = v.x;
            look_("mid", 780, 1900, 9);
            SND.cloth(1);
          }
        ],
        [13, () => (SND.bell(), SND.swish(0.8))],
        [
          38,
          (p, v, k) => {
            k(o.dmg);
            act(v, "fly", 2);
            v.vx = p.f * 1650;
            v.vy = -900;
            SND.cloth(1.6);
            SND.silver(1);
            spk(v.x, F0 + v.y - 700, 18, 1500, "hot", 200);
            ring(v.x, F0 + v.y - 760, 640, p.c.glow, 0.35);
            shk = Math.max(shk, 14);
            hs = 5;
            look_("mid", 820, 2300, 9);
          }
        ],
        [62, () => {}]
      ),
    each(p, v, t) {
      if (t >= 38) return;
      const a = sm01(10, 34, t) * TAU,
        e = sm01(0, 9, t);
      v.x = lerp(scene_.x0, p.x + p.f * 420 * Math.cos(a), e);
      v.y = -110 * e - 60 * Math.sin(a / 2);
      if (t > 14 && t < 34) v.f = -p.f * (Math.cos(a) < 0 ? -1 : 1);
    }
  },
  // Pique, stronger: lifted, turned as on a spit, thrown up, and the fork waits for him to come down
  pique: {
    len: 132,
    beats: [88],
    k: 1.5,
    steps: () =>
      steps_(
        [
          0,
          (p, v, k) => {
            k(36);
            stage_("speed", SILV_);
            v.f = -p.f;
            act(v, "held", 2);
            act(p, "onW_", 2);
            look_("mid", 1000, 2200, 10);
            crash_(p, v.x, F0 - 800, 0.5, { n: 3, hs: 6 });
            SND.silver(1.5);
          }
        ],
        ...[20, 29, 38].map((t, i) => [
          t,
          (p, v, k) => {
            k(11);
            scene_.kick = t;
            v.flash = 0.7;
            SND.silver(1.2, 0.8 + i * 0.2);
            wax_(v.x, F0 + v.y - 760, 14, 1700);
            hs = 3;
            shk = Math.max(shk, 8);
          }
        ]),
        [46, p => (act(p, "upW_", 3), jumpTo(p, 2), look_("mid", 1330, 3300, 7))],
        [
          54,
          (p, v) => {
            scene_.y0 = v.y;
            act(v, "fly", 3);
            SND.swish(1.2);
            ring(v.x, F0 + v.y - 700, 620, SILV_, 0.35);
          }
        ],
        [70, () => (slow_(0.3, 0.4), SND.slowIn())],
        cut_(88, "sp10", {
          dmg: 52,
          lead: 11,
          hs: 12,
          shk: 24,
          big: 1,
          v: "fly",
          fx(p, v, x, y) {
            crash_(p, x, y, 1.1, { n: 7 });
            wax_(x, y, 50, 3600);
            SND.silver(2, 0.7);
            v.vy = -800;
            v.vx = p.f * 1900;
            look_("mid", 900, 2500, 12);
          }
        }),
        [112, () => stage_("speed", SILV_, 0)]
      ),
    each(p, v, t) {
      if (t < 54) {
        hung_(p, v, "W", t < 8 ? 0.35 : 1);
        v.y += 26 * Math.exp(-(t - (scene_.kick || -99)) * 0.25) * Math.sin(t * 2);
      } else if (t < 88) {
        const u = (t - 54) / 34;
        v.y = lerp(scene_.y0, -130, u * u) - 620 * Math.sin(Math.PI * Math.min(1, u * 1.02)) * (1 - 0.25 * u);
      }
    }
  },
  // Service, stronger: the cover is put on him, she strikes it three times, and takes it off
  service: {
    len: 136,
    beats: [94],
    k: 1.5,
    steps: (o, p) =>
      steps_(
        [
          0,
          (p, v, k) => {
            k(28);
            stage_("void");
            v.f = -p.f;
            v.y = 0;
            act(v, "hitC", 3);
            act(p, "beat1", 4);
            scene_.x = v.x;
            look_("mid", 820, 2300, 10);
            scene_.lid = lid_(v.x, 132 / 60, { down: 9, spin: 2.2 * p.f, rise: 7, al: 0.55 });
          }
        ],
        [
          9,
          (p, v, k) => {
            k(12);
            quake(p, (v.x - p.x) * p.f, 22);
            SND.cover();
            smoke_(v.x, F0 - 20, 10, 1500, { flat: 1, s: 130 });
          }
        ],
        ...[32, 47, 62].map((t, i) =>
          cut_(t, "M", {
            dmg: 15,
            lead: 7,
            d: m_(p, "M").reach + 330,
            v: 0,
            hs: 5,
            shk: 12,
            fx(p, v) {
              const x = v.x - p.f * 560;
              scene_.lid.hit = scene_.lid.t * 60;
              SND.cover();
              SND.silver(1.4, 0.8 + 0.18 * i);
              ring(x, F0 - 800, 520 + 160 * i, SILV_, 0.4);
              wave_(x, F0 - 800, 0.7, 0.5);
              wax_(x, F0 - 800, 16, 2000);
            }
          })
        ),
        [74, p => (act(p, "stand", 8), look_("mid", 900, 1900, 5))],
        cut_(94, "cH", {
          dmg: 52,
          lead: 12,
          hs: 12,
          shk: 24,
          big: 1,
          v: "fly",
          fx(p, v, x, y) {
            scene_.lid.up = scene_.lid.t * 60;
            stage_("burst", SILV_);
            crash_(p, x, y, 1.1, { n: 7 });
            SND.cover();
            SND.silver(2, 0.7);
            wax_(x, y, 46, 3300, { up: 900 });
            v.y = -60;
            v.vy = -2100;
            v.vx = p.f * 700;
            look_("mid", 1050, 2800, 12);
          }
        }),
        [118, () => stage_("burst", SILV_, 0)]
      )
  },
  // La Nappe, stronger: all that was on the table goes up with him, slowly; then both hands bring him down
  nappe: {
    len: 132,
    beats: [96],
    k: 1.5,
    steps: () =>
      steps_(
        [
          0,
          (p, v, k) => {
            k(24);
            stage_("speed", SILV_);
            v.f = -p.f;
            act(p, "sp30", 2);
            jumpTo(p, 17);
            act(v, "fly", 4);
            look_("mid", 1020, 2500, 9);
            slow_(0.5, 0.35);
            SND.cloth(2);
            SND.slowIn();
            for (let i = 0; i < 9; i++)
              tossed_(
                ["plate", "knife", "fork"][i % 3],
                v.x + (i - 4) * 170,
                F0 - 60,
                rnd(-300, 300),
                -rnd(1500, 2500),
                i % 3 ? 0.62 : 1.15,
                1.5
              );
          }
        ],
        [30, p => (act(p, "stand", 8), look_("mid", 1040, 2450, 7))],
        cut_(50, "L", { dmg: 14, v: "fly", hs: 4, d: 640 }),
        cut_(66, "K", { dmg: 18, v: "fly", hs: 5, d: 700, fx: (p, v, x, y) => (wax_(x, y, 14, 1900), SND.silver(1.2)) }),
        [78, () => (stage_("void"), slow_(0.25, 0.4))],
        cut_(96, "fH", {
          dmg: 54,
          lead: 15,
          hs: 13,
          shk: 26,
          big: 1,
          v: "fall",
          fx(p, v) {
            v.y = 0;
            v.s = 5;
            stage_("burst", SILV_);
            crash_(p, v.x, F0 - 160, 1.1, { n: 7 });
            quake(p, (v.x - p.x) * p.f, 30);
            shards_(v.x, F0 - 60, 26, 2600);
            wax_(v.x, F0 - 80, 30, 2600, { up: 900 });
            P_("crack", v.x, F0 + 10, 2.4, 260, 700, { add: 0, fade: 4, back: 1, asp: 2.6 });
            SND.silver(2, 0.6);
            look_("mid", 640, 2100, 12);
          }
        }),
        [116, () => stage_("burst", SILV_, 0)]
      ),
    each(p, v, t) {
      if (t < 96) v.y = -40 - 560 * sm01(0, 44, t) - 40 * Math.sin(t * 0.1) + 120 * sm01(84, 96, t);
    }
  },
  // Couverts, stronger: the table is laid around him, piece by piece; she comes down on it, head first
  couverts: {
    len: 140,
    beats: [98],
    k: 1.5,
    steps: () =>
      steps_(
        [
          0,
          (p, v, k) => {
            k(20);
            stage_("banquet");
            v.f = -p.f;
            v.y = 0;
            act(v, "hitH", 2);
            v.ts = 9;
            v.tk = 0.4;
            scene_.x = v.x;
            scene_.p0 = p.x;
            plate_(v.x, 128 / 60);
            SND.silver(1, 0.7);
            look_(v, 760, 2100, 10);
          }
        ],
        ...[10, 17, 24, 31, 38, 45].map((t, i) => [
          t,
          (p, v, k) => {
            k(8);
            const s = i % 2 ? 1 : -1;
            planted_(i % 3 === 2 ? "knife" : "fork", scene_.x + s * (330 + 150 * (i >> 1)), 1.5 + 0.14 * (i >> 1), (124 - t) / 60, {
              from: 2600,
              a: s * 0.1,
              dy: 10
            });
            act(v, i % 2 ? "hitL" : "hitH", 1);
            SND.silver(1.2, 0.8 + i * 0.1);
            SND.star(i);
            hs = 3;
            shk = Math.max(shk, 9);
          }
        ]),
        [50, p => ((p.gT = 0.4), look_("mid", 1190, 2950, 7))],
        [
          58,
          p => {
            act(p, "jS", 5);
            SND.swish(1.2);
            p.gT = 0.5;
          }
        ],
        [84, () => (slow_(0.25, 0.4), SND.slowIn())],
        [
          98,
          (p, v, k) => {
            v.ts = 0;
            v.tk = 1;
            k(54);
            p.y = 0;
            act(p, "plant_", 1);
            act(v, "fall", 1);
            v.s = 5;
            crash_(p, scene_.x, F0 - 260, 1.2, { n: 8 });
            quake(p, (scene_.x - p.x) * p.f, 32);
            shards_(scene_.x, F0 - 60, 34, 3200);
            wax_(scene_.x, F0 - 100, 40, 3000, { up: 900 });
            STAND = STAND.filter(q => q.own); // the plate broke, and what stood around it is thrown
            for (let i = 0; i < 6; i++)
              tossed_(i % 3 === 2 ? "knife" : "fork", scene_.x + (i - 2.5) * 220, F0 - 300, (i - 2.5) * 420, -rnd(1500, 2400), 0.8, 1);
            SND.cover();
            SND.silver(2, 0.6);
            look_("mid", 700, 2200, 12);
          }
        ],
        [122, () => stage_("banquet", "", 0)]
      ),
    each(p, v, t, f) {
      if (t < 98) v.x = scene_.x;
      const to = scene_.x - p.f * 160;
      if (t > 50 && t < 98) {
        const u = (t - 50) / 48;
        p.x = lerp(scene_.p0, to, sm01(0, 0.8, u));
        p.y = -1060 * Math.sin(Math.PI * Math.pow(u, 0.8)) - 60 * (1 - u);
        if (t < 90 && p.shown) p.s = Math.min(p.s, 14);
      }
    }
  },
  // Le Dernier Service: in the dark she lights the candles, the hall comes back; his plate, his knives and forks; then the cover
  super: {
    len: 384,
    beats: [300],
    k: 3,
    steps: () =>
      steps_(
        [
          0,
          (p, v) => {
            stage_("void");
            v.f = -p.f;
            act(v, "hitL", 2);
            v.ts = 9;
            v.tk = 0.25;
            scene_.x = v.x;
            scene_.p0 = v.x - p.f * 1040;
            look_("mid", 780, 2000, 10);
            SND.wind();
            SND.silver(1.4, 0.6);
          }
        ],
        [12, p => act(p, "beat1", 8)],
        // the candles, two by two, from them to the walls
        ...[18, 26, 34, 42, 50, 58].map((t, i) => [
          t,
          (p, v) => {
            const m = (scene_.p0 + scene_.x) / 2;
            for (const s of [-1, 1]) candle_(m + s * (900 + i * 330), 1.5 - i * 0.12, (232 - t) / 60, i + (s > 0 ? 0 : 2));
            if (i > 1) look_("mid", 860, 2100 + i * 130, 5);
          }
        ]),
        [
          66,
          (p, v) => {
            stage_("banquet");
            washIt("255,214,150", 0.35);
            SND.gong();
            kanji("宴", "#ffe8c4", 800);
            act(p, "stand", 10);
            v.tk = 0.4;
            act(v, "hitH", 6);
            wave_((p.x + v.x) / 2, F0 - 900, 1.4, 0.9);
          }
        ],
        // his plate
        [
          88,
          (p, v, k) => {
            k(10);
            plate_(scene_.x, (308 - 88) / 60);
            act(p, "sp40", 5);
            SND.silver(1.6, 0.7);
            SND.drum(0.7);
            shk = Math.max(shk, 10);
            look_(v, 760, 2100, 7);
          }
        ],
        // the silver falls around him, each piece on its note
        ...[104, 114, 124, 133, 142, 150, 158, 165, 172, 178].map((t, i) => [
          t,
          (p, v, k) => {
            k(9);
            const s = i % 2 ? 1 : -1,
              n = i >> 1;
            planted_(i % 4 > 1 ? "knife" : "fork", scene_.x + s * (300 + 118 * n), 1.35 + 0.16 * n, (236 - t) / 60, {
              from: 3000,
              a: s * (0.06 + 0.03 * n),
              dy: n % 2 ? 26 : 6
            });
            v.tk = 0.7;
            act(v, i % 2 ? "hitL" : "hitH", 1);
            SND.silver(1.1, 0.7 + i * 0.08);
            SND.star(i);
            hs = 3;
            shk = Math.max(shk, 9);
            P_("glow", scene_.x + s * (300 + 118 * n), F0 - 60, 0.3, 160, 380, { rgb: SILV_ });
            if (i === 5) look_("mid", 860, 2500, 6);
          }
        ]),
        [196, p => (act(p, "sp40", 6), look_("mid", 900, 2700, 6))],
        // the cover: dark, one gleam
        [
          206,
          (p, v) => {
            scene_.lid = lid_(scene_.x, (384 - 206) / 60, { down: 10, shut: 1, rise: 6 });
            v.tk = 0;
          }
        ],
        [
          216,
          (p, v, k) => {
            k(16);
            quake(p, (scene_.x - p.x) * p.f, 30);
            SND.cover();
            smoke_(scene_.x, F0 - 20, 16, 2000, { flat: 1, s: 160 });
            hs = 8;
          }
        ],
        [
          232,
          p => {
            stage_("void");
            act(p, "sp40", 12);
            look_(scene_.x - p.f * 420, 860, 2100, 3);
            SND.wind();
          }
        ],
        [250, () => SND.bell()],
        [262, p => (act(p, "H", 10), SND.drum(0.7))],
        [
          276,
          p => {
            // it lifts, and the four tines are there
            scene_.lid.up = scene_.lid.t * 60;
            jumpTo(p, m_(p, "H").st - 6);
            SND.swish(1.2);
            SND.silver(1.6, 1.4);
            slow_(0.5, 0.3);
            look_("mid", 860, 1900, 9);
          }
        ],
        [
          300,
          (p, v, k) => {
            v.ts = 0;
            v.tk = 1;
            STAND = STAND.filter(q => q.own);
            k(116);
            kanji("銀", "#fff0d2", 900);
            stage_("burst", SILV_);
            crash_(p, v.x, F0 - 780, 1.5, { n: 10, hs: 24 });
            shards_(v.x, F0 - 80, 46, 4000);
            wax_(v.x, F0 - 780, 90, 5000, { up: 900 });
            for (let i = 0; i < 10; i++)
              tossed_(
                ["plate", "knife", "fork"][i % 3],
                v.x + (i - 4.5) * 90,
                F0 - 400,
                (i - 4.5) * 420,
                -rnd(1700, 3000),
                i % 3 ? 0.9 : 1.3,
                1.2
              );
            SND.cover();
            SND.gong();
            SND.boom(1.1);
            act(v, "fly", 1);
            v.y = -4;
            v.vy = -2100;
            v.vx = p.f * 800;
            look_("mid", 1050, 2900, 14);
          }
        ],
        [342, () => stage_("banquet", "", 0)]
      ),
    each(p, v, t, f) {
      if (t < 300) {
        v.x = scene_.x;
        p.x = glide_(p.x, scene_.p0, t < 90 ? 0.05 : 0.2, f);
      }
      // the bow waits, at the top
      if (t > 262 && t < 294 && p.shown) p.s = Math.min(p.s, m_(p, "H").st - 5);
      if (t > 294 && t < 300 && p.s < m_(p, "H").st - 4) jumpTo(p, m_(p, "H").st - 4);
      if (t > 262 && t < 300) p.x = scene_.x - p.f * 860;
    }
  }
};
CH.silverine = {
  name: "SILVERINE",
  kanji: "銀",
  style: "Fork",
  line: "The last banquet's silver: she bows, and you hang on the tines. Then you choose nothing: she does.",
  superName: "Le Dernier Service",
  // what only she can do, as the menu says it (L M H K S...: her keys; ~: a word between two)
  own: {
    name: "On the tines",
    keys: ["H", "~then an arrow"],
    text: "Her bow and her long thrust keep on the fork whoever did not guard. Hold an arrow: far, behind her, up, or into the ground."
  },
  place: "banquet", // her hall (arenas.js)
  size: 0.95,
  hp: 1120,
  power: 1.13, // slow gestures, few openings: the blow she was waiting for must count
  walk: 560,
  back: 480,
  jump: 2330,
  w: 560,
  tall: 1430,
  hurt: 165,
  eye: 190,
  leg: 0.8,
  lie: -490,
  glow: SILV_,
  core: "255,250,238",
  stars: [4, 3, 4],
  // tines: their tips, in the drawing of her head
  weapon: { tip: [574, 0], near: [250, 0], butt: -284, deep: 34, slide: 150, tines: [540, -90] },
  // a fencer of the court: the point before her, the napkin held away
  S: { y: -70, p: -2, l: -4, n: 6, tw: 0.1, Su: -48, Sf: 44, w: 14, Nu: -140, Nf: 44, Lx: 190, Rx: -150, Rr: -6 },
  C: { y: -330, p: 8, l: 24, n: 2, tw: 0.1, Su: -40, Sf: 60, w: 12, Nu: -130, Nf: 40, Lx: 180, Rx: -200, Rr: -30 },
  AIR: { l: 4, p: 2, n: 0, Lh: -50, Ln: 46, Rh: -112, Rn: 40, Lr: -40, Rr: -56, Su: -30, Sf: 40, w: 20, Nu: 160, Nf: -16 },
  TUCK: { Lh: -34, Ln: 80, Rh: -74, Rn: 84, l: 14 },
  BALL: { Lh: -16, Ln: 96, Rh: -34, Rn: 98, l: 30, n: 34, Su: -70, Sf: 60, w: 176, Nu: -40, Nf: 90 },
  DROP: { Lh: -74, Ln: 14, Rh: -98, Rn: 24, Lr: -30, Rr: -40, l: 4 },
  GUARD: { y: -90, l: -8, p: -2, n: 14, tw: 0.1, Su: -26, Sf: 78, w: 100, Nu: -30, Nf: 84, Nk: 1, Ng: 210, Lx: 170, Rx: -170, o: "front" },
  CGUARD: { y: -340, l: 12, p: 6, n: 10, Su: -20, Sf: 70, w: 92, Nu: -30, Nf: 84, Nk: 1, Ng: 210, Lx: 190, Rx: -200, Rr: -30, o: "front" },
  JOLT: { Su: -34, Sf: 92, w: 114 },
  PARRY: { y: -60, l: -12, n: 4, tw: -0.4, Su: -40, Sf: 84, w: 128, Nu: -150, Nf: 40, Lx: 170, Rx: -170, f: "calm" },
  BEAT: [
    [{ w: 130 }, { y: -90, l: 8, tw: 0.6, Su: -4, Sf: 14, w: 18, x: 40 }, { w: 6 }],
    [{ Su: -80, w: -30 }, { y: -50, l: -8, tw: 0.4, Su: 62, Sf: 14, w: 74, x: 26 }, { w: 84 }],
    [{ Su: 30, Sf: 60, w: 140 }, { y: -150, l: 20, tw: 0.4, Su: -46, Sf: 12, w: -40, x: 30 }, { w: -48 }]
  ],
  G: { s: 120, up: 26, run: 210, runUp: 76 },
  gait: { bob: 5, sway: 0.7 },
  RUN: { y: -130, l: 30, p: 14, n: 16, Su: -150, Sf: 30, w: -166, Nu: -170, Nf: 20 },
  stride: { bob: 20, tw: 0.12 },
  last: { move: "H", from: 1010, line: -0.16, quake: 520 },
  ai: { far: ["sp1", "sp4", "sp3", "sp4"] },
  rush: { keys: ["L", "M", "K", "L", "cM", "M"], gap: 18, end: "cH" },
  kit: silverineKit,
  // a knife of the table: the light on the cloth, then the blade
  trap(g, s, t) {
    if (s.kind !== "knife") return false;
    if (s.t < 0) return true;
    const k = cl(s.t / 0.72);
    if (s.t < 0.72) {
      const r = 250 - 130 * k,
        c = ["255,120,60", "255,196,96"];
      for (let i = 0; i < 2; i++) {
        g.fillStyle = `rgba(${c[i]},${(0.2 + 0.5 * k) * (i ? 0.9 : 0.6)})`;
        g.beginPath();
        g.ellipse(s.x, F0 + 6, r * (i ? 0.55 : 1), (r * (i ? 0.55 : 1)) / 6, 0, 0, TAU);
        g.fill();
      }
      // a slit of light that opens where the blade will come
      g.fillStyle = `rgba(255,246,214,${0.35 + 0.65 * k})`;
      g.beginPath();
      g.moveTo(s.x - 12 - 100 * k, F0 + 6);
      g.quadraticCurveTo(s.x, F0 - 12 * k, s.x + 12 + 100 * k, F0 + 6);
      g.quadraticCurveTo(s.x, F0 + 6 + 14 * k, s.x - 12 - 100 * k, F0 + 6);
      g.fill();
      if (Math.random() < 0.3) P_("dot", s.x + rnd(-r, r) * 0.7, F0, 0.4, 14, 3, { vy: -rnd(200, 700), rgb: "255,190,100" });
    }
    return true;
  },
  // what flies when she hits: drops of light, and the silver rings
  pop(p, x, y, k) {
    wax_(x, y, (12 * k) | 0, 1700 * k);
    SND.silver(0.7 * k, k > 1.3 ? 0.75 : rnd(0.94, 1.1));
  },
  po(S, C, c, back) {
    return {
      // she hardly breathes: the point of the fork draws a small circle, the flame leans
      stand: cycle(
        S,
        [
          [0, { y: S.y, l: S.l, n: S.n, w: S.w, Su: S.Su, Nu: S.Nu }],
          [0.25, { w: S.w + 3, n: S.n + 1.5 }],
          [0.5, { y: S.y - 7, l: S.l + 1, w: S.w + 1, Su: S.Su + 3, Nu: S.Nu - 4, n: S.n + 2 }],
          [0.75, { w: S.w - 3, n: S.n }]
        ],
        200
      ),
      // bowed, her light out; it catches, she stands up, the point comes down on him
      intro: c(
        [
          [20, { n: 74 }],
          [26, { f: "shout" }],
          [34, { l: 34, p: 14, n: 40 }],
          [40, { f: "calm" }],
          [58, { y: -14, l: -12, p: -4, n: -16, Su: 74, Sf: 10, w: 88, Nu: -150, Nf: 20, Lx: 130, Rx: -120 }, "s"],
          [66, { w: 92 }],
          [84, { ...S }, "s"]
        ],
        88,
        {
          ...S,
          y: -120,
          p: 24,
          l: 52,
          n: 78,
          Su: -110,
          Sf: 20,
          w: -120,
          Nu: 172,
          Nf: -16,
          Lx: 130,
          Rx: -170,
          Rr: -20,
          f: "closed",
          o: "bow"
        }
      ),
      // the service is over: a deep curtsy, then upright, her light shut
      win: c(
        [
          [16, { y: -20, l: -8, n: -10, Su: -60, Sf: 16, w: -78, Nu: -240, Nf: 20, Lx: 90, Rx: -110, f: "shout" }, "s"],
          [22, { f: "calm" }],
          [42, { y: -240, p: 14, l: 34, n: 40, Su: -160, Sf: 10, w: -168, Nu: -192, Nf: -10, Lx: 150, Rx: -240, Rr: -46, o: "bow" }, "s"],
          [62, { n: 44 }],
          [92, { y: -20, p: -2, l: -6, n: 0, Su: -66, Sf: 20, w: 96, Nu: -120, Nf: 60, Lx: 80, Rx: -90, Rr: 0, o: "" }, "s"],
          [104, { f: "closed" }]
        ],
        1e6
      ),
      grab: c(
        [
          [4, { Lx: S.Lx + 110, x: 90, y: -130, l: 14, p: 6, tw: 0.9, Nu: 6, Nf: 8, N: "open", Su: -140, Sf: 30, w: 110, f: "shout" }, "x"],
          [12, { Nu: 8 }],
          [18, { Lx: S.Lx + 110 }],
          [23, { Ly: 20 }],
          [29, { ...back, x: 90, Lx: S.Lx + 90, Rx: S.Rx + 90 }, "s"]
        ],
        29
      ),
      // held at the collar: she turns once on herself, as in a waltz, and lets go
      waltz: c(
        [
          [5, { y: -40, l: -8, p: -2, n: 6, tw: 0.8, Nu: 24, Nf: 30, N: "fist", Su: -150, Sf: 20, w: 170, Lx: 120, Rx: -110 }],
          [12, { flip: 1, y: -10, Nu: 34, Nf: 10 }],
          [17, { flip: 0, l: -4 }],
          [22, { flip: -1, y: -30, Lx: 100, Rx: -130 }],
          [27, { flip: 0 }],
          [32, { flip: 1, y: -10, l: -14, Nu: 40, Nf: 6 }],
          [37, { y: -170, l: 34, p: 12, n: 20, tw: 1, Nu: -14, Nf: 2, N: "open", Lx: 300, Rx: -200, Rr: -36, f: "shout" }, "x"],
          [46, { Nu: -20, l: 38 }],
          [62, { ...back, N: "" }, "s"]
        ],
        62
      )
    };
  },
  scenes: silverine_,
  blows(S, C) {
    const F = this,
      // as `blow`; end: an angle that comes home by the other way round
      B = (o, base = S) => {
        const m = blow(F, o, base),
          K = o.keys;
        if (o.end) {
          const all = [...K, ...home(F, base, K, K[K.length - 1][0], m.len), [m.len, o.end]].sort((a, b) => a[0] - b[0]);
          m.anim = compile(base, all, m.len, { ov: 1 });
        }
        return m;
      },
      D = o => B(o, C),
      J = o => blow(F, { air: 1, ...o }),
      // on the tines: what she does with the one she holds. go: the image where she lets him go
      tines = (by, base, go, rc, keys) => {
        const K = [[0, base], ...keys],
          len = go + rc,
          all = [...K, ...home(F, S, K, K[K.length - 1][0], len)].sort((a, b) => a[0] - b[0]);
        return { hit: by, st: go, ac: 0, rc, len, dmg: 0, noHit: 1, rank: 3, go, tines: 1, anim: compile(base, all, len, { ov: 0.4 }) };
      },
      // where each of the two catches leaves her, then with him in the air
      UP = {
        T: {
          ...S,
          x: 0,
          y: -70,
          p: 4,
          l: 8,
          n: 46,
          tw: 0.1,
          Su: -140,
          Sf: 14,
          w: -150,
          Nu: -192,
          Nf: -14,
          Lx: 200,
          Rx: -180,
          Rr: 0,
          o: "bow",
          f: "shout"
        },
        W: {
          ...S,
          x: 0,
          y: -60,
          p: -4,
          l: -10,
          n: -6,
          tw: 0.7,
          Su: 34,
          Sf: 8,
          w: 50,
          Nu: -150,
          Nf: 20,
          Lx: 210,
          Rx: -200,
          Rr: -10,
          f: "shout"
        }
      },
      lift = {
        T: tines(
          "T",
          { ...S, y: -190, p: 30, l: 62, n: 88, Su: -150, w: -160, Nu: -190, Nf: -20, Lx: 300, Rx: -220, Rr: -30, o: "bow", f: "shout" },
          60,
          6,
          [
            [4, { y: -210, n: 92 }],
            [11, { ...UP.T, n: 38 }],
            [15, { n: 50, l: 10 }],
            [22, { n: 46, l: 8 }]
          ]
        ),
        W: tines(
          "W",
          { ...S, y: -280, p: 8, l: 18, n: 12, tw: 0.8, Lx: 440, Rx: -380, Rr: -46, Su: 4, Sf: 2, w: 3, Nu: -184, Nf: -14, f: "shout" },
          60,
          6,
          [
            [4, { y: -290, w: -2 }],
            [11, { ...UP.W, w: 56 }],
            [15, { w: 47 }],
            [22, { w: 51 }]
          ]
        )
      };
    return {
      // the napkin, snapped in the face
      L: B({
        hit: "C",
        st: 5,
        ac: 3,
        rc: 10,
        dmg: 32,
        hs: 15,
        bs: 11,
        keys: [
          [2.6, { l: -8, tw: -0.4, Nu: -232, Nf: 40, ca: -230, cs: 0.7, cr: 300, N: "fist" }],
          [
            5.8,
            {
              x: 170,
              l: 12,
              p: 4,
              tw: 0.9,
              Nu: -354,
              Nf: 2,
              ca: -354,
              cs: 1,
              cr: 370,
              y: -130,
              Lx: S.Lx + 210,
              Rx: S.Rx + 60,
              Rr: -34,
              Su: -70,
              w: 40
            },
            "x"
          ],
          [8, { ca: -366, cr: 350 }],
          [11, { cs: 0, Nu: -376 }]
        ],
        end: { Nu: -500 }
      }),
      // the carving fork, short and straight
      M: B({
        st: 9,
        ac: 3,
        rc: 16,
        dmg: 60,
        hs: 20,
        bs: 14,
        push: 640,
        keys: [
          [5.4, { x: -24, l: -10, p: -4, n: 4, tw: -0.5, Su: -128, Sf: 118, w: 4, Nu: -120, Nf: 60, Lx: S.Lx - 20, y: -60 }],
          [7.4, { x: -28 }],
          [
            9.8,
            {
              x: 390,
              Lx: S.Lx + 500,
              Rx: S.Rx + 150,
              y: -236,
              l: 12,
              p: 6,
              n: 8,
              tw: 0.9,
              Su: 0,
              Sf: 1,
              w: 0,
              Nu: -184,
              Nf: -12,
              Rr: -46,
              f: "shout"
            },
            "x"
          ],
          [14, { w: -2, f: "calm" }]
        ]
      }),
      // the bow. She rises, taller than ever; then her head comes down, all four tines
      H: B({
        hit: "T",
        skewer: "T",
        st: 17,
        ac: 4,
        rc: 27,
        dmg: 84,
        hs: 26,
        bs: 18,
        push: 420,
        big: 1,
        keys: [
          [9, { y: -8, p: -8, l: -16, n: -26, x: -20, Su: -128, Sf: 16, w: -140, Nu: -210, Nf: 10, Lx: 150, Rx: S.Rx, Rr: -10 }],
          [14.6, { y: 0, l: -21, n: -38, x: -24, Lx: 170, Ly: 30 }],
          [15, { o: "bow", f: "shout" }],
          [
            18.2,
            { x: 380, Lx: 690, Rx: S.Rx + 130, Ly: 0, y: -190, p: 30, l: 60, n: 88, Su: -150, Sf: 10, w: -160, Nu: -190, Nf: -20, Rr: -34 }
          ],
          [21, { y: -206, l: 64, n: 100 }],
          [27, { f: "calm" }],
          [30, { n: 98 }]
        ],
        ov: 0.7
      }),
      // the thin silver leg, straight from the hip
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
            {
              y: -40,
              l: -4,
              n: 4,
              Lk: 1,
              Lh: 6,
              Ln: 112,
              Lr: -20,
              Rx: S.Rx + 40,
              Rr: 0,
              Su: -130,
              Sf: 30,
              w: -150,
              Nu: -150,
              Nf: 30,
              o: "kick"
            }
          ],
          [
            8.8,
            {
              x: 230,
              Rx: S.Rx + 260,
              y: -30,
              p: -12,
              l: -26,
              n: 8,
              tw: 0.4,
              Lh: 12,
              Ln: 2,
              Lr: 46,
              Su: -146,
              Nu: -166,
              Nf: 16,
              f: "shout"
            },
            "x"
          ],
          [13, { Lh: 10 }],
          [17, { Ln: 80, Lh: -6, f: "calm" }]
        ]
      }),
      // from the crouch: the napkin at the ankles
      cL: D({
        low: 1,
        hit: "C",
        st: 5,
        ac: 3,
        rc: 11,
        dmg: 28,
        hs: 14,
        bs: 10,
        keys: [
          [2.6, { tw: -0.4, Nu: -200, Nf: 40, ca: -200, cs: 0.7, cr: 300, N: "fist" }],
          [5.8, { x: 150, l: 36, n: -6, tw: 0.9, Nu: -30, Nf: 6, ca: -22, cs: 1, cr: 350, Lx: C.Lx + 150, Rx: C.Rx + 60 }, "x"],
          [8, { ca: -28 }],
          [11, { cs: 0 }]
        ]
      }),
      // the table cloth, all along the ground
      cM: D({
        low: 1,
        hit: "C",
        st: 10,
        ac: 4,
        rc: 18,
        dmg: 56,
        hs: 20,
        bs: 13,
        reach: 1290,
        cloth: [8.4, 11.5, 24, 1080],
        keys: [
          [6, { l: 6, tw: -0.8, y: -320, Nu: -210, Nf: 20, ca: -190, cs: 0.8, cr: 330, N: "fist", Su: -120, w: 60 }],
          [8.4, { cs: 0 }],
          [
            11,
            {
              x: 180,
              y: -390,
              l: 50,
              p: 18,
              n: -16,
              tw: 1,
              Nu: -40,
              Nf: 4,
              Lx: C.Lx + 240,
              Rx: C.Rx + 70,
              Rr: -44,
              Su: -170,
              Sf: 10,
              w: 160,
              f: "shout"
            },
            "x"
          ],
          [17, { l: 48, Nu: -34, f: "calm" }]
        ],
        ev: [[9, () => SND.cloth(1.3)]]
      }),
      // the tines from the ground up
      cH: D({
        hit: "T",
        up: 1,
        st: 11,
        ac: 5,
        rc: 27,
        dmg: 88,
        hs: 26,
        bs: 16,
        reach: 960,
        launch: -2100,
        big: 1,
        keys: [
          [6, { y: -372, p: 26, l: 66, n: 118, x: 10, Su: -160, Sf: 10, w: -170, Nu: -190, Nf: 0, Lx: C.Lx + 30, o: "bow" }],
          [9.6, { n: 124, l: 70 }],
          [12.6, { x: 270, y: -150, p: 8, l: 26, n: 58, Lx: C.Lx + 270, Rx: C.Rx + 150, f: "shout" }],
          [15.4, { x: 300, y: -4, p: -6, l: -14, n: -22, Su: -120, Sf: 10, w: -130, Nu: -130, Nf: 10, Rr: -50, Lr: -20 }],
          [18, { l: -20, n: -34 }],
          [25, { l: -18, n: -30, f: "calm" }]
        ],
        ov: 0.6
      }),
      // low, the leg drawn like a compass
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
        keys: [
          [5, { y: -350, l: 8, Lk: 1, Lh: -10, Ln: 120, Lr: -10, Rx: -120, Rr: -30, Su: -150, w: 176, o: "kick" }],
          [
            10,
            {
              x: 230,
              Rx: 90,
              y: -400,
              p: -12,
              l: -16,
              n: 14,
              Lh: -22,
              Ln: 3,
              Lr: 56,
              Su: -160,
              Sf: 10,
              w: -174,
              Nu: -120,
              Nf: 10,
              f: "shout"
            },
            "x"
          ],
          [16, { x: 240, Lh: -24 }],
          [21, { Ln: 100, Lh: -10, f: "calm" }]
        ]
      }),
      // both hands, from over her head: a carving, in one stroke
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
          [10, { x: 10, y: -6, l: -14, p: -6, n: -8, tw: 0.3, Su: 96, Sf: 22, w: 132, Nu: 92, Nf: 30, Nk: 1, Ng: -170, o: "up", Lx: 150 }],
          [19, { x: 24, y: 6, l: -20, w: 146, Lx: 190, Ly: 60, Rr: -30 }],
          [20.6, { x: 170, Lx: 560 }],
          [21, { o: "front", f: "shout" }],
          [23, { x: 380, Lx: 640, Rx: S.Rx + 120, Ly: 0, y: -190, l: 26, p: 12, n: 24, Su: 16, Sf: 4, w: 6, Rr: -44 }],
          [25, { x: 390, y: -250, l: 42, n: 34, Su: -30, w: -42 }],
          [34, { w: -44, f: "calm" }]
        ],
        ev: [[25, p => (quake(p, 860, 13), SND.silver(1.2, 0.6), wax_(p.x + p.f * 900, F0 - 40, 14, 1500, { up: 700 }))]]
      }),
      // ── in the air ──
      jL: J({
        hit: "C",
        st: 5,
        ac: 7,
        rc: 9,
        dmg: 30,
        hs: 17,
        bs: 11,
        keys: [
          [2.6, { Nu: 190, Nf: 30, tw: -0.4, ca: 170, cs: 0.8, cr: 300, N: "fist" }],
          [6, { Nu: -34, Nf: 4, l: 22, tw: 0.9, ca: -30, cs: 1, cr: 350 }, "x"],
          [13, { ca: -40, cs: 0.6 }]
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
          [5, { Su: -110, Sf: 110, w: -20, l: -8, tw: -0.5 }],
          [8.8, { Su: -28, Sf: 2, w: -28, l: 20, n: 10, tw: 0.8, Nu: 160, f: "shout" }, "x"],
          [16, { w: -31 }]
        ]
      }),
      // her head thrown down on him from above
      jH: J({
        hit: "T",
        st: 11,
        ac: 7,
        rc: 16,
        dmg: 86,
        hs: 24,
        bs: 16,
        reach: 700,
        spike: 1,
        big: 1,
        keys: [
          [7, { l: -30, p: -12, n: -40, Su: -140, Sf: 20, w: -150, Nu: 140, Nf: 20, Lh: -70, Ln: 70, Rh: -100, Rn: 76 }],
          [9.4, { l: -34, n: -46 }],
          [10, { o: "bow", f: "shout" }],
          [13, { l: 50, p: 24, n: 84, Lh: -96, Ln: 20, Rh: -120, Rn: 40, Nu: 172, Nf: -10 }],
          [17, { l: 66, n: 122 }],
          [25, { n: 118 }]
        ],
        ov: 0.7
      }),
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
          [3, { Lh: 0, Ln: 100, Rh: -60, Rn: 90, l: 4, o: "kick" }],
          [
            7,
            { Lh: -34, Ln: 2, Lr: 40, Rh: -70, Rn: 104, Rr: -30, l: -16, p: -8, Su: -140, Sf: 20, w: -150, Nu: 170, Nf: 0, f: "shout" },
            "x"
          ],
          [17, {}]
        ]
      }),
      // ── on the tines: held, then the four ways, and none ──
      onT_: lift.T,
      onW_: lift.W,
      farT_: tines("T", UP.T, 9, 20, [
        [5, { l: -26, p: -8, n: -34, y: -20, x: -20 }],
        [9.4, { x: 120, Lx: 360, y: -190, p: 24, l: 54, n: 78, Rr: -36 }, "x"],
        [15, { l: 58, n: 86 }]
      ]),
      farW_: tines("W", UP.W, 9, 20, [
        [5, { l: -20, Su: 70, Sf: 60, w: 96, x: -20, tw: 0.2 }],
        [9.4, { x: 130, Lx: 380, y: -190, l: 22, p: 8, tw: 0.9, Su: 6, Sf: 2, w: 4, Nu: -184, Nf: -10, Rr: -40 }, "x"],
        [15, { w: -6 }]
      ]),
      backT_: tines("T", UP.T, 9, 22, [
        [4, { l: 14, n: 40, y: -90 }],
        [9.4, { y: -30, p: -14, l: -48, n: -86, x: -30, Rx: -260, Su: -60, w: -60, Lr: 10 }, "x"],
        [15, { l: -52, n: -92 }]
      ]),
      backW_: tines("W", UP.W, 9, 22, [
        [4, { l: 6, w: 34, y: -100 }],
        [9.4, { y: -40, p: -8, l: -26, n: -16, tw: 0.1, x: -20, Rx: -250, Su: 128, Sf: 14, w: 160, o: "up" }, "x"],
        [15, { w: 172, l: -30 }]
      ]),
      upT_: tines("T", UP.T, 9, 21, [
        [5, { y: -230, l: 16, n: 34, p: 6 }],
        [9.4, { y: 10, l: -12, p: -6, n: -16, Rr: -50, Lr: -24, Nu: -160, Nf: 10 }, "x"],
        [15, { n: -20 }]
      ]),
      upW_: tines("W", UP.W, 9, 21, [
        [5, { y: -230, l: 16, w: 24, Su: -10 }],
        [9.4, { y: 6, l: -14, p: -6, n: -20, Su: 84, Sf: 4, w: 88, Rr: -50, Lr: -24, o: "up" }, "x"],
        [15, { w: 94 }]
      ]),
      downT_: tines("T", UP.T, 9, 24, [
        [4.4, { y: 0, l: -18, n: -14, Rr: -30 }],
        [9.2, { x: 70, Lx: 330, y: -300, p: 30, l: 74, n: 138, Rr: -46 }],
        [12, { y: -316, n: 142 }],
        [18, { n: 142 }]
      ]),
      downW_: tines("W", UP.W, 9, 24, [
        [4.4, { y: 0, l: -16, Su: 88, Sf: 10, w: 104, o: "up" }],
        [6.6, { o: "" }],
        [9.2, { x: 70, Lx: 350, y: -300, l: 40, p: 16, n: 30, tw: 0.8, Su: -34, Sf: 4, w: -40, Rr: -46 }],
        [12, { y: -310, w: -44 }],
        [18, { w: -44 }]
      ]),
      setT_: tines("T", UP.T, 12, 11, [
        [10, { y: -120, l: 34, p: 14, n: 62 }],
        [14, { l: 32, n: 60 }]
      ]),
      setW_: tines("W", UP.W, 12, 11, [
        [10, { y: -120, l: 6, Su: -10, w: 6 }],
        [14, { w: 4, x: -30 }]
      ]),
      // the dive ends upside down, her tines in the ground: a moment, then her legs come over
      plant_: {
        ...blow(
          F,
          {
            st: 40,
            ac: 0,
            rc: 0,
            dmg: 0,
            noHit: 1,
            rank: 4,
            ov: 0,
            keys: [
              [3, { rot: 176, y: 172, l: 4, n: 0, Lh: -84, Ln: 30, Rh: -112, Rn: 50, Lk: 1, Rk: 1, Nu: 150, Su: 150, w: 170 }, "x"],
              [8, { Lh: -70, Ln: 20, y: 180 }],
              [15, { Lh: -96, Ln: 44, Rh: -84, Rn: 30, y: 178 }, "s"],
              [26, { rot: 300, y: 40, Lh: -40, Ln: 70, Rh: -70, Rn: 80, l: 20, n: 20 }],
              [32, { rot: 360, y: -190, Lk: 0, Rk: 0, l: 24, f: "calm", o: "" }]
            ]
          },
          {
            ...S,
            ...F.AIR,
            rot: 100,
            y: 240,
            l: 34,
            n: 40,
            Lh: -100,
            Ln: 30,
            Rh: -130,
            Rn: 60,
            Su: 170,
            Sf: 0,
            w: 170,
            Nu: 190,
            Nf: 0,
            f: "shout",
            o: "bow"
          }
        ),
        name: ""
      },
      // ── her skills ──
      // Pique: the whole length of her behind the fork
      ...three("sp1", s =>
        B({
          name: "Pique",
          skewer: s < 2 ? "W" : 0,
          st: 16 - s,
          ac: 5,
          rc: 28,
          dmg: 78 + 8 * s,
          hs: 26,
          bs: 18,
          push: 460,
          big: 1,
          flash: 1,
          cine: s === 2 ? "pique" : 0,
          keys: [
            [8, { x: -60, y: -130, l: -14, p: -6, n: 4, tw: -0.8, Su: -150, Sf: 130, w: 2, Nu: -30, Nf: 40, Lx: 90, Rx: S.Rx, Rr: 0 }],
            [13.4 - s, { x: -70, y: -150, Lx: 80, Ly: 20 }],
            [
              17 - s,
              {
                x: 900 + 100 * s,
                Lx: 1340 + 100 * s,
                Ly: 0,
                Rx: 500 + 100 * s,
                y: -300,
                l: 18,
                p: 8,
                n: 12,
                tw: 0.9,
                Su: 3,
                Sf: 1,
                w: 2,
                Nu: -182,
                Nf: -14,
                Rr: -48,
                f: "shout"
              },
              "x"
            ],
            [24, { w: 0 }],
            [31, { x: 900 + 100 * s }]
          ],
          ev: [[8, () => SND.silver(0.5, 1.5)]]
        })
      ),
      // Service: the silver cover comes up around her, and what jumps at her is thrown back
      ...three("sp2", s =>
        B({
          name: "Service",
          hit: "S",
          up: 1,
          st: 7,
          ac: 9,
          rc: 32 + 3 * s,
          dmg: 96 + 14 * s,
          hs: 30,
          bs: 18,
          reach: 560,
          launch: -2250,
          big: 1,
          inv: [0, 9 + 2 * s],
          cine: s === 2 ? "service" : 0,
          cover: [4, 28, 1 + 0.07 * s],
          keys: [
            [3.6, { y: -200, l: 22, p: 8, n: 20, Su: -100, Sf: 50, w: 100, Nu: -100, Nf: 60, f: "closed" }],
            [
              8,
              {
                y: 4,
                l: -8,
                p: -2,
                n: -14,
                Su: 86,
                Sf: 6,
                w: 90,
                Nu: 96,
                Nf: 4,
                N: "open",
                Rr: -30,
                Lx: 130,
                Rx: -120,
                f: "shout",
                o: "up"
              },
              "x"
            ],
            [22, { y: 0, w: 92 }]
          ],
          ev: [
            [
              5,
              p => {
                SND.cover();
                ring(p.x + p.f * 60, F0 - 20, 900, SILV_, 0.4, 0.16);
                wax_(p.x + p.f * 60, F0 - 1300, 14, 1500);
                wave_(p.x, F0 - 800, 0.6, 0.4);
              }
            ]
          ]
        })
      ),
      // La Nappe: the cloth is under his feet; she pulls it
      ...three("sp3", s =>
        B({
          name: "La Nappe",
          hit: "C",
          low: 1,
          st: 18 - s,
          ac: 4,
          rc: 25,
          dmg: 74 + 10 * s,
          hs: 26,
          bs: 14,
          kd: 1,
          tug: s < 2 ? 1 : 0,
          big: 1,
          reach: 1500 + 160 * s,
          cloth: [8, 14 - s, 30, 1420 + 160 * s],
          cine: s === 2 ? "nappe" : 0,
          keys: [
            [5, { y: -120, l: -6, tw: -0.8, Nu: -210, Nf: 20, ca: -200, cs: 0.8, cr: 330, N: "fist", Su: -120, w: 50 }],
            [8, { cs: 0 }],
            [
              12,
              {
                x: 120,
                y: -370,
                l: 48,
                p: 16,
                n: -14,
                tw: 1,
                Nu: -38,
                Nf: 4,
                Lx: 420,
                Rx: -230,
                Rr: -46,
                Su: -170,
                Sf: 10,
                w: 162,
                f: "shout"
              },
              "x"
            ],
            [16.6 - s, { x: 126, l: 50 }],
            [20.6 - s, { x: -60, y: -210, l: -34, p: -14, n: -20, tw: -0.8, Nu: -196, Nf: 60, Lx: 340, Lr: 14, Rx: -380, Rr: 0 }, "x"],
            [28, { l: -30 }]
          ],
          ev: [
            [8, () => SND.cloth(1.4)],
            [18 - s, () => SND.cloth(1.8)]
          ]
        })
      ),
      // Couverts: the table is laid where he stands
      ...three("sp4", s =>
        B({
          name: "Couverts",
          st: 13 - s,
          ac: 3,
          rc: 26,
          dmg: 0,
          noHit: 1,
          trace: "N",
          keys: [
            [7, { y: -30, l: -14, n: -12, tw: -0.2, Nu: 110, Nf: 20, N: "open", Su: -110, Sf: 30, w: 100 }],
            [11 - s, { Nu: 118, y: -20 }],
            [14 - s, { x: 20, y: -170, l: 26, p: 8, n: 30, tw: 0.7, Nu: -34, Nf: 4, N: "open", Lx: S.Lx + 60, f: "shout" }, "x"],
            [26, { Nu: -38 }]
          ],
          ev: [
            [
              14 - s,
              p => {
                const o = other(p),
                  x0 = cl(o.x + (o.vx || 0) * 0.2, -ARENA, ARENA);
                SND.silver(1, 1.2);
                for (let i = 0; i <= s; i++)
                  traps.push({
                    own: p,
                    kind: "knife",
                    x: cl(x0 + [0, 1, -1][i] * 430, -ARENA - 100, ARENA + 100),
                    t: 0.36 - i * 0.16,
                    r: 215,
                    dmg: 66 + 8 * s,
                    cine: s === 2 ? "couverts" : 0,
                    boom(q) {
                      planted_("knife", q.x, 2.1, 0.75, { own: p });
                      SND.silver(1.1, 0.8 + 0.2 * i);
                      wax_(q.x, F0 - 60, 16, 1700, { up: 900 });
                      P_("streak", q.x, F0 - 620, 0.22, 700, 900, { ro: Math.PI / 2, asp: 0.5, rgb: SILV_ });
                    }
                  });
              }
            ]
          ]
        })
      ),
      super: B({
        name: "",
        rank: 5,
        super: 1,
        hit: "T",
        st: 9,
        ac: 8,
        rc: 40,
        dmg: 50,
        hs: 40,
        bs: 24,
        big: 1,
        reach: 1150,
        inv: [0, 14],
        keys: [
          [5, { x: -30, y: 0, l: -20, n: -34, p: -8, Su: -140, Sf: 14, w: -150, Nu: -200, Nf: 0 }],
          [6, { o: "bow", f: "shout" }],
          [9.6, { x: 330, Lx: 640, Rx: 90, y: -200, p: 30, l: 60, n: 86, Su: -154, w: -164, Nu: -186, Nf: -16, Rr: -40 }, "x"],
          [18, { x: 350 }]
        ]
      }),
      // Révérence: from the sky, head first
      jS: J({
        name: "Révérence",
        rank: 4,
        dive: 1,
        hit: "T",
        st: 10,
        ac: 34,
        rc: 10,
        dmg: 86,
        hs: 27,
        bs: 16,
        big: 1,
        kd: 1,
        reach: 420,
        ev: DIVE,
        keys: [
          [7, { ...F.BALL, l: -16, n: -30, Su: 140, Sf: 20, w: 150, Nu: 150, Nf: 0, Lh: -40, Rh: -70 }],
          [8, { o: "bow", f: "shout" }],
          [11, { rot: 72, l: 36, p: 10, n: 44, Lh: -100, Ln: 24, Rh: -126, Rn: 56, Su: 172, Sf: 0, w: 172, Nu: 190, Nf: 0 }, "x"],
          [44, { rot: 80 }]
        ]
      })
    };
  }
};
