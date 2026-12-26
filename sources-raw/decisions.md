# Ground-work decisions for turkey.islam.museum

Judgements made while gathering the material, 26 December 2026, by Claude Code (Opus 5.5) and its helpers. Each entry
gives the decision, the reason and whether it can be reversed. The founder's own decisions are in
`docs/kickoff/founder-decisions.md`; the step-by-step record is `docs/groundwork-log.md`.

## Sources and trust

1. **Gemini's first batch is unverified.** Gemini answered batch 1 (110 rows) as a Python script with search turned
   off, from memory. It was read as data (`ast.literal_eval` of its `dict(...)` calls), never run. Its rows carry
   `verified_by_chatbot: false` in `catalogue/web-sources.jsonl`. Batches 2 (23 rows) and 3 (6 rows) were asked for
   with Google Search and came back checked; Gemini refused to go on with batch 3 twice, so it stopped there. The
   resolution of every row is in `sources-raw/turkey-sources-resolution.md`. Reversible: a row becomes trusted once a
   tool confirms it.
2. **ChatGPT's rows were checked by ChatGPT itself** (161 of 165 marked verified: 154 for reuse, 11 read-and-cite).
3. **Never use an identifier that a tool did not return.** Morocco found that only 27 of 279 Q-ids from Gemini agreed
   with their labels. Every Q-id in `scripts/countries/turkey.json` was resolved through the Wikidata API and its
   label checked.
4. **Wikipedia is a fact-check list only,** at recorded revisions. It is not a source for prose.
5. **Wikidata starts from every historical state, not only the modern one** (Morocco's lesson: the first pass missed
   the ancient and early-Islamic items). `turkey.json` names Turkey (Q43), Anatolia, East Thrace, and the Hittites,
   Hatti, Phrygia, Urartu, Byzantium, the Sultanate of Rum, the Seljuk Empire and the Ottoman Empire; the second pass
   (`scripts/wikidata_extra.py turkey`) walks out from each of them.
6. **Ottoman offices are tied to the Ottoman state, modern ones to the Republic** (`position_states` in
   `turkey.json`: sultan and grand vizier to Q12560; president and prime minister to Q43), so the must-not-miss ruler
   lists put each holder in the right state.
