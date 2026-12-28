// The rules checked through the real keys, frame by frame, run by rules.mjs in the open page. PART: a fighter (his own blows, chains, skills),
// `kits` (what only one of them can do), `edge` (what happens at the wrong moment), or `rest` (what all of them share)
(() => {
  let T = 90;
  const out = [],
    ko = [],
    K = {
      L: "KeyX",
      M: "KeyC",
      H: "KeyV",
      K: "KeyZ",
      S: "KeyS",
      P: "KeyD",
      T: "KeyF",
      U: "KeyE",
      D: "Space",
      l: "ArrowLeft",
      r: "ArrowRight",
      u: "ArrowUp",
      d: "ArrowDown"
    };
  const step = n => {
      for (let i = 0; i < n; i++) FIGHT.tick((T += 1 / 60));
    },
    ev = (k, on) => document.body.dispatchEvent(new KeyboardEvent(on ? "keydown" : "keyup", { code: K[k], bubbles: true })),
    dn = k => ev(k, 1),
    up = k => ev(k, 0),
    tap = (k, n = 2) => {
      dn(k);
      step(n);
      up(k);
    };
  const me = () => FIGHT.me,
    him = () => FIGHT.him,
    S = () => DUEL();
  // a fresh round, him standing still unless told; D: the distance
  const go = (a, D = 650, b = "ronin") => {
    for (const k in K) up(k);
    window.BOT2 = () => ({ dir: 0 });
    FIGHT.start(a, b, 0);
    step(120);
    me().x = -D / 2;
    him().x = D / 2;
    step(4);
  };
  const ok = (n, c, x = "") => {
    (c ? out : ko).push(n + (x !== "" ? " [" + x + "]" : ""));
  };
  const strike = id => {
    let d = 0;
    window.BOT2 = () => (d++ ? { dir: 0 } : { dir: 0, down: id[0] === "c", cmd: { id: id.replace("c", "") } });
  };
  const IDS = FIGHT.ids,
    PART = window.PART;
  // what each of them alone can do (`kit`): the key kept down, let go, pressed on the impact, and how one answers it
  if (PART === "kits") {
    const until = (f, n = 200) => {
      let i = 0;
      while (i++ < n && !f()) step(1);
      return i <= n;
    };
    // the ronin: a heavy cut stays; H kept down, the click opens it
    const cuts = () => (me().k.cuts || []).length;
    go("ronin", 900);
    tap("H");
    until(() => me().st === "idle");
    ok("ronin: a heavy cut stays in the air", cuts() === 1, cuts());
    ok("ronin: H tapped, the blade stays out", me().st === "idle");
    step(320);
    ok("ronin: the cut fades by itself", cuts() === 0, cuts());
    go("ronin", 900);
    dn("H");
    until(() => me().mv && me().mv.key === "noto_");
    let h = him().hp;
    until(() => him().hp < h, 60);
    up("H");
    ok("ronin: put away, the cut opens on the one who stands in it", him().hp < h, Math.round(h - him().hp));
    step(60);
    ok("ronin: free again, nothing left", me().st === "idle" && cuts() === 0, me().st + " " + cuts());
    go("ronin", 900);
    dn("H");
    until(() => me().mv && me().mv.key === "noto_");
    him().x = 1900;
    h = him().hp;
    step(60);
    up("H");
    ok("ronin: out of the cut, nothing", him().hp === h, Math.round(h - him().hp));
    go("ronin", 700);
    tap("H");
    until(() => me().st === "idle");
    strike("L");
    until(() => me().hp < me().max, 60);
    ok("ronin: struck, he loses his cuts", me().hp < me().max && cuts() === 0, cuts());
    // Tick: the key kept down stops his image, let go it strikes, harder
    const hold = (n, foe) => {
      go("tick", 800);
      if (foe) window.BOT2 = foe;
      const h = him().hp;
      dn("H");
      until(() => me().still, 40);
      const s = me().s;
      step(n);
      const same = me().still ? me().s === s : null;
      up("H");
      step(50);
      return { same, d: Math.round(h - him().hp), gd: him().gd };
    };
    const q0 = hold(1),
      q1 = hold(30);
    ok("tick: his image is stopped while the key is down", q1.same === true);
    ok("tick: the longer it waits the harder it strikes", q1.d > q0.d && q0.d > 0, q0.d + " " + q1.d);
    ok("tick: it goes by itself in the end", hold(80).d > 0);
    go("tick", 800);
    dn("H");
    until(() => me().still, 40);
    step(6);
    tap("P");
    h = him().hp;
    up("H");
    step(40);
    ok("tick: P while stopped, the blow never comes", him().hp === h && !me().still, Math.round(h - him().hp));
    go("tick", 800);
    dn("H");
    until(() => me().still, 40);
    strike("L");
    until(() => me().hp < me().max, 30);
    up("H");
    ok("tick: struck while stopped, he is free of it", me().hp < me().max && !me().still, me().st);
    // Kage: the weight planted, then through him from behind; a guard that faces her does not stop it, a jump does
    const weight = (guard, jump) => {
      go("kage", 900);
      dn("M");
      const on = until(() => me().k.tie, 60);
      until(() => me().st === "idle" && him().st === "idle");
      const h = him().hp;
      if (guard) window.BOT2 = () => ({ dir: guard * him().f });
      if (jump) {
        window.BOT2 = () => ({ dir: 0, cmd: { id: "jump", dir: 0 } });
        until(() => him().y < -700, 60);
      }
      up("M");
      step(45); // (the way back, and the hit stop)
      return { on, d: Math.round(h - him().hp), off: !me().k.tie && !me().lock };
    };
    let w = weight();
    ok("kage: M kept down plants the weight", w.on);
    ok("kage: let go, it comes back through him", w.d > 0 && w.off, w.d);
    ok("kage: a guard away from her does not stop it", weight(-1).d > 0);
    ok("kage: guarded away from the weight, towards her, it does", weight(1).d === 0);
    ok("kage: jumped, it touches nothing", weight(0, 1).d === 0);
    go("kage", 900);
    dn("M");
    until(() => me().k.tie && me().st === "idle");
    const x0 = me().x;
    tap("D");
    step(20);
    up("M");
    ok("kage: D, it pulls her to it", Math.abs(me().x - x0) > 500 && !me().k.tie, Math.round(me().x - x0));
    // Tetsu: the next blow on the impact
    const beat = late => {
      go("tetsu", 560);
      tap("L");
      until(() => me().touched, 30);
      step(late);
      tap("M");
      step(14); // (the hit stop ends, then the key is read)
      return me().k.n || 0;
    };
    ok("tetsu: pressed on the impact, his fists heat up", beat(1) === 1, beat(1));
    ok("tetsu: pressed too late, they do not", beat(20) === 0, beat(20));
    beat(1);
    step(200);
    ok("tetsu: without touching, the heat goes", !me().k.n);
    // Goriki: a stone, his foot
    const stones = () => FIGHT.stand.filter(q => q.stone),
      stone = () => {
        go("goriki", 3600); // (his club reaches 2700)
        tap("H");
        until(() => stones().length, 60);
        until(() => me().st === "idle");
        return stones().length;
      };
    ok("goriki: his heavy blow leaves a stone", stone() === 1);
    me().x = stones()[0].x - me().f * 600;
    h = him().hp;
    tap("K");
    step(60);
    ok("goriki: his foot sends it", him().hp < h && !stones().length, Math.round(h - him().hp));
    stone();
    him().x = stones()[0].x + 700;
    strike("M");
    step(30);
    ok("goriki: a blow breaks it", !stones().length, stones().length);
  }
  if (PART === "edge") {
    const still = () => ({ dir: 0 }),
      until = (f, n = 300) => {
        let i = 0;
        while (i++ < n && !f()) step(1);
        return i <= n;
      },
      // an order given once to one side, whatever the keys: w is BOT1 or BOT2
      once = (w, cmd, more = {}) => {
        let n = 0;
        window[w] = () => (n++ ? { dir: 0, ...more } : { dir: 0, ...more, cmd });
      },
      free_ = () => {
        window.BOT1 = null;
        window.BOT2 = still;
      },
      beaten = () => S().phase !== "fight";
    // nobody goes on fighting without life: through his guard, through his armour
    go("ronin", 620);
    him().hp = 2;
    window.BOT2 = () => ({ dir: 1 });
    step(3);
    once("BOT1", { id: "sp3", s: 1 });
    until(beaten, 90);
    ok("worn out behind his guard: he is beaten", beaten() && him().hp <= 0, Math.round(him().hp) + " " + S().phase);
    free_();
    let seen = "";
    for (let w = 1; w < 20 && !seen; w++) {
      go("ronin", 800, "goriki");
      him().hp = 5;
      once("BOT2", { id: "H" });
      step(w);
      once("BOT1", { id: "M" });
      step(20);
      if (him().hp <= 0) seen = S().phase;
      free_();
    }
    ok("struck through his armour: he is beaten", seen && seen !== "fight", seen || "never struck");
    // one killed in the air waits for the final blow on the ground; no round is won twice
    go("ronin", 640);
    me().wins = 1;
    him().hp = 1;
    him().y = -500;
    him().vy = -200;
    FIGHT.setSt(him(), "air", "up", 1);
    once("BOT1", { id: "jump", dir: 0 });
    step(4);
    once("BOT1", { id: "M" });
    until(beaten, 120);
    free_();
    step(20);
    ok("beaten in the air, he waits on the ground", !beaten() || him().y === 0, S().phase + " " + Math.round(him().y));
    // the clock: the one who has less loses without flying off; level, ten seconds more
    if (window.INNER) {
      go("ronin");
      him().hp = 500;
      INNER.timer = 0.05;
      let high = 0;
      for (let i = 0; i < 60; i++) {
        step(1);
        high = Math.min(high, him().y);
      }
      ok("time over: the loser does not fly", high === 0 && S().phase === "ko", high + " " + S().phase);
      go("ronin");
      INNER.timer = 0.05;
      step(10);
      ok("time over, level: they go on", S().phase === "fight" && INNER.timer > 8, S().phase);
      // focus lost: everything waits, whatever is on the screen
      for (const ph of ["intro", "fight", "finish"]) {
        for (const k in K) up(k);
        FIGHT.start("ronin", "tetsu", 0);
        if (ph !== "intro") step(120);
        if (ph === "finish") FIGHT.phase = "finish";
        window.dispatchEvent(new Event("blur"));
        ok("focus lost during " + ph + ": it waits", INNER.paused);
        INNER.pause(false);
      }
    }
    // two blows on the same image: neither side always wins
    let mine_ = 0,
      his = 0;
    for (let i = 0; i < 24; i++) {
      go("ronin", 600);
      once("BOT1", { id: "M" });
      once("BOT2", { id: "M" });
      step(24);
      if (me().hp > him().hp) mine_++;
      if (me().hp < him().hp) his++;
      free_();
    }
    ok("the same blow at the same time: a fair draw", mine_ > 2 && his > 2, mine_ + " / " + his);
    // a parry kept down is not a wall
    go("ronin", 620);
    me().ki = 300;
    dn("P");
    step(30);
    const h0 = me().hp;
    once("BOT2", { id: "M" });
    step(40);
    up("P");
    free_();
    ok("a parry kept down too long is beaten", me().hp < h0, Math.round(h0 - me().hp));
    // the trap he has just dodged, and the slow time, do nothing to one who is in a scene
    go("tick", 900);
    me().ki = 300;
    dn("l");
    step(1);
    tap("S");
    up("l");
    step(4);
    FIGHT.startScene(me(), "throw", { dmg: 10 });
    step(50);
    ok("his alarm does not slow one held in a scene", !(him().ts > 0));
    // the scenes: their steps in order, at any pace of the screen, and nobody left outside or in the air
    for (const a of IDS) {
      const L = Object.entries({ ...FIGHT.CH[a].scenes, ...(window.INNER ? { throw: INNER.SCENES.throw } : {}) }),
        bad = [];
      for (const [n] of L) {
        const at = [];
        for (const fps of [30, 144]) {
          go(a, 700, a === "tetsu" ? "ronin" : "tetsu");
          him().x = 1900;
          me().x = 1300;
          him().y = -400;
          FIGHT.startScene(me(), n, { dmg: 40 });
          if (!S().scene) break;
          const order = FIGHT.scene.steps.every((q, i, B) => !i || B[i - 1][0] <= q[0]);
          if (!order) bad.push(n + " out of order");
          let i = 0,
            x = him().x;
          for (; i < fps * 14 && S().scene; i++) {
            x = him().x;
            FIGHT.tickAt(1 / fps, (T += 1 / fps));
          }
          if (S().scene) bad.push(n + " never ends");
          at.push(him().x);
          if (Math.abs(him().x - x) > 200) bad.push(n + " jumps " + Math.round(him().x - x));
          for (let j = 0; j < fps * 3; j++) FIGHT.tickAt(1 / fps, (T += 1 / fps));
          if (me().st !== "idle" || me().y !== 0 || him().y !== 0 || Math.abs(him().x) > 2101)
            bad.push(
              n +
                " leaves " +
                me().st +
                " " +
                Math.round(me().y) +
                ", him " +
                him().st +
                " " +
                Math.round(him().y) +
                " " +
                Math.round(him().x)
            );
        }
        if (at.length === 2 && Math.abs(at[0] - at[1]) > 260) bad.push(n + " ends " + Math.round(at[0]) + " or " + Math.round(at[1]));
      }
      ok(a + ": his " + L.length + " scenes, at 30 and 144 images a second", !bad.length, bad.join(", "));
    }
    // ── what the fingers feel ──
    for (const a of IDS) {
      const F = FIGHT.CH[a],
        name = F.name;
      go(a, 640);
      // the picture that stays when a blow lands is the one where it touches (Tick moves by steps, on purpose)
      if (a !== "tick") {
        const late = [];
        for (const k of ["L", "M", "H", "K"]) {
          go(a, 640);
          him().x = me().x + Math.min(900, me().c.mv[k].reach - 120);
          step(2);
          tap(k);
          until(() => him().hp < him().max, 60);
          step(5);
          const m = me().mv;
          if (m && !m.multi && him().hp < him().max && !(me().s >= m.at - 0.06)) late.push(k + " " + me().s.toFixed(1) + "/" + m.at);
        }
        ok(a + ": the stop shows the blow touching", !late.length, late.join(", "));
      }
      // typed ahead, all of them come, in their order
      const lost = [];
      for (const n of [3, 5, 6, 8, 10]) {
        go(a, 640, a === "ronin" ? "tetsu" : "ronin");
        me().ki = 300;
        const out_ = [];
        let last = null,
          s = 0;
        for (let i = 0; i < 170; i++) {
          const k = i / n;
          if (k === Math.floor(k) && k < 4) dn("LMHS"[k]);
          if ((i - 2) / n === Math.floor((i - 2) / n) && (i - 2) / n < 4 && i > 1) up("LMHS"[(i - 2) / n]);
          step(1);
          const m = me().mv;
          if (m && (m !== last || me().s < s) && (!last || m.key !== last.key)) {
            out_.push(m.key.replace(/^sp.*/, "S"));
            last = m;
          }
          s = me().s;
          if (S().scene) break;
        }
        if (!/L.*M.*H.*S/.test(out_.join(""))) lost.push(n + ": " + out_.join(">"));
      }
      ok(a + ": light, medium, heavy, skill typed fast all come", !lost.length, lost.join(", "));
      // no skill breaks a whole guard by itself
      const broke = [];
      for (const k in me().c.mv)
        if (/^sp\d\d$/.test(k) && !me().c.mv[k].noHit && !me().c.mv[k].counter) {
          go(a, 640);
          me().ki = 300;
          window.BOT2 = () => ({ dir: -him().f });
          step(4);
          FIGHT.startMove(me(), me().c.mv[k]);
          for (let i = 0; i < 110; i++) {
            step(1);
            if (him().st === "hit" && him().stunT > 50) {
              broke.push(k);
              break;
            }
          }
        }
      ok(a + ": no skill breaks a whole guard alone", !broke.length, broke.join(", "));
    }
    // a throw is escaped once it is seen, not later
    const held_ = n => {
      go("ronin", 560);
      once("BOT2", { id: "throw" });
      until(() => S().scene === "throw", 60);
      window.BOT2 = still;
      step(n);
      tap("T");
      step(60);
      return me().max - me().hp;
    };
    ok("a throw is escaped a quarter of a second after it begins", held_(8) === 0);
    ok("and not once he is lifted", held_(18) > 0);
    window.BOT2 = null;
    return JSON.stringify({ KO: ko, ok: out, ER: window.ER });
  }
  for (const a of IDS.filter(a => a === PART)) {
    go(a);
    let best = 0;
    const run = n => {
        for (let i = 0; i < n; i++) {
          step(1);
          best = Math.max(best, me().combo);
        }
      },
      near = me().c.mv.L.reach - 150;
    const seq = (...q) => {
      for (const k of q) {
        for (let i = 0; i < 80 && !(me().touched && me().mv); i++) run(1);
        dn(k);
        run(2);
        up(k);
        run(3);
      }
    };
    go(a, near);
    me().ki = 300;
    tap("L");
    run(4);
    seq("M", "H", "S", "U");
    run(700);
    ok(a + ": light, medium, heavy, skill, super", best >= 5, best + " hits, " + Math.round(him().hp) + " left");
    go(a, near);
    best = 0;
    dn("d");
    step(2);
    dn("H");
    run(2);
    up("H");
    up("d");
    for (let i = 0; i < 60 && !me().touched; i++) run(1);
    dn("u");
    run(3);
    up("u");
    for (let i = 0; i < 40 && me().st !== "air"; i++) run(1);
    for (const k of "LMH") {
      dn(k);
      run(12);
      up(k);
    }
    run(60);
    ok(a + ": launched, then struck in the air", best >= 3, best + " hits");
    go(a);
    let y0 = 0;
    dn("u");
    step(3);
    up("u");
    for (let i = 0; i < 60; i++) {
      step(1);
      y0 = Math.max(y0, -me().y);
    }
    ok(a + ": jump", y0 > 800, Math.round(y0));
    go(a, 1500);
    dn("u");
    step(3);
    up("u");
    step(16);
    tap("S");
    const dv = me().mv && me().mv.key;
    ok(a + ": skill in the air", dv === "jS", dv);
    step(150);
    ok(a + ": lands on his feet", me().y === 0 && me().st === "idle", me().st);
    for (const n of ["L", "M", "H", "K", "cL", "cM", "cH", "cK", "fH", "T"]) {
      const R = n === "T" ? 500 : me().c.mv[n].reach - 130;
      go(a, R);
      const h = him().hp;
      if (n[0] === "c") dn("d");
      if (n === "fH") dn("r");
      step(1);
      dn(n === "T" ? "T" : n[1] || n);
      step(2);
      for (const k in K) up(k);
      step(n === "T" ? 200 : 60);
      ok(a + " " + n + " reaches at " + Math.round(R), him().hp < h, Math.round(h - him().hp));
    }
    for (const n of ["L", "M", "H", "K"]) {
      go(a);
      const m = me().c.mv[n];
      ok(a + " " + n + ": readable and quick enough", m.st >= (n === "L" ? 3 : 5) && m.st <= 26, m.st + "+" + m.ac + "+" + m.rc);
    }
    for (const s of ["sp1", "sp2", "sp3", "sp4"])
      for (const x of [1, 2]) {
        go(a, 700);
        me().ki = 300;
        const ki = me().ki;
        if (s !== "sp1") dn(s === "sp2" ? "d" : s === "sp3" ? "r" : "l");
        step(1);
        tap("S");
        if (x === 2) {
          step(1);
          tap("S");
        }
        for (const k of "dlr") up(k);
        let m = "",
          sc = "";
        for (let i = 0; i < 330; i++) {
          step(1);
          if (me().mv && /^sp/.test(me().mv.key)) m = me().mv.key;
          sc = S().scene || sc;
        }
        ok(
          a + " " + s + (x === 2 ? " twice: its strong form" : ""),
          m.startsWith(s) && (x === 1 || m === s + "2"),
          m + (sc ? " scene " + sc : "") + " " + Math.round(him().max - him().hp)
        );
        // what it promises comes: its scene, and life taken (counters and what is laid on the ground wait for the other one)
        const M = me().c.mv[s + (x === 2 ? 2 : m.slice(3) || 0)],
          waits = M.counter || M.noHit;
        if (M.cine) ok(a + " " + s + x + ": its scene plays", sc === M.cine, sc + " for " + M.cine);
        if (!waits) ok(a + " " + s + x + ": it hurts", him().hp < him().max, m);
        ok(a + " " + s + x + ": free again", me().st === "idle", me().st);
      }
    // struck by all of them, he comes back on his feet
    for (const b of IDS) {
      go(a, 600, b);
      strike("H");
      step(240);
      ok(
        a + " gets up after " + b,
        me().st === "idle" && me().y === 0 && me().hp < me().max,
        me().st + " " + Math.round(me().max - me().hp)
      );
    }
    // the perfect dodge, whoever strikes, then the flurry
    for (const b of IDS)
      for (const n of ["M", "H"]) {
        go(a, 600, b);
        him().x = me().x + him().c.mv[n].reach - 160;
        step(2);
        const h = me().hp;
        strike(n);
        step(2);
        let i = 0;
        while (him().mv && him().s < him().mv.st - 8 && i++ < 90) step(1);
        dn("l");
        step(1);
        dn("D");
        step(1);
        up("D");
        up("l");
        step(2);
        const st = me().st,
          fl = me().flurry;
        step(12);
        const hh = him().hp;
        tap("M");
        let sc = "";
        for (let j = 0; j < 260; j++) {
          step(1);
          sc = S().scene || sc;
        }
        ok(
          a + " dodges " + b + " " + n + ", then the flurry",
          st === "evade" && me().hp === h && sc === "flurry" && him().hp < hh - 60,
          st + " " + sc + " " + Math.round(hh - him().hp)
        );
      }
  }
  if (PART !== "rest") {
    window.BOT2 = null;
    return JSON.stringify({ KO: ko, ok: out, ER: window.ER });
  }
  {
    go("ronin", 3000);
    dn("r");
    step(3);
    up("r");
    step(3);
    dn("r");
    step(24);
    const r = me().st;
    step(20);
    up("r");
    step(3);
    const k = me().st;
    step(30);
    ok("run, then skid", r === "run" && k === "skid" && me().st === "idle", r + " " + k);
  }
  {
    go("ronin", 700);
    dn("u");
    dn("r");
    step(3);
    up("u");
    step(80);
    up("r");
    step(20);
    ok("somersault over him", me().x > him().x && me().f < 0, Math.round(me().x - him().x) + " " + me().f);
  }
  {
    go("ronin");
    me().ki = 0;
    tap("U");
    step(5);
    ok("super without its bars: the game says so", document.querySelector(".l .word").textContent.includes("2 bars"));
  }
  const way = (name, ks, want) => {
    go("ronin", 1500);
    for (const st of ks) {
      for (const k of "lrud") up(k);
      for (const k of st) dn(k);
      step(3);
    }
    dn("M");
    step(2);
    up("M");
    for (const k of "lrud") up(k);
    const m = me().mv && me().mv.key;
    ok("old way " + name, m && m.startsWith(want), m);
  };
  way("236", ["d", "dr", "r"], "sp1");
  way("623", ["r", "d", "dr"], "sp2");
  way("214", ["d", "dl", "l"], "sp3");
  way("22", ["d", "", "d"], "sp4");
  const def = (name, id, keys, test, D = 620) => {
    go("ronin", D);
    const h = me().hp;
    for (const k of keys) dn(k);
    step(4);
    strike(id);
    step(70);
    ok(name, test(h - me().hp), Math.round(h - me().hp));
    for (const k in K) up(k);
  };
  def("standing guard against a medium", "M", ["l"], d => d === 0);
  def("crouching guard against a sweep", "cK", ["l", "d"], d => d === 0);
  def("standing guard against a sweep: held, at a cost", "cK", ["l"], d => d > 0 && d < 25, 480);
  for (const low of [0, 1]) {
    go("ronin", 560);
    dn("l");
    if (low) dn("d");
    step(4);
    let n = 0;
    window.BOT2 = () => (n++ ? { dir: 0 } : { dir: -1, cmd: { id: "H" } });
    const h = me().hp;
    step(2);
    const k = him().mv && him().mv.key;
    step(68);
    for (const q in K) up(q);
    const d = Math.round(h - me().hp);
    ok(
      low ? "a blow from above gets over a crouching guard" : "a standing guard stops a blow from above",
      k === "fH" && (low ? d > 0 : d === 0),
      k + " " + d
    );
  }
  {
    go("ronin", 1200);
    dn("l");
    step(22);
    const m = me(),
      w = m.x;
    step(4);
    ok("stepping back behind his guard", m.st === "idle" && m.gk > 0.9 && m.x < w && m.q.w > 40, m.st + " " + m.gk.toFixed(2));
    up("l");
  }
  def("no guard: struck", "M", [], d => d > 0);
  // crouched: what goes high goes over him, what goes low does not, and his answer hits harder
  for (const [b, n] of [
    ["ronin", "L"],
    ["tetsu", "L"],
    ["tetsu", "H"],
    ["kage", "M"],
    ["goriki", "M"],
    ["tick", "L"]
  ])
    for (const a of IDS) {
      go(a, 600, b);
      him().x = me().x + him().c.mv[n].reach - 160;
      dn("d");
      step(8);
      const h = me().hp;
      strike(n);
      step(him().c.mv[n].st + 14);
      const t = me().duckT;
      step(40);
      up("d");
      ok(a + " crouched ducks " + b + " " + n, me().hp === h && t > 0, Math.round(h - me().hp) + " " + (t || 0).toFixed(2));
    }
  for (const n of ["M", "K", "cM", "cK"]) {
    go("ronin", 560, "ronin");
    dn("d");
    step(8);
    const h = me().hp;
    strike(n);
    step(50);
    up("d");
    ok("crouched, struck by " + n, me().hp < h, Math.round(h - me().hp));
  }
  {
    const wave = s => {
      go("ronin", 1700);
      dn("d");
      step(8);
      const h = me().hp;
      let n = 0;
      window.BOT2 = () => (n++ ? { dir: 0 } : { dir: 0, cmd: { id: "sp1", s } });
      step(110);
      up("d");
      return h - me().hp;
    };
    const a = wave(0),
      b = wave(1);
    ok("crouched under the high wave, not under the stronger one", a === 0 && b > 0, Math.round(a) + " " + Math.round(b));
  }
  {
    const hit = duck => {
      go("ronin", 560);
      dn("d");
      step(8);
      strike(duck ? "L" : "x");
      step(12);
      const h = him().hp;
      tap("H");
      up("d");
      step(40);
      return h - him().hp;
    };
    const a = hit(0),
      b = hit(1);
    ok("the answer after ducking hits harder", b > a && a > 0, Math.round(a) + " then " + Math.round(b));
  }
  {
    go("ronin");
    const h = me().hp;
    strike("cK");
    step(1);
    dn("u");
    step(3);
    up("u");
    step(60);
    ok("a jump over the sweep", me().hp === h, Math.round(h - me().hp));
  }
  for (const w of [2, 8]) {
    go("ronin");
    const h = me().hp;
    strike("H");
    step(1);
    let i = 0;
    while (him().mv && him().s < him().mv.st - w && i++ < 60) step(1);
    dn("P");
    step(2);
    up("P");
    step(14);
    ok("parry " + w + " images before", me().hp === h, me().po + " against " + him().po + " ki " + Math.round(me().ki));
  }
  {
    let n = 0;
    go("ronin", 650, "goriki");
    for (let i = 0; i < 6; i++) {
      strike("H");
      step(1);
      let j = 0;
      while (him().mv && him().s < him().mv.st - 19 && j++ < 60) step(1);
      tap("D");
      step(90);
      if (me().st === "evade" || me().flurry > 0) n++;
    }
    ok("a dodge far too early is not perfect", n === 0, n);
  }
  {
    go("ronin", 560);
    let d = 0;
    window.BOT2 = () => (d++ ? { dir: 0 } : { dir: 0, cmd: { id: "throw" } });
    step(3);
    tap("T");
    step(40);
    ok("throw escaped", me().hp === me().max);
  }
  {
    go("ronin", 500);
    me().ki = 300;
    tap("H");
    for (let i = 0; i < 40 && !me().touched; i++) step(1);
    step(12);
    dn("r");
    step(1);
    tap("D");
    up("r");
    step(3);
    ok("break", me().ki < 240, me().st + " ki " + Math.round(me().ki));
  }
  {
    go("ronin", 500);
    let best = 0;
    dn("r");
    for (let i = 0; i < 30; i++) {
      dn(i % 2 ? "K" : "M");
      step(5);
      up(i % 2 ? "K" : "M");
      step(4);
      best = Math.max(best, me().combo);
    }
    up("r");
    ok("medium and kick do not loop", best < 6, best);
  }
  for (const a of IDS) {
    go(a, 600);
    him().hp = 1;
    me().wins = 1;
    tap("M");
    for (let i = 0; i < 200 && S().phase === "fight"; i++) {
      step(1);
      if (i % 40 === 39) tap("M");
    }
    step(6);
    const p = S().phase;
    tap("S");
    step(30);
    const sc = S().scene;
    step(700);
    ok(a + ": final blow", p === "finish" && sc === "finish" && S().phase === "over", p + " " + sc + " " + S().phase);
  }
  // the giant's beam: down, forward and the skill; or heavy, then heavy again
  {
    const beam = (D, s, prep, b = "ronin") => {
      go("goriki", D, b);
      me().ki = 300;
      if (prep) prep();
      const h = him().hp;
      let key = "",
        sc = "";
      dn("d");
      dn("r");
      step(1);
      tap("S");
      if (s === 2) {
        step(1);
        tap("S");
      }
      up("d");
      up("r");
      for (let i = 0; i < 330; i++) {
        step(1);
        if (me().mv && /^sp/.test(me().mv.key)) key = me().mv.key;
        sc = S().scene || sc;
      }
      return { key, sc, d: Math.round(h - him().hp), st: me().st };
    };
    let r = beam(2600, 1);
    ok("beam from afar", r.key === "sp51" && r.d > 60 && r.st === "idle", r.key + " " + r.d);
    r = beam(1800, 2);
    ok("beam, its strong form and its scene", r.key === "sp52" && r.sc === "goka" && r.st === "idle", r.key + " " + r.sc + " " + r.d);
    go("ronin", 700);
    me().ki = 300;
    dn("d");
    dn("r");
    step(1);
    tap("S");
    up("d");
    up("r");
    ok("down, forward and skill is still the second skill of the others", me().mv && me().mv.key === "sp21", me().mv && me().mv.key);
    step(120);
    const at = (s, k) => {
      go("ronin", 1500, "goriki");
      if (k === "d") dn("d");
      step(8);
      const h = me().hp;
      let n = 0;
      window.BOT2 = () => (n++ ? { dir: 0 } : { dir: 0, cmd: { id: "sp5", s } });
      if (k === "u") {
        step(21);
        dn("u");
        step(3);
        up("u");
      }
      step(130);
      up("d");
      return Math.round(h - me().hp);
    };
    const a = at(0, "d"),
      b = at(1, "d"),
      c = at(1, "");
    ok("crouched under the light beam, not under the stronger one", a === 0 && b > 0 && c > 0, a + " " + b + " " + c);
    go("goriki", 900);
    let key = "",
      best = 0;
    tap("H");
    for (let i = 0; i < 60 && !me().touched; i++) step(1);
    step(3);
    tap("H");
    for (let i = 0; i < 150; i++) {
      step(1);
      if (me().mv && me().mv.key === "sp51") key = "sp51";
      best = Math.max(best, me().combo);
    }
    ok("heavy, then heavy again: the beam, in one combo", key === "sp51" && best >= 4, key + " " + best + " hits");
  }
  // training: the one who strikes, the one who guards
  window.BOT2 = null;
  for (const k in K) up(k);
  return JSON.stringify({ KO: ko, ok: out, ER: window.ER }, null, 0);
})();
