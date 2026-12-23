# The rooms of the jazz bar

The pictures of `notes_engine/site/img/jazz/` are real 3D scenes, path traced in WebGL 2 (light that
bounces, glass that refracts) and denoised, rendered to still images:

- `core2.glsl` (the path tracer), `lib.glsl` (what the scenes share), one `.glsl` file per scene:
  `bar2` (the counter, with real bottles), `salon`, `scene` (the stage), `feu` (the fireside) are
  the four rooms of the site; `bar` (the first counter), `cave`, `deco`, `piano`, `banquette`,
  `vinyles` and `toit` were proposed and not kept.
- `labels.py` draws the bottles' labels (invented houses) in `labels.png`.
- `render2.mjs` renders `bar2` with `core2.glsl`, `render.mjs` the others with `core.glsl`, in a
  Chrome driven by `cdp.mjs`, which both look for one folder up (`../cdp.mjs`):

      MAXMS=160000 GPU=1 node render2.mjs bar2 bar.png 1920 1200 60

- Each picture is then saved as WebP (quality 84), and a 620 px wide slice of it as `-phone`.
- `page.py`, `pshot.mjs`, `duo.py`, `rooms.mjs`, `rooms2.mjs`: the mock-ups, and the checks of the
  random room, the codes and the closing. Their paths are those of the machine they ran on.