7. **The Luwian Site Atlas** comes from a contested hypothesis (Zangger's Luwian Studies). Its sites may be used as a
   gazetteer; its interpretation only as a labelled perspective.

## Licences

8. **Licence classes** as for Morocco: `pd`, `cc0`, `cc-by`, `cc-by-sa`, `pdm`, `us-gov`, `official`, `odbl`, `ofl`,
   `unicode`, `read-only`, `nc-nd` (link only). The `us-gov` pattern in `scripts/common.py` is now word-bounded: it
   once matched "CIA" inside "official" and "sciadv". The data helper corrected 30 lines in its own manifests;
   `scripts/classify_manifest.py` re-derives every class at the freeze.
9. **Turkish official texts** (laws, constitutions, the Resmî Gazete, court decisions, official notices) are taken as
   outside protection under Law 5846 on Intellectual and Artistic Works, article 31. Marked `official`.
10. **Copyrighted books are downloaded only when the Internet Archive serves them openly**, and they are marked
    `read-only`: read and cited with page numbers, never reproduced beyond a short quotation. The Türk Tarih Encümeni
    volumes are set read-only, because their authors' death dates are not all known.
11. **CC BY-SA databases are cited, not merged into the CC0 data layer.** Kültür Envanteri (87,953 cultural assets,
    CC BY-SA 4.0, a licence per image) is the strongest open Turkish dataset. It is cited and its ids kept; any
    partnership is the founder's to propose.
12. **Most Turkish museum sites are all rights reserved** (`docs/kickoff/digital-turkey-museums-survey.md`). Their
    objects are cited by link; open pictures come from museums abroad and from Wikimedia Commons.

## Etiquette and refusals

13. Every request used the user agent `islam.museum research (https://islam.museum)` and respected `robots.txt`.
14. **GeoNames and Geofabrik were not touched.** GeoNames' dump host disallows every robot, and Geofabrik disallows
    `*.osm.pbf`. Morocco had fetched from both before reading their `robots.txt`; Turkey read it first. The gazetteer
    is built from Wikidata, with provinces and districts from geoBoundaries.
15. **Bot checks were never bypassed** (HathiTrust's full text, the Library of Congress, several Turkish state sites).
    Sources that need an account or a key are listed for the founder.
16. **The hard block applies to harvesting.** No search, list or download aimed at the organisations on islam.museum's
    blocked list. All chatbot rows were searched for those names; none was found. The FRUS volumes were screened on
    their chapter titles only: screen passages before use.
17. **Privacy.** Tweet datasets were left out. DVIDS photographs carry the caution about identifiable people.

## Scope and method

18. **Harvest by place, not by department** (Egypt's lesson). Every collection was searched by place of making or
    finding, with Turkey's culture words and place names (`museum_filters` in `turkey.json`).
19. **Today's borders, every era** (founder's decision 1). The geographic box is 25.6° E to 44.9° E, 35.8° N to
    42.2° N; Ottoman lands elsewhere enter only through the story.
20. **OCR**: Apple Vision through islam.museum's `ocr_book.py`, two workers at most on the machine. Morocco's two were
    still running, so Turkey's were queued to start when they end (`logs/run-ocr-after-morocco.sh`). The languages
    read as Arabic script are `ar`, `ota` and `fa`.
21. **Each helper writes its own manifest** (`HARVEST_MANIFEST=<name>`), so parallel downloads never interleave lines
    in one file (Morocco's lesson); every reader loads all of them.
22. **Over-size items were left for the builder:** the Çatalhöyük photogrammetry (9.97 GB), Kurmanji audio (50 GB) and
    the Harbetsuvan geophysics (6.13 GB) are openly licensed but over the 2 GB limit per item.
23. **No originals in git.** Books, PDFs, OCR text, scans, images and dumps stay on the LaCie.
24. **The American Numismatic Society is withdrawn** (26 December 2026, after the freeze, on the founder's word):
    numismatics.org's robots.txt says `User-agent: ClaudeBot` / `Disallow: /` (read again that day). A harvest run
    by an AI agent does not take a site that names ClaudeBot under another name (Iraq's decision 18). All 5,842 lines
    of `manifests/harvest_manifest-ans.jsonl` (2,537 metadata files, 3,305 images) are marked `withdrawn`, the folder
    is moved to `_withdrawn/ans-robots-claudebot/`, and `scripts/ans.py` refuses to run. Cite the ANS by link only.
25. **The Smithsonian's images are withdrawn** (same day): `ids.si.edu`'s robots.txt allows only named search engines
    and ends `User-agent: *` / `Disallow: /`. The 350 image lines are marked `withdrawn` and the files moved to
    `_withdrawn/smithsonian-ids-robots/`. The 8,145 CC0 records stay: they come from the Open Access bucket on AWS,
    not from that host.
26. **The Rijksmuseum's pictures are withdrawn (26 December 2026).** Its picture host, `iiif.micr.io`, names ClaudeBot in its robots.txt and closes everything to it. The 1,394 picture lines are marked `withdrawn` and the files moved to `_withdrawn/rijksmuseum-images-robots-claudebot/`. The records stay: they come from `data.rijksmuseum.nl`, which is open. `rijksmuseum_images: false` in `scripts/countries/turkey-museums.json` keeps the script from asking for pictures again.
27. **Licence lines corrected after the building session read them (26 December 2026).** geoBoundaries: provinces CC BY-SA 2.0, districts ODbL 1.0. Wikisource: CC BY-SA (class `cc-by-sa`). Copernicus heights: the full required notice, class `copernicus`. PubMed Central: the exact version from each article's own XML. Natural Earth: the holder's own sentence. A corrected line carries the time of its correction in `timestamp_utc` and the time of the download in `fetched_utc`, because the engine takes the latest line of a path.
28. **The eastern border's heights are the 90 m set.** Copernicus never released the 30 m squares over Armenia and Azerbaijan. Nine squares are from GLO-90 (`Copernicus_DSM_COG_30_*`) with their own notice (WorldDEM-90). One degree around the country is included.
