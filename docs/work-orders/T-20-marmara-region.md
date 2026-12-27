# T-20 · The region “Marmara Region”

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other regions when it repairs a record, and `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 90 to 130 accounts of places. The estimate takes the names of the check lists below and about as many again of importance 2. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Marmara Region” at `/area/marmara-region/` tells this region with its rivers, towns, languages and levels, and its best-known places and roads can be read about. A person whose family comes from here finds their town, with its name in Turkish and in the other languages that a source gives.

## Read

- “A region”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.8, 2.9 and 2.12; `docs/engineering/02-journeys.md`, sections 2.6 and 2.8; `docs/engineering/01-concept.md`, §5.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/marmara-region` in `data/area/`; the places, monuments, events and roads whose region it is.
- **Measured on 27 December 2026** with the borders of the provinces over `index/wikidata/compact.jsonl.gz` and the check lists of `index/must-not-miss/`: 28,108 items with a position in this region; 163 of the 1,000 best-known places and 258 of the 800 buildings and sites.
- **Sources, in the order in which they are opened:** Grosvenor, `constantinople01grosuoft` and `constantinople02grosuoft`; van Millingen, `byzantineconstan00vanm`; Hasluck, `cyzicusbeingsome00hasluoft`; Mehmed Raif, `ldpd_11727060_000`; Rifat Osman on Edirne, `edirnerehnmsi00osma`; the yearbook of Hüdavendigar, `hdavendigrvilyet00unse`; İsmail Beliğ on Bursa, `trhibrsa00smlbuoft`; the Black Sea Pilot on the straits, `blackseapilotda00offigoog`; `articles/pmc/PMC5931589`; the English Wikipedia's article on each town with its revision, for its first sources. A name such as `cyzicusbeingsome00hasluoft` is a folder below `$MUSEUM_RAW/books-public-domain/archive-org/`; every other path stands below `$MUSEUM_RAW` (“A book of the harvest” of this folder's README).
- **Example:** `content/en/place/konya.md`, a town through its levels.
- **Files that this order writes:** `content/en/area/marmara-region.md` with its `.cites.json`; the accounts; `content/tensions/istanbul-the-names-of-a-city.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/T-20-marmara-region` from `main`. List the records of the region by class, level and importance.
2. **The text of the region,** as “A region”, step 1, says. It must tell, each with a source: the two straits and the sea between them; Istanbul on two continents and its names; Bursa and Uludağ; Edirne and its rivers; İznik and its lake; Troy's plain; silk, tiles, olives and factories; the languages Greek, Armenian, Ladino, Bulgarian and Turkish where a source counts or names them; the earthquakes of 1766, 1894 and 1999; how the biggest city of the country grew.
3. **Towns that must have a page** (Q numbers read in the harvest): Istanbul Q406, Edirne Q43387, Bursa Q40738, İzmit Q129649, Adapazarı Q175323, Tekirdağ Q182009, İznik Q217125, Yalova Q205942, Balıkesir Q199723, Kırklareli Q206903, Bilecik Q208006, Çanakkale Q199712, Gelibolu Q216907, Söğüt Q768506, Bandırma Q214651, Üsküdar Q326339, Beyoğlu Q217411, Fatih Q732923, Edremit Q1021818, Gemlik Q753752, Mudanya Q856171.
4. **Rivers, mountains and lakes that must have a page:** Uludağ Q925688, Golden Horn Q179839, Gallipoli Q192860, Maritsa Q204347, Dardanelles Q6514.
5. **Sites that must have a page:** Nicomedia Q209349, Abydos Q336446, Cyzicus Q615449, Assos Q744631, Sestos Q593737, Lampsacus Q1229422, Alexandria Troas Q1393407. **Buildings that must have a page:** Hagia Sophia Q12506, Sultan Ahmed Q80541, Topkapı Q170495, Süleymaniye Q178643, Selimiye Q184534, Galata Tower Q91274, Chora Q849489, Hagia Irene Q736676, Rumeli Hisarı Q90801, Anadoluhisarı Q81650, Grand Mosque of Bursa Q32339, Green Mosque Bursa Q1549086, Zeyrek Q197094, Church of the Holy Apostles Q586568, Pammakaristos Q1420984, Old Mosque Edirne Q3307794, Üç Şerefeli Q3308631, Bayezid II Mosque Q853064. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: places and roads. The account of a building or of a battle belongs to its level. For a town: where it lies, since when it is attested and by what, which levels stand on top of each other there, what its people lived from, and what a visitor of today would see, each only as far as a source says so.
7. **The card “The names of a city: Constantinople and Istanbul”** (`05-editorial-frames.md`, §5): `content/tensions/istanbul-the-names-of-a-city.json`, in the form of “The readings of a tension card” of this folder's README; its slug begins with the slug of `place/istanbul`, and so it stands on that page. Two readings at least, with documents that speak of the name: the official use of Turkey (the law or the circular of the post of 1930, opened and read), and the use of the Greek Orthodox (Rum) community or of the scholars. A reading without a document that was opened is left out; with fewer than two the card waits, and a row in `docs/work-orders/QUESTIONS.md` says for what.
8. **The pages of the levels** at `/area/marmara-region/` lead to `/across/<level>/marmara-region/`: open each of the thirteen, compare ten records with their sources for the right region and level. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
9. Build, and look at `/area/marmara-region/` at 390 and at 1440 pixels. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. At most two sentences with their sources, and the link once the framed page is read.
- A province is told by its land and its past, never by a rank of its people. Numbers of faiths and languages stand only with the counter and the year.
- A town with two or more names in use, today or in memory, has them all, each with its language and with who used it when. A name that the state changed stands with the year and the source.
- Istanbul has had many names, and each is told with its language, its user and its years: Byzantion, Constantinople, Konstantiniyye, İstanbul, Bolis. The tension card on the names of the city is written here (step 7).
- Hagia Sophia (Q12506) gets its account from T-19, and its page after 1453, 1934 and 2020 from T-54a. Here one line and the link.
- Troy and Abydos stand in the province of Çanakkale and so in this region; the story of the Trojan War belongs to T-55.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a town's page would need a subject under a frame in more than two sentences;
- a source gives a name of Istanbul as “the original” one.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/marmara-region.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/marmara-region.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts T-20`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names T-20`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/area/marmara-region/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json data` | the records of new sources in `data/source/`, the rows of a repair and the records that they changed, and nothing else |
| `node .engine/bin/museum.ts check` on `content/tensions/istanbul-the-names-of-a-city.json`, or the row in `docs/work-orders/QUESTIONS.md` | the card has two readings or more, each with a source; or the row stands |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose region or level was repaired, as a number by importer.
