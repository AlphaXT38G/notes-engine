// ── The menus: choosing a fighter, his moves, one's keys, the pause; what the opponent does in training ──
const IDS = Object.keys(SHEETS),
  pickE = H_("div", "pick", "", root),
  panel = H_("div", "panel", "", root);
let mine = "ronin",
  foe = IDS[1] || IDS[0],
  turn = 0,
  ladder = [],
  ports = {};
const portrait = id => {
  const c = mk(300, 260),
    g = c.getContext("2d"),
    I = IMGS[id],
    D = SHEETS[id][SIDE0],
    R = RIGS[id][SIDE0],
    k = I.width / D.size[0],
    Z = 0.62 * (CH[id].face || 1),
    alt = {};
  for (const w of Object.values(R.swaps || {}))
    Object.values(w).forEach((n, i) => {
      if (i) alt[n] = 1;
    });
  g.scale(Z, Z);
  g.translate(150 / Z - R.joints.neck[0], 93 / Z - R.joints.neck[1] + (CH[id].faceY || 0));
  for (const n of R.order.sheathed || Object.values(R.order)[0]) {
    const r = D.places[n];
    if (r && !alt[n] && /^(BELLY|CHEST|HEAD|HAT|S1|N1|S2|N2)$/.test(R.pieces[n] && (R.pieces[n].b || R.chains[R.pieces[n].chain].on)))
      g.drawImage(I, r[0] * k, r[1] * k, r[2] * k, r[3] * k, ...r.slice(4));
  }
  return c;
};
// while training: what each key does, lit as it comes out
const tips = H_("div", "tips", "", root);
let tipsF = 0,
  tipsK = "";
const TIPS = () => {
  const f = me.f > 0 ? ["→", "←"] : ["←", "→"],
    V = me.c.mv,
    s = kb("S");
  return [
    ["sp1", s, V.sp10.name],
    ["sp2", "↓ + " + s, V.sp20.name],
    ["sp3", f[0] + " + " + s, V.sp30.name],
    ["sp4", f[1] + " + " + s, V.sp40.name],
    ...(V.sp50 ? [["sp5", "↓" + f[0] + " + " + s, V.sp50.name]] : []),
    ["jS", "↑ then " + s, V.jS.name],
    ["super", kb("U"), "Super"]
  ];
};
const showTips = () => {
  tips.hidden = mode !== "train" || phase === "pick" || phase === "off";
  if (tips.hidden) return;
  if (tipsF !== me.f) {
    tipsF = me.f;
    tipsK = "";
    tips.innerHTML = TIPS()
      .map(([k, c, n]) => `<span data-k="${k}"><kbd>${c}</kbd>${n}</span>`)
      .join("");
  }
  const k = me.st === "move" && me.mv ? me.mv.key.replace(/^(sp\d)\d$/, "$1") : "";
  if (k !== tipsK) {
    tipsK = k;
    for (const e of tips.children) e.className = e.dataset.k === k ? "on" : "";
  }
};
const stars = C =>
  ["Strength", "Speed", "Reach"]
    .map((n, i) => `<span>${n}<em>${"●".repeat(C.stars[i])}<i>${"●".repeat(5 - C.stars[i])}</i></em></span>`)
    .join("");
