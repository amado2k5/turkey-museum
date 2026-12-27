# T-10 · Level 1: Before farming

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09 |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 15 to 25 accounts, almost all of caves, sites and finds; the check list holds no person of this level. The estimate counts the names of the check lists in `index/must-not-miss/` that belong to these years. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Before farming” at `/level/before-farming/` tells this level in the museum's voice, region by region, with its sources, and its best-known people, places, things and events have their accounts. It is the longest level of the museum and the one of which least is known: caves, stone tools, and the first people who left a trace in this land.

## Read

- “A level”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.10 and 2.11; `docs/engineering/01-concept.md`, §4, the row of this level.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/before-farming` of `schema/periods.json`; every record whose level it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** `articles/pmc/PMC7525142` (sediments at Göbekli Tepe, for the land at the end of the ice age); `articles/pmc/PMC13412058` (obsidian and where it came from); the open data sets under `zenodo/` and `mendeley/` whose title names a cave or the Palaeolithic; the three encyclopedia articles whose revisions `schema/periods.json` names for the start of this level (Prehistory of Anatolia, Yarımburgaz Cave, Karain Cave), read for the excavation reports that they cite; and the English Wikipedia's article on the subject with its revision, for its first sources, and for a fact only beside a second source. A name such as `herodotus01hero` is a folder below `$MUSEUM_RAW/books-public-domain/archive-org/`; every other path stands below `$MUSEUM_RAW` (“A book of the harvest” of this folder's README).
- **Example:** `content/en/state/seljuks-of-rum.md` for the voice and the citations (it has no part for each region; this level needs them); `content/en/place/konya.md` for an account that walks through several levels.
- **Files that this order writes:** `content/en/period/before-farming.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/T-10-before-farming` from `main`. List the records of the level by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the level,** as “A level”, step 2, says: an opening, then the seven regions under their headings. It must tell, each with a source:
   - The opening: how old the oldest traces are, with the range that the source gives, and by what they were dated; the ice ages, the sea level and the land that lay dry; hunters and gatherers; obsidian and where it was carried
   - Marmara Region: Yarımburgaz Cave near Istanbul; the straits when the sea stood lower
   - Aegean Region: the coast before the sea rose; what is known of open-air sites
   - Mediterranean Region: Karain Cave near Antalya, its layers and what was found in them; the caves of Hatay
   - Central Anatolia Region: the obsidian mountains of Cappadocia
   - Black Sea Region: what is known, or that little is
   - Eastern Anatolia Region: the high land and its obsidian sources
   - Southeastern Anatolia Region: the terraces of the Euphrates and the Tigris; the last hunters before Göbekli Tepe
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 27 December 2026): Karain Cave Q1062421, Yarımburgaz Cave Q6537899. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   No person of this level is known by name in the check list, and the text invents none.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The seven pages across.** Open `/across/before-farming/marmara-region/` and the same for `aegean-region`, `mediterranean-region`, `central-anatolia-region`, `black-sea-region`, `eastern-anatolia-region`, `southeastern-anatolia-region`. Compare ten records of each with their sources for the right region and level. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/level/before-farming/` at 390 and at 1440 pixels: the seven regions stand in the fixed order, each with its records or with the plain sentence that little is known; above it “First villages” is linked. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept: each is read in its source.
- A region of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- A date is a range with its method and its source (“between about 200,000 and 150,000 years ago, by …”). No single year is given for anything of this level.
- No sentence calls a people of this level the ancestors of a people of today.
- A bone or a skull is described, never shown (`05-editorial-frames.md`, §2, the row on human remains).

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two sources give dates for the oldest trace that differ by more than 100,000 years and neither says why.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/before-farming.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/before-farming.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/before-farming.md` | the seven headings “Marmara Region” to “Southeastern Anatolia Region”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts T-10`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names T-10`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/level/before-farming/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
