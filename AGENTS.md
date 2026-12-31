# AGENTS.md of the notes engine

Guide for anyone working on the engine, human or AI agent (Claude Code reads it through
`CLAUDE.md`). Read it before changing the build or the index page.

## What this repository is

The engine behind a notes site: it compiles the LaTeX subjects of a **notes repository** (such as
`notes_ba5`) to PDF and writes `dist/index.html`, an index page of all the PDFs, with its
search, its previews and its screens (a flame mode, a jazz bar at night, a metal show, an epic
finale, a calm night, Christmas, Halloween, the cherry blossoms, a cassette deck by day, easter eggs...).

The engine knows nothing about any particular set of notes. Everything specific comes from the
notes repository, in its root: `subjects.json` (the subjects) and `site.json` (title, subtitle,
short name, GitHub repository, kinds of documents... see `notes_engine/config.py` for the list
and defaults). A notes repository is built with:

```bash
notes-engine --root path/to/notes          # or from inside it: notes-engine
python -m notes_engine --root path/to/notes  # without installing
```

## Repository layout

```
notes_engine/         the Python behind the CLI
  cli.py                the command line (arguments, summary)
  config.py             the notes repository (subjects.json, site.json) and the engine's paths
  latex.py              compiling the subjects' LaTeX into dist/<subject>/, several documents at a time (--jobs)
  build_cache.py        what LaTeX made, kept between two builds (--cache): only what changed is compiled
  previews.py           first-page thumbnails of the PDFs (poppler)
  search.py             the text of the PDFs, page by page, for the search: dist/search.json (poppler)
  page.py               dist/index.html: cards from dist/, assembled with site/
  quiz.py               the quizzes: each subject's quiz/ folder, built by quiz-engine into dist/quiz/
  log.py                coloured console output
notes_engine/site/    the index page (HTML, CSS, JS inlined into one dist/index.html, images)
  template.html         the HTML skeleton, with {{placeholders}}
  manifest.json         which CSS / JS files go in the page, IN ORDER
  css/  js/             one file per theme / screen / feature
  duel/                 the samurai's duel, a page of its own copied to dist/duel/ and opened in a frame (js/skduel.js):
                        made by tools/sakura/duel/site.py, never edited by hand
  img/  audio/          images and sound effects, copied as files to dist/img/ and dist/audio/
                        (too heavy to inline; the music is in notes-musics, see "The music" below); img/bartender/ holds the closing bartender's layers (the Gigachad
                        meme photo, dressed as a bartender by an image generator, used as an
                        illustration in this non-commercial project); frost.png is the frost the
                        snowman's snowball leaves on the window; screamer.webp is Halloween's zombie,
                        werewolf/ the layers of its werewolf, gargoyle.png its castle's statues
notes_engine/shared/  course.sty and cheatsheet.sty, the LaTeX styles of every course / cheat sheet
example/              the smallest notes repository (subjects.json, site.json, one course): the tests build it
tests/                smoke tests (python -m unittest discover -s tests): settings, and a real build of example/
.github/workflows/    pages.yml (REUSABLE workflow that notes repositories call to publish); no CI: run the tests locally
tools/                serve.py (a local server that can seek in the music), check_live.py (run by pages.yml after
                      a deployment: GitHub Pages sometimes serves empty files, it then deploys again), and scripts that remake the images: bartender/ (open it through a local server),
                      werewolf/cut.py and gargoyle/cut.py (Pillow), sakura/cut.py (Pillow, about a
                      minute: the sakura screen's painted layers of sakura/src/, painted by an image
                      generator on a light grey, cut into notes_engine/site/img/sakura/*.webp with
                      alpha, the pagoda's night lights, the tree's veins of light, and the dragon's
                      sprites from src/lake-dragon.png: Konami's Lake Dragon, ripped by Badbatman3,
                      used with permission), sakura/studies/ (tries of a new sakura screen, not in the site),
                      sakura/rig/ (the painted samurai cut into parts, the tree cleaned, the checks of the living screen: its README.md),
                      sakura/anime/ (the drawings of the duel: its night and its twelve fighters, drawn in code, cut in pieces: its README.md),
                      sakura/arenas/ (the duel's other arenas, models in facets rendered once into pictures: its README.md),
                      sakura/duel/ (the samurai's duel, see "The duel" below; `python mk.py` makes a page of three older tries, not in the site,
                      that bot.mjs plays to their end and shot.mjs photographs),
                      jazz/ (the path traced rooms of the jazz bar, see its README.md),
                      music/ (check.mjs plays the music for real in a headless Chrome: every screen's player, or every tape of the deck)
```

The notes repository provides, at its root:

```
subjects.json         subjects: id, display name, exam rules, optional "weeks", "week_pdfs" and "color"
site.json             optional settings of the site (merged over the defaults of config.py)
<subject>/            course.tex, cheatsheet.tex, week/NN.tex (chapters), extra PDFs...
<subject>/quiz/       optional: the course's quiz, one JSON file per chapter (see "The quizzes")
dist/                 build output (git-ignored): PDFs, previews, index.html, search.json
```

In the rest of this guide, `site/` and `shared/` are `notes_engine/site/` and `notes_engine/shared/`.

### How the engine and a notes repository fit

- **The build on GitHub** (`pages.yml`) keeps two things between runs, in GitHub's cache: LaTeX
  itself (one archive of the files its packages install; change `LATEX_PACKAGES` and it is
  installed again) and what LaTeX made for each document (`--cache .latex-cache`), so a push
  compiles only the documents whose sources changed. The daily build ignores the second one and
  compiles everything. Locally, neither option is on.
- **LaTeX styles**: `latexmk` runs with `TEXINPUTS` set to `notes_engine/shared/` and to `dist/.tex/`, so
  `\usepackage{course}` / `\usepackage{cheatsheet}` work in any subject without a path. The
  footer's repository link comes from `site.json` -> `repo`: the build writes
  `dist/.tex/notes-site.tex` (`\notesrepourl`, `\notesrepolabel`), which the styles read; no
  `repo`, no link.
