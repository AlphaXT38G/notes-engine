# The duel's drawings

The night the samurai's duel is fought in and its five fighters, drawn in code (SVG paths): nothing here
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

```bash
node bodies.mjs [fighter...]   # every piece side by side: o/bodies/ (Tetsu's volumes are kept in o/tetsu/cache: a minute the first time)
python pack.py bodies          # -> ../duel/skins/<fighter>-front34.webp and bodies.json
python ../duel/site.py         # -> the site
```

`<fighter>-shot.mjs` shows him in big, `<fighter>-poses.mjs` in many poses with the game's own bones.
`*-rects.mjs` measures the pieces again: run it after a change of the drawing, before `bodies.mjs`.
