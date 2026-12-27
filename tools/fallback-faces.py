#!/usr/bin/env python3
"""Writes site/styles/fallback.css: the faces of the device that stand in until ours arrive.

    .venv/bin/python -I tools/fallback-faces.py

For each weight and style the width of a sample line in our face is compared with the same line in the face of the device, and the
height of the line is taken from ours, so that no line moves when our face arrives. Run on a Mac, which has the faces compared here
(Liberation has the widths of Times and Arial).
"""
from pathlib import Path

from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "site/fonts/src"
MAC = Path("/System/Library/Fonts/Supplemental")
LATIN = ("The newest level is on top. Go down to go back in time. Konya was a seat of the Seljuks of Rum from the "
         "twelfth century, and its builders wrote their names on stone in 1258. Found here. Now in New York, 13 pages.")
ROWS = [
    # family, stand-in, weight, style, our file, files of the device, names for local()
    ("Spectral", "", 400, "normal", "spectral/spectral-latin-400-normal", "Georgia.ttf", ["Georgia"]),
    ("Spectral", "", 400, "italic", "spectral/spectral-latin-400-italic", "Georgia Italic.ttf", ["Georgia Italic"]),
    ("Spectral", "", 600, "normal", "spectral/spectral-latin-600-normal", "Georgia Bold.ttf", ["Georgia Bold"]),
    ("Spectral", " 2", 400, "normal", "spectral/spectral-latin-400-normal", "Times New Roman.ttf", ["Times New Roman", "Liberation Serif"]),
    ("Spectral", " 2", 400, "italic", "spectral/spectral-latin-400-italic", "Times New Roman Italic.ttf", ["Times New Roman Italic", "Liberation Serif Italic"]),
    ("Spectral", " 2", 600, "normal", "spectral/spectral-latin-600-normal", "Times New Roman Bold.ttf", ["Times New Roman Bold", "Liberation Serif Bold"]),
    ("Commissioner", "", 400, "normal", "commissioner/commissioner-latin-400-normal", "Arial.ttf", ["Arial", "Liberation Sans"]),
    ("Commissioner", "", 600, "normal", "commissioner/commissioner-latin-600-normal", "Arial Bold.ttf", ["Arial Bold", "Liberation Sans Bold"]),
    ("Vazirmatn", "", 400, "normal", "vazirmatn/vazirmatn-arabic-400-normal", None, ["Geeza Pro", "Arial"]),
    ("Vazirmatn", "", 600, "normal", "vazirmatn/vazirmatn-arabic-600-normal", None, ["Geeza Pro Bold", "Arial Bold"]),
]


def width(font: TTFont) -> float:
    cmap, hmtx = font.getBestCmap(), font["hmtx"]
    return sum(hmtx[cmap[ord(c)]][0] for c in LATIN) / font["head"].unitsPerEm


out = ["/* Written by tools/fallback-faces.py. The faces of the device that stand in until ours arrive: `size-adjust` is the width of a",
       "   line in our face against the same line in that face, and the overrides give it the height of our own line. */"]
for family, suffix, weight, style, ours, theirs, local in ROWS:
    a = TTFont(SRC / f"{ours}.woff2.src")
    ratio = width(a) / width(TTFont(MAC / theirs)) if theirs else 1
    em, hhea = a["head"].unitsPerEm, a["hhea"]
    share = lambda n: f"{abs(n) / em / ratio * 100:.2f}%"
    out.append(f'@font-face {{ font-family: "{family} Fallback{suffix}"; font-style: {style}; font-weight: {weight}; '
               f'src: {", ".join(f"""local("{n}")""" for n in local)}; size-adjust: {ratio * 100:.1f}%; '
               f"ascent-override: {share(hhea.ascent)}; descent-override: {share(hhea.descent)}; line-gap-override: {share(hhea.lineGap)}; }}")
(ROOT / "site/styles/fallback.css").write_text("\n".join(out) + "\n")
print("\n".join(out[2:]))
