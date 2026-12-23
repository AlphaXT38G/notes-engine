# The painted samurai, cut into parts and animated

Used by the sakura screen (`site/js/skbody.js`, `sklive.js`); the page made here is the study it comes
from. The paintings of `../src` are cut, what each part hid is painted
back from the cloth next to it, and the parts are moved by a skeleton in WebGL.

- `rig.py <src> <out>`: the samurai in 15 parts (about 1 min). `decor.py <site img> <out> <src>`: the
  valley in three depths, the sheet, the grass under it and the things lying on it.
- `sam.js`: bones, two-bone arms and legs, cloth springs, and the actions (`ACT`: lists of keys).
- `play.js`: the scene, camera, trails, hits. `page.html`: the page. `mk.py`: puts all in one file.
- `site.py <site img>`: packs the parts into the site's images; `body.json`, their places, goes into
  `SHEET` of `skbody.js`. `fringe.py`: the pale background left around the tree's blossoms removed.
- On the real site, served: `insite.mjs` (captures), `clicks.mjs` (every click), `perf.mjs` (speed, beside
  the still version's).
- `shot.mjs <out> 'iai|.72' 'jump|.75|{"zoom":1}'`: stills. `live.mjs <w> <h>`: presses every button.

From this folder (needs numpy, Pillow, opencv-contrib-python-headless):

    mkdir parts decor o
    python rig.py ../src parts
    python decor.py ../../../notes_engine/site/img/sakura decor ../src
    python mk.py    # sakura-decoupe.html
    python site.py ../../../notes_engine/site/img/sakura

`../cut.py` makes `valley.webp` and an uncleaned `tree.webp` again in the site's images: `valley.webp` is
only what `decor.py` starts from (delete it afterwards, the site has its three depths), and
`tree.webp` goes through `fringe.py`.
