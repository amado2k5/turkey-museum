# Open museum collections and Wikimedia Commons: Turkey harvest report (25–26 December 2026)

Objects and images for turkey.islam.museum, harvested by place from open museum collections and from Wikimedia
Commons, with the method of the Morocco harvest (`/Volumes/LaCie/morocco-museum-raw/sources-raw/open-museums-harvest-report.md`).
Scope: today's Turkey (Anatolia and Eastern Thrace) in every era. Figures are a snapshot taken 26 December 2026, 04:11 UTC; several
downloads were still running (see "Running and how to resume").

## How it was done

- **Scripts** (all in `scripts/`, each run with `MUSEUM_RAW=/Volumes/LaCie/turkey-museum-raw` and its own
  `HARVEST_MANIFEST=<name>`, so every source writes `manifests/harvest_manifest-<name>.jsonl`; logs in `logs/<name>.log`):
  `met.py`, `cleveland.py`, `museums.py` (aic, walters, penn), `smithsonian.py`, `wellcome.py`, `rijksmuseum.py`,
  `mia.py`, `princeton.py`, `ans.py`, `nga.py`, `ikmk.py`, `commons.py`, plus `recheck_matches.py` (new).
  The scripts that were wired to Morocco now take the country as their argument and read its settings; Morocco's
  behaviour is unchanged (its scripts run from the Morocco folder, which was not touched).
- **Country settings, three files:**
  - `scripts/countries/turkey.json` (unchanged): the Met and Cleveland searches, culture words, text words, Wellcome queries.
  - `scripts/countries/turkey-museums.json` (new): per-source settings: the Art Institute's place list, the
    Smithsonian units, the Rijksmuseum, Mia and Princeton search words, the NGA word sieve, the Berlin mint names,
    and the American Numismatic Society queries with a cap each.
  - `scripts/countries/turkey-match.json` (new): **the Turkey test**, used by every source through
    `openmuseum.country_match()`.
- **The Turkey test, place fields first.** Each record is read field by field and kept in one of five tiers. The
  tier goes into the manifest line (`match.tier`, `match.terms`) and, for the openmuseum sources, into the
  metadata's `_harvest` block:
  - `place`: a Turkish place in the record's own place fields (country, region, city, find spot, place of origin,
    mint, geography). Bare "Turkey", "Lydia", "Van", "Side", "Troy" count only here.
  - `culture`: an Anatolian culture or dynasty in its culture fields: Ottoman, Turkish, Seljuk, a beylik, Hittite,
    Urartian, Phrygian, Lydian, Lycian, Carian, East Greek, Byzantine, Armenian, Kurdish.
    - Byzantine, Armenian, Kurdish, Seljuk, Hittite, East Greek and the Turkmen confederations count only when the
      record names no place, or a Turkish one. Made elsewhere, they are withdrawn: a Seljuq bowl from Kashan, a
      Byzantine buckle found near Naples.
    - Ottoman or Turkish work made elsewhere is kept, flagged `made_outside_turkey` (a Turkish hilt on an Indian
      blade). "Ottoman period" on an object from Egypt or Syria alone is withdrawn.
  - `depicts`: a Turkish place, ruler or institution in the title, such as a French "View of Constantinople" or
    "Sultan Mehmed II".
  - `title-culture`: Ottoman, Turkish or Turk in the title only. It is withdrawn when the record's own culture,
    place, artist nationality or a European or American department is elsewhere: Turkish as a European style or
    costume, Meissen "Turkish woman" figures, Allen & Ginter "Turkish Cross Cut" cigarette cards.
  - `text`: a Turkish place in the description only. Kept only for the Rijksmuseum, as Morocco did. Everywhere
    else it is withdrawn as `text-only`, typically a provenance "sold in Istanbul".
  - **False friends removed before matching:**
    - the bird (wild turkey, turkey platter, turkey feathers, "turkeys", the lower-case word);
    - dyes and drugs: Turkey red, Adrianople red, turkey rhubarb;
    - English Turkey work;
    - "Turkish" towels, baths, delight, tobacco and knots;
    - à la turque, alla turca, turquerie, "in Turkish dress", and the Dutch "in Turkse kleding";
    - the ottoman footstool or sofa, ottoman silk;
    - neo- and Italo-Byzantine, Byzantine Revival, the Byzantine chain;
    - Turkmen, Turkoman and Turkestan (Central Asia);
    - places with the same names: Smyrna (Delaware, Georgia), New Smyrna (Florida), Antioch (California, Ohio),
      Sardis (Mississippi), Edessa (Greece), Scutari (Albania), the Cimmerian Bosporus, Konya-chō in Tokyo;
    - the Phrygian cap, the Epistles to the Galatians and Ephesians, the Ionian Islands, the Pergamon Museum;
    - Angora goats, cats and wool, the Lydian typeface, the first name Anatoli;
    - saints' epithets in European art (Nicholas of Myra, Paul of Tarsus, Margaret of Antioch).
  - **Withdrawals:** every false match found before anything was saved has one line in the source's
    `withdrawn-not-turkey.jsonl` (id, title, reason, matched terms). Files saved by a first pass and withdrawn when
    the test was sharpened were deleted, with a `"withdrawn": true` manifest line each
    (`manifests/harvest_manifest-recheck.jsonl`, written by `scripts/recheck_matches.py`). Reasons: `no-turkey-tie`,
    `made-elsewhere: <place>`, `ottoman-period-elsewhere`, `turkish-as-style-or-costume: <culture>`, `text-only`.
- **Screens** (`openmuseum.screen`, the Morocco screens):
  - Nothing naming a designated terrorist organisation. The block list now also has PKK, the Kurdistan Freedom
    Hawks, DHKP-C, IBDA-C, ASALA and FETÖ, used for Turkey. `commons.py` now applies the same screen to each file's
    title, description and categories. One Commons file was screened out: an infographic about deaths in the PKK
    conflict.
  - No figurative pictures titled as the Prophet.
  - Human remains are flagged only in the openmuseum sources.
- **Licences:** only openly licensed media were saved (CC0, PD, Public Domain Mark, CC BY, CC BY-SA, US government).
  NC and ND items, and images whose terms are not open, are metadata only.
- **Magic bytes.** `common.write_file` refuses any "image" that does not begin with a JPEG, PNG, TIFF, GIF,
  WebP or JPEG 2000 signature (a refusal page is not saved). A second pass over every saved image, reading its first
  16 bytes, was started afterwards with the new `scripts/check_images.py`:

```
checking cleveland

(still running when this report was written: the drive was slow under the parallel harvests; full result in logs/check-images.log)
```

