# T-18 · Level 9: Roman

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09 |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 110 to 150 accounts, among them 135 persons of the check list. The estimate counts the names of the check lists in `index/must-not-miss/` that belong to these years. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Roman” at `/level/roman/` tells this level in the museum's voice, region by region, with its sources, and its best-known people, places, things and events have their accounts. It is the level of the great cities: Ephesus, Antioch, Aphrodisias, Hierapolis. Here Paul walked, Galen learned medicine, and roads and milestones tied the land together.

## Read

- “A level”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.10 and 2.11; `docs/engineering/01-concept.md`, §4, the row of this level.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/roman` of `schema/periods.json`; every record whose level it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Strabo, `geographyofstrab05strauoft` and `geographyofstrab06strauoft`; the inscriptions of Aphrodisias, `iaph2007`, and the Epigraphic Database Heidelberg, `edh`; the Roman roads of `itiner-e`; Wood, `discoveriesateph00wood`; Benndorf, `gri_33125006540377`; Humann on Hierapolis, `bub_gb_sjTgAAAAMAAJ`; Lanckoroński, `stdtepamphylie01lancuoft` and `stdtepamphylie02lancuoft`; Ramsay, `citiesofstpaul00ramsuoft`, `citiesandbishop00ramsgoog` and `historicalgeogra01rams`; the Monumenta, `monumentaasiaemi0001unse`; `articles/pmc/PMC13302398` (one person of the Roman time) and `PMC9236232`; and the English Wikipedia's article on the subject with its revision, for its first sources, and for a fact only beside a second source. A name such as `herodotus01hero` is a folder below `$MUSEUM_RAW/books-public-domain/archive-org/`; every other path stands below `$MUSEUM_RAW` (“A book of the harvest” of this folder's README).
- **Example:** `content/en/state/seljuks-of-rum.md` for the voice and the citations (it has no part for each region; this level needs them); `content/en/place/konya.md` for an account that walks through several levels.
- **Files that this order writes:** `content/en/period/roman.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/T-18-roman` from `main`. List the records of the level by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the level,** as “A level”, step 2, says: an opening, then the seven regions under their headings. It must tell, each with a source:
   - The opening: the province of Asia and those that followed; Mithridates and the wars; roads, taxes and the cult of the emperor; cities that vied for rank; the first Christian communities, the Jewish ones and the old cults beside each other; wars with the Parthians and the Sasanians; the crisis of the third century; Constantine
   - Marmara Region: Cyzicus, Nicomedia as an emperor's seat, Nicaea, Byzantium
   - Aegean Region: Ephesus and its library, Aphrodisias and its sculptors, Hierapolis and Epictetus, Laodicea, Sardis and its synagogue, Smyrna and Polycarp, Pergamon and Galen
   - Mediterranean Region: Antioch, one of the largest cities; Perge, Aspendos, Side, Termessus, Sagalassos, Patara and Myra; Tarsus and Paul
   - Central Anatolia Region: Ankyra and the Deeds of Augustus; Lystra, Derbe and Iconium; Cappadocia as a province; Tyana and Apollonius
   - Black Sea Region: Pompeiopolis and Hadrianopolis; Amaseia and Strabo
   - Eastern Anatolia Region: Armenia between two empires; the camps on the upper Euphrates
   - Southeastern Anatolia Region: Zeugma and its mosaics; Edessa and its kings; Samosata and Lucian; the camps of the border; Dara comes later
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 27 December 2026): Ephesus Q47611, Library of Celsus Q744406, Aphrodisias Q618495, Hierapolis Q7428276, Laodicea on the Lycus Q849709, Aizanoi Q411571, Perge Q719815, Aspendos Q633757, Termessus Q599462, Sagalassos Q279191, Patara Q233121, Myra Q652024, Antioch Q200441, Antioch of Pisidia Q579468, Anazarbus Q219525, Temple of Augustus Q1640233, Lystra Q535982, Tyana Q1423615, Pompeiopolis Q1899754, Zeugma Q196987, Karakuş Q1728921, Tigranocerta Q720583, Edessa Q1190403, Nicomedia Q209349, Cyzicus Q615449, Roman Empire Q2277, Osroene Q237234, Arsacid Armenia Q704151, Mithridatic Wars Q1616064, Treaty of Dardanos Q1266649, Battle of Zela Q971507, Battle of Tigranocerta Q2299845, Battle of Edessa Q1165502, Battle of Chrysopolis Q1264908. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Paul Q9200, Galen Q8778, Epictetus Q183144, Lucian Q177847, Hipparchus Q159905, Mithridates VI Q185126, Tigranes the Great Q201303, Dioscorides Q297776, Cassius Dio Q185223, Arrian Q31845, Dionysius of Halicarnassus Q26204, Polycarp Q192371, Ignatius Q44170, Irenaeus Q182123, Marcion Q201346, Apollonius of Tyana Q297040, Antinous Q171876, Timothy Q212647, Blaise Q151967. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The seven pages across.** Open `/across/roman/marmara-region/` and the same for `aegean-region`, `mediterranean-region`, `central-anatolia-region`, `black-sea-region`, `eastern-anatolia-region`, `southeastern-anatolia-region`. Compare ten records of each with their sources for the right region and level. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/level/roman/` at 390 and at 1440 pixels: the seven regions stand in the fixed order, each with its records or with the plain sentence that little is known; below it “Hellenistic kingdoms” and above it “East Roman” are linked. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept: each is read in its source.
- A region of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- Where a saint's life is told only by later legends, the text says so and names the oldest source.
- Persecution of Christians, and later of others, is told with who ordered it, where and by which source; numbers stand with their counter.
- The end of the level in 330 is the founding of Constantinople as a seat, not the end of Rome: the page says so.
- Mary's house and the Seven Sleepers at Ephesus belong to T-55: the account of Ephesus has the link and no more than one sentence.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- an inscription is known only from a copy of before 1800.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/roman.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/roman.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/roman.md` | the seven headings “Marmara Region” to “Southeastern Anatolia Region”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts T-18`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names T-18`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/level/roman/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
