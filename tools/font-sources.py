#!/usr/bin/env python3
"""Copies the typefaces of the museum into site/fonts/src/, ready for the engine's cutter.

    .venv/bin/python -I tools/font-sources.py <folder with the @fontsource packages>

The files of the ranges "latin-ext", "greek" and "arabic" hold a space besides their letters. The engine's cutter then writes one more file for
that space alone, and a browser refuses a font in which no sign has an outline. So the space (and the no-break space) leaves the
character map of the ranges "latin-ext" and "greek"; the file of the range "latin" has it. The Arabic face must keep its space, because the
engine's check asks a face of the script for it: there the empty box for a missing sign (.notdef) gets an outline. Nothing else changes.
"""
import shutil
import sys
from pathlib import Path

from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont

SRC = Path(__file__).resolve().parent.parent / "site/fonts/src"
for package in ("spectral", "commissioner", "vazirmatn", "noto-serif"):
    folder = Path(sys.argv[1]) / package
    (SRC / package).mkdir(parents=True, exist_ok=True)
    shutil.copy(folder / "LICENSE", SRC / f"OFL-{package}.txt")
    for file in sorted(folder.glob("*.woff2")):
        target = SRC / package / f"{file.name}.src"
        if "-latin-" in file.name and "-latin-ext-" not in file.name:
            shutil.copy(file, target)
            continue
        font = TTFont(file, recalcTimestamp=False)
        if package == "vazirmatn":
            pen, em = TTGlyphPen(None), font["head"].unitsPerEm
            for low, high, turn in ((0, 0.6, 1), (0.05, 0.55, -1)):
                corners = [(low, low), (low, high + low), (high, high + low), (high, low)][::turn]
                pen.moveTo((round(corners[0][0] * em), round(corners[0][1] * em)))
                for x, y in corners[1:]:
                    pen.lineTo((round(x * em), round(y * em)))
                pen.closePath()
            font["glyf"][".notdef"] = pen.glyph()
            font.save(target)
            print(file.name, "keeps its space")
            continue
        gone = 0
        for table in font["cmap"].tables:
            for code in (0x20, 0xA0):
                gone += table.cmap.pop(code, None) is not None
        font.save(target)
        print(file.name, "entries taken out:", gone)
