// ── What is on the screen around the fight: the bars, the words, the count of blows (elements over the picture; fight.css) ──
const H_ = (tag, cls, html, at) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  if (at) at.append(e);
  return e;
};
const root = H_("div");
root.id = "fight";
root.hidden = true;
document.body.append(root);
// ── the bars ──
const hud = H_("div", "hud", "", root),
  side = cls => {
    const b = H_(
        "div",
        "fs " + cls,
        '<i class="seal"></i><b></b><div class="hp"><i class="lag"></i><i class="now"></i></div><div class="gd"><i></i></div><div class="wins"><s></s><s></s></div><div class="combo"></div><div class="word"></div><div class="mvn"></div>',
        hud
      ),
      kiB = H_("div", "ki " + cls, "<u><i></i></u><u><i></i></u><u><i></i></u><span></span>", hud),
      q = s => b.querySelector(s);
    return {
      b,
      name: q("b"),
      seal: q(".seal"),
      lag: q(".lag"),
      now: q(".now"),
      gd: q(".gd i"),
      wins: b.querySelectorAll(".wins s"),
      ki: kiB.querySelectorAll("i"),
      kiB,
      sup: kiB.querySelector("span"),
      combo: q(".combo"),
      word: q(".word"),
      mvn: q(".mvn"),
      v: {},
      show: 1
    };
  };
const LS = side("l"),
  RS = side("r"),
  clock = H_("button", "clock", "<b>90</b><i></i>", hud),
  clockN = clock.firstChild,
  big = H_("div", "bigw", "", root),
  fin = H_("div", "fin", "", root),
  of = p => (p === me ? LS : RS);
const pop = (e, html, ms) => {
  e.innerHTML = html;
  e.classList.remove("go");
  void e.offsetWidth;
  e.classList.add("go");
  clearTimeout(e.t_);
  if (ms) e.t_ = setTimeout(() => e.classList.remove("go"), ms);
};
const bar_ = (s, k, e, v) => {
  v = Math.round(v * 500) / 500;
  if (s.v[k] !== v) {
    s.v[k] = v;
    e.style.transform = `scaleX(${v})`;
  }
};
window.UI = {
  word(p, s, cls = "") {
    of(p).word.className = "word " + cls;
    pop(of(p).word, s, 900);
  },
  move(p, s) {
    pop(of(p).mvn, s, 1000);
  },
  super(p) {
    pop(of(p).mvn, p.c.superName, 1700);
  },
  combo(p) {
    if (p === me) {
      tally.best = Math.max(tally.best, p.combo);
      tally.dmg = Math.max(tally.dmg, p.comboDmg);
    }
    if (p.combo > 1) pop(of(p).combo, `<b>${p.combo}</b> hits<small>${p.comboDmg} damage</small>`, 1500);
  },
  // what the end of the fight tells of him: "dodge", "parry"
  count(p, what) {
    if (p === me) tally[what]++;
  },
  comboEnd(p) {
    if (p.combo >= 4) {
      const n = p.combo;
      UI.word(p, n > 12 ? "Legendary" : n > 8 ? "Masterful" : n > 5 ? "Superb" : "Nice", "good");
    }
  },
  marks() {
    for (const p of [me, him]) of(p).wins.forEach((e, i) => (e.className = i < p.wins ? "on" : ""));
  },
  finish(p) {
    fin.hidden = false;
    pop(fin, p === me ? `One last blow ${MENUS.caps(kb("S"))}` : "On your knees…", 3400);
  },
  koName() {
    fin.hidden = true;
    fin.classList.remove("go");
  }
};
// ── a fight begins: who they are, and nothing counted yet (its end tells it: result, menus.js) ──
let tally = {},
  rounds = [];
const openFight = () => {
  for (const [p, s] of [
    [me, LS],
    [him, RS]
  ]) {
    s.name.textContent = p.c.name;
    s.seal.textContent = p.c.kanji;
  }
  LS.sup.innerHTML = (touch ? "" : MENUS.caps(kb("U"))) + "Super";
  RS.sup.textContent = "Super";
  tally = { t: 0, best: 0, dmg: 0, dodge: 0, parry: 0 };
  rounds = [];
  tried = {};
  ladder = ladder.filter(i => i !== foe);
  root.classList.toggle("training", mode === "train");
  backB.hidden = true;
  if (document.activeElement) document.activeElement.blur();
};
const BOUTS = ["一本目", "二本目", "三本目"],
  roundName = () =>
    mode === "train"
      ? "<small>稽古</small>Training"
      : `<small>${BOUTS[round - 1] || ""}</small>${me.wins && him.wins ? "Final round" : `Round <b>${round}</b>`}`;
// ── the bars, only when they change ──
let lastClock = "",
  wasFinal = false;
const bars = dt => {
  for (const [p, s] of [
    [me, LS],
    [him, RS]
  ]) {
    const k = Math.max(0, p.hp / p.max);
    if (other(p).combo < 1 || p.hp <= 0) s.show += (k - s.show) * Math.min(1, dt * 5);
    s.show = Math.max(k, s.show);
    bar_(s, "n", s.now, k);
    bar_(s, "l", s.lag, s.show);
    bar_(s, "g", s.gd, p.gd / 100);
    for (let i = 0; i < 3; i++) bar_(s, "k" + i, s.ki[i], cl(p.ki / 100 - i));
    const f = p.ki >= 200;
    if (s.v.f !== f) {
      s.v.f = f;
      s.kiB.classList.toggle("full", f);
      if (p === me) pad.querySelector('[data-a="U"]').classList.toggle("ready", f);
    }
    const low = k < 0.25;
    if (s.v.low !== low) {
      s.v.low = low;
      s.b.classList.toggle("low", low);
    }
  }
  // the picture in two tones of the final blow: the bars step back
  const final = inkT > 0.3 && phase !== "fight";
  if (final !== wasFinal) root.classList.toggle("final", (wasFinal = final));
  const c = mode === "train" ? "∞" : String(Math.ceil(timer));
  if (c !== lastClock) clockN.textContent = lastClock = c;
};
