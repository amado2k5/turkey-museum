# T-11 · Level 2: First villages

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09 |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 25 to 40 accounts of sites, finds and works; the check list holds no person of this level. The estimate counts the names of the check lists in `index/must-not-miss/` that belong to these years. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “First villages” at `/level/first-villages/` tells this level in the museum's voice, region by region, with its sources, and its best-known people, places, things and events have their accounts. It is the level of Göbekli Tepe, Çatalhöyük and Aşıklı Höyük: people build together, settle down, and begin to sow and to keep animals.

## Read

- “A level”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.10 and 2.11; `docs/engineering/01-concept.md`, §4, the row of this level.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/first-villages` of `schema/periods.json`; every record whose level it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** `articles/pmc/PMC6493732` (cereals at Göbekli Tepe), `PMC13596785` (burials there), `PMC7525142`; `PMC11379307`, `PMC8191975`, `PMC8904496` (Çatalhöyük: inequality, plants, pigments and the dead); `PMC8210650` and `PMC9942817` (kinship and village societies); `PMC6469938` and `PMC11014441` (Aşıklı Höyük and its sheep); `PMC13412058` (obsidian); `PMC11666786` (Çukuriçi Höyük), all below `articles/pmc/`; the data sets under `zenodo/` whose title names one of these sites; and the English Wikipedia's article on the subject with its revision, for its first sources, and for a fact only beside a second source. A name such as `herodotus01hero` is a folder below `$MUSEUM_RAW/books-public-domain/archive-org/`; every other path stands below `$MUSEUM_RAW` (“A book of the harvest” of this folder's README).
- **Example:** `content/en/state/seljuks-of-rum.md` for the voice and the citations (it has no part for each region; this level needs them); `content/en/place/konya.md` for an account that walks through several levels.
- **Files that this order writes:** `content/en/period/first-villages.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/T-11-first-villages` from `main`. List the records of the level by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the level,** as “A level”, step 2, says: an opening, then the seven regions under their headings. It must tell, each with a source:
   - The opening: what changed and how slowly: building together, staying, sowing, herding; what obsidian and shells say about the roads; houses, walls paintings and the dead under the floors; that no writing exists and no name of a person is known
   - Marmara Region: the first villages near the Sea of Marmara and what reached Europe
   - Aegean Region: Çukuriçi Höyük near Ephesus and the first farmers of the coast
   - Mediterranean Region: Hacılar and the lakes; Mersin and the plain of Cilicia
   - Central Anatolia Region: Aşıklı Höyük and Çatalhöyük
   - Black Sea Region: what is known, or that little is
   - Eastern Anatolia Region: Cafer Höyük and the upper Euphrates
   - Southeastern Anatolia Region: Göbekli Tepe, Karahan Tepe, Nevalı Çori, Çayönü, Hallan Çemi, Körtik Tepe and Boncuklu Tarla
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 27 December 2026): Göbekli Tepe Q214944, Karahan Tepe Q5996986, Nevalı Çori Q1151606, Çayönü Q272720, Hallan Çemi Q1340632, Körtik Tepe Q959497, Boncuklu Tarla Q104823057, Çatalhöyük Q192522, Aşıklı Höyük Q794830, Hacılar Q908860, Cafer Höyük Q1025512. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   No person of this level is known by name in the check list, and the text invents none.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The seven pages across.** Open `/across/first-villages/marmara-region/` and the same for `aegean-region`, `mediterranean-region`, `central-anatolia-region`, `black-sea-region`, `eastern-anatolia-region`, `southeastern-anatolia-region`. Compare ten records of each with their sources for the right region and level. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/level/first-villages/` at 390 and at 1440 pixels: the seven regions stand in the fixed order, each with its records or with the plain sentence that little is known; below it “Before farming” and above it “Copper Age” are linked. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept: each is read in its source.
- A region of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- “The first temple of the world”, “the mother goddess” and “the oldest city” are said by somebody: the text names who says so and what others answer, or leaves the words out.
- What a figure or a pillar meant is told as an interpretation with its author.
- A burial is described, never shown.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source of the last five years overturns a statement of the page and only its abstract can be read.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/first-villages.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/first-villages.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/first-villages.md` | the seven headings “Marmara Region” to “Southeastern Anatolia Region”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts T-11`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names T-11`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/level/first-villages/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