const showPick = () => {
  pickE.hidden = false;
  pickE.innerHTML = "";
  hud.hidden = true;
  pad.hidden = true;
  fin.hidden = true;
  panel.hidden = true;
  H_("h2", "", turn ? "Against whom?" : "Choose your fighter", pickE);
  const row = H_("div", "cards", "", pickE);
  for (const id of IDS) {
    const C = CH[id],
      b = H_("button", "card" + ((turn ? foe : mine) === id ? " sel" : ""), "", row);
    b.append(IMGS[id] ? ports[id] || (ports[id] = portrait(id)) : mk(300, 260));
    if (!looks[id]) b.disabled = true;
    H_("b", "", C.name, b);
    H_("span", "", C.style, b);
    b.onclick = () => {
      audio();
      SND.swish(0.6);
      if (turn) foe = id;
      else {
        mine = id;
        if (foe === id) foe = IDS[(IDS.indexOf(id) + 1) % IDS.length];
      }
      pose2(turn);
      showPick();
    };
  }
  const C = CH[turn ? foe : mine];
  H_("div", "about", `<p>${C.line}</p><div class="st">${stars(C)}</div>`, pickE);
  const a = H_("div", "acts", "", pickE),
    bt = (s, f, cls) => {
      const b = H_("button", cls || "", s, a);
      b.onclick = () => {
        audio();
        f();
      };
      return b;
    };
  if (!turn) {
    bt(
      "Choose the opponent",
      () => {
        turn = 1;
        pose2(1);
        showPick();
      },
      "main"
    );
    bt("Face them all", async () => {
      await rest;
      mode = "tour";
      ladder = IDS.filter(i => i !== mine);
      foe = ladder.shift();
      begin4();
    });
    bt("Train", () => {
      mode = "train";
      begin4();
    });
    bt("Moves", () => moves(mine, showPick));
    if (!touch || gamepad()) bt("Keys", () => keysPanel(showPick));
    if (ART.length)
      bt(art ? "Look: each his own" : "Look: one film", () => {
        setArt(art ? 0 : 1);
        showPick();
      });
  } else {
    ["Easy", "Normal", "Hard"].forEach((n, i) =>
      bt(
        n,
        () => {
          level = i;
          b2();
        },
        level === i ? "lv on" : "lv"
      )
    );
    const b2 = () => showPick();
    bt(
      "Fight",
      () => {
        mode = "vs";
        begin4();
      },
      "main"
    );
    bt("Back", () => {
      turn = 0;
      showPick();
    });
  }
};
const pose2 = t => {
  round = 1;
  me = makeFighter(mine, -560, 1);
  him = makeFighter(foe, 560, -1);
  const p = t ? him : me;
  setSt(p, "win", "intro", 1);
  phase = "pick";
  kanji(p.c.kanji, "rgb(" + p.c.glow + ")", 420);
};
const NUM = { sp1: "↓ ↘ → + blow", sp2: "→ ↓ ↘ + blow", sp3: "↓ ↙ ← + blow", sp4: "↓ ↓ + blow", sp5: "heavy, then heavy again" },
  SH = { sp1: "", sp2: "↓ ", sp3: "→ ", sp4: "← ", sp5: "↓ → " };
