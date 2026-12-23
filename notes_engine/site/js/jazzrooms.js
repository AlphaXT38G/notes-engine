// ── The rooms of the jazz bar (screen "evening") ─────────────────────────────────────────────
// The bar has four rooms, pictures behind the page (img/jazz/, css/jazzrooms.css): the counter and
// its bottles, the salon above the city, the stage, the fireside. Each time the jazz bar opens, one
// is drawn at random; typing primo, deuxio, tertio or quarto in the bar (outside the search field,
// or in it then Enter: onCode, ui.js) goes to that one until the bar closes. The closing
// ("closing", the bartender) keeps its own dark look: no room behind it.
// A picture is only downloaded when its room is entered, in a narrow cut for an upright screen, and
// fades in once decoded; until then, or if it never comes, the bar has its plain warm light
// (body[data-room] is only set with a picture there: it also sets the cards' colour).
const JAZZ_ROOMS = [["primo", "bar"], ["deuxio", "salon"], ["tertio", "stage"], ["quarto", "fireside"]];
const jroom = document.createElement("div");
jroom.id = "jroom";
jroom.setAttribute("aria-hidden", "true");
let jroomNow = null;  // the room asked for, null outside the bar
let jroomImg = null;  // its picture, the last asked for
const jroomUpright = matchMedia("(max-aspect-ratio:3/4)");
const jroomEnter = name => {
  jroomNow = name;
  const img = jroomImg = new Image();
  img.alt = "";
  img.addEventListener("load", () => {
    if (jroomImg !== img) return;  // left, another room asked for, or the phone turned back, meanwhile
    const old = [...jroom.children];
    jroom.append(img);
    if (!jroom.isConnected) document.body.prepend(jroom);
    document.body.dataset.room = name;
    void img.offsetWidth;  // so that it fades from 0
    img.classList.add("on");
    // the room before goes once it is covered
    setTimeout(() => old.forEach(o => o.remove()), 1000);
  }, { once: true });
  img.src = `img/jazz/${name}${jroomUpright.matches ? "-phone" : ""}.webp`;
};
const jroomLeave = () => {
  jroomNow = jroomImg = null;
  jroom.textContent = "";
  jroom.remove();
  delete document.body.dataset.room;
};
document.addEventListener("phase", e => {
  if (e.detail !== "evening") jroomLeave();
  else if (!jroomNow) jroomEnter(JAZZ_ROOMS[Math.floor(Math.random() * JAZZ_ROOMS.length)][1]);
});
// a phone or a tablet turned: the other cut of the same room
const jroomTurn = () => { if (jroomNow) jroomEnter(jroomNow); };
if (jroomUpright.addEventListener) jroomUpright.addEventListener("change", jroomTurn);
else jroomUpright.addListener(jroomTurn);  // Safari before 14
// typed outside the bar, they do nothing and are no secret found
JAZZ_ROOMS.forEach(([word, name]) => onCode(word, () => { if (jroomNow && jroomNow !== name) jroomEnter(name); }, () => !!jroomNow));
