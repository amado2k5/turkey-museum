"""Open-access research articles (PubMed Central, PLOS among them) on one country's archaeology: PDF plus JATS XML.

  python3 scripts/articles.py morocco

Discovery: Europe PMC search (open access, with PDF) for each site query, plus the PMC ids and DOIs named in the
source list. Files come from the PMC Open Access dataset on AWS (pmc-oa-opendata, public, no key): for each article
its newest version's .pdf, .xml and .json (which carries license_code). Kept only when license_code is CC BY, CC0 or
CC BY-SA; NC or ND articles are listed in articles/pmc/_link_only.json and not downloaded.
Files: articles/pmc/<PMCID>/.
"""
import json, os, re, sys, urllib.parse
sys.path.insert(0, os.path.dirname(__file__))
from common import ROOT, RateLimiter, fetch, load_manifest, already_have, write_file, record

L_EPMC, L_S3 = RateLimiter(0.1), RateLimiter(1.0)   # www.ebi.ac.uk robots.txt: Crawl-Delay 10
S3 = "https://pmc-oa-opendata.s3.amazonaws.com"
OK = {"CC BY", "CC0", "CC BY-SA"}
QUERIES = {"morocco": dict(
    queries=['TITLE_ABS:("Taforalt" OR "Grotte des Pigeons")', 'TITLE_ABS:("Jebel Irhoud" OR "Djebel Irhoud")', 'TITLE_ABS:"Rhafas"',
             'TITLE_ABS:"Larache" AND TITLE_ABS:(footprint* OR archaeolog* OR Pleistocene OR hominin*)',
             'TITLE_ABS:("Thomas Quarry" OR "Thomas I Quarry" OR ("Casablanca" AND Acheulean))',
             'TITLE_ABS:"Aterian" AND TITLE_ABS:(Morocco OR Moroccan OR Maghreb)',
             'TITLE_ABS:("Dar es-Soltan" OR "El Mnasra" OR "Contrebandiers" OR "El Harhoura")'],
    pmcids=["PMC11090808", "PMC10806055", "PMC8319413"],
    dois=["10.1371/journal.pone.0202021", "10.1371/journal.pone.0162280"]),
    # Turkey: Anatolian archaeology, Ottoman history and the 1999 and 2023 earthquakes; at most `cap` hits per query
    # (Europe PMC relevance order), so the set stays at 20-40 articles.
    "turkey": dict(cap=4, queries=[
        'TITLE_ABS:("Çatalhöyük" OR "Catalhoyuk" OR "Çatalhöyük")', 'TITLE_ABS:("Göbekli Tepe" OR "Gobekli Tepe" OR "Karahan Tepe")',
        'TITLE_ABS:("Aşıklı Höyük" OR "Asikli Hoyuk" OR "Boncuklu")', 'TITLE_ABS:"Anatolia" AND TITLE_ABS:("ancient DNA" OR genomes OR Neolithic)',
        'TITLE_ABS:("Hattusa" OR "Boğazköy" OR "Bogazkoy" OR "Hittite")', 'TITLE_ABS:("Kültepe" OR "Kanesh" OR "Kanes")',
        'TITLE_ABS:("Troy" OR "Troia") AND TITLE_ABS:(Bronze OR archaeolog* OR excavation)',
        'TITLE_ABS:("Ottoman") AND TITLE_ABS:(Istanbul OR Anatolia OR archaeolog* OR history OR skeletal OR plague)',
        'TITLE_ABS:("Byzantine") AND TITLE_ABS:(Anatolia OR Constantinople OR Istanbul)',
        'TITLE_ABS:("Izmit" OR "Kocaeli" OR "Düzce") AND TITLE_ABS:(1999 AND earthquake)',
        'TITLE_ABS:("Kahramanmaraş" OR "Kahramanmaras" OR "Pazarcık") AND TITLE_ABS:earthquake',
        'TITLE_ABS:("Türkiye" OR "Turkey") AND TITLE_ABS:("February 2023" AND earthquake*)'],
        pmcids=[], dois=[],
        exclude=["PMC13739612", "PMC13141018", "PMC9943996"])}   # dropped on review: Ottoman Lebanon, a paediatric cohort, nasal surgery


