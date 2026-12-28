// ── What the menus say: the HTML of each screen, from what menus.js knows of the game ──
// Paper is what one reads, lacquer what one touches, gold what is full or chosen, a red seal what is won (fight.css).
// Only strings here: menus.js puts them in the page and listens to their `data-do` (an action), `data-f` (a fighter),
// `data-at` (a place), `data-k` (a key).
const MENUS = (() => {
  // the keys of a move, side by side; a word between them starts with ~
  const caps = (...L) => L.map(s => (s[0] === "~" ? `<small>${s.slice(1)}</small>` : `<kbd>${s}</kbd>`)).join("");
  const seal = s => `<i class="seal" aria-hidden="true">${s}</i>`;
  const act = (id, text, cls = "") => `<button type="button" data-do="${id}"${cls && ` class="${cls}"`}>${text}</button>`;
  const loading = `<p class="load">${seal("桜")}Loading…</p>`;
  // a sheet of paper between its two rods; what closes it is always at the same place (Escape clicks it: data-shut, main.js)
  const close = `<button type="button" data-do="shut" data-shut class="shut">Close</button>`;
  const sheet = (cls, head, body) => `<div class="sheet ${cls}"><header>${head}</header>${body}</div>`;
  const stars = C =>
    ["Strength", "Speed", "Reach"]
      .map((n, i) => `<div><span>${n}</span><em role="img" aria-label="${C.stars[i]} out of 5" class="n${C.stars[i]}"></em></div>`)
      .join("");

  // ── choosing: `who` the leaves of the folding screen, [id, name]; `art`: somebody has a drawing of his own; what is chosen is marked by
  // menus.js, which also puts each fighter's picture in his leaf ──
  const about = C =>
    `${seal(C.kanji)}<div class="who"><h3>${C.name}</h3><em>${C.style}</em></div><p>${C.line}</p><div class="st">${stars(C)}</div>`;
  // the places (PLACES, arenas.js), as a scroll painted from one to the next: the chosen one is unrolled wider. The lot shows
  // three of them: there is no room for more in its card
  const strip = places =>
    `<div class="places" role="group" aria-label="Where">${Object.keys(places)
      .map(
        id =>
          `<button type="button" data-at="${id}" aria-label="${places[id].name}" title="${places[id].text}" style="background-image:url(arenas/${id}/card.webp)"><b>${places[id].name}</b></button>`
      )
      .join(
        ""
      )}<button type="button" data-at="random" class="chance" aria-label="Random" title="Often where the opponent comes from">${Object.keys(
      places
    )
      .slice(0, 3)
      .map(id => `<i style="background-image:url(arenas/${id}/card.webp)"></i>`)
      .join("")}<b>Random</b></button></div>`;
  // how many leaves in a row: above eight, the folding screen stands on two rows
  const perRow = n => (n > 8 ? Math.ceil(n / 2) : n);
  const pick = ({ turn, who, art, keys, places }) =>
    `<div class="tray"><h2>${turn ? "Against whom?" : "Choose your fighter"}</h2>
    <div class="leaves${perRow(who.length) < who.length ? " many" : ""}" style="grid-template-columns:repeat(${perRow(who.length)},minmax(0,1fr))">${who.map(([id, name]) => `<button type="button" class="leaf" data-f="${id}" aria-label="${name}"><b>${name}</b></button>`).join("")}</div>
    <div class="about"></div>
    ${
      turn
        ? `${strip(places)}<div class="acts"><div class="lvs" role="group" aria-label="Level">${["Easy", "Normal", "Hard"].map((n, i) => act("lv" + i, n)).join("")}</div>
          ${act("fight", "Fight", "main")}${act("back", "Back")}${act("moves", "Moves", "quiet")}</div>`
        : `<div class="more">${act("moves", "Moves", "quiet")}${keys ? act("keys", "Keys", "quiet") : ""}${art ? act("look", "", "quiet") : ""}</div>
          <div class="acts">${act("foe", "Choose the opponent", "main")}${act("tour", "Face them all")}${act("train", "Train")}</div>`
    }</div>`;

  // ── the moves, in three pages: his skills, what everyone does, what follows what. k(a): what is written on the key of an action ──
  const PAGES = ["Skills", "Basics", "Combos"];
  // what only he can do (`own` in his file), its keys as the player has them
  const ownKeys = (C, k) => caps(...C.own.keys.map(s => (/^[A-Z]$/.test(s) ? k(s) : s)));
  const own = (C, k) => (C.own ? `<div class="own"><b>${C.own.name}</b><span>${ownKeys(C, k)}</span><p>${C.own.text}</p></div>` : "");
  const skills = (C, k, demo) => {
    const S = k("S"),
      row = (id, name, keys, old) =>
        `<li><${demo && id ? `button type="button" data-demo="${id}"` : "div"} class="row"><b>${name}</b><span>${keys}</span><small>${old}</small></${demo && id ? "button" : "div"}></li>`,
      L = [
        ["sp1", [S], "↓ ↘ → + blow"],
        ["sp2", ["↓", S], "→ ↓ ↘ + blow"],
        ["sp3", ["→", S], "↓ ↙ ← + blow"],
        ["sp4", ["←", S], "↓ ↓ + blow"],
        ["sp5", ["↓", "→", S], "Heavy, then Heavy again"]
      ].filter(([s]) => C.mv[s + "1"]);
    return `${own(C, k)}<ul class="rows skills">${L.map(([s, keys, old]) => row(s, C.mv[s + "1"].name, caps(...keys), old)).join("")}${row("", C.mv.jS.name, caps("↑", "~then", S), "In the air")}${row("", C.superName, caps(k("U")), "Super, 2 bars. ↓ → ↓ → + blow")}</ul>
    <p class="note">${demo ? "Choose one to see it. " : ""}${caps(S, S)} twice in a row: the skill at its strongest, for 1 bar.</p>`;
  };
  const basics = (k, touch) => {
    const dash = touch ? ["→", "→"] : [k("D")],
      row = (name, keys, text) => `<li><div class="row"><b>${name}</b><span>${keys}</span><p>${text}</p></div></li>`;
    return `<ul class="rows wide">${[
      ["Strike", caps(k("L"), k("M"), k("H"), k("K")), "Light, medium, heavy, kick. Other blows when crouching and in the air."],
      ["Guard", caps("~hold", "←"), "Step back and you are covered. Crouch against low blows, stand against jumps."],
      ["Crouch", caps("↓"), "High blows pass over you. Strike back at once: it hits harder."],
      ["Over the guard", caps("→", k("H")), "For the one who guards crouching."],
      ["Dash", caps(...dash), touch ? "The stick twice. Hold it and he runs." : "Or the arrow twice. Hold it and he runs."],
      [
        "Perfect dodge",
        caps(...(touch ? ["←", "←"] : [k("D")])),
        "At the very last moment: time slows for the other. Strike, a whole flurry is yours."
      ],
      ["Parry", caps(k("P")), "Right before the impact it is perfect, and leaves the other open."],
      ["Throw", caps(k("T")), "For the one who guards everything. The same key escapes it."]
    ]
      .map(r => row(...r))
      .join("")}</ul>`;
  };
  const combos = k =>
    `<ul class="rows wide chains">${[
      ["The chain", caps(k("L"), k("M"), k("H"), k("S"), k("U")), "Each blow opens the next one."],
      ["In the air", caps("↓", k("H"), "~then", "↑", k("L"), k("M"), k("H")), "The low heavy blow sends the other up: follow."],
      ["The ring", caps(k("L")), "A ring closes on the other: strike as it meets the circle, that blow hurts more."],
      ["Break", caps("→", "→"), "Dash while a blow lands and the combo goes on. 1 bar."],
      ["Guard counter", caps("←", k("P")), "Parry while guarding: you push the other away. 1 bar."]
    ]
      .map(([n, keys, t]) => `<li><div class="row"><b>${n}</b><span>${keys}</span><p>${t}</p></div></li>`)
      .join("")}</ul>`;
  const moves = ({ C, k, touch, page, demo }) =>
    sheet(
      "moves",
      `${seal(C.kanji)}<h2>${C.name}</h2><nav>${PAGES.map((n, i) => `<button type="button" data-do="page${i}" aria-pressed="${i === page}">${n}</button>`).join("")}</nav>${close}`,
      `<div class="body">${page === 0 ? skills(C, k, demo) : page === 1 ? basics(k, touch) : combos(k)}</div>`
    );

  // ── his own keys: `rows` in two columns, each [action, name, key, pad button] ──
  const keys = ({ cols, note, pad }) =>
    sheet(
      "keyset",
      `${seal("鍵")}<h2>Your keys</h2><p role="status">${note}</p>${close}`,
      `<div class="body"><div class="two">${cols
        .map(
          L =>
            `<table><tr><th></th><th>Keyboard</th>${pad ? "<th>Gamepad</th>" : ""}</tr>${L.map(
              ([a, name, key, btn]) =>
                `<tr><td>${name}</td><td><button type="button" data-k="k${a}">${key}</button></td>${pad ? `<td>${btn ? `<button type="button" data-k="p${a}">${btn}</button>` : ""}</td>` : ""}</tr>`
            ).join("")}</table>`
        )
        .join("")}</div>${act("first", "Back to the first ones")}</div>`
    );

  // ── a few choices, one under the other ──
  const list = ({ cls = "", mark, title, text, more = "", acts }) =>
    sheet(
      "small " + cls,
      `${seal(mark)}<h2>${title}</h2><p>${text}</p>`,
      `${more}<div class="acts">${acts.map(([id, t], i) => act(id, t, i ? "" : "main")).join("")}</div>`
    );

  // ── the end of a fight: who won each round, and what he did ──
  const time = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const result = ({ won, title, text, rounds, tally, acts }) =>
    list({
      cls: won ? "end won" : "end",
      mark: won ? "勝" : "敗",
      title,
      text,
      more: `<div class="rounds" role="img" aria-label="Rounds: ${rounds.filter(r => r).length} to ${rounds.filter(r => !r).length}">${rounds.map(r => `<s${r ? ' class="on"' : ""}></s>`).join("")}</div>
      <table>${[
        ["Time", time(tally.t)],
        ["Best combo", tally.best > 1 ? `${tally.best} hits` : "none"],
        ["Most damage at once", tally.dmg],
        ["Perfect dodges", tally.dodge],
        ["Perfect parries", tally.parry]
      ]
        .map(([n, v]) => `<tr><th>${n}</th><td>${v}</td></tr>`)
        .join("")}</table>`,
      acts
    });
  return { caps, ownKeys, perRow, loading, pick, about, moves, keys, list, result };
})();
