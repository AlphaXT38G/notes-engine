"""Cleans the edges of the great tree (tree.webp, cut by ../cut.py): the pale background it was
painted on still showed between the blossoms and as white dots around them.

    python fringe.py <tree.webp from cut.py> <cleaned tree.webp>
"""
import sys
import cv2
import numpy as np
from PIL import Image

src, out = sys.argv[1:3]
a = np.asarray(Image.open(src).convert("RGBA")).copy()
rgb, al = a[..., :3].astype(int), a[..., 3]
lo, hi = rgb.min(2), rgb.max(2)
near = lambda m, n: cv2.dilate(m.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * n + 1,) * 2)) > 0

# the background left: pale and without colour, reached from the empty parts through pale only
pale = (lo > 178) & (hi - lo < 40)
gone = al < 24
for _ in range(16):
    gone |= near(gone, 1) & pale
al = np.where(gone, 0, al)

# the edge: its colour becomes the one of the painting just inside (mean of the sure pixels around)
sure = (al > 250) & ~near(al < 24, 3) & ~((lo > 165) & (hi - lo < 60))
k = (13, 13)
n = cv2.GaussianBlur(sure.astype(np.float32), k, 3)
mean = cv2.GaussianBlur(rgb.astype(np.float32) * sure[..., None], k, 3) / np.maximum(n, 1e-4)[..., None]
edge = near(al < 24, 3) & (al > 0) & (n > .01) & (lo > mean.min(2) + 22)
rgb[edge] = mean[edge]
# the new edges softened by a pixel
soft = cv2.GaussianBlur(al, (3, 3), 0)
al = np.where(near(gone, 1), np.minimum(al, soft), al)
Image.fromarray(np.dstack([np.clip(rgb, 0, 255).astype(np.uint8), al])).save(out, quality=90, method=4)
print("removed", int((gone & (a[..., 3] > 23)).sum()), "recoloured", int(edge.sum()))
