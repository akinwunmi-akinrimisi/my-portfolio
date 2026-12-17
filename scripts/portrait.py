"""Build the hero portrait source from the supplied photo.

The photo carries a name set in type to the left of the subject. That area is
plain studio backdrop, so it is filled from the rows directly above and below,
then the frame is cropped 4:5 around the face. The crop is 640px of real
source width; nothing is upscaled.

    python scripts/portrait.py my-pic.jpg out.png
"""
import sys
import numpy as np
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
a = np.asarray(Image.open(src).convert('RGB')).astype(float)

# Text block: x 50-430, y 400-480 (measured on the 960x1280 original).
x0, x1, y0, y1 = 50, 430, 400, 480
top = a[y0 - 24:y0, x0:x1].mean(axis=0)
bot = a[y1:y1 + 24, x0:x1].mean(axis=0)
t = np.linspace(0, 1, y1 - y0)[:, None, None]
fill = top * (1 - t) + bot * t
grain = a[y0 - 80:y0, x0:x1] - a[y0 - 80:y0, x0:x1].mean(axis=0)
a[y0:y1, x0:x1] = fill + grain

im = Image.fromarray(a.clip(0, 255).astype('uint8')).crop((300, 20, 940, 820))
im.save(out)
print(out, im.size)
