// ── Sakura: the samurai's duel ──────────────────────────────────────────────────────────────────
// Provoked (sksamurai.js), he fights us: a fighting game of its own, duel/ (made by
// tools/sakura/duel/site.py), a page opened in a frame over the whole window. A frame, so that a
// visit without a duel loads nothing, that its keys never reach the page's, and that leaving frees
// everything at once (its WebGL, its sounds, its loop). The scene behind rests meanwhile.
// The page tells us (postMessage {duel}): "ready" (loaded), "won" (a match won), "leave", "fail"
// (no WebGL, a file missing). Reduced motion: no duel, as the snowman's fight.
let skDuelClose = null;
skDuel = onEnd => {
  if (skStill() || skDuelClose) return false;
  const box = document.createElement("div"), frame = document.createElement("iframe");
  const before = document.activeElement;
  box.id = "skduel";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-label", "The samurai's duel");
  box.setAttribute("aria-modal", "true");
  box.innerHTML = '<p>Loading the duel…</p><button type="button">← Leave</button>';  // behind the frame, seen until it is ready
  box.querySelector("button").addEventListener("click", () => close(false));
  frame.title = "The samurai's duel";
  frame.src = "duel/index.html";
  // another page in its place (the file is missing): given up at once
  frame.addEventListener("load", () => {
    const page = frame.contentDocument;
    if (page && !page.getElementById("sc")) close(true);
  });
  box.append(frame);
  const heard = e => {
    if (e.source !== frame.contentWindow || !e.data) return;
    const what = e.data.duel;
    if (what === "ready") { clearTimeout(late); box.classList.add("ready"); frame.focus(); }
    else if (what === "won") secretFound("sk-duel");
    else if (what === "leave" || what === "fail") close(what === "fail");
  };
  // Escape works from the page too, and the focus stays off what is behind the duel
  const hold = e => { if (!box.contains(e.target)) (box.classList.contains("ready") ? frame : box.querySelector("button")).focus(); };
  const key = e => { if (e.key === "Escape") close(false); };
  const close = failed => {
    if (skDuelClose !== close) return;
    skDuelClose = null;
    clearTimeout(late);
    removeEventListener("message", heard);
    removeEventListener("keydown", key);
    document.removeEventListener("focusin", hold);
    document.documentElement.classList.remove("skdueling");
    box.remove();
    skDueling = false;
    skVisible();
    if (before && before.focus) before.focus({ preventScroll: true });
    if (!skOn) return;  // the screen has gone: its own off() has put him back
    onEnd();
    if (failed) { const [x, y] = skSamTop(); skSay(x, y, "…Another day.", 2600); }
  };
  skDuelClose = close;
  const late = setTimeout(() => close(true), 40000);  // never loaded: the page comes back
  addEventListener("message", heard);
  addEventListener("keydown", key);
  document.addEventListener("focusin", hold);
  document.documentElement.classList.add("skdueling");
  document.body.append(box);
  box.querySelector("button").focus({ preventScroll: true });
  // the scene stops once the dark covers it
  setTimeout(() => { if (skDuelClose === close) { skDueling = true; skVisible(); } }, 500);
  return true;
};
skPart({ off() { if (skDuelClose) skDuelClose(false); } });
