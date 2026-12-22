// ── What shows a video, shared ──
// The helpers of what shows a YouTube player (youtube.js): the day's stage (stage.js) and the
// televisions of the screens' players (scrvideo.js and the files after it). The player never moves in
// the page (its <iframe> would load again, ad included): it is laid, in a fixed place, over the box
// that shows it.

// The video of a track: a YouTube one's own, or the `video` of an audio file; "" for none (`video:
// false`, a short song), or when YouTube refuses it
const trackVideo = track => {
  const id = !track || track.video === false ? "" : track.video || track.id || "";
  return YT_ERRORS[id] ? "" : id;
};
// An audio file's video plays and pauses with its music, muted (ytClip), and goes back to its time when
// it has drifted from it: rarely, since each jump loads the video again (on a slow line, jumping at
// every drift never let it play). The one followed before (was) is paused. Returns the id followed now
// ("" for none).
const CLIP_DRIFT = 2.5, CLIP_JUMP_MS = 8000;
const followVideo = (owner, was, id, playing, time) => {
  if (was && was !== id) ytPause(was, owner);
  if (!id) return id;
  const p = ytOf(id);
  if (!playing) { ytPause(id, owner); return id; }
  if (!p || p.owner !== owner || p.want !== "play") { ytClip(id, owner, time); return id; }
  if (p.state === "playing" && Math.abs(p.time - time) > CLIP_DRIFT && performance.now() - p.soughtAt > CLIP_JUMP_MS) {
    p.soughtAt = performance.now();
    ytSeek(id, owner, time + .5);
  }
  return id;
};

// The style that lays a player over a box of the window ({ left, top, width, height }, px), its corners
// clipped round (radius: [rx, ry] in px on the box), as a CSS text. The player is laid out VIDEO_WIDTH px
// wide at least, then scaled down: YouTube picks the quality by the player's size. It draws bars of its
// own at its top and bottom edges: it is made VIDEO_CROP px taller at each end and cut back, so that they
// fall outside. Not when it needs the visitor (plain: an ad and its Skip button): it is then shown whole,
// at its real size.
const VIDEO_WIDTH = 1280, VIDEO_CROP = 90;
const frameStyle = (box, radius, plain) => {
  if (plain) return `left:${box.left}px;top:${box.top}px;width:${box.width}px;height:${box.height}px`;
  const width = Math.max(VIDEO_WIDTH, box.width), scale = box.width / width;
  const round = radius ? ` round ${radius[0] / scale}px / ${radius[1] / scale}px` : "";
  return `left:${box.left}px;top:${box.top - VIDEO_CROP * scale}px;width:${width}px;` +
    `height:${box.height / scale + 2 * VIDEO_CROP}px;transform:scale(${scale});transform-origin:0 0;` +
    `clip-path:inset(${VIDEO_CROP}px 0${round})`;
};

// The free margin on the left of the notes, from x = left (px) to a gap before the cards
const notesMargin = left => {
  const notes = document.querySelector(".wrap");
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  return notes.getBoundingClientRect().left + parseFloat(getComputedStyle(notes).paddingLeft) - left - 1.2 * rem;
};

// The browser's own full screen, asked or left (the prefixed API for older Safari), and no page scroll
// bar beside the picture (html.tapefull)
const fullscreenNow = () => document.fullscreenElement || document.webkitFullscreenElement;
const pageFullscreen = on => {
  const html = document.documentElement;
  html.classList.toggle("tapefull", on);
  if (on && !fullscreenNow()) {
    const ask = html.requestFullscreen || html.webkitRequestFullscreen;
    const asked = ask && ask.call(html);
    if (asked && asked.catch) asked.catch(() => {});
  }
  if (!on && fullscreenNow()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
};

// The controls over a picture go away while the pointer rests or is elsewhere, and come back as it moves
// over it, a finger touches it, or the keyboard comes in (.rest on el; the focus keeps them). Once they
// are gone, a hand barely moving the mouse (less than STIR px) does not bring them back. A key clicked
// with the mouse lets go of the focus, or it would keep the controls for good (e.detail: 0 for the
// keyboard). Returns its rest(on).
const pointerRest = el => {
  const STIR = 12, REST_MS = 2500;
  let timer = null, x = 0, y = 0;
  const rest = on => {
    clearTimeout(timer);
    el.classList.toggle("rest", on);
    if (!on) timer = setTimeout(() => el.classList.add("rest"), REST_MS);
  };
  el.addEventListener("mousemove", e => {
    if (el.classList.contains("rest") && Math.hypot(e.clientX - x, e.clientY - y) < STIR) return;
    x = e.clientX;
    y = e.clientY;
    rest(false);
  });
  ["touchstart", "focusin"].forEach(name => el.addEventListener(name, () => rest(false), { passive: true }));
  el.addEventListener("mouseleave", () => rest(true));
  el.addEventListener("click", e => {
    const key = e.target.closest("button");
    if (key && e.detail > 0) key.blur();
  });
  return rest;
};
