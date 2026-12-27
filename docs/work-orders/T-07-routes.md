# T-07 · Roads, pilgrims, sea ways and railways

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-02; E-12 |
| May run beside | T-03 to T-06; it shares `ingest/order.json`, `ingest/stamps.json` and `ingest/state.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | Measured on 27 December 2026: Itiner-e has 2,359 segments inside Turkey; `contracts/routes.md` counts 277 groups of main roads, makes 204 roads of them, 147 with a date, and lists 1,137 secondary segments; 9 routes by hand (the tables of “Steps”) |
| Second reader | no |

## Goal

A visitor can follow a road stop by stop: the royal road from Sardis, the caravans to Bursa, the pilgrims from Istanbul, the railway from Haydarpaşa to the east. Each stop has a source that names it on this road.

## Read

- The engine's `contracts/routes.md`, whole: section 3.4 (stops), 6 (a route by hand), 8.2 (the finished example, Iconium to Ankyra: six segments, 214.0 km), 9 (settings).
- `docs/engineering/03-information-architecture.md`, section 2.14; “Records by hand” and “The shared subjects” of this folder's README.

## Inputs

- Record class: `route`. The slice has no example: see `contracts/routes.md`, section 8, and the engine's `fixture/data/route/test-00.jsonl`: `"stops":[{"id":"place/test-town-alpha","s":0},{"t":"Test Milestone","geo":[5,5.2],"s":0},…]`.
- Harvest: the file of segments of `itiner-e` (3 paths, CC BY 4.0; `grep -h itiner-e "$MUSEUM_RAW"/manifests/*.jsonl` names it); the books of the table in step 4.
- **Files that this order writes:** `ingest/routes.json`; `ingest/selected/routes.json`; two steps in `ingest/order.json`; a row of `schema/sources.json` for a source that has none; `ingest/own-manifest.jsonl`; `data/route/` by the import; `site/addresses.lock`.
- Not to be touched: places. A stop without a record stays a named point.

## Steps

1. **The tool first:** `for t in .engine/tools/ingest/routes.ts; do if ! test -f $t; then echo $t; fi; done` prints nothing. If it names a file, the pin does not yet hold the version with E-12: stop, write one row into `docs/work-orders/QUESTIONS.md`, and take another order. Write `ingest/routes.json`: `{ "v": 1, "near_km": 2, "gap_km": 2, "min_stops": 2, "to": {} }`. Import the 204 main roads. Their names are ancient pairs (“Iconium – Ankyra”); the importer leaves `desc` empty.
2. **Write the 204 sentences,** one for each road, that say it in the towns of today, for example “The road ran from Iconium, today's Konya, north to Ankyra, today's Ankara.” Each is read from the two ends of the record and their places, and stands in `ingest/routes.json` where the contract says. An end that has no town of today is named by its province. The sentence says “the atlas gives no date” when the road has none; it says “conjectured” when the segments do.
3. **The two shared roads** (the table in this folder's README) go into `ingest/selected/routes.json` with these rows, letter by letter; `src`, `names` and the stops are added:

   ```json
   {"id":"route/silk-roads","kind":"caravan-route","label":"Silk Roads","desc":"The roads and sea ways between China, Central Asia and the Mediterranean.","tie":"Caravans with silk from Iran came to Bursa.","imp":3},
   {"id":"route/damascus-pilgrim-road","kind":"pilgrim-route","label":"The pilgrim road from Damascus","desc":"The road of the yearly caravan of pilgrims from Damascus to Mecca.","tie":"Pilgrims from Istanbul and Anatolia joined the caravan at Damascus.","imp":3,"own":"syria"}
   ```

   Both are short: two stops or more in this land, as a source names them, and no line on the map.
4. Write these seven by hand into the same list, each with `id`, `kind`, `label`, `desc` and `tie` as the table has them, each with three stops or more, each stop with the source that names it on this road, in the source's order:

   | `id`, `kind` | `label` | `desc` | `tie` | Where its stops are read first |
   |---|---|---|---|---|
   | `route/royal-road-of-the-persian-kings`, `road` | The royal road of the Persian kings | The road with stations between Sardis and Susa that Herodotus describes. | The road began at Sardis. | Herodotus, Histories 5.52 to 54, at Wikisource, in the translation of Godley or Macaulay |
   | `route/pilgrim-road-from-istanbul`, `pilgrim-route` | The pilgrim road from Istanbul | The road on which pilgrims and the sultan's gifts went from Üsküdar to Damascus. | The caravan set out from Üsküdar. | Evliya Çelebi, Seyahatname, volume 3, `evliyaelebisey03evliuoft`, by its pages |
   | `route/ibn-battuta-in-anatolia`, `road` | Ibn Battuta in Anatolia | The way that Ibn Battuta tells of his journey through the towns of the beyliks. | He landed at Alanya and went by Antalya, Konya and Bursa. | the harvest's edition of his travels, by its pages; the volume of Anatolia is the second of the French edition |
   | `route/evliya-celebi-to-bursa`, `road` | Evliya Çelebi goes to Bursa | The first journey that Evliya Çelebi tells after Istanbul. | He went by boat over the Sea of Marmara to Mudanya and Bursa. | Seyahatname, volume 2, in the harvest or at Wikisource, by its pages |
   | `route/first-crusade-in-anatolia`, `road` | The First Crusade in Anatolia, 1097 to 1098 | The way of the armies of the First Crusade from Nicaea to Antioch. | The armies marched from İznik by Eskişehir and Konya to Antakya. | an edition out of copyright of an eyewitness, at archive.org, by its pages |
   | `route/baghdad-railway`, `railway` | The Baghdad Railway | The railway from Konya towards Baghdad, built from 1903 on. | The line begins at Konya, where the Anatolian railway ended. | its article (Q639128) with the revision, and an open study on its stations |
   | `route/ankara-to-sivas-railway`, `railway` | The railway from Ankara to Sivas | The first long line of the Republic, opened to Kayseri in 1927 and to Sivas in 1930. | The line runs from Ankara by Kayseri to Sivas. | the state railways' own history page, and one independent source for the years |
5. A road that cannot be written so waits: name it in the pull request, with the book that it needs. If a source gives another year than the table, the source is right: change the sentence and name it.
6. A line on the map is drawn only where a source has the line. Else the stops are points. A sea way has no line.
7. **Each road carries `tie`,** the sentence that binds it to this land, with its source in `x.s.tie`. A stop alone does not bind it: without `tie`, an area or an edge to a place the road gets no page, and no check says so. The account belongs to the order of the region in which most of its stops lie.
8. Add the steps to `ingest/order.json`: the importer `routes` and the list `routes`, both of the stage `routes`, behind the last step of an earlier stage that is there (the engine's order: base, places, im, wikidata, objects, media, routes, library) and before `library`. Import, check, build, `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No name and no distance comes from al-Thurayya: it gives lines without names.
- “Sea Lane” and “River” of Itiner-e are lines that a computer drew. They make no road.
- **No road of flight, of deportation or of expulsion is a route,** in 1915, in 1922 to 1923 or later: a way of that kind is told on its framed page in words, and never drawn. No front line, no checkpoint and no corridor is a route.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source of the Baghdad Railway tells of the deported on it: leave it to T-50a, and give the stations alone;
- two sources give the stations of a road in another order.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py shared T-07` | the two shared roads have their records, with the right `own`; 0 faults |
| `python3 -I docs/work-orders/proof.py count ingest/routes route least=204 most=204` | 204 records of Itiner-e, or the number of the plan with the reason in the pull request |
| `python3 -I docs/work-orders/proof.py count ingest/selected-routes route least=5 most=9` | at least 5 and at most 9 by hand (seven, and the two short ones) |
| `for r in royal-road-of-the-persian-kings pilgrim-road-from-istanbul ibn-battuta-in-anatolia evliya-celebi-to-bursa first-crusade-in-anatolia baghdad-railway ankara-to-sivas-railway; do if ! test -f dist/route/$r/index.html; then echo $r; fi; done`, after the build | prints only the roads that wait for a book, each named in the pull request |
| `python3 -I docs/work-orders/proof.py road ingest/selected/routes.json` | each road has three stops or more (the two short ones two), each stop its `s`, and the distances show no jump back that the source does not tell |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table of the roads by hand: stops, stops with a record, sources; the roads that wait and the book that each needs.
