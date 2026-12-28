// ── Each in his own art: what his blows are made of when he wears it ──
// The second sheet of a fighter (<id>-front34-art.webp) is another way of drawing him; his light and what flies when he hits go
// with it. wear(id, on) lays these over his own figures (CH[id]), or gives them back.
Object.assign(SPR, { ink: 16, brush: 17, flake: 18, scrap: 19, px: 24, fern: 25, plate: 26, burin: 31 });
const artSprites = (g, at, r) => {
  at("px", () => {
    g.fillStyle = "#fff";
    g.fillRect(-90, -90, 180, 180);
  });
  const blot = (n, a, b, w) => {
    g.beginPath();
    for (let i = 0; i <= n; i++) {
      const t = (i / n) * TAU,
        q = a + b * Math.pow(r(), w);
      i
        ? g.quadraticCurveTo(Math.cos(t - Math.PI / n) * a * 0.86, Math.sin(t - Math.PI / n) * a * 0.86, Math.cos(t) * q, Math.sin(t) * q)
        : g.moveTo(Math.cos(t) * q, Math.sin(t) * q);
    }
    g.fill();
  };
  // a blot of ink: its heart, the points it threw, drops around
  at("ink", () => {
    g.fillStyle = "#fff";
    blot(17, 50, 46, 2.4);
    for (let i = 0; i < 26; i++) {
      const a = r() * TAU,
        d = 70 + r() * 50,
        z = 2 + r() * r() * 11;
      g.beginPath();
      g.ellipse(Math.cos(a) * d, Math.sin(a) * d, z * 1.7, z, a, 0, TAU);
      g.fill();
    }
  });
  // a flower of frost: six branches, each with its needles
  at("fern", () => {
    g.strokeStyle = "#fff";
    g.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      g.save();
      g.rotate((i / 6) * TAU);
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(116, 0);
      g.stroke();
      for (let j = 1; j < 8; j++) {
        const x = j * 14,
          l = 40 * Math.sin((j / 8.4) * Math.PI) + 5;
        g.lineWidth = 3.4 - j * 0.24;
        g.beginPath();
        g.moveTo(x + l * 0.62, -l * 0.8);
        g.lineTo(x, 0);
        g.lineTo(x + l * 0.62, l * 0.8);
        g.stroke();
      }
      g.restore();
    }
  });
  // a leaf engraved for a botanical plate: its outline, its veins, no colour of its own
  at("plate", () => {
    g.strokeStyle = "#fff";
    g.fillStyle = "rgba(255,255,255,.2)";
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(-112, 0);
    g.bezierCurveTo(-50, -66, 46, -56, 114, 0);
    g.bezierCurveTo(46, 56, -50, 66, -112, 0);
    g.fill();
    g.stroke();
    g.beginPath();
    g.moveTo(-122, 0);
    g.lineTo(104, 0);
    g.stroke();
    g.lineWidth = 1.8;
    for (let i = 0; i < 26; i++) {
      const x = -96 + i * 7.6,
        h = 46 * Math.sin(((x + 112) / 226) * Math.PI);
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x + h * 0.6, -h * 0.86);
      g.moveTo(x, 0);
      g.lineTo(x + h * 0.6, h * 0.86);
      g.stroke();
    }
  });
  // a burst cut with the burin: rays that swell then taper, long and short by turns, nothing at the heart
  at("burin", () => {
    g.fillStyle = "#fff";
    for (let i = 0; i < 44; i++) {
      const a = (i / 44) * TAU,
        a0 = 30 + (i % 2) * 12 + r() * 6,
        a1 = [122, 74, 98, 66][i % 4] + r() * 6,
        w = i % 2 ? 1.5 : 2.6,
        c = Math.cos(a),
        s = Math.sin(a),
        m = lerp(a0, a1, 0.3);
      g.beginPath();
      g.moveTo(c * a0, s * a0);
      g.lineTo(c * m - s * w, s * m + c * w);
      g.lineTo(c * a1, s * a1);
      g.lineTo(c * m + s * w, s * m - c * w);
      g.fill();
    }
  });
  // one stroke of a loaded brush, dry at its end
  at("brush", () => {
    for (let i = 0; i < 46; i++) {
      const y = (i / 45 - 0.5) * 2,
        h = 40 * Math.sqrt(1 - y * y * 0.8),
        l = 122 - Math.pow(r(), 0.6) * (60 + 50 * Math.abs(y)),
        x0 = -116 + 18 * y * y + r() * 8;
      g.strokeStyle = `rgba(255,255,255,${0.55 + 0.45 * r()})`;
      g.lineWidth = 2.2;
      g.beginPath();
      g.moveTo(x0, y * 34);
      g.quadraticCurveTo(0, y * h - 8, l, y * 22 + 10);
      g.stroke();
    }
  });
  // gold leaf, creased
  at("flake", () => {
    g.fillStyle = "#fff";
    g.beginPath();
    [
      [-70, -30],
      [-20, -84],
      [34, -60],
      [88, -22],
      [52, 18],
      [66, 64],
      [6, 50],
      [-34, 82],
      [-60, 30],
      [-96, 8]
    ].forEach(([x, y]) => g.lineTo(x, y));
    g.fill();
    g.fillStyle = "rgba(120,90,40,.55)";
    g.beginPath();
    [
      [-20, -84],
      [10, -10],
      [-34, 82],
      [-4, 0]
    ].forEach(([x, y]) => g.lineTo(x, y));
    g.fill();
    g.beginPath();
    [
      [10, -10],
      [88, -22],
      [52, 18]
    ].forEach(([x, y]) => g.lineTo(x, y));
    g.fill();
  });
  // a scrap of lit paper: a dyed edge, a bright middle, its wire
  at("scrap", () => {
    const P = [
      [-92, -34],
      [-30, -70],
      [56, -52],
      [98, 6],
      [44, 60],
      [-52, 66]
    ];
    g.fillStyle = "#b9b0a8";
    g.beginPath();
    P.forEach(([x, y]) => g.lineTo(x, y));
    g.fill();
    const q = g.createRadialGradient(0, 0, 0, 0, 0, 80);
    q.addColorStop(0, "#fff");
    q.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = q;
    g.beginPath();
    P.forEach(([x, y]) => g.lineTo(x * 0.92, y * 0.92));
    g.fill();
    g.strokeStyle = "#2a1410";
    g.lineWidth = 7;
    g.beginPath();
    g.moveTo(-92, -34);
    g.quadraticCurveTo(0, -14, 98, 6);
    g.stroke();
  });
};
// ── Tick's world when he is made of pixels: a clockwork evening of 320 by 180 points, its ground, and nothing smooth ──
let pixT = null;
const pixBack = (W, H, gy, al) => {
  if (!pixT) {
    const near = c => {
        const t = tex(c);
        for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST);
        return t;
      },
      C = ["#120c2c", "#1f1b58", "#2f2f86", "#5a3a94", "#93408c", "#cc4a74", "#ee7a5c", "#f8b45c"],
      B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5],
      w = 320,
      h = 180,
      c = mk(w, h),
      g = c.getContext("2d"),
      r = R(64),
      P = (x, y, cc, a = 1, b = 1) => {
        g.fillStyle = cc;
        g.fillRect(Math.round(x), Math.round(y), a, b);
      };
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const v = Math.pow(y / h, 1.35) * 7.4 + (B[(y & 3) * 4 + (x & 3)] / 16 - 0.5) * 0.95;
        P(x, y, C[Math.max(0, Math.min(7, Math.round(v)))]);
      }
    for (let i = 0; i < 70; i++) {
      const y = r() * r() * 110,
        x = r() * w;
      P(x, y, i % 5 ? "#8fa0ee" : "#fffbea");
      if (i % 11 === 0) {
        P(x - 1, y, "#8fa0ee", 3);
        P(x, y - 1, "#8fa0ee", 1, 3);
        P(x, y, "#fffbea");
      }
    }
    // the moon, its seas in flat tones: his great clock comes to stand before it
    const disc = (X, Y, q, cc) => {
        g.fillStyle = cc;
        for (let y = -q; y <= q; y++) {
          const a = Math.floor(Math.sqrt(q * q + q * 0.8 - y * y));
          if (a >= 0) g.fillRect(X - a, Y + y, 2 * a + 1, 1);
        }
      },
      X = 160,
      Y = 74;
    disc(X, Y, 52, "#b0508a");
    disc(X, Y, 50, "#f6c98c");
    disc(X - 3, Y + 3, 46, "#fff2cc");
    disc(X - 7, Y + 6, 38, "#fffbea");
    for (const [a, b, q] of [
      [-18, -14, 9],
      [-6, -21, 6],
      [12, 8, 11],
      [24, -6, 5],
      [-14, 20, 6],
      [2, -2, 4],
      [20, 26, 4]
    ]) {
      disc(X + a, Y + b, q, "#f3d9b4");
      disc(X + a - 1, Y + b + 1, q - 2, "#f9e6c4");
    }
    // wheels behind the roofs
    const gear = (X, Y, q, n, a, b) => {
      for (let i = 0; i < n; i++) {
        const t = ((i + 0.5) / n) * TAU;
        disc(X + Math.round(Math.cos(t) * (q + 2)), Y + Math.round(Math.sin(t) * (q + 2)), Math.max(2, q >> 3), a);
      }
      disc(X, Y, q, a);
      disc(X, Y, q - 3, b);
      disc(X, Y, q >> 1, a);
      disc(X, Y, q >> 2, b);
    };
    gear(30, 146, 34, 16, "#5a2a6c", "#7a3580");
    gear(84, 164, 22, 12, "#74306c", "#93408c");
    gear(286, 142, 38, 18, "#5a2a6c", "#7a3580");
    gear(236, 166, 20, 12, "#74306c", "#93408c");
    for (let x = 0; x < w;) {
      const a = 10 + ((r() * 20) | 0),
        b = 8 + ((r() * 26) | 0);
      P(x, h - b, "#1a1140", a, b);
      for (let i = 0; i < a + 4; i++) P(x - 2 + i, h - b - 1 - Math.min(i, a + 3 - i) / 3, "#120c2c", 1, 3);
      if (r() < 0.7) P(x + 3, h - b + 5, "#f8b45c", 3, 3);
      if (r() < 0.4) P(x + a - 6, h - b + 5, "#f0ae3c", 3, 3);
      x += a;
    }
    const f = mk(320, 40),
      q = f.getContext("2d");
    for (let y = 0; y < 40; y++)
      for (let x = 0; x < 320; x++) {
        const z = 40 / (y + 7),
          u = Math.floor(((x - 160) * z) / 13 + 400),
          v = Math.floor(z * 2.6);
        q.fillStyle = y < 1 ? "#fff2cc" : y < 2 ? "#93408c" : (u + v) & 1 ? "#2a2470" : "#1a1548";
        q.fillRect(x, y, 1, 1);
      }
    pixT = { s: near(c), f: near(f) };
  }
  const z = Math.max(1, Math.ceil(Math.max(W / 320, gy / 180))),
    w = 320 * z,
    x = Math.round((W - w) / 2);
  draw(pixT.s, [z, 0, x, 0, z, Math.round(gy - 180 * z)], 320, 180, 0, { al, far: 0.001 });
  const b = Math.max(1, Math.ceil((H - gy) / 40));
  draw(pixT.f, [Math.max(b, z), 0, Math.round((W - 320 * Math.max(b, z)) / 2), 0, b, Math.round(gy)], 320, 40, 0, { al, far: 0.001 });
};
const ARTS = {
  // pixels: square sparks of brass that fall in steps, a star, a wheel
  tick: {
    px: 10,
    glow: "240,174,60",
    core: "255,251,234",
    pop(p, x, y, k) {
      popLcd("impact", x + rnd(-40, 40), y - 40, 0.95 + 0.75 * k, 0.2, 0);
      for (let i = 0; i < 24 * k; i++) {
        const a = rnd(0, TAU),
          v = rnd(500, 2900);
        P_("px", x, y, rnd(0.3, 0.75), pick([11, 16, 21, 26]) * (k > 1 ? 1.2 : 1), 8, {
          add: 0,
          fade: 9,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 500,
          g: 3000,
          rgb: pick(["255,234,138", "240,174,60", "216,60,72", "255,251,234"]),
          floor: 1
        });
      }
      if (k > 1) for (let i = 0; i < 5; i++) popLcd(i % 2 ? "star" : "note", x + rnd(-420, 420), y - rnd(60, 620), 0.8, 0.3 + i * 0.05);
    }
  },
  // ink: the paper shows for an instant, the brush crosses it, drops run along the blow
  ronin: {
    glow: "150,178,255",
    core: "246,240,226",
    brush: 1,
    smear: [0.1, 0.12, 0.32],
    shot: inkShot,
    pop(p, x, y, k) {
      if (k > 0.9) inkCut(x + p.f * 40, y, -0.75 * p.f + rnd(-0.3, 0.3), 760 * k, 0.8 * k, 0.42);
      if (k > 1.1) blot_(x + p.f * rnd(60, 300), rnd(60, 110) * k);
      const d = p.f,
        L = { add: 0, fade: 4 };
      P_("ink", x, y, 0.45, 400 * k, 560 * k, { ...L, rgb: "244,238,222", ro: rnd(0, 6), e: 0.3, back: 1 });
      P_("ink", x + d * 90, y - 60, 0.5, 240 * k, 370 * k, { ...L, rgb: "26,31,78", ro: rnd(0, 6), e: 0.3, back: 1 });
      P_("brush", x + d * 40, y + 60, 0.32, 330 * k, 430 * k, {
        ...L,
        rgb: "244,238,222",
        ro: (d > 0 ? 0 : Math.PI) + rnd(-0.8, -0.3),
        asp: 1.6,
        e: 0.2,
        back: 1
      });
      P_("brush", x + d * 60, y + 80, 0.32, 300 * k, 400 * k, {
        ...L,
        rgb: "30,38,92",
        ro: (d > 0 ? 0 : Math.PI) + rnd(-0.7, -0.4),
        asp: 1.5,
        e: 0.2,
        back: 1
      });
      for (let i = 0; i < 12 * k; i++) {
        const a = rnd(-0.9, 0.7) + (d > 0 ? 0 : Math.PI),
          v = rnd(900, 3000),
          w = i % 4 === 0;
        P_("splash", x, y, rnd(0.35, 0.8), rnd(9, 30) * k, 4, {
          add: 0,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 300,
          g: 3400,
          run: 0.03,
          asp: 0.7,
          rgb: w ? "214,52,38" : i % 2 ? "244,238,222" : "34,42,104",
          floor: 6
        });
      }
    }
  },
  // a printed page: ink, bare paper, tone, one red (manga.js)
  tetsu: { glow: MG_GLOW, core: "248,244,234", manga: true },
  // gold leaf and dust: it hangs in the air, turns, catches the light
  kage: {
    glow: "255,196,92",
    core: "255,242,204",
    steel: ["#b57d2e", "#fff0b8"],
    lines: "226,172,72",
    pop(p, x, y, k) {
      const d = p.f;
      P_("arc", x, y, 0.26, 200 * k, 360 * k, { rgb: "255,206,110", ro: (d > 0 ? 0 : Math.PI) + rnd(-0.6, 0.6), e: 0.25 });
      for (let i = 0; i < 13 * k; i++) {
        const a = rnd(-1.2, 1) + (d > 0 ? 0 : Math.PI),
          v = rnd(400, 2100);
        P_("flake", x, y, rnd(0.6, 1.5), rnd(12, 38) * k, rnd(8, 20), {
          add: 0,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 200,
          g: 420,
          drag: 2.6,
          ro: rnd(0, 6),
          vr: rnd(-9, 9),
          asp: rnd(0.4, 1),
          fade: 3,
          rgb: i % 6 === 0 ? "214,58,44" : i % 5 === 0 ? "150,240,236" : i % 5 === 1 ? "255,176,220" : i % 3 ? "242,190,84" : "255,232,160"
        });
      }
      for (let i = 0; i < 22 * k; i++) {
        const a = rnd(0, TAU),
          v = rnd(100, 1300);
        P_("dot", x, y, rnd(0.4, 1.3), rnd(3, 7), 1, {
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v,
          drag: 3,
          g: 120,
          rgb: i % 7 === 0 ? "150,240,230" : "255,214,120"
        });
      }
    }
  },
  // the lantern shakes: its light swells, scraps of dyed paper, embers of its candles
  goriki: {
    glow: "255,150,60",
    core: "255,236,170",
    pop(p, x, y, k) {
      const C = ["255,92,56", "255,206,84", "84,150,255", "120,214,130", "255,112,190"];
      P_("glow", x, y, 0.45, 320 * k, 760 * k, { rgb: "255,176,84", al: 0.8, e: 0.3 });
      for (let i = 0; i < 11 * k; i++) {
        const a = rnd(-1.3, 0.9) + (p.f > 0 ? 0 : Math.PI),
          v = rnd(500, 2300);
        P_("scrap", x, y, rnd(0.7, 1.5), rnd(20, 52) * k, rnd(14, 30), {
          add: 0,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 420,
          g: 900,
          drag: 2,
          ro: rnd(0, 6),
          vr: rnd(-8, 8),
          asp: rnd(0.5, 1),
          fade: 3,
          rgb: pick(C)
        });
      }
      embers_(x, y, 16 * k, "255,170,80", { w: 200 * k, h: 200 * k });
    }
  },
  // carved ice, lit from inside: the blow opens a flower of frost, splinters catch a warm light
  hyoga: {
    glow: "120,220,255",
    core: "255,238,214",
    pop(p, x, y, k) {
      P_("fern", x, y, 0.5, 300 * k, 460 * k, { ro: rnd(0, 1), e: 0.18, rgb: "214,244,255", al: 0.9 });
      P_("fern", x + rnd(-160, 160), y + rnd(-160, 160), 0.7, 120 * k, 210 * k, { ro: rnd(0, 1), e: 0.2, rgb: "150,214,255", al: 0.8 });
      P_("glow", x, y, 0.4, 260 * k, 520 * k, { rgb: "255,170,96", al: 0.5, e: 0.3 });
      chips_(x, y, (16 * k) | 0, 1700 * k);
    }
  },
  // a botanical plate: engraved leaves, a wash of watercolour, gold dust of the paper's edge
  utsubo: {
    glow: "214,170,92",
    core: "250,240,214",
    lines: "160,120,64",
    pop(p, x, y, k) {
      const L = { add: 0, fade: 4 };
      P_("ink", x, y, 0.5, 330 * k, 520 * k, { ...L, rgb: "246,236,208", al: 0.85, ro: rnd(0, 6), e: 0.25, back: 1 });
      P_("ink", x + p.f * 90, y + 40, 0.55, 200 * k, 330 * k, { ...L, rgb: "150,84,116", al: 0.6, ro: rnd(0, 6), e: 0.25, back: 1 });
      for (let i = 0; i < 10 * k; i++) {
        const a = rnd(-1.2, 1) + (p.f > 0 ? 0 : Math.PI),
          v = rnd(500, 2200);
        P_("plate", x, y, rnd(0.6, 1.3), rnd(46, 110) * k, 26, {
          ...L,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 260,
          g: 700,
          drag: 2.2,
          ro: rnd(0, 6),
          vr: rnd(-7, 7),
          asp: rnd(0.6, 1),
          rgb: ["70,60,48", "48,112,90", "120,58,92"][i % 3]
        });
      }
    }
  },
  // an etching: the paper left bare around the blow, rays cut with the burin, curls of copper, one wash of rose
  arnaud: {
    engraved: 1, // (his needles, threads and star: arnaud.js)
    glow: "226,120,134",
    core: "250,242,224",
    lines: "120,84,62",
    pop(p, x, y, k) {
      const L = { add: 0, fade: 4 };
      P_("ink", x, y, 0.5, 300 * k, 470 * k, { ...L, rgb: "248,240,222", al: 0.9, ro: rnd(0, 6), e: 0.25, back: 1 });
      P_("ink", x + p.f * 60, y + 30, 0.55, 170 * k, 300 * k, { ...L, rgb: "214,96,112", al: 0.5, ro: rnd(0, 6), e: 0.25 });
      P_("burin", x, y, 0.4, 260 * k, 480 * k, { ...L, rgb: "44,32,26", ro: rnd(0, 6), e: 0.2 });
      for (let i = 0; i < 9 * k; i++) {
        const a = rnd(-1.1, 1) + (p.f > 0 ? 0 : Math.PI),
          v = rnd(700, 2600);
        P_("flake", x, y, rnd(0.4, 0.9), rnd(12, 34) * k, 10, {
          ...L,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 300,
          g: 2400,
          drag: 1.6,
          ro: rnd(0, 6),
          vr: rnd(-12, 12),
          asp: rnd(0.16, 0.4),
          rgb: ["196,112,62", "236,170,112", "92,52,36"][i % 3]
        });
      }
    }
  },
  // a still life in oil: thick dabs laid by the knife, the light of one candle on all of it
  silverine: {
    glow: "255,190,104",
    core: "255,240,206",
    lines: "214,150,72",
    oil: 1, // (her table cloth is drawn in the game: in these colours, without ink)
    pop(p, x, y, k) {
      const L = { add: 0, fade: 4 };
      P_("glow", x, y, 0.5, 300 * k, 700 * k, { rgb: "255,170,84", al: 0.7, e: 0.3 });
      P_("brush", x + p.f * 130 * k, y, 0.22, 90 * k, 190 * k, {
        ...L,
        rgb: "255,226,168",
        ro: (p.f > 0 ? 0 : Math.PI) + rnd(-0.6, 0.3),
        asp: 1.5,
        e: 0.2
      });
      for (let i = 0; i < 13 * k; i++) {
        const a = rnd(-1.2, 1) + (p.f > 0 ? 0 : Math.PI),
          v = rnd(500, 2400);
        P_(i % 3 ? "flake" : "brush", x, y, rnd(0.4, 1), rnd(16, 40) * k, 14, {
          ...L,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 300,
          g: 2300,
          drag: 1.8,
          ro: rnd(0, 6),
          vr: rnd(-6, 6),
          asp: rnd(0.5, 1.2),
          rgb: ["250,232,196", "214,142,62", "124,40,46", "96,112,150"][i % 4]
        });
      }
      SND.silver(0.7 * k, k > 1.3 ? 0.75 : rnd(0.94, 1.1));
    }
  },
  // an indigo woodblock: the bare paper is his light, his water is cut in three blues (`wet`, fuchi.js), foam flies as claws
  fuchi: {
    glow: "150,190,222",
    core: "255,250,236",
    lines: "92,148,192",
    wet: ["250,244,228", "142,184,214", "44,94,154", "16,29,72"],
    pop(p, x, y, k) {
      const L = { add: 0, fade: 4 };
      P_("ink", x, y, 0.5, 330 * k, 500 * k, { ...L, rgb: "243,234,212", al: 0.9, ro: rnd(0, 6), e: 0.22, back: 1 });
      P_("ink", x + p.f * 40, y + 20, 0.45, 210 * k, 330 * k, { ...L, rgb: "36,80,143", al: 0.85, ro: rnd(0, 6), e: 0.22, back: 1 });
      drops_(x, y, ((9 + 3 * fuchiKit.left(p)) * k) | 0, 2100 * k, { an: p.f > 0 ? 0 : Math.PI, sp: 1.1, up: 280, s: 1.2 });
    }
  },
  // an old icon: the engraved halo lights up where it lands, the leaf comes off in cracked flakes, with some cinnabar under it
  varvara: {
    glow: "240,190,92",
    core: "255,248,226",
    steel: ["#8a5a1c", "#fff3cc"],
    lines: "206,148,62",
    pop(p, x, y, k) {
      P_("burin", x, y, 0.42, 200 * k, 470 * k, { rgb: "255,220,140", ro: rnd(0, 6), vr: 0.5 * p.f, e: 0.25 });
      for (let i = 0; i < 15 * k; i++) {
        const a = rnd(-1.2, 1) + (p.f > 0 ? 0 : Math.PI),
          v = rnd(400, 2000);
        P_("flake", x, y, rnd(0.6, 1.4), rnd(12, 40) * k, rnd(8, 18), {
          add: 0,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 240,
          g: 700,
          drag: 2.4,
          ro: rnd(0, 6),
          vr: rnd(-8, 8),
          asp: rnd(0.35, 1),
          fade: 3,
          rgb: ["236,186,84", "255,232,166", "176,46,30", "206,148,62", "58,34,24"][i % 5]
        });
      }
      for (let i = 0; i < 18 * k; i++) {
        const a = rnd(0, TAU),
          v = rnd(150, 1300);
        P_("dot", x, y, rnd(0.4, 1.1), rnd(3, 7), 1, { vx: Math.cos(a) * v, vy: Math.sin(a) * v, drag: 3, g: 160, rgb: "255,246,214" });
      }
    }
  },
  // black lacquer: mother of pearl set in it, gold dust over it (`brine`: his sea in these colours, heike.js)
  heike: {
    glow: "150,226,214",
    core: "255,246,220",
    lines: "214,170,92",
    brine: ["#100c18", "#33304a", "#7fb4ae", "#f3e2b4"],
    pop(p, x, y, k) {
      const L = { add: 0, fade: 4 };
      P_("glow", x, y, 0.45, 260 * k, 620 * k, { rgb: "255,206,120", al: 0.6, e: 0.3 });
      for (let i = 0; i < 12 * k; i++) {
        const a = rnd(-1.2, 1) + (p.f > 0 ? 0 : Math.PI),
          v = rnd(600, 2500);
        P_("flake", x, y, rnd(0.45, 1), rnd(16, 44) * k, 12, {
          ...L,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 320,
          g: 2300,
          drag: 1.7,
          ro: rnd(0, 6),
          vr: rnd(-10, 10),
          asp: rnd(0.4, 1),
          rgb: ["176,240,226", "240,196,226", "250,240,214", "28,20,34"][i % 4]
        });
      }
      for (let i = 0; i < 26 * k; i++) {
        const a = rnd(0, TAU),
          v = rnd(200, 1500);
        P_("glow", x + rnd(-60, 60), y + rnd(-60, 60), rnd(0.5, 1.3), rnd(8, 18), 5, {
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 200,
          g: 500,
          drag: 2.6,
          rgb: i % 4 ? "255,206,112" : "255,244,210",
          al: 0.95
        });
      }
    }
  }
};
const wear = (id, on) => {
  const F = CH[id],
    A = ARTS[id];
  if (!A || !F) return;
  if (!F.plain) {
    F.plain = {};
    for (const k in A) F.plain[k] = F[k];
  }
  Object.assign(F, on ? A : F.plain);
};
