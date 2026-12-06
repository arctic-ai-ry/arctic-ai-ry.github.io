"""The board's portraits for the About page: one common framing, plain greyscale.

    python scripts/board-photos.py <folder with the original pictures> [public/board]

The originals are not in this repository. They are in the association's Drive
folder of profile pictures, under the file names listed below.

Every picture is cut to the same frame: the eyes at the same height, the head
the same size, 4:5 upright. The frame is as loose as the tightest original
allows (Teuvo's, which is used almost whole). Then the picture is turned to
greyscale and the face is brought to the same brightness in each.

To add or replace a person: measure three numbers on the original, in its own
pixels, and add a line to PEOPLE.
  eye  y of the line through the eyes
  cx   x of the middle of the head
  u    the head's unit: the mean of
       - the distance between the pupils,
       - the distance from the eye line to the mouth,
       - the head's height (top of the hair to the chin) / 3.53,
       - the face's width at eye level / 2.245.
The script says if the frame does not fit inside the original.

Needs Python 3 with Pillow and numpy.
"""
import math
import os
import sys

import numpy as np
from PIL import Image, ImageFilter, ImageOps

PEOPLE = {
    "elina-heikkinen":   dict(file="elina-heikkinen.jpg",   eye=928,   cx=922,    u=361),
    "janne-ikola":       dict(file="janne-ikola.png",       eye=306.5, cx=493,    u=108.2),
    "satu-nikula":       dict(file="satu_nikula.jpeg",      eye=618,   cx=424,    u=202.4),
    "teuvo-virsu":       dict(file="Teuvo Virsu.jpg",       eye=1420,  cx=1143.5, u=589),
    "kari-vierimaa":     dict(file="kari.jpg",              eye=63,    cx=76.5,   u=25.2),
    "pekka-salo":        dict(file="pekka-salo.jpg",        eye=427,   cx=525,    u=135),
    "petteri-heikkinen": dict(file="petteri_heikkinen.jpg", eye=770,   cx=860,    u=326),
}

# The common frame in head units, and the size of the finished picture.
FRAME_W, FRAME_H, EYE_FROM_TOP = 3.88, 4.85, 2.30
SIZE = (480, 600)
FACE_BRIGHTNESS = 0.64


def frame(p):
    u = p["u"]
    return (
        p["cx"] - FRAME_W * u / 2,
        p["eye"] - EYE_FROM_TOP * u,
        p["cx"] + FRAME_W * u / 2,
        p["eye"] + (FRAME_H - EYE_FROM_TOP) * u,
    )


def greyscale(im):
    a = np.asarray(im).astype(np.float32) / 255
    lum = a @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    lo, hi = np.percentile(lum, [0.5, 99.5])
    lum = np.clip((lum - lo) / max(hi - lo, 1e-3), 0, 1)
    # The face to the same brightness in every picture.
    h, w = lum.shape
    yy, xx = np.mgrid[0:h, 0:w]
    eye = EYE_FROM_TOP / FRAME_H
    face = (((xx / w - 0.5) / 0.21) ** 2 + ((yy / h - (eye + 0.09)) / 0.20) ** 2) < 1
    median = max(float(np.median(lum[face])), 1e-3)
    lum = lum ** float(np.clip(math.log(FACE_BRIGHTNESS) / math.log(median), 0.6, 1.7))
    # A little more contrast.
    lum = lum * 0.75 + lum * lum * (3 - 2 * lum) * 0.25
    out = Image.fromarray((np.clip(lum, 0, 1) * 255 + 0.5).astype(np.uint8), "L")
    return out.filter(ImageFilter.UnsharpMask(radius=1.2, percent=45, threshold=2))


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    src = sys.argv[1]
    out = sys.argv[2] if len(sys.argv) > 2 else os.path.join("public", "board")
    os.makedirs(out, exist_ok=True)
    for name, p in PEOPLE.items():
        path = os.path.join(src, p["file"])
        if not os.path.exists(path):
            print(f"{name}: no original ({p['file']}), skipped")
            continue
        im = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
        x0, y0, x1, y1 = frame(p)
        if x0 < -1 or y0 < -1 or x1 > im.width + 1 or y1 > im.height + 1:
            print(f"{name}: the frame does not fit inside the original, skipped")
            continue
        # Twice the final size first, so that the sharpening works on fine detail.
        big = im.crop((round(x0), round(y0), round(x1), round(y1))).resize((SIZE[0] * 2, SIZE[1] * 2), Image.LANCZOS)
        done = greyscale(big).resize(SIZE, Image.LANCZOS)
        done.save(os.path.join(out, name + ".webp"), quality=84, method=6)
        print(f"{name}: {x1 - x0:.0f} x {y1 - y0:.0f} px of the original -> {SIZE[0]} x {SIZE[1]}")


if __name__ == "__main__":
    main()
