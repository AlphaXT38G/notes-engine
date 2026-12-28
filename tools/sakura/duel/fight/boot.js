// ── The game begins: its loop, its keys, its first pictures. Last of all the files ──
const G = GAMES.profil;
let lastN = 0;
const tick = n => {
  requestAnimationFrame(tick);
  const t = n / 1000,
    dt = Math.min(0.04, t - lastN || 0.016);
  tickRaw = t - lastN;
  lastN = t;
  if (!document.hidden) G.scene(t, dt);
};
document.getElementById("back").onclick = () => {
  if (!(G.playing() && G.esc())) tell("leave");
};
addEventListener("keydown", e => {
  if ((e.ctrlKey && !/^Control/.test(e.code)) || e.metaKey || e.altKey) return;
  if (e.code === "Escape") {
    if (!G.esc()) tell("leave");
    return;
  }
  if (G.takes(e.code)) e.preventDefault();
  else if (/^(Arrow|Space)/.test(e.code) && !(e.code === "Space" && e.target.tagName === "BUTTON" && !G.playing())) e.preventDefault();
  audio();
  if (!e.repeat) G.key(e.code, true);
});
addEventListener("keyup", e => G.key(e.code, false));
addEventListener("contextmenu", e => e.preventDefault());
addEventListener("pointerdown", audio);
cv.addEventListener("webglcontextlost", () => tell("fail"));
window.FIGHT = G.api;
window.DUEL = () => G.state();
(async () => {
  const I = {};
  await Promise.all(
    Object.keys(IMG).map(async k => {
      const i = new Image();
      i.src = IMG[k];
      await i.decode();
      I[k] = i;
      X[k] = tex(i);
    })
  );
  // the ground's grass moves, less and less towards its foot
  {
    const c = mk(4, 64),
      g = c.getContext("2d"),
      q = g.createLinearGradient(0, 0, 0, 64);
    q.addColorStop(0, "#fff");
    q.addColorStop(0.3, "#fff");
    q.addColorStop(0.55, "#000");
    g.fillStyle = q;
    g.fillRect(0, 0, 4, 64);
    P.ground = tex(c);
  }
  await G.enter();
  requestAnimationFrame(tick);
  up = true;
  tell("ready");
})().catch(e => {
  console.error(e);
  tell("fail");
});
