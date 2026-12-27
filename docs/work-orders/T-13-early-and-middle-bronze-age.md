# T-13 · Level 4: Early and Middle Bronze Age

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09 |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 25 to 40 accounts, among them 3 persons of the check list. The estimate counts the names of the check lists in `index/must-not-miss/` that belong to these years. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Early and Middle Bronze Age” at `/level/early-and-middle-bronze-age/` tells this level in the museum's voice, region by region, with its sources, and its best-known people, places, things and events have their accounts. It is the level of the first walled cities, the royal graves of Alacahöyük, and the traders of Assur at Kanesh, who left the first writing of this land.

## Read

- “A level”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.10 and 2.11; `docs/engineering/01-concept.md`, §4, the row of this level.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/early-and-middle-bronze-age` of `schema/periods.json`; every record whose level it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Contenau, `trentetablettesc00cont` and `tablettescappado00contuoft`; Thureau-Dangin, `tablettes-cappadociennes-deuxieme-serie`; the British Museum's tablets, `pt1cuneiformtext00brituoft`; `articles/pmc/PMC4943651` (tree rings and the dates of this time); the texts of ORACC in the harvest that name Kanesh; Schliemann, `ilioscitycountry1880schl` and `trojaresultsofla00schl`; Dörpfeld, `trojaundilionerg00drpf`, for the strata of Troy; and the English Wikipedia's article on the subject with its revision, for its first sources, and for a fact only beside a second source. A name such as `herodotus01hero` is a folder below `$MUSEUM_RAW/books-public-domain/archive-org/`; every other path stands below `$MUSEUM_RAW` (“A book of the harvest” of this folder's README).
- **Example:** `content/en/state/seljuks-of-rum.md` for the voice and the citations (it has no part for each region; this level needs them); `content/en/place/konya.md` for an account that walks through several levels.
- **Files that this order writes:** `content/en/period/early-and-middle-bronze-age.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/T-13-early-and-middle-bronze-age` from `main`. List the records of the level by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the level,** as “A level”, step 2, says: an opening, then the seven regions under their headings. It must tell, each with a source:
   - The opening: walled towns and rulers' seats; bronze and the search for tin; the traders of Assur, their donkeys, their letters and their contracts, and that this is the first writing here; the peoples whose names stand in the tablets; Pithana and Anitta
   - Marmara Region: Troy: the treasure that Schliemann called Priam's and that is a thousand years older; the citadel of Troy II
   - Aegean Region: the west coast and its towns
   - Mediterranean Region: the plain of Cilicia and Tarsus; Alalakh in the Amik
   - Central Anatolia Region: Kültepe, the ancient Kanesh; Acemhöyük; Alacahöyük is in the Black Sea Region
   - Black Sea Region: Alacahöyük and its royal graves, the sun discs; Horoztepe or other finds with a source
   - Eastern Anatolia Region: Arslantepe and the wide spread of the pottery of the Kura and the Aras
   - Southeastern Anatolia Region: towns on the Euphrates and the Tigris; roads to Assur
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 27 December 2026): Kültepe Q538605, Acemhöyük Q8438175, Alacahöyük Q558861, Troy Q22647, Arslantepe Q705132, Alalakh Q575249, Hatti Q4496560, Kussara Q372292. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Shamshi-Adad I Q254523, Pithana Q368841. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The seven pages across.** Open `/across/early-and-middle-bronze-age/marmara-region/` and the same for `aegean-region`, `mediterranean-region`, `central-anatolia-region`, `black-sea-region`, `eastern-anatolia-region`, `southeastern-anatolia-region`. Compare ten records of each with their sources for the right region and level. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/level/early-and-middle-bronze-age/` at 390 and at 1440 pixels: the seven regions stand in the fixed order, each with its records or with the plain sentence that little is known; below it “Copper Age” and above it “Late Bronze Age” are linked. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept: each is read in its source.
- A region of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- The dates of this level hang on a chronology: the text names the one that its source uses (tree rings, or the “middle” dating) and does not mix two.
- Priam's Treasure (Q304483) is told with its true age. Its way out of the country belongs to T-55b.
- The Assyrian traders were not a conquest: the word “colony” is explained at its first use.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two chronologies place the same tablet in different centuries and the source does not say which one it uses.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/early-and-middle-bronze-age.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/early-and-middle-bronze-age.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/early-and-middle-bronze-age.md` | the seven headings “Marmara Region” to “Southeastern Anatolia Region”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts T-13`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names T-13`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/level/early-and-middle-bronze-age/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
