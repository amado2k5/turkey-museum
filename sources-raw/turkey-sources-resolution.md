# Turkey: resolution of the source catalogue (25 December 2026)

One decision for every row of `catalogue/web-sources.jsonl` (304 rows: ChatGPT 165, Gemini-1 book leads 110, Gemini-2 23, Gemini-3a 6). The full table is `turkey-sources-resolution.jsonl`. Each line has id, origin, decision, reason and evidence URL. Contested rows also carry `side`, and rows that need the founder carry `founder`. Gemini-1 rows add `ia_held`, `ia_added` and `hathitrust`. The extra targets from the survey (`docs/kickoff/digital-turkey-museums-survey.md`) are in `turkey-survey-targets-resolution.jsonl`.

All requests used the user agent `islam.museum research (https://islam.museum)`. robots.txt was read before the first request to each host. No bot check, CAPTCHA, login or paywall was bypassed. One slip: two requests went to `zenodo.org/api/records/4660216`, a path Zenodo's robots.txt disallows (it allows only `/api/records/*/files`). Every later Zenodo call used the allowed `/records/<id>/export/json`.

## Counts

| Decision | All | ChatGPT | Gemini-1 | Gemini-2 | Gemini-3a |
|---|---|---|---|---|---|
| already covered | 78 | 16 | 59 | 3 | 0 |
| harvest now | 99 | 64 | 32 | 2 | 1 |
| read-and-cite | 80 | 48 | 13 | 15 | 4 |
| link-only | 19 | 10 | 6 | 3 | 0 |
| rejected | 28 | 27 | 0 | 0 | 1 |

What the decisions mean:
- **harvest now**: downloaded in this pass, or queued in a running job (see Downloads below).
- **read-and-cite**: a source the museum reads and cites by link and page. This covers three kinds of row:
  - the source allows reuse, but no harvester was written in this pass. These rows have `next_harvest: true`: AATU, CTH, HiTop, CHiL and the conjurations at hethport.net; Livius; Corpus Nummorum (HTML only); SLAM; Albertina; Städel; AWM; Fortepan.
  - the exact item could not be identified. These are six DergiPark articles named only by journal, three USGS media pages, and the DVIDS video.
  - the terms are not open.
- **link-only**: an NC or ND licence, or HathiTrust full view. HathiTrust's full-text pages sit behind a bot check, so they are cited and never fetched.
- **rejected**: robots.txt forbids the path, a bot check refuses scripted access, or the source failed (Zenodo 3666678, not retried).

No row was dropped under the extremism rule; none matched.

## Gemini-1 book leads (110 rows)

The leads were resolved against IA advancedsearch and `/metadata/<id>`, and the HathiTrust catalog API (`/api/volumes/brief/oclc/<oclc>.json`, with OCLC numbers from Open Library). ACO was checked through its MARC records; none of the Gemini Ottoman printings is in ACO.

| Outcome | Rows | Detail |
|---|---|---|
| Already held in `turkey-books.json` | 59 | — |
| Added to `scripts/countries/turkey-r2-books.json` | 32 | 79 IA items (73 pd, 6 read-only), none already in turkey-books.json. Read-only: Osmanlı Müellifleri 1 and 3, Neşri I-II (undated uploads), Michael the Syrian tome 4 (Syriac, undated) and TAM II (fascicles 1920-44). |
| HathiTrust full view only, cited by link | 6 | Feridun Bey's Münşeat (1848), Tarih-i Sami ve Şakir ve Subhi (1783), Küçük Çelebizade Asım (1865), Humann and Puchstein (1890), Mordtmann's Anatolien (1925, US only) and Esquisse topographique (1892). `turkey-hathitrust-candidates.jsonl` lists 69 HathiTrust items for these leads, including 25 full-view volumes of Altertümer von Pergamon and CCT part 1. |
| Read-and-cite | 13 | No public-domain copy found anywhere (list below). |

The 13 read-and-cite leads:
- Oruç Bey (Babinger 1925)
- Silahdar (1928)
- Cihannüma (1145) and Takvimü't-tevarih (1146), the Müteferrika printings
- Hadikatü'l-cevami
- Tarih-i İzzi: HathiTrust has a record but no full view
- Aksarayi
- Pausanias (Loeb)
- Patrologia Graeca: not taken
- Bar Hebraeus (Budge, 1932)
- Grégoire (1922)
- Parvillée (1874)
- Salzenberg