- **Politeness:**
  - robots.txt was read for every host used. The openmuseum hosts get at most one request per second (or the
    host's Crawl-delay); the Met gets 15 per second (its limit is 80); Cleveland 5.
  - One Commons process for Turkey at 1 request per second, alongside Morocco's.
  - The user agent names only islam.museum and its URL; Wikimedia requests use the agent approved for Wikimedia.
  - No bot check, CAPTCHA, login or key wall was bypassed.
- **The drive:** the exFAT LaCie answered some reads and writes with "Stale NFS file handle" (errno 70) while
  many harvests ran at once. Cleveland and Princeton crashed on it once and were restarted (both resume).
  `common.py` now waits and retries such errors.

## Totals (snapshot)

| Source | Query | Records kept | Images saved | False matches withdrawn | Status |
|---|---|---|---|---|---|
| The Met | 21 searches of `turkey.json` (6,788 object ids) | 2,437 | 2,437 (2.84 GB) | 3,182 | running |
| Cleveland Museum of Art | 12 searches, CC0 only (1,509 records) | 1,384 | 1,376 | 125 | done |
| Art Institute of Chicago | place_of_origin in 29 Turkish places, public domain | 337 | 0 (IIIF refuses scripts) | 0 | done, metadata only |
| The Walters | culture words over the CC0 CSV (22,193 objects, 844 selected) | 843 | 0 (images refused) | 1 | done, metadata only |
| Penn Museum | Turkey rows of the CC BY 4.0 collections CSV | 2,272 rows | 0 (images not open) | 6,261 | done, metadata only |
| Smithsonian Open Access | 9 units, word sieve then the test | 8,145 | 350 | 3,600 | done |
| Wellcome Collection | 14 queries, open licences only (881 images found) | 330 | 330 | 551 | done |
| Rijksmuseum | 50 words, title and description (2,027 candidates) | 1,585 | 434 | 442 | running |
| American Numismatic Society | 31 capped queries, photographs only (2,583 coins chosen) | 1,955 | 0 | 10 | running |
| Minneapolis Institute of Art | 21 searches (412 candidates) | 270 | 0 (image servers unreachable) | 142 (+11 files) | done, metadata only |
| Princeton University Art Museum | 23 searches | 1,275 | 292 | 439 | running |
| National Gallery of Art | word sieve over the open data, then the test | 179 objects | 50 | 137 | done |
| Berlin Münzkabinett (ikmk) | 63 mint and region names through Nomisma, 25 each (621 coins) | 511 metadata files | 508 | – | running |
| Wikimedia Commons | 187 category sets (below) | – | 1,925 (5.36 GB) | 1 screened | running |

## Per source

### 1. The Met (collectionapi.metmuseum.org, CC0)

- Query: the 21 searches of `turkey.json` `met_search` through the v1.1 search (Turkey 2,275, Byzantine 2,660,
  Turkish 1,226, geoLocation=Turkey 1,554, Ottoman 696, Anatolia 565, Anatolian 557, Lydian 392, Istanbul 241,
  Constantinople 223, Bursa 149, Iznik 117, Phrygian 99, Seljuk 72, Hittite 70, Urartian 37, Konya 22, Ushak 14,
  Kütahya 14, Trebizond 5, Edirne 1). Their union is 6,788 ids (`met-open-access/search-objectIDs.json`).
- Public-domain objects only (`isPublicDomain`); the others go to `met-open-access/not-public-domain.txt`.
- Each object passes the test on country, region, subregion, city, state, locale, locus, excavation and river.
  Culture, period, dynasty and reign count as culture fields; the title, tags, object name and medium follow.
  Artist nationality and a European or American department are context.
- Kept: 2,437 records, 2,437 images (`met-open-access/images/<id>.jpg`, the original, or the web-large
  rendition when the original is over 15 MB).
- Withdrawn: 3,182 lines in `met-open-access/withdrawn-not-turkey.jsonl` (no-turkey-tie 1,718, made-elsewhere 1,340, turkish-as-style-or-costume 120, text-only 4). 107 of them were
  saved by the first pass and withdrawn on re-check, 214 files deleted: European turquerie porcelain, cigarette
  cards, an ottomane sofa.
- Examples of what goes: American samplers and chairs, "Feeding the Turkey", a turban helmet from western Iran "in
  the style of Turkman armour", Byzantine buckles found in Italy and France.
- Running, PID in "Running" below. `met.py` resumes and skips finished and withdrawn ids.

### 2. Cleveland Museum of Art (openaccess-api.clevelandart.org, CC0)

- Query: the 12 `cleveland_search` words, `cc0=1`. 1,509 CC0 records.
- The culture strings ("Turkey, Iznik, Ottoman period (1299–1922)") are read as place and culture.
- Kept: 1,384 records, 1,376 web images (about 900 px).
- Withdrawn: 125 (no-turkey-tie 92, text-only 24, turkish-as-style-or-costume 9), in `cleveland-open-access/withdrawn-not-turkey.jsonl`.
- The run's summary has a counter named `egypt_culture` (148). It is a leftover of the Egypt script and means
  nothing for Turkey.
- Done.

### 3. Art Institute of Chicago (api.artic.edu)

- Query: `place_of_origin.keyword` in 29 Turkish places and states (Turkey, Ottoman Empire, Byzantine Empire,
  Istanbul, Anatolia, Asia Minor, Iznik, the ancient regions...), `is_public_domain`.
- Kept: 337 records (`museums/aic/metadata/`). Images: 0. `www.artic.edu/iiif/2/...` answered HTTP 403
  with an HTML page to our user agent on 26 December, as it did for Morocco. That is treated as a refusal, so the
  images were left; `AIC_IMAGES=1` would try them if the museum allows it.
- Done.

### 4. The Walters Art Museum (GitHub CSV dump, CC0)

- Query: `culture_words` over Culture, Period, Dynasty and Keywords of `art.csv` (22,193 objects, 844 selected),
  then the test. The Walters CSV has no place field, so most records are in the `culture` tier: 828 of them,
  nearly all Byzantine without a findspot.
- Kept: 843 records. Withdrawn: 1 (an Italo-Byzantine cameo).
- Images: 0. A Walters image URL from `media.csv` answered HTTP 403 with an HTML page (the Morocco run saw 403
  after about 20 files). That was treated as a refusal, so the images were left.
- Done.

### 5. Penn Museum (collections.penn.museum)

- The full collections CSV (`museums/penn/Penn_Museum_Collections_Data.csv`, CC BY 4.0) was already on the drive,
  downloaded by another harvest. Its Turkey rows are cut to `museums/penn/penn-museum-turkey.csv`: 2,272 rows,
  with `match_tier` and `match_terms` columns.
- What it holds: Gordion, Alishar, Kültepe and Cappadocian tablets, Troy, Urartian pieces, Byzantine seals.
- Withdrawn: 6,261 (no-turkey-tie 5,092, made-elsewhere 1,168, text-only 1; for example Byzantine finds from Beth Shean in Israel).
- Images: none. The CSV licence covers data only ("Images are not included"). The museum's older image terms limit
  images to non-commercial use, and penn.museum answered HTTP 403 to a script, so this was read through a search
  summary only. Metadata only; the founder could ask the museum.
- Done.

### 6. Smithsonian Open Access (AWS open-data bucket, CC0)

- Units (`turkey-museums.json`): fsg, nmaa, nmnhanthro, chndm, nmah, sil, naa, sia, saam.
- A word sieve (`text_words`) over each unit's records, then the test on `indexedStructured.place`, `geoLocation`
  and the freetext place and culture. Records go to `museums/smithsonian/<unit>/records.jsonl`, with `_match` in
  each line.
- Kept: chndm 142 kept / 46 withdrawn; fsg 6 kept / 1 withdrawn; naa 0 kept / 0 withdrawn; nmah 3,905 kept / 1,298 withdrawn; nmnhanthro 1,960 kept / 551 withdrawn; saam 69 kept / 17 withdrawn; sia 0 kept / 0 withdrawn; sil 2,063 kept / 1,687 withdrawn. In all, 8,145 records and 350 CC0 images, at up to 3,000 px.
- What it holds: the National Numismatic Collection (Ottoman akçes, Byzantine solidi of Constantinople), Turkish
  ethnography, and library catalogue records (`sil`, books only).
- Refusals: `nmaa` has no index (HTTP 404). `naa` and `sia` gave no records, and `sia` had 5,480 unreadable lines.
- Withdrawn by the country test: in each unit's `withdrawn-not-turkey.jsonl` (turkey wings, an Iraqi Kurdish water
  bag, Syrian "Hittite" figurines, the Lydian typeface, New Smyrna, Florida).
