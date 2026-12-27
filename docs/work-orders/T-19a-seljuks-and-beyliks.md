# T-19a · Level 11: Seljuks of Rum and the beyliks

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09 |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 110 to 150 accounts, among them 190 persons of the check list, of whom importance 1 and 2 get one. The estimate counts the names of the check lists in `index/must-not-miss/` that belong to these years. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page |

## Goal

The page “Seljuks of Rum and the beyliks” at `/level/seljuks-and-beyliks/` tells this level in the museum's voice, region by region, with its sources, and its best-known people, places, things and events have their accounts. It is the level of Konya and Sivas, of caravanserais and madrasas with stone portals, of Rumi and Yunus Emre, and of the small states out of which the Ottomans grew. The thin slice tells its centre; this order tells the whole.

## Read

- “A level”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.10 and 2.11; `docs/engineering/01-concept.md`, §4, the row of this level.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/seljuks-and-beyliks` of `schema/periods.json`; every record whose level it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Löytved, `Konia`; Halil Edhem and van Berchem, `MIFAO29`; van Berchem on Amida, `amidamateriauxpo00bercuoft`; Houtsma's texts on the Seljuks, `recueildetextesr03houtuoft`; Mirkhwand, `mirchondsgeschi00vullgoog`; Laurent, `byzanceetlesturcs`; Aflaki, `lessaintsdesderv01jalauoft` and `lessaintsdesderv02jalauoft`; Rumi, `in.ernet.dli.2015.70297`; Ibn Battuta, `voyagesdibnbato01sanggoog`; Matthew of Edessa, `chroniquedematt00mattgoog`; Michael the Syrian, `MichelLeSyrien3`; Sarre, `reiseinkleinasi00sarrgoog`; Gibb, `historyofottoman01gibbuoft`; the texts and sources of the slice, `content/en/state/seljuks-of-rum.md` and `content/en/place/konya.md`; and the English Wikipedia's article on the subject with its revision, for its first sources, and for a fact only beside a second source. A name such as `herodotus01hero` is a folder below `$MUSEUM_RAW/books-public-domain/archive-org/`; every other path stands below `$MUSEUM_RAW` (“A book of the harvest” of this folder's README).
- **Example:** `content/en/state/seljuks-of-rum.md` for the voice and the citations (it has no part for each region; this level needs them); `content/en/place/konya.md` for an account that walks through several levels.
- **Files that this order writes:** `content/en/period/seljuks-and-beyliks.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/T-19a-seljuks-and-beyliks` from `main`. List the records of the level by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the level,** as “A level”, step 2, says: an opening, then the seven regions under their headings. It must tell, each with a source:
   - The opening: how Turkish-speaking people came, and that Greeks, Armenians, Syriacs, Kurds and Jews lived on beside them; Rum, the name; sultans, atabegs and builders; caravanserais and trade; the crusaders on the road; Köse Dağ and Mongol rule; the beyliks; Persian for the court, Arabic for the stone, Turkish for the song
   - Marmara Region: the first Ottomans at Söğüt, Bursa and İznik; Gallipoli in 1354; Karasi
   - Aegean Region: Aydın, Saruhan, Menteşe and Germiyan; İsa Bey at Selçuk
   - Mediterranean Region: Alaiye and Antalya; Hamid; Armenian Cilicia and its end; Dulkadir
   - Central Anatolia Region: Konya and Alaeddin's hill, Sivas, Kayseri, Divriği; Haji Bektash; the caravanserais; Karaman
   - Black Sea Region: Danishmendids at Niksar and Tokat; Kastamonu and the wooden mosque; Sinop; Trebizond beside them
   - Eastern Anatolia Region: Erzurum, Ahlat and its stones; Saltukids and Mengujekids; the Qara Qoyunlu and Aq Qoyunlu
   - Southeastern Anatolia Region: the Artuqids at Mardin, Hasankeyf and Diyarbakır; al-Jazari and his machines
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 27 December 2026): Divriği Great Mosque Q581641, Mevlâna Museum Q902957, İnce Minaret Q4287964, Gök Medrese at Sivas Q5626500, Eşrefoğlu Mosque Q2494934, İsa Bey Mosque Q1673689, Kızıl Kule Q2470666, Alanya Castle Q81593, Mahmut Bey Mosque Q21526534, Grand Mosque of Bursa Q32339, Green Mosque of Bursa Q1549086, Great Mosque of Diyarbakır Q3675546, Hasankeyf Q756957, Ahlat Q400362, Haji Bektash complex Q20474091, Danishmendids Q846670, Artuqids Q1133431, Karamanids Q1469100, Aydın Q717112, Germiyan Q1324889, Saruhan Q1968654, Hamid Q2410637, Candar Q2096678, Eretnids Q583057, Dulkadir Q1264808, Qara Qoyunlu Q324470, Aq Qoyunlu Q555994, Battle of Dorylaeum Q12428, Siege of Nicaea Q642117, Battle of Myriokephalon Q730553, Battle of Bapheus Q1509619, Battle of Ankara Q209387, Masnavi Q6579646, Book of Dede Korkut Q903320 (it has its record from `named`, T-04, step 4). One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Rumi Q43347, Nasreddin Q178638, Ibn Arabi Q46420, al-Jazari Q81627, Kilij Arslan I Q345544, Suleiman ibn Qutulmish Q730338, Bar Hebraeus Q380295, Yunus Emre Q378902, Ertuğrul Q243245, Osman I Q83100, Orhan Q133168, Murad I Q96261, Bayezid I Q128358, Nasimi Q982506, Nilüfer Hatun Q468123, Haji Bektash Veli Q469865. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The seven pages across.** Open `/across/seljuks-and-beyliks/marmara-region/` and the same for `aegean-region`, `mediterranean-region`, `central-anatolia-region`, `black-sea-region`, `eastern-anatolia-region`, `southeastern-anatolia-region`. Compare ten records of each with their sources for the right region and level. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/level/seljuks-and-beyliks/` at 390 and at 1440 pixels: the seven regions stand in the fixed order, each with its records or with the plain sentence that little is known; below it “East Roman” and above it “Ottoman” are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept: each is read in its source.
- A region of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- The texts of the slice stay as they are: this order writes what they do not tell. A mistake found in them is repaired in this order, with the source, and named in the hand back.
- Rumi, Yunus Emre and Haji Bektash are claimed by several peoples and communities: the text says in which language each wrote, where each was born and died, and what is legend.
- What the Alevis and the Bektashis say of Haji Bektash belongs to T-30a and T-55a.
- “Turkish conquest” and “homeland” are words with owners.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a saint's or a poet's life has no source from within two centuries of it.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/seljuks-and-beyliks.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/seljuks-and-beyliks.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/seljuks-and-beyliks.md` | the seven headings “Marmara Region” to “Southeastern Anatolia Region”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts T-19a`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names T-19a`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/level/seljuks-and-beyliks/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
