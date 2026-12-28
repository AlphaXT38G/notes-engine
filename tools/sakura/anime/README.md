# The duel's drawings

The night the samurai's duel is fought in and its twelve fighters, drawn in code (SVG paths): nothing here
is loaded by the site. `ink.js` has the brushes (brush strokes, ribbons, flat tones in two or three steps,
outlines); everything else is made with them. One look for all: ink `#1a1138`, flat tones, the moon's cold
rim on one side and the lanterns' warm light on the other. Tick is the exception, on purpose: the flat
black of a liquid crystal screen, with its own kit.

## The scene

`land.js` (sky, mountains, valley), `pagoda.js`, `trees.js`, `tree.js` (the great cherry tree), `knoll.js`;
`layers.js` lists the pictures and their places.

```bash
node export.mjs --night     # paints them into o/night/ (Chrome); --look: a jpg to judge by eye
python pack.py scene        # -> ../duel/scene/
```

## The fighters

`<fighter>-front34.js` draws one fighter in forty to seventy pieces, cut at his joints, each going well
under its neighbour, so that nothing stretches when he moves. It exports:

- `RIG`: the pieces and the bone each one follows (`pieces`), the joints, the drawing orders (`order`:
  arms in front, behind, raised...), what can be swapped (`swaps`: faces, open or closed hands, feet, what
  he holds), the chains (`chains`: hair, sleeves, belts, moved by the physics of `../duel/fight/body.js`);
- `parts('night')`: the SVG of each piece; `weapon('night')`, if he holds one.

| Fighter | Files | How he is drawn |
|---|---|---|
| The rōnin | `ronin-front34.js` over `samurai-*.js` | flat tones and brush strokes; `samurai-back34.js` and `samurai-side.js` are his other views, not used by the game |
| Tetsu | `tetsu-*.js` | his body is modelled in volume (`tetsu-model.js`), then cut into flat tones (`tetsu-sculpt.js`), his tattoo laid over it |
| Kage | `kage-*.js` | small plates and cloth; her chain is drawn by the game |
| Goriki | `goriki-*.js` | masses of flesh, a mask, an iron club |
| Tick | `tick-*.js` | one ink and gaps, as the segments of an old pocket game; everything he takes out is in `tick-props.js` |
| Hyōga | `hyoga-*.js` | feathers in rows (`hyoga-body.js`), a straw coat, lanterns, a pole that ends in ice; the ice he raises is in his sheet (extras) |
| Utsubo | `utsubo-*.js` | leaves with their veins, a pitcher for a head; her traps, seeds and flowers are extras of her sheet (`utsubo-things.js`) |
| Arnaud | `arnaud-*.js` | slashed leather, lace and a cape in three pieces (`arnaud-cape.js`); his hat, his glove and his open cape are extras |
| Silverine | `silverine-*.js` | goldsmith's work: turned and chased silver that reflects blue windows and candles; her skirt is a table cloth, her great service (cloche, dish) is in `silverine-cloche.js` |
| Fuchi | `fuchi-*.js` | a wet, speckled skin, a ridged shell (`fuchi-shell.js`), water in the dish of his skull |
| Heike | `heike-*.js` | laced armour over a crab; his pincer (`heike-claw.js`) shuts in the game, his shell has three states |
| Varvara | `varvara-*.js` | turned wood and painted lacquer (`varvara-pattern.js`); her skirt is three rings that slide into one another and turn, three pictures each |

```bash
node bodies.mjs [fighter...]   # every piece side by side: o/bodies/ (Tetsu's volumes are kept in o/tetsu/cache: a minute the first time)
python pack.py bodies [fighter...]   # -> ../duel/skins/<fighter>-front34.webp and bodies.json (named: the others' stay as they are)
python ../duel/site.py         # -> the site
```

`<fighter>-shot.mjs` shows him in big, `<fighter>-poses.mjs` in many poses with the game's own bones.
`*-rects.mjs` measures the pieces again: run it after a change of the drawing, before `bodies.mjs`.

## Each in his own art

`<fighter>-art.js` draws the same pieces a second time, in an art that is that fighter's alone: the rōnin in ink, Tetsu as a page
of black and white manga, Kage in black lacquer and gold, Goriki as a lit paper float of the Nebuta festival,
Hyōga in cut ice, Utsubo as a plate of an old botany book, Arnaud in an etching of the seventeenth century, Silverine in a Dutch still
life, Fuchi in an indigo woodblock print, Heike in mother of pearl on black lacquer, Varvara as an icon of gold leaf. Same names, same
rectangles as in `<fighter>-front34.js`, so the game moves both alike and nothing is measured again.

Tick, already an LCD figure, has pixel art: 28 colours, one pixel for ten units of the drawing (`PX`, `tick-art.js`), saved without
loss. The game first paints him small, one point for one pixel, then enlarges that picture with hard edges (`drawPixels` in
`../duel/fight/body.js`), so that his pixels stay square and of one size whatever he does.

```bash
node bodies.mjs <fighter> --art      # must say "same places"
python pack.py bodies <fighter> art  # -> ../duel/skins/<fighter>-front34-art.webp, and into the site at once
```

Each drawing is spread over a few files, `<fighter>-art-*.js`: his pens first (`ronin-art-brush.js`, `tetsu-art-press.js`,
`kage-art-kit.js`, `goriki-art-kit.js`), then his body, his head, his clothes, his weapon. To look at one in big:
`ronin-art-look.mjs`, `goriki-art-look.mjs`, `kage-art-shot.mjs` (and `-heads`, `-poses`), `tetsu-shot.mjs --side=art`.
