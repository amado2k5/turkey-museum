# T-22 · The region “Mediterranean Region”

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other regions when it repairs a record, and `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 75 to 105 accounts of places. The estimate takes the names of the check lists below and about as many again of importance 2. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Mediterranean Region” at `/area/mediterranean-region/` tells this region with its rivers, towns, languages and levels, and its best-known places and roads can be read about. A person whose family comes from here finds their town, with its name in Turkish and in the other languages that a source gives.

## Read

- “A region”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.8, 2.9 and 2.12; `docs/engineering/02-journeys.md`, sections 2.6 and 2.8; `docs/engineering/01-concept.md`, §5.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/mediterranean-region` in `data/area/`; the places, monuments, events and roads whose region it is.
- **Measured on 27 December 2026** with the borders of the provinces over `index/wikidata/compact.jsonl.gz` and the check lists of `index/must-not-miss/`: 9,981 items with a position in this region; 121 of the 1,000 best-known places and 123 of the 800 buildings and sites.
- **Sources, in the order in which they are opened:** Spratt and Forbes, `travelsinlyciami01spra` and `travelsinlyciami02spra`; Fellows, `accountofdiscove00fell`; Lanckoroński, `stdtepamphylie01lancuoft`; Davis on Cilicia, `lifeinasiatictur00davi`; Langlois on Cilicia's Armenian texts, `collectiondeshi00langgoog`; Süleyman Fikri on Antalya, `anlyalivsitrhi00fikr`; the yearbook of Adana, `adna-vilayeti-salname`; `articles/pmc/PMC11471220` and `PMC12060430` on the earthquake of 2023; the English Wikipedia's article on each town with its revision, for its first sources. A name such as `cyzicusbeingsome00hasluoft` is a folder below `$MUSEUM_RAW/books-public-domain/archive-org/`; every other path stands below `$MUSEUM_RAW` (“A book of the harvest” of this folder's README).
- **Example:** `content/en/place/konya.md`, a town through its levels.
- **Files that this order writes:** `content/en/area/mediterranean-region.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/T-22-mediterranean-region` from `main`. List the records of the region by class, level and importance.
2. **The text of the region,** as “A region”, step 1, says. It must tell, each with a source: the Taurus, close behind the coast; the plain of Çukurova and its two rivers; the lakes of Isparta and Burdur; Antalya, Adana, Mersin and Antakya; the Orontes and the Amik; cotton, oranges and roses; shepherds and their summer pastures; the languages Turkish, Arabic, Armenian, Greek and Kurdish where a source counts or names them; the earthquakes of Antioch, 526 and 2023 among them.
3. **Towns that must have a page** (Q numbers read in the harvest): Antalya Q6487, Adana Q38545, Antakya Q80561, Mersin Q134291, Kahramanmaraş Q134703, Tarsus Q134287, İskenderun Q174341, Osmaniye Q181379, Isparta Q171031, Burdur Q211811, Ceyhan Q185346, Silifke Q650630, Kozan Q926426, Kaş Q1004438, Demre Q188950, Samandağ Q840957, Elbistan Q117181, Eğirdir Q586434.
4. **Rivers, mountains and lakes that must have a page:** Lake Eğirdir Q1334148, Lake Burdur Q1010475, Seyhan Q910975, Ceyhan River Q1057961, Göksu Q732201, Orontes Q188871, Amik Valley Q481670.
5. **Sites that must have a page:** Antioch Q200441, Xanthos Q464936, Myra Q652024, Perge Q719815, Patara Q233121, Alalakh Q575249, Aspendos Q633757, Antioch of Pisidia Q579468, Anazarbus Q219525, Phaselis Q595329, Mopsuestia Q555923, Termessus Q599462, Sagalassos Q279191, Olympos Q1380189, Hacılar Q908860, Seleucia Pieria Q1605894, Soli Q656954, Karatepe Q1729026, Karain Q1062421, Corycus Q2167586, Tell Tayinat Q907974, Elaiussa Sebaste Q1324870, Arycanda Q718048, Uluburun Q573852. **Buildings that must have a page:** Alanya Castle Q81593, Kızıl Kule Q2470666, St. Nicholas Church Q3671440, Church of Saint Peter Q516472, Mamure Castle Q1524213, Alahan Q94668, Bagras Q799921, Lampron Q1801490. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and roads. The account of a building or of a battle belongs to its level. For a town: where it lies, since when it is attested and by what, which levels stand on top of each other there, what its people lived from, and what a visitor of today would see, each only as far as a source says so.
7. **The pages of the levels** at `/area/mediterranean-region/` lead to `/across/<level>/mediterranean-region/`: open each of the thirteen, compare ten records with their sources for the right region and level. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. Build, and look at `/area/mediterranean-region/` at 390 and at 1440 pixels. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. At most two sentences with their sources, and the link once the framed page is read.
- A province is told by its land and its past, never by a rank of its people. Numbers of faiths and languages stand only with the counter and the year.
- A town with two or more names in use, today or in memory, has them all, each with its language and with who used it when. A name that the state changed stands with the year and the source.
- Hatay was the Sanjak of Alexandretta until 1938 and joined Turkey in 1939: one dated line in the words of the frames, “the Sanjak of Alexandretta, today's Hatay”, and the link to T-52's page.
- The events at Maraş in 1978 have one dated line and the link to T-54's page.
- Antakya and Antioch are one town with two records, the living and the ancient: each account names the other.
- What the earthquake of 2023 destroyed is told with the date of the source.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a town's page would need a subject under a frame in more than two sentences;
- a building's state after February 2023 has only a newspaper as its source.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/mediterranean-region.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/mediterranean-region.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts T-22`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names T-22`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/area/mediterranean-region/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json data` | the records of new sources in `data/source/`, the rows of a repair and the records that they changed, and nothing else |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose region or level was repaired, as a number by importer.