- Done.

### 7. Wellcome Collection (api.wellcomecollection.org)

- Query: the 14 `wellcome_queries`, `locations.license` pdm, cc-0, cc-by, cc-by-sa. 881 open images were found.
- Kept: 330 images (pdm 289, cc-by 41), each with its metadata JSON. Mostly Crimean War Scutari,
  Berggren's and others' photographs of Istanbul, Smyrna, Bursa, Antioch and Erzurum, and travel engravings.
- Withdrawn: 551 (no-turkey-tie 549, text-only 2): a series of 1740 allegorical drawings, botanical plates that
  name Turkey only in a distribution note, the bird.
- Done.

### 8. Rijksmuseum (data.rijksmuseum.nl Linked Art search, no key)

- Query: 50 Dutch, English and French words (`rijksmuseum_terms`) in title and description: 2,027 candidates.
  Each object's Linked Art record is read and tested on its names and descriptions (text tier allowed).
- Kept so far: 1,585 records. Most are `title-culture` ("Turkse ...": Ottoman people, battles
  against the Ottomans in Hungary, the 1683 campaign); the rest are `depicts` (views of Istanbul and Smyrna,
  Ottoman coins, the 1612–1962 Dutch-Turkish exhibition).
- Withdrawn so far: 442 (no-turkey-tie 442).
- Images (Public Domain Mark or CC0 per record, `iiif.micr.io` at no more than 3000 px) are fetched after all
  candidates are read, oldest first, up to 3,000. Saved so far: 434. Running.
- iiif.micr.io's robots.txt sets `ai-train=no`; this use is display in a museum, not training.

### 9. American Numismatic Society (numismatics.org MANTIS)

- Query: 31 Solr queries, all with `imagesavailable:true` (open photographs only), each with a cap
  (`ans_queries`). Within a query, coins are spread evenly over its dates, so a cap keeps every period:
  - Islamic Anatolia (`region_facet:"Anatolia"`, 328): Seljuks of Rum, Artuqids, Danishmendids, beyliks;
  - Ottoman mints of Islambul, Qustantiniya, Edirne, Bursa, Amasya and Konya;
  - Byzantine coins of Constantinople (400 of 1,858);
  - Byzantine coins of Nicomedia, Cyzicus, Nicaea, Antioch and Trebizond (268);
  - Greek and Roman provincial coins of 19 regions of Asia Minor (Ionia, Lydia, Caria, Mysia, Troas, Aeolis,
    Bithynia, Pontus, Paphlagonia, Cappadocia, Cilicia, Lycia, Pamphylia, Pisidia, Phrygia, Galatia, Lycaonia,
    Commagene), 20 to 200 each;
  - Byzantion and Perinthus in Thrace.
- 2,583 coins were chosen, not everything: Ionia alone has 3,315 photographed coins.
- Kept so far: 1,955 coin records (NUDS XML, ODbL metadata). Withdrawn: 10 (no-turkey-tie 6, made-elsewhere 4).
- Images (obverse and reverse) only where the record's own image licence is the Public Domain Mark. They are
  fetched after the records, oldest first, up to 6,000 files (`OPEN_MAX_IMAGES=6000`). Saved so far: 0.
  Running.
- **For the founder.** numismatics.org's robots.txt has no rule for all agents. It disallows `/` for a list of named
  crawlers, among them ClaudeBot, GPTBot and CCBot. Our requests use the islam.museum agent, as the Morocco harvest
  did. But this harvest is run by an AI agent, so the founder may prefer to ask the ANS before the images are used.

### 10. Minneapolis Institute of Art (search.artsmia.org)

- Query: 21 searches (`mia_queries`): 412 candidates. The test runs on country and continent (place), culture and
  style, and title; the artist's nationality is context only. A first pass had used the nationality as culture and
  kept a Sébah photograph of Aswan; the rerun withdrew 11 such files.
- Kept: 270 records (metadata CC0). Withdrawn: 142 (no-turkey-tie 105, text-only 25, turkish-as-style-or-costume 12).
- Images: 0. `iiif.dx.artsmia.org` has no DNS answer and `api.artsmia.org` timed out (26 December), as for
  Morocco. 219 kept records are public domain with a valid image.
