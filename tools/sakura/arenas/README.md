# The arenas of the duel

Two places besides the sakura: the frozen strait (`ice`) and the lost garden (`garden`). They are models in facets (low poly, a few lamps, a
haze by depth), rendered once here with no graphics card and no library; the game only slides the pictures (`../duel/fight/arenas.js`).

    node render.mjs ice            # every plane of it, o/ice-*.png and o/ice.png (45 s; the garden, 2 min 10)
    Q=1 node render.mjs garden     # a quick look, small
    node render.mjs garden near    # one plane (several can run at the same time)
    python pack.py ice garden      # what the game loads: ../duel/arenas/<arena>/*.webp (Pillow); then, in ../duel, python site.py

| File | What it holds |
|---|---|
| `facets.mjs` | the renderer: triangles, depth, a moon and its shadows, lamps, haze, edges smoothed by drawing larger |
| `shapes.mjs` | what is built: boxes, beams, tubes, stones, snow, icicles, lanterns, firs, cloth |
| `plants.mjs` | what grows: leaves, ferns, bamboo, trunks, vines, pitcher plants, lotus |
| `ground.mjs` | a strip of ground that repeats without a seam |
| `ice.mjs` `garden.mjs` | one arena each: its planes (`back`, `main`, `near`), its lights, its ground |

**The frame**: 1536 wide, the fighters' ground line at 880, as the sakura's. Planes are 2048 wide: `back` hardly moves with the camera, `main`
more, `near` the most. The two fighters stand in the middle third: nothing bright or busy behind them there, what is rich goes on the sides,
above and far. The near plane never comes down in front of a face.

**The sakura's card** in the menu is a picture of the game with nobody in it: in `../duel`, `W=1280 H=720 node place.mjs o/card.jpg sakura empty`,
then made 640 x 360 as `arenas/sakura/card.webp`.
