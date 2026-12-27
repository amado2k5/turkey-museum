# T-55b · The Lydian hoard, the Pergamon Altar, finds abroad, and human remains

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09; T-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/frames.json`, `schema/record-fixes.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus; reader A Sonnet, reader B Opus |
| Size | 4 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Whoever sees the altar in Berlin or the jug in Uşak can read here how each left the ground and the country, by the words of the holder and the law of its day, what scholars say, what Turkey says, and what nobody knows.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.15; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “Objects from this land kept abroad, and objects from other lands kept here; human remains from digs”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: G.
   - The agreed core is taken from: each holder's own statement of provenance; court and treaty records of returns.
   - Perspectives, in this order: Holder's statement, in the agreed core; Academic consensus or debate; Official position of Turkey.
   - The museum's own words: excavated, bought, removed, exported, returned.
   - Left to those who use them: "gift" for an object that was taken; "rescued"; "stolen" unless a court said so.

- **Sources, by whose account they carry:** **The core, with each holder's own statement:** the ministry's page on the treasure at Uşak; Conze and Humann for the museum in Berlin, `dieergebnisseder00conz`; Schliemann on the finds of Troy and what he paid, `ilioscitycountry1880schl`; the records of T-05 with the words of their museums on how each object came. **Laws:** the regulation on antiquities of 24 March 1874 in Aristarchi's collection, `lgislationottom01nikogoog`, p. 161 and following: **yes** as the law of its day; the laws of 1884 and 1906 are not in the harvest: ask `ground-work`. **Turkey:** the ministry of culture in its own dated words: **yes**. The holders and the scholars are **no** voice of the state, and the Ottoman law is no position of the Republic. A book named by its folder stands below `$MUSEUM_RAW/books-public-domain/archive-org/`, a path that begins `modern/` or `official/` below `$MUSEUM_RAW`, a path that begins `own/` is a file of `$MUSEUM_OWN_RAW` (“A book of the harvest” of this folder's README).
- **Each account has its document, and is needed or wished** (“A framed page”, step 4). The last column says where the document was on 27 December 2026 and, with page or paragraph, what it says on the subject. **In hand** is only what was opened and read and speaks of the matter: “harvest”, “opened on …” and “in the museum”. “Missing” is everything else: a text that was not found, not read, or is silent. **Your documents come from this table first and then from `docs/work-orders/accounts-found.md` (T-09a);** when both have one for an account, the open one that speaks most directly on the subject comes first, and both may be cited.

  | Page | Label | Needed or wished | Document | Where |
  |---|---|---|---|---|
  | `the-lydian-hoard` | `Academic debate` | needed | the sources that `content/en/topic/the-lydian-hoard.md` cites under this label | in the museum: the page stands |
  | `the-lydian-hoard` | `Official position of Turkey` | needed | the sources that `content/en/topic/the-lydian-hoard.md` cites under this label | in the museum: the page stands |
  | `the-pergamon-altar` | `Academic debate` | needed | Maxime Collignon and Emmanuel Pontremoli, Pergame (Paris 1900), `gri_33125000180261` | harvest: p. 11 and following (Humann's first finds, Conze, the digging from 1878). A French scholar who tells it from Humann's own report, and the page says so; a study of today is better, and T-09a looks for one |
  | `the-pergamon-altar` | `Official position of Turkey` | needed | none known | missing |
  | `finds-from-turkey-in-museums-abroad` | `Academic debate` | needed | none known that speaks of more than one find | missing |
  | `finds-from-turkey-in-museums-abroad` | `Official position of Turkey` | needed | Ministry of Culture and Tourism, the page on the Lydian treasure, as above: it speaks of that one return and of no other. Look for the ministry's own list of what came back | missing |
  | `human-remains-from-digs` | `Academic debate` | needed | First burials give insights into mortuary rites at Göbeklitepe, `articles/pmc/PMC13596785/`; New insights on commemoration of the dead at Neolithic Çatalhöyük, `articles/pmc/PMC8904496/`; Variable kinship patterns in Neolithic Anatolia, `articles/pmc/PMC8210650/` | harvest: the abstract and the methods of each (which bones, from which building, and who allowed the study) |
  | `human-remains-from-digs` | `Official position of Turkey` | needed | none known: a rule or a statement of the ministry on human remains from digs | missing |

  **What is not in hand today,** by `proof.py sources`: **Waits today, a warning and no decision,** because T-09a and step 1 look first, and because two accounts must have a source: `the-pergamon-altar`: without `Official position of Turkey`; `human-remains-from-digs`: without `Official position of Turkey`; `finds-from-turkey-in-museums-abroad`: without both. **Each page of this kind has two labels only,** so one gap leaves a single account, and section 1 of the frames asks for two that have a source: the sentence of the gap does not save a page here. Look at: open studies of the case of 1993; the ministry's pages on returned objects, `https://kvmgm.ktb.gov.tr/`; the ministry's and the city of Bergama's words on the altar; the ministry's directive on excavations. A wished account that is missing leaves the row of its page, and the closing part names it.
- **Example, for the form:** `content/en/event/exchange-of-populations-1923.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/exchange-of-populations-1923-rescue-or-uprooting.json`, its lines in `content/reviews/pages.json`. Two readers have passed it.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `content/tensions/the-pergamon-altar-whose-is-it.json`; `schema/holders.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `ingest/frames.json` and `schema/record-fixes.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it. A page without a record gets it by “Records by hand”, in `ingest/selected/finds-abroad-and-human-remains.json` with the step `{ "name": "finds-abroad-and-human-remains", "run": "selected", "stage": "library", "list": "finds-abroad-and-human-remains" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/T-55b-finds-abroad-and-human-remains` from `main`. **First look, for real, for each needed account that is not in hand,** which is each that the table of “Inputs” calls “missing”: first in `docs/work-orders/accounts-found.md`, where T-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that T-09a did not name. Note each place for the hand-back. Then open every source of “Inputs” and note, for each, whose account it carries, what it says on the subject, and the last page that was read. Every website is opened as “How a website is opened” of this folder's README says.
2. **Write these pages,** each as “A framed page” says:

   **One of them stands already and is not written anew:** `topic/the-lydian-hoard` (27 December 2026). Its text is `content/en/topic/the-lydian-hoard.md`, its record stands in `ingest/selected/finds-abroad.json`, its frame in `schema/perspectives.json`; both are printed below as they are. Do not make a second record or a second text for it, also not from an item of the data: an import that brings the same subject joins this record. **What is still to add:** the words of the Metropolitan Museum itself; a word of the Turkish state on the copies of 2006. Whoever adds a sentence opens the source for it, and two fresh readers read the whole page again.

   | Record | Page |
   |---|---|
   | `topic/the-lydian-hoard` | “The Lydian hoard and its return” (Q4115387) |
   | `topic/the-pergamon-altar` | “The Pergamon Altar and its way to Berlin” |
   | `topic/finds-from-turkey-in-museums-abroad` | “Finds from Turkey in museums abroad” |
   | `topic/human-remains-from-digs` | “Human remains from digs” |

   **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The labels stand in the order that the engine asks for:

   ```json
   "topic/the-lydian-hoard":{"frame":"finds-abroad","kind":"G","labels":["Academic debate","Official position of Turkey"],"left_to_others":["gift","rescued","stolen"],"way_out":"place/usak"},
   "topic/the-pergamon-altar":{"frame":"finds-abroad","kind":"G","labels":["Academic debate","Official position of Turkey"],"left_to_others":["gift","rescued","stolen"],"way_out":"place/bergama"},
   "topic/finds-from-turkey-in-museums-abroad":{"frame":"finds-abroad","kind":"G","labels":["Academic debate","Official position of Turkey"],"left_to_others":["gift","rescued","stolen"],"way_out":"place/ankara"},
   "topic/human-remains-from-digs":{"frame":"human-remains","kind":"G","labels":["Academic debate","Official position of Turkey"],"left_to_others":["gift","rescued"],"way_out":"period/first-villages"}
   ```

   What becomes of a label without a source of its holder is said in “A framed page”, step 4: one needed account may stand open with its one sentence; a wished one without a source leaves the row; with two needed ones missing the page waits, and so it does when the missing one is the academic account, which can have no such sentence. Nothing of a page that waits is committed but its record.

   **The records:**

   ```json
   {"id":"topic/the-lydian-hoard","kind":"history","label":"The Lydian hoard and its return","imp":2,"desc":"Gold and silver from burial mounds near Uşak that was sold abroad and came back in 1993.","tie":"It was found in burial mounds in the province of Uşak.","rel":[["related_to","place/usak"]],"flags":["contested"],"x":{"frame":"finds-abroad"}},
   {"id":"topic/the-pergamon-altar","kind":"history","label":"The Pergamon Altar and its way to Berlin","desc":"The great altar of Pergamon, dug out from 1878 and shown in Berlin.","tie":"It stood on the citadel of Pergamon, above Bergama.","imp":2,"x":{"frame":"finds-abroad"}},
   {"id":"topic/finds-from-turkey-in-museums-abroad","kind":"history","label":"Finds from Turkey in museums abroad","desc":"How things from the ground of Turkey came to museums of other countries, and what came back.","tie":"They were found in Turkey.","imp":2,"x":{"frame":"finds-abroad"}},
   {"id":"topic/human-remains-from-digs","kind":"history","label":"Human remains from digs","desc":"The dead of old graves that were dug out in Turkey, who keeps them, and what is asked of them.","tie":"They were found in graves in Turkey.","imp":2,"x":{"frame":"human-remains"}}
   ```

   “A frame on a record” of this folder's README says where they go. A record that no import made: the row, as it stands here, goes into `ingest/selected/finds-abroad-and-human-remains.json`, and “Records by hand” says what you add. A record that an import made (a Q number stands in the first table; look in `data/` by it, and take the id from there): the frame goes into `ingest/frames.json`, the label into `labels` and the `desc` into `descs` of `schema/record-fixes.json`, the flag into `contested` where T-04 has not written it, and the kind stays as the import has it. **By the types of 27 December 2026 no import makes a record of Q4115387:** its row by hand, as printed here, is the record, and nothing about it goes into `schema/record-fixes.json`, where a row that finds nothing stops the run. Where an import made the record under another id, that id stands here, in `frames`, in `ingest/frames.json` and in the name of the text.

   **The page on the Lydian hoard is the example page of kind G** (section 7 of the frames), and it stands.

   Each museum abroad that a page names gets a record of the class `holder` by hand, with its Q number and its country, where T-01 and T-05 made none.
3. **One card** (`05-editorial-frames.md`, section 5): `content/tensions/the-pergamon-altar-whose-is-it.json`, question “Whose is the Pergamon Altar?”, in the form of “The readings of a tension card” of this folder's README. The holder's statement stands in `agreed`: Humann's report, `dieergebnisseder00conz`, that the minister allowed a year's digging on 6 August 1878 on the ground of the law of antiquities, with one third to the finder, one third to the owner of the land and one third to the government, which was the owner, and that a letter of the grand vizier later gave two thirds to Berlin (his p. 19). Then `Academic debate` and `Official position of Turkey`. The card waits with its page: a card with one reading is none.
4. **What binds each record to this land.** A record without `tie`, a level, a region or an edge to a place gets no page, and no check says so. Look at the record that an import made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `topic/the-lydian-hoard` | stands with its ties: nothing to write |
   | `topic/the-pergamon-altar` | `tie`: “It stood on the citadel of Pergamon, above Bergama.” |
   | `topic/finds-from-turkey-in-museums-abroad` | `tie`: “They were found in Turkey.” |
   | `topic/human-remains-from-digs` | `tie`: “They were found in graves in Turkey.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. Count the needed accounts that are still missing, by “A framed page”, step 4: write the sentence of the one gap where the label can have one, or let the page wait and write its row, “`<class>/<slug>` waits: <reason>”, into `docs/work-orders/QUESTIONS.md`. Ask `ground-work` once for the sources that are missing. A page with one gap does not wait for the answer.
6. The writer answers the four questions of “A framed page”, step 17, for each page. Then two fresh readers for each page and each card, one after the other, named by model and role. Repair, read again, and write the lines into `content/reviews/pages.json`. Then run the import once more, because it takes `below-floor` from the records of `ingest/frames.json`; then `private:check`, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- One study alone is no consensus: the label is then `Academic debate`. An official position never rests on a text that is silent on the matter.
- Excavated, bought, removed, exported, returned: each only when a document says it. “Gift”, “rescued” and “stolen” belong to those who use them; “stolen” stands in the museum's words only when a court said so, with the court and the day.
- **“Holder's statement” is no label.** It stands in the core, attributed and dated: “The report of the museum in Berlin of 1880 says …”.
- The museum does not say to whom the altar should belong.
- **Schliemann:** the finds of 1873 left the country without leave, the government sued at Athens, and he paid. The sums come from his own book, p. 44, whose text layer reads them badly: take them from the scan. What went from Berlin to Moscow in 1945 is told only with a source of its own.
- No price, no dealer who may be living, no place that a digger without a permit could use.
- **Human remains: words alone.** No photograph and no link to one on the pages of this order. Where a record of another page has such a picture, D9 in `docs/engineering/decisions.md` holds: the notice and the blurred preview. The page says who dug, who keeps the bones, and who has asked for them.
- The host of the Metropolitan Museum answered with “too many requests” on 27 December 2026: its words on the Lydian objects are taken from the harvest's records of its open collection, or stand open.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a holder's page has changed since the harvest: cite the page as read, with its day, and ask if the change touches how the thing came;
- an object of T-05 has a gap in its history after 1970: name the gap in the holder's words, and ask before you call it anything;
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `node .engine/tools/check/second-reader.ts <id>` for each page of this order | the `saw` that it prints equals `saw` and `second.saw` of the page's line in `content/reviews/pages.json`: compare the three, because the command ends without a fault when there is no line too. A page that waits ends with 2 and has a row in `docs/work-orders/QUESTIONS.md` instead |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/topic/the-pergamon-altar.md content/en/topic/finds-from-turkey-in-museums-abroad.md content/en/topic/human-remains-from-digs.md` | core 300 to 600 words; two accounts or more, each with a citation and at most 200 words, and at most one that stands open; a WARNING on a short account or on the measure 1.5 is answered by the sentence of “A framed page”, step 3. A page that waits has its row in `docs/work-orders/QUESTIONS.md` and is listed with its reason, not as done. `content/en/topic/the-lydian-hoard.md` stands already and is not measured here |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-55b-five.md 9 content/en/topic/the-pergamon-altar.md content/en/topic/finds-from-turkey-in-museums-abroad.md content/en/topic/human-remains-from-digs.md` | “0 faults”: 0 open and 9 rows for each ready page, which the first cell names, and each page that waits is listed by name with its reason, not as done. The 9 rows: four with the answers that the writer gives before the readers come (“A framed page”, step 17), and one for each of the five tests of step 13, with the reader's answer: page, question or test, the sentence that was looked at, and last the answer. Test 2: the law of 1874 is tied to the division of 1878 by Humann's own report; the payment of Schliemann is tied to the suit at Athens by his own book.. `content/en/topic/the-lydian-hoard.md` stands already and is not measured here |
| `for p in topic/the-lydian-hoard topic/the-pergamon-altar topic/finds-from-turkey-in-museums-abroad topic/human-remains-from-digs; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where an import made the record, use its id |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the quiet page, without a card with a picture and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; for each account that is missing where you looked, with address and day; which page waits and for what; the answers of both readers; the last page read of each source that ends in a judgment or a count.
