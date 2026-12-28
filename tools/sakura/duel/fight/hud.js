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
        '<b></b><div class="hp"><i class="lag"></i><i class="now"></i></div><div class="gd"><i></i></div><div class="wins"><s></s><s></s></div><div class="ki"><u><i></i></u><u><i></i></u><u><i></i></u></div><div class="combo"></div><div class="word"></div><div class="mvn"></div>',
        hud
      ),
      q = s => b.querySelector(s);
    return {
      b,
      name: q("b"),
      lag: q(".lag"),
      now: q(".now"),
      gd: q(".gd i"),
      wins: b.querySelectorAll(".wins s"),
      ki: b.querySelectorAll(".ki i"),
      kiB: q(".ki"),
      combo: q(".combo"),
      word: q(".word"),
      mvn: q(".mvn"),
      v: {},
      show: 1
    };
  };
const LS = side("l"),
  RS = side("r"),
  clock = H_("div", "clock", "90", hud),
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
    if (p.combo > 1) pop(of(p).combo, `<b>${p.combo}</b> hits<small>${p.comboDmg}</small>`, 1500);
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
    pop(fin, p === me ? `Finish him<small>${touch ? "Skill" : kb("S")}</small>` : "On your knees…", 3400);
  },
  koName() {
    fin.hidden = true;
    fin.classList.remove("go");
  }
};
// ── the bars, only when they change ──
let lastClock = "";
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
    }
  }
  const c = mode === "train" ? "∞" : String(Math.ceil(timer));
  if (c !== lastClock) clock.textContent = lastClock = c;
};