def epmc(query, first_page_only=True):
    out, cursor = [], "*"
    while True:
        url = "https://www.ebi.ac.uk/europepmc/webservices/rest/search?" + urllib.parse.urlencode(
            {"query": query, "format": "json", "pageSize": 100, "resultType": "lite", "cursorMark": cursor})
        d = json.loads(fetch(url, L_EPMC)[0]); rs = d["resultList"]["result"]; out += rs
        if not rs or d.get("nextCursorMark") in (None, cursor) or (first_page_only and QUERIES[sys.argv[1]].get("cap")): return out
        cursor = d["nextCursorMark"]


def newest(pmcid):
    body = fetch(f"{S3}/?list-type=2&prefix={pmcid}.&max-keys=1000", L_S3)[0].decode()
    vers = sorted({int(v) for v in re.findall(rf"<Key>{pmcid}\.(\d+)/", body)})
    return f"{pmcid}.{vers[-1]}" if vers else None


def main():
    C = QUERIES[sys.argv[1]]; done = load_manifest(); found = {}
    for q in C["queries"]:
        k = 0
        for r in epmc(f"({q}) AND OPEN_ACCESS:y AND LICENSE:\"cc by\"" if C.get("cap") else f"({q}) AND OPEN_ACCESS:y"):
            if C.get("cap") and k >= C["cap"]: break
            if r.get("pmcid") and r["pmcid"] not in found:
                found[r["pmcid"]] = dict(title=r.get("title"), doi=r.get("doi"), query=q); k += 1
    for p in C["pmcids"]: found.setdefault(p, dict(query="named in the source list"))
    for doi in C["dois"]:
        for r in epmc(f'DOI:"{doi}"'):
            if r.get("pmcid"): found.setdefault(r["pmcid"], dict(title=r.get("title"), doi=doi, query="named in the source list"))
    for p in C.get("exclude", []): found.pop(p, None)
    print(len(found), "articles found", flush=True)
    link_only, n, size = [], 0, 0
    for pmcid, info in sorted(found.items()):
        ver = newest(pmcid)
        if not ver: link_only.append(dict(pmcid=pmcid, reason="not in the PMC open-access dataset", **info)); continue
        meta_b = fetch(f"{S3}/{ver}/{ver}.json", L_S3)[0]; meta = json.loads(meta_b)
        lic = meta.get("license_code") or ""
        if lic not in OK:
            link_only.append(dict(pmcid=pmcid, license=lic, url=f"https://pmc.ncbi.nlm.nih.gov/articles/{pmcid}/", **info)); continue
        base = f"articles/pmc/{pmcid}"; licence = f"{lic} (PMC Open Access dataset, {ver}; {meta.get('citation', '')})"
        for ext in ("json", "pdf", "xml"):
            rel = f"{base}/{ver}.{ext}"
            if already_have(done, rel): continue
            url = f"{S3}/{ver}/{ver}.{ext}"
            try: data = meta_b if ext == "json" else fetch(url, L_S3, timeout=600)[0]
            except Exception as e: print("ERROR", url, str(e)[:80], flush=True); continue
            write_file(rel, data); size += len(data)
            record("pmc", f"{ver}.{ext}", rel, url, licence, {"kind": f"article-{ext}", "title": (meta.get("title") or "")[:200],
                                                              "doi": meta.get("doi"), "query": info.get("query")})
        n += 1
        print(f"{pmcid} {lic}: {(meta.get('title') or '')[:70]}", flush=True)
    write_file("articles/pmc/_link_only.json", json.dumps(link_only, ensure_ascii=False, indent=1).encode())
    print(f"{n} articles saved ({size / 1e6:.1f} MB), {len(link_only)} link-only", flush=True)


if __name__ == "__main__":
    main()
