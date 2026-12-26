# Turkey books: ground-work report

Written 25 December 2026 by the books ground-work agent for turkey.islam.museum (scope: today's Turkey, Anatolia and Eastern Thrace, Neolithic to the early Republic; Ottoman lands elsewhere only where the story passes through them). The method is Morocco's. Choices, trust criteria, read-only items and dropped leads are in `sources-raw/turkey-books-curation-notes.md`.

## 1. What is listed

### Internet Archive: `scripts/countries/turkey-books.json`, 500 items

- Every identifier was checked through IA's own metadata API (`/metadata/<id>`) on 25 December 2026. Candidates came from about 240 advancedsearch queries and a full pull of IA's 2,862 Ottoman-Turkish (`language:ota`) texts, read by hand.
- Status: **475 `pd`** (IA metadata dates the item before 1931) and **25 `read-only`** (lending-library items, 1931-or-later editions, undated uploads). `books.py` downloads every item whatever its status; status sets only the licence recorded in the manifest.
- By language: ota 207, en 158, de 55, fr 42, el 24 (Bonn and other Greek editions with Latin translation), ar 7, fa 4, la 2, it 1 (Katib Çelebi's *Cronologia historica*, 1697: the only item outside the suggested codes).
- By period (approximate, from keywords in the labels):
  - Ottoman Empire, 1299-1922: 300. Chronicles (Aşıkpaşazade 1914, Tacü't-tevarih, Selaniki, Peçevi, Naima 1734, Raşid, Vasıf, Cevdet in 12 vols, Lütfi, Şanizade, Solakzade), Evliya Çelebi in 10 vols, Katib Çelebi, the Sicill-i Osmani (vols 1, 3 and 4; vol. 2 is not on IA), the Kamusü'l-a'lam, salnames (state, military, education ministry, eleven provinces), Düstur, the Mecelle, the Kanun-i Esasi of 1876, the Takvim-i Vekayi by Hijri year (1277-81, 1295, 1327-1338), Servet-i Fünun, nine BULAC manuscripts, Hammer-Purgstall, Zinkeisen, Iorga, d'Ohsson, Cantemir, Rycaut, Knolles, Creasy, Gibbons, Lybyer, Lane-Poole, Hasluck, Gibb, and travellers from Busbecq to Moltke.
  - Late Ottoman and early Republic, 1908-1930: 63. Young Turk memoirs, the First World War and Gallipoli, Lausanne in Turkish and English, the Nutuk (1927, and the 1929 English edition), Halide Edib, the 1926 codes, the 1927 census, and the 1915-1922 contested sources, each labelled with whose perspective it gives.
  - Classical antiquity: 58. Ramsay, Perrot and Chipiez, Pergamon, Priene, Magnesia, Ephesus, Sardis, Lycia, Pamphylia, Pontus, MAMA, TAM, Le Bas and Waddington, Strabo, Herodotus.
  - Byzantine: 32. Bonn editions of Doukas, Sphrantzes, Chalkokondyles, Pachymeres, Kantakouzenos, Gregoras, Choniates, Kinnamos, Attaleiates and others; Kritoboulos; Procopius (Loeb); van Millingen.
  - Seljuk and beylik Anatolia, with medieval Islamic and Eastern Christian sources: 29. Houtsma's Ibn Bibi, Aflaki tr. Huart, Rumi, Mustawfi, Ibn Battuta, Clavijo, Schiltberger, Matthew of Edessa, Michael the Syrian, Löytved's *Konia*.
  - Prehistory and Bronze Age: 18. The Boghazköi-Studien, Hrozný, Garstang, Sayce, the Cappadocian tablets, Messerschmidt, Schliemann, Dörpfeld.
- Expected download: about 49 GB in 3,129 PDFs, plus each item's `_djvu.txt` and metadata. The Takvim-i Vekayi and Servet-i Fünun uploads hold one PDF per issue, which is most of that count. `MS.TURC.171` has no PDF on IA: its metadata is saved and the log prints `NO PDF`.
- Dropped: anything by, about or sympathetic to a designated organisation (none came up) and all Qur'an editions (none picked).

### NYU Arabic Collections Online: `books-public-domain/aco/_selection.jsonl`, 402 volumes

- 401 volumes come from the MARC records of the NYULibraries/aco-karms repository (13,366 records) and 1 from the ACO site search.
- Each line carries its reasons. A volume may carry several: turkey-subject 185, printed-istanbul 155, ottoman-or-anatolian-author 105, anatolian-sufi 13, ottoman-title 11, printed-anatolia 5, site-search 1.
- By date: 232 printed before 1930 and 170 from the 1930s to the 1980s. `aco.py` records ACO's own rights statement for every file, as it does for Morocco.
- `scripts/aco.py` was generalised with the smallest change that works. `reasons()` hands over to a country's own function when `RULES[country]` has one, and `RULES["turkey"]` with `reasons_turkey()` was added. Morocco's rules are unchanged and still select 467 records. The original file is kept at `/private/tmp/claude-501/s/465699114328/scratchpad/tk/aco.py.orig`, which is temporary.

## 2. What was downloaded, and what is running (21:45, 25 December 2026)

| Job | PID | Log | Manifest | State at writing |
|---|---|---|---|---|
| ACO (`python3 -u scripts/aco.py turkey`) | 92901 | `logs/aco.log` (progress every 25 volumes; `logs/aco.pid`) | `manifests/harvest_manifest-aco.jsonl` | 150 of 402 volumes, 27 GB on disk. Morocco's 402-volume run came to about 90 GB, so expect a similar size. |
| IA (`python3 -u scripts/books.py turkey`) | 99464 | `logs/books.log` (`logs/books.pid`) | `manifests/harvest_manifest-books.jsonl` | 30 of 500 items, 0.9 GB, no errors so far. About 1 item a minute, so several more hours. |

- Failures so far: none.
- Lending-only items (HTTP 401) may appear in `books.log` as `ERROR <id>`. They stay read-only leads: no login or bot check is bypassed.
- Disk: 3.9 TB free on the LaCie.
- The page index has been started: `index/books.sqlite` holds the first 8 downloaded items (`scripts/index_ia_books.py turkey`). It must be run again as downloads land (section 3).

## 3. How to resume and finish

```sh
cd /Volumes/LaCie/turkey-museum-raw
export MUSEUM_RAW=/Volumes/LaCie/turkey-museum-raw

# IA books (resumable through the manifest; files already saved are skipped)
HARVEST_MANIFEST=books nohup python3 -u scripts/books.py turkey > logs/books.log 2>&1 &

# ACO (resumable). ACO_KARMS points at a clone of https://github.com/NYULibraries/aco-karms;
# the clone in the scratchpad below may be gone after a reboot: clone it again anywhere and point ACO_KARMS there.
ACO_KARMS=/private/tmp/claude-501/s/465699114328/scratchpad/aco-karms HARVEST_MANIFEST=aco \
  nohup python3 -u scripts/aco.py turkey > logs/aco.log 2>&1 &

# Page index of IA books from IA's own OCR (resumable; run again after each batch of downloads lands)
python3 scripts/index_ia_books.py turkey

# macOS metadata files, only in the folders this work created
find books-public-domain -name '._*' -type f -delete
```

## 4. What needs Apple Vision OCR (not started)

**No OCR has been started for Turkey.** Morocco's two Vision workers are running, and the machine-wide limit is two.

`sources-raw/turkey-ocr-needed.txt` lists every PDF that needs Vision OCR, because IA's own text layer for Arabic script is noise:

- 2,771 IA PDFs of the Arabic-script items: ota 2,760, ar 7, fa 4. Most of them are single issues of the Takvim-i Vekayi and Servet-i Fünun, and the vilayet salnames, which are split by year. About 38 GB.
- All 402 ACO volumes.

When a Vision slot is free, `python3 scripts/ocr_queue_build.py turkey` writes `ocr/queue2.tsv` by the same rules (ar, ota and fa IA items, then every ACO PDF), and the OCR runner takes it from there.

The Greek (Bonn) and Latin items keep IA's text layer for now; it is usable but weak on polytonic Greek.
