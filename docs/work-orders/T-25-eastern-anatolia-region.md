# T-25 · The region “Eastern Anatolia Region”

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other regions when it repairs a record, and `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 75 to 105 accounts of places. The estimate takes the names of the check lists below and about as many again of importance 2. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Eastern Anatolia Region” at `/area/eastern-anatolia-region/` tells this region with its rivers, towns, languages and levels, and its best-known places and roads can be read about. A person whose family comes from here finds their town, with its name in Turkish and in the other languages that a source gives.

## Read

- “A region”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.8, 2.9 and 2.12; `docs/engineering/02-journeys.md`, sections 2.6 and 2.8; `docs/engineering/01-concept.md`, §5.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/eastern-anatolia-region` in `data/area/`; the places, monuments, events and roads whose region it is.
- **Measured on 27 December 2026** with the borders of the provinces over `index/wikidata/compact.jsonl.gz` and the check lists of `index/must-not-miss/`: 12,174 items with a position in this region; 137 of the 1,000 best-known places and 59 of the 800 buildings and sites.
- **Sources, in the order in which they are opened:** Lynch, `armeniatravelsst01lync` and `armeniatravelsst02lync`; Tozer, `TurkishArmeniaAndEasternAsiaMinor`; Mehmed Nusret on Erzurum, `trheierurm00nusr`; Wigram, `cradleofmankindl00wigrrich`; Strzygowski, `diebaukunstderar01strz`; the yearbooks of Van, Bitlis and Erzurum, `van-vilayet-salname`, `salname-vilayeti-bitlis` and `erzurum-vilayet-salname`; Mehmed Sadık, `vanbitlisvilayet00mehm`; Hamd Allah Mustawfi, `TheGeographicalPartOFTheNuzhatAlQulub`; the English Wikipedia's article on each town with its revision, for its first sources. A name such as `cyzicusbeingsome00hasluoft` is a folder below `$MUSEUM_RAW/books-public-domain/archive-org/`; every other path stands below `$MUSEUM_RAW` (“A book of the harvest” of this folder's README).
- **Example:** `content/en/place/konya.md`, a town through its levels.
- **Files that this order writes:** `content/en/area/eastern-anatolia-region.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/T-25-eastern-anatolia-region` from `main`. List the records of the region by class, level and importance.
2. **The text of the region,** as “A region”, step 1, says. It must tell, each with a source: the highest part of the country, with long snow; Lake Van, whose water is soda; the springs of the Euphrates, the Tigris and the Aras; volcanoes, Ararat among them; Van, Erzurum, Kars, Malatya and Bitlis; flocks, cheese and apricots; the languages Kurdish, Zazaki, Turkish, Armenian, Azerbaijani and Syriac where a source counts or names them; fortresses and frontiers; the earthquakes of 1939 and 2011.
3. **Towns that must have a page** (Q numbers read in the harvest): Van Q83061, Erzurum Q122803, Kars Q127063, Malatya Q165995, Erzincan Q136217, Elazığ Q174060, Bingöl Q208472, Iğdır Q483331, Muş Q118995, Ardahan Q202188, Bitlis Q83531, Ağrı Q199575, Hakkâri Q206895, Tunceli Q202195, Doğubayazıt Q849535, Ahlat Q400362, Sarıkamış Q844542, Erciş Q695365, Kemaliye Q1000823.
4. **Rivers, mountains and lakes that must have a page:** Lake Van Q126307, Euphrates Q34589, Tigris Q35591, Mount Ararat Q72303, Aras Q179751, Kura Q156557, Murat Q913193, Nemrut volcano Q948747, Süphan Q1433508.
5. **Sites that must have a page:** Ani Q546010, Arslantepe Q705132, Altıntepe Q447212, Çavuştepe Q272699, Ayanis Q54571, Cafer Höyük Q1025512, Kharpoot Q8195601. **Buildings that must have a page:** Holy Cross Q1281985, Cathedral of Ani Q196161, Van Fortress Q3187042, Cathedral of Kars Q4833028, Varagavank Q291045, Oshki Q308010, Khakhuli Q1568966, Hoşap Castle Q1420248, Menüçehr Mosque Q195422, Tigran Honents Q195948, Horomos Q2727504. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and roads. The account of a building or of a battle belongs to its level. For a town: where it lies, since when it is attested and by what, which levels stand on top of each other there, what its people lived from, and what a visitor of today would see, each only as far as a source says so.
7. **The pages of the levels** at `/area/eastern-anatolia-region/` lead to `/across/<level>/eastern-anatolia-region/`: open each of the thirteen, compare ten records with their sources for the right region and level. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. Build, and look at `/area/eastern-anatolia-region/` at 390 and at 1440 pixels. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. At most two sentences with their sources, and the link once the framed page is read.
- A province is told by its land and its past, never by a rank of its people. Numbers of faiths and languages stand only with the counter and the year.
- A town with two or more names in use, today or in memory, has them all, each with its language and with who used it when. A name that the state changed stands with the year and the source.
- 1915 has one dated line, “the deportations and killings of 1915”, in the page of the region and in the account of a town whose sources speak of it, and the link to T-50a's page.
- Dersim, today's Tunceli: one dated line on 1937 and 1938 and the link to T-51's page. The conflict since 1984 is told in the founder's words of `05-editorial-frames.md`, §4, and in no others.
- An Armenian church or town is named as Armenian, with its Armenian name in Armenian letters where a source gives it.
- Ararat's ark belongs to T-55: here the mountain.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a town's page would need a subject under a frame in more than two sentences;
- a source of today calls an Armenian or a Georgian building only “Seljuk” or “of unknown builders”.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/eastern-anatolia-region.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/eastern-anatolia-region.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts T-25`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names T-25`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/area/eastern-anatolia-region/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json data` | the records of new sources in `data/source/`, the rows of a repair and the records that they changed, and nothing else |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose region or level was repaired, as a number by importer.
