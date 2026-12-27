# T-21 · The region “Aegean Region”

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other regions when it repairs a record, and `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 80 to 110 accounts of places. The estimate takes the names of the check lists below and about as many again of importance 2. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Aegean Region” at `/area/aegean-region/` tells this region with its rivers, towns, languages and levels, and its best-known places and roads can be read about. A person whose family comes from here finds their town, with its name in Turkish and in the other languages that a source gives.

## Read

- “A region”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.8, 2.9 and 2.12; `docs/engineering/02-journeys.md`, sections 2.6 and 2.8; `docs/engineering/01-concept.md`, §5.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/aegean-region` in `data/area/`; the places, monuments, events and roads whose region it is.
- **Measured on 27 December 2026** with the borders of the provinces over `index/wikidata/compact.jsonl.gz` and the check lists of `index/must-not-miss/`: 14,971 items with a position in this region; 144 of the 1,000 best-known places and 121 of the 800 buildings and sites.
- **Sources, in the order in which they are opened:** Strabo, `geographyofstrab06strauoft`; Newton, `travelsdiscover00colngoog` and `travelsdiscover01colngoog`; Chandler, `travelsinasiamin00chan`; Ramsay, `letterstosevench00ramsrich` and `citiesandbishop00ramsgoog`; Cuinet, `laturquiedasieg00cuingoog` and the volumes b and c; the yearbook of Aydın, `aydin-vilayeti-salname-1319-21`; the open data of İzmir, `izmir-opendata`; the English Wikipedia's article on each town with its revision, for its first sources. A name such as `cyzicusbeingsome00hasluoft` is a folder below `$MUSEUM_RAW/books-public-domain/archive-org/`; every other path stands below `$MUSEUM_RAW` (“A book of the harvest” of this folder's README).
- **Example:** `content/en/place/konya.md`, a town through its levels.
- **Files that this order writes:** `content/en/area/aegean-region.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/T-21-aegean-region` from `main`. List the records of the region by class, level and importance.
2. **The text of the region,** as “A region”, step 1, says. It must tell, each with a source: the valleys of the Gediz, the Küçük Menderes and the Büyük Menderes, and how the rivers filled the harbours of Ephesus and Miletus; İzmir; Bergama; the hot springs of Pamukkale; figs, olives, tobacco and cotton; marble; the languages Greek, Turkish, Ladino and Armenian where a source counts or names them; the first railways; the inland high ground of Afyon, Kütahya and Uşak with its tiles and carpets; the earthquakes.
3. **Towns that must have a page** (Q numbers read in the harvest): İzmir Q35997, Denizli Q170967, Bodrum Q172267, Manisa Q147089, Kütahya Q188894, Afyonkarahisar Q166824, Aydın Q170457, Uşak Q189134, Muğla Q216912, Kuşadası Q211952, Çeşme Q217720, Bergama Q737822, Alaşehir Q138280, Nazilli Q637120, Selçuk Q876176, Milas Q924252, Tire Q630533, Ödemiş district Q293927.
4. **Rivers, mountains and lakes that must have a page:** Great Menderes Q211089, Gediz Q1351474, Küçük Menderes Q922382.
5. **Sites that must have a page:** Miletus Q169460, Sardis Q232615, Hierapolis Q7428276, Halicarnassus Q5843680, Mausoleum Q45368, Aphrodisias Q618495, Ephesus Q47611, Library of Celsus Q744406, Letoon Q703480, Priene Q142819, Laodicea on the Lycus Q849709, Knidos Q690575, Phocaea Q428732, Klazomenai Q536598, Thyatira Q1135603, Didyma Q671358, Colophon Q1142488, Teos Q17586, Magnesia on the Maeander Q1432674, Amorium Q174270, Kaunos Q608095, Aizanoi Q411571, Erythrae Q723091, Pinara Q1318876, Tlos Q1325973, Iasos Q279048, Claros Q1933754. **Buildings that must have a page:** Bodrum Castle Q1113602, İsa Bey Mosque Q1673689, Basilica of St. John Q930613, House of the Virgin Mary Q135779, Church of Mary Q2450228. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and roads. The account of a building or of a battle belongs to its level. For a town: where it lies, since when it is attested and by what, which levels stand on top of each other there, what its people lived from, and what a visitor of today would see, each only as far as a source says so.
7. **The pages of the levels** at `/area/aegean-region/` lead to `/across/<level>/aegean-region/`: open each of the thirteen, compare ten records with their sources for the right region and level. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. Build, and look at `/area/aegean-region/` at 390 and at 1440 pixels. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. At most two sentences with their sources, and the link once the framed page is read.
- A province is told by its land and its past, never by a rank of its people. Numbers of faiths and languages stand only with the counter and the year.
- A town with two or more names in use, today or in memory, has them all, each with its language and with who used it when. A name that the state changed stands with the year and the source.
- The fire of 1922 and the war have one dated line and the link to T-50b's page, once it is read.
- The house of Mary and the Seven Sleepers at Ephesus belong to T-55: one sentence and the link.
- The province of Balıkesir is in the Marmara Region and the province of Muğla here: a town goes with its province.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a town's page would need a subject under a frame in more than two sentences;
- a site lies on an island or on the line between two provinces and the import gives it to the wrong one.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/aegean-region.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/aegean-region.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts T-21`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names T-21`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/area/aegean-region/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json data` | the records of new sources in `data/source/`, the rows of a repair and the records that they changed, and nothing else |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose region or level was repaired, as a number by importer.
