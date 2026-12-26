import json, glob, os
RAW = "/Volumes/LaCie/turkey-museum-raw"
p = f"{RAW}/sources-raw/turkey-ocr-needed.txt"
have = open(p, encoding="utf8").read()
items = json.load(open(f"{RAW}/scripts/countries/turkey-r2-books.json"))["items"]
add = []
for it in items:
    if it[3] not in ("ota", "ar", "fa"): continue
    for pdf in sorted(glob.glob(f"{RAW}/books-public-domain/archive-org/{it[0]}/*.pdf")):
        rel = os.path.relpath(pdf, f"{RAW}/books-public-domain")
        if os.path.basename(pdf).startswith("._") or rel in have: continue
        add.append(f"ia\t{it[0]}\t{it[3]}\t{rel}\t{it[1]}")
tb = []
for pdf in sorted(glob.glob(f"{RAW}/official/tbmm/*/original/*.pdf")):
    rel = os.path.relpath(pdf, RAW)
    if os.path.basename(pdf).startswith("._") or rel in have: continue
    tb.append(f"tbmm\t{rel.split('/')[2]}\tota\t../{rel}\tTBMM Library facsimile: {rel.split('/')[2]}")
with open(p, "a", encoding="utf8") as f:
    if add:
        f.write("# Added 25 Dec 2026: Arabic-script items of turkey-r2-books.json (ocr_queue_build.py also picks these up from the books lists).\n")
        f.write("\n".join(add) + "\n")
    if tb:
        f.write("# Added 25 Dec 2026: Ottoman-script parliamentary minutes from the TBMM Library open archive (official/tbmm/, outside books-public-domain, so outside ocr_queue_build.py's rules; path relative to books-public-domain).\n")
        f.write("\n".join(tb) + "\n")
print(len(add), "IA PDFs,", len(tb), "TBMM PDFs appended")
