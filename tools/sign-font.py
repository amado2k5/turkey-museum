#!/usr/bin/env python3
"""Cuts the sign of blessing (U+FDFA) out of Scheherazade New 400 into a small file of its own.

    .venv/bin/python -I tools/sign-font.py <scheherazade-new-arabic-400-normal.woff2>

Vazirmatn has no sign U+FDFA, and the engine sets it after the first mention of the Prophet. The licence of Scheherazade New
(SIL Open Font License 1.1) reserves the names "Scheherazade" and "SIL" for the unchanged font, so the cut file has another
family name. Its copyright and its licence stay in the file, and the licence text stands beside it.
"""
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

FAMILY = "Turkey Layers Sign"
OUT = Path(__file__).resolve().parent.parent / "site/fonts/src/turkey-layers-sign/turkey-layers-sign-400-normal.woff2.src"

font = TTFont(sys.argv[1])
options = subset.Options(layout_features=[], name_IDs=[0, 1, 2, 3, 4, 5, 6, 13, 14], notdef_outline=True, hinting=False)
cutter = subset.Subsetter(options)
cutter.populate(unicodes=[0xFDFA])
cutter.subset(font)
names = {1: FAMILY, 2: "Regular", 3: f"{FAMILY} Regular, one sign", 4: f"{FAMILY} Regular", 6: "TurkeyLayersSign-Regular"}
for row in list(font["name"].names):
    if row.nameID in names:
        row.string = names[row.nameID]
font["name"].setName("This Font Software is licensed under the SIL Open Font License, Version 1.1.", 13, 3, 1, 0x409)
font["name"].setName("https://openfontlicense.org", 14, 3, 1, 0x409)
OUT.parent.mkdir(parents=True, exist_ok=True)
font.flavor = "woff2"
font.save(OUT)
print(OUT.name, OUT.stat().st_size, "bytes", {f"U+{c:04X}" for c in font.getBestCmap()})
for row in font["name"].names:
    print(row.nameID, str(row)[:90])
