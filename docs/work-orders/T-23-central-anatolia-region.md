# T-23 · The region “Central Anatolia Region”

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other regions when it repairs a record, and `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 85 to 120 accounts of places. The estimate takes the names of the check lists below and about as many again of importance 2. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Central Anatolia Region” at `/area/central-anatolia-region/` tells this region with its rivers, towns, languages and levels, and its best-known places and roads can be read about. A person whose family comes from here finds their town, with its name in Turkish and in the other languages that a source gives.

## Read

- “A region”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.8, 2.9 and 2.12; `docs/engineering/02-journeys.md`, sections 2.6 and 2.8; `docs/engineering/01-concept.md`, §5.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/central-anatolia-region` in `data/area/`; the places, monuments, events and roads whose region it is.
- **Measured on 27 December 2026** with the borders of the provinces over `index/wikidata/compact.jsonl.gz` and the check lists of `index/must-not-miss/`: 16,897 items with a position in this region; 153 of the 1,000 best-known places and 95 of the 800 buildings and sites.
- **Sources, in the order in which they are opened:** Ramsay, `historicalgeogra01rams` and `impressionsoftur00ramsrich`; Dawkins on Cappadocian Greek, `moderngreekinas00hallgoog`; Childs, `acrossasiaminoro00chiluoft`; Ainsworth, `travelsandresea00ainsgoog`; Luke on Konya, `cityofdancingder00lukeuoft`; Rott, `kleinasiatische00rottgoog`; the yearbooks of Konya, Ankara and Sivas, `salname-Vilayet-Konya`, `ankarh-Vilayeti-salname` and `sivas-vilayeti-salname`; Halil Edhem and van Berchem, `MIFAO29`; the English Wikipedia's article on each town with its revision, for its first sources. A name such as `cyzicusbeingsome00hasluoft` is a folder below `$MUSEUM_RAW/books-public-domain/archive-org/`; every other path stands below `$MUSEUM_RAW` (“A book of the harvest” of this folder's README).
- **Example:** `content/en/place/konya.md`, a town through its levels.
- **Files that this order writes:** `content/en/area/central-anatolia-region.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/T-23-central-anatolia-region` from `main`. List the records of the region by class, level and importance.
2. **The text of the region,** as “A region”, step 1, says. It must tell, each with a source: the high steppe, its winters and its wheat; Lake Tuz; the Kızılırmak and the Sakarya; Erciyes and Hasan, the volcanoes that made Cappadocia's soft rock; Ankara, Konya, Kayseri and Sivas; mohair, carpets and salt; the languages Turkish, Kurdish, Cappadocian Greek and Armenian where a source counts or names them; the railway; the capital since 1923.
3. **Towns that must have a page** (Q numbers read in the harvest): Ankara Q3640, Kayseri Q48338, Konya Q79857, Eskişehir Q168866, Sivas Q107401, Aksaray Q182025, Karaman Q262579, Nevşehir Q206879, Kırşehir Q208005, Niğde Q194146, Yozgat Q210292, Kırıkkale Q206891, Çankırı Q209925, Akşehir Q169974, Ürgüp Q335010, Divriği Q743587, Göreme Q6710593, Avanos Q790160, Beyşehir Q127389.
4. **Rivers, mountains and lakes that must have a page:** Kızılırmak Q257785, Sakarya Q217466, Mount Erciyes Q126804, Mount Hasan Q1302768, Lake Beyşehir Q369923, Lake Tuz Q211823, Göreme National Park Q620593.
5. **Sites that must have a page:** Çatalhöyük Q192522, Gordion Q542854, Kültepe Q538605, Derinkuyu underground city Q1328958, Tyana Q1423615, Pessinus Q728353, Lystra Q535982, Derbe Q20717624, Aşıklı Höyük Q794830, Alışar Höyük Q9148422, Acemhöyük Q8438175, Ihlara Q1366229. **Buildings that must have a page:** Divriği Q581641, Mevlâna Museum Q902957, Alâeddin Mosque Konya Q2620007, Ankara Castle Q206225, Temple of Augustus Q1640233, Eşrefoğlu Mosque Q2494934, İnce Minaret Q4287964, Gök Medrese Sivas Q5626500, Hacı Bayram Q769575, Haji Bektash complex Q20474091. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and roads. The account of a building or of a battle belongs to its level. For a town: where it lies, since when it is attested and by what, which levels stand on top of each other there, what its people lived from, and what a visitor of today would see, each only as far as a source says so.
7. **The pages of the levels** at `/area/central-anatolia-region/` lead to `/across/<level>/central-anatolia-region/`: open each of the thirteen, compare ten records with their sources for the right region and level. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. Build, and look at `/area/central-anatolia-region/` at 390 and at 1440 pixels. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. At most two sentences with their sources, and the link once the framed page is read.
- A province is told by its land and its past, never by a rank of its people. Numbers of faiths and languages stand only with the counter and the year.
- A town with two or more names in use, today or in memory, has them all, each with its language and with who used it when. A name that the state changed stands with the year and the source.
- Konya, Sivas and the Alâeddin Mosque have texts or records from the slice: their texts are not written again. A mistake found in one is repaired with its source and named in the hand back.
- The events at Sivas in 1993 have one dated line and the link to T-54's page.
- The village and the followers of Haji Bektash: what Alevis and Bektashis say belongs to T-30a.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a town's page would need a subject under a frame in more than two sentences;
- the text of Konya of the slice and a source of this order disagree.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/central-anatolia-region.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/central-anatolia-region.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts T-23`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names T-23`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/area/central-anatolia-region/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json data` | the records of new sources in `data/source/`, the rows of a repair and the records that they changed, and nothing else |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose region or level was repaired, as a number by importer.