Leads Gemini got wrong or that were partly found:
- Gemini's identifier `tevarihialiosman00asik` does not exist. Aşıkpaşazade is held as `tevarihaliosma00ipaauoft`.
- Texier's 1839-49 folio is on e-rara only, and e-rara's robots.txt is `Disallow: /`. The 1862 Univers edition is held.
- Forschungen in Ephesos vols 1-3 are restricted on IA and limited view on HathiTrust. Benndorf's 1905 offprint was added.
- CCT parts 2-4 are restricted.
- Schmit's Kahrie-djami (1906) was not found. Leval and Sébah's 1885 Kahrié catalogue was added.

OCR: none was started. The two machine-wide slots are taken. Two kinds of item are queued for later:
- **IA items in turkey-r2-books.json.** `ocr_queue_build.py` reads every `scripts/countries/turkey*books.json`, so the Arabic-script items there (ota, fa, ar) join the queue automatically. They are appended to `turkey-ocr-needed.txt` once downloaded.
- **TBMM minutes.** The Ottoman-script minutes from the TBMM archive are outside the builder's rules. They are listed in that file in a separate section.

## Contested history: the side of each source

Every row about 1915, the population exchange, the Kurdish question or Cyprus carries a `side` field. The main ones:

**1915**
- *Genocide-scholarship view:* MDPI Religions 16:366, which argues a connected history of anti-Christian violence from 1894 to 1924.
- *Turkish official position and denial perspective:* the Trakya University article 326395 and Belleten (TTK, link only).
- *Eyewitness accounts:* Morgenthau (US ambassador, 1918) and Bodil Björn (Norwegian missionary; no Wikisource page found).
- *Armenian community sources:* Houshamadyan, ANI and Hrant Dink, and the Calfa Armenian inscriptions (scholarly).
- *Ottoman official record:* Takvim-i Vekayi 1337, which carries the 1919 courts-martial records.
- *Syriac scholarly reference:* Syriaca.org.

**Population exchange, 1922 and 1955**
- *Greek archives:* ELIA's Smyrna refugees and the September 1955 pogrom, KMS refugee testimony, and the Pontic Greek collections.
- *Turkish local and diplomatic history:* Özgür Yayınları's Bodrum volume.

**Kurdish question**
- *Survivor-family trauma research on Dersim 1937-38:* MDPI IJERPH 19:81.
- *Turkish academic biography:* the Seyyid Abdülkadir article (Mavi Atlas).
- *Kurdish institution:* Institut kurde (link only).

**Cyprus**
- *Comparative Turkish Cypriot and Greek Cypriot literary memory:* the article was not identified.

**Other official texts**
- *Turkish official:* Nutuk and Law 6752.

## Downloads in this pass (each with its own HARVEST_MANIFEST and log)

| Manifest | Log | What |
|---|---|---|
| `books-r2` | `logs/books-r2.log` | done: all 79 IA items of `turkey-r2-books.json`, 241 files, 2.56 GB (every PDF plus djvu text and metadata), `books-public-domain/archive-org/`; then `index_ia_books.py turkey` re-run (`logs/index-ia-books-r2.log`); 6 Arabic-script PDFs appended to `turkey-ocr-needed.txt` |
| `zenodo-r2` | `logs/zenodo-r2.log` | 25 Zenodo records of `scripts/countries/turkey-r2-zenodo.txt`, `datasets/zenodo/` (licence and the 2 GB cap enforced by zenodo.py; the TBMM speech corpus is about 1.2 GB) |
| `git` | `logs/git.log` | new `scripts/git_snapshot.py` + `turkey-git.json`: Syriaca.org data (places, persons, works TEI), Calfa Armenian inscriptions, UD Turkish-Kenet, UD Ottoman Turkish-TueCL, `datasets/` |
| `wikisource` | `logs/wikisource.log`, `logs/wikisource-pass2.log` | new `scripts/wikisource.py` + `turkey-wikisource.txt`: 19 pages with subpages (Nutuk in full, Fatih Kanunnamesi, Tanzimat, Kânûn-ı Esâsî, the Arabic Ottoman constitution, Kaynarca, Paris 1856, Sèvres, Morgenthau ch. 24, Herodotus I, Pliny, Yaqut, Nasir-i Khusraw, Rumi, De Amicis, Gautier, Catholic Encyclopedia Justinian), `texts/wikisource/` |
| `files-r5` | `logs/files-r5.log` | done (13 files): `turkey-r5-files.json`: EDAK beta 2025.2 (36.8 MB), İzmir open data (ancient cities 36, ancient buildings, museums 77; CC BY 4.0), 2 MDPI and 6 DergiPark CC BY articles, Law 6752 |
| `gertrude-bell` | `logs/gertrude-bell.log` | done: `turkey-r6-files.json`, the Turkey album GB/3/1/15/1 (manifest + 54 page images, IIIF 1600 px, all JPEG by magic bytes, CC BY-SA 4.0 per the manifest), `images/gertrude-bell/` |
| `tbmm-dspace` | `logs/tbmm-dspace.log` | new `scripts/tbmm_dspace.py` + `turkey-tbmm-dspace.txt`: TBMM Zabıt Ceridesi Devre 1 (2 PDFs, 386 MB) and Meclis-i Mebusan Dönem I-IV, `official/tbmm/` |

