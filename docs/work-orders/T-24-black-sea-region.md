# T-24 · The region “Black Sea Region”

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other regions when it repairs a record, and `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 80 to 110 accounts of places. The estimate takes the names of the check lists below and about as many again of importance 2. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Black Sea Region” at `/area/black-sea-region/` tells this region with its rivers, towns, languages and levels, and its best-known places and roads can be read about. A person whose family comes from here finds their town, with its name in Turkish and in the other languages that a source gives.

## Read

- “A region”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.8, 2.9 and 2.12; `docs/engineering/02-journeys.md`, sections 2.6 and 2.8; `docs/engineering/01-concept.md`, §5.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/black-sea-region` in `data/area/`; the places, monuments, events and roads whose region it is.
- **Measured on 27 December 2026** with the borders of the provinces over `index/wikidata/compact.jsonl.gz` and the check lists of `index/must-not-miss/`: 16,644 items with a position in this region; 164 of the 1,000 best-known places and 61 of the 800 buildings and sites.
- **Sources, in the order in which they are opened:** the Studia Pontica, `Travel1890sAndersonStudiaPontica1`, `Travel1900CumontStudiaPontica2` and `StudiaPonticaIIIAnderson`; Hamilton, `researchesinasia01hami`; Ioannides on Trebizond, `historiakaistat01iagoog`; Hüseyin Hüsameddin on Amasya, `amasyatrhi01yasauoft` and following; the yearbooks of Trabzon and Kastamonu, `trabzon-vilayeti-salnmh` and `kastamonu-vilayeti-salname`; the Black Sea Pilot, `blackseapilotda00offigoog`; Garstang, `landofhittitesac00garsuoft`; the English Wikipedia's article on each town with its revision, for its first sources. A name such as `cyzicusbeingsome00hasluoft` is a folder below `$MUSEUM_RAW/books-public-domain/archive-org/`; every other path stands below `$MUSEUM_RAW` (“A book of the harvest” of this folder's README).
- **Example:** `content/en/place/konya.md`, a town through its levels.
- **Files that this order writes:** `content/en/area/black-sea-region.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/T-24-black-sea-region` from `main`. List the records of the region by class, level and importance.
2. **The text of the region,** as “A region”, step 1, says. It must tell, each with a source: the Pontic mountains, the rain, and the forest between them and the sea; tea, hazelnuts, maize, anchovies and coal; Trabzon, Samsun, Sinop, Amasya; the dry side behind the mountains with Çorum and Tokat, where Hattusa lies; the languages Turkish, Laz, Pontic Greek, Georgian, Hemshin Armenian and Circassian where a source counts or names them; wooden houses and high pastures; the exchange of 1923 in one line.
3. **Towns that must have a page** (Q numbers read in the harvest): Trabzon Q45301, Amasya Q170532, Samsun Q160450, Sinop Q599416, Tokat Q183651, Çorum Q206900, Rize Q201101, Artvin Q193445, Bolu Q200951, Giresun Q201095, Bayburt Q211828, Ordu Q184539, Zonguldak Q187895, Kastamonu Q155915, Karabük Q189697, Düzce Q206885, Safranbolu Q192501, Bartın Q211805, Gümüşhane Q214303, Merzifon Q958135, Niksar Q513980, Amasra Q455458.
4. **Rivers, mountains and lakes that must have a page:** Yeşilırmak Q1145293, Çoruh Q70970, Mount Kaçkar Q1641126.
5. **Sites that must have a page:** Hattusa Q181007, Alacahöyük Q558861, Yazılıkaya Q529923, Heraclea Pontica Q302511, Nerik Q916681, Sapinuwa Q3620, Maşat Höyük Q3303460, Pompeiopolis Q1899754, Hadrianopolis Q1301195. **Buildings that must have a page:** Sümela Q1419157, Hagia Sophia Trabzon Q1568666, Zilkale Q8071903, Vazelon Q829582, Ishkhani Q3653191, Mahmut Bey Mosque Q21526534, Tombs of the Kings of Pontus Q6022363, Gök Medrese Q19605502. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and roads. The account of a building or of a battle belongs to its level. For a town: where it lies, since when it is attested and by what, which levels stand on top of each other there, what its people lived from, and what a visitor of today would see, each only as far as a source says so.
7. **The pages of the levels** at `/area/black-sea-region/` lead to `/across/<level>/black-sea-region/`: open each of the thirteen, compare ten records with their sources for the right region and level. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. Build, and look at `/area/black-sea-region/` at 390 and at 1440 pixels. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. At most two sentences with their sources, and the link once the framed page is read.
- A province is told by its land and its past, never by a rank of its people. Numbers of faiths and languages stand only with the counter and the year.
- A town with two or more names in use, today or in memory, has them all, each with its language and with who used it when. A name that the state changed stands with the year and the source.
- The Greeks of the coast left in 1922 and 1923: one dated line and the link to the page of 1923. The deportations of the war years belong to T-50b.
- The events at Çorum in 1980 have one dated line and the link to T-54's page.
- Laz, Hemshin and Pontic Greek are languages, not “accents”: each is named as its source classes it.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a town's page would need a subject under a frame in more than two sentences;
- a source of the region writes of a people only as an enemy.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/black-sea-region.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/black-sea-region.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts T-24`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names T-24`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/area/black-sea-region/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json data` | the records of new sources in `data/source/`, the rows of a repair and the records that they changed, and nothing else |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose region or level was repaired, as a number by importer.