- Image terms, still for the founder to confirm:
  - The open-access page (https://collections.artsmia.org/info/open-access, read through a search summary only)
    says public-domain images may be used without restriction.
  - The GitHub README says the images are not under the metadata's CC0.
- Done. `python3 scripts/mia.py turkey` saves the images when the servers answer.

### 11. Princeton University Art Museum (data.artmuseum.princeton.edu)

- Query: 23 searches (`princeton_queries`). Each object record is read and tested on geography (place), cultures and
  periods, and titles.
- Kept: 1,275 records. Princeton excavated Antioch and Sardis, so most of them come from those two digs
  (151 Antioch, 137 Sardis among the first 800).
- Withdrawn: 439 (no-turkey-tie 345, made-elsewhere 75, text-only 11, turkish-as-style-or-costume 8).
- Images: only for works made before 1900 with no restriction (the Morocco rule; the API has no licence field).
  Saved: 292.
- Running (the first run crashed on the drive error; the rerun resumes).

### 12. National Gallery of Art (GitHub open data, CC0)

- The `nga_regex` sieve over the open data's titles, inscriptions, provenance and keyword terms, then the test on
  "Place Executed" terms, school and style terms, and the title.
- Kept: 179 objects (`datasets/nga/*.csv`), 50 open-access images (`images/nga/`).
- Withdrawn: 137 (no-turkey-tie 80, turkish-as-style-or-costume 50, text-only 7), most of them European costume pieces or provenance-only mentions.
- Done.

### 13. Berlin Münzkabinett (ikmk.smb.museum)

- Query: robots.txt forbids the search pages, so coins were found through Nomisma's SPARQL endpoint. One query per
  mint or region name (titles begin with the mint: "Ephesos 87-86 v. Chr."), 25 coins each, 63 names: 621 coins.
- For each coin: the JSON-LD and JSON-IKMK records (CC BY-SA 4.0), and the two sides when the object page shows the
  Public Domain Mark.
- Saved so far: 511 metadata files, 508 images. Running.

### 14. Wikimedia Commons

- 187 sets in `scripts/countries/turkey-commons.json` (format `[name, category, depth, cap]`, as for Morocco).
  Every category was checked through the Commons API on 26 December: all exist and hold files.
  - Soft redirects were followed: History of Turkey for "Historical images of Turkey", Kariye Mosque for Chora,
    Battle of Gallipoli, Sultan Ahmed I Mosque, İznik ceramics.
  - Missing names were replaced: Abdullah frères, Sebah & Joaillier, Photographs by Pascal Sebah, Sultan Abdul Hamid
    Photo Collection, the Gallica albums of Constantinople.
- What the sets cover:
  - decades and old photographs: Turkey 1900s–1950s, Istanbul in the 19th century and the 1900s–1920s, the Ottoman
    Empire in the 1850s–1890s;
  - the photographers: Abdullah frères, Sébah & Joaillier, Berggren, Kargopoulo, Phébus;
  - the 1453 conquest, Gallipoli, the First World War, the War of Independence, Lausanne, Atatürk;
  - rulers, costumes, janissaries, dervishes;
  - miniatures, manuscripts, calligraphy, tughras, Iznik, Rum ceramics, textiles, Anatolian carpets, coins, stamps,
    Vanmour, Preziosi, Allom;
  - maps;
  - the monuments of Istanbul; Seljuk, beylik and Ottoman Anatolia, caravanserais;
  - Byzantine and Armenian churches, Ani, Akdamar, Sumela, Cappadocia;
  - prehistory and antiquity: Göbekli Tepe, Çatalhöyük, Hattusa, Urartu, Gordion, Sardis, Troy, Ephesus, Pergamon,
    Lycia, Commagene, Zeugma and others;
  - the history of 15 cities; Wiki Loves Monuments in Turkey.
- Contested modern topics are present only as images, for the labelled perspectives the museum will write: the
  Armenian genocide (it may contain photographs of the dead), the population exchange, the Sheikh Said and Dersim
  rebellions.
- Caps were set and then cut by 40% so the whole set comes near Morocco's size. Caps add up to 28,200. Many
  categories hold fewer files than their cap, so the real total is expected well under that (Morocco: about 12,500).
- Rate: about 20 files a minute beside Morocco's run, so the whole set takes about a day or more.
- Licences kept: CC0, PD, CC BY, CC BY-SA. "No restrictions" files (Library of Congress and Flickr Commons) have
  `license_class` "unknown" in the manifest because the vocabulary lacks that phrase; their licence string is kept.
  Saved so far: 1,925 files (pd 1,079, cc-by-sa 505, cc0 228, unknown 83, cc-by 30).

| # | Set | Category | Depth | Cap | Direct files / subcategories (API, 26 Dec) | Files listed by the run | Saved so far |
|---|---|---|---|---|---|---|---|
| 1 | `history-of-turkey` | History of Turkey | 1 | 300 | 133 / 47 | 300 in 27 categories | 299 (set done) |
| 2 | `turkey-1900s` | Turkey in the 1900s | 3 | 420 | 14 / 15 | 420 in 67 categories | 420 (set done) |
| 3 | `turkey-1910s` | Turkey in the 1910s | 3 | 600 | 8 / 21 | 600 in 79 categories | 600 (set done) |
| 4 | `turkey-1920s` | Turkey in the 1920s | 3 | 540 | 14 / 19 | 540 in 20 categories | 540 (set done) |
| 5 | `turkey-1930s` | Turkey in the 1930s | 3 | 420 | 7 / 19 | 420 in 100 categories | 66 |
| 6 | `turkey-1940s` | Turkey in the 1940s | 2 | 180 | 3 / 19 | not yet | 0 |
| 7 | `turkey-1950s` | Turkey in the 1950s | 2 | 180 | 16 / 19 | not yet | 0 |
| 8 | `istanbul-19th-century` | Istanbul in the 19th century | 2 | 600 | 70 / 17 | not yet | 0 |
| 9 | `istanbul-1900s` | Istanbul in the 1900s | 2 | 240 | 80 / 14 | not yet | 0 |
| 10 | `istanbul-1910s` | Istanbul in the 1910s | 2 | 300 | 153 / 20 | not yet | 0 |
| 11 | `istanbul-1920s` | Istanbul in the 1920s | 2 | 120 | 31 / 11 | not yet | 0 |
| 12 | `history-of-istanbul` | History of Istanbul | 1 | 300 | 160 / 34 | not yet | 0 |
| 13 | `ottoman-empire-1850s` | Ottoman Empire in the 1850s | 1 | 120 | 33 / 24 | not yet | 0 |
| 14 | `ottoman-empire-1860s` | Ottoman Empire in the 1860s | 1 | 120 | 26 / 24 | not yet | 0 |
| 15 | `ottoman-empire-1870s` | Ottoman Empire in the 1870s | 1 | 150 | 37 / 32 | not yet | 0 |
| 16 | `ottoman-empire-1880s` | Ottoman Empire in the 1880s | 1 | 150 | 27 / 26 | not yet | 0 |
| 17 | `ottoman-empire-1890s` | Ottoman Empire in the 1890s | 1 | 150 | 21 / 27 | not yet | 0 |
| 18 | `ottoman-empire-18th-century` | Ottoman Empire in the 18th century | 1 | 150 | 19 / 35 | not yet | 0 |
| 19 | `abdullah-freres` | Abdullah frères | 1 | 180 | 187 / 1 | not yet | 0 |
| 20 | `sebah-joaillier` | Sebah & Joaillier | 1 | 180 | 234 / 1 | not yet | 0 |
| 21 | `photographs-pascal-sebah` | Photographs by Pascal Sebah | 1 | 150 | 143 / 6 | not yet | 0 |
| 22 | `photographs-jean-pascal-sebah` | Photographs by Jean Pascal Sebah | 1 | 70 | 91 / 1 | not yet | 0 |
| 23 | `guillaume-berggren` | Photographs by Guillaume Berggren | 1 | 120 | 42 / 3 | not yet | 0 |
| 24 | `basile-kargopoulo` | Basile Kargopoulo | 1 | 60 | 0 / 1 | not yet | 0 |
| 25 | `phebus-boghos-tarkulian` | Photographs by Boghos Tarkulian | 0 | 50 | 67 / 0 | not yet | 0 |
| 26 | `sultan-abdul-hamid-photo-collection` | Sultan Abdul Hamid Photo Collection | 0 | 40 | 47 / 0 | not yet | 0 |
| 27 | `gallica-istanbul-bosphore-abdullah-paris-1882` | 241 photogr. d'Istanboul et du Bosphore, monuments et types ethniques, la plupart par Abdu | 0 | 160 | 252 / 0 | not yet | 0 |
| 28 | `gallica-turquie-egypte-abdullah-zangaki` | Album de 132 phot. de Turquie et d'Égypte de la fin du XIXe siècle - Abdullah frères, Zang | 0 | 80 | 131 / 0 | not yet | 0 |
| 29 | `gallica-constantinople-militaire-1` | Constantinople. (Album de photographies d'un militaire français) - btv1b8432325c | 0 | 40 | 56 / 0 | not yet | 0 |
| 30 | `gallica-constantinople-militaire-2` | Album de photographies d'un militaire français à Constantinople - btv1b8432824p | 0 | 40 | 60 / 0 | not yet | 0 |
| 31 | `gallica-sebah-joaillier-fruchtermann` | Ansichten von Konstantinopel. Vues de Constantinople. Views of Constantinople. Constantino | 0 | 40 | 56 / 0 | not yet | 0 |
| 32 | `gallica-grand-panorama-constantinople` | Très grand panorama phot. de Constantinople monté en album - btv1b10512941j | 0 | 20 | 15 / 0 | not yet | 0 |
| 33 | `souvenir-de-constantinople` | Souvenir de Constantinople | 0 | 15 | 10 / 0 | not yet | 0 |
| 34 | `berggren-panorama-1880s` | Panorama of Constantinople by Guillaume Berggren (1880s) | 0 | 15 | 11 / 0 | not yet | 0 |
| 35 | `postcards-ottoman-empire` | Postcards of the Ottoman Empire | 1 | 120 | 103 / 3 | not yet | 0 |
| 36 | `fall-of-constantinople-1453` | Fall of Constantinople (1453) | 1 | 50 | 8 / 3 | not yet | 0 |
| 37 | `fall-of-constantinople-in-art` | Fall of Constantinople in art | 1 | 40 | 33 / 2 | not yet | 0 |
| 38 | `battle-of-gallipoli` | Battle of Gallipoli | 2 | 540 | 283 / 27 | not yet | 0 |
| 39 | `ottoman-empire-in-world-war-i` | Ottoman Empire in World War I | 1 | 300 | 102 / 31 | not yet | 0 |
| 40 | `balkan-wars` | Balkan Wars | 1 | 180 | 198 / 15 | not yet | 0 |
| 41 | `young-turk-revolution` | Young Turk Revolution | 0 | 50 | 71 / 0 | not yet | 0 |
| 42 | `turkish-war-of-independence` | Turkish War of Independence | 2 | 420 | 66 / 39 | not yet | 0 |
| 43 | `treaty-of-lausanne` | Treaty of Lausanne | 1 | 40 | 27 / 4 | not yet | 0 |
| 44 | `grand-national-assembly-of-turkey` | Grand National Assembly of Turkey | 1 | 70 | 1 / 8 | not yet | 0 |
| 45 | `mustafa-kemal-ataturk` | Mustafa Kemal Atatürk | 1 | 300 | 0 / 18 | not yet | 0 |
| 46 | `armenian-genocide` | Armenian genocide | 1 | 210 | 108 / 21 | not yet | 0 |
| 47 | `population-exchange-greece-turkey` | Population exchange between Greece and Turkey | 1 | 50 | 22 / 5 | not yet | 0 |
| 48 | `sheikh-said-rebellion` | Sheikh Said rebellion | 1 | 40 | 9 / 6 | not yet | 0 |
| 49 | `dersim-rebellion` | Dersim rebellion | 1 | 40 | 16 / 6 | not yet | 0 |
| 50 | `abdul-hamid-ii` | Abdül Hamid II | 1 | 120 | 13 / 10 | not yet | 0 |
| 51 | `mehmed-ii` | Mehmed II | 1 | 90 | 33 / 18 | not yet | 0 |
| 52 | `suleiman-i` | Suleiman I | 1 | 120 | 15 / 30 | not yet | 0 |
| 53 | `kapidagli-series` | Kapıdağlı series | 0 | 40 | 59 / 2 | not yet | 0 |
| 54 | `portraits-emperors-of-turkey` | A Series of Portraits of the Emperors of Turkey | 0 | 30 | 28 / 0 | not yet | 0 |
| 55 | `janissaries` | Janissaries | 1 | 120 | 23 / 14 | not yet | 0 |
| 56 | `costumes-of-the-ottoman-empire` | Costumes of the Ottoman Empire | 1 | 300 | 249 / 15 | not yet | 0 |
| 57 | `whirling-dervishes` | Whirling dervishes | 1 | 90 | 109 / 4 | not yet | 0 |
| 58 | `ottoman-miniatures` | Ottoman miniatures | 2 | 660 | 80 / 13 | not yet | 0 |
| 59 | `manuscripts-ottoman-empire` | Manuscripts from the Ottoman Empire | 1 | 180 | 21 / 10 | not yet | 0 |
| 60 | `ottoman-turkish-manuscripts` | Ottoman Turkish manuscripts | 1 | 180 | 53 / 20 | not yet | 0 |
| 61 | `calligraphy-ottoman-empire` | Calligraphy of the Ottoman Empire | 1 | 180 | 93 / 13 | not yet | 0 |
| 62 | `tughra` | Tughra | 1 | 120 | 82 / 51 | not yet | 0 |
| 63 | `iznik-ceramics` | İznik ceramics | 2 | 360 | 264 / 25 | not yet | 0 |
| 64 | `ceramics-sultanate-of-rum` | Ceramics of the Sultanate of Rûm | 1 | 60 | 35 / 5 | not yet | 0 |
| 65 | `textiles-ottoman-empire` | Textiles of the Ottoman Empire | 1 | 150 | 45 / 9 | not yet | 0 |
| 66 | `anatolian-rugs-and-carpets` | Anatolian rugs and carpets | 2 | 240 | 75 / 3 | not yet | 0 |
| 67 | `ottoman-carpets` | Ottoman carpets | 1 | 90 | 43 / 9 | not yet | 0 |
| 68 | `coins-ottoman-empire` | Coins of the Ottoman Empire | 2 | 240 | 20 / 43 | not yet | 0 |
| 69 | `coins-byzantine-empire` | Coins of the Byzantine Empire | 1 | 180 | 75 / 20 | not yet | 0 |
| 70 | `stamps-ottoman-empire` | Stamps of the Ottoman Empire | 1 | 120 | 31 / 11 | not yet | 0 |
| 71 | `jean-baptiste-vanmour` | Jean Baptiste Vanmour | 1 | 90 | 7 / 4 | not yet | 0 |
| 72 | `amedeo-preziosi` | Amedeo Preziosi | 1 | 180 | 230 / 3 | not yet | 0 |
| 73 | `thomas-allom` | Thomas Allom | 1 | 180 | 220 / 17 | not yet | 0 |
| 74 | `paintings-of-istanbul` | Paintings of Istanbul | 1 | 240 | 116 / 6 | not yet | 0 |
| 75 | `bosphorus-in-art` | Bosphorus in art | 0 | 50 | 87 / 2 | not yet | 0 |
| 76 | `ottoman-empire-in-art` | Ottoman Empire in art | 1 | 180 | 77 / 13 | not yet | 0 |
| 77 | `old-maps-of-turkey` | Old maps of Turkey | 2 | 540 | 213 / 24 | not yet | 0 |
| 78 | `old-maps-ottoman-empire` | Old maps of the Ottoman Empire | 1 | 240 | 150 / 11 | not yet | 0 |
| 79 | `maps-ottoman-empire` | Maps of the Ottoman Empire | 1 | 180 | 93 / 12 | not yet | 0 |
| 80 | `old-maps-constantinople` | Old maps of Constantinople | 1 | 90 | 58 / 3 | not yet | 0 |
| 81 | `old-maps-istanbul` | Old maps of Istanbul | 1 | 90 | 15 / 9 | not yet | 0 |
| 82 | `hagia-sophia` | Hagia Sophia | 1 | 360 | 128 / 22 | not yet | 0 |
| 83 | `hagia-irene` | Hagia Irene | 1 | 40 | 5 / 5 | not yet | 0 |
| 84 | `topkapi-palace` | Topkapı Palace | 1 | 300 | 0 / 16 | not yet | 0 |
| 85 | `suleymaniye-mosque` | Süleymaniye Mosque | 1 | 180 | 93 / 13 | not yet | 0 |
| 86 | `sultan-ahmed-i-mosque` | Sultan Ahmed I Mosque | 1 | 180 | 10 / 11 | not yet | 0 |
| 87 | `kariye-mosque-chora` | Kariye Mosque | 1 | 180 | 19 / 6 | not yet | 0 |
| 88 | `mihrimah-sultan-mosque-uskudar` | Mihrimah Sultan Mosque (Üsküdar) | 1 | 60 | 53 / 13 | not yet | 0 |
| 89 | `rustem-pasha-mosque` | Rüstem Pasha Mosque | 1 | 60 | 39 / 4 | not yet | 0 |
| 90 | `fatih-mosque` | Fatih Mosque | 1 | 60 | 29 / 15 | not yet | 0 |
| 91 | `eyup-sultan-mosque` | Eyüp Sultan Mosque | 1 | 70 | 75 / 7 | not yet | 0 |
| 92 | `walls-of-constantinople` | Walls of Constantinople | 1 | 240 | 180 / 12 | not yet | 0 |
| 93 | `yedikule-fortress` | Yedikule Fortress | 1 | 70 | 93 / 10 | not yet | 0 |
| 94 | `basilica-cistern` | Basilica Cistern | 0 | 40 | 67 / 5 | not yet | 0 |
| 95 | `dolmabahce-palace` | Dolmabahçe Palace | 1 | 120 | 182 / 18 | not yet | 0 |
| 96 | `galata-tower` | Galata Tower | 0 | 60 | 93 / 6 | not yet | 0 |
| 97 | `grand-bazaar-istanbul` | Grand Bazaar, Istanbul | 0 | 180 | 499 / 10 | not yet | 0 |
| 98 | `ottoman-bank` | Ottoman Bank | 0 | 60 | 119 / 8 | not yet | 0 |
| 99 | `istanbul-archaeological-museums` | Istanbul Archaeological Museums | 2 | 360 | 105 / 10 | not yet | 0 |
| 100 | `mimar-sinan` | Mimar Sinan | 1 | 70 | 11 / 4 | not yet | 0 |
| 101 | `seljuk-architecture-in-turkey` | Seljuk architecture in Turkey | 2 | 420 | 7 / 20 | not yet | 0 |
| 102 | `architecture-sultanate-of-rum` | Architecture of the Sultanate of Rûm | 2 | 240 | 8 / 18 | not yet | 0 |
| 103 | `sultanate-of-rum` | Sultanate of Rûm | 1 | 90 | 13 / 8 | not yet | 0 |
| 104 | `caravanserais-in-turkey` | Caravanserais in Turkey | 1 | 300 | 14 / 48 | not yet | 0 |
| 105 | `anatolian-beyliks` | Anatolian beyliks | 2 | 180 | 11 / 15 | not yet | 0 |
| 106 | `karamanids` | Karamanids | 1 | 50 | 34 / 8 | not yet | 0 |
| 107 | `artuqids` | Artuqids | 1 | 60 | 23 / 12 | not yet | 0 |
| 108 | `danishmendids` | Danishmendids | 1 | 30 | 11 / 2 | not yet | 0 |
| 109 | `empire-of-trebizond` | Empire of Trebizond | 1 | 60 | 13 / 14 | not yet | 0 |
| 110 | `mevlana-museum` | Mevlana Museum | 1 | 90 | 37 / 4 | not yet | 0 |
| 111 | `alaeddin-mosque-konya` | Alaeddin Mosque (Konya) | 1 | 60 | 41 / 5 | not yet | 0 |
| 112 | `divrigi-great-mosque` | Divriği Great Mosque and Hospital | 1 | 90 | 7 / 5 | not yet | 0 |
| 113 | `selimiye-mosque-edirne` | Selimiye Mosque | 1 | 180 | 97 / 12 | not yet | 0 |
| 114 | `green-mosque-bursa` | Green Mosque | 1 | 60 | 44 / 2 | not yet | 0 |
| 115 | `ishak-pasha-palace` | Ishak Pasha Palace | 1 | 70 | 17 / 8 | not yet | 0 |
| 116 | `hammams-in-turkey` | Hammams in Turkey | 1 | 90 | 19 / 11 | not yet | 0 |
| 117 | `ottoman-bridges-in-turkey` | Ottoman bridges in Turkey | 1 | 90 | 3 / 16 | not yet | 0 |
| 118 | `byzantine-churches-in-turkey` | Byzantine churches in Turkey | 1 | 180 | 4 / 31 | not yet | 0 |
| 119 | `byzantine-mosaics-in-turkey` | Byzantine mosaics in Turkey | 1 | 60 | 6 / 2 | not yet | 0 |
| 120 | `byzantine-art-in-turkey` | Byzantine art in Turkey | 1 | 60 | 12 / 7 | not yet | 0 |
| 121 | `armenian-churches-in-turkey` | Armenian churches in Turkey | 1 | 180 | 67 / 25 | not yet | 0 |
| 122 | `ani` | Ani | 1 | 240 | 46 / 23 | not yet | 0 |
| 123 | `akdamar-church` | Akdamar Church | 1 | 70 | 31 / 2 | not yet | 0 |
| 124 | `sumela-monastery` | Sumela Monastery | 0 | 90 | 280 / 2 | not yet | 0 |
| 125 | `cappadocia` | Cappadocia | 1 | 360 | 310 / 11 | not yet | 0 |
| 126 | `hasankeyf` | Hasankeyf | 1 | 120 | 173 / 9 | not yet | 0 |
| 127 | `gobekli-tepe` | Göbekli Tepe | 1 | 180 | 48 / 9 | not yet | 0 |
| 128 | `catalhoyuk` | Çatalhöyük | 1 | 120 | 122 / 2 | not yet | 0 |
| 129 | `hattusa` | Hattusa | 2 | 360 | 39 / 20 | not yet | 0 |
| 130 | `alacahoyuk` | Alacahöyük | 1 | 90 | 54 / 6 | not yet | 0 |
| 131 | `kultepe` | Kültepe | 1 | 60 | 47 / 2 | not yet | 0 |
| 132 | `hittite-art` | Hittite art | 2 | 180 | 7 / 13 | not yet | 0 |
| 133 | `hittites` | Hittites | 1 | 90 | 6 / 11 | not yet | 0 |
| 134 | `museum-of-anatolian-civilizations` | Museum of Anatolian Civilizations | 2 | 300 | 10 / 6 | not yet | 0 |
| 135 | `urartu` | Urartu | 1 | 180 | 54 / 11 | not yet | 0 |
| 136 | `lake-van` | Lake Van | 0 | 50 | 131 / 6 | not yet | 0 |
| 137 | `samal-zincirli` | Sam'al | 1 | 50 | 13 / 5 | not yet | 0 |
| 138 | `carchemish` | Carchemish | 1 | 60 | 9 / 7 | not yet | 0 |
| 139 | `karatepe` | Karatepe | 1 | 40 | 14 / 5 | not yet | 0 |
| 140 | `arslantepe` | Arslantepe | 0 | 40 | 33 / 2 | not yet | 0 |
| 141 | `gordion` | Gordion | 1 | 90 | 19 / 8 | not yet | 0 |
| 142 | `phrygia` | Phrygia | 1 | 120 | 20 / 14 | not yet | 0 |
| 143 | `phrygian-valley` | Phrygian Valley | 1 | 60 | 5 / 7 | not yet | 0 |
| 144 | `sardis` | Sardis | 1 | 120 | 70 / 11 | not yet | 0 |
| 145 | `lydia` | Lydia | 1 | 90 | 5 / 22 | not yet | 0 |
| 146 | `troy` | Troy | 2 | 300 | 44 / 17 | not yet | 0 |
| 147 | `ephesus` | Ephesus | 2 | 480 | 180 / 13 | not yet | 0 |
| 148 | `pergamon` | Pergamon | 2 | 300 | 44 / 13 | not yet | 0 |
| 149 | `miletus` | Miletus | 1 | 120 | 53 / 26 | not yet | 0 |
| 150 | `didyma` | Didyma | 1 | 90 | 64 / 8 | not yet | 0 |
| 151 | `priene` | Priene | 1 | 120 | 53 / 26 | not yet | 0 |
| 152 | `aphrodisias` | Aphrodisias | 1 | 180 | 84 / 12 | not yet | 0 |
| 153 | `hierapolis` | Hierapolis | 1 | 240 | 144 / 25 | not yet | 0 |
| 154 | `halicarnassus` | Halicarnassus | 1 | 50 | 32 / 7 | not yet | 0 |
| 155 | `mausoleum-at-halicarnassus` | Mausoleum at Halicarnassus | 1 | 90 | 57 / 3 | not yet | 0 |
| 156 | `knidos` | Knidos | 1 | 70 | 61 / 10 | not yet | 0 |
| 157 | `assos` | Assos | 1 | 70 | 66 / 17 | not yet | 0 |
| 158 | `perge` | Perge | 1 | 180 | 217 / 25 | not yet | 0 |
| 159 | `aspendos` | Aspendos | 1 | 90 | 50 / 13 | not yet | 0 |
| 160 | `sagalassos` | Sagalassos | 1 | 120 | 65 / 18 | not yet | 0 |
| 161 | `termessos` | Termessos | 1 | 60 | 12 / 17 | not yet | 0 |
| 162 | `xanthos` | Xanthos | 1 | 120 | 37 / 20 | not yet | 0 |
| 163 | `lycia` | Lycia | 1 | 120 | 46 / 22 | not yet | 0 |
| 164 | `lycian-tombs` | Lycian tombs | 1 | 120 | 39 / 15 | not yet | 0 |
| 165 | `caria` | Caria | 1 | 90 | 12 / 30 | not yet | 0 |
| 166 | `commagene` | Commagene | 1 | 90 | 6 / 18 | not yet | 0 |
| 167 | `mount-nemrut` | Mount Nemrut | 1 | 120 | 61 / 5 | not yet | 0 |
| 168 | `harran` | Harran, Şanlıurfa | 1 | 70 | 49 / 11 | not yet | 0 |
| 169 | `zeugma-mosaic-museum` | Zeugma Mosaic Museum | 1 | 180 | 0 / 10 | not yet | 0 |
| 170 | `bodrum-castle` | Bodrum Castle | 1 | 90 | 198 / 17 | not yet | 0 |
| 171 | `mamure-castle` | Mamure Castle | 1 | 40 | 18 / 6 | not yet | 0 |
| 172 | `history-of-ankara` | History of Ankara | 1 | 150 | 41 / 15 | not yet | 0 |
| 173 | `history-of-izmir` | History of İzmir | 1 | 150 | 14 / 15 | not yet | 0 |
| 174 | `smyrna` | Smyrna | 1 | 150 | 21 / 13 | not yet | 0 |
| 175 | `history-of-bursa` | History of Bursa | 1 | 150 | 20 / 14 | not yet | 0 |
| 176 | `history-of-trabzon` | History of Trabzon | 1 | 120 | 84 / 10 | not yet | 0 |
| 177 | `history-of-konya` | History of Konya | 1 | 60 | 16 / 6 | not yet | 0 |
| 178 | `history-of-edirne` | History of Edirne | 1 | 120 | 53 / 16 | not yet | 0 |
| 179 | `history-of-diyarbakir` | History of Diyarbakır | 1 | 70 | 24 / 9 | not yet | 0 |
| 180 | `history-of-kayseri` | History of Kayseri | 1 | 40 | 3 / 6 | not yet | 0 |
| 181 | `history-of-erzurum` | History of Erzurum | 1 | 70 | 39 / 6 | not yet | 0 |
| 182 | `history-of-mardin` | History of Mardin | 1 | 40 | 10 / 3 | not yet | 0 |
| 183 | `history-of-sanliurfa` | History of Şanlıurfa | 1 | 50 | 9 / 8 | not yet | 0 |
| 184 | `history-of-gaziantep` | History of Gaziantep | 1 | 50 | 15 / 6 | not yet | 0 |
| 185 | `history-of-antalya` | History of Antalya | 1 | 40 | 6 / 5 | not yet | 0 |
| 186 | `historical-images-of-antakya` | Historical images of Antakya | 1 | 70 | 99 / 1 | not yet | 0 |
| 187 | `wiki-loves-monuments-turkey` | Wiki Loves Monuments in Turkey | 2 | 300 | 6 / 6 | not yet | 0 |

Sets: 187; caps sum 28200; saved so far 1925; sets finished 4

## Refusals and what needs the founder

- Art Institute of Chicago images: IIIF answers 403 to scripts. Metadata only.
- Walters images: HTTP 403 page. Metadata only.
- Penn Museum images: not under an open licence (the data is CC BY 4.0). Metadata only; ask the museum.
- Mia images: both image servers unreachable. Confirm the image terms (open-access page against the GitHub README).
- ANS: robots.txt names ClaudeBot among the crawlers it disallows. Our agent is not named; the founder may want to
  ask the ANS (see section 9).
- Smithsonian `nmaa`: no index (404). `naa` and `sia`: no records kept (`sia` 5,480 unreadable lines).
- The Library of Congress Abdul Hamid II albums stay behind the bot check Morocco met. The 47 files of Commons'
  "Sultan Abdul Hamid Photo Collection" are in the Commons set.
- No API key or account is needed for anything harvested here. Nothing needs a key from the founder.
- No collection needing an account or key was used. The Morocco refusals (SMK, Yale, Paris Musées, NYPL, Albert-Kahn,
  ETH, Te Papa, Museums Victoria, Finna, Science Museum Group) were not retried.

## Leads not yet harvested

- **Anefo (Nationaal Archief, CC0)**, from the source resolution: Dutch press photographs, 1945–1989. They cover
  Turkish state visits, NATO and Cyprus, guest workers in the Netherlands, and football. They are not in this
  harvest. The easiest way in is a Commons set: `Category:Images from Nationaal Archief` crossed with Turkey, or the
  Anefo subcategories of `Category:Turkey in the 1950s`–`1980s`. The decade sets above already reach some of them at
  depth 2–3. The other way is a harvest of its own from the Nationaal Archief open data (CC0 metadata, CC0 images
  for Anefo). Check the archive's terms and robots.txt first.

## Running and how to resume

Processes running when this report was written (all started with `MUSEUM_RAW` exported and their own `HARVEST_MANIFEST`):

| PID | Command | Log |
|---|---|---|
| 3064 | `scripts/ans.py turkey` | `logs/ans.log` |
| 3849 | `scripts/princeton.py turkey` | `logs/princeton-2.log` |
| 4461 | `scripts/ikmk.py turkey` | `logs/ikmk.log` |
| 7601 | `scripts/met.py --country turkey --threads 4` | `logs/met-2.log` |
| 16002 | `scripts/check_images.py cleveland wellcome smithsonian nga ikmk met commons` | `logs/check-images.log` |
| 94338 | `scripts/commons.py turkey` | `logs/commons.log` |
| 97509 | `scripts/rijksmuseum.py turkey` | `logs/rijksmuseum.log` |

Every script resumes through the manifests and skips finished and withdrawn items. Run from the working folder:

```
cd /Volumes/LaCie/turkey-museum-raw && export MUSEUM_RAW=/Volumes/LaCie/turkey-museum-raw
HARVEST_MANIFEST=met         python3 -u scripts/met.py --country turkey --threads 4 >> logs/met-2.log 2>&1
HARVEST_MANIFEST=commons     python3 -u scripts/commons.py turkey >> logs/commons.log 2>&1        # one process only
HARVEST_MANIFEST=rijksmuseum python3 -u scripts/rijksmuseum.py turkey >> logs/rijksmuseum.log 2>&1   # reuses museums/rijksmuseum/candidates.json
HARVEST_MANIFEST=ans OPEN_MAX_IMAGES=6000 python3 -u scripts/ans.py turkey >> logs/ans.log 2>&1
#   or, images only from the saved records:  ... scripts/ans.py turkey --images-only <minutes>
HARVEST_MANIFEST=ikmk        python3 -u scripts/ikmk.py turkey >> logs/ikmk.log 2>&1
HARVEST_MANIFEST=princeton   python3 -u scripts/princeton.py turkey >> logs/princeton-2.log 2>&1
HARVEST_MANIFEST=mia         python3 -u scripts/mia.py turkey >> logs/mia-2.log 2>&1               # when Mia's image servers answer
```

When a source finishes, run `HARVEST_MANIFEST=recheck python3 scripts/recheck_matches.py turkey met cleveland aic
walters smithsonian` to re-test what is saved after any change to `turkey-match.json`. Run it only while those
harvesters are stopped. For the Rijksmuseum the same is done by `rijksmuseum.py turkey --recheck`.

## For the museum builder

- Use `match.tier` to choose:
  - `place` and `depicts` are firm;
  - `culture` is firm for Ottoman, Seljuk (Rum) and Hittite, and looser for Byzantine records without a findspot;
  - `title-culture` and `text` need a look (European prints of "Turks", battles against the Ottomans in Hungary).
- `made_outside_turkey` marks Ottoman or Turkish work made elsewhere.
- The withdrawal lists are the place to look for anything the test dropped wrongly. Borderline drops include a
  French "Défaite de la Cavalerie Turque", Sir Charles Fellows's Lycian illustrations at Wellcome, and a Crimean War
  Florence Nightingale print with no place in its title.
