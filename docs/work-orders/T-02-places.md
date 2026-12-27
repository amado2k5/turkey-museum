# T-02 · Places: the gazetteer

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-01; E-01; E-09, for the outline |
| May run beside | T-09a; no other: T-03 to T-08 read what it makes |
| Model | Sonnet |
| Size | Measured on 27 December 2026 in `index/wikidata/compact.jsonl.gz` (307,989 items): 67,031 items of places, 52,796 of them settlements; items with a position: Marmara 28,108, Central Anatolia 16,897, Black Sea 16,644, Aegean 14,971, Eastern Anatolia 12,174, Southeastern Anatolia 10,199, Mediterranean 9,981. `contracts/places.md`, section 8, expects 4,901 records under rule A |
| Second reader | no |

## Goal

The museum has the towns, villages, rivers, mountains and ancient sites of Turkey, each with its position, its province, its region and its names in its own scripts. A visitor who types the name of a home town, in the letters of today or in those of a grandmother, finds it.

## Read

- The engine's `contracts/places.md`, whole: rules, the rows for Turkey, settings (section 8), report (section 9).
- `docs/engineering/03-information-architecture.md`, sections 2.2, 2.8, 2.9, 2.12 and 4; `docs/engineering/01-concept.md`, sections 5 and 6; `docs/engineering/decisions.md`, D8, on names.
- “Read the state first”, “Run an import” and “A repair of a record” of this folder's README.

## Inputs

- Manifest sources `wikidata` (623 paths, `cc0`), `pleiades` (4), `al-thurayya` (1); the shapes `places/admin-divisions/geoBoundaries-TUR-ADM1-all.zip`, 81 units, CC BY-SA 2.0, source OpenStreetMap, year 2021.
- The check lists `index/must-not-miss/places-top-1000.json` (1,000 rows) and `buildings-and-sites-top-800.json` (800 rows).
- Record class made: `place`. Example: `place/konya` in `ingest/selected/first.json`, with its names in Turkish, Greek and Ottoman.
- **Files that this order writes:** `ingest/maps.json` with `frame`, `units` and `pairs`, and by the engine's tool `schema/geo/units-1.json`; `ingest/places.json`; `schema/wikidata-types.json` (new); `record` in `schema/admin.json`; rows of `schema/record-fixes.json`; its step in `ingest/order.json`; `ingest/reports/places-by-hand.md`; `data/place/` by the import.
- Not to be touched: the ids `place/konya`, `place/sivas` and `place/antalya`, which the importer must join and not make twice.

## Steps

