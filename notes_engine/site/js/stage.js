// ── The stage ──
// The day's music in big: the picture of what plays on the left (YouTube's player for a video; a disc in
// the colours of the tape, turning, for music alone), its name and its buttons below; on the right the
// stations and their tapes, to pick from. It opens from the deck's station key (tapes.js), closes on
// Escape, a click outside or its arrow: the music goes on, and only the deck is left in its corner. An ad
// that comes then shows above the deck, as long as it lasts (.ytask, youtube.js and screens.css).
//   setStage(open)   opens it, or closes it
const stage = document.createElement("div"), stageShade = document.createElement("div");
stage.id = "stage";
stageShade.id = "stageshade";
const STAGE_ICONS = {
  prev: '<path d="M7 5v14M19 5l-9 7 9 7z"/>', next: '<path d="M17 5v14M5 5l9 7-9 7z"/>', play: '<path d="M7 4l13 8-13 8z"/>',
  pause: '<path d="M8 5v14M16 5v14" class="line"/>', stop: '<path d="M6 6l12 12M18 6L6 18" class="line"/>',
  small: '<path d="M5 9l7 7 7-7" class="line"/>',
};
const stageIcon = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${STAGE_ICONS[name]}</svg>`;
const stageButton = (act, title) => `<button type="button" class="sb ${act}" data-act="${act}" title="${title}" aria-label="${title}">${stageIcon(act)}</button>`;
stage.innerHTML = '<div class="sview"><div class="sscreen"><i class="sglow"></i><div class="sdisc"><i class="sgroove"></i><b></b></div></div>' +
  '<div class="sbar"><div class="snow"><strong></strong><span role="status"></span></div><div class="sbtns">' +
  stageButton("prev", "Previous") + stageButton("play", "Play") + stageButton("next", "Next") + '<i class="sgap"></i>' +
  stageButton("stop", "Stop the music") + "</div></div></div>" +
  `<div class="slist"><div class="shead"><b>Music</b>${stageButton("small", "Close (the music goes on)")}</div>` +
  '<div class="stabs" role="group" aria-label="Stations"></div><p class="ssay" role="status"></p><ul class="stracks"></ul></div>';
const stagePart = selector => stage.querySelector(selector);
const stageScreen = stagePart(".sscreen"), stageTabs = stagePart(".stabs"), stageTracks = stagePart(".stracks");
let stageOpen = false, stageBand = 0, stageBox = null, stageClip = "", stageTicker = null, stageFrom = null;
const STAGE_CLIP = {};  // the owner of an audio file's video (youtube.js)
tapeUnseen = () => stageOpen;

// ── What plays ──
// Its player, when it shows a video: the tape's own, or the muted one of an audio file
const stageMain = () => (tapeSrc && tapeYT() ? ytOf(tapeNow().id) : null);
const stagePicture = () => {
  const p = stageMain() || (stageClip ? ytOf(stageClip) : null);
  return p && (p.player || p.making) && p.state !== "error" ? p : null;
};
// The player laid over the screen of the stage (its place is written only when it changes)
const stagePlace = () => {
  const p = stageOpen ? stagePicture() : null, box = p ? p.box : null;
  if (stageBox && stageBox !== box) {
    stageBox.classList.remove("onstage");
    stageBox.style.cssText = "";
    stageBox.removeAttribute("data-at");
  }
  stageBox = box;
  stage.classList.toggle("video", !!box);
  if (!box) return;
  const r = stageScreen.getBoundingClientRect(), at = [r.left, r.top, r.width, r.height].map(Math.round).join();
  box.classList.add("onstage");
  if (box.dataset.at === at) return;
  box.dataset.at = at;
  box.style.cssText = frameStyle(r, null, true);
};
const stageState = () => {
  const p = stageMain(), tape = tapeNow();
  if (!tapeSrc) return tapeSilent ? "No answer, try another one" : "";
  if (p && ytSay(p)) return ytSay(p);
  if (!p && tapePlaying && tapeSrc.readyState < 3) return "Starting…";
  return tapePlaying ? (tape.live ? "Live now" : "Playing") : "Paused";
};
const paintStage = () => {
  const tape = tapeNow(), state = stageState();
  stage.style.setProperty("--tc", tape.color);
  stage.classList.toggle("playing", tapePlaying);
  stage.classList.toggle("onair", tapePlaying && !!tape.live);
  stagePart(".sdisc b").textContent = tape.icon;
  stagePart(".snow strong").textContent = tape.name;
  stagePart(".snow span").textContent = state || TAPE_BANDS[tapeBand].name;
  const play = stagePart(".sb.play"), title = tapePlaying ? "Pause" : "Play";
  if (play.title !== title) {
    play.title = title;
    play.setAttribute("aria-label", title);
    play.innerHTML = stageIcon(tapePlaying ? "pause" : "play");
  }
  stageTracks.querySelectorAll("button").forEach((b, i) => {
    if (stageBand === tapeBand && i === tapeAt) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
  });
};

// ── The list ──
const stageThumb = tape => {
  const id = trackVideo(tape);
  return id ? `<img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="" loading="lazy" width="320" height="180">` : `<i class="sicon">${tapeText(tape.icon)}</i>`;
};
const stageRow = tape => `<li data-id="${tapeText(tapeId(tape))}"><button type="button" class="srow" style="--tc:${tape.color}"><span class="sthumb">${stageThumb(tape)}</span>` +
  `<span class="sname"><strong>${tapeText(tape.name)}</strong>${tape.live ? '<small class="live">Live now</small>' : `<small>${trackVideo(tape) ? "Video" : "Music"}</small>`}</span></button></li>`;
// The rows already there stay the same elements, in their new order: a finger may be on one while the
// lives are being read
let stageDrawn = "";
const drawStageRows = tapes => {
  const old = Array.from(stageTracks.children);
  tapes.forEach((tape, i) => {
    let row = old.find(li => li.dataset.id === tapeId(tape));
    if (!row) {
      const made = document.createElement("ul");
      made.innerHTML = stageRow(tape);
      row = made.firstChild;
    }
    if (stageTracks.children[i] !== row) stageTracks.insertBefore(row, stageTracks.children[i] || null);
  });
  while (stageTracks.children.length > tapes.length) stageTracks.lastChild.remove();
};
const paintStageList = () => {
  const band = TAPE_BANDS[stageBand], drawn = stageBand + band.tapes.map(tapeId).join();
  stageTabs.innerHTML = TAPE_BANDS.map((b, i) => `<button type="button" data-band="${i}" aria-pressed="${i === stageBand}">${tapeText(b.name)}</button>`).join("");
  if (drawn !== stageDrawn) {
    stageDrawn = drawn;
    drawStageRows(band.tapes);
  }
  const say = stageBand !== LOFI_BAND ? "" : livesReading ? "Asking YouTube which lives are on air…" : "";
  stagePart(".ssay").textContent = say;
  stagePart(".ssay").hidden = !say;
  paintStage();
};
document.addEventListener("lofilives", () => { if (stageOpen) paintStageList(); });

// ── Open, closed ──
const stageTick = () => {
  const tape = tapeNow(), clip = stageOpen && tapeSrc && !tape.id ? trackVideo(tape) : "";
  stageClip = followVideo(STAGE_CLIP, stageClip, clip, tapePlaying, tapeTime);
  stagePlace();
  if (stageOpen) stagePart(".snow span").textContent = stageState() || TAPE_BANDS[tapeBand].name;
  if (stageOpen && stageBox && tapePlaying) secretFound("video");
};
const setStage = open => {
  if (open === stageOpen) return;
  stageOpen = open;
  clearInterval(stageTicker);
  tapeDeck.querySelector(".key.band").setAttribute("aria-expanded", String(open));
  const wrap = document.querySelector(".wrap");
  if (!open) {
    stageTick();  // the video let go, an audio file's paused
    stageShade.remove();
    stage.remove();
    wrap.removeAttribute("inert");
    if (stageFrom && stageFrom.isConnected) stageFrom.focus({ preventScroll: true });
    return;
  }
  stageFrom = document.activeElement;
  document.body.append(stageShade, stage);
  wrap.setAttribute("inert", "");
  stageBand = tapeBand;
  paintStageList();
  const row = stageTracks.querySelector("[aria-current]");
  stageTracks.scrollTop = row ? row.parentElement.offsetTop - stageTracks.offsetTop - 60 : 0;
  stagePart(".sb.small").focus({ preventScroll: true });
  stageTicker = setInterval(stageTick, 250);
  stageTick();
  if (stageBand === LOFI_BAND) readLives();
};
const STAGE_ACTIONS = {
  prev: () => swapTape(tapeBand, (tapeAt - 1 + TAPE_BANDS[tapeBand].tapes.length) % TAPE_BANDS[tapeBand].tapes.length),
  next: () => swapTape(tapeBand, tapeNext()),
  play: () => TAPE_ACTIONS.play(),
  small: () => setStage(false),
  stop: () => { tapeStop(); tapePlaying = false; paintTapes(); },
};
stage.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.act) STAGE_ACTIONS[b.dataset.act]();
  else if (b.dataset.band) {
    stageBand = +b.dataset.band;
    paintStageList();
    stageTracks.scrollTop = 0;
    stageTabs.children[stageBand].focus({ preventScroll: true });
    if (stageBand === LOFI_BAND) readLives();
  } else {
    const i = TAPE_BANDS[stageBand].tapes.findIndex(tape => tapeId(tape) === b.parentElement.dataset.id);
    if (stageBand === tapeBand && i === tapeAt && tapeSrc) TAPE_ACTIONS.play();
    else if (i >= 0) swapTape(stageBand, i);
  }
});
stageShade.addEventListener("click", () => setStage(false));
document.addEventListener("keydown", e => { if (e.key === "Escape" && stageOpen) setStage(false); });
// The deck changed (a tape put in, played, paused, taken out), or YouTube's player did
const stageFollow = () => { if (stageOpen) { paintStage(); stageTick(); } };
tapeDeck.addEventListener("tapechange", stageFollow);
document.addEventListener("ytstate", () => { if (stageOpen) { paintStage(); stagePlace(); } });
addEventListener("resize", () => { if (stageOpen) stagePlace(); });
TAPE_ACTIONS.band = () => setStage(!stageOpen);
// A screen takes the deck away (setTapes, tapes.js, which stops the tape first): the stage goes with it
document.addEventListener("phase", e => { if (e.detail) setStage(false); });
