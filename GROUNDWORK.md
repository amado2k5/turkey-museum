# turkey.islam.museum: the ground work, folder by folder

Gathered on 26 December 2026 by Claude Code (Opus 5.5) and its helpers, for the builder of turkey.islam.museum. This
file says what each folder holds, which script made it, its licence and how to use it. The live counts are in
`groundwork-summary.json` (run `MUSEUM_RAW=$PWD python3 scripts/groundwork_summary.py` again for fresh numbers). Every
downloaded file has one line in a manifest under `manifests/` (`harvest_manifest-<harvester>.jsonl`) with its source,
URL, licence, sha256, size and time; `manifests/harvest_manifest.classified.jsonl` is all of them together, each line
with a licence class.

Several downloads were still running when this was written: their logs are in `logs/`, and `START-HERE.md` lists them.
Every script is resumable: it skips what its manifest already records, so you can run it again at any time. The figures
below are those of the freeze; the folders may hold more by the time you read this.

## The scope (founder, 26 December 2026)

Today's Turkey, Anatolia and Eastern Thrace, in every era, and every province, district, city, town and village. The
full list of periods, peoples and subjects is in section 2 of `docs/kickoff/fable-kickoff-prompt.md`. In short: the
Palaeolithic and Neolithic (Göbekli Tepe, Çatalhöyük); the Bronze Age (Troy, Kanesh, the Hittites); the Iron Age
kingdoms (Urartu, Phrygia, Lydia, Lycia, Caria, the Neo-Hittite states); the Persians and Alexander; the Hellenistic
kingdoms; Roman Asia Minor and early Christianity; Byzantium and Trebizond; the Armenian, Syriac and Georgian
kingdoms and churches; the Arab-Byzantine frontier; Manzikert, the Seljuks of Rum and the beyliks; the Mongols; the
Ottoman Empire from Söğüt to 1922; the War of Independence, Lausanne and the Republic to today. Every people and faith
of the land is a full strand. Contested chapters are told with labelled perspectives (founder's decision 2).

## Folders

| Folder | What it holds | Made by | Licence | How to use it |
|---|---|---|---|---|
| `existing-museum/turkey-records.jsonl` | 9,083 records of islam.museum (origin/main) that touch Turkey, 1,957 of them about Turkey itself | a one-off query of islam.museum's `data/` and `content/`, 26 Dec 2026 | the museum's own | Link to islam.museum, don't duplicate it. Islamic-era records stay owned by islam.museum |
| `wikidata/entities/`, `wikidata/entities-extra/` | Full Wikidata JSON for Turkey and its historical states (300,963 items), then a wider pass of 7,034 more (office holders, items tied to every historical state, one hop out from rulers and top people) | `scripts/wikidata.py turkey`, `scripts/wikidata_extra.py turkey` | CC0 | Don't read these raw: use the compact file |
| `index/wikidata/compact.jsonl.gz` | 307,989 items, one line each: labels in 26 languages (en 272,649; tr 243,825; ar 24,053; hy 21,839; fa 18,045; el 17,391; ku 11,405; diq 7,049; ota 360), statements with start and end qualifiers, dates with precision and calendar, coordinates, external ids, sitelinks | `scripts/wikidata_compact.py` | CC0 | The entity backbone. Wikidata is a source for facts (dates, places, ids), never for prose |
| `index/must-not-miss/` | Check lists so nothing important is missed, filtered to the land (the `land` block of `scripts/countries/turkey.json`): 228 states and dynasties, rulers for 107 of them (10,728 rows; rows with `linked_by` are leads), the top 1,499 people, 1,000 places, 800 buildings and sites, 798 events, 500 works | `scripts/must_not_miss.py turkey` | CC0 | Coverage tests: every item gets a record or a written reason why not. The lists are ranked by Wikidata sitelinks, which favour the modern and the famous: weigh the periods yourself |
| `index/gazetteer/` | 52,796 places of Turkey from Wikidata (52,011 with a Turkish name, 51,957 English, 1,464 Arabic), 45,761 with coordinates | `scripts/gazetteer.py turkey` | CC0 | Every province, district, town and village. GeoNames and OpenStreetMap were not fetched (their download hosts refuse robots). Join the provinces and districts from `places/admin-divisions/` |
| `places/` | geoBoundaries ADM1 and ADM2 for Turkey, Pleiades, the Ancient World Mapping Center layers, al-Thurayya, Natural Earth | `scripts/files.py turkey` | CC BY / CC BY / ODbL / CC BY / PD | Provinces, districts, and the ancient and early-Islamic layers |
| `datasets/syriaca/` | Syriaca.org's TEI data (places, persons, works of the Syriac world, every name and event footnoted) | `scripts/git_snapshot.py turkey` | CC BY 4.0 | Syriac Christian history; Syriaca's place records are a good model for place pages |
| `periods/periodo/` | The PeriodO dataset | `scripts/files.py` | CC0 | Period definitions with their sources |
| `books-public-domain/archive-org/` | Internet Archive items of `scripts/countries/turkey-books.json` (500: Ottoman chronicles, salnames, travellers, Byzantine and Armenian studies, the Türk Tarih Encümeni volumes) and `turkey-r2-books.json` (79 more, from Gemini's leads resolved against IA). Ottoman Turkish 207, English 158, German 55, French 42, Greek 24 and others | `scripts/books.py turkey`, `books.py turkey-r2` | PD; titles marked `read-only` are copyrighted or undated, read and cited, never reproduced | Search them through `index/books.sqlite`. Curation notes: `sources-raw/turkey-books-curation-notes.md` |
| `books-public-domain/aco/` | NYU's Arabic Collections Online: 402 volumes selected for Anatolia, the Ottomans, the Seljuks and their neighbours, each with its MARC record; `_selection.jsonl` lists them with why each was chosen | `scripts/aco.py turkey` (resume with `ACO_KARMS=` a clone of ACO's metadata repository) | PD (ACO's statement) | Arabic and Ottoman primary and secondary sources. OCR'd by the queue (below) |
| `index/books.sqlite` | Full-text search, page by page, of the Internet Archive books that carry a usable text layer, and of the Apple Vision OCR volumes as they are loaded | `scripts/index_ia_books.py turkey`, `scripts/index_ocr.py turkey` | built here | `SELECT v.folder, p.page, snippet(pages_fts,0,'[',']','…',10) FROM pages_fts JOIN pages p ON p.rowid=pages_fts.rowid JOIN volumes v USING(vol_id) WHERE pages_fts MATCH '...'`. The page is the scan leaf counted from 1. Rerun both scripts as downloads and OCR land |
| `sources-raw/turkey-ocr-needed.txt` | The Arabic-script PDFs (Ottoman Turkish, Arabic, Persian) whose Internet Archive text layer is noise, and every ACO volume | `scripts/index_ia_books.py`, the helpers | — | The OCR queue reads it |
| `ocr/` | Apple Vision OCR, one folder per book: `pages.json` and `book.txt` with `===== [pN] =====` page marks | `scripts/ocr_queue2.sh` (two workers, queue from `scripts/ocr_queue_build.py turkey`), loaded by `scripts/index_ocr.py turkey` | from PD books | Empty at the freeze: the workers start when Morocco's two end (`logs/run-ocr-after-morocco.sh`). Check a page against its scan before you quote it |
| `index/egypt-books-turkey-relevant.json` | 169 books in the Egypt library index (`/Volumes/LaCie/egypt-museum-raw/index/books.sqlite`) with 20 or more page hits on Turkey's place and state names | a one-off read-only query, 26 Dec 2026 | as in the Egypt index | Read them in place, in the Egypt index; don't copy it |
| `met-open-access/` | 2,429 objects of the Met made or found in Turkey, with CC0 images (3,249 false matches withdrawn) | `scripts/met.py turkey` | CC0 | Objects. False matches (the bird, Turkey red, "à la turque") are in `withdrawn-not-turkey.jsonl` |
| `cleveland-open-access/` | 1,384 Cleveland objects, 1,376 images | `scripts/cleveland.py turkey` | CC0 | Objects |
| `museums/` | The Smithsonian (8,145 records; its 350 images withdrawn, decision 25), the Rijksmuseum (records only; its images withdrawn, decision 26), Princeton (1,275 records, 271 images), the Wellcome Collection (330 images), the National Gallery of Art (179 records, 50 images), the Walters (843 records), the Art Institute of Chicago (337 records), Penn Museum (2,272 rows), Minneapolis (270 records) | `scripts/openmuseum.py`, `museums.py`, `smithsonian.py`, `rijksmuseum.py`, `ans.py`, `princeton.py`, `wellcome.py`, `nga.py`, `mia.py` | per record: CC0, PD, PDM, CC BY; metadata only where images are not open | Harvested by place. Report and refusals: `sources-raw/turkey-open-museums-report.md` |
| `images/commons/` | Wikimedia Commons sets (`scripts/countries/turkey-commons.json`: 187 sets of cities, monuments, historic photographs and photographers, decades; still running at the freeze), each image with a JSON of its licence, author and description | `scripts/commons.py turkey` | open licences only; 88 lines `nkcr` ("No restrictions") need the founder | Media for pages. Credit as the JSON says. The set of the Armenian genocide may hold photographs of the dead: review before use |
| `images/berlin-muenzkabinett/` | About 500 coin images of Anatolian mints from Berlin's Münzkabinett | `scripts/ikmk.py turkey` | PDM | Coins |
| `images/gertrude-bell/` | Gertrude Bell's Turkey album, 54 pages | the IIIF manifest of the album, fetched by the source-resolution helper | CC BY-SA 4.0 (IIIF manifest; the archive also sells high-resolution copies) | Early twentieth-century photographs of Anatolian sites |
| `images/dvids/`, `images/esa/`, `images/nasa/`, `images/nga/` | US government photographs (DVIDS, 20, earthquake relief), ESA satellite images (9), NASA images (78) and captions (71) | `scripts/dvids.py`, `esa.py`, `nasa.py`, `nga.py` | us-gov, CC BY-SA 3.0 IGO, PD | Pictures of the land and of the 2023 earthquake. DVIDS JSONs carry a caution about identifiable people |
| `maps/pcl/`, `maps/icgc/` | 182 Perry-Castañeda Library maps; 13 ICGC maps (4 Istanbul sheets in copyright skipped) | `scripts/files.py`, `scripts/icgc.py` | PD; Public Domain Mark | Base maps and old maps |
| `datasets/edh/`, `datasets/inscriptions/`, `datasets/itiner-e/` | 1,323 Latin inscriptions from Turkey (EDH); the Inscriptions of Aphrodisias (IAph2007, EpiDoc) and Oracc's Urartian corpus (eCUT); 2,359 Roman road segments in Turkey | `scripts/edh.py`, `files.py`, `itinere.py` | CC BY-SA; CC BY; CC BY-SA; CC BY | Greek, Latin and Urartian Anatolia |
| `datasets/cldf/`, `datasets/github/` | Language data for 67 languages of Turkey (WALS, Grambank, PHOIBLE, Glottolog, ASJP); five Universal Dependencies treebanks (Ottoman Turkish ×2, Turkish, Western Armenian, Kurmanji); Calfa's Armenian data was still downloading at the freeze | `scripts/cldf.py`, `git_snapshot.py` | CC BY, CC BY-SA | Languages and scripts |
| `datasets/zenodo/`, `datasets/mendeley/`, `datasets/huggingface/`, `datasets/izmir-open-data/` | Research data: the Kabadayı Ottoman gazetteer (16,296 places), the North Anatolian Fault, the 2023 earthquake ruptures and interferograms, Şanlıurfa obsidian, Konya mortars, migration figures, UAV building damage; 8 Hugging Face sets; İzmir's ancient cities, buildings and museums | `scripts/zenodo.py`, `mendeley.py`, `huggingface.py`, `files.py` | CC BY, CC BY-SA, CC0 | Lists in `scripts/countries/turkey-*.txt`; report `sources-raw/turkey-data-maps-report.md` |
| `datasets/elevation/`, `datasets/landcover/`, `datasets/noaa-ghcn/` | Copernicus DEM GLO-30 (143 tiles), ESA WorldCover 2021 (28 tiles), daily weather of 59 NOAA GHCN stations in Turkey | `scripts/files.py turkey-r3` | Copernicus DEM licence (free, with attribution); CC BY 4.0; CC0 | Terrain, land cover and climate for the map |
| `articles/pmc/`, `texts/articles/` | 36 open-access research articles (PMC), MDPI and DergiPark articles | `scripts/articles.py`, `files.py` | CC BY (three DergiPark articles rest only on the journal's statement: check before reuse) | Recent research to read and cite |
| `texts/sefaria/`, `texts/wikisource/` | Four Ottoman Jewish works in open versions; Wikisource texts in eight languages (Nutuk in full, treaties and their appendices; the Kânûn-ı Esâsî of 1876 was in the second pass at the freeze) | `scripts/sefaria.py`, `wikisource.py` | CC0, CC BY, PD; official texts | Primary texts |
| `modern/law/`, `official/tbmm/` | The constitutions of 1876, 1921, 1924, 1961 and 1982; founding laws; two Resmî Gazete issues; the Treaty of Lausanne (League of Nations Treaty Series vol. 28); TBMM pages; the minutes of the first Grand National Assembly and the Ottoman Chamber of Deputies (Ottoman script, on the OCR list) | `scripts/official_docs.py`, `files.py`, `tbmm_dspace.py` | official texts (Law 5846, article 31); PD | Modern history, quoted with the source |
| `modern/frus/`, `modern/historyatstate/` | 129 volumes of the Foreign Relations of the United States with Turkey or Ottoman chapters, as TEI, and 744 tables of contents; the State Department's visits and travels data | `scripts/frus.py`, `files.py` | PD (US government) | Diplomatic history. Screened on chapter titles only: screen passages for the hard block before use |
| `modern/usgs/` | USGS records of İzmit 1999 and Pazarcık and Elbistan 2023 | `scripts/usgs.py turkey` | PD | The earthquakes |
| `modern/world-bank/`, `modern/sport/` | World Bank indicators for Turkey; openfootball | `scripts/files.py` | CC BY 4.0; CC0 | Today's Turkey |
| `scripts-and-languages/` | Unicode charts of Old Turkic, Anatolian Hieroglyphs, Lycian, Carian, Lydian, Arabic, Armenian, Greek and Cuneiform, the UCD, and Noto fonts with their OFL texts | `scripts/files.py` | Unicode licence; OFL | Type and script support |
| `catalogue/web-sources.jsonl` | 304 web sources found by ChatGPT and Gemini, each with its use, licence and terms | `scripts/catalogue_build.py` | facts about sources | What exists and what you may take. The decision for every row is in `sources-raw/turkey-sources-resolution.jsonl` (already covered 78, harvested 99, read-and-cite 80, link-only 19, rejected 28) |
| `sources-raw/` | The chatbots' raw answers; the resolution of every catalogue row (contested sources carry a `side` field); 69 HathiTrust candidates (behind a bot check, not bypassed); Open Heritage 3D's licences; the helpers' reports; `decisions.md` | — | — | Background. Read `decisions.md` |
| `docs/kickoff/` | Founder decisions, the ChatGPT concepts (six concepts and twelve hard questions), the Egypt lessons, the Morocco groundwork log, the survey of digital museums of Turkey, the islam.museum survey, the kickoff prompt | — | — | Read `founder-decisions.md` first |
| `docs/making-of/` | The live board (`live-board/index.html` shows `making-of/live/status.js`) | copied from Morocco | — | Keep the board and the journal current |

## What is not here, and why

- GeoNames and OpenStreetMap extracts: their download hosts refuse robots (`robots.txt`). The gazetteer is Wikidata's.
- TÜİK census tables: no reuse terms were found. Read and cite.
- PHI Greek inscriptions and eDiAna: no bulk download offered or allowed. Read and cite.
- Behind bot checks, not bypassed: the Library of Congress, HathiTrust's full text, Gallica, SALT Research, the National
  Library of Israel, the Qatar Digital Library, the Deutsche Digitale Bibliothek, Finna, Museums Victoria, OAPEN.
- Keys or accounts needed (the founder's): Europeana, SearchCulture.gr, MKG Hamburg, Te Papa, Paris Musées.
- `robots.txt` says no: e-rara.ch, gams.uni-graz.at.
- Images not open or not reachable: the Art Institute of Chicago and the Walters (403 to scripts), Penn Museum (on
  request), Minneapolis (servers unreachable; terms unclear), the ANS (its `robots.txt` disallows ClaudeBot for the whole site: every record withdrawn, decision 24), the
  Smithsonian's images (`ids.si.edu` disallows every agent: withdrawn, decision 25).
- Most Turkish museum and archive sites are all rights reserved (`docs/kickoff/digital-turkey-museums-survey.md`):
  cited by link. Kültür Envanteri (CC BY-SA) is cited and its ids kept.
- Over the 2 GB limit per item, openly licensed: the Çatalhöyük photogrammetry, Kurmanji audio, the Harbetsuvan
  geophysics. Open Heritage 3D's Turkish datasets are CC BY-NC on their pages and need a request form.
- Copyrighted modern books, photographs and films: catalogued as `read-only` or link-only, not downloaded.
- Tweet datasets: left out for privacy.
- Nothing by or about the organisations on islam.museum's blocked list was gathered. The image harvesters also screen
  out files that name the armed groups Turkey lists (PKK, DHKP-C), ASALA and FETÖ, as a conservative screen.
