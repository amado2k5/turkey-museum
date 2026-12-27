# T-14 · Level 5: Late Bronze Age

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09 |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 40 to 60 accounts, among them 14 persons of the check list. The estimate counts the names of the check lists in `index/must-not-miss/` that belong to these years. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Late Bronze Age” at `/level/late-bronze-age/` tells this level in the museum's voice, region by region, with its sources, and its best-known people, places, things and events have their accounts. It is the level of the Hittite kingdom, whose archive at Hattusa speaks of its kings and queens, its thousand gods, its laws and its treaties.

## Read

- “A level”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.10 and 2.11; `docs/engineering/01-concept.md`, §4, the row of this level.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/late-bronze-age` of `schema/periods.json`; every record whose level it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Garstang, `landofhittitesac00garsuoft`; Hrozný on the laws, `codehittiteprove01hroz`, and on the peoples, `berdievlkerundsp00hroz`; the texts of Boğazköy, `keilschrifttexte-aus-boghazkoi.-erster-bis-viertes-heft` and the Boghazköi-Studien, `boghazkistudie01leipuoft` and following; Weber on the art, `diekunstderhethi00webe`; Messerschmidt, `CorpusInscriptionumHettiticarum`; `articles/pmc/PMC10388056` (the war with Arzawa), `PMC9946833` (the drought of 1198 to 1196 BC), `PMC6594607` (tin of the shipwrecks); the texts of ORACC. Sayce, `hittitesstoryoff00saycuoft`, is of 1890 and stands only for what was thought then; and the English Wikipedia's article on the subject with its revision, for its first sources, and for a fact only beside a second source. A name such as `herodotus01hero` is a folder below `$MUSEUM_RAW/books-public-domain/archive-org/`; every other path stands below `$MUSEUM_RAW` (“A book of the harvest” of this folder's README).
- **Example:** `content/en/state/seljuks-of-rum.md` for the voice and the citations (it has no part for each region; this level needs them); `content/en/place/konya.md` for an account that walks through several levels.
- **Files that this order writes:** `content/en/period/late-bronze-age.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/T-14-late-bronze-age` from `main`. List the records of the level by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the level,** as “A level”, step 2, says: an opening, then the seven regions under their headings. It must tell, each with a source:
   - The opening: the Old Kingdom and the empire; king, queen and council; the thousand gods; the laws; Kadesh and its treaty; the languages written at Hattusa, Hittite, Luwian, Hurrian, Hattic, Akkadian; how it ended, with what is known and what is argued
   - Marmara Region: Troy VI and VII, Wilusa in the Hittite letters, and what follows from that and what does not
   - Aegean Region: Arzawa, the Seha River Land, Apasa and Miletus; Mycenaeans on the coast
   - Mediterranean Region: Kizzuwatna, Tarhuntassa, Alalakh; the ship of Uluburun and its load
   - Central Anatolia Region: Kültepe after the traders; the lower land; rock reliefs
   - Black Sea Region: Hattusa, Yazılıkaya, Alacahöyük, Sapinuwa, Nerik, Maşat Höyük; the Kaska
   - Eastern Anatolia Region: Hayasa-Azzi, Isuwa and Arslantepe
   - Southeastern Anatolia Region: Mitanni, Carchemish and its viceroy
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 27 December 2026): Hattusa Q181007, Yazılıkaya Q529923, Alacahöyük Q558861, Sapinuwa Q3620, Maşat Höyük Q3303460, Nerik Q916681, Troy Q22647, Uluburun Q573852, Alalakh Q575249, Carchemish Q283680, Old Hittite Kingdom Q12406731, Arzawa Q649262, Wilusa Q337767, Seha River Land Q752265, Hayasa-Azzi Q599590, Tarḫuntašša Q1068171, Battle of Kadesh Q203729, Battle of Nihriya Q906834. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Suppiluliuma I Q354903, Hattusili III Q297588, Mursili I Q222536, Hattusili I Q299472, Labarna I Q313312, Tudhaliya IV Q314361, Hantili I Q360181, Zidanta I Q198487, Tadukhipa Q262428. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The seven pages across.** Open `/across/late-bronze-age/marmara-region/` and the same for `aegean-region`, `mediterranean-region`, `central-anatolia-region`, `black-sea-region`, `eastern-anatolia-region`, `southeastern-anatolia-region`. Compare ten records of each with their sources for the right region and level. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/level/late-bronze-age/` at 390 and at 1440 pixels: the seven regions stand in the fixed order, each with its records or with the plain sentence that little is known; below it “Early and Middle Bronze Age” and above it “Iron Age kingdoms” are linked. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept: each is read in its source.
- A region of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- Hattusa lies in the province of Çorum, which is in the Black Sea Region of this museum: its account stands under that heading, however central the Hittites seem.
- The Trojan War is a story with a place. Whether it happened belongs to T-55; this page says in one sentence what the Hittite letters name.
- Reigns of Hittite kings are given as “about”, by the chronology that the source names.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source of before 1930 is the only one for a statement on the Hittite language or religion.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/late-bronze-age.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/late-bronze-age.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/late-bronze-age.md` | the seven headings “Marmara Region” to “Southeastern Anatolia Region”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts T-14`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names T-14`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/level/late-bronze-age/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
