// ── Christmas (screens "christmas" and "christmas-night", body.christmas) ─────────────────────
// From November 23 to January 3 the usual looks are replaced by Christmas (css/christmas.css):
// the day screen from 6:00 to 17:15, the night screen from 17:15 to 6:00 (it is dark early in
// winter). Typing "yeti" brings
// them at any time of the year. Both screens have:
//   - a garland across the top (lit at night): xgarland.js,
//   - a winter scene behind the page: big discreet mountains, a decorated tree on the right with
//     gifts (xtree.js), a snowman companion on the left (and at night the moon and chalet
//     lights): xscene.js; the snowman's games are in snowman.js,
//   - snow falling on the effects canvas (fx.js) and, at night, Santa's sleigh: xsky.js,
//   - at night, the tree lights playing changing patterns and the garland's halos: xlights.js,
//   - a Christmas turntable playing Jingle Bell Rock or Lofi Girl's Christmas mix (xmusic.js),
//   - a small golden sax hidden among the tree's ornaments, which opens the jazz bar (as the
//     armstrong code), a red guitar standing behind the gifts, which starts the metal show, and a
//     firefly jar swinging under the garland, which opens the calm night (as the peace code):
//     xshortcuts.js.
// xswitch.js, the last of them, turns it all on and off. The metal show at 1:00 and the other
// easter eggs still take over.
//
// In this file: the screens and their override, the yeti code, and the helpers the other Christmas
// files share. Every drawing is SVG built once from code (seeded random, so it looks the same on
// every visit).
const xmasSubtitle = () => {
  const d = new Date(), m = d.getMonth(), day = d.getDate();
  if (m === 10 || (m === 11 && day < 24)) return `${(m === 10 ? 55 : 25) - day} days until Christmas. Revise by the tree.`;
  if (m === 11 && day === 24) return "Christmas Eve. One last chapter before the presents.";
  if (m === 11 && day === 25) return "Merry Christmas! The notes can wait until tomorrow.";
  if (m === 11 && day === 31) return "New Year's Eve. Last revisions of the year.";
  if (m === 0 && day <= 3) return `Happy New Year ${d.getFullYear()}! Exams are coming.`;
  return "Happy holidays, and good luck with the exams.";
};
SCREENS.christmas = { className: "christmas", subtitle: xmasSubtitle, transition: "christmas" };
SCREENS["christmas-night"] = { className: "christmas", subtitle: xmasSubtitle, transition: "christmas" };

// Christmas replaces the day, the calm night and the jazz bar, not the shows: the override only
// rewrites the normal screens (no screen, the calm night, see isNormal) and the jazz screens, and
// it runs before the metal and epic ones (this file is loaded before metal.js), so those still
// win. A forced ?screen=... is left alone (?screen=christmas and ?screen=christmas-night force these
// screens), unless the yeti code was typed (xmasEgg).
const isXmasDate = (d = new Date()) => (d.getMonth() === 10 && d.getDate() >= 23) || d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 3);  // Nov 23 - Dec 31, and Jan 1 - 3
const XMAS_NIGHT_AT = 17 * 3600 + 15 * 60;  // 17:15, when the Christmas night begins
const isXmasDaytime = () => { const t = clockSeconds(); return t >= 6 * 3600 && t < XMAS_NIGHT_AT; };
// Easter egg: typing y e t i (outside the search field, or in it then Enter: onCode, ui.js) brings
// Christmas at any time of the year, day or night by the clock as usual, for the rest of the visit,
// over every screen (typed during a show, it ends it first: leaveShows, epic.js). Outside the
// Christmas period, typing it on a Christmas screen (from the egg or a forced ?screen=christmas...)
// goes back to the normal screen; during the period it does nothing there, Christmas is there anyway. What counts is the
// screen shown, not the egg: typed in a jazz bar opened over Christmas (armstrong code, sax), it
// brings Christmas back. It overrides a forced ?screen=.
// yetiTyped: how many times it was typed, so that the armstrong code's bar gives way (armstrong.js)
let xmasEgg = false, yetiTyped = 0;
OVERRIDES.push(phase => {
  if ((xmasEgg || (!forced || forcedDismissed) && isXmasDate()) && (isNormal(phase) || screenClass(phase) === "night")) {
    return isXmasDaytime() ? "christmas" : "christmas-night";
  }
  return phase;
});

onCode("yeti", () => {
  leaveShows();  // typed during a show, it ends it first (epic.js)
  const onXmas = document.body.classList.contains("christmas");
  if (onXmas && isXmasDate()) return;
  yetiTyped++;
  if (!isXmasDate()) xmasEgg = !onXmas;
  if (onXmas && forced && forced.startsWith("christmas")) forcedDismissed = true;  // also leaves a forced Christmas
  applyScreen();
});

// Same pseudo-random numbers on every visit, so the scene is always drawn the same way
const seeded = seed => () => {
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
// reduced motion: the scene's moving things stay still (the jar, the tree lights, the sleigh, the snowman)
const xmasStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const f1 = n => n.toFixed(1);  // one decimal is plenty in SVG coordinates, and keeps the markup short
// Colours of the tree lights: [glass by day, lit glass at night, glow rgb]
const XMAS_LIGHTS = [["#a3192d", "#ff5a6e", "255,70,90"], ["#b07d12", "#ffd86a", "255,200,80"], ["#1d5aa8", "#7cc0ff", "90,170,255"],
  ["#17784a", "#7dffb4", "90,255,160"], ["#9c2a7e", "#ff94dc", "255,120,210"]];
