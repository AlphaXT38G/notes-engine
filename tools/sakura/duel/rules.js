// The rules checked through the real keys, frame by frame, run by rules.mjs in the open page. PART: a fighter (his own blows, chains, skills, scenes),
// `kits` (what only one of them can do), `edge` (what happens at the wrong moment), `edge2` (the same, with what the game keeps to itself:
// window.INNER, given by bare.mjs only), or `rest` (what all of them share)
(async () => {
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
  // ── what is looked at for each of them, in his own part ──
  // his scenes: their steps in order, at any pace of the screen, and nobody left outside or in the air
  const scenes = a => {
    // (those they share, once: `flurry` leaps as Tetsu's scenes do, `finish` ends a round and is looked at apart)
    const L = [...Object.keys(FIGHT.CH[a].scenes), "throw", ...(a === "ronin" ? ["flurry"] : [])],
      bad = [];
    for (const n of L) {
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
      if (at.length === 2 && Math.abs(at[0] - at[1]) > 110) bad.push(n + " ends " + Math.round(at[0]) + " or " + Math.round(at[1]));
    }
    ok(a + ": his " + L.length + " scenes, at 30 and 144 images a second", !bad.length, bad.join(", "));
  };
  // what the fingers feel
  const fingers = a => {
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
    let most = 0;
    for (const k in me().c.mv)
      if (/^sp\d\d$/.test(k) && !me().c.mv[k].noHit && !me().c.mv[k].counter) {
        go(a, 640);
        me().ki = 300;
        window.BOT2 = () => ({ dir: -him().f });
        step(4);
        FIGHT.startMove(me(), me().c.mv[k]);
        for (let i = 0; i < 110; i++) {
          step(1);
          most = Math.max(most, 100 - him().gd);
          if (him().st === "hit" && him().stunT > 50) {
            broke.push(k);
            break;
          }
        }
      }
    ok(a + ": no skill breaks a whole guard alone", !broke.length && most < 75, broke.join(", ") || Math.round(most));
    // a jump forward, the arrow let go as he leaves the ground (kept down, it carries him a fifth further)
    go(a);
    me().x = -1400;
    him().x = 2000;
    step(2);
    dn("r");
    dn("u");
    until(() => me().y < 0, 20);
    up("u");
    up("r");
    const x0 = me().x;
    let air = 0,
      top = 0;
    for (; me().y < 0 && air < 120; air++) {
      top = Math.max(top, -me().y);
      step(1);
    }
    const far = me().x - x0;
    ok(
      a + ": a jump of 45 to 53 images, over 1000 high, about 1000 long",
      air >= 45 && air <= 53 && top > 1000 && far > 950 && far < 1100,
      [air, top, far].map(Math.round).join(" ")
    );
  };
  // what each of them alone can do (`kit`): the key kept down, let go, pressed on the impact, and how one answers it
  if (PART === "kits") {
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
    // Silverine: the bow keeps him on the tines, the arrow held says where he goes
    if (FIGHT.ids.includes("silverine")) {
      const bowed = (key, o = {}) => {
        go("silverine", 640);
        const far = me().c.mv[o.by || "H"].reach - 150;
        go("silverine", Math.min(1900, far));
        if (o.guard) window.BOT2 = () => ({ dir: -him().f });
        tap(o.by ? "S" : "H");
        const on = until(() => me().k.on && me().k.on.t > 0, 80);
        if (key) dn(key);
        if (o.off) once("BOT2", { id: "throw" });
        let lift = 0,
          x = 0,
          h = 0;
        until(() => {
          if (!me().k.on) return true;
          lift = Math.min(lift, him().y);
          x = him().x;
          h = him().hp;
        }, 60);
        const r = { on, lift, x, free: me().st === "idle" && him().st === "idle" };
        let top = 0;
        for (let i = 0; i < (o.n || 34); i++) {
          step(1);
          top = Math.min(top, him().y);
        }
        if (key) up(key);
        return { ...r, top, d: h - him().hp, dx: him().x - x, at: him().x - me().x, st: him().st };
      };
      let t = bowed("", { n: 1 });
      ok("silverine: her bow keeps him on the tines", t.on && t.lift < -250, Math.round(t.lift));
      until(() => me().st === "idle", 90);
      ok("silverine: no arrow, he is let down and she is the first to move", him().st === "hit" && him().y === 0, him().st);
      ok("silverine: on his guard, nobody is caught", !bowed("", { guard: 1 }).on);
      t = bowed("r");
      ok("silverine: forward, he goes far", t.dx > 700, Math.round(t.dx));
      t = bowed("l");
      ok("silverine: back, he lands behind her", t.at < -200, Math.round(t.at));
      t = bowed("d");
      ok(
        "silverine: down, he is slammed there, and it hurts more",
        t.st === "down" && Math.abs(t.dx) < 200 && t.d > 30,
        t.st + " " + Math.round(t.d)
      );
      t = bowed("u");
      ok("silverine: up, he goes high", t.top < -900, Math.round(t.top));
      bowed("u", { by: "sp10", n: 4 });
      step(2);
      tap("u");
      ok(
        "silverine: she follows him with a jump",
        until(() => me().st === "air", 24),
        me().st
      );
      t = bowed("", { off: 1 });
      ok("silverine: T in time, he gets off", t.on && t.free && t.d === 0, t.free + " " + Math.round(t.d));
      ok("silverine: her long thrust keeps him too", bowed("d", { by: "sp10" }).on);
      // a skill typed while she holds him: he falls, it comes
      go("silverine", 640);
      him().x = me().x + me().c.mv.H.reach - 150;
      tap("H");
      until(() => me().k.on && me().k.on.t > 4, 80);
      tap("S");
      step(3);
      ok("silverine: a skill takes him off the tines", !me().k.on && me().mv && /^sp1/.test(me().mv.key), me().mv && me().mv.key);
      // under the cloche nothing of him is seen: never for long, and he always comes out
      for (const n of ["service", "super"]) {
        go("silverine", 640);
        FIGHT.startScene(me(), n, { dmg: 10 });
        let hid = 0;
        until(() => {
          if (him().on === false) hid++;
          return !FIGHT.scene;
        }, 900);
        ok("silverine: " + n + ", he is under the cloche less than 40 images", hid > 12 && hid < 40 && him().on, hid);
      }
    }
    // Arnaud: the measure, what comes from the air, the cape, the glove
    if (FIGHT.ids.includes("arnaud")) {
      const thrust = (D, guard) => {
        go("arnaud", D);
        if (guard) window.BOT2 = () => ({ dir: -him().f });
        step(2);
        const h = him().hp,
          g = him().gd;
        me().x = -D / 2;
        him().x = D / 2;
        tap("M");
        until(() => me().touched, 40);
        step(1);
        const r = { d: h - him().hp, g: g - him().gd },
          x = him().x;
        step(26);
        return { ...r, dx: Math.abs(him().x - x) };
      };
      go("arnaud", 900);
      const len = me().c.kit.span(me()) + (him().c.hurt || 150),
        end_ = thrust(len - 90),
        near = thrust(len - 700);
      ok("arnaud: at the measure, he hits harder", end_.d > near.d * 1.25 && near.d > 0, Math.round(near.d) + " " + Math.round(end_.d));
      ok("arnaud: nearer, he only pushes, further", near.dx > end_.dx + 80, Math.round(near.dx) + " " + Math.round(end_.dx));
      const g1 = thrust(len - 90, 1).g,
        g0 = thrust(len - 700, 1).g;
      ok("arnaud: at the measure, the guard wears twice", g1 > g0 * 1.7 && g0 > 0, g0.toFixed(1) + " " + g1.toFixed(1));
      go("arnaud", 300);
      tap("u");
      until(() => me().y < -700, 40);
      tap("S");
      until(() => me().touched, 60);
      until(() => me().st === "air", 20);
      const y0 = me().y;
      step(20); // (the hit stop, then up)
      ok("arnaud: his boots bounce off the head", me().st === "air" && me().y < y0 - 60, me().st + " " + Math.round(me().y - y0));
      go("arnaud", 800);
      strike("H");
      until(() => him().mv && him().s > him().mv.st - 6, 60);
      h = me().hp;
      once("BOT1", { id: "sp3", s: 0 });
      until(() => him().st === "hit", 30);
      ok("arnaud: the cape swallows a blow", him().st === "hit" && me().hp === h, him().st + " " + Math.round(h - me().hp));
      until(() => me().st === "idle", 90);
      ok("arnaud: and he is on the other side", me().x > him().x, Math.round(me().x - him().x));
      const glove = theirs => {
        go("arnaud", 1000);
        once("BOT1", { id: "sp4", s: 0 });
        const on = until(() => FIGHT.stand.some(q => q.glove && q.down), 90);
        until(() => me().st === "idle", 60);
        me().x = him().x - me().f * 700;
        const v = theirs ? me() : him(),
          h = v.hp;
        window.BOT1 = still;
        if (theirs) strike("M");
        else once("BOT1", { id: "K", s: 0 });
        until(() => v.hp < h, 60);
        step(1);
        return { on, d: h - v.hp, off: !FIGHT.stand.some(q => q.glove && q.t < q.life) };
      };
      const raw = (p, k) => p.c.mv[k].dmg * (p.c.power || 1) * 0.72, // (what hurt() takes for a first blow)
        a0 = glove(0),
        a1 = raw(me(), "K"),
        b0 = glove(1),
        b1 = raw(him(), "M");
      ok(
        "arnaud: the first to touch over the glove hits harder",
        a0.on && a0.off && a0.d > a1 * 1.2,
        Math.round(a1) + " " + Math.round(a0.d)
      );
      ok("arnaud: the other one too", b0.off && b0.d > b1 * 1.2, Math.round(b1) + " " + Math.round(b0.d));
      go("arnaud", 900);
      FIGHT.startScene(me(), "super", {});
      until(() => S().scene && FIGHT.scene.n > 2, 400);
      const off = me().body.bare;
      until(() => !S().scene, 900);
      step(2);
      ok("arnaud: his hat is off while he strikes, and back at the end", off && !me().body.bare, off + " " + me().body.bare);
      go("arnaud", 900);
      FIGHT.startScene(him(), "finish", {});
      until(() => me().body.cutAt, 300);
      step(60);
      ok("arnaud: the final blow takes his hat too", me().body.cutAt && me().body.bare === true, me().body.bare);
    }
    // Fuchi: the water in his dish, the puddles, the eddy
    if (FIGHT.ids.includes("fuchi")) {
      const water = () => me().c.kit.left(me()),
        pools = () => me().c.kit.pools(me()),
        idle_ = n => until(() => me().st === "idle" && !S().scene, n || 200),
        cast = id => (once("BOT1", { id, s: 0 }), step(3), idle_());
      go("fuchi", 3600);
      ok("fuchi: his dish is full when a round begins", water() === 3, water());
      cast("sp1");
      until(() => pools().length, 90);
      ok(
        "fuchi: the wave takes a third, and leaves a puddle where it dies",
        water() === 2 && pools().length === 1,
        water() + " " + pools().length
      );
      cast("sp3");
      ok("fuchi: his palms take none", water() === 2, water());
      cast("sp1");
      until(() => pools().length > 1, 90);
      cast("sp1");
      step(100);
      ok("fuchi: two puddles at most", pools().length === 2 && water() === 0, pools().length + " " + water());
      const walked = () => {
        const x = me().x;
        window.BOT1 = () => ({ dir: me().f });
        step(30);
        window.BOT1 = still;
        step(12);
        return Math.abs(me().x - x);
      };
      me().x = -1900;
      let dry = walked();
      ok("fuchi: empty, he hits less hard", me().weak < 0.9, me().weak);
      me().x = pools()[0].x;
      window.BOT1 = () => ({ dir: 0, down: true });
      step(45);
      ok("fuchi: crouched in a puddle, he fills it again", water() >= 1, water());
      step(60);
      window.BOT1 = still;
      step(20);
      ok("fuchi: a puddle fills it, no more", water() === 3 && me().weak === 1, water());
      me().x = -1900;
      ok("fuchi: empty, he is slower", walked() > dry * 1.12, Math.round(dry));
      go("fuchi", 640);
      once("BOT2", { id: "throw" });
      until(() => me().st === "down", 200);
      step(2);
      ok("fuchi: thrown to the ground, he spills a third", water() === 2, water() + " " + me().st);
      // the eddy: seen in time, no guard holds it, a jump does
      const eddy = how => {
        go("fuchi", 1900);
        once("BOT1", { id: "sp4", s: 0 });
        let n = 0;
        const h = him().hp;
        if (how === "guard") window.BOT2 = () => ({ dir: -him().f });
        until(() => FIGHT.stand.some(q => q.eddy), 60);
        if (how === "jump") {
          until(() => (n++, FIGHT.stand.some(q => q.eddy && q.t > 0.26)), 60);
          once("BOT2", { id: "jump", s: 0, dir: 0 });
        }
        until(() => (n++, S().scene || (me().mv && me().s >= me().mv.st)), 90);
        until(() => S().scene || me().st === "idle", 90);
        const got = !!S().scene;
        idle_(300);
        return { n, got, d: h - him().hp };
      };
      let e_ = eddy("guard");
      ok("fuchi: the eddy is seen 22 images before his hands", e_.n >= 22, e_.n);
      ok("fuchi: no guard holds it", e_.got && e_.d > 60, Math.round(e_.d));
      e_ = eddy("jump");
      ok("fuchi: a jump avoids it", !e_.got && e_.d === 0, e_.got + " " + Math.round(e_.d));
      free_();
    }
    // Heike: the shell, what the pincer holds, the claw on its chain, the tide
    if (FIGHT.ids.includes("heike")) {
      const back_ = () => until(() => me().st === "idle" && !S().scene, 300),
        // one blow of the other one on him, standing still unless `how`: what it cost him
        take = (id, how) => {
          const h = me().hp,
            cr = me().k.cr;
          window.BOT1 = how || still;
          strike(id);
          until(() => me().hp < h || me().k.cr !== cr, 60);
          step(1);
          return h - me().hp;
        };
      go("heike", 600);
      step(20);
      let d = take("M");
      ok("heike: standing still, a blow from the front breaks on his shell", d === 0 && me().k.cr === 1, Math.round(d) + " " + me().k.cr);
      ok("heike: and it is seen", me().body.mark === "1" && me().st === "idle", me().body.mark);
      go("heike", 560);
      step(20);
      take("L");
      me().x = him().x - 560;
      window.BOT2 = () => ({ dir: 0, cmd: { id: "M" } });
      until(() => me().hp < me().max, 40);
      ok("heike: the next blow of the string hurts", me().k.cr === 1 && me().hp < me().max, Math.round(me().max - me().hp));
      go("heike", 600);
      step(20);
      d = take("M", () => ({ dir: me().f }));
      ok("heike: walking, he takes it", d > 0 && !me().k.cr, Math.round(d));
      go("heike", 600);
      step(20);
      me().f = -me().f;
      window.BOT1 = still;
      once("BOT2", { id: "throw" });
      until(() => me().hp < me().max, 120);
      ok("heike: a throw passes the shell", me().hp < me().max && !me().k.cr, Math.round(me().max - me().hp));
      go("heike", 600);
      for (let i = 0; i < 3; i++) {
        me().k.sore = 0;
        me().x = him().x - 600;
        step(30);
        take("M");
        back_();
      }
      until(() => me().k.bare > 0, 60);
      ok("heike: the third crack and it falls", me().k.bare > 7 && me().hp === me().max, Math.round(me().max - me().hp));
      step(2);
      ok("heike: bare, it is seen", me().body.mark === "B", me().body.mark);
      const pace = () => {
        const x = me().x;
        window.BOT1 = () => ({ dir: me().f });
        step(30);
        window.BOT1 = still;
        return Math.abs(me().x - x);
      };
      window.BOT2 = still;
      me().x = -1900;
      him().x = 1900;
      const fast = pace();
      step(8 * 60);
      ok("heike: eight seconds, and it has grown again", !me().k.bare && me().body.mark === "" && !me().k.cr, me().body.mark);
      me().x = -1900;
      const slow = pace();
      ok("heike: bare, he is faster", fast > slow * 1.15, Math.round(fast) + " " + Math.round(slow));
      // the pincer
      const held = (key, o = {}) => {
        free_();
        go("heike", 640);
        const by = o.by || "H";
        go("heike", me().c.mv[by].reach - 160);
        if (o.guard) window.BOT2 = () => ({ dir: -him().f });
        tap(by);
        const on = until(() => me().k.on && me().k.on.t > 0, 80);
        if (o.off) once("BOT2", { id: "throw" });
        step(8);
        const h = him().hp;
        if (key) dn(key);
        const way = until(() => me().k.on && me().k.on.way, 40) && me().k.on.way;
        if (key) up(key);
        const e = until(() => !me().k.on, 90);
        step(2);
        const x = (him().x - me().x) * me().f;
        until(() => me().st === "idle", 120);
        return { on, way, e, x, d: h - him().hp, free: him().st !== "held" };
      };
      let c = held("H");
      ok("heike: the heavy blow holds, heavy again shuts it", c.on && c.way === "shutH_" && c.d > 30, c.way + " " + Math.round(c.d));
      const big = c.d;
      c = held("M", { by: "M" });
      ok("heike: so does the medium one, less hard", c.on && c.way === "shutM_" && c.d > 20 && c.d < big, c.way + " " + Math.round(c.d));
      c = held("T");
      ok(
        "heike: the throw key sends him over his shoulders",
        c.way === "over_" && c.x < 0 && c.d > 20,
        c.way + " " + Math.round(c.x) + " " + Math.round(c.d)
      );
      c = held("");
      ok("heike: nothing asked, he lets him down", c.way === "let_" && c.e && c.d === 0 && c.free, c.way + " " + Math.round(c.d));
      c = held("", { off: 1 });
      ok("heike: the throw key in time gets out of it", c.on && !c.way && c.d === 0, c.way + " " + Math.round(c.d));
      c = held("", { guard: 1 });
      ok("heike: a guard is not held", !c.on);
      // the computer in the pincer: at the highest level it gets out about one time in three
      let off = 0;
      for (let i = 0; i < 40 && !off; i++) {
        FIGHT.start("heike", "ronin", 2);
        step(120);
        me().x = -(me().c.mv.H.reach - 160) / 2;
        him().x = -me().x;
        once("BOT1", { id: "H" });
        for (let j = 0; j < 60; j++) {
          window.BOT2 = him().po === "held" ? undefined : still;
          step(1);
        }
        off = me().kitN.off || 0;
      }
      ok("heike: the computer too gets out of the pincer", off > 0);
      if (FIGHT.ids.includes("varvara")) {
        go("heike", 620, "varvara");
        him().hp = Math.round(him().max * 0.67);
        once("BOT1", { id: "H" });
        until(() => him().k.form, 60);
        const held_ = until(() => him().po === "held", 40);
        ok(
          "heike: Varvara opens under his blow, she is not held",
          him().k.form === 1 && !held_ && !me().k.on,
          him().k.form + " " + him().po
        );
      }
      // the claw
      go("heike", 1500);
      once("BOT1", { id: "sp1", s: 0 });
      until(() => him().hp < him().max, 90);
      const far = Math.abs(him().x - me().x);
      back_();
      const near = Math.abs(him().x - me().x);
      ok("heike: the claw on its chain brings him back", far > 1300 && near < 1000, Math.round(far) + " " + Math.round(near));
      go("heike", 1900);
      once("BOT1", { id: "sp1", s: 0 });
      until(() => me().k.claw, 60);
      me().x = him().x - 700;
      strike("L");
      until(() => me().hp < me().max, 60);
      step(2);
      ok("heike: struck, the claw is back at his arm", !me().k.claw && me().hp < me().max);
      // the tide
      const top = wet => {
        go("heike", 1900);
        if (wet) {
          once("BOT1", { id: "sp4", s: 0 });
          until(() => FIGHT.stand.some(q => q.tide && q.t > 0.6), 90);
        }
        let y = 0;
        once("BOT2", { id: "jump", s: 0, dir: 0 });
        for (let i = 0; i < 70; i++) {
          step(1);
          y = Math.min(y, him().y);
        }
        return -y;
      };
      const dry = top(0),
        low = top(1);
      ok("heike: in his tide one jumps lower", low > dry * 0.45 && low < dry * 0.8, Math.round(dry) + " " + Math.round(low));
      step(6 * 60);
      ok("heike: the tide goes out", !FIGHT.stand.some(q => q.tide));
      free_();
    }
    if (FIGHT.ids.includes("varvara")) {
      // her size changes during the fight: everything that reads it must follow
      const F0_ = () => FIGHT.CH.varvara.forms,
        // on her feet again, in the body `n`; D: how far the other one is then
        small = (n, D = 1500, b = "ronin") => {
          go("varvara", 3600, b);
          for (let i = 1; i <= n; i++) {
            me().hp = me().max * [1, 0.6, 0.3][i];
            step(130);
          }
          me().x = -D / 2;
          him().x = D / 2;
          him().hp = him().max;
          window.BOT2 = still;
          step(20);
        },
        form = () => F0_().indexOf(me().c);
      go("varvara", 3000);
      const T0 = F0_()[0];
      me().hp = me().max * 0.68;
      step(30);
      ok("varvara: over two thirds of her life, she is whole", me().c === T0 && T0.size === 1);
      me().hp = me().max * 0.66;
      step(2);
      const mid = me().mv && me().mv.key;
      step(60);
      const A = me().c;
      ok(
        "varvara: under two thirds, another steps out, smaller in all things",
        mid === "open_" && form() === 1 && me().st === "idle" && A.size === 0.86 && A.tall < T0.tall && A.w < T0.w && A.hurt < T0.hurt,
        mid + " " + form() + " " + A.size
      );
      ok("varvara: her blows are shorter, she is quicker", A.mv.H.reach < T0.mv.H.reach * 0.9 && A.walk > T0.walk && A.haste > 1);
      me().hp = me().max * 0.3;
      step(60);
      ok("varvara: under one third, the last one", form() === 2 && me().c.size === 0.74 && me().st === "idle", form() + " " + me().c.size);
      me().hp = 1;
      step(60);
      ok("varvara: nobody inside the last one", form() === 2 && me().st === "idle");
      go("varvara", 3000);
      me().hp = me().max * 0.1;
      step(160);
      ok("varvara: a great blow opens both, one after the other", form() === 2 && me().kitN.open1 === 1 && me().kitN.open2 === 1);
      go("varvara", 3000);
      ok("varvara: whole again at the next round", form() === 0 && me().body && me().c.size === 1 && T0.mv.M.reach === me().c.mv.M.reach);
      // two of them: each her own size
      go("varvara", 3000, "varvara");
      me().hp = me().max * 0.5;
      step(80);
      ok("varvara: against herself, only the one who was hurt opens", me().c.size === 0.86 && him().c.size === 1);
      // what she reaches: at a distance where the whole one touches, the last one does not
      const cost = (n, id, D, o = "ronin") => {
        small(n, D, o);
        const h = him().hp;
        once("BOT1", { id });
        step(45);
        window.BOT1 = null;
        return h - him().hp;
      };
      const D1 = T0.mv.M.reach + FIGHT.CH.ronin.hurt - 60 || T0.mv.M.reach + 90;
      let a = cost(0, "M", D1),
        b = cost(2, "M", D1),
        c = cost(2, "M", 620);
      ok("varvara: her reach follows her size", a > 0 && b === 0 && c > 0, [a, b, c].join(" "));
      a = cost(0, "M", 620);
      ok("varvara: the last one hits less hard", c < a && c > a * 0.6, a + " " + c);
      // how long her blow takes to come
      const wait = n => {
        small(n, 600);
        once("BOT1", { id: "H" });
        let i = 0;
        while (i++ < 60 && him().hp === him().max) step(1);
        window.BOT1 = null;
        return i;
      };
      a = wait(0);
      b = wait(2);
      ok("varvara: the last one strikes sooner", b < a - 1 && b > 8, a + " " + b);
      // what reaches her: a high blow of Tetsu's goes over the last one, standing
      const taken = (n, id, D, o) => {
        small(n, D, o);
        const h = me().hp;
        window.BOT1 = still;
        strike(id);
        step(60);
        window.BOT1 = null;
        return h - me().hp;
      };
      const hi = ["L", "M", "H"].find(k => FIGHT.CH.tetsu.mv && FIGHT.CH.tetsu.mv[k].hi) || "H";
      a = taken(0, hi, 520, "tetsu");
      b = taken(2, hi, 520, "tetsu");
      c = taken(2, "K", 520, "tetsu");
      ok("varvara: a high blow passes over the last one, not a kick", a > 0 && b === 0 && c > 0, [a, b, c].map(Math.round).join(" "));
      // and the computer knows it: forty seconds of Goriki, whose first blows are high ones
      window.BOT1 = window.BOT2 = still;
      FIGHT.start("varvara", "goriki", 1);
      step(120);
      for (const k of [0.6, 0.3]) {
        me().hp = me().max * k;
        step(130);
      }
      window.BOT2 = null;
      let above = 0,
        blows = 0;
      for (let i = 0, was = null; i < 2400; i++) {
        me().hp = me().max * 0.3;
        him().hp = him().max;
        const low = me().y === 0 && him().y === 0;
        step(1);
        const m = him().mv;
        if (m && m !== was && low) {
          blows++;
          if (m.hi) above++;
        }
        was = m;
      }
      free_();
      ok("varvara: the computer does not strike over the last one", form() === 2 && blows > 15 && !above, above + " of " + blows);
      // the furthest from which a blow finds her
      const found = n => {
        for (let D = FIGHT.CH.ronin.mv.K.reach + T0.hurt + 160; D > 300; D -= 20) if (taken(n, "K", D) > 0) return D;
      };
      a = found(0);
      b = found(2);
      ok("varvara: her body is thinner too", a - b >= 20 && a - b <= 80, a + " " + b);
      // thrown in the air, opened there: she lands on her feet
      go("varvara", 700);
      window.BOT1 = still;
      once("BOT2", { id: "sp2", s: 1 });
      until(() => me().st === "juggle" && me().y < -300, 90);
      me().hp = me().max * 0.6;
      step(2);
      const high = me().y;
      step(70);
      ok(
        "varvara: struck in the air, she opens there and comes down on her feet",
        form() === 1 && high < -200 && me().y === 0 && me().st === "idle",
        Math.round(high) + " " + me().st
      );
      window.BOT1 = null;
      // the halves strike, unless he guards
      const halves = dir => {
        go("varvara", 700);
        window.BOT1 = still;
        window.BOT2 = () => ({ dir: dir * him().f });
        step(4);
        me().hp = me().max * 0.6;
        const h = him().hp;
        step(70);
        window.BOT1 = null;
        return h - him().hp;
      };
      a = halves(0);
      b = halves(-1);
      ok("varvara: the halves strike, and a guard stops them", a > 15 && b === 0, [a, b].map(Math.round).join(" "));
      // by hand
      go("varvara", 3000);
      dn("P");
      step(40);
      up("P");
      step(40);
      a = form();
      dn("P");
      step(75);
      up("P");
      step(50);
      ok(
        "varvara: Parry held a second opens her, half a second does not",
        a === 0 && form() === 1 && me().kitN.opened === 1 && me().hp === me().max,
        a + " " + form()
      );
      // never in the middle of a staged move, nor once it is lost
      go("varvara", 700, "varvara");
      FIGHT.startScene(him(), "rings", { dmg: 40 });
      step(20);
      me().hp = me().max * 0.5;
      step(20);
      a = form();
      until(() => !S().scene, 400);
      until(() => me().st === "idle", 200);
      step(50);
      ok(
        "varvara: a staged move ends before she opens",
        a === 0 && form() === 1 && me().st === "idle" && me().y === 0,
        a + " " + form() + " " + me().st
      );
      // at the smallest, her staged moves, her throw and her super end as at the largest
      const bad = [];
      for (const n of Object.keys(FIGHT.CH.varvara.scenes)) {
        small(2, 700, "goriki");
        const h = him().hp;
        FIGHT.startScene(me(), n, { dmg: 40 });
        until(() => !S().scene, 900);
        step(120);
        if (S().scene || me().st !== "idle" || me().y || him().y || form() !== 2 || !(him().hp < h) || Math.abs(him().x) > 2101)
          bad.push(n + " " + me().st + " " + Math.round(me().y) + " " + Math.round(him().y));
      }
      ok("varvara: her scenes at her smallest", !bad.length, bad.join(", "));
      // and at any size, on every image, both are somewhere, and nobody under the ground (nothing is drawn here: a place must not be left to the drawing)
      const under = [];
      for (const i of [0, 1, 2])
        for (const n of Object.keys(FIGHT.CH.varvara.scenes)) {
          small(i, 700, i ? "goriki" : "ronin");
          FIGHT.startScene(me(), n, { dmg: 40 });
          let low = "";
          until(() => {
            for (const p of [me(), him()]) if (!(p.y <= 1) || !(Math.abs(p.x) < 4000)) low = low || p.id + " " + p.x + " " + p.y;
            return !S().scene;
          }, 900);
          if (low) under.push(n + " " + i + ": " + low);
        }
      ok("varvara: never under the ground in her scenes", !under.length, under.join(", "));
      small(2, 560);
      tap("T");
      until(() => him().hp < him().max, 90);
      ok("varvara: the last one throws too", him().hp < him().max);
      small(2, 900);
      him().hp = 1;
      me().wins = 1;
      me().x = him().x - 500;
      once("BOT1", { id: "M" });
      until(() => S().phase === "finish", 60);
      window.BOT1 = null;
      tap("S");
      step(30);
      const last = S().scene;
      step(700);
      ok("varvara: the final blow of the last one", last === "finish" && S().phase === "over", last + " " + S().phase);
      // the bird: out, over the one who jumps, and on him as it comes home
      const bird = () => FIGHT.shots.find(q => q.kind === "bird");
      go("varvara", 1100);
      me().ki = 0;
      tap("S");
      until(bird, 40);
      until(() => {
        him().y = -1500;
        him().vy = 0;
        return !bird() || bird().home;
      }, 120);
      him().y = 0;
      him().hp = him().max;
      const gone = bird() && bird().x > him().x;
      until(() => !bird(), 120);
      ok("varvara: the bird comes home and strikes on its way", gone && him().hp < him().max, Math.round(him().max - him().hp));
      go("varvara", 3800);
      me().ki = 0;
      tap("S");
      until(bird, 40);
      step(24);
      tap("S");
      step(3);
      a = bird() && bird().home;
      until(() => !bird(), 200);
      ok(
        "varvara: called, it turns at once, and she catches it",
        a && me().kitN.called === 1 && me().kitN.caught === 1,
        a + " " + me().kitN.caught
      );
      // the empty shell
      const shell = () => FIGHT.stand.find(q => q.decoy && q.t < q.life);
      const left = (D = 700) => {
        go("varvara", D);
        once("BOT1", { id: "sp4", s: 0 });
        until(shell, 40);
        step(30);
        window.BOT1 = still;
      };
      left(900);
      a = me().x < shell().x - 300;
      him().x = shell().x + 500;
      him().f = -1;
      strike("M");
      until(() => !shell(), 40);
      ok("varvara: the shell stands before her and stops a blow", a && !shell() && me().hp === me().max && me().kitN.taken === 1);
      left(900);
      him().x = me().x - 600;
      const at0 = shell().x;
      step(3);
      strike("M");
      until(() => !shell(), 40);
      ok(
        "varvara: struck from behind, she is where it stood",
        me().hp === me().max && me().kitN.swapped === 1 && Math.abs(me().x - at0) < 60,
        Math.round(me().x - at0)
      );
      until(() => him().st === "idle", 90);
      him().x = me().x - 600;
      strike("M");
      step(40);
      ok("varvara: it takes one blow only", me().hp < me().max);
      left(900);
      him().x = me().x - 420;
      step(3);
      once("BOT2", { id: "throw" });
      until(() => me().hp < me().max, 120);
      ok("varvara: a throw does not care for the shell", me().hp < me().max);
      left(900);
      step(5 * 60);
      ok("varvara: left alone, the shell goes", !shell());
      free_();
      // what others do to her while her body changes
      if (FIGHT.ids.includes("silverine")) {
        go("silverine", 620, "varvara");
        him().hp = him().max * 0.67;
        once("BOT1", { id: "H" });
        const opened = until(() => him().mv && him().mv.key === "open_", 90);
        let cut = 0;
        for (let i = 0; i < 40; i++) {
          step(1);
          if (him().po === "held") cut++;
        }
        ok("varvara: a hold does not stop her as she opens", opened && !cut && !me().k.on, opened + " " + cut);
      }
      FIGHT.start("varvara", "ronin", 0, "train");
      step(120);
      // (a parry held: her life does not come back before she opens)
      window.BOT1 = () => ({ dir: 0, parry: true, down: false });
      me().hp = me().max * 0.6;
      const less = until(() => me().k.form === 1, 400);
      window.BOT1 = still;
      step(200);
      ok("varvara: in training her first body comes back with her life", less && !me().k.form && me().c.size === 1 && me().hp === me().max);
      // a bird that lands while she is in the air: the scene begins on the ground
      let air = 0,
        hung = 0;
      for (const w of [30, 38, 46, 54, 64]) {
        go("varvara", 2000);
        me().ki = 300;
        window.BOT2 = still;
        let n = 0;
        window.BOT1 = () =>
          n++ === 0 ? { dir: 0, cmd: { id: "sp1", s: 2 } } : n === w ? { dir: 0, cmd: { id: "jump", dir: 0 } } : { dir: 0 };
        for (let i = 0, y = 0; i < 130 && !FIGHT.scene; i++) {
          y = me().y;
          step(1);
          if (FIGHT.scene && y < -60) {
            air++;
            if (me().y < -1) hung++;
          }
        }
      }
      ok("varvara: her bird lands while she jumps, she is on the ground for the scene", air > 0 && !hung, air + " " + hung);
      free_();
    }
  }
  if (/^edge/.test(PART)) {
    if (PART === "edge2") {
      const INN = window.INNER,
        hit = (p, o, m) => INN.land(p, o, { dmg: 20, hs: 20, bs: 10, rank: 1, ...m }),
        scene = (n, o, p = me()) => FIGHT.startScene(p, n, o || {}),
        over = (n = 900) => until(() => !S().scene, n);
      // ── beaten where nobody looks: by the first blow of a super, by a throw, on a beat of the drum ──
      go("ronin", 640);
      me().ki = 300;
      him().hp = 1;
      tap("U");
      until(beaten, 120);
      step(150);
      ok("beaten by the first blow of a super: he falls", beaten() && him().st === "down", him().st + " " + Math.round(him().y));
      go("ronin", 560);
      him().hp = 5;
      scene("throw", { dmg: 60 });
      over();
      let high = 0;
      for (let i = 0; i < 90; i++) {
        step(1);
        high = Math.min(high, him().y);
      }
      ok("beaten by a throw: he stays on the ground", S().phase === "ko" && high === 0, S().phase + " " + Math.round(high));
      go("ronin", 640);
      scene("super");
      until(() => FIGHT.scene && FIGHT.scene.beats && FIGHT.scene.t > FIGHT.scene.beats[0].t - 3, 600);
      him().hp = 1;
      tap("L", 1);
      ok("a beat in a scene: never under zero", him().hp === 0, him().hp);
      go("ronin", 900, "goriki");
      him().hp = 1;
      hit(me(), him());
      until(() => INN.hs <= 0, 60);
      const left_ = me().hp;
      ok("nothing touches the winner afterwards", beaten() && !hit(him(), me()) && me().hp === left_, S().phase);
      // ── what is owed for one blow only ──
      go("tetsu", 700);
      hit(me(), him(), { wall: 1 });
      const owed = him().wallT;
      until(() => him().st === "idle", 120);
      ok("the bounce off the wall is forgotten once he stands", owed === 1 && !him().wallT, owed + " " + him().wallT);
      go("ronin", 640);
      him().free = 9;
      hit(me(), him());
      ok("struck, he loses what his parry gave", !(him().free > 0), him().free);
      // ── Tick: his trap when one dodges it, Again pressed twice ──
      go("ronin", 900, "tick");
      FIGHT.traps.push({ own: him(), t: 0.1, kind: "bomb", x: me().x, r: 400, dmg: 80 });
      him().x = me().x + him().c.mv.H.reach - 160;
      strike("H");
      step(2);
      until(() => !him().mv || him().s >= him().mv.st - 8, 60);
      dn("l");
      step(1);
      tap("D", 1);
      up("l");
      step(2);
      ok("dodged: his trap goes away", me().st === "evade" && !FIGHT.traps.length, me().st + " " + FIGHT.traps.length);
      const back = twice => {
        go("tick", 900);
        me().ki = 300;
        window.BOT1 = () => ({ dir: -1 });
        step(75);
        window.BOT1 = null;
        dn("r");
        step(1);
        tap("S", 1);
        up("r");
        if (twice) {
          until(() => me().mv && me().s >= 6, 20);
          tap("S", 1);
        }
        step(18);
        return Math.round(me().x);
      };
      const once_ = back(0),
        twice_ = back(1);
      ok("tick: Again pressed twice goes back once", Math.abs(once_ - twice_) < 150, once_ + " " + twice_);
      // ── what a scene interrupts: his image goes on, her weight comes home, the ice breaks ──
      for (const [a, key, f] of [
        ["tick", "H", () => me().still],
        ["kage", "M", () => me().k.tie]
      ]) {
        go(a, 700);
        dn(key);
        until(f, 60);
        const had = !!f();
        scene("throw", { dmg: 10 }, him());
        const has = !!f();
        over();
        up(key);
        ok(a + ": thrown while his key is down, he is free of it", had && !has && !f(), had + " " + has);
      }
      const freeze = () => {
        go("ronin", 640);
        for (let i = 0; i < 4 && !(him().iced > 0); i++) {
          him().warmT = 0;
          hit(me(), him(), { frost: 1 });
          if (!(him().iced > 0)) until(() => him().st === "idle", 90);
        }
        return him().hp;
      };
      freeze();
      him().ts = 3;
      him().tk = 0.3;
      until(() => !(him().iced > 0), 600);
      step(2);
      ok(
        "slowed in the ice: it lasts as long as he cannot move",
        him().st !== "hit" || him().stunT < 3,
        him().st + " " + Math.round(him().stunT)
      );
      const cold = freeze();
      scene("throw", { dmg: 10 });
      ok("a scene breaks the ice first", !(him().iced > 0) && him().hp < cold, him().iced + " " + (cold - him().hp));
      go("ronin", 640);
      let ends = 0;
      for (let i = 0; i < 75; i++) INN.stand_({ x: 0, life: 0.2, draw() {}, end: () => ends++ });
      step(60);
      ok("75 things on the ground: each ends once", ends === 75, ends);
      for (const n of ["berg", "super"]) {
        go("hyoga", 700, "goriki");
        INN.stand_({ x: 1500, own: him(), life: 90, stone: 1, draw() {} });
        scene(n, { dmg: 10 });
        over();
        ok("hyoga: his " + n + " leaves the other one his stones", INN.STAND.filter(q => q.stone).length === 1, INN.STAND.length);
      }
      // ── what is drawn (the pad is read there) ──
      const paint = () => FIGHT.draw((T += 1 / 60)),
        pads = navigator.getGamepads,
        g = { connected: true, axes: [0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false })) },
        start = () => {
          for (const on of [true, false]) {
            g.buttons[9].pressed = on;
            for (let i = 0; i < 3; i++) paint();
          }
          return INN.paused;
        };
      navigator.getGamepads = () => [g];
      go("ronin", 640);
      const stops = start(),
        goes = !start();
      ok("the pad's Start pauses, then goes on", stops && goes, stops + " " + goes);
      navigator.getGamepads = pads;
      if (INN.paused) INN.pause(false);
      go("goriki", 1500);
      me().ki = 300;
      once("BOT1", { id: "sp5", s: 1 });
      let thin = 9;
      for (let i = 0; i < 150; i++) {
        paint();
        const m = me().mv;
        if (me().beam && INN.hs > 1 && m && m.beam && me().s >= m.st + 3 && me().s < m.st + m.ac) thin = Math.min(thin, me().beam.k);
      }
      free_();
      ok("the beam stays open while its blows stop the picture", thin > 0.9 && thin <= 1, thin.toFixed(2));
      // ── the ronin's cuts, Kage's weight ──
      go("ronin", 700);
      me().k.cuts = [0, 1, 2].map(i => ({ x: him().x + i * 40, y: 620, an: 0.6, t: 0, id: 0 }));
      FIGHT.startMove(me(), me().c.mv.noto_);
      const at = [];
      let lift = 0,
        moving = 0;
      for (let i = 0, life = him().hp; i < 140; i++) {
        if (INN.hs <= 0) moving++;
        step(1);
        if (him().hp < life) at.push(moving);
        life = him().hp;
        lift = Math.max(lift, -him().y);
      }
      ok("ronin: his cuts open one after the other", at.length === 3 && at[1] - at[0] > 3 && at[2] - at[1] > 3, at.join(" "));
      ok("ronin: the last of his cuts lifts", lift > 100, Math.round(lift));
      const planted = D => {
        go("kage", D);
        me().ki = 300;
        dn("M");
        until(() => me().k.tie && me().st === "idle", 90);
      };
      for (const k of "MHSU") {
        planted(900);
        const h = him().hp;
        up("M");
        until(() => him().hp < h, 60);
        step(3);
        tap(k);
        let out_ = "";
        for (let i = 0; i < 40 && !out_; i++) {
          step(1);
          if (me().mv) out_ = me().mv.key;
        }
        ok("kage: " + k + " pressed as her weight comes back is not lost", !!out_, out_ || "lost");
      }
      planted(900);
      tap("D");
      step(40);
      up("M");
      ok("kage: drawn to her weight, she passes behind him", me().x > him().x, Math.round(me().x) + " " + Math.round(him().x));
      planted(900);
      scene("throw", { dmg: 10 });
      over();
      step(2);
      ok("kage: after her throw the chain still holds the weight", !me().k.tie === !me().lock, !!me().k.tie + " " + !!me().lock);
      up("M");
      go("kage", 800);
      let most = 0;
      window.BOT1 = p => {
        const c = { dir: 0, hold: { M: p.st === "move" && p.mv && p.mv.key === "M" && !p.k.tie } };
        if (["idle", "guard", "run"].includes(p.st) && !p.k.tie) c.cmd = { id: "M" };
        return c;
      };
      window.BOT2 = p => ({ dir: p.hp < p.max ? -p.f : 0 });
      for (let i = 0; i < 600; i++) {
        step(1);
        most = Math.max(most, me().combo);
      }
      free_();
      ok("kage: medium and its weight do not hold him for ever", most > 1 && most < 8, most);
      // ── the keys: several going down in the same image ──
      go("ronin", 560, "tetsu");
      for (const k of "LMH") dn(k);
      step(2);
      for (const k of "LMH") up(k);
      let row = "",
        last = "";
      for (let i = 0; i < 120; i++) {
        step(1);
        const k = me().mv ? me().mv.key : "";
        if (k && k !== last) row += last = k;
      }
      ok("light, medium, heavy in the same image: all come", row === "LMH", row);
      // ── a fight that waits for the pictures of its place: the last one asked for is the one that begins, and leaving forgets it ──
      // the pictures are held here and let through one place after the other: a time to wait would depend on how busy the machine is
      const turn = () => new Promise(r => setTimeout(r, 0)),
        decode = Image.prototype.decode,
        held_ = {},
        let_ = async id => {
          for (const go_ of (held_[id] || []).splice(0)) go_();
          while (INN.placing[id]) await turn();
          await turn();
        },
        all_ = async () => {
          for (const id in INN.placing) await let_(id);
        };
      await all_(); // (what the fights before this one asked for)
      Image.prototype.decode = function () {
        const id = (/arenas\/(\w+)/.exec(this.src) || [])[1];
        return id ? new Promise(r => (held_[id] = held_[id] || []).push(r)) : Promise.resolve();
      };
      for (const [n, f, end] of [
        ["another place asked for meanwhile", () => INN.begin4("garden"), "intro garden"],
        ["the place already there asked for meanwhile", () => INN.begin4("sakura"), "intro sakura"],
        ["Back meanwhile", () => INN.PICK.back(), "pick sakura"],
        ["the menu asked for meanwhile", () => INN.toPick(), "pick sakura"],
        ["nothing else", () => {}, "intro ice"]
      ]) {
        INN.toPick();
        INN.PICK.foe();
        for (const k in INN.placeT) delete INN.placeT[k];
        INN.place = "sakura";
        INN.begin4("ice");
        f();
        await let_("garden");
        await let_("ice");
        const r = S().phase + " " + INN.place;
        await all_();
        ok("a fight is loading, " + n, r === end, r);
      }
      Image.prototype.decode = decode;
      // ── a key held since the fight, let go while a sheet is open ──
      go("ronin", 900);
      dn("r");
      step(6);
      INN.pause();
      up("r");
      INN.pause(false);
      step(20);
      ok(
        "a key let go during the pause: he does not walk on by himself",
        !INN.held.right && me().st === "idle",
        me().st + " " + INN.held.right
      );
      // ── pictures that do not come, or come late. The textures are counted: made less given back ──
      const card = document.getElementById("sc").getContext("webgl"),
        { createTexture, deleteTexture } = card,
        wait_ = async f => {
          for (let i = 0; i < 400 && !f(); i++) await turn();
        },
        fails = re => {
          Image.prototype.decode = function () {
            return re.test(this.src) ? Promise.reject(new Error("no picture")) : Promise.resolve();
          };
        };
      let made = 0;
      card.createTexture = () => (made++, {});
      card.deleteTexture = () => made--;
      INN.toPick();
      for (const k in INN.placeT) delete INN.placeT[k];
      fails(/ice.near/);
      const came = await FIGHT.bringPlace("ice");
      ok("an arena with one picture missing leaves nothing behind", !came && !made && !INN.placeT.ice, came + " " + made);
      Image.prototype.decode = decode;
      for (const id of ["ice", "garden", "pool", "banquet"]) {
        INN.choosePlace(id);
        await wait_(() => INN.place === id);
      }
      const kept = Object.keys(INN.placeT).sort().join(" ");
      ok("four arenas looked at: the last two are kept", kept === "banquet pool" && made === 8, kept + ", " + made + " textures");
      INN.choosePlace("ice");
      INN.place = "sakura";
      FIGHT.start("ronin", "tetsu", 0);
      await wait_(() => !INN.placing.ice);
      await turn();
      ok("an arena that comes once the fight has begun elsewhere is not kept", !Object.keys(INN.placeT).length && !made, made);
      INN.choosePlace("random");
      card.createTexture = createTexture;
      card.deleteTexture = deleteTexture;
      // ── each his own art ──
      const film = { ...INN.looks },
        on_ = new Set();
      INN.toPick();
      fails(/kage-front34-art/);
      const refuse = Image.prototype.decode;
      Image.prototype.decode = function () {
        on_.add(FIGHT.me);
        return refuse.call(this);
      };
      await INN.setArt(1);
      on_.add(FIGHT.me);
      const same_ = ["ronin", "tetsu", "kage", "goriki"].filter(i => INN.looks[i] === film[i]).join(" ");
      ok("his own art does not come: he alone stays as in the film", same_ === "kage", same_);
      ok("everybody changes: the one on the screen begins again once", on_.size === 2, on_.size - 1);
      Image.prototype.decode = decode;
      await INN.setArt(0);
      let late = [];
      Image.prototype.decode = function () {
        return /-art/.test(this.src) ? new Promise(r => late.push(r)) : Promise.resolve();
      };
      let done_ = false;
      INN.setArt(1).then(() => (done_ = true));
      FIGHT.start("tetsu", "ronin", 0);
      const light = me().c.glow,
        worn = INN.looks.tetsu;
      await wait_(() => {
        for (const f of late.splice(0)) f();
        return done_;
      });
      ok("his own art comes in the fight: nothing changes before the next", me().c.glow === light && INN.looks.tetsu === worn, me().c.glow);
      FIGHT.start("tetsu", "ronin", 0);
      ok(
        "then he wears it, and its light",
        me().c.glow !== light && me().body.sides === INN.looks.tetsu && INN.looks.tetsu !== worn,
        me().c.glow
      );
      INN.toPick();
      Image.prototype.decode = decode;
      await INN.setArt(0);
      ok("and back as in the film", me().c.glow === light && me().body.sides === INN.looks.tetsu, me().c.glow);
      window.BOT2 = null;
      return JSON.stringify({ KO: ko, ok: out, ER: window.ER });
    }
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
    // the clock: the one who has less loses without flying off; level, ten seconds more
    if (window.INNER) {
      // beaten on his way up, in the last round: the final blow finds him standing on the ground, and he stands until it falls
      go("ronin", 640);
      me().wins = 1;
      him().hp = 1;
      him().y = -200;
      him().vy = -900;
      FIGHT.setSt(him(), "air", "up", 1);
      INNER.land(me(), him(), { dmg: 20, hs: 20, bs: 10, rank: 1 });
      until(() => INNER.hs <= 0);
      step(10);
      tap("S");
      until(() => S().scene === "finish", 60);
      const F_ = FIGHT.scene;
      let off = 0;
      while (F_ && FIGHT.scene === F_ && F_.t < 100) {
        step(1);
        if (him().po === "lie" || (him().y < -5 && F_.t < 90)) off++;
      }
      ok("beaten on his way up, he waits standing for the final blow", F_ && !off, off);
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
      him().hp = 500;
      once("BOT2", { id: "jump", dir: 0 });
      until(() => him().y < -200, 40);
      INNER.timer = 0.01;
      const gave = until(() => him().st === "lose", 150);
      ok("time over in the air: he gives up once he is down", gave && him().y === 0, gave);
      window.BOT2 = null;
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
    // (and one sees it: its pose does not outlive its protection)
    go("ronin", 900);
    me().ki = 300;
    dn("P");
    until(() => me().st === "parry", 10);
    const long = (step(30), me().st);
    up("P");
    ok("the pose of a parry kept down ends with its protection", long !== "parry", long);
    // the alarm of Tick: laid for good, then rung at each of the moments when it must do nothing, and once when it must
    const alarm = (set = () => {}) => {
      go("tick", 900);
      me().ki = 300;
      dn("l");
      step(1);
      tap("S");
      up("l");
      until(() => FIGHT.traps.length, 60);
      const q = FIGHT.traps[0];
      if (!q) return "no alarm";
      until(() => me().st === "idle", 60);
      q.x = him().x;
      set();
      q.boom(q);
      return him().ts || 0;
    };
    ok("tick: his alarm slows", alarm() > 0);
    for (const [n, set] of [
      ["one held in a scene", () => FIGHT.startScene(me(), "throw", { dmg: 10 })],
      ["one who cannot be touched", () => (him().inv = 1)],
      ["one who strikes back after a dodge", () => (him().flurry = 1)],
      ["the winner, once he is beaten", () => (FIGHT.phase = "finish")]
    ]) {
      const t = alarm(set);
      ok("tick: his alarm does not slow " + n, t === 0, t);
    }
    // (in the order they are played: once sorted by hand, one of its steps came after its end)
    go("ronin", 700);
    FIGHT.startScene(me(), "finish", {});
    const P_ = FIGHT.scene.steps;
    ok(
      "the final blow: its steps in order, none after its end",
      P_.every((q, i) => (!i || P_[i - 1][0] <= q[0]) && q[0] < FIGHT.scene.len),
      P_.length
    );
    // taken in the air by the flurry: he lies down at its end, not in the middle
    go("ronin", 640);
    him().y = -300;
    him().vy = 200;
    FIGHT.setSt(him(), "air", "up", 1);
    FIGHT.startScene(me(), "flurry", {});
    let laid = 0;
    while (FIGHT.scene && FIGHT.scene.t < 110) {
      step(1);
      if (him().po === "lie") laid++;
    }
    ok("caught in the air by the flurry, he does not lie down", !laid, laid);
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
      if (a === "heike") me().k.sore = 9; // (standing still, his shell would take it: kits)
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
    scenes(a);
    fingers(a);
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
