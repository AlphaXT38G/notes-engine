#!/bin/sh
# builds, then several strips at once: sh try.sh "<args of strip.mjs>" "<args>"...  (the variables BOX, CELL... go for all of them)
cd "$(dirname "$0")" && python site.py && node --check ../../../notes_engine/site/duel/duel.js || exit 1
for a in "$@"; do node strip.mjs $a & done; wait
