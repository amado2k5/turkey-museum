# turkey.islam.museum: data, maps, texts and modern sources (25 December 2026)

This is the ground work for the data, maps, texts and modern parts of turkey.islam.museum, which covers today's Turkey (Anatolia and Eastern Thrace) in every era. It follows the Morocco method: the same scripts, each changed in the smallest way to take a `turkey` argument, one manifest per harvester (`manifests/harvest_manifest-<name>.jsonl`), and one log per harvester in `logs/`. Every run exported `MUSEUM_RAW=/Volumes/LaCie/turkey-museum-raw`. The user agent was `islam.museum research (https://islam.museum)`. robots.txt was read on every host before the first request. Nothing was committed or pushed.

The counts below were taken from the manifests at the time of writing. Sizes are decimal MB.

## Totals

| Harvester (manifest) | Files | Size | Licence classes | State |
|---|---:|---:|---|---|
| PCL maps (`files-r2`, source pcl-maps) | 182 | 1,440.8 MB | us-gov 140, pd 42 | done |
| FRUS volumes (`files-r2`, source frus) | 129 | 840.7 MB | cc0 129 | done |
| FRUS tables of contents and selection (`frus`) | 745 | 12.9 MB | cc0 | done |
| ICGC Cartoteca maps (`icgc`) | 26 (13 maps and their metadata) | 88.4 MB | pdm | done |
| EDH Latin inscriptions (`edh`) | 1,329 | 7.9 MB | cc-by-sa | done |
| Itiner-e roads (`itinere`) | 3 | 25.8 MB | cc-by | done |
| Greek and cuneiform corpora (`files-r4`) | 4 | 10.5 MB | cc-by 2, cc-by-sa 2 | done |
| CLDF (`cldf`) | 48 | 14.3 MB | cc-by 39, cc-by-sa 9 | done |
| UD treebanks on GitHub (`github`) | 34 | 37.8 MB | cc-by-sa | done |
| Zenodo (`zenodo`) | 124 | 1,286.7 MB | cc-by | done |
| Mendeley Data (`mendeley`) | 787 lines so far | about 140 MB | cc-by | **running** |
| Hugging Face (`huggingface`) | 63 | 1,031.3 MB | cc-by 43, cc0 12, cc-by-sa 8 | done |
| PMC articles (`articles`) | 98 (36 articles × xml/pdf/json, less 3 dropped) | about 230 MB | cc-by | done |
| USGS earthquakes (`usgs`) | 580 | 1,959.1 MB | pd | done |
| NASA Image Library (`nasa-images`) | 198 lines (78 images with metadata) | about 330 MB | us-gov | done |
| NASA science.nasa.gov captions (`nasa-captions`) | 71 | 0.4 MB | us-gov | done |
| ESA (`esa`) | 18 (9 images and their metadata) | 121.8 MB | cc-by-sa (CC BY-SA 3.0 IGO) | done |
| DVIDS (`dvids`) | 40 (20 photos and their metadata) | 20.7 MB | us-gov | done |
| Sefaria (`sefaria`) | 14 | 32.8 MB | pd 6, cc0 6, cc-by-sa 2 | done |
| Turkish official texts (`official-docs`) | 28 | 28.3 MB | official 23, read-only 5 | done |

About 7.7 GB in all, with Mendeley still adding files.

## Source by source

### 1. Maps

**Perry-Castañeda Library, University of Texas** (`scripts/countries/turkey-r2-files.json` through `files.py`, folder `maps/pcl/`): 182 files, 1.44 GB, no errors.
- Licence: the PCL FAQ says "Most of the maps scanned by the University of Texas Libraries ... are in the public domain. No permissions are needed to copy them". Credit "University of Texas Libraries". Each manifest line also carries a note on the producer.
- `turkey-200k-k511/`: 63 sheets and the index. Series K511 / GSGS 4193 (War Office, 1941–42), reproduced by the Army Map Service. The Crown copyright has expired.
- `turkey-800k/`: 6 sheets and the index.
- `mediterranee-orientale-2m/`: 3 sheets and the index.
- `europe-500k/`: the İstanbul, İzmir and Rodi sheets and the index.
- Neighbouring series that cover Turkish ground:
  - `syria-200k-k521/`: Antioche and Djerablous.
  - `iraq-iran-253k-k501/`: Hakkari, Jazirat Ibn Omar, Mount Ararat, Van and Khoi.
  - `caucasia-253k-n561/`: Kars-Leninakan, Oltu, Erevan and Akhalkalaki.
  - `imw-1m/`: 10 International Map of the World sheets.
