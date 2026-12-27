# T-50a · 1915: the Armenians, the Syriacs and the Assyrians

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09; T-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/frames.json`, `schema/record-fixes.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus; reader A Sonnet, reader B Opus |
| Size | 2 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

The law, the orders, the roads and the counts of 1915 are told by documents, and beside them stand, each in its own words, what scholars hold, what Turkey says, what Armenia says, and what Armenians, Syriacs and Assyrians tell of their own families.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.15; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “1915 and the Armenians”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: The Ottoman deportation law and orders of 1915; the routes and the camps; counts of the deported and the dead, each with who counted.
   - Perspectives, in this order: Academic consensus; Official position of Turkey; Official position of Armenia; Armenian account; Syriac and Assyrian account.
   - The museum's own words: "the deportations and killings of 1915"; deported, killed, died, seized.
   - Left to those who use them: "genocide" (the page says which scholars' bodies, parliaments and states use it, and that Turkey rejects it); "relocation"; "so-called"; "alleged".

- **Sources, by whose account they carry:** **The core:** the Temporary Law of Deportation (Q3849522); Lepsius's printed papers of the German foreign office, `deutschlandundar00leps`; the volume of Bryce and Toynbee, `treatmentofarmen00toyn_0`; the Ottoman gazette with the courts-martial of 1919, `takvim-i-vekayi37`, a source of the core that needs a reader of Ottoman; Liman von Sanders, `fnfjahretrke00limauoft`; Emin, `turkeyinworldwar0000ahme` (cited, never shown). **Turkey:** `own/mfa-events-of-1915.html`: **yes**. The Ottoman government's book of 1917, `aspirationsetagi00istauoft`: **yes**, for the government of that year and not for the Republic. **Armenia:** its foreign ministry: **yes**. **Own accounts, yes and no** (“A framed page”, step 16): Safrastian, Roupen and the old peasant of Van in Toynbee's volume, documents 19, 21 and 57: **yes**, Armenians who speak for themselves, in an English book of the war that a British office paid for, and the page says so; Maral Dink in Agos: **yes**; Shimmon and the relative of the patriarch, documents 37 and 39: **yes** for the Assyrians of Hakkari; Türker: **yes** for the Syriacs of today; the American, German and British witnesses of the same volume, and Bliss, `turkeyarmenianat00blisuoft`: **no**, they come from outside and stand in the core with their names. A book named by its folder stands below `$MUSEUM_RAW/books-public-domain/archive-org/`, a path that begins `modern/` or `official/` below `$MUSEUM_RAW`, a path that begins `own/` is a file of `$MUSEUM_OWN_RAW` (“A book of the harvest” of this folder's README).
- **Each account has its document, and is needed or wished** (“A framed page”, step 4). The last column says where the document was on 27 December 2026 and, with page or paragraph, what it says on the subject. **In hand** is only what was opened and read and speaks of the matter: “harvest”, “opened on …” and “in the museum”. “Missing” is everything else: a text that was not found, not read, or is silent. **Your documents come from this table first and then from `docs/work-orders/accounts-found.md` (T-09a);** when both have one for an account, the open one that speaks most directly on the subject comes first, and both may be cited.

  | Page | Label | Needed or wished | Document | Where |
  |---|---|---|---|---|
  | `the-deportations-and-killings-of-1915` | `Academic consensus` | needed | Three voices that agree on the state's responsibility: Lucette Valensi, Notes sur deux histoires discordantes (EHESS 2001), `https://books.openedition.org/editionsehess/13942`; the chronology in Exprimer le génocide des Arméniens (Presses universitaires de Rennes), `https://books.openedition.org/pur/46088`; Hannibal Travis, Genocide Studies and Prevention 1/3 (2006), `https://digitalcommons.usf.edu/gsp/vol1/iss3/8/` | opened on 27 December 2026: Valensi, p. 157 to 168, §5 (between April and August 1915 the central government decided the deportation), §6 to 15 (how Armenian and Turkish histories tell it), §21 (Zürcher: a deliberate policy of extermination); the chronology, p. 253 to 254, §1 to 5 (soldiers disarmed, 8 April Zeytun, 24 April the arrests in Constantinople, the law of 26 May that names no Armenians); Travis, the abstract alone |
  | `the-deportations-and-killings-of-1915` | `Official position of Turkey` | needed | Ministry of Foreign Affairs, The Events of 1915 and the Turkish-Armenian Controversy over History: An Overview, `own/mfa-events-of-1915.html` | in the museum (`source/mfa-events-1915`): paragraphs 2 to 4 (does not deny suffering and the loss of many innocent lives; more Turks died; objects to the word genocide), 6 (the government ordered the Armenians in or near the war zone moved to southern provinces), 7 (no authentic evidence of a plan; officials were court-martialled in 1916), 8 (a joint commission of historians was proposed) |
  | `the-deportations-and-killings-of-1915` | `Official position of Armenia` | wished | Ministry of Foreign Affairs of Armenia, statement of 24 April 2026, `https://www.mfa.am/en/interviews-articles-and-comments/2026/04/24/Genocide_Statement_2026/13904` | opened on 27 December 2026: §1 and 2 (one and a half million victims; why the day is kept) |
  | `the-deportations-and-killings-of-1915` | `The Armenian community's own account` | needed | A. S. Safrastian, Van after the Massacres, 2 December 1915, printed in the journal Ararat, London, January 1916, and in Bryce and Toynbee, `treatmentofarmen00toyn_0`, document 19; Maral Dink, You left, but we were finished off too, Agos, 3 November 2026, `https://www.agos.com.tr/en/news/you-left-but-we-were-finished-off-too-42364` | harvest: Toynbee, p. 72 and following (Hagop Boghossian of Van: the men of Akantz shot from 15 April, the villages north of the lake); the article opened on 27 December 2026 (families of Muş and Kars, bones in a school garden at Arapgir, denial and remembrance) |
  | `the-deportations-and-killings-of-1915` | `The Syriac and Assyrian community's own account` | wished | Paul Shimmon and a relative of the patriarch Mar Shimun, in Bryce and Toynbee, `treatmentofarmen00toyn_0`, documents 37 and 39 | harvest: p. 169 and following (the attack on the patriarch's seat at Qudshanis in June 1915, the valleys of Tkhuma, Tiari and Baz, the flight of 35,000), p. 175 (letter of 9 October 1915: Tiari destroyed, hunger at Salmas) |
  | `the-syriacs-and-assyrians-in-1915` | `Academic debate` | needed | Hannibal Travis, “Native Christians Massacred”, Genocide Studies and Prevention 1/3 (2006), `https://digitalcommons.usf.edu/gsp/vol1/iss3/8/` | opened on 27 December 2026: the abstract (the Assyrians of the Ottoman Empire were killed in the same years and by the same hands as the Armenians, and this was long left out). One study: the label is a debate until T-09a adds others. The title holds a word that is refused in the museum's voice: it stands in the citation alone |
  | `the-syriacs-and-assyrians-in-1915` | `Official position of Turkey` | needed | none known: the ministry's text of `own/mfa-events-of-1915.html` was read whole and does not speak of the Syriacs or the Assyrians | missing |
  | `the-syriacs-and-assyrians-in-1915` | `The Syriac and Assyrian community's own account` | needed | Paul Shimmon, and the letter of a relative of Mar Shimun, `treatmentofarmen00toyn_0`, documents 37 and 39; Evgil Türker, head of the Federation of Syriac Associations, bianet, 5 March 2019, `https://bianet.org/haber/suryani-dernekleri-federasyon-baskani-suryani-soykirimi-da-taninmali-206111` | harvest: p. 169 to 175 as above; the interview opened on 27 December 2026 (Syriacs suffered with the Armenians; 20,000 to 25,000 remain; a hunger strike of 100 hours at Midyat in 2015; property not all given back) |

  **What is not in hand today,** by `proof.py sources`: **One gap:** `the-syriacs-and-assyrians-in-1915`: `Official position of Turkey` is the one gap. Look at: the ministry's other pages, answers to questions in the Assembly on the Sayfo, the reply to the Swedish parliament of 2010. **Nothing waits.** T-09a also looks for two more scholars on the Syriacs (Gaunt, Atto and Barthoma, the introduction at `https://mail.berghahnbooks.com/downloads/intros/GauntLet_intro.pdf`) and for the resolutions of the association of genocide scholars of 1997 and 2007: they were not opened. A wished account that is missing leaves the row of its page, and the closing part names it.
- **Example, for the form:** `content/en/event/exchange-of-populations-1923.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/exchange-of-populations-1923-rescue-or-uprooting.json`, its lines in `content/reviews/pages.json`. Two readers have passed it.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `content/tensions/the-deportations-and-killings-of-1915-what-to-call-it.json` and `content/tensions/the-deportations-and-killings-of-1915-how-many-died.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `ingest/frames.json` and `schema/record-fixes.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it. A page without a record gets it by “Records by hand”, in `ingest/selected/the-deportations-and-killings-of-1915.json` with the step `{ "name": "the-deportations-and-killings-of-1915", "run": "selected", "stage": "library", "list": "the-deportations-and-killings-of-1915" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/T-50a-the-deportations-and-killings-of-1915` from `main`. **First look, for real, for each needed account that is not in hand,** which is each that the table of “Inputs” calls “missing”: first in `docs/work-orders/accounts-found.md`, where T-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that T-09a did not name. Note each place for the hand-back. Then open every source of “Inputs” and note, for each, whose account it carries, what it says on the subject, and the last page that was read. Every website is opened as “How a website is opened” of this folder's README says.
2. **Write these pages,** each as “A framed page” says:

   | Record | Page |
   |---|---|
   | `event/the-deportations-and-killings-of-1915` | “The deportations and killings of 1915” |
   | `event/the-syriacs-and-assyrians-in-1915` | “The Syriacs and the Assyrians in 1915” (Q852236) |

   **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The labels stand in the order that the engine asks for:

   ```json
   "event/the-deportations-and-killings-of-1915":{"frame":"armenians-1915","kind":"A","order":"modern","labels":["Academic consensus","Official position of Turkey","Official position of Armenia","The Armenian community's own account","The Syriac and Assyrian community's own account"],"left_to_others":["genocide","relocation","so-called","alleged"],"way_out":"area/eastern-anatolia-region"},
   "event/the-syriacs-and-assyrians-in-1915":{"frame":"armenians-1915","kind":"A","order":"modern","labels":["Academic debate","Official position of Turkey","The Syriac and Assyrian community's own account"],"left_to_others":["genocide","relocation","so-called","alleged"],"way_out":"place/midyat"}
   ```

   What becomes of a label without a source of its holder is said in “A framed page”, step 4: one needed account may stand open with its one sentence; a wished one without a source leaves the row; with two needed ones missing the page waits, and so it does when the missing one is the academic account, which can have no such sentence. Nothing of a page that waits is committed but its record.

   **The records:**

   ```json
   {"id":"event/the-deportations-and-killings-of-1915","kind":"expulsion","label":"The deportations and killings of 1915","desc":"The deportation and killing of the Armenians of the Ottoman Empire in 1915 and 1916.","imp":1,"flags":["contested"],"x":{"frame":"armenians-1915"}},
   {"id":"event/the-syriacs-and-assyrians-in-1915","kind":"expulsion","label":"The Syriacs and the Assyrians in 1915","desc":"The killing and flight of the Syriac and Assyrian Christians of the south-east in 1915.","imp":2,"flags":["contested"],"x":{"frame":"armenians-1915"}}
   ```

   “A frame on a record” of this folder's README says where they go. A record that no import made: the row, as it stands here, goes into `ingest/selected/the-deportations-and-killings-of-1915.json`, and “Records by hand” says what you add. A record that an import made (a Q number stands in the first table; look in `data/` by it, and take the id from there): the frame goes into `ingest/frames.json`, the label into `labels` and the `desc` into `descs` of `schema/record-fixes.json`, the flag into `contested` where T-04 has not written it, and the kind stays as the import has it. **By the types of 27 December 2026 no import makes a record of Q852236:** its row by hand, as printed here, is the record, with the years of step 4, and nothing about it goes into `schema/record-fixes.json`, where a row that finds nothing stops the run. Where an import made the record under another id, that id stands here, in `frames`, in `ingest/frames.json` and in the name of the text.

   The page on the Armenians is written first. Its last paragraph says which scholars' bodies, parliaments and states use the word genocide, each with a source and a year, and that Turkey rejects it. That sentence stands under the label of who says it, never in the core.
3. **Two cards** (`05-editorial-frames.md`, §5), in the form of “The readings of a tension card” of this folder's README. `content/tensions/the-deportations-and-killings-of-1915-what-to-call-it.json`: question “What is 1915 called, and by whom?”; readings Academic consensus, Official position of Turkey, the Armenian community's own account. `content/tensions/the-deportations-and-killings-of-1915-how-many-died.json`: question “How many people died in 1915 and 1916?”; one reading for each count, with who counted, when, how, and whom the count holds: the Republic of Armenia's number from its statement; the count at the end of Toynbee's volume, once its page is read; a count of Turkey or of the Ottoman state from a dated paper that gives one. A count without a page that was read is no reading; with fewer than two the card waits with a row in `docs/work-orders/QUESTIONS.md`.
4. **What binds each record to this land.** A record without `tie`, a level, a region or an edge to a place gets no page, and no check says so. Look at the record that an import made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `event/the-deportations-and-killings-of-1915` | `start` 1915, `end` 1916, `["in_area","area/eastern-anatolia-region"]` |
   | `event/the-syriacs-and-assyrians-in-1915` | `start` 1915, `end` 1918, `["in_area","area/southeastern-anatolia-region"]` |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. Count the needed accounts that are still missing, by “A framed page”, step 4: write the sentence of the one gap where the label can have one, or let the page wait and write its row, “`<class>/<slug>` waits: <reason>”, into `docs/work-orders/QUESTIONS.md`. Ask `ground-work` once for the sources that are missing. A page with one gap does not wait for the answer.
6. The writer answers the four questions of “A framed page”, step 17, for each page. Then two fresh readers for each page and each card, one after the other, named by model and role. Repair, read again, and write the lines into `content/reviews/pages.json`. Then run the import once more, because it takes `below-floor` from the records of `ingest/frames.json`; then `private:check`, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- One study alone is no consensus: the label is then `Academic debate`. An official position never rests on a text that is silent on the matter.
- The words are “the deportations and killings of 1915”, to the letter, here and on every page of every museum that links to it.
- **The labels stand in this order on every museum's page:** Academic consensus, Official position of Turkey, the Armenian account and, where it is told, the Syriac and Assyrian account. Armenia's position stands between Turkey's and the communities' because the engine puts states before communities.
- The deaths of Muslims in the war and in the fighting in the east are told in the core with their counters, in one paragraph of their own. No sentence weighs one against the other.
- A person who gave an order is named with office, day and document. A person who refused an order, or hid others, is named the same way.
- No photograph of the dead, the deported or the camps. The set `armenian-genocide` of Commons is held back by the import (T-06), and nothing of it is used here.
- The Greeks in the same years stand on the page of 1923 and on T-50b's pages; this page names them in one line with the link.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a count is known only from a book that quotes another without a page;
- a sentence of the official position cannot be told without repeating a charge against a whole people;
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `node .engine/tools/check/second-reader.ts <id>` for each page of this order | the `saw` that it prints equals `saw` and `second.saw` of the page's line in `content/reviews/pages.json`: compare the three, because the command ends without a fault when there is no line too. A page that waits ends with 2 and has a row in `docs/work-orders/QUESTIONS.md` instead |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/the-deportations-and-killings-of-1915.md content/en/event/the-syriacs-and-assyrians-in-1915.md` | core 300 to 600 words; two accounts or more, each with a citation and at most 200 words, and at most one that stands open; a WARNING on a short account or on the measure 1.5 is answered by the sentence of “A framed page”, step 3. A page that waits has its row in `docs/work-orders/QUESTIONS.md` and is listed with its reason, not as done |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-50a-five.md 9 content/en/event/the-deportations-and-killings-of-1915.md content/en/event/the-syriacs-and-assyrians-in-1915.md` | “0 faults”: 0 open and 9 rows for each ready page, which the first cell names, and each page that waits is listed by name with its reason, not as done. The 9 rows: four with the answers that the writer gives before the readers come (“A framed page”, step 17), and one for each of the five tests of step 13, with the reader's answer: page, question or test, the sentence that was looked at, and last the answer. Test 2: an order of the government is tied to a killing only by a source that ties them; “on 8 April the first people were deported from Zeytun” stands with the chronology, not as the consequence of anything. |
| `for p in event/the-deportations-and-killings-of-1915 event/the-syriacs-and-assyrians-in-1915; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where an import made the record, use its id |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the quiet page, without a card with a picture and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; for each account that is missing where you looked, with address and day; which page waits and for what; the answers of both readers; the last page read of each source that ends in a judgment or a count.
