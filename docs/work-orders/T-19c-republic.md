# T-19c · Level 13: The Republic

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09. The links to the pages of T-50 to T-55b wait until those pages are read; the order does not |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 70 to 100 accounts, among them 80 persons of the check list. The estimate counts the names of the check lists in `index/must-not-miss/` that belong to these years. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page and every sentence on a subject under a frame |

## Goal

The page “The Republic” at `/level/republic/` tells this level in the museum's voice, region by region, with its sources, and its best-known people, places, things and events have their accounts. It is the newest level: a capital at Ankara, a new alphabet, cities that grew tenfold, great dams, earthquakes, elections and coups, and the lives of people who can still tell them.

## Read

- “A level”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.10 and 2.11 and 2.15; `docs/engineering/01-concept.md`, §4, the row of this level.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/republic` of `schema/periods.json`; every record whose level it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** the founding laws, `modern/law/founding-laws/` (430, 431, 671, 677, 1288, 1353, 2525, 2590 and 2596); the constitutions of 1924, 1961 and 1982, `modern/law/`; Mustafa Kemal's speech, `speechdeliveredg010347mbp`; Halide Edib, `turkeyfaceswesta010382mbp`; the count of 1927, `umumnfustahriri20004tu`; the papers of the United States on foreign relations, `modern/frus/volumes/`; the figures of the World Bank, `modern/world-bank`; the earthquakes of the USGS, `modern/usgs`; `articles/pmc/PMC11724802`, `PMC5931589`, `PMC11471220`, `PMC12060430` and `PMC12277288` on the earthquakes; `articles/pmc/PMC12874674`; and the English Wikipedia's article on the subject with its revision, for its first sources, and for a fact only beside a second source. A name such as `herodotus01hero` is a folder below `$MUSEUM_RAW/books-public-domain/archive-org/`; every other path stands below `$MUSEUM_RAW` (“A book of the harvest” of this folder's README).
- **Example:** `content/en/state/seljuks-of-rum.md` for the voice and the citations (it has no part for each region; this level needs them); `content/en/place/konya.md` for an account that walks through several levels.
- **Files that this order writes:** `content/en/period/republic.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/T-19c-republic` from `main`. List the records of the level by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the level,** as “A level”, step 2, says: an opening, then the seven regions under their headings. It must tell, each with a source:
   - The opening: 1923 and the laws that followed: schools, the hat, the calendar, the alphabet, surnames, votes for women; more than one party from 1946; people move to the cities and to Germany; dams, roads and factories; literature, music and film; the earthquakes of 1939, 1999 and 2023; what the constitution says today
   - Marmara Region: Istanbul grows; the bridges and the Marmaray; factories of İzmit and Bursa; the earthquake of 1999
   - Aegean Region: İzmir and its fair; cotton, tobacco, holidays on the coast; the first digs of the Republic's own archaeologists
   - Mediterranean Region: Adana, Mersin and cotton; holidays at Antalya; the earthquake of 2023 at Antakya and Kahramanmaraş
   - Central Anatolia Region: Ankara as a capital; wheat; the congress of Sivas; Cappadocia and its visitors
   - Black Sea Region: Zonguldak and coal; tea at Rize
   - Eastern Anatolia Region: the dams of the Euphrates; Erzurum; the return to Ani
   - Southeastern Anatolia Region: the Southeastern Anatolia Project; the valleys under water, Hasankeyf among them; Göbekli Tepe found
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 27 December 2026): Ankara Q3640, Turkey Q43, Battle of the Sakarya Q594015, Battle of Dumlupınar Q2445317, My Name Is Red Q470464, Memed, My Hawk Q1919989, Çalıkuşu Q2338336. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Atatürk Q5152, İnönü Q183297, Nâzım Hikmet Q184906, Mehmed VI Q162543, Abdülmecid II Q203768, Mehmet Akif Ersoy Q316443, Komitas Q351670, Zabel Yesayan Q3574447, Fatma Aliye Q1136761, Ziya Gökalp Q83275, Sabahattin Ali Q982838, Sait Faik Q319461, Reşat Nuri Q379595, Calouste Gulbenkian Q345538, Fevzi Çakmak Q328331, Kâzım Karabekir Q269182, Carathéodory Q65332. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The seven pages across.** Open `/across/republic/marmara-region/` and the same for `aegean-region`, `mediterranean-region`, `central-anatolia-region`, `black-sea-region`, `eastern-anatolia-region`, `southeastern-anatolia-region`. Compare ten records of each with their sources for the right region and level. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/level/republic/` at 390 and at 1440 pixels: the seven regions stand in the fixed order, each with its records or with the plain sentence that little is known; below it “Ottoman” is linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept: each is read in its source.
- A region of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- Every subject under a frame has one dated line in the frame's words and the link once its page is read: 1923, 1934, 1937 and 1938, 1942, 1955, 1974, the coups, 1978, 1980, 1993, the conflict since 1984, the headscarf, Hagia Sophia. No account retells one.
- The conflict since 1984 is told in the founder's words of `05-editorial-frames.md`, §4, and in no others: “an armed Kurdish group”.
- A living person gets an account only if the settings of the import keep them, and it holds what they did in public.
- The place names that the state changed: old and new names both stand, with the year and the source.
- No sentence judges a party or a government of today. Results of elections come from an official count with its date.
- Damage and deaths of the earthquake of 2023 stand with the counter and the date of the count.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a sentence on a politician of today has only a newspaper as its source;
- an account needs a subject under a frame in more than one line.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/republic.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/republic.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/republic.md` | the seven headings “Marmara Region” to “Southeastern Anatolia Region”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts T-19c`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names T-19c`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/level/republic/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