- `country/`: CIA and State Department maps:
  - Turkey maps from 1969, 1983, 2002 (wall map with gazetteer) and 2006.
  - The Atlas of the Middle East (1993).
  - Kurdish-area maps from 1986 and 1992.
  - City maps.
- `historical/`: Findlay 1849, Shepherd 1911/1923/1926, Miller 1913, Young 1916, Colbeck 1905, the Cambridge Modern History Atlas 1912, and the JRGS maps of 1836–1862.

**ICGC Cartoteca Digital** (`icgc.py turkey`, folder `maps/icgc/`): 13 maps kept, 4 refused, 88 MB.
- Turkey is in the `europa` collection (2,045 items, in pages) and the `monregions` collection. An `asia` collection does not exist (404).
- The script now follows a paged collection and reads an item's manifest only when its collection label passes a Turkey/Ottoman/Asia Minor pre-filter (62 + 74 items). An item is kept only when its rights field is public domain and its area or title names Turkey.
- Kept:
  - Turquie en Asie (Desbruslins).
  - Carte générale de la Turquie d'Asie.
  - Nouveau plan de Stamboul.
  - Acuratte Vurstellung der ... Residenz (Constantinople).
  - Plan du port d'Assemkalasi.
  - Turkey in Europe (Bartholomew; Letts's; the London series).
  - Carte de la Turquie d'Europe et de la Grèce moderne.
  - Turquie Européenne.
  - The Mediterranean and Turkish Empire.
  - Imperio bizantino intorno al mille (Vallardi).
  - Mapa del teatro de la guerra de oriente 1877.
- Refused: four "Istambul" sheets (europa-2959, 2966, 2980, 3007) marked In Copyright (rightsstatements InC/1.0). They are listed for linking only.
- robots.txt (on cdm21055.contentdm.oclc.org) disallows only `/digital/.../search/` paths. The IIIF manifests and images are allowed (Crawl-Delay 1).

### 2. FRUS (Foreign Relations of the United States)

- Source: HistoryAtState/frus on GitHub, pinned at commit `e971439bc93cff20e2e72f7ed8a70118b336b954`, through raw.githubusercontent.com. history.state.gov was not used (Crawl-delay 20).
- Licence: LICENSE.md says U.S. public domain, plus CC0 1.0 worldwide.
- `scripts/frus.py` (new) saved all 744 HTML tables of contents to `modern/frus/toc/` and matched their entries against a Turkey/Ottoman pattern. The pattern covers Turk-, Ottoman, Constantinople, Dardanelles, Bosporus, the Straits, Smyrna, Lausanne, Anatolia, Armenia, Kurd-, Cyprus, the Sublime Porte, Ankara/Angora, İstanbul, the Baghdad Pact and CENTO.
- 129 volumes matched (0.84 GB XML). They span 1861 to the 1977–80 volumes; the most matches are in 1942 v4 and 1943 v4 (Near East), 1894, 1906 and 1923.
- The selection, with matching chapter heads per volume, is in `modern/frus/_selection.json`.
- Hard block: a volume whose table of contents names a designated organisation is dropped whole. The pattern covers islam.museum's blocked list and the armed groups Turkey lists (see `scripts/frus.py`). None of the 129 matched.
  - Only the chapter titles were screened. The full text of a volume may still mention such groups in passing.
  - Any material drawn from these volumes for the museum must be screened again at the passage level.

### 3. Inscriptions and roads

**EDH (Epigraphic Database Heidelberg)** (`edh.py turkey`, `datasets/edh/`): 1,323 inscriptions with find-country Turkey.
- Contents:
  - 1,323 text records, 853 person records, 545 geography records and 935 bibliography records.
  - 1,323 EpiDoc XML files.
  - An outline of 9 Roman provinces.
- Licence: CC BY-SA 4.0.
- Rows are filtered by land `tr` only, because the Roman provinces also reach Greece, Bulgaria, Syria and Iraq.

**Itiner-e** (`itinere.py turkey`, `datasets/itiner-e/`):
- 2,565 of 17,211 road segments fall in the box 25.6–44.9 E, 35.8–42.2 N.
- 2,359 of those are inside Turkey's outline (geoBoundaries TUR ADM1). Each segment is flagged `in_country`.
- Licence: CC BY 4.0.

**Greek and cuneiform corpora** (`scripts/countries/turkey-r4-files.json`, `datasets/inscriptions/`):
- *Inscriptions of Aphrodisias 2007* (IAph2007): the EpiDoc XML zip (3.9 MB) from King's College London figshare, DOI 10.18742/28256156.v1. CC BY 4.0.
- *Oracc eCUT* (Electronic Corpus of Urartian Texts): the JSON zip (6.6 MB, 843 members) and its home page. CC BY-SA.
  - Python's SSL failed on Oracc's incomplete certificate chain, so the two files were fetched with curl, which checked the certificate against the system trust store. Certificate checks were never switched off.
- *TLHdig* (the Hittite corpus, Mainz) came from Zenodo (below).
- Read-only, not downloaded:
  - **PHI Greek Inscriptions** (inscriptions.packhum.org): robots.txt disallows `/inscriptions`, `/search/` and `/concordance/`, and the home page answers 403. There is no bulk download, so it is read and cited only.
  - **eDiAna** (dictionary of the minor Anatolian languages): an older document says CC BY-SA 4.0, but there is no bulk export, so it was not crawled.
  - **InsAph web** (insaph.kcl.ac.uk) was unreachable. The figshare zip covers it.

### 4. Languages (CLDF)

`cldf.py turkey` (`datasets/cldf/`): 67 languages, or 665 languoids counting dialects.
- The base set is Glottolog languages with country TR. Ancient and minority languages were added by name: Hittite, the Luwians, Lycian A, Milyan, Lydian, Carian, Phrygian, Urartian, Hattic, Palaic, Sidetic, Pisidian, Galatian, Hurrian, Ottoman Turkish, Classical Armenian, Cappadocian Greek, Pontic, Ladino, Laz, Ubykh, Turoyo and Domari.
- Four names have no Glottolog match: "ancient greek", "lycian b", "old armenian" and "zazaki". Zazaki is covered anyway: Glottolog's TR set holds it as Zaza (zaza1246, with Dimli diml1238 and Kirmanjki kirm1248). Ancient Greek, Lycian B and Old Armenian are not in the set and can be added by glottocode in a later pass.
- Rows per dataset:

| Dataset | Rows | Licence |
|---|---|---|
| Glottolog | 665 languages, 4,134 values, 2,219 names | CC BY 4.0 |
| WALS | 42 languages, 1,571 values, 272 examples | CC BY 4.0 |
| Grambank | 18 languages, 3,468 values | CC BY 4.0 |
| ASJP | 105 languages, 5,473 forms | CC BY 4.0 |
| PHOIBLE | 22 languages, 2,626 values | CC BY-SA 3.0 |

**Universal Dependencies treebanks** (`github_files.py turkey`, `datasets/github/`). Each README says "License: CC BY-SA 4.0"; only the .conllu files, LICENSE, README and stats were taken.
- UD_Ottoman_Turkish-BOUN
- UD_Ottoman_Turkish-DUDU
- UD_Turkish-BOUN
- UD_Western_Armenian-ArmTDP
- UD_Northern_Kurdish-Kurmanji

### 5. Research data and articles

**Zenodo** (`zenodo.py turkey`, list `scripts/countries/turkey-zenodo.txt`, 22 records, `datasets/zenodo/`).
- Method:
  - robots.txt disallows `/api` and `/search` (Crawl-delay 10) but allows `/api/records/*/files`.
  - Records were found through the DataCite API (prefix 10.5281). Each record was read from `/records/<id>/export/json` and its files from `links.content`, at 1 request per 10 s.
  - A concept id is resolved to its latest version. Only CC0, CC BY and CC BY-SA are kept, and records over 2 GB are skipped.
- Saved so far:

| Record | Files | Size | Note |
|---|---:|---:|---|
| TLHdig Hittite corpus | 1 | 79 MB | |
| Ottoman NFS gazetteer (Kabadayı) | 1 | | |
| Bursa 1840s population microdata | 2 | 31 MB | |
| Bursa temettuat geosample | 1 | | |
| Temettuat cultivation, 6 regions | 1 | | |
| LATOC Ottoman Turkish–Latin corpus | 8 | | |
| Luwian Site Atlas, western Anatolia | 34 | 3.1 MB | see caution |
| Tepecik-Çiftlik macrolithics | 6 | | |
| Çatalhöyük agropastoral model | 3 | | |
| Çatalhöyük reconstructed houses images | 1 | 707 MB | |

- **Caution on the Luwian Site Atlas:** it is from Luwian Studies (E. Zangger), whose thesis of a "Luwian civilisation" is contested by most Anatolian archaeologists. The site data can be used as a gazetteer. The interpretation must be a labelled perspective, never the museum's voice.
- Skipped:
  - Çatalhöyük photogrammetry images (3686972): 9.97 GB, over the limit.
  - LOTUC corpus (15307154): the record has no files.
  - Temettuat animals (13220611): 0 files came back as open.
- Saved after the first draft of this report: Şanlıurfa Neolithic obsidian (2 files, 33 MB), Konya Byzantine opus sectile mortar (12 files, 29 MB), North Anatolian Fault Holocene record (27 files, 219 MB), Elbistan 2023 surface rupture (2 files), Kahramanmaraş 2023 geospatial data (1 file, 25 MB), 2023 interferograms and fault traces (2 files, 147 MB).
- Failed: Çatalhöyük 360 images (3666678, one 2.08 GB zip). Zenodo cut the connection every time (IncompleteRead), and the script gave up after 5 tries; the partial file was deleted. It is CC BY and can be tried again.
- Also skipped: Harbetsuvan PPNB geophysics (18979006), 6.13 GB, over the limit. Urban scaling in ancient southwest Asia: 0 open files came back.
- Self-published speculative records were left out on purpose.

**Mendeley Data** (`mendeley.py turkey`, `turkey-mendeley.txt`, `datasets/mendeley/`). Uses `/public-api/`, because robots.txt disallows `/api/`. All CC BY 4.0.
- Ottoman migration figures: 2 files.
- Kahramanmaraş 2023 satellite images: 124.7 MB.
- UAVs-TEBDE 2023 building-damage set: 1,639 files, still running. A few .jpg files are refused because their bytes are not images (`NotAnImage`, for example 1_108.jpg, 2_117.jpg, 2_126.jpg, 2_20.jpg).
- Left out: the tweet datasets (personal data of private people) and a crack-image set (off topic).

**Hugging Face** (`huggingface.py turkey`, `turkey-huggingface.txt`, `datasets/huggingface/`):

| Dataset | Files | Size | Licence |
|---|---:|---:|---|
| UD Ottoman Turkish DUDU (enesyila) | 4 | 2.2 MB | CC BY-SA 4.0 |
| CHURRO Ottoman Turkish subset | 3 | 550 MB | CC BY 4.0 |
| Osmanlıca Ekmek ve Nişasta Kitabı | 18 | 3.5 MB | CC BY 4.0 |
| XyperAI Ottoman | 2 | 8.4 MB | CC BY-SA 4.0 |
| Salom Ladino articles | 2 | 1.0 MB | CC BY 4.0 |
| Tatoeba Ladino | 16 | | CC BY 4.0 |
| Zazaki speech (genc) | 8 | 455 MB | CC0 |
| Old Turkic corpus | 2 | 10.9 MB | CC0 |

- Skipped: Kurmanji open audio, 50.4 GB (over 2 GB).
- Link only: the NC sets (the OttomanNLP gazetteer and printed pages, Kotek37) and the sets with no stated licence.

**PMC articles** (`articles.py turkey`, `articles/pmc/`): 36 CC BY articles kept, each as XML, PDF and metadata JSON.
- Topics: Çatalhöyük, Göbekli Tepe and Karahan Tepe, Aşıklı and Boncuklu, Neolithic ancient DNA, Hittite climate and collapse, Kültepe tin, Byzantine and Late Antique Anatolia, Ottoman public health, the Patriarch Sylvester's petitions, Hagios Panteleimon, İzmit 1999 and İstanbul seismic hazard, and Kahramanmaraş 2023 (landslides, response, health).
- Method: Europe PMC searches with `LICENSE:"cc by"`, at most 4 new articles per query, at 1 request per 10 s (EBI's crawl delay).
- Dropped on review as off topic: PMC13739612 (Palestinian patients in Lebanon), PMC13141018 (a paediatric cohort) and PMC9943996 (a history of nasal surgery). They are recorded as `exclude` in the script.

### 6. The land and modern life

**USGS** (`usgs.py turkey`, `modern/usgs/`, public domain):

| Event | Files | Size |
|---|---:|---:|
| İzmit 1999-08-17 (usp0009d4z) | 192 | 1,097 MB |
| Kahramanmaraş–Pazarcık 2023-02-06 (us6000jllz) | 192 | 558 MB |
| Elbistan 2023-02-06 (us6000jlqa) | 193 | 304 MB |

- What the files are: ShakeMap, PAGER, finite fault, DYFI and origin products.
- Failed:
  - One İzmit ShakeMap atlas link (HTTP 400). The USGS link is malformed, as it was in Morocco.
  - The PAGER `onepager.log` and `event.log` files of both 2023 events, after 6 tries. These are debug logs, not data.
- Files over 50 MB are now streamed to disk.

**NASA** (public domain):
- Image Library (`nasa.py turkey images`, `images/nasa/library/`): 78 images kept. Examples: Mount Ararat, the Bosporus and İstanbul, the Dardanelles, the İzmit 1999 interferogram, the Atatürk Dam, Lake Salda, Kayseri, the Gulf of Antalya, the Sea of Marmara blooms, and the Türkiye Artemis Accords signing.
  - 24 were refused by the script's credit rules (third-party or partner-agency credits).
  - 12 were dropped on review: wild turkeys and Thanksgiving, crew portraits, the Sinai and STS views that only name Turkey. They are listed in `OFF_TOPIC["turkey"]`.
- Captions (`nasa.py turkey captions`, `images/nasa/captions/`): 71 caption pages from science.nasa.gov, saved as text only. assets.science.nasa.gov disallows all robots, so the images on these pages were not downloaded. Examples: Earth Observatory pages on Pamukkale, Tuz Gölü, Nemrut, Göreme, the Aras, Antakya at night before and after 2023, the fires, floods and dust storms, and the İstanbul pages.
  - Two were dropped: a Morocco drought page, and Bosporus Planum, which is on Mars.

**ESA** (`esa.py turkey`, `images/esa/`): 9 images kept, all under CC BY-SA 3.0 IGO. 9 were refused for licence or credit (ESA Standard Licence only, or a third-party credit).
- İstanbul (2 images, one in a large version).
- The Bosporus Strait.
- "Cold Turkey" (snow).
- Fire smoke over Turkey.
- Progress on the third Bosphorus bridge.
- The Türkiye–Syria interferogram.
- Destruction in Antakya.
- The İskenderun port fire.

**DVIDS** (`dvids.py turkey`, `images/dvids/`): 20 photos, public domain U.S. government works.
- What they show: 2023 earthquake relief only.
  - CH-47 aid flights from İncirlik to Göksun and Hatay.
  - The handover of the Antakya field hospital to the Turkish Ministry of Health.
- Each JSON carries the caution: "Identifiable people, including children: review likeness and child-protection rules before publication; do not imply endorsement."
- How they were found: robots.txt disallows `/search/`, so the first ids came from a web search and the script followed related-image links from them. Only culture and humanitarian topics are allowed; weapons and exercises are refused, and the hard-block regex is applied.

**Sefaria** (`sefaria.py turkey`, `texts/sefaria/`): works of Ottoman Jewish scholarship, in openly licensed versions only.
- Shevet Musar (Elijah ha-Kohen of İzmir): 2 of 2 versions.
- Mizrachi (Elijah Mizrachi, Constantinople): 2 of 3.
- Beit Yosef (Karo began it in Edirne): 5 of 10.
- Yefeh To'ar on Vayikra Rabbah (Samuel Jaffe Ashkenazi): 1 of 2.
- The versions left out are NC or in copyright.
- Me'am Lo'ez is not on Sefaria.

### 7. Official texts

**Licence basis:** Turkish Law 5846, Art. 31 excludes laws, regulations and court decisions from copyright. All three Turkish hosts allow robots:
- resmigazete.gov.tr and mevzuat.gov.tr have Noindex rules for named search engines only.
- www.tbmm.gov.tr has an empty robots.txt.
- cdn.tbmm.gov.tr has none (404).

Fetched at 1 request per 3 s (`official_docs.py turkey`, `modern/law/`). Every PDF was checked to start with `%PDF`.
- **Constitutions** (`modern/law/constitutions/`):
  - 1876 Kanun-ı Esasi: Ottoman original and Turkish transcription.
  - 1921 Teşkilat-ı Esasiye: Ottoman and Turkish.
  - 1924 Teşkilat-ı Esasiye: Ottoman and Turkish.
  - 1961 Constitution: original.
  - 1982 Constitution: Law 2709 as first published, and the current text from mevzuat (1.5.2709).
  - The 1982 constitution as amended in 2017, in English, was already in this folder from Constitute (another harvester). It was not touched.
- **Resmi Gazete** (`modern/law/resmi-gazete/`): no. 17863 (9 Nov 1982, the constitution) and no. 22 (10 Sep 1923, the Lausanne laws).
- **Founding laws** (`modern/law/founding-laws/`):

| Law | Year | Subject |
|---|---|---|
| 340 | 1923 | Approval of the Treaty of Lausanne |
| 430 | 1924 | Tevhid-i Tedrisat |
| 431 | 1924 | Abolition of the caliphate |
| 671 | 1925 | Hat law |
| 677 | 1925 | Closure of tekkes, zaviyes and tombs |
| 1288 | 1928 | International numerals |
| 1353 | 1928 | Turkish alphabet |
| 2525 | 1934 | Surname law |
| 2590 | 1934 | Abolition of titles |
| 2596 | 1934 | Religious attire |
| 5846 | 1951 | Intellectual and artistic works |

- **Treaty of Lausanne:** League of Nations Treaty Series vol. 28 (1924, 12.6 MB, 632 pages) from treaties.un.org. robots.txt sets a crawl delay of 2 s, which was kept. The MFA page for the treaty has moved, and this volume covers it.
- **TBMM pages:** 5 constitution pages (HTML) with the Assembly's editorial notes, classed *read and cite*. The constitutional texts in them are official texts.
- **TÜİK:** robots.txt on veriportali.tuik.gov.tr allows everything, but no open-licence or reuse terms page was found, only micro-data rules and an expectation of attribution. **No census table was fetched.** TÜİK is listed as read and cite until the founder checks its terms.

## robots.txt by host

| Host | robots.txt | Effect |
|---|---|---|
| maps.lib.utexas.edu | none (404) | used |
| cartotecadigital.icgc.cat / cdm21055.contentdm.oclc.org | disallows `/digital/.../search/`; Crawl-Delay 1 | IIIF used |
| raw.githubusercontent.com, api.github.com, codeload.github.com | none | used, 1 request/s |
| history.state.gov | Crawl-delay 20 | not used (GitHub copy) |
| edh.ub.uni-heidelberg.de | none | used |
| itiner-e.org | disallows login only | used |
| ndownloader.figshare.com, api.figshare.com | none | used |
| kcl.figshare.com | timed out | not used |
| oracc.museum.upenn.edu | no real robots file (HTML page) | used, through curl (certificate chain) |
| inscriptions.packhum.org | disallows `/inscriptions`, `/search/`, `/concordance/`; home page 403 | not used (read-only) |
| insaph.kcl.ac.uk | unreachable | not used |
| zenodo.org | Disallow `/api`, `/search`; Allow `/api/records/*/files`; Crawl-delay 10 | used within those rules |
| api.datacite.org | none | discovery |
| data.mendeley.com | disallows `/api/` | `/public-api/` used |
| huggingface.co | Allow / | used |
| www.ebi.ac.uk | Crawl-Delay 10 | used at 1 request per 10 s |
| earthquake.usgs.gov | none | used |
| images-api.nasa.gov | none | used |
| science.nasa.gov | allowed | captions used |
| assets.science.nasa.gov | Disallow / | images not fetched |
| www.esa.int | empty Disallow | used |
| www.dvidshub.net | disallows `/search/`, `/download/`, `/ajax/`, `/tags/`, `/map/` and others | photo pages only |
| www.sefaria.org | disallows activity, login, register | used |
| www.resmigazete.gov.tr, www.mevzuat.gov.tr | Noindex for named engines only | used, 1 request per 3 s |
| www.tbmm.gov.tr | empty | used |
| cdn.tbmm.gov.tr | none | used |
| www.mfa.gov.tr | `User-agent: *` with no rules | page moved; not needed |
| treaties.un.org | Crawl-delay 2 | used |
| veriportali.tuik.gov.tr | Allow / | terms unclear; nothing fetched |
| GeoNames dumps, Geofabrik .osm.pbf | disallowed | not fetched (as instructed) |

## Refused, skipped or read-only

- ICGC: four İstanbul sheets marked In Copyright. Link only.
- PHI Greek Inscriptions and eDiAna: read and cite only (no bulk export permitted or offered).
- Zenodo:
  - Çatalhöyük photogrammetry, 9.97 GB: over the limit. It is open (CC BY), so a founder decision could fetch it later.
  - LOTUC: no files. Temettuat animals: 0 open files.
- Hugging Face: Kurmanji open audio, 50.4 GB (over the limit, CC BY). The NC and unlicensed sets are link only.
- Mendeley: tweet datasets (privacy) and a crack-image set (off topic).
- Mendeley UAV: a few .jpg files that are not images.
- USGS: one malformed atlas link, and the PAGER debug logs.
- Sefaria: NC and in-copyright versions. Me'am Lo'ez is not on the site.
- TÜİK census tables: terms not found.
- NASA images on assets.science.nasa.gov (robots.txt): captions only.
- Accounts or keys: no source here needed an account or a key, so the founder has nothing to sign up for from this part.

## Hard block on terrorist organisations

- No material by, about or sympathetic to a designated organisation was kept.
- FRUS: any volume whose table of contents names such a group is dropped whole. The full text of the kept volumes may still mention them in passing, so passages must be screened before use.
- DVIDS: a hard-block regex is applied to each image, and combat topics are refused.
- The articles and images reviewed by hand contained no such material.

## What is still running and how to resume

Zenodo finished after the first draft (PID 93812 has exited). Every harvester is resumable; Zenodo can be re-run the same way (`HARVEST_MANIFEST=zenodo python3 -u scripts/zenodo.py turkey`) to try the 360 zip again. It reads the manifests and skips what is already saved.

| Harvester | PID | Log | Resume |
|---|---|---|---|
| Mendeley (UAVs-TEBDE) | 94574 | `logs/mendeley.log` | `cd /Volumes/LaCie/turkey-museum-raw && export MUSEUM_RAW=$PWD && HARVEST_MANIFEST=mendeley python3 -u scripts/mendeley.py turkey > logs/mendeley-2.log 2>&1` |

Every other harvester in this report has finished.

## Scripts changed or added (in `scripts/`)

- **New:**
  - `frus.py`.
  - `countries/turkey-r2-files.json` (PCL and FRUS).
  - `countries/turkey-r4-files.json` (IAph2007, eCUT).
  - `countries/turkey-zenodo.txt`, `turkey-mendeley.txt` and `turkey-huggingface.txt`.
- **Changed, each with a Turkey entry and the Morocco path left unchanged:**
  - `edh.py`.
  - `itinere.py`: box, outline and point-in-polygon.
  - `cldf.py`: extra languages added by name.
  - `usgs.py`: files over 50 MB are streamed to disk.
  - `zenodo.py`: the record JSON export, concept ids, the crawl delay, streaming and the 2 GB cap.
  - `mendeley.py`.
  - `articles.py`: a per-query cap, a CC BY filter, the EBI crawl delay and an `exclude` list.
  - `sefaria.py`.
  - `official_docs.py`: the Turkey block.
  - `icgc.py`: paged collections and a label pre-filter.
  - `nasa.py`, `esa.py` and `dvids.py`: queries, places, off-topic lists and seeds. In `nasa.py`, the caption test's country word is no longer fixed to Morocco.
  - `github_files.py`: UD treebanks, and keeping files by suffix.
- **`common.py`, a licence-class fix:** the `us-gov` pattern used to match "CIA" and "CRS" inside other words ("offi**cia**l", "s**cia**dv" in DOIs), so it now uses word boundaries.
  - I corrected the classes in my own manifests: 23 official-docs lines, 6 articles lines and 1 PCL line.
  - Other harvesters' manifests (Egypt, Morocco and the other Turkey helpers) may hold lines labelled `us-gov` wrongly by the same bug. Re-derive them with `common.license_class()` before any licence audit.

macOS `._*` files were deleted only in the folders this work created (4,743 files, plus 9 next to my own files in `modern/law/constitutions/` and the folder entry for `tbmm-pages`). Mendeley is still writing and will leave new `._` files in `datasets/mendeley/`; delete them there once it finishes. In `modern/law/constitutions/`, which already held another harvester's file, only the `._` files next to my own files were deleted. The Morocco folder was only read, never written to.
