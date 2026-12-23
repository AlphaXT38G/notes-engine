# The painted samurai, cut into parts and animated

A study, not used by the site yet. The paintings of `../src` are cut, what each part hid is painted
back from the cloth next to it, and the parts are moved by a skeleton in WebGL.

- `rig.py <src> <out>`: the samurai in 15 parts (about 1 min). `decor.py <site img> <out> <src>`: the
  valley in three depths, the sheet, the grass under it and the things lying on it.
- `sam.js`: bones, two-bone arms and legs, cloth springs, and the actions (`ACT`: lists of keys).
- `play.js`: the scene, camera, trails, hits. `page.html`: the page. `mk.py`: puts all in one file.
- `shot.mjs <out> 'iai|.72' 'jump|.75|{"zoom":1}'`: stills. `live.mjs <w> <h>`: presses every button.

From this folder (needs numpy, Pillow, opencv-contrib-python-headless):

    mkdir parts decor o
    python rig.py ../src parts
    python decor.py ../../../notes_engine/site/img/sakura decor ../src
    python mk.py    # sakura-decoupe.html
