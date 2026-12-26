"""Wellcome Collection (no key): openly licensed images (PDM, CC0, CC BY, CC BY-SA) found by country words.

  python3 scripts/wellcome.py egypt

museums/wellcome/images/<id>.jpg (IIIF, 2000 px wide) and museums/wellcome/metadata/<id>.json. Licence per item.
"""
import json, os, sys, urllib.parse
sys.path.insert(0, os.path.dirname(__file__))
from common import RateLimiter, fetch, load_manifest, already_have, write_file, record

API = "https://api.wellcomecollection.org/catalogue/v2/images"
L = RateLimiter(3)
_cfg = json.load(open(os.path.join(os.path.dirname(__file__), "countries", f"{sys.argv[1]}.json")))
QUERIES = _cfg.get("museum_filters", {}).get("wellcome_queries") or {"egypt": ["egypt", "egyptian", "cairo", "alexandria", "nile", "coptic", "mamluk", "fatimid", "pharaoh",
                     "pyramid", "luxor", "thebes", "giza", "aswan", "suez"]}[sys.argv[1]]
done = load_manifest()
seen, n, err = {}, 0, 0
USE_MATCH = os.path.exists(os.path.join(os.path.dirname(__file__), "countries", f"{sys.argv[1]}-match.json"))
if USE_MATCH:   # a word search finds the bird, the dye and the European "Turkish" style too: each image must pass the country test
    from openmuseum import country_match
    from common import ROOT
    wd = open(os.path.join(ROOT, f"museums/wellcome/withdrawn-not-{sys.argv[1]}.jsonl"), "w", encoding="utf8") if os.makedirs(os.path.join(ROOT, "museums/wellcome"), exist_ok=True) is None else None
n_wd = 0
for q in QUERIES:
    url = API + "?" + urllib.parse.urlencode({"query": q, "locations.license": "pdm,cc-0,cc-by,cc-by-sa",
                                              "pageSize": 100, "include": "source.contributors,source.subjects,source.genres"})
    while url:
        d = json.loads(fetch(url, L)[0])
        for im in d["results"]:
            seen.setdefault(im["id"], im)
        url = d.get("nextPage")
print("open images found", len(seen), flush=True)
for iid, im in seen.items():
    loc = next((l for l in im["locations"] if l.get("locationType", {}).get("id") == "iiif-image"), None)
    if not loc: continue
    lic = loc["license"]["id"]
    if lic not in ("pdm", "cc-0", "cc-by", "cc-by-sa"): continue
    mx = {}
    if USE_MATCH:
        src_ = im.get("source") or {}
        lab = lambda xs: [x.get("label") for x in xs or [] if isinstance(x, dict)]
        mt = country_match(sys.argv[1], title=[src_.get("title")], topics=lab(src_.get("subjects")),
                           text=lab(src_.get("genres")) + [c.get("agent", {}).get("label") for c in src_.get("contributors") or [] if isinstance(c, dict)])
        if not mt["keep"]:
            n_wd += 1
            wd.write(json.dumps({"id": iid, "title": src_.get("title"), "subjects": lab(src_.get("subjects"))[:12], "reason": mt["reason"],
                                 "terms": mt["terms"]}, ensure_ascii=False) + "\n"); continue
        mx = {"match": {k: v for k, v in mt.items() if k != "keep"}}
    rel = f"museums/wellcome/images/{iid}.jpg"
    if already_have(done, rel): continue
    meta_rel = f"museums/wellcome/metadata/{iid}.json"
    write_file(meta_rel, json.dumps(im, ensure_ascii=False, indent=1).encode())
    record("wellcome", iid, meta_rel, f"{API}/{iid}", "CC0 1.0 (Wellcome catalogue data)", {"kind": "metadata", **mx})
    src = loc["url"].replace("/info.json", "/full/2000,/0/default.jpg")
    try:
        img, _, _ = fetch(src, L, timeout=300)
    except Exception:
        try:
            src = loc["url"].replace("/info.json", "/full/max/0/default.jpg"); img, _, _ = fetch(src, L, timeout=300)
        except Exception as e:
            err += 1; print("ERROR", iid, str(e)[:100], flush=True); continue
    try: write_file(rel, img)
    except ValueError as e: err += 1; print("ERROR", iid, str(e)[:100], flush=True); continue
    record("wellcome", iid, rel, src, loc["license"]["label"], {"kind": "image", "credit": loc.get("credit"),
           "title": (im.get("source") or {}).get("title"), **mx})
    n += 1
print(json.dumps({"images_saved": n, "errors": err, "withdrawn_not_country": n_wd}), flush=True)
