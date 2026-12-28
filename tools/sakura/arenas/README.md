# The arenas of the duel

Five places besides the sakura: the frozen strait (`ice`), the lost garden (`garden`), the deep pool (`pool`), the drowned banquet (`banquet`)
and the bridge at the last lamp (`bridge`). They are models in facets (low poly, a few lamps, a haze by depth), rendered once here with no
graphics card and no library; the game only slides the pictures (`../duel/fight/arenas.js`: a new arena is a line of its `PLACES`).

    node render.mjs ice            # every plane of it, o/ice-*.png and o/ice.png (45 s; the garden, 2 min 10; the banquet, 1 min 50)
    Q=1 node render.mjs garden     # a quick look, small
    node render.mjs garden near    # one plane (several can run at the same time)
    node render.mjs ice ground     # its ground, always apart: pack.py needs it too
    python pack.py ice garden      # what the game loads: ../duel/arenas/<arena>/*.webp (Pillow); then, in ../duel, python site.py

| File | What it holds |
|---|---|
| `facets.mjs` | the renderer: triangles, depth, a moon and its shadows, lamps, haze, edges smoothed by drawing larger |
| `shapes.mjs` | what is built: boxes, beams, tubes, stones, snow, icicles, lanterns, firs, cloth |
| `plants.mjs` | what grows: leaves, ferns, bamboo, trunks, vines, pitcher plants, lotus |
| `sky.mjs` | what is laid flat behind: the night in bands, stars, the moon, clouds and mist, rays of light |
| `water.mjs` | `Wet`, a scene with still water: `mirror()` what stands over it, `skin()` its slivers of light |
| `riverside.mjs` | for the pool: torii, shrine, jizo, rope bridge, boat, mill |
| `manor.mjs` | for the banquet: vaults, windows, curtains, silver, candles, portraits, corals |
| `town.mjs` | for the bridge: timbered houses, church, bridges on arches, barges, lamps, a rider of bronze |
| `ground.mjs` | a strip of ground that repeats without a seam |
| `ice.mjs` `garden.mjs` `pool.mjs` `banquet.mjs` `bridge.mjs` | one arena each: its planes (`back`, `main`, `near`), its lights, its ground |

**The frame**: 1536 wide, the fighters' ground line at 880, as the sakura's. Planes are 2048 wide: `back` hardly moves with the camera, `main`
more, `near` the most. The two fighters stand in the middle third: nothing bright or busy behind them there, what is rich goes on the sides,
above and far. The near plane never comes down in front of a face; it is drawn behind the ground, which hides what it has below y = 842 of its
1152. On the ground, what stands at the back (z > 0) must be lower than 0.36 - 0.4 z metres, or the top of the strip cuts it flat.

**The sakura's card** in the menu is a picture of the game with nobody in it: in `../duel`, `W=1280 H=720 node place.mjs o/card.jpg sakura empty`,
then made 640 x 360 as `arenas/sakura/card.webp`.
