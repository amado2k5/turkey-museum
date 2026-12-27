# T-17 · Level 8: Hellenistic kingdoms

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09 |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 60 to 85 accounts, among them 63 persons of the check list. The estimate counts the names of the check lists in `index/must-not-miss/` that belong to these years. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Hellenistic kingdoms” at `/level/hellenistic-kingdoms/` tells this level in the museum's voice, region by region, with its sources, and its best-known people, places, things and events have their accounts. It is the level after Alexander: Pergamon and its library, the Seleucids, the Galatians, Pontus and Commagene, and cities that kept their own councils under kings.

## Read

- “A level”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.10 and 2.11; `docs/engineering/01-concept.md`, §4, the row of this level.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/hellenistic-kingdoms` of `schema/periods.json`; every record whose level it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Conze and Humann on Pergamon, `dieergebnisseder00conz`; Fränkel, `dieinschriftenvo01fruoft`; Collignon and Pontremoli, `gri_33125000180261`; Hiller, `inschriftenvonpr00hill`; Kern, `dieinschriftenv00berlgoog`; Humann, `magnesiaammaeand00humauoft`; Strabo, `geographyofstrab05strauoft` and `geographyofstrab06strauoft`; Lanckoroński, `stdtepamphylie01lancuoft` and `stdtepamphylie02lancuoft`; the coins of the Met, of Berlin and of Princeton that the museum holds; and the English Wikipedia's article on the subject with its revision, for its first sources, and for a fact only beside a second source. A name such as `herodotus01hero` is a folder below `$MUSEUM_RAW/books-public-domain/archive-org/`; every other path stands below `$MUSEUM_RAW` (“A book of the harvest” of this folder's README).
- **Example:** `content/en/state/seljuks-of-rum.md` for the voice and the citations (it has no part for each region; this level needs them); `content/en/place/konya.md` for an account that walks through several levels.
- **Files that this order writes:** `content/en/period/hellenistic-kingdoms.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/T-17-hellenistic-kingdoms` from `main`. List the records of the level by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the level,** as “A level”, step 2, says: an opening, then the seven regions under their headings. It must tell, each with a source:
   - The opening: Alexander's march and the wars after his death; kings and free cities; the Galatians; Rome arrives; the will of Attalus III; schools, libraries and doctors
   - Marmara Region: Lysimachus and the straits; Bithynia and Nicomedia; Cyzicus
   - Aegean Region: Pergamon, its library and its altar; Ephesus moved; Priene and Magnesia; Didyma
   - Mediterranean Region: Antioch and the Seleucids; Seleucia Pieria; the towns of Pamphylia and Pisidia; the Lycian League
   - Central Anatolia Region: the Galatians around Ankyra, Pessinus and its priests; Cappadocia's kings
   - Black Sea Region: Pontus: Amasya and the rock tombs, Sinope and Diogenes
   - Eastern Anatolia Region: Sophene and Greater Armenia
   - Southeastern Anatolia Region: Commagene: Arsameia, Samosata and Nemrut; Edessa founded; Zeugma
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 27 December 2026): Bergama Q737822, Priene Q142819, Didyma Q671358, Magnesia on the Maeander Q1432674, Antioch Q200441, Seleucia Pieria Q1605894, Mount Nemrut Q207917, Arsameia Q704167, Samosata Q1026347, Zeugma Q196987, Pessinus Q728353, Tombs of the Kings of Pontus Q6022363, Attalid dynasty Q321029, Seleucid Empire Q93180, Bithynia Q373189, Cappadocia Q29654286, Pontus Q7380487, Commagene Q332137, Battle of Ipsus Q319124, Battle of Corupedium Q47299, Galatian War Q2556352, Battle of Magnesia Q917811. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Seleucus I Q184176, Antigonus I Q200401, Lysimachus Q32133, Eumenes Q297366, Attalus I Q110745, Attalus II Q312431, Attalus III Q309804, Diogenes Q59180, Apollonius of Perga Q180109, Aratus Q180671, Chrysippus Q211411, Cleanthes Q310149, Arcesilaus Q73527, Aristarchus of Samos Q140188, Herophilos Q312500, Strato Q316353, Zenodotus Q189718. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The seven pages across.** Open `/across/hellenistic-kingdoms/marmara-region/` and the same for `aegean-region`, `mediterranean-region`, `central-anatolia-region`, `black-sea-region`, `eastern-anatolia-region`, `southeastern-anatolia-region`. Compare ten records of each with their sources for the right region and level. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/level/hellenistic-kingdoms/` at 390 and at 1440 pixels: the seven regions stand in the fixed order, each with its records or with the plain sentence that little is known; below it “Persian rule” and above it “Roman” are linked. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept: each is read in its source.
- A region of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- The level ends in 133 BC, and the kings of Pontus and Commagene ruled on: their accounts say so, and their pages carry both levels.
- How the Pergamon Altar came to Berlin belongs to T-55b: here one dated line and the link once that page is read.
- Alexander is a shared subject with no home: the text tells what he did in this land and no more.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a city's founding story is told as a fact by its only source.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/hellenistic-kingdoms.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/hellenistic-kingdoms.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/hellenistic-kingdoms.md` | the seven headings “Marmara Region” to “Southeastern Anatolia Region”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts T-17`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names T-17`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/level/hellenistic-kingdoms/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