Images were checked by magic bytes (`write_file`). PDFs from files-r5 were checked for `%PDF`. The Montreux law 3056 URL returned a page, not a PDF, so the file and its manifest line were removed.

Licence caveat: three DergiPark articles rest on the journal statement quoted in the catalogue, which neither the article page nor the PDF shows. Re-check before reuse:
- Trakya 326395
- Mavi Atlas 297457
- Mavi Atlas 1052709

## For the founder (accounts, keys, bot checks)

**Bot checks and challenges, not bypassed**
- Library of Congress (Abdülhamid II albums, Photochrom, Bain, Matson): Cloudflare challenge.
- National Library of Israel: "Security Check".
- Finna: bot check.
- Museums Victoria: bot check.
- Qatar Digital Library IIIF: bot check.
- Deutsche Digitale Bibliothek and Heidelberg: Anubis checks, so the Gemini Heidelberg leads fail too.
- Open Context table exports: Anubis check (Çatalhöyük zooarchaeology, Troy and Sardis NAA, Avkat, Çadır Höyük).
- Gallica: Cloudflare challenge.

**Refusals and access limits**
- SALT Research: Cloudflare challenge, and NC-ND anyway.
- Open Book Publishers and OAPEN refuse scripted access: the Ottoman Arabic handbook, CC BY, DOI 10.11647/OBP.0208.
- HathiTrust full text sits behind a bot check: cite by link.

**Keys and tokens**
- SearchCulture.gr: the API now requires an apiKey. This affects the ELIA, Pontic and Sumela rows.
- MKG Hamburg: API key.
- Te Papa: API key.
- Paris Musées: token.
- Europeana: key.

**Terms and licences to ask about**
- TÜİK: reuse terms.
- iDAI.gazetteer: no data licence stated, so it is kept as cite-and-keep-ids.
- Open Heritage 3D: the pages say CC BY-NC, but DataCite says CC BY 4.0 for six South Area datasets. Downloads go only through an e-mail request form.

**For the Commons helper's next pass**
- Anefo (Nationaal Archief, CC0): add it via Commons.

**robots.txt `Disallow: /`, cite by link**
- e-rara.ch (10 rows).
- gams.uni-graz.at (QhoD, 3 rows).

## Still running when this file was written (resumable; rerun the same command)

- git snapshot (Syriaca data is copied file by file to the exFAT drive, slow): `cd /Volumes/LaCie/turkey-museum-raw && export MUSEUM_RAW=$PWD && HARVEST_MANIFEST=git python3 -u scripts/git_snapshot.py turkey > logs/git.log 2>&1`
- Wikisource, pass 1 and the chained pass 2 (picks up Kânûn-ı Esâsî): `HARVEST_MANIFEST=wikisource python3 -u scripts/wikisource.py turkey`
- Zenodo r2: `HARVEST_MANIFEST=zenodo-r2 python3 -u scripts/zenodo.py turkey-r2` (the TBMM speech-corpus parquet keeps failing with IncompleteRead; it gives up after five tries)
- TBMM archive: `HARVEST_MANIFEST=tbmm-dspace python3 -u scripts/tbmm_dspace.py turkey`; after it ends, `python3 -I scripts/ocr_needed_append_r2.py` appends the TBMM PDFs to the OCR list (chained already)
- IA page index: `python3 -u scripts/index_ia_books.py turkey`