- **Page texts**: `{{title}}`, `{{subtitle}}` and `{{short}}` in `template.html` come from
  `site.json`; scripts read the short name from `<html data-short>` (the amp's logo, `metal.js`).
- **The music**: the audio files live in the `notes-musics` repository (one folder per screen),
  served by GitHub Pages; nothing is copied into `dist/`. A player names a track by its path
  there (`"jazz/just-one-more-drink.mp3"`), and `preloadTrack()` (`screens.js`) prefixes it with
  the `music` setting, written in `<html data-music>`. Add the file to notes-musics first (see its
  README), then name it here: the tests check that notes-musics has every path committed (they
  read it next to the engine, ../notes-musics).
- **Versioning**: a notes repository pins a tag of the engine (`pip install` of that tag and
  `uses: .../pages.yml@tag`, both). Change the contract (a new setting, a
  renamed file) in a new tag, never silently.

## Build and preview locally

```bash
python -m notes_engine --root ../notes_ba5                 # compile everything, then the index page
python -m notes_engine --root ../notes_ba5 compsec swent   # only some subjects (then the index page)
python -m notes_engine --root ../notes_ba5 --index-only    # only the index page, from the PDFs already in dist/
python -m http.server 8765 --directory dist   # then open http://localhost:8765/
```

- **Windows**: prefix the build with `PYTHONIOENCODING=utf-8`, or the console cannot print ✔ / →.
- **Music not yet pushed to notes-musics**: serve it and build with `NOTES_MUSIC`, which overrides
  the `music` setting: `python tools/serve.py 8766 ../notes-musics`, then
  `NOTES_MUSIC=http://localhost:8766/ python -m notes_engine --root ../notes_ba5 --index-only`
  (`tools/serve.py` answers this computer only, and byte ranges, as GitHub Pages does, so that a track can be wound;
  `python -m http.server` cannot, and a wound track would start over).
- **Optional tools**: `pdftoppm` and `pdftotext` (poppler) make the thumbnails; without them the
  page shows names only. `pdftotext` also extracts the text of every PDF (cached next to it,
  `<name>.pdf.txt`) into `dist/search.json`, so the search field finds words inside the
  documents; without it the search looks at the names only. `node` checks the page's JavaScript
  syntax at every build and points to the faulty `site/js` file and line. Every build also warns
  about JavaScript too new for older phone browsers (see "Phones and older browsers" below), node
  or not.
- **Never edit `dist/`**: it is regenerated by every build.

### Remaking the closing bartender

His layers in `site/img/bartender/` come from `tools/bartender/source.webp`. To remake them (new
photo, new cut, new props), serve the repository root and open the tool:

```bash
python -m http.server 8777
```

then `http://localhost:8777/tools/bartender/`: it shows the layers stacked on red (any leftover
background shows) with a link to save each one into `site/img/bartender/`. The outlines of the cut
(head, forearm, protected skin) are in `cut.js`, in photo pixels; the counter and the bell, drawn
for the WebGL relief renderer (`relief.js`) and lit like the photo, are in `props.js`.

### The duel

The game is `tools/sakura/duel/fight/`, put in one page by `python site.py` (run it after any change there;
Pillow) as `notes_engine/site/duel/`, which is never edited by hand. Its files, in the order they are joined:

| File | What it holds |
|---|---|
| `page.js` `base.js` | what the page tells the site; the canvas and its one way of drawing a picture, the wind, the sounds (from the living sakura screen). `boot.js`, last of all, starts the loop |
| `effects.js` | light, smoke, sparks, stones (one sheet of sprites, one draw call) and the pass over the whole picture: glow, shock waves that bend it, colours parting, the images in two tones of a great blow |
| `body.js` | a fighter: his pieces on their bones, hair and cloth on springs, one draw call |
| `pose.js` | what a pose is (angles in degrees, 0 towards the opponent) and how an animation goes from one to the next; `chain.js`: Kage's chain; `postures.js`: what all of them share (walk, run, jumps, falls...), and `forms`: a fighter whose body changes during the fight (Varvara: one sheet for each size, `scaleOf` in `engine.js`) |
| `ronin.js` `tetsu.js` `kage.js` `goriki.js` `tick.js` `hyoga.js` `utsubo.js` `arnaud.js` `silverine.js` `fuchi.js` `heike.js` `varvara.js` | one fighter each: his stance, his blows (images at 60 a second: `st` before it strikes, `ac` while it does, `rc` after), his skills, his staged moves (`scenes`), and what only he can do (`kit`: its hooks are listed at the top of `engine.js`; no gauge, no new key) |
| `arts.js` | each in his own art: a second drawing of the same pieces (ink, printed manga, lacquer and gold, festival lantern, etching, oil, woodblock, icon..., pixel art for Tick), chosen in the menu (`Look`, remembered as `duel-art`): the light and what flies when he hits |
| `manga.js` | Tetsu in print: ink, bare paper, screentone and one red; the page behind his staged moves, the panels, speed lines. On a page nothing shines |
| `brush.js` | the rōnin in ink: strokes of a brush that stay in the air a moment and dry (the trail of his blade and hems, his cuts, the paper of his scenes) |
| `beam.js` | a beam out of a mouth: how it gathers, aims, is drawn, what it touches |
| `marks.js` | what stays a while: crystals of frost on a body (three and he is ice), things standing on the ground (`stand_`: ice, plants) |
| `engine.js` | the rules: blows, guard (stepping back holds it), parry, perfect dodge, combos, shots, traps, the computer's play |
| `scenes.js` | the staged moves: the camera, the backdrops, the beats on which a key hits harder; the throw, the flurry after a perfect dodge, the final blow |
| `sheets.js` | the HTML of the menus: choosing, the places, Moves, Keys, Pause, the result |
| `hud.js` | what is on the screen around the fight: bars, words, the count of blows (`window.UI`, what the rules say to the screen) |
| `input.js` | keyboard (each key can be changed, menu `Keys`, remembered), gamepad, touch, and `read()`, which turns them into commands |
| `menus.js` | choosing a fighter, his moves, one's keys, the pause; what the opponent does in training |
| `arenas.js` | where they fight: the sakura's night, the frozen strait, the lost garden, the deep pool, the drowned banquet, the bridge (their pictures: `../arenas/`), loaded when they are wanted; the snow, petals and fireflies in the air. A fighter's home is his `place` |
| `backdrops.js` | the sky and its moon, the paper of the final blow, the backdrops of the staged moves |
| `view.js` | the camera and the picture, plane by plane; fewer points when the computer is slow (`keepUp`) |
| `main.js` | the fight's course (rounds, time, results), the fighters' pictures, what the page calls |

A new fighter is a drawing in `anime/` (its README), then a file in `fight/`: `site.py` takes every fighter
who has both. `ART=1` before any of these tools shows the fighters in their own art. The files share one scope (check that a new top-level name is free) and are formatted by
prettier (`--print-width 140 --arrow-parens avoid --trailing-comma none`). Check a change without playing, each tool in a Chrome of its own (two at a time:
the others wait for their turn, `studies/cdp.mjs`):

```bash
cd tools/sakura/duel
node rules.mjs                                        # the rules through the real keys, without a browser (bare.mjs), in a minute: every fighter, then
                                                      # kits (what only one can do), edge (the wrong moment), rest; one: node rules.mjs edge; CHROME=1: in a real one
node sim.mjs 0/2 4 1 ; node sim.mjs 1/2 4 1           # the computer against itself, every pair: who wins, errors (ONLY=goriki DMG=1: his pairs, blow by blow)
node tour.mjs o/t desk ; node tour.mjs o/t up          # every screen of the interface (desk, phone lying or upright), on one sheet
node menus.mjs ; node menus.mjs fit mouse ; node menus.mjs sizes phone   # the menus: keys, gamepad, slow pictures; every window; contrast and size of what is read
node match.mjs o/m ronin tetsu 20                     # a fight in real time, with pictures and the time of an image
CELL=230 COLS=8 node strip.mjs o/s.jpg kage tetsu M@2-20/3     # a blow or a posture, image by image
PRESS=1 node scene.mjs o/s.jpg goriki ronin super 0-420/15   # a staged move, as it is seen
node blow.mjs o/b.jpg H ronin tetsu                   # a blow as it lands, one line for each fighter
A=hyoga B=utsubo node place.mjs o/p.jpg garden mid    # an arena with two fighters in it (W=390 H=844: a phone held upright)
```

### Trying the screens at any time

The night screens follow the clock. Force one with the URL (`?night=`, the old name, still works):

| URL | Screen |
|---|---|
| `?screen=0` | the day, whatever the time |
| `?screen=1` | the first scheduled screen (the jazz bar) |
| `?screen=evening` / `?screen=closing` | jazz bar / bar closing (the bartender comes ~9 s in, once the sign is dark) |
| `?screen=metal` | metal show (does not end by itself when forced: the song plays on and on) |
| `?screen=epic` | epic finale (until a code leaves it, e.g. `kamelot` again) |
| `?screen=calm` | calm night (no dawn when forced outside 04:45 – 05:30) |
| `?screen=christmas` / `?screen=christmas-night` | Christmas day / Christmas night |
| `?screen=halloween` / `?screen=halloween-night` | Halloween day / Halloween night |
| `?screen=sakura` / `?screen=sakura-night` | Sakura day / Sakura night (add `&skhour=17.5` to show the light of any hour) |

Easter eggs: 20 clicks on 🔥 within a minute (metal show), the Konami code ↑↑↓↓←→←→BA, the word
codes (below), a random surprise banner on some visits, and on both Christmas screens (day and night) a small golden sax hidden among the tree ornaments that
opens the jazz bar (exactly as `armstrong` does). A red guitar standing behind the green gift
under the tree starts the metal show (then Christmas comes back), and a firefly jar swinging under
the garland opens the calm night (exactly as `peace` does). The Christmas snowman can be teased: his eyes
follow the pointer; a click knocks his hat off; his carrot nose can be dragged away (put back on
him he plants it again, dropped elsewhere he casts a fishing rod and reels it back); a click on
his body tickles him (it calms him down), a press held on it melts him into a puddle; his coal
buttons are a xylophone (eight notes and he dances, the start of Jingle Bells and he sings on).
The third tease (hat, nose, melting him flat) makes him bend down, scoop snow from his belly, pack
a snowball and throw it in our face: it grows until it fills the window and splashes, then lumps
of snow, blinks, frost and a slow pointer (about 15 s). His fifth, lowest button plays
Megalovania, one note per click (his eye glows blue); the 22nd click plays the whole song
(`snowman/megalovania.mp3`) and starts a fight in the style of the old pixel RPG duels: the page
goes black around him and the fight lands with a quake (a run of jolts and thuds, another when the
attacks begin); he rises, bigger, floating, his bottom out of the window, before a column of blue
fire, and a blue flame rises from his glowing eye; the battle box takes the place of the courses
and the pointer becomes a red heart (exactly where the pointer is, never slowed; or moved by the
arrow keys) dodging bones and skull blasters, non-stop, faster and faster, before dioramas of cut
paper that change during the fight; a hit shakes the screen. Escape, game over or the end of the
song end it.
Halloween can be played with too: the candles on the search bar (a click blows one out or lights
it), the pumpkin pile (a click carves one, the next lights it, the next makes it laugh;
all of them lit and the castle answers), the bats (a click catches one), the spider (its web gives
under the pointer; a click sends it into the corner; three in a row and it spits its web in our face,
webs everywhere and the pointer stuck in them; the top right web and the strands across stay, letting clicks through, until the page is reloaded or they are cut by dragging across them) and the ghosts (a click and one rushes at us, dissolving); two
castle windows open now and then on a knight and a saxophonist (clicked open, they lead to the epic
finale and the jazz bar, as `kamelot` and `armstrong` do), the castle's tiny gargoyles light red eyes when clicked, and a firefly
jar half buried by the dead tree opens the calm night (as `peace` does); a werewolf walks the far hill
on the left and howls at the moon at night, a witch crosses the sky on her broom, a vampire passes behind the castle's great window, and a zombie
screamer jumps out of the top left corner, rarely (typing `candy` on Halloween shows it at once).
The sakura screens (March 15 – April 10, or `kojiro`) can be played with as well: petals fall from
the great tree and drift with the wind, pushed and swirled by the pointer; a click catches one.
A click on the tree shakes it and a gust takes a handful of petals; shaken six times within
eight seconds, it lets go of a storm of petals blown at us, clinging to the glass until
they cover the view, then sliding down.
The near ground lives: the boughs sway, the blossoms tremble, the grass bends, the sheet beats in the
wind. A click on the samurai and he moves, another action each time (`SK_MOVES`): an iai, the draw
and cut in one move (a white crescent cuts the air and the petals it crosses in two), a combo, a
leaping cut, a dash, a guard. Teased three times within 30 s, he turns to face us
and challenges us (`skProvoked()`): a fighting game opens over the page (`skduel.js`), twelve fighters to
choose from, each with his own way of fighting (the rōnin's sword, Tetsu's fists, Kage's sickle and chain,
Goriki's giant club, Tick, a dandy out of an old pocket game, Hyōga, a penguin ferryman whose cold turns to ice,
Utsubo, a carnivorous plant with a whip, Arnaud, a musketeer who wins by the distance, Silverine, a silver fork who keeps
who she spears, Fuchi, a kappa and the water of his dish, Heike, a crab in a drowned general's armour whose shell breaks, and
Varvara, a nesting doll who opens and comes out smaller), six arenas, combos, skills, parries, perfect
dodges, supers and final blows, against the computer or in training (reduced motion: no duel). The
wind chime hanging from the tree swings in the wind and rings (a click rings it too). A
shamisen leaning in the bottom left corner plays the music (its bachi; it strikes on the beat,
its strings can be plucked), chosen on sakura flowers in an arc around it, one flower
of its own colour per track (six tracks of Japanese music: three files of notes-musics' `sakura/`, three YouTube videos through `youtube.js`;
`SK_TRACKS` in `skplayer.js`). The sheet of paper by the samurai flies away in the
wind when clicked, and comes back. At night the pink moon opens the calm night (as `peace` does),
and fireflies wander over the valley (a click and they fly off). A sake set by the samurai's paper
pours a drink and opens the jazz bar; the shamisen plucked like mad (ten strings in five seconds)
starts the metal show; the dragon, clicked as it passes, roars and breathes blue fire at us, and the epic finale comes
behind it. Now and then cranes cross the sky, sky lanterns rise at
night, a shooting star falls, and rarely a dragon snakes across, its armoured rings following
its head, in pixel art (`?skvisit=cranes`, `lanterns`, `star` or `dragon` shows one at once; typing `shenron` calls the dragon, on any screen). At night veins of light run up the great tree's wood (`tree-veins.webp`, grown along the bark by `tools/sakura/cut.py`), a little light glows in the wind chime, and a silk lantern hangs beside the courses, lit or put out by a click, swinging in the wind.
The word codes (`yeti`, `boo`, `kojiro`, `armstrong`, `peace`, `kamelot`, `normal`) work on every screen, the shows
included. Each one is typed anywhere but the search field, letter by letter, or typed in the
search field then Enter or the phone keyboard's search key (`onCode()` in `ui.js`, on the form's
submit, since that key often sends no "Enter" keydown; the field is emptied and the keyboard
closes; autocorrect is off in it, or kamelot becomes Camelot). Typed during the metal show or the
epic finale, `yeti`, `armstrong` and `peace` end it first (`leaveShows()` in `epic.js`; the metal
show of the clock gives way until 01:01:51, `skipSlot()` in `screens.js`), while a show that comes
later still wins over their egg.
The shortcuts clicked in the scenes (the Christmas sax and jar, Halloween's knight, saxophonist and
jar) call the codes themselves (`CODES.armstrong()`, `CODES.kamelot()`, `CODES.peace()`), so there
is no button to come back: the code typed again leaves the screen they opened for the normal screen
of the moment (e.g. on a normal day, `boo`, the saxophonist, then `armstrong` shows the day).

