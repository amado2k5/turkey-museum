# T-19 · Level 10: East Roman

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09. The links to the pages of T-54a wait until those pages are read; the order does not |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 170 to 230 accounts, among them up to 295 persons of the check list of whom “How the accounts are shared out” gives an account to those of importance 1 and 2. The estimate counts the names of the check lists in `index/must-not-miss/` that belong to these years. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page |

## Goal

The page “East Roman” at `/level/east-roman/` tells this level in the museum's voice, region by region, with its sources, and its best-known people, places, things and events have their accounts. It is the level of a thousand years with Constantinople at its centre: Hagia Sophia, the councils, the walls, the rock churches, and beside them the Armenian, Georgian and Syriac kingdoms and monasteries of the east.

## Read

- “A level”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.10 and 2.11 and 2.15; `docs/engineering/01-concept.md`, §4, the row of this level.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/east-roman` of `schema/periods.json`; every record whose level it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Procopius, `procopiuswitheng01procuoft` to `procopiuswitheng05procuoft` with `b24750281_0003`; Joshua the Stylite, `chronicleofjoshu00josh`; Michael the Syrian, `MichelLeSyrien3` and the index in `chroniquedemiche01mich`; Matthew of Edessa, `chroniquedematt00mattgoog`; Aristakes, `bub_gb_7wFBAAAAYAAJ`; Anna Komnene, `anna-comnena-the-alexiad`; Bury, `historyofeastern00buryuoft`; van Millingen on the walls and the churches, `byzantineconstan00vanm` and `byzantinechurche014623mbp`; Lethaby and Swainson, `gri_33125001110812`; Ramsay and Bell, `thousandonechurc00rams_0`; Strzygowski on Armenian building, `diebaukunstderar01strz`; the Syriac places and persons of `syriaca`; `articles/pmc/PMC13082643` and `PMC9236232`; and the English Wikipedia's article on the subject with its revision, for its first sources, and for a fact only beside a second source. A name such as `herodotus01hero` is a folder below `$MUSEUM_RAW/books-public-domain/archive-org/`; every other path stands below `$MUSEUM_RAW` (“A book of the harvest” of this folder's README).
- **Example:** `content/en/state/seljuks-of-rum.md` for the voice and the citations (it has no part for each region; this level needs them); `content/en/place/konya.md` for an account that walks through several levels.
- **Files that this order writes:** `content/en/period/east-roman.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/T-19-east-roman` from `main`. List the records of the level by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the level,** as “A level”, step 2, says: an opening, then the seven regions under their headings. It must tell, each with a source:
   - The opening: a Roman state that spoke Greek and called itself Roman, and why the museum says East Roman; the councils and the churches that parted; Justinian and the plague; the wars with Persia and with the caliphs; the quarrel over images; Manzikert and what followed; 1204; the last emperors
   - Marmara Region: Constantinople: its walls, Hagia Sophia, the Chora, the sieges; Nicaea and its councils; Latins and Genoese at Galata; the return of 1261
   - Aegean Region: Ephesus and the Church of St. John; Amorion; the empire of Nicaea in the west
   - Mediterranean Region: Antioch lost and won; the monasteries; Alahan; Armenian Cilicia with its castles
   - Central Anatolia Region: the rock churches of Göreme; the underground towns; Basil and the two Gregories; Caesarea
   - Black Sea Region: Trebizond and its emperors; Sümela; Amasra
   - Eastern Anatolia Region: Ani and the Bagratids; Van, Akdamar and Vaspurakan; the Georgian churches of the north-east
   - Southeastern Anatolia Region: Edessa, Nisibis and the Syriac schools; Dara; Amida; Mor Gabriel; the border with the caliphate
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 27 December 2026): Hagia Sophia Q12506, Chora Church Q849489, Hagia Irene Q736676, Pammakaristos Q1420984, Zeyrek Mosque Q197094, Church of the Holy Apostles Q586568, Basilica of St. John Q930613, Alahan Monastery Q94668, Göreme National Park Q620593, Derinkuyu underground city Q1328958, Sümela Q1419157, Ani Q546010, Cathedral of Ani Q196161, Cathedral of the Holy Cross Q1281985, Oshki Q308010, Ishkhani Q3653191, Mor Gabriel Monastery Q1434981, Mor Hananyo Monastery Q1776325, Dara Q585145, Byzantine Empire Q12544, Bagratid Armenia Q2622868, Vaspurakan Q5228183, Kingdom of the Iberians Q154816, Armenian Cilicia Q335088, Empire of Nicaea Q181254, Empire of Trebizond Q178913, Latin Empire Q178897, Edessa Q232806, Nika riots Q162665, Siege of Amida Q815110, Battle of Manzikert Q200032, sack of Constantinople in 1204 Q1750892, Reconquest of Constantinople Q1400402, Fall of Constantinople Q160077, Alexiad Q177359, Suda Q216299, Strategikon Q1782992. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Constantine Q8413, Justinian I Q41866, John Chrysostom Q43706, Saint Nicholas Q44269, Basil Q44258, Gregory of Nazianzus Q44011, Gregory of Nyssa Q191734, Heraclius Q41852, Belisarius Q174943, Procopius Q186153, Helena Q170164, Nestorius Q185073, Mesrop Mashtots Q104804, Leo III Q31755, Basil II Q41833, Constantine VII Q41608, Theodosius II Q160353, Michael Psellos Q294109, Anna Komnene Q179284, Alexios I Q41600, Manuel I Q41610, Michael VIII Q200033, Theodore I Laskaris Q37086, John III Vatatzes Q37072, Constantine XI Q37142, Gemistus Pletho Q220313. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The seven pages across.** Open `/across/east-roman/marmara-region/` and the same for `aegean-region`, `mediterranean-region`, `central-anatolia-region`, `black-sea-region`, `eastern-anatolia-region`, `southeastern-anatolia-region`. Compare ten records of each with their sources for the right region and level. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/level/east-roman/` at 390 and at 1440 pixels: the seven regions stand in the fixed order, each with its records or with the plain sentence that little is known; below it “Roman” and above it “Seljuks of Rum and the beyliks” are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept: each is read in its source.
- A region of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- The churches of the east are called by their own names: Syriac Orthodox, Church of the East, Armenian Apostolic. “Monophysite”, “Nestorian” and “Jacobite” stand only in a quotation, with a word on who used them.
- Hagia Sophia is told here as a building of the sixth century. What it was made after 1453, 1934 and 2020 belongs to T-54a: one dated line and no judgment.
- This level overlaps with the next two: a place or a person under a Seljuk or an Ottoman ruler belongs there.
- The fall or conquest of 1453: the text says “In 1453 Mehmed II took Constantinople” and gives both words, conquest and fall, to those who use them.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a sentence on the councils cannot be written without calling one side the heretics;
- a statement on Paulicians, Jews or Samaritans rests only on a hostile writer.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/east-roman.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/east-roman.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/east-roman.md` | the seven headings “Marmara Region” to “Southeastern Anatolia Region”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts T-19`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names T-19`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/level/east-roman/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
