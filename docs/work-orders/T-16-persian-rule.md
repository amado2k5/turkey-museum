# T-16 · Level 7: Persian rule

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09 |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 50 to 70 accounts, among them 43 persons of the check list. The estimate counts the names of the check lists in `index/must-not-miss/` that belong to these years. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Persian rule” at `/level/persian-rule/` tells this level in the museum's voice, region by region, with its sources, and its best-known people, places, things and events have their accounts. It is the level of the satraps, the Royal Road from Sardis, the revolt of the Greek cities, the tomb of Mausolus, and of Herodotus of Halicarnassus, who wrote much of it down.

## Read

- “A level”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.10 and 2.11; `docs/engineering/01-concept.md`, §4, the row of this level.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/persian-rule` of `schema/periods.json`; every record whose level it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Herodotus, `herodotus01hero`, `in.ernet.dli.2015.69769`, `in.ernet.dli.2015.69771` and `in.ernet.dli.2015.69772`; Xenophon's Anabasis, `anabasisorexpedi00xeno`; the Lycian inscriptions, `gri_33125010455224`; Head on the coins of Caria, `ldpd_11897691_000`; Hill on those of Lycia, `bub_gb_F2wCAAAAYAAJ`; Newton at Halicarnassus, `travelsdiscover01colngoog`; Fellows in Lycia, `accountofdiscove00fell`; the volumes on Miletus and Priene, `bub_gb_aHMMAQAAMAAJ` and `prieneergebnisse00wieg`; and the English Wikipedia's article on the subject with its revision, for its first sources, and for a fact only beside a second source. A name such as `herodotus01hero` is a folder below `$MUSEUM_RAW/books-public-domain/archive-org/`; every other path stands below `$MUSEUM_RAW` (“A book of the harvest” of this folder's README).
- **Example:** `content/en/state/seljuks-of-rum.md` for the voice and the citations (it has no part for each region; this level needs them); `content/en/place/konya.md` for an account that walks through several levels.
- **Files that this order writes:** `content/en/period/persian-rule.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/T-16-persian-rule` from `main`. List the records of the level by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the level,** as “A level”, step 2, says: an opening, then the seven regions under their headings. It must tell, each with a source:
   - The opening: satraps and tribute; the Royal Road; Greek, Lycian, Carian, Lydian and Aramaic beside each other; the thinkers of the coast; the march of the ten thousand; Alexander crosses the straits
   - Marmara Region: Daskyleion; the bridge over the straits; Lampsacus and Cyzicus; the Granicus
   - Aegean Region: Miletus and its fall; Ephesus and Heraclitus; Sardis as the satrap's seat; Halicarnassus, Mausolus and Artemisia; Hippodamus
   - Mediterranean Region: Lycia, Xanthos and its tombs in two and three languages; Cilicia; Issus
   - Central Anatolia Region: the road through Phrygia; Gordion under the Persians
   - Black Sea Region: Sinope and the coast; the arrival of the ten thousand at the sea
   - Eastern Anatolia Region: Armenia as Xenophon crossed it; Van's inscription of Xerxes
   - Southeastern Anatolia Region: the crossing of the Euphrates; Commagene before its kings
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 27 December 2026): Halicarnassus Q5843680, Mausoleum at Halicarnassus Q45368, Xanthos Q464936, Letoon Q703480, Sardis Q232615, Miletus Q169460, Priene Q142819, Kaunos Q608095, Ionian Revolt Q208261, Battle of Mycale Q503982, Satraps' revolt Q12015696, Battle of the Granicus Q192938, Siege of Halicarnassus Q28933, Battle of Issus Q201526. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Herodotus Q26825, Heraclitus Q41155, Anaximander Q42458, Anaximenes Q80612, Anaxagoras Q83041, Xenophanes Q131671, Hecataeus Q242270, Aspasia Q228564, Mausolus Q296857, Artemisia I Q232128, Artemisia II Q231851, Hippodamus Q298071, Aristagoras Q318627, Tissaphernes Q355727, Eudoxus Q185150, Ctesias Q296325. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The seven pages across.** Open `/across/persian-rule/marmara-region/` and the same for `aegean-region`, `mediterranean-region`, `central-anatolia-region`, `black-sea-region`, `eastern-anatolia-region`, `southeastern-anatolia-region`. Compare ten records of each with their sources for the right region and level. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/level/persian-rule/` at 390 and at 1440 pixels: the seven regions stand in the fixed order, each with its records or with the plain sentence that little is known; below it “Iron Age kingdoms” and above it “Hellenistic kingdoms” are linked. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept: each is read in its source.
- A region of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- The Greek writers are the main voice, and the page says so: what a Persian, a Lycian or a Carian text says is put beside them wherever one exists.
- “Freedom against tyranny” is Herodotus' and later writers' judgment and stands with their names.
- The numbers of armies in ancient writers are given as theirs.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a statement rests on Ctesias alone.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/persian-rule.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/persian-rule.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/persian-rule.md` | the seven headings “Marmara Region” to “Southeastern Anatolia Region”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts T-16`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names T-16`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/level/persian-rule/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
