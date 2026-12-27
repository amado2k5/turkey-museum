# T-19b · Level 12: Ottoman

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09. The links to the pages of T-50a, T-50b and T-55a wait until those pages are read; the order does not |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 170 to 230 accounts, among them 208 persons of the check list, of whom importance 1 and 2 get one. The estimate counts the names of the check lists in `index/must-not-miss/` that belong to these years. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the page, every sentence on 1894 to 1896, 1909 and 1915, and the accounts of Enver, Talaat and Djemal |

## Goal

The page “Ottoman” at `/level/ottoman/` tells this level in the museum's voice, region by region, with its sources, and its best-known people, places, things and events have their accounts. It is the level of Sinan's mosques and Iznik's tiles, of a court, its scribes and its cooks, and of cities in which many languages were written. It ends in war, and its hardest years have pages of their own.

## Read

- “A level”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.10 and 2.11 and 2.15; `docs/engineering/01-concept.md`, §4, the row of this level.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/ottoman` of `schema/periods.json`; every record whose level it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`.
- **Sources, in the order in which they are opened:** Lybyer, `governmentofotto00lyby`; Hammer, `geschichtedesosm01hamm` and following; Aşıkpaşazade, `tevarihaliosma00ipaauoft`; Kritoboulos, `trhisulnmemedhni00krituoft`; Busbecq, `turkishlettersof0000busb`; Evliya Çelebi, `narrativeoftrave01evli`, `narrativeoftrave02evli` and `evliyaelebisey01evliuoft` and following; Naima, `tarihinaima008800`; Sinan's memoir, `tezkiretlbny00smuauoft`; the book on Ottoman building, `gri_33125001083183`; Gibb's history of the poetry, `historyofottoman02gibbuoft` and following; Lady Montagu, `lettersworksofla01inmont`; Cuinet's counts, `laturquiedasieg00cuingoog` and the volumes b and c; Franco on the Jews, `essaisurlhistoir00franuoft`; the provincial yearbooks, for example `salname-Vilayet-Konya` and `trabzon-vilayeti-salnmh`; Liman von Sanders, `fnfjahretrke00limauoft`; `articles/pmc/PMC12803500`, `PMC13560867` and `PMC12874674`; and the English Wikipedia's article on the subject with its revision, for its first sources, and for a fact only beside a second source. A name such as `herodotus01hero` is a folder below `$MUSEUM_RAW/books-public-domain/archive-org/`; every other path stands below `$MUSEUM_RAW` (“A book of the harvest” of this folder's README).
- **Example:** `content/en/state/seljuks-of-rum.md` for the voice and the citations (it has no part for each region; this level needs them); `content/en/place/konya.md` for an account that walks through several levels.
- **Files that this order writes:** `content/en/period/ottoman.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `ingest/reports/private-lists.json`. **For a source that has no record:** its row in `schema/sources.json`, and what `ingest base` makes of it: `data/source/`, `ingest/stamps.json`, `ingest/state.json` (“A text and its citations”). Nothing else under `data/`: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/T-19b-ottoman` from `main`. List the records of the level by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The text of the level,** as “A level”, step 2, says: an opening, then the seven regions under their headings. It must tell, each with a source:
   - The opening: from a small state to an empire; how it was ruled and taxed; the religious communities and their rights and limits; slavery; Sinan and the builders; crafts, coffee and books; revolts in Anatolia; the reforms of 1839, 1856 and 1876; railways and newspapers; refugees from the Balkans and the Caucasus; 1908; the war of 1914 to 1918
   - Marmara Region: Istanbul after 1453; Topkapı, the Süleymaniye, the bazaars; Edirne and the Selimiye; Bursa and its silk; İznik and its tiles; Gallipoli 1915
   - Aegean Region: İzmir as a port of many languages; the first railways; Manisa
   - Mediterranean Region: Adana and cotton; Antakya; Antalya
   - Central Anatolia Region: Konya, Ankara and its mohair, Kayseri and its merchants; the Celali years
   - Black Sea Region: Trabzon as a port; Amasya and the princes; hazelnuts and tobacco; the Circassians who landed at Samsun
   - Eastern Anatolia Region: Erzurum on the road; the wars with the Safavids and with Russia; Van and Bitlis
   - Southeastern Anatolia Region: Diyarbakır, Mardin and Urfa; the Kurdish emirates; Aintab
3. **Places, states, events and works that must have a page** (the Q numbers were read in the harvest on 27 December 2026): Topkapı Palace Q170495, Süleymaniye Mosque Q178643, Selimiye Mosque Q184534, Sultan Ahmed Mosque Q80541, Bayezid II Mosque Q853064, Üç Şerefeli Mosque Q3308631, Rumeli Hisarı Q90801, Anadoluhisarı Q81650, Bodrum Castle Q1113602, Ottoman Empire Q12560, Battle of Chaldiran Q745110, Celali rebellions Q1052771, Edirne Incident Q5338335, Treaty of Balta Liman Q2657887, Crimean War Q254106, Siege of Kars Q815157, Gallipoli campaign Q164983, Battle of Sarikamish Q250652, 31 March Incident Q2073490, Kashf al-zunun Q12234949, Homeland or Silistra Q6085156. One of these without a record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.

   **Persons who get a page where they have a record:** Mehmed II Q34503, Bayezid II Q165983, Selim I Q494660, Süleyman Q8474, Sinan Q5600, Hürrem Q255809, Kösem Q61127, Mihrimah Q80764, Piri Reis Q217915, Evliya Çelebi Q202308, Kâtip Çelebi Q390123, Fuzuli Q178379, Barbarossa Q200582, Sabbatai Zevi Q299215, Mahmud II Q174791, Selim III Q199633, Abdülmecid I Q174772, Abdul Hamid II Q134817, Namık Kemal Q337500, Sami Frashëri Q331896, Midhat Pasha Q369930, Osman Hamdi Bey Q1190012, Enver Q153899, Talaat Q315888, Djemal Q317011. Nobody writes down which of them has none, and nobody asks why: the engine leaves out whom it must, and `proof.py names` prints a number.
4. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
5. **The seven pages across.** Open `/across/ottoman/marmara-region/` and the same for `aegean-region`, `mediterranean-region`, `central-anatolia-region`, `black-sea-region`, `eastern-anatolia-region`, `southeastern-anatolia-region`. Compare ten records of each with their sources for the right region and level. A wrong one is repaired as “A repair of a record” of this folder's README says.
6. **The tension cards:** none of its own by section 5 of the frames. If two sources differ on a date, both stand in the text.
7. Build, and look at `/level/ottoman/` at 390 and at 1440 pixels: the seven regions stand in the fixed order, each with its records or with the plain sentence that little is known; below it “Seljuks of Rum and the beyliks” and above it “The Republic” are linked. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year comes from the working table of the concept: each is read in its source.
- A region of which little is known gets its heading and one plain sentence that says so. It is never left out and never filled with what happened elsewhere.
- 1915 belongs to T-50a: here one dated line, “the deportations and killings of 1915”, and the link once the page is read. The accounts of Enver, Talaat and Djemal say in one dated line, with a source, what office each held in 1915, and link there.
- The Greeks of the Ottoman Empire from 1914 to 1918, the war of 1919 to 1922 and the fire of İzmir belong to T-50b, the end of the caliphate and the Sufi orders to T-55a.
- The killings of Armenians of 1894 to 1896 and at Adana in 1909 have no row of their own in the frames: one dated line with the source, in the words “killings of Armenians”, the link to the page on 1915, and no number without its counter. No account of its own is written.
- “Golden age”, “decline” and “sick man of Europe” stand with those who say them.
- A traveller's judgment of a people, and a court writer's, is not repeated.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a sentence on 1894 to 1896, 1909 or 1915 cannot be written in one dated line;
- an account of a person of the Committee of Union and Progress needs more than his offices and dates.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/ottoman.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/ottoman.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py lands content/en/period/ottoman.md` | the seven headings “Marmara Region” to “Southeastern Anatolia Region”, in this order, each with a sentence and a citation or with the plain sentence that little is known |
| `python3 -I docs/work-orders/proof.py accounts T-19b`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names T-19b`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md`; of the persons without a record it prints a number alone |
| `test -f dist/level/ottoman/index.html && echo there` | there |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; the places, states, events and works of step 3 that are not in the import, and of its persons the number alone.
