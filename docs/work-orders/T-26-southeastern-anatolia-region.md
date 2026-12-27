# T-26 · The region “Southeastern Anatolia Region”

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other regions when it repairs a record, and `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 65 to 95 accounts of places. The estimate takes the names of the check lists below and about as many again of importance 2. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Southeastern Anatolia Region” at `/area/southeastern-anatolia-region/` tells this region with its rivers, towns, languages and levels, and its best-known places and roads can be read about. A person whose family comes from here finds their town, with its name in Turkish and in the other languages that a source gives.

## Read

- “A region”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.8, 2.9 and 2.12; `docs/engineering/02-journeys.md`, sections 2.6 and 2.8; `docs/engineering/01-concept.md`, §5.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/southeastern-anatolia-region` in `data/area/`; the places, monuments, events and roads whose region it is.
- **Measured on 27 December 2026** with the borders of the provinces over `index/wikidata/compact.jsonl.gz` and the check lists of `index/must-not-miss/`: 10,199 items with a position in this region; 92 of the 1,000 best-known places and 54 of the 800 buildings and sites.
- **Sources, in the order in which they are opened:** van Berchem and Strzygowski, `amidamateriauxpo00bercuoft`; Sarre and Herzfeld, `archaologischere01sarr` and `archaologischere02sarr`; Bell, `amurathtoamurath00bell`; Parry on Tur Abdin, `sixmonthsinasyr00parrgoog`; Soane, `tomesopotamiakur00soanuoft`; Joshua the Stylite, `chronicleofjoshu00josh`; Le Strange, `landsofeasternca00lest`; the yearbook of Diyarbakır, `diyarbakir-vilayeti-salname`; the Syriac places of `syriaca`; `articles/pmc/PMC12277288`; the English Wikipedia's article on each town with its revision, for its first sources. A name such as `cyzicusbeingsome00hasluoft` is a folder below `$MUSEUM_RAW/books-public-domain/archive-org/`; every other path stands below `$MUSEUM_RAW` (“A book of the harvest” of this folder's README).
- **Example:** `content/en/place/konya.md`, a town through its levels.
- **Files that this order writes:** `content/en/area/southeastern-anatolia-region.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/T-26-southeastern-anatolia-region` from `main`. List the records of the region by class, level and importance.
2. **The text of the region,** as “A region”, step 1, says. It must tell, each with a source: the warm plain between the Taurus and the Syrian border; the Euphrates and the Tigris and the lakes behind their dams; Gaziantep, Şanlıurfa, Diyarbakır and Mardin; pistachios, lentils and cotton; basalt walls and yellow stone; the languages Kurdish, Zazaki, Arabic, Syriac, Turkish and Armenian where a source counts or names them; the Tur Abdin and its monasteries; Hasankeyf under the water; the earthquake of 2023.
3. **Towns that must have a page** (Q numbers read in the harvest): Gaziantep Q93338, Diyarbakır Q83387, Şanlıurfa Q133118, Batman Q159835, Adıyaman Q168197, Mardin Q188022, Siirt Q185084, Kilis Q206881, Şırnak Q131495, Harran Q199547, Nusaybin Q1553052, Cizre Q821363, Midyat Q743601, Silvan Q945404, Birecik Q849497, Hasankeyf Q756957, Kâhta Q375432, Siverek Q216897, Halfeti Q258838.
4. **Rivers, mountains and lakes that must have a page:** Mount Judi Q1143135, Khabur Q685344.
5. **Sites that must have a page:** Göbekli Tepe Q214944, Karahan Tepe Q5996986, Mount Nemrut Q207917, Carchemish Q283680, Edessa Q1190403, Zeugma Q196987, Nevalı Çori Q1151606, Çayönü Q272720, Zincirli Q1039186, Samosata Q1026347, Dara Q585145, Tigranocerta Q720583, Arsameia Q704167, Karakuş Q1728921, Hallan Çemi Q1340632, Boncuklu Tarla Q104823057, Körtik Tepe Q959497, Yesemek Q26959195, Tushhan Q4819172, Sultantepe Q1347916. **Buildings that must have a page:** Mor Gabriel Q1434981, Mor Hananyo Q1776325, Great Mosque of Diyarbakır Q3675546, Gaziantep Castle Q6026101, Rumkale Q1477613, Zerzevan Q28806346, St. Giragos Q1532943. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and roads. The account of a building or of a battle belongs to its level. For a town: where it lies, since when it is attested and by what, which levels stand on top of each other there, what its people lived from, and what a visitor of today would see, each only as far as a source says so.
7. **The pages of the levels** at `/area/southeastern-anatolia-region/` lead to `/across/<level>/southeastern-anatolia-region/`: open each of the thirteen, compare ten records with their sources for the right region and level. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. Build, and look at `/area/southeastern-anatolia-region/` at 390 and at 1440 pixels. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. At most two sentences with their sources, and the link once the framed page is read.
- A province is told by its land and its past, never by a rank of its people. Numbers of faiths and languages stand only with the counter and the year.
- A town with two or more names in use, today or in memory, has them all, each with its language and with who used it when. A name that the state changed stands with the year and the source.
- The conflict since 1984 is told in the founder's words of `05-editorial-frames.md`, §4, and in no others: “an armed Kurdish group”. No town's account names the group, also not in a source's title.
- 1915 has one dated line and the link to T-50a's page; it names Armenians and Syriacs.
- Kurdish is a language with dialects: Kurmanji and Zazaki are named as their sources class them, and every town has its Kurdish name where Wikidata or a source gives it.
- Abraham and Urfa belong to T-55: here the pools and the fish as a visitor sees them.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a town's page would need a subject under a frame in more than two sentences;
- the damage of a town's quarter in 2015 and 2016 has only one side as its source.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/southeastern-anatolia-region.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/southeastern-anatolia-region.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts T-26`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names T-26`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/area/southeastern-anatolia-region/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json data` | the records of new sources in `data/source/`, the rows of a repair and the records that they changed, and nothing else |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose region or level was repaired, as a number by importer.