1. **The tool first:** `for t in .engine/tools/ingest/places.ts .engine/tools/maps/inputs.ts .engine/tools/maps/build-geo.py; do if ! test -f $t; then echo $t; fi; done` prints nothing. If it names a file, the pin does not yet hold the version with E-01 and E-09: stop, write one row into `docs/work-orders/QUESTIONS.md`, and take another order. Read the state of the harvest and count its lines (README).
2. **The outline of the country comes first,** because the tests of this order, T-03 and T-08 read it. Write `ingest/maps.json`: `{"frame":[25.5,35.5,45.0,42.5],"units":["places/admin-divisions/geoBoundaries-TUR-ADM1-all.zip"],"pairs":[]}`. The frame is that of `museum.json`. `osm` stays out here; T-60 adds the key. The shapes of the second level stand under the Open Database License and are never joined. Then `node .engine/tools/maps/inputs.ts --work "$MUSEUM_WORK"` and `uv run .engine/tools/maps/build-geo.py --work "$MUSEUM_WORK"`, as the engine's `contracts/maps.md` says. Right result: `schema/geo/units-1.json` with 81 shapes, and its source, licence, credit and year at its head. The file stands by itself under CC BY-SA 2.0. The outline tells where a point lies; no page draws it as a border before T-60.
3. Write `ingest/places.json`: `v` 1; `floor` "A"; `max_records` 8000; `expect` {"records": 4901, "within": 0.15}, or the number of the first plan with the reason in the pull request; `nature_wikipedias` 5; `pleiades_only` true; `join_km` {"pleiades":25,"thurayya":10,"same_name":3}; `units` null; `name_languages` as in step 4; `hold_types` []; `keep` and `leave_out` with the rows of step 8; `contested` with the rows of step 9.
4. `name_languages`, as the engine's contract has them for Turkey: Latin letters `en`, `tr`, `ku`, `diq`, `lad`, `lzz`; Arabic letters `ar`, `ota`; Greek letters `grc`, `el`; Armenian `hy`, `hyw`; Hebrew letters `he`, `hbo`; Syriac `syc`; and the languages that nobody speaks today, `hit`, `hlu`, `akk`, `xld`, `xlc`, `xcr`, `xpg`, `otk`. Labels in the harvest: tr 240,705, ar 20,672, hy 19,673, el 14,058, ku 10,669, he 8,069, diq 6,681, hyw 2,371, grc 827, lad 532, ota 355, lzz 265.
5. Write `schema/wikidata-types.json` in the shape of the engine's file (`[Q, label, class, kind]`) with: `["Q17051044","mahalle","place","quarter"]` (27,958 items), `["Q1529096","village of Turkey","place","village"]` (19,744), `["Q815324","town municipality of Turkey","place","town"]` (689), `["Q136544643","former village of Turkey","place","former-settlement"]` (219), `["Q48336","province of Turkey","place","province"]` (81). The label is copied from the item, letter by letter: where the data say another word, the data are right.
6. **The provinces.** After the import each row of `units` in `schema/admin.json` gets the key `"record":"place/<slug of the province>"`, for example `{"unit":"TR-42","kind":"province","name":"Konya Province","item":"Q81551","record":"place/konya-province"}`; `node .engine/bin/museum.ts unit-lines` proposes them. Then write the 81 `pairs` of `ingest/maps.json`, one row for each shape: `{"shape":"Konya","place":"place/konya-province"}`; the names of the shapes are read from the file and are Turkish (`İstanbul`, `İzmir`, `Hakkâri`). A province of the Republic and an Ottoman vilayet of the same name are two things: Konya Province begins in 1923, the vilayet of Konya (1867 to 1923) comes from T-04 as a former division.
7. **The places of the slice** stand in `ingest/selected/first.json`. Look at `geop` of `place/konya`, `place/sivas` and `place/antalya`: a place with `approx` gets no point on the moving map. By the engine's `contracts/places.md`, section 3.3, a settlement is `exact` unless the precision of its item is 0.1 degree or coarser: read the precision of Q79857, Q107401 and Q6487 in the harvest and write `exact` for each that is finer. Then add the step `{ "name": "places", "run": "places", "stage": "places" }` to `ingest/order.json`, after `base` and before `first-records`. Plan, read the plan, then import.
8. **What the plan does not settle by itself.** (a) 263 items have no position and 637 lie abroad: an item abroad is no place of this museum; it may be a neighbour with a `tie`. (b) Ephesus Q47611 and Troy Q22647 have only types that no list maps, and Hattusa, Göbekli Tepe and other sites may share this: each of the 1,000 rows of the check list that is missing after the plan and that lies in the land gets a row in `keep` with its class and kind (`ancient-city`, `site`, `river`, `mountain`, `lake`). (c) 54 rows of that list have another class, such as a building: they come with T-04. (d) The House of the Virgin Mary Q135779 is a monument, not a place, and waits for T-55. (e) The pool Balıklıgöl Q805908 is a `lake`.
9. **`contested`,** rows `["Q…","label as it stands in the data","reason"]`: none for a town. Hatay Province Q83274, Tunceli Province Q620742 and Mount Ararat Q72303 are ordinary places and carry no flag; their history stands on the pages of T-52, T-51 and T-55. **The label of a place is the name in use today,** in the letters of today; an older or another name stands with it under “Its names”, with its language and its source, and is never called old, foreign or wrong. A label of the data that takes a side is replaced in `schema/record-fixes.json`, with the source that prints the plain name.
10. Choose the slugs once. Two places of one name follow section 4.4 of the information architecture: the title adds the district or the province. A province and its town have two records: `place/konya` and `place/konya-province`. The ids that the orders T-20 to T-26 and T-50a to T-55b print are read from `data/` by the Q number; the labels there are those of 27 December 2026.
11. Check the first 100 rows of `places-top-1000.json` by hand, one row each in the table of `ingest/reports/places-by-hand.md`: Q number, region, position, name in Turkish, and last the record or the reason. Repair by a row in `keep`, `leave_out` or `contested`, never in `data/`.
12. Run the import a second time, then the checks, the build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No name is written from memory, in any script. A name in Kurdish, Greek, Armenian, Syriac, Laz or Zazaki has a source like every other.
- Names of armed parties never stand in a label, a name or a note. An item of a camp, a checkpoint, a base or a prison is left out.
- A village that was emptied or renamed has its plain facts: the years, the names, the source. What happened there is told by the framed page that covers it.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the plan is more than 15% away from `expect.records`;
- a place has two regions by two sources and both state a unit;
- a district that the data call a province, or the other way round, would change the count of 81.

## Done when

| Command | Result |
|---|---|
| `python3 -I -c "import json;print(len(json.load(open('ingest/maps.json'))['pairs']))"` | 81 |
| `head -c 600 schema/geo/units-1.json` | names the source, the licence CC BY-SA 2.0, the credit and the year 2021; the tool printed 81 shapes |
| `python3 -I docs/work-orders/proof.py table ingest/reports/places-by-hand.md 100` | 100 rows or more, 0 open |
| `python3 -I docs/work-orders/proof.py count ingest/places place lacks=in_area most=2%` | at most 2% of the records of this importer have no region; each such place is listed in `ingest/reports/places.md` |
| `python3 -I -c "import json;print(*[sum(k in u for u in json.load(open('schema/admin.json'))['units']) for k in ('item','record')])"` | 81 81 |
| `python3 -I docs/work-orders/proof.py base` | 0 faults |
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by kind and by region beside the numbers of “Size”; how many places have a name in tr, ku, el, hy, syc, lzz and lad; the rows of `keep`, counted by kind.