- `yeti`: Christmas day or night by the clock, any time of the year. Outside the Christmas
  period, typed on a Christmas screen it goes back to the normal one; typed in a jazz bar opened
  over Christmas, it brings Christmas back.
- `boo`: Halloween day or night by the clock, any time of the year, over Christmas too. Outside
  the Halloween period, typed on a Halloween screen it goes back to the normal one. It drops the
  armstrong, peace and yeti eggs; `yeti` typed after it wins.
- `kojiro`: the sakura screen (day or night by the clock) any time of the year, over Christmas and
  Halloween too. Outside the season, typed on it it goes back to the normal one. It drops the other
  eggs; `yeti` or `boo` typed after it wins.
- `armstrong`: the jazz bar at any time (over Christmas and the calm night too). Typed again in
  the bar it goes back to the normal screen of that moment, by the clock alone: it drops the
  `armstrong`, `yeti` and `boo` eggs and a forced `?screen=`, so it shows the day (or the calm
  night), the bar itself at bar time (21:30 – 01:00), or Christmas / Halloween during their
  periods (`backToClock()` in `armstrong.js`).
- `primo`, `deuxio`, `tertio`, `quarto`: in the open jazz bar only, its room: the counter, the salon,
  the stage, the fireside (`jazzrooms.js`), until the bar closes; without them it is drawn at random.
- `peace`: the calm night at any time, over the day, the jazz bar and Christmas (a later show
  wins, and the calm night comes back after it); `yeti` or `armstrong` typed after it wins. Typed
  again on the calm night it goes back to the normal screen of that moment (on the calm night of
  the clock, it does nothing).
- `kamelot`: the epic finale at any time, over every screen. Typed again in it, it leaves it for
  the normal screen of that moment, by the clock alone, as `armstrong` does from the bar
  (`backToClock()`); the finale has no button for that.
- `normal`: the day at any time, over every screen. It drops every other egg and a forced
  `?screen=`, and keeps the day even when the clock brings a screen; an egg typed or clicked
  after it wins, and typed again it lets the clock decide.

## How the index page is built

`notes_engine/page.py` makes one card per subject from the PDFs in `dist/`, then fills
`site/template.html`:

- `{{css}}`: every file of `manifest.json` → `"css"`, concatenated **in that order**. Later files
  win over earlier ones for rules of the same weight, so the order is part of the design (see
  below). The build writes `inset:` as `top` / `right` / `bottom` / `left` (older browsers).
- `{{js}}`: every file of `manifest.json` → `"js"`, **in that order**, each in **its own**
  `<script>` at the end of `<body>`. They share one scope: a file can use what an earlier file
  defines (`const`, `let`, functions). Code that runs at load can only use what is defined above
  it; code in event handlers runs later and can use anything. A file that fails (a syntax or an
  API the browser lacks) stops alone, with what uses it; `ui.js`, first, always keeps the
  search, the theme and the view switch working.
- `{{head_js}}`: `site/js/head.js`, in `<head>`, applies the saved light/dark theme and view
  before the first paint.