const moves = (id, back) => {
  const C = buildFighter(id),
    k = kb;
  panel.hidden = false;
  const sp = ["sp1", "sp2", "sp3", "sp4", "sp5"]
    .filter(s => C.mv[s + "1"])
    .map(s => `<tr><td>${C.mv[s + "1"].name}</td><td>${NUM[s]}</td><td><kbd>${SH[s]}${k("S")}</kbd></td></tr>`)
    .join("");
  panel.innerHTML = `<div><h2>${C.name}</h2><table><tr><th>Skill</th><th>The old way</th><th>Shortcut</th></tr>${sp}<tr><td>${C.mv.jS.name}</td><td>in the air, skill</td><td><kbd>↑ then ${k("S")}</kbd></td></tr><tr><td>Super (2 bars)</td><td>↓ → ↓ → + blow</td><td><kbd>${k("U")}</kbd></td></tr></table>
<h3>The basics</h3><ul><li><kbd>${k("L")}</kbd> light, <kbd>${k("M")}</kbd> medium, <kbd>${k("H")}</kbd> heavy, <kbd>${k("K")}</kbd> kick. They change when crouching (↓) and in the air (↑).</li><li><b>Crouch</b> (↓): high blows and high shots go over your head. Strike back at once, it hits harder. Low blows, throws and <b>→ + heavy</b> still reach you.</li><li><b>Guard</b>: hold back. As long as you step back you are behind your guard. Crouch against low blows, or it wears out twice as fast; stand against jumps and <b>→ + heavy</b>.</li><li><b>Perfect dodge</b>: ${touch ? "the stick twice backwards" : "<kbd>Space</kbd>, or back twice,"} at the very last moment before a blow. Time slows for him: strike, and a whole flurry is yours.</li><li><kbd>${k("P")}</kbd> parry: right before the impact it is perfect, and leaves him open.</li><li><kbd>${k("T")}</kbd> throw, against one who guards everything. The same key escapes it.</li><li>${touch ? "The stick twice" : "<kbd>Space</kbd> or the arrow twice"} : dash. Hold the arrow and he runs.</li></ul>
<h3>Combos</h3><ul><li>light → medium → heavy → skill → super</li><li><kbd>${k("S")}</kbd> twice: the skill at its strongest (1 bar), with its own scene if it lands</li><li>When a ring closes on the opponent, strike as it meets the circle: that blow hurts more</li><li>↓ heavy sends him up, then ↑ and light, medium, heavy</li><li>Dash forward during a blow that lands: <b>Break</b> (1 bar), the combo goes on</li><li>Parry while guarding: <b>Guard counter</b> (1 bar)</li></ul></div>`;
  const b = H_("button", "main", "Close", panel.firstChild);
  b.onclick = () => {
    panel.hidden = true;
    back();
  };
};
// ── his own keys: a click on one, then the new one. A key already taken changes places with it ──
let waitK = null;
const keysPanel = back => {
  panel.hidden = false;
  const g = gamepad();
  let poll = 0,
    note = touch ? "" : "Click a key, then press the new one.";
  const stop = () => {
      clearInterval(poll);
      waitK = null;
    },
    end = () => {
      stop();
      panel.hidden = true;
      back();
    },
    put = (M, a, v, name) => {
      const o = Object.keys(M).find(k => M[k] === v),
        was = M[a];
      if (o && o !== a) M[o] = was;
      M[a] = v;
      stop();
      saveKeys();
      note = o && o !== a ? `${name(v)} is now ${short(a)}, and ${short(o)} is on ${name(was)}.` : `${name(v)} is now ${short(a)}.`;
      show(a, M === mineP);
    };
  const short = a => (a === "D" ? "Dash" : ACTS[a]);
  const wait = (a, isPad, b) => {
    stop();
    show();
    b = panel.querySelector(`[data-k="${isPad ? "p" : "k"}${a}"]`);
    b.textContent = isPad ? "Press a button…" : "Press a key…";
    b.className = "on";
    b.focus();
    waitK = {
      cancel() {
        stop();
        show(a, isPad);
      },
      key(c) {
        if (isPad || /^(Meta|Control|Alt|F\d|Tab|OS|ContextMenu)/.test(c) || !c) {
          waitK.cancel();
          return;
        }
        put(mineK, a, c, keyName);
      }
    };
    if (isPad) {
      const q = gamepad(),
        old = q ? q.buttons.map(x => x.pressed) : [];
      poll = setInterval(() => {
        const n = gamepad();
        if (!n) return;
        for (let i = 0; i < Math.min(12, n.buttons.length); i++) {
          if (n.buttons[i].pressed && !old[i]) {
            gpOld[Object.keys(mineP).find(k => mineP[k] === i)] = true;
            put(mineP, a, i, v => PADN[v]);
            return;
          }
          old[i] = n.buttons[i].pressed;
        }
      }, 30);
    }
  };
  const show = (at, atPad) => {
    const row = a =>
        `<tr><td>${ACTS[a]}${a === "pause" ? " <small>(Esc too)</small>" : ""}</td><td><button type="button" data-k="k${a}">${keyName(mineK[a])}</button></td>${g ? `<td>${mineP[a] === undefined ? "" : `<button type="button" data-k="p${a}">${PADN[mineP[a]]}</button>`}</td>` : ""}</tr>`,
      A = Object.keys(ACTS),
      tb = L => `<table><tr><th></th><th>Keyboard</th>${g ? "<th>Gamepad</th>" : ""}</tr>${L.map(row).join("")}</table>`;
    panel.innerHTML = `<div class="keyset"><h2>Your keys</h2><p role="status">${note}</p><div class="two">${tb(A.slice(0, 5).concat("pause"))}${tb(A.slice(5, -1))}</div></div>`;
    const box = panel.firstChild;
    box.querySelectorAll("[data-k]").forEach(b => (b.onclick = () => wait(b.dataset.k.slice(1), b.dataset.k[0] === "p")));
    const c = H_("button", "main", "Close", box),
      r = H_("button", "", "Back to the first ones", box);
    c.onclick = end;
    r.onclick = () => {
      mineK = { ...KEYS0 };
      mineP = { ...PADS0 };
      saveKeys();
      note = "The first keys are back.";
      show();
    };
    if (at) {
      const b = box.querySelector(`[data-k="${atPad ? "p" : "k"}${at}"]`);
      if (b) b.focus();
    }
  };
  show();
};
const menu4 = (title, txt, btns) => {
  panel.hidden = false;
  panel.innerHTML = `<div class="small"><h2>${title}</h2><p>${txt}</p></div>`;
  btns.forEach(([t, f], i) => {
    const b = H_("button", i ? "" : "main", t, panel.firstChild);
    b.onclick = () => {
      audio();
      panel.hidden = true;
      f();
    };
  });
};
const pause = on => {
  if (phase === "pick" || phase === "over" || phase === "off") return;
  if (paused && !on) {
    paused = false;
    panel.hidden = true;
    return;
  }
  if (paused) return;
  paused = true;
  menu4("Pause", `${me.c.name} against ${him.c.name}`, [
    [
      "Resume",
      () => {
        paused = false;
      }
    ],
    ...(mode === "train"
      ? [
          [
            "The opponent " + DRILLS[drill],
            () => {
              drill = (drill + 1) % 3;
              paused = false;
              pause();
            }
          ]
        ]
      : []),
    [
      "Moves",
      () =>
        moves(me.id, () => {
          paused = false;
          pause();
        })
    ],
    ...(!touch || gamepad()
      ? [
          [
            "Keys",
            () =>
              keysPanel(() => {
                paused = false;
                pause();
              })
          ]
        ]
      : []),
    [
      "Start again",
      () => {
        paused = false;
        begin4();
      }
    ],
    [
      "Change fighter",
      () => {
        paused = false;
        toPick();
      }
    ],
    ...(typeof tell === "function" ? [["Leave", () => tell("leave")]] : [])
  ]);
};
const toPick = () => {
  turn = 0;
  reset4();
  pose2(0);
  showPick();
};
// what the one we train against does: nothing, a blow now and then (to parry, to dodge), or he guards everything
const DRILLS = ["stands still", "strikes", "guards"];
let drill = 0,
  drT = 0;
const drill_ = p => {
  if (!drill || (!free(p) && p.st !== "block")) return { dir: 0 };
  const D = Math.abs(me.x - p.x);
  if (drill === 2) return { dir: me.st === "move" || shots.length ? -p.f : 0, down: !!(me.mv && me.mv.low) };
  if (me.flurry > 0 || scene_) return { dir: 0 };
  if (D > p.c.mv.M.reach - 60) return { dir: p.f };
  if (clk < drT) return { dir: 0 };
  drT = clk + 1.3 + Math.random() * 1.1;
  return { dir: 0, cmd: { id: pick(["M", "H", "K"]) } };
};
// the clock stops the fight: a phone has no Escape
clock.setAttribute("role", "button");
clock.setAttribute("aria-label", "Pause");
clock.onclick = () => pause();
