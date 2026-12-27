# T-15 · Level 6: Iron Age kingdoms

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09 |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 50 to 75 accounts, among them 23 persons of the check list. The estimate counts the names of the check lists in `index/must-not-miss/` that belong to these years. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Iron Age kingdoms” at `/level/iron-age-kingdoms/` tells this level in the museum's voice, region by region, with its sources, and its best-known people, places, things and events have their accounts. It is the level of many kingdoms at once: Phrygia and Lydia, Urartu, the Luwian cities, and the Greek towns of the coast where Homer was sung and the first coins were struck.

## Read

- “A level”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.10 and 2.11; `docs/engineering/01-concept.md`, §4, the row of this level.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/iron-age-kingdoms` of `schema/periods.json`; every record whose level it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Körte, `gordionergebniss00kort`; Perrot and Chipiez on Phrygia, Lydia, Caria and Lycia, `historyartinphry00perriala`; Messerschmidt, `CorpusInscriptionumHettiticarum`; the Urartian texts of eCUT and the Assyrian royal inscriptions of ORACC in the harvest; Mordtmann, `entzifferungund00mordgoog`, only for the history of the reading; Herodotus, `herodotus01hero`, book I; Head on the coins of Phrygia, `catalogueofgreek00headrich`; the volume on Sardis, `pt1sardispublica07ameruoft`; and the English Wikipedia's article on the subject with its revision, for its first sources, and for a fact only beside a second source. A name such as `herodotus01hero` is a folder below `$MUSEUM_RAW/books-public-domain/archive-org/`; every other path stands below `$MUSEUM_RAW` (“A book of the harvest” of this folder's README).
- **Example:** `content/en/state/seljuks-of-rum.md` for the voice and the citations (it has no part for each region; this level needs them); `content/en/place/konya.md` for an account that walks through several levels.
- **Files that this order writes:** `content/en/period/iron-age-kingdoms.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/T-15-iron-age-kingdoms` from `main`. List the records of the level by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the level,** as “A level”, step 2, says: an opening, then the seven regions under their headings. It must tell, each with a source:
   - The opening: what stood after the Hittites; many kingdoms and many scripts beside each other; iron; the first coins; Homer and the first thinkers of Miletus; Assyria's wars; the eclipse of 28 May 585 BC; the fall of Sardis
   - Marmara Region: the Greek towns of the straits; Cyzicus; Daskyleion
   - Aegean Region: Lydia, Sardis, Gyges and Alyattes; Miletus, Ephesus, Smyrna and Phocaea; Thales, Hipponax, Mimnermus; Caria
   - Mediterranean Region: Karatepe and its two languages; Cilicia between Assyria and the sea; Lycia
   - Central Anatolia Region: Gordion and the great mound, Midas in Greek and Assyrian words; Tabal; the Phrygian rock façades
   - Black Sea Region: the first Greek towns, Sinope among them; the Cimmerians as the sources call them
   - Eastern Anatolia Region: Urartu: Van, Çavuştepe, Ayanis, Altıntepe; Menua and Argishti; canals
   - Southeastern Anatolia Region: Carchemish, Zincirli, Gurgum and Kummuh; the Assyrian provinces; Tushhan; Aramaic beside Luwian
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 27 December 2026): Gordion Q542854, Sardis Q232615, Van Fortress Q3187042, Çavuştepe Q272699, Ayanis Q54571, Altıntepe Q447212, Karatepe Q1729026, Zincirli Q1039186, Carchemish Q283680, Tell Tayinat Q907974, Miletus Q169460, Smyrna Q1379299, Tushhan Q4819172, Phrygia Q32579, Lydia Q620765, Urartu Q185068, Gurgum Q143737, Palistin Q17080982, Quwê Q823862, Kummuh Q1792017, Urartu–Assyria War of 714 Q3142923, Battle of Carchemish Q633560, Battle of the Halys Q30648004, Battle of Pteria Q1568965, Battle of Thymbra Q890341, Siege of Sardis Q3436155. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Homer Q6691, Thales Q36303, Hesiod Q44233, Argishti I Q317030, Gyges Q312537, Alyattes Q299551, Menua Q381947, Rusa I Q352690, Sarduri II Q353497, Ishpuini Q369780, Hipponax Q367377, Mimnermus Q316129. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The seven pages across.** Open `/across/iron-age-kingdoms/marmara-region/` and the same for `aegean-region`, `mediterranean-region`, `central-anatolia-region`, `black-sea-region`, `eastern-anatolia-region`, `southeastern-anatolia-region`. Compare ten records of each with their sources for the right region and level. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/level/iron-age-kingdoms/` at 390 and at 1440 pixels: the seven regions stand in the fixed order, each with its records or with the plain sentence that little is known; below it “Late Bronze Age” and above it “Persian rule” are linked. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept: each is read in its source.
- A region of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- Urartu is told as itself. Whose ancestors its people were is argued between scholars and nations: the page says so in one sentence with both names, or leaves it out.
- Whether Homer was one person, and where he came from, is told as a question.
- Midas the king and Midas of the golden touch are two things: the text says which one it means.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two sources give the end of Lydia as 547 and as 546 BC and the page needs one of them in a heading: the level ends in 547, and both stand in the text.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/iron-age-kingdoms.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/iron-age-kingdoms.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/iron-age-kingdoms.md` | the seven headings “Marmara Region” to “Southeastern Anatolia Region”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts T-15`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names T-15`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/level/iron-age-kingdoms/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