The result is a single self-contained `dist/index.html`: no request for CSS or JS. Only images
(`site/img/`, e.g. the bartender's head) are separate files, copied to `dist/img/`, with the sound
effects (`dist/audio/`) and `dist/search.json`, the text of the PDFs (`notes_engine/search.py`),
fetched by `search.js` the first time the search field is used. The music comes from notes-musics
(see "The music" above).

The cards are sorted by exam (`by_exam()` in `page.py`): the next exam first, then the exams
that have passed, then the subjects without a date, in the order of `subjects.json`. The date is read in
the subject's `"exam"` text, written in English (`"18 January 2027, 15:15 (2 hours)"`); the daily
build moves a card down the day after its exam. A card keeps its colour when it moves.

On a card, the course notes (`course.pdf`) then the cheat sheet (`cheatsheet.pdf`), when the subject
has them, are always visible; the other documents are in the folded sections.

In the Previews view, a document with a row of its own (the course notes, the cheat sheet, the only
document of a section: `li.solo`, set by `page.py`) or with extracts found inside it (`li.found`) takes a whole
row, its thumbnail beside its name, pages, size and date.

### The quizzes

How quizzes work (the question types, choosing weeks / chapters / kinds of exercise, the run
question by question, the score, the sounds) is **quiz-engine**'s, a repository of its own
(`../quiz-engine`, read its AGENTS.md); the questions are the notes repository's
(`<subject>/quiz/*.json`). The engine builds them and shows them:

- **The build** (`notes_engine/quiz.py`, called by `build_index()`, so `--index-only` builds them
  too): every subject with a `quiz/` folder goes through quiz-engine (`build_subject()`), which
  validates it and writes `dist/quiz/<subject>/data.json` (and its images); `write_runtime()`
  writes `dist/quiz/quiz.js` and `quiz.css`. A quiz with a mistake is reported (the file and the
  question) and left out, the rest of the site is built as usual. quiz-engine is read the way a
  notes repository reads the engine: locally, the checkout next to the engine
  (`../quiz-engine`); on GitHub, `pages.yml` fetches it beside the engine (`quiz-ref`, `main` by
  default) and installs it. No tag, nothing to add in the notes repository. If it cannot be
  fetched, the site is published without its quizzes.
- **The button** (`quiz_link()` in `page.py`): on the card of a subject with a quiz, right after
  the course notes and the cheat sheet, a plain link to `#quiz/<subject>` with its number of questions.
- **The view** (`site/js/quizview.js`, `site/css/quiz.css`): the hash says what is shown.
  `#quiz/<subject>` puts `body.quizzing` (the cards and `#empty` hidden; the header, its search
  and theme stay) and opens the quiz in `#quizview` with `QuizEngine.open()`; no hash, the cards
  again, scrolled back to where they were. So the browser's back button, a reload and a link to a
  quiz all work. `quiz.css` and `quiz.js` are loaded on the first open only (`?v=` the build's
  date, `data-v` of `#quizview`): a visit without a quiz costs nothing. The quiz's back arrow
  goes back in the history (or drops the hash when the page was opened on a quiz); typing in the
  search shows the cards.
- **It stays inside the screen**: it is part of the page, not a page of its own, so the screen,
  its scene and its music go on around it, and the quiz takes the screen's colour tokens
  (`--bg --fg --card --line --mut --acc --acc-bg --new --new-bg`): a screen that sets them all
  (as it must) dresses the quiz too. quiz-engine adds nothing to the page's scope but
  `window.QuizEngine`, and builds only `div`s and classes, so the page's element rules
  (`section`, `header`) and the screens' never reach inside it.

- **Dressed for each screen** (`site/css/quizscreens.css`): one block per screen class, through
  the hooks quiz-engine offers (its AGENTS.md, "Hooks for the host's look"): the launch zone's
  colours (`--qz-hero-bg`, `--qz-hero-fg`, `--qz-go-fg`), its decoration layer `.qz-hero-deco`
  and the progress bar. A new screen gets a block there too (the day keeps the accent).

Try one with `?screen=...#quiz/<subject>` (e.g. `?screen=halloween#quiz/swent`).

### The search

The search field finds subjects and documents by name (`ui.js`) and by what the documents say
(`search.js`). How it is built, and why:

- **The text is extracted at build time** (`notes_engine/search.py`, `pdftotext`), not in the browser:
  reading PDFs in the page would need a PDF library and download every PDF. Each PDF's text is
  cached next to it (`<name>.pdf.txt`, remade when the PDF is newer), like the previews, so
  `--index-only` stays fast. It is cleaned once there: ligatures become letters (NFKC), words cut
  at line ends are joined, spaces collapse (a phrase is found across lines), and the dot leaders
  of a table of contents become one "…".
- **`dist/search.json` is a file of its own**, not inlined in `index.html` (about 0.5 MB, 150 kB
  gzipped): it is fetched only the first time the field is focused or typed in, so a visit without
  a search costs nothing more. Its keys are the documents' links (`<subject>/<path>.pdf`), the
  `href` of each `a.doc`, so the page needs no other id. Pages are kept apart: an extract can say
  its page and link to it (`#page=N`, followed by the browsers' PDF viewers).
- **`ui.js` keeps the search by name** and calls the text search through one hook,
  `searchInside` (null until `search.js` has its text): `ui.js` is the file that always runs, so
  if `search.js` fails, or `search.json` is missing (no `pdftotext`, offline), the search by name
  still works. The text search is only asked about documents whose name does not match.
- **Matching** (`search.js`): words match from the start of a word of the text, ignoring accents
  and case, except that a word typed with a capital keeps its case (smart case: `MAC` is the
  acronym, `mac` also finds "machine"); `"quoted words"` are one phrase; one-letter words are left
  out. The text is folded once when loaded (accents removed character by character, so a position
  in the folded text is a position in the original, which the extracts show), and the query is
  parsed once per change, not once per document: a search over all the PDFs takes a few
  milliseconds, even on a slow phone.
- **Extracts** are built as DOM nodes (never `innerHTML`: the text comes from the PDFs), three per
  document (the pages holding every word, then the most matches, shown in page order), and the
  other pages only when their button is clicked.

### JS files, in load order

| File | What it does |
|---|---|
| `ui.js` | light/dark toggle (`root` = `<html>`), Names / Previews switch, search by name (`runSearch()`, with the `searchInside` hook of `search.js`), `onCode()` (the easter egg words, typed on the page or in the search field then Enter); `secretFound()`, a no-op until `secrets.js` |
| `secrets.js` | the secrets found: `SECRETS` (every easter egg, in groups: the screens, the codes typed, the shortcuts in the scenes, the snowman's games...), `secretFound(id)` (called where each one happens; remembered in localStorage, `secrets`, on this browser only, with a "New secret found" note at the top right), the red tab in the top right corner of every screen that pulls out a parchment with the count and unrolls the list of the secrets found; a screen counts when it comes by the clock, a code or a shortcut, not by `?screen=` |
| `search.js` | search inside the documents (see "The search" above): `search.json` fetched on the first use of the field, `searchFind()` (the `searchInside` hook of `ui.js`), the extracts under each document found, each a link to its page, and the button for the other pages |
| `quizview.js` | the quiz view (see "The quizzes" above): `#quiz/<subject>` hides the cards (`body.quizzing`) and opens quiz-engine's quiz in `#quizview`, its files loaded on the first open; the back arrow, the browser's back button and a search bring the cards back |
| `flames.js` | 🔥 flame mode, `setFire`, `crowded()` (anti pile-up helper), the 20-click easter egg |
| `surprise.js` | random surprise banner |
| `blackhole.js` | `createBlackHole()`: the Konami black hole, ray-traced in WebGL (light bent by gravity, disk with Doppler beaming, lensed stars), on two canvases so the page falls between its sky and its disk |
| `supernova.js` | `createSupernova()`: the multi-stage supernova that ends the Konami black hole (flash, shock wave, ejecta, nebula, pulsar), one WebGL canvas over the page |
| `konami.js` | Konami code: black hole (CSS drawing as a fallback without WebGL) swallowing the page letter by letter, then its boxes and the music player (the Christmas garland, jar, sax and guitar fade out, `konami.css`; they stay hidden during the party theme), until it overheats, implodes and explodes in a supernova; confetti, party theme |
| `screens.js` | **the screen engine**: `SCREENS`, `SCHEDULE`, `OVERRIDES`, `everySecond`, `applyScreen()`; `screenTrack()` / `preloadTrack()` / `dropTrack()` for the screens' music; `musicButtons`, the play / pause buttons the space bar clicks |
| `youtube.js` | YouTube's official player (its iframe API, loaded the first time a video is asked for): ONE player for all the music, given another video when the track changes, and a second one, muted, for the video of an audio file while it is watched (`ytClip()`). `ytPlay()` / `ytPause()` / `ytSound()` / `ytSeek()`, `ytOf(id)` (the player that has a video), `ytTrack()`, a video as a screen's track (what a player uses of an `<audio>`), and `musicTrack()`, a track of a list from a video (`id`) or a file (`file`). A player nobody sees never gets through its ads: whenever YouTube needs the visitor (an ad, a tap for the sound: `.ytask`) it is in sight and takes the clicks, on the stage, on a television, or in a card above the player of the corner. A `ytstate` event tells each change |
| `jazz.js` | jazz bar screens (`evening`, `closing`): smoke, notes, turntable playing `JAZZ_TRACKS` one after the other (`jazz/`: noir jazz and electro swing, and two electro swing videos from YouTube, through `musicTrack()`; also the cassette deck's Jazz band), the other records in their sleeves fanned out behind it (`#jsleeves`, the next in front; a click on one puts it on, as on the Christmas turntable), each record with a label colour of its own (`disc`), neon sign going out |
| `jazzrooms.js` | the rooms of the jazz bar (`evening` only): one of four pictures behind the page (`img/jazz/`: the counter, the salon, the stage, the fireside; a `-phone` cut for upright screens), drawn at random each time the bar opens; the `primo`, `deuxio`, `tertio`, `quarto` codes, one per room |
| `closing.js` | closing time: the life-size bartender behind his bar (photo layers from `img/bartender/`: head nodding, forearm tapping the desk bell, chest breathing), swinging lamp, desk bell "ding" (Web Audio), typed speech, chalkboard with countdown, "Good night" |
| `fx.js` | the effects canvas of every screen: `fxLayers` (by `<body>` class), `blob()`, the animation loop |
| `christmas.js` | Christmas screens: date override and `yeti` code; the helpers the other Christmas files share (`seeded()`, `f1()`, `XMAS_LIGHTS`, `xmasStill()`) |
| `xgarland.js` | the garland across the top (`buildGarland()`, rebuilt to the page width): fir swags, ribbon, cones, bows, fairy lights and glass baubles reflecting them |
| `xtree.js` | the tree and its gifts, drawn in volume (`buildTree()`, `giftBox()`), with the shared `bow3d` and `giftTag`; the tree's lights listed for the night (`treeLights`) |
| `xscene.js` | the winter scene's layers (`#xscene`, `#xtree`, `#xtree-front`), the mountains and their chalet lights, the moon, the snowman's drawing (his hat, nose, eyes, buttons, brows, steam, sweat, puddle, belly hollow, blue eye and two halves bending at the waist as parts of their own) |
| `xlights.js` | the night lights canvases: the tree's lights playing patterns and the garland's halos (`paintGarlandGlow`), one loop on the Christmas night only |
| `xsky.js` | the snow on the effects canvas, Santa's sleigh crossing the night sky |
| `xshortcuts.js` | the hidden sax (the `armstrong` code) and guitar (the metal show; it draws the gifts in front of it again over itself, to stand behind them while staying clickable), the firefly jar swinging under the garland (the `peace` code; a pendulum pushed by the wind, the mouse and scrolling, asleep once settled) |
| `xswitch.js` | **last of the Christmas drawing files**: turns the garland, the scene and the shortcuts on and off with `body.christmas` |
| `xmusic.js` | the Christmas turntable (`setCarols()`, with the Christmas screens) playing `XMAS_TRACKS` one after the other (Christmas songs of notes-musics' `christmas/`, and two YouTube videos, a Harry Potter Christmas playlist and Lofi Girl's Christmas mix, `XMAS_YT`, the last, through `musicTrack()`; also the cassette deck's Christmas band), each record with a label colour of its own (`disc`); the other records in their sleeves fanned out behind it like the jazz bar's (`#xsleeves`, the next in front; a click on one puts it on), `XMAS_FAN` of them in sight, the fan scrolling through the others (the candy-cane key `.xmore` at its end, the mouse wheel or a swipe over it) |
| `stuckpointer.js` | `stuckPointer()`: after something in the face (the snowman's snowball, the spider's web), a stuck pointer drags slowly behind the real one for a while, and a sheet passes the clicks to what is under it |
| `snowman.js` | the Christmas snowman's games (drawn in `xscene.js`): his parts, the helpers and Web Audio sounds the games share (`smTone()`, `smNoise()`, also used by the fight), eyes following the pointer, his temper (each tease makes him crosser, the third one brings the snowball), all reset when Christmas ends |
| `smhatnose.js` | his hat knocked off, his nose dragged away and put back by him (by hand, or with a fishing rod drawn over the page: back cast, line and float, ripple, reel) |
| `smmelt.js` | his body: tickling, melting under a press held on him (sweat, drips, puddle), freezing back |
| `smxylo.js` | his buttons: the xylophone and dances, the fifth button's Megalovania (Web Audio notes, then `snowman/megalovania.mp3` at the 22nd click, with the fight of `sansfight.js` for as long as it plays, the Christmas turntable hushed meanwhile) |
| `smball.js` | the snowball drawn once: snow particles (crumbs, spray), canvas bitmaps of the ball, its lumps and its splash |
| `smthrow.js` | the snowball scooped from his belly (his top half bends at the waist), packed and thrown at our eyes (bitmaps growing to fill the window), the splash and its spray, lumps of snow, blinks, the blurred view, the frost (`img/frost.png`) and the frozen, slow pointer (`stuckPointer()`, an icy one) |
| `sansscenes.js` | the fight's backgrounds: dioramas (`SF_SCENES`: snowy forest, golden hall, ice cavern, aurora), layers of cut paper drawn once on canvases (shadow, lit edge), slid by the heart's place (parallax), with a few living things (snow, light shafts, sparks, the aurora); `sfSceneDraw()` |
| `sansfight.js` | the fight that comes with the snowman's Megalovania (`sfStart()` / `sfEnd()`, called by `smxylo.js`): its state (`SF`), the scene over the page and black around him (`#xdark`), the battle box and stats (`#xfight`), the pixel heart's drawing, one opening line, the dioramas behind it (`sansscenes.js`, one every 22 s); reduced motion: no fight |
| `sfattacks.js` | the attacks without end (`SF_PATTERNS`): bones, blue bones, bone waves, bone rain, sine waves of bones, a turning propeller of bones, bouncing bone snowflakes, eruptions after red warnings, closing rings, skull blasters, crossing blasters |
| `sfhits.js` | the patterns one after another, faster and more overlapping as it goes; the heart's HP, hits (a crunch, the screen shaking, the box flashing red), game over, and what touches the heart |
| `sfframe.js` | every frame of the fight: the heart exactly at the pointer (or moved by the arrow keys, then left there until the mouse moves), the objects, the shake; the drawing on a full-window canvas (bones turn, are outlined, glow when blue, leave trails; the skull blasters) |
| `sfflame.js` | the flame rising from his eye (WebGL, a volume of noise ray-marched, following his gaze); `sfShader()` sets up both of the fight's shaders, this one and the blue fire's |
| `sfrise.js` | the quakes the fight lands with (`SF_QUAKE_IN` as the dark falls, `SF_QUAKE_GO` when the attacks begin: jolts of the box, the diorama and him, with low thuds), the snowman rising (`sfRise()`: grown from high on him so his bottom leaves the window, floating) before a column of blue fire (`sfAura`, a WebGL fire shader on a canvas inside him, behind his drawing, flaring with the quakes; glowing sprites without WebGL) |
| `halloween.js` | Halloween screens: date override and `boo` code, the two layers (`#hwscene` behind the page, `#hwfront` above it), the parts registry (`hwPart()`: each file below adds `{on, off, night}`), lightning, the shared Web Audio sounds (`hwAudioCtx()`, `hwNoise()`), `hwSay()` speech bubbles |
| `hwcastle.js` | Dracula's castle, SVG built once (`HW_CASTLE`), with its gargoyle statues (`HW_GARGOYLES`, `img/gargoyle.png`) and its two shuttered windows (`HW_PORTALS`): spires with crockets and pinnacles, flat towers with machicolations and bartizans, string courses and their shadows, gargoyles, lancet windows with hoods and tracery, the rose window and the great window (a vampire passing), flying buttresses, the curtain wall with its spikes and portcullis |
| `hwcastlelife.js` | what lives on the castle (`HW_CASTLE_LIFE`, drawn with it): two banners rippling on poles, a chimney's smoke in puffs, three crows circling the keep's spire (CSS) |
| `hwhills.js` | what stands on the hills (`hwHillLife()`, in the near plane): a hand rising from the earth, a scarecrow with a pumpkin head and a crow, an open grave and its shovel, a swinging lantern, a signpost, a crypt glowing green, will-o'-wisps (night) |
| `hwscene.js` | Halloween backdrop, SVG built once in four planes (`hwLayers`: far, mid, near, tree; `hwDepth`, where each one is slid; `hwFit()`, where a point of the scene is on the screen; `hwCastleAt()`, where a point of the castle is in the scene): stars (night), a giant moon risen behind the ridges (`HW_BIGMOON`: pale by day, the warm full moon at night), ridges, the castle on its crag, a haze, graveyard hills, tombstones, iron fence, dead tree, mist |
| `hwsecrets.js` | what can be clicked in the scene, through invisible buttons laid over it where no card covers it: two castle windows whose shutters open now and then on a knight (the `kamelot` code) and a saxophonist (`armstrong`), the tiny gargoyle statues (red eyes), the firefly jar half buried by the tree (`peace`) |
| `hwcandles.js` | four candles in SVG, three on the right end of the search bar and one on Previews, their wax run over them: layered flickering flames, light through the wax, a warm light on the page; they melt for real (height remembered, `hw-candles`), blown out / lit by a click |
| `hwcritters.js` | on the effects canvas: the bats (wandering, fleeing the pointer), the autumn leaves, the bat hunt, `hwBatBurst()` |
| `hwpumpkins.js` | the pumpkin pile spilling out of the bottom right corner, and its game: carve, light, laugh; all lit wakes the castle |
| `hwspider.js` | the cobweb filling the top left corner (a mesh of points and threads, Verlet: it sags, breathes, gives under the pointer) and its big spider, sent into the corner by a click; poked three times within 20 s, it puffs up, shaking, and spits its web (`hwWebShot()`) |
| `hwwebshot.js` | the spider's web in our face: an orb web (a bitmap drawn once) flying at us, growing until it covers the window, a wet slap, clinging, then sagging and thinning away; webs left everywhere (corners, strands, dew: `hwMessShape()`, `hwWebMess()`); the pointer caught in them (`stuckPointer()`) for 12 s |
| `hwwebleft.js` | the webs the spit leaves for good: the top right fan and the strands across, on a click-through canvas drawn only when they change, until the page is reloaded; pressed and dragged across (a finger on a phone), a strand snaps and its halves swing down and fade, the fan tears off and falls (`hwWebsLeave()`, `hwWebsGone()`) |
| `hwwolf.js` | the werewolf walking the far hill on the left now and then, never behind the courses (a photo cut into layers at its joints, `img/werewolf/`, by `tools/werewolf/cut.py`; walk cycle in CSS), straightening up to howl at the moon at night (Web Audio howl through the hills, a second wolf answering) |
| `hwwitch.js` | a witch on her broom crossing the sky now and then, day and night, behind the courses (a silhouette outlined by the light, cape and hair fluttering, her cat on the broom), riding the wind, a trail of twinkling sparkles behind her on a canvas of their own |
| `hwghostgl.js` | the ghosts' rendering: a body built as a distance field on a 14-point skeleton (tapered limbs, a robe falling to a ragged, rippling, folded hem, hair or hood), ray-marched in WebGL as glowing mist (3D noise, brighter at its edges and from above, a halo, dark eye and mouth hollows, the monk's lantern as a warm light), materialising in patches; `hwSpectreDraw()`, `hwSpectreProject()` |
| `hwghosts.js` | the ghosts, one every 25 to 50 s, in turn: a lady in white, a monk with a lantern, a shrouded one (`HW_POSES`). They move in 3D, across and in depth (behind the courses when far, in front when near), drawn by damped springs from place to place, lingering; the body turns in 3D towards where it goes and, at rest, to look at us (the head first); the skeleton breathes, floats, leans into the motion, its hem and hair trail, the lantern swings as a pendulum; ectoplasm wisps rise from them on the effects canvas; a click and it rushes at us, dissolving |
| `hwscream.js` | the rare zombie screamer (`img/screamer.webp`, a Web Audio zombie scream, `hwScream()`, the `candy` code) |
| `hwmusic.js` | Halloween music: `HW_TRACKS` (each with the colour of its soup, and its icon and label colour for the day's cassette deck, which plays them too), play / pause / sound; the other tracks as potion flasks on a plank beside the cocotte (`hwShelf`), a click pours one in (the flask flies over the pot and is shaken, uncorks and tips, the lid lifts, the potion runs in, the empty flask is thrown in too, the soup takes its colour in a puff of steam and a cloud of smoke of that colour rises shaped like a skull, a bat, a jack-o'-lantern or a ghost, that track plays, the flask comes back refilled with the one that was playing) |
| `hwcocotte.js` | the player: the enamelled pumpkin cocotte, its soup the colour of the track (`HW_COCOTTE`), the potion flasks (`hwFlaskSvg`, three shapes in turn) and the smoke clouds (`HW_SMOKES`, `hwSmokeSrc()`: an `<img>` whose fraying filters are rendered once) |
| `hwmotion.js` | the scene alive: the planes slid by the pointer and the scroll (parallax, in the effects canvas' loop; the werewolf, the castle's buttons and the jar follow their plane), gusts of wind (`#hwscene.gust`, `hwWind`: the tree bends, the leaves blow across), shooting stars, a light walking from window to window, bats bursting from the keep, the hand rising from the earth |
| `sakura.js` | Sakura screens: date override and `kojiro` code, the two layers (`#skscene` behind the page, `#skfront` above it), the parts registry (`skPart()`: `{on, off, night, resize, light, frame}`), one animation loop for them all, the light of the hour (`skLight()`, `skHour()`, `?skhour=`), the layout, the wind (`skWind`, `skGust()`), the parallax, the Web Audio sounds (`skTone()`, `skNoise()`), `skSay()` speech bubbles, the clicks on the scene (`skHit()`, tested on the painted pixels: `skOpaqueAt()`), the teasing (`skTease()`) and the duel hook (`skDuel`) |
| `skscene.js` | the landscape from painted layers: the day's sky (a painting) over the night's (drawn: stars, the pink moon), the far volcano, mist, the valley and its pagoda (its windows lit at night), the valley in three depths (`valley-back`, `valley-peak`, `valley-front`) with the mist between them, the clouds and banks of mist drifting between it and the near ground (gradients slid and faded: compositor only), the left slope, the great tree, the knoll, the samurai, the paper; three groups fitted to the window (`skPlaceGroups()`), the parallax, the tint of the hour (`skTintRGB()`, `#sk-tint`) |
| `skbody.js` | the samurai's body (`skBody`): the 15 parts of the painting (`img/sakura/body.webp`, one sheet), his skeleton (arms and legs reaching where they are told), his cloth on springs, his actions as lists of keys (`ACTIONS`); no drawing here, only where every corner goes |
| `sklive.js` | the near ground alive (`skLive`): tree, knoll, sheet and samurai drawn in one WebGL canvas in place of the still layers, which stay hidden in the page for the clicks and show again when it cannot run (reduced motion, no WebGL, a page opened as a file); trails, dust, sparks and shock waves on a second canvas; `act()`, `shake()`; he stands further right when the courses would hide him (`stand()`); pictures sent to the graphics card one per frame, 60 drawings a second at most, a smaller canvas on slow devices, the still layers on the slowest (`keepUp`) |
| `skplay.js` | what is clicked in the scene: the tree (shaken, petals), the sheet of paper (blown away, back), the moon at night (`peace`) |
| `sksamurai.js` | the samurai clicked: his actions in turn (`SK_MOVES`, played by `skLive.act()`; the still picture only has the iai, `skIai()`), his grumbles, provoked at the third tease (`skProvoked()`, which opens the duel) |
| `skduel.js` | the samurai's duel (`skDuel(onEnd)`): its page, `duel/`, in a frame over the window, loaded only then; the scene behind rests meanwhile (`skDueling`); the page's messages (`ready`, `won`, `leave`, `fail`); taken away with the screen, or when it cannot load. The game itself: `tools/sakura/duel/` (see "The duel") |
| `skpetals.js` | the petals (two canvases, behind and in front of the courses, sharp), the pointer's swirl, `skPetalBurst()`, `skSlash()` (the cut, the petals cut in two), the petals caught, the storm of petals blown at us (`skPetalStorm()`), the fireflies at night |
| `skfurin.js` | the wind chime: swinging in the wind, ringing (a click, or the wind when it swings hard), a little light in its glass at night |
| `sklantern.js` | the silk lantern of the night, hanging on a short chain from the top of the left margin, beside the courses: lit or put out by a click, swinging in the wind (a pendulum) |
| `skplayer.js` | the music: the shamisen in the bottom left corner (its bachi plays and pauses, strikes down then up through the strings on the beat of the track, its strings twang when plucked) and the sakura flowers in an arc around it, one of its own colour per track, from the bottom up, an arc full and the next starts a wider one (`SK_TRACKS`: YouTube videos played through `youtube.js`, or audio files of notes-musics, their `short` (cassette label), `bpm` and flower `color`; also the cassette deck's Sakura band); its hidden play button in `musicButtons` |
| `skdragon.js` | the dragon: the Lake Dragon of Konami's games (sprites ripped by Badbatman3, used with permission; `img/sakura/dragon.png`, cut from `tools/sakura/src/lake-dragon.png`), in pixel art: its head, big and small armoured balls and tail following one another (follow the leader), the balls' two frames alternating, its jaws opening, tinted by the hour |
| `skpassages.js` | the hidden ways to the other screens: the sake set on the knoll (it pours: the jazz bar), the shamisen plucked ten times in five seconds (`skShred()`: the metal show), the dragon clicked (it roars: the epic finale); the fireflies flying off when clicked |
| `skvisitors.js` | what crosses the sky: cranes, sky lanterns, shooting stars (far, on a canvas behind the land), the dragon (near, over it) (`?skvisit=`) |
| `armstrong.js` | `armstrong` code: the jazz bar at any time (after `christmas.js` to win over it, before `metal.js` so the shows still win); typed again, back to the clock's screen |
| `metal.js` | metal show: lightning, chains, fire, silhouettes, guitar amp and song (played 3 times) |
| `epic.js` | epic finale: blue fire, motes, rune circle, the "More epicness ?" medallion and the summoning before the finale (overlay, flash timed to the end of the show, Web Audio whoosh and boom), `leaveEpic()`, `leaveShows()` (a code typed during a show ends it), the `kamelot` code (the finale at any time) |
| `bardscene.js` | `createBardScene()`: the epic finale's bard, a pixel art painting ray-marched in WebGL (distance fields): a knight in armour and a blue surcoat playing the lute against a mossy boulder (gauntlets with fingers, sabatons), a campfire lighting him (traced soft shadows), mirror steel (a second ray), ambient occlusion, flames and sparks, a sky with the moon and firs; two moods (`uMood`: blue arcane fire, or Dragonborn's red fire, starry night and Milky Way, and dragon); `bardProject()` says where a point of the scene shows in the painting; posterised with Bayer dithering at a low resolution; compiled in the background (`ready()`), every ray in one loop so the scene is written out once |
| `bard.js` | the epic finale's music player (`BARD_SONGS`: the Two Steps From Hell mix `epic/two-steps-from-hell-mix.mp3`, then Dragonborn `epic/dragonborn.mp3`, the next when one ends, the choice remembered): the painting of `bardscene.js` in a frame, the title lettered over it in a hand-drawn pixel font (bottom right), the next song's name (a larger 5 x 7 pixel font, solid ink) on an aged parchment drawn in pixels, standing behind the painting's top right corner like the next tape's case behind the cassette deck (a click on it changes the song); a click on the knight plays / pauses (he strums at the song's pace, nods, dozes when paused), on the fire changes the song with a show (he looks at the fire, a flourish plucked in Web Audio, the fire drawn in then bursting in the new colour with a shock wave, the title dissolving pixel by pixel); `preloadEpic()` for the "More epicness ?" click |
| `calm.js` | calm night after the metal show: moon of tonight, hills, mist, dawn, stars, shooting stars, fireflies, night forest sounds (`night/mystical-forest.mp3`, quieter), dawn birds made with Web Audio, firefly jar; the `peace` code (the last override: the calm night at any time; `startPeace()`; the Christmas and Halloween jars call it) |
| `normal.js` | `normal` code: the day at any time, over every screen (the very last override, after `calm.js`); typed again, back to the clock's screen |
| `tapebands.js` | the day's cassette deck's stations (`TAPE_BANDS`): lofi without advertising first (a file of notes-musics and the radios of Hamnava, which publishes their address to embed; never a YouTube `video` there, nor a radio whose terms refuse it, as SomaFM and Music Radio), the lofi of YouTube (`LOFI_BAND`), then the screens' music (jazz: `JAZZ_TRACKS` of `jazz.js`, late night, metal, epic, Christmas: `XMAS_TRACKS` of `xmusic.js`, Halloween: `HW_TRACKS` of `hwmusic.js`, sakura: `SK_TRACKS` of `skplayer.js`, all loaded before), then one Radio station with Radio Impuls and Hit Radio Maroc live. A tape is a YouTube video (`id`), an audio file of notes-musics (`file`) or a live stream (`stream`), with its `icon`, `short`, `name`, `color` and `live`, and `video` (an audio file's YouTube video, shown in step on the deck's monitor; `false` for none). More music goes here |
| `tapes.js` | the day's cassette deck (no screen only): an early-80s hi-fi deck (VU meters, LED counter, piano keys ↺ ◀◀ ▶❚❚ ▶▶ and the station key; `tapeKeyButton()` makes a key, `TAPE_ACTIONS` says what each does, for its copies too) playing the tapes of `TAPE_BANDS`. A YouTube tape is a `youtube.js` player (the station key opens the stage, `stage.js`), an audio file or a live stream an `<audio>`. ↺ plays the tape from its start (`tapeSeek(0)`), the next tape's case behind the deck puts it in (door opens, tape out, new one in, door closes: `swapTape()`); the station key opens the station rack (`taperack.js`; without it, it goes to the next station). Every change fires a `tapechange` event on `#tapedeck`. Never plays by itself, the tape is remembered |
| `videotools.js` | what shows a video, shared by the stage and the screens' televisions: `trackVideo()` (a track's video, "" for none), `followVideo()` (an audio file's muted video following its time), `frameStyle()` (YouTube's player laid over a box; it never moves in the page, it would load again), `notesMargin()`, `pageFullscreen()`, `pointerRest()` |
| `lofilives.js` | every live of Lofi Girl on air, at the head of the YouTube lofi band: read from YouTube's own player when the stage opens (`readLives()`, at most every 5 minutes, no key), those of last time shown at once (localStorage, `lofi-lives`) |
| `stage.js` | the stage (`#stage`), the day's music in big, opened by the deck's station key: the video of the tape, or a disc in its colours turning for music alone, its name and buttons, and the list of the stations and their tapes (`setStage()`). Closed, only the deck is left in its corner, the music goes on |
| `scrvideo.js` | **first of the screens' televisions** (a video on a screen's music player; the order: `scrvideo.js`, `scrvidpic.js`, `scrvidmorph.js`, `scrvidfull.js`, then one adapter per screen): `svScreen()` makes a player's television from its adapter's fields (listed in the file's header: `look`, `el`, `track()`, `media()`, `playing()` / `play()` / `pause()` / `next()`, `parts()`, `spot()`, `label`, and the static HTML of its medallion, cabinet, ornaments, turn-on effect, effects and plate), its keys (`SV_KEYS`, the deck's glyphs; `SV_ACTIONS`), the CRT look (`svCrt()`, remembered), the helpers the adapters share (`svOn()` a point of the player, `svScatter()` / `svRand()` effects scattered at random, `SV_GLYPH`, `SV_ANTENNAS`). The YouTube `<iframe>` cannot go inside a television (it would load again): a television is two fixed layers around it, `.svback` (the cabinet, z 41, its tube `.svtube`) and `.svfront` (z 43, laid on the tube: snow, CRT look, turn-on effect, plate, keys), the picture between them (z 42). All its HTML is static; the track's name goes in as text only |
| `scrvidpic.js` | the picture: the video's player (`svPlayer()`), an audio file's video following its music (`followVideo()`), the television's size (`svFit()`: the free margin left of the notes, `notesMargin()`) and the tube's box (`svPlace()`), the picture laid over it (`svPut()`, `frameStyle()`: written only when its box changes, written again it would be laid out again and the picture jolt), the medallion on its spot (`svSpot()`), and `svTick()`, four times a second: the medallions coming and going with their tracks, the wait for a picture (`svLoading()`: the medallion's ring turns, the player's label says "Loading the video…", `[data-svload]`; 2 min 30 at most, `VIDEO_WAIT_MS`), the picture or the snow (a picture lost for a moment stays `SV_LOST_MS`), the plate and the play key; `svOpen()` |
| `scrvidmorph.js` | the transformation of a player into its television and back (`svShow()`, `svGrown()`, `svClose()`), timed by `SV_IN` / `SV_OUT` (the looks' animations must fit them): the player's parts going away and coming back (`svAway()`: `[data-svlook].svaway` / `.svreturn`, in individual `scale` / `translate` / `rotate`, not `transform`, which the players use), the cabinet laid out unseen to be measured (`.svpre`), then coming (`.svrise`) or going (`.svdrop`), the layer of effects laid over the corner (`svEffects()`, `.svfx.in` / `.out`); its timers its own (`svLater()`, `svStop()`); at once when the screen goes or with reduced motion |
| `scrvidfull.js` | a television full screen (`svFull()`: the picture filling the window, `pageFullscreen()`), the browser leaving it, the window changing size (`svRelay()`, once per frame), the F key |
| `scrtvxmas.js` | Christmas (`xmusic.js`): a 1950s television in red lacquer and gold, snow on top, holly, golden antennas; a glass bauble on the turntable's corner; the turntable whisked into a whirl of snowflakes, the television coming out of it with a golden shimmer; a white line then a flash; baubles hanging from a fir garland for keys, a gift tag for a plate. Only the Harry Potter playlist and the Lofi mix have a video. Its look: `scrtvxmas.css` |
| `scrtvjazz.js` | the jazz bar (`jazz.js`): a walnut lounge television; a brass knob on the plinth; a red velvet stage curtain closing on the turntable and opening on the television under a spotlight; the tube warming up, amber then sepia; a piano's keys, an Art Deco marquee. Its look: `scrtvjazz.css` |
| `scrtvhw.js` | Halloween (`hwmusic.js`): a haunted television, cobwebs in the frame's corners, a spider hanging from its top, a bat on its antennas; a little jack-o'-lantern with a screen for a face by the cocotte; the cocotte sinking into coloured smoke, bats flying out, the television flickering out of it like a ghost; green snow and a ghost leaping out; tombstones on a mound, a scorched parchment. Its look: `scrtvhw.css` |
| `scrtvsakura.js` | sakura (`skplayer.js`): black lacquer and vermilion, a branch of cherry blossom, falling petals; a hanko seal, 映, on the shamisen's skin; a gust of petals blowing the shamisen away, the television unrolling as a hanging scroll; shoji doors sliding open; cherry blossoms along a lacquered branch, a strip of washi. Its look: `scrtvsakura.css`. The epic finale has no television (its songs have no video): a new one is a pair of files like these, added to `manifest.json` |
| `musichide.js` | phones only: the button in the bottom right corner that tucks the music player of the screen away (`html.mhide`: the players, their sleeves and shelf, their televisions and the YouTube picture fade out, the music plays on; remembered, `mhide`). Its list of what it hides is in `musichide.css`: a new player or television goes there too |
| `start.js` | **last**: first `applyScreen()`, then the every-second clock check |

### CSS files, in cascade order

`base.css` (layout, cards, search, previews) → `quiz.css` (the Quiz button, the page while a quiz is open) → `quizscreens.css` (the quiz dressed for each screen) → `flames.css` → `surprise.css` → `jazz.css` → `jazzrooms.css` (the pictures behind the bar) → `closing.css` →
`metal.css` → `epic.css` → `bard.css` → `christmas.css` → `snowman.css` → `sansfight.css` → `halloween.css` → `hwlife.css` → `hwcreatures.css` → `hwmusic.css` → `sakura.css` → `calm.css` → `tapes.css` → `stage.css` (the stage: the day's music in big) → `scrvideo.css` → `scrtvxmas.css` → `scrtvjazz.css` → `scrtvhw.css` → `scrtvsakura.css` (the screens' televisions: what they share, then each look) → `screens.css` (effects canvas, view transitions) → `musichide.css` (the phones' button hiding the music players) → `secrets.css` (the secrets' tab, parchment and note) → `konami.css`.
The Konami file is last on purpose: during its animation `body.rift .wrap` must win over every
theme's `.wrap` rule.

## Screens

A **screen** is a special look the whole page takes for a while. The engine is in
`site/js/screens.js`; each screen registers itself from its own file:

```js
SCREENS.name = {
  className: "...",   // class put on <body> while it runs (screens may share one)
  subtitle: "...",    // replaces the subtitle: string, function returning one, or null
  transition: "...",  // view transition used to enter it: CSS [data-vt=...]
  normal: true,       // optional: the usual look of its hours, replaced like the day (calm night)
};
SCHEDULE.push([from, to, "name"]);   // clock slot in seconds since midnight (to < from wraps)
OVERRIDES.push(phase => phase);      // event-driven screens (easter eggs), applied in order
everySecond.push(() => { ... });     // work to do every second
```

What happens when the screen changes (`applyScreen()`, called every second by `start.js`):

1. `body[data-phase]` becomes the screen's name (removed during the day).
2. The subtitle changes, and the flame mode is turned off (too heavy on top of a screen).
3. `<body>` classes are toggled: those that end first, then those that start. For each one a
   `CustomEvent` named after the class is sent on `document` (`detail: true / false`).
4. A `phase` event is sent (`detail`: the screen's name, or `null`).
5. All of this happens inside a View Transition (`html[data-vt]` = the screen's `transition`, or
   `day`), except on first load, with reduced motion, or in browsers without the API.

Current screens:

| Screen | Class | When | Files |
|---|---|---|---|
| `evening` | `night` | 21:30 – 00:45, or the `armstrong` code | `jazz.js`, `jazz.css`, `armstrong.js` |
| `closing` | `night` | 00:45 – 01:00 | `jazz.js`, `jazz.css`, `closing.js`, `closing.css` |
| `metal` | `metal` | 01:00:00 – 01:01:51 (the song 3 times), or 20 flame clicks, or the Christmas guitar | `metal.js`, `metal.css` |
| `epic` | `epic` | after a metal show, if "More epicness ?" was clicked, or the `kamelot` code, until a code leaves it | `epic.js`, `epic.css`, `bardscene.js`, `bard.js`, `bard.css` |
| `calm` | `calm` | 01:01:51 – 05:30, unless the epic finale runs (a `normal` screen), or the `peace` code (the Christmas and Halloween jars too) | `calm.js`, `calm.css` |
| `christmas` | `christmas` | Nov 23 – Jan 3, 06:00 – 17:15 (replaces the day) | `christmas.js`, `x*.js`, `christmas.css` |
| `christmas-night` | `christmas` | Nov 23 – Jan 3, 17:15 – 06:00 (replaces the day, the jazz bar and the calm night) | `christmas.js`, `x*.js`, `christmas.css` |
| `halloween` | `halloween` | Oct 25 – Nov 1, 07:00 – 18:00 (replaces the day, the jazz bar and the calm night), or the `boo` code | `halloween.js`, `hw*.js`, `halloween.css`, `hwlife.css`, `hwcreatures.css`, `hwmusic.css` |
| `halloween-night` | `halloween` | Oct 25 – Nov 1, 18:00 – 07:00 | the same |
| `sakura` | `sakura` | Mar 15 – Apr 10, 07:00 – 18:30, the golden hour from 17:30 (replaces the day, the jazz bar and the calm night), or the `kojiro` code | `sakura.js`, `skscene.js`, `sakura.css`, `img/sakura/` |
| `sakura-night` | `sakura` | Mar 15 – Apr 10, 18:30 – 07:00 (the yozakura: night from 18:45, the pink moon until 05:35) | the same |

The Christmas screens depend on the date, so they are an override rather than a `SCHEDULE` slot:
it only rewrites the normal screens (no screen, the calm night: `isNormal()` in `screens.js`) and
the jazz screens, and `christmas.js` is loaded before `metal.js`,
so the metal show (01:00 or easter egg) and the epic finale still take over. A forced `?screen=`
turns it off, except `?screen=christmas` / `?screen=christmas-night` themselves and the `yeti` easter egg.
Halloween works the same way (its override in `halloween.js`, after Christmas', before
`armstrong.js`); its parts each live in a file of their own and register with `hwPart()`.
Sakura too (`sakura.js`, after Halloween's, before `armstrong.js`), its parts registered with
`skPart()`. Its landscape is made of painted layers (`img/sakura/`, cut out of their light
background by `tools/sakura/cut.py`), stacked in depth with mist, a parallax and a tint of the hour
(an SVG colour matrix on each layer, `#sk-tint`); `?skhour=` shows the light of any hour.

### Adding a new screen, step by step

Example: a calm "dawn" screen from 06:00 to 07:00.

1. **`site/js/dawn.js`**: register it, then react to its class event.

   ```js
   // ── Dawn (screen "dawn", body.dawn) ──
   SCREENS.dawn = { className: "dawn", subtitle: "Good morning. Coffee first.", transition: "day" };
   SCHEDULE.push([6 * 3600, 7 * 3600, "dawn"]);

   // Extras that exist only during the screen: create them on, remove them off.
   const sun = document.createElement("div");
   sun.id = "sun";
   const setDawn = on => on ? document.body.append(sun) : sun.remove();
   document.addEventListener("dawn", e => setDawn(e.detail));
   ```

2. **`site/css/dawn.css`**: everything scoped under `body.dawn`, plus its own reduced-motion block.

   ```css
   /* Dawn (body.dawn, 06:00 - 07:00): soft pink sky, sun rising behind the page.
      Every colour token is set: the visitor may be in light or dark mode. */
   body.dawn{--bg:#fff4ee;--fg:#3a2414;--card:#fff;--line:#f0d6c8;--mut:#8a6a5a;--acc:#d9622b;--acc-bg:#ffe6da;--new:#1d7a46;--new-bg:#dcf3e5}
   body.dawn::before{content:"";position:fixed;inset:0;z-index:0;pointer-events:none;background:linear-gradient(#ffd9c7,transparent 60%)}
   body.dawn .wrap{position:relative;z-index:1}
   #sun{position:fixed;left:50%;bottom:-6rem;width:12rem;height:12rem;border-radius:50%;background:#ffcf70;animation:rise-sun 20s ease-out forwards}
   @keyframes rise-sun{to{transform:translateY(-40vh)}}
   /* Reduced motion */
   @media(prefers-reduced-motion:reduce){#sun{animation:none}}
   ```

   For a new view transition, add `[data-vt=dawn]::view-transition-old(root)` / `-new(root)`
   rules and use `transition: "dawn"`.

3. **`site/manifest.json`**: add `js/dawn.js` after `screens.js` and **before** `js/start.js`
   (after `js/fx.js` too if it draws on the effects canvas, step 4: it needs `fxLayers` at load,
   like `calm.js`), and `css/dawn.css` before `css/screens.css`.

4. **Canvas effects** (optional): push layers with `mode` = the screen's class; `fx.js` starts
   the canvas while that class is on. The canvas (`#metalfx`) is over the page; for a sky behind
   the courses, put it behind (`body.dawn #metalfx{z-index:0}`, see `calm.css`).

   ```js
   fxLayers.push({ mode: "dawn", update(dt) {}, draw(ctx) {}, reset() {}, resize() {} });
   ```

5. **Event-driven screens** (optional): instead of `SCHEDULE`, push an override that returns the
   screen's name while it must run (see `metal.js` for an easter egg, `epic.js` for a screen
   queued by a button), then call `applyScreen()` to switch at once.

6. **Normal screens** (optional): a screen that is simply the usual look of its hours, like the
   calm night after the metal show, says `normal: true`. Christmas and the `armstrong` code then
   replace it as they replace the day (`isNormal()` in `screens.js`).

7. Build, open `http://localhost:8765/?screen=dawn`, check the console has no errors, and check
   the switch from and to the day with a mocked clock if the screen is scheduled.

## Good practices

### Code

- **Comment the why**, like the rest of the code: what a block does, why it is done that way.
  Every file starts with a header saying what it is about.
- **Keep files focused**: one theme or screen per CSS file, one feature or screen per JS file.
  Put shared helpers where every user is below them in the manifest.
- **Scope screen CSS under `body.<class>`**, and give each file its own
  `@media(prefers-reduced-motion:reduce)` block for its animations.
- **A screen sets every colour token** (`--bg --fg --card --line --mut --acc --acc-bg --new
  --new-bg`, see `base.css`): the visitor may be in light or dark mode, and a token left out
  keeps that mode's value (e.g. light text on a light background).
- **localStorage can throw** (private mode): always `try { ... } catch (e) {}`.
- **Sound needs a user gesture**: players start muted when there was none, and unmute on the
  first click (see `jazz.js`, `metal.js`); a Web Audio context waits suspended and is resumed
  on the first click (see the dawn birds in `calm.js`). Music is an audio file of notes-musics
  (see "The music"), played with `screenTrack()` (`screens.js`, or loaded ahead with
  `preloadTrack()` when a show is coming), never put in the page, and stopped with `dropTrack()` when its screen ends (the
  day's cassette deck also plays a radio's live stream, `tapes.js`, the same way). YouTube
  videos go through `youtube.js`, one player for the whole site. Never make a YouTube `<iframe>`
  of your own, never load videos ahead, and never leave an ad in a hidden player: YouTube holds it
  back and the music after it never comes.
- **A new easter egg** is a secret: list it in `SECRETS` (`secrets.js`, with its group and name)
  and call `secretFound("its-id")` where it happens; a new screen only needs its entry
  (`screen-<name>`).
- **A new music player** puts its play / pause button in `musicButtons` (`screens.js`): the
  space bar clicks it, on every screen, so the key does whatever a click on it does.

### Phones and older browsers

Phones often run browsers built on an older Chromium (Samsung Internet, makers' browsers, old
Android WebViews). One syntax they do not know makes the browser reject a whole `<script>`: a
`||=` in `ui.js` once left a phone with no search, no theme and no view switch.

- **Write JavaScript for Chromium 73 / Safari 12.1** (2019): no `?.`, `??`, `||=` / `&&=` / `??=`,
  `.at()`, `replaceChildren`, `roundRect`, `replaceAll`, `structuredClone`, private fields...
  Use `a && a.b`, `x = x || y`, `arr[arr.length - 1]`, `el.textContent = ""`. The build lists
  any of them (`TOO_NEW` in `notes_engine/page.py`); add a pattern there for any new API you avoid.
- **Guard optional APIs** (`navigator.userActivation`, `AudioContext`, `startViewTransition`,
  WebGL): test them before use, as the code already does.
- **Touch**: controls are at least 44 px high on touch screens (`pointer:coarse` in `base.css`),
  with no tap delay. Nothing may cover the header controls; fixed widgets go in the corners, and
  phones get room under the last card for them (`screens.css`), and a button to hide them
  (`musichide.js`). A quiz open on a phone drops the subtitle and the Names / Previews switch
  (`quiz.css`).
- **Check a phone-sized window** (375 px wide) after a page change: the search, the theme and
  the Names / Previews switch must work on every screen (`?screen=...`).

### Performance (the page runs heavy effects; keep scrolling smooth)

- Animate **only `transform` and `opacity`**. To animate a glow, put it on a pseudo-element and
  animate its opacity, not `box-shadow`.
- Never use `background-attachment: fixed`: use a `position: fixed` pseudo-element instead
  (`body.<class>::before`).
- Anything spawned on a timer must be capped and must not pile up in background tabs: use
  `crowded(layer, max)` from `flames.js`.
- Draw many moving things on the **effects canvas** (`fx.js`) rather than as DOM elements. The
  canvas is 1x even on high-density screens; pre-render expensive shapes once (see the rune
  circle in `epic.js`) and avoid `shadowBlur` in per-frame drawing.
- Heavy SVG filters (textures, blurs, grain) are fine in an SVG shown as an `<img>`: it is rendered
  once into a bitmap, and animating the `<img>` never re-runs them.
- Inside an inline `<svg>`, an animated element is restyled and redrawn on the main thread on
  every frame, with what lies under it (and any filter on it). A few are fine; dozens (lights
  that twinkle each at its own pace) are not: draw them on a canvas, as the Christmas garland's
  halos (`paintGarlandGlow` in `xlights.js`), and keep blur filters off what animates.
- A photo that moves (the closing bartender) is cut into layers at its joints, all at the photo's
  size so they stack exactly, and only `transform` / `translate` / `scale` animate them. Each moving
  layer reaches under the one that hides its joint (the forearm goes up under the rolled sleeve),
  and the layer behind loses that part, so a move never opens a gap nor shows a ghost.
- **WebGL shaders compile slowly on Windows**: Chrome goes through Direct3D, whose compiler copies
  a function at every call and unrolls loops. A ray-marched scene called from a dozen places (march,
  normal, shadows, reflection...) took 110 s to compile, freezing the page. Call the scene's
  distance function from one loop only (`bardscene.js` traces every ray in one loop), start loops
  at a uniform zero (WebGL 2), share noises instead of calling `noise()` in every branch, compile
  with `KHR_parallel_shader_compile` and draw only once it is ready, and compile once per visit.
- All scripts share one scope: prefix new top-level names if they could clash with another file's.
- Remove a screen's extras (elements, timers, players) when its class turns off.

#

## Workflow

- **Branch** from an up-to-date `main` (`feat/...`, `fix/...`, `refactor/...`), open a PR.
- **Commits**: [Conventional Commits](https://www.conventionalcommits.org/) in English, one
  commit per change, `type(scope): summary`. Types used here: `feat`, `fix`, `style`, `perf`,
  `refactor`, `docs`, `build`, `ci`, `chore`. Scopes: `index` / `site` (the page), `build`,
  or a subject and document (`compsec-week05`, `respsoft-cheatsheet`).
- **Before committing a page change**: `python build.py --index-only` (the JS syntax check must
  say OK), open the page, try the screens concerned with `?screen=...`, check the browser console
  has no errors, and check a phone-sized window.
- Keep `README.md` (for readers) and this file (for contributors) up to date with what changes.
