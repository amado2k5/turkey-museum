# T-55a · The end of the caliphate, the Sufi orders in 1925, Alevis and Bektashis

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09; T-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/frames.json`, `schema/record-fixes.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus; reader A Sonnet, reader B Opus |
| Size | 3 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Three pages tell what laws ended or closed and on which day, and beside the law stand Sunni voices, scholars, the state that made the law, and those whose houses were shut.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.15; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “The caliphate and its end in 1924; Alevis and Bektashis; the Sufi orders and their closing in 1925”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: F.
   - The agreed core is taken from: laws and dated acts.
   - Perspectives, in this order: Sunni sources; Academic consensus or debate; each other view.
   - The museum's own words: closed, abolished, banned, permitted.
   - Left to those who use them: "heresy"; "reaction"; "backwardness".

- **Sources, by whose account they carry:** **The core:** law 431 of 3 March 1924, `modern/law/founding-laws/law-431-1924-abolition-of-the-caliphate.pdf`; law 677 of 30 November 1925, `modern/law/founding-laws/law-677-1925-closure-of-tekkes-zaviyes-and-tombs.pdf`. **Turkey:** the same two laws in their own words: **yes**, and Mustafa Kemal's speech of 1927, `texts/wikisource/tr/Nutuk` and `speechdeliveredg010347mbp`: **yes**, with its year. **Own accounts, yes and no:** the declaration of Alevi dedes and writers read at Hacıbektaş in 2017: **yes**; Aflaki, `lessaintsdesderv01jalauoft` and the second volume: **yes** for the Mevlevis of the fourteenth century, and **no** for 1925, on which it cannot speak; Hasluck, `christianityandi032456mbp` and `chrstianityandis032586mbp`, Brown, `dervishesororien00brow`, and Luke, `cityofdancingder00lukeuoft`: **no**, visitors and scholars from outside. **The Presidency of Religious Affairs is an office of the state:** its texts stand under the position of Turkey and never under the Sunni label. A book named by its folder stands below `$MUSEUM_RAW/books-public-domain/archive-org/`, a path that begins `modern/` or `official/` below `$MUSEUM_RAW`, a path that begins `own/` is a file of `$MUSEUM_OWN_RAW` (“A book of the harvest” of this folder's README).
- **Each account has its document, and is needed or wished** (“A framed page”, step 4). The last column says where the document was on 27 December 2026 and, with page or paragraph, what it says on the subject. **In hand** is only what was opened and read and speaks of the matter: “harvest”, “opened on …” and “in the museum”. “Missing” is everything else: a text that was not found, not read, or is silent. **Your documents come from this table first and then from `docs/work-orders/accounts-found.md` (T-09a);** when both have one for an account, the open one that speaks most directly on the subject comes first, and both may be cited.

  | Page | Label | Needed or wished | Document | Where |
  |---|---|---|---|---|
  | `the-end-of-the-caliphate-1924` | `As Sunni tradition tells it` | needed | the sources that `content/en/event/the-end-of-the-caliphate-1924.md` cites under this label | in the museum: the page stands |
  | `the-end-of-the-caliphate-1924` | `Academic debate` | needed | the sources that `content/en/event/the-end-of-the-caliphate-1924.md` cites under this label | in the museum: the page stands |
  | `the-end-of-the-caliphate-1924` | `Official position of Turkey` | needed | the sources that `content/en/event/the-end-of-the-caliphate-1924.md` cites under this label | in the museum: the page stands |
  | `the-sufi-orders-in-1925` | `As Sunni tradition tells it` | needed | none known: the word of a sheikh of a Sunni order, a Mevlevi or a Nakşbendi, on the closing. Aflaki is older by five centuries | missing |
  | `the-sufi-orders-in-1925` | `Academic debate` | needed | Vie d'un derviche tourneur (CNRS Éditions), chapter 2, p. 53 to 88, `https://books.openedition.org/editionscnrs/24126`: opened on 27 December 2026 and read to §19 alone, which speaks of the Mevlevis from the thirteenth to the seventeenth century. Read the rest for the years after 1900 before you cite it here | missing |
  | `the-sufi-orders-in-1925` | `Official position of Turkey` | needed | Law 677, 30 November 1925, `modern/law/founding-laws/law-677-1925-closure-of-tekkes-zaviyes-and-tombs.pdf` | harvest: article 1 (all lodges are closed, those that serve as mosques stay open as mosques; the titles sheikh, dede, çelebi, baba and others are forbidden; the tombs are closed) |
  | `the-bektashis-and-the-alevis` | `As Sunni tradition tells it` | needed | none known | missing |
  | `the-bektashis-and-the-alevis` | `Academic debate` | needed | F. W. Hasluck, volume 1, `christianityandi032456mbp`, and volume 2, `chrstianityandis032586mbp`; Unfinished Mourning, Religions 17/8 (2026), 897, `https://www.mdpi.com/2077-1444/17/8/897` | harvest: Hasluck, volume 1, p. 161 (the central lodge near Nevşehir and its two rival heads), in the section on the order, p. 159 to 166; volume 2 on where its lodges stood, chapters XL to XLII; the article opened on 27 December 2026, §1 |
  | `the-bektashis-and-the-alevis` | `The Alevi community's own account` | needed | “Alevi yol ve erkan”, declaration of Alevi dedes and writers, Hacıbektaş, 4 July 2017, `https://pirha.org/haber/alevi-pirleri-ve-aydinlarindan-hacibektas-ta-alevi-yol-ve-erkan-bildirisi-70859` | opened on 27 December 2026: the sections on Alevism as a living faith and on what sets it apart (the unity of God, universe and human; the way that is passed on with saz and song) |
  | `the-bektashis-and-the-alevis` | `Official position of Turkey` | wished | Law 677, article 1, as above: it closes the lodges and forbids the titles, and does not name the Alevis | harvest: article 1. Under this label the page says no more than that |

  **What is not in hand today,** by `proof.py sources`: **Every needed account in hand:** `the-end-of-the-caliphate-1924`, whose page stands. For what is still to add, look at: the minutes of the Assembly of 3 March 1924, `https://www5.tbmm.gov.tr/`, for Seyyid Bey. **One gap:** `the-bektashis-and-the-alevis`: `As Sunni tradition tells it`. Look at: a dated text of a Sunni scholar of Turkey on the Bektashi order. **Waits today, a warning and no decision,** because T-09a and step 1 look first: `the-sufi-orders-in-1925`: without `As Sunni tradition tells it` and `Academic debate`. Look at: the rest of the chapter on the Mevlevis; open studies of law 677; memoirs of a sheikh whose rights have ended. A wished account that is missing leaves the row of its page, and the closing part names it.
- **Example, for the form:** `content/en/event/exchange-of-populations-1923.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/exchange-of-populations-1923-rescue-or-uprooting.json`, its lines in `content/reviews/pages.json`. Two readers have passed it.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `ingest/frames.json` and `schema/record-fixes.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it. A page without a record gets it by “Records by hand”, in `ingest/selected/the-caliphate-the-sufi-orders-the-bektashis.json` with the step `{ "name": "the-caliphate-the-sufi-orders-the-bektashis", "run": "selected", "stage": "library", "list": "the-caliphate-the-sufi-orders-the-bektashis" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/T-55a-the-caliphate-the-sufi-orders-the-bektashis` from `main`. **First look, for real, for each needed account that is not in hand,** which is each that the table of “Inputs” calls “missing”: first in `docs/work-orders/accounts-found.md`, where T-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that T-09a did not name. Note each place for the hand-back. Then open every source of “Inputs” and note, for each, whose account it carries, what it says on the subject, and the last page that was read. Every website is opened as “How a website is opened” of this folder's README says.
2. **Write these pages,** each as “A framed page” says:

   **One of them stands already and is not written anew:** `event/the-end-of-the-caliphate-1924` (27 December 2026). Its text is `content/en/event/the-end-of-the-caliphate-1924.md`, its record stands in `ingest/selected/end-of-the-caliphate.json`, its frame in `schema/perspectives.json`; both are printed below as they are. Do not make a second record or a second text for it, also not from an item of the data: an import that brings the same subject joins this record. **What is still to add:** the minutes of the Assembly of 3 March 1924; the declaration of the scholars of al-Azhar in its own words; a count of the members of the family who were sent away. Whoever adds a sentence opens the source for it, and two fresh readers read the whole page again.

   | Record | Page |
   |---|---|
   | `event/the-end-of-the-caliphate-1924` | “The end of the caliphate, 1924” (Q2821698) |
   | `event/the-sufi-orders-in-1925` | “The closing of the Sufi lodges, 1925” |
   | `topic/the-bektashis-and-the-alevis` | “The Bektashi order and the Alevis” (the lodge: Q20474091; Haji Bektash Veli: Q469865) |

   **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The labels stand in the order that the engine asks for:

   ```json
   "event/the-end-of-the-caliphate-1924":{"frame":"end-of-the-caliphate","kind":"F","order":"islamic","labels":["As Sunni tradition tells it","Academic debate","Official position of Turkey"],"left_to_others":["reaction","backwardness","heresy"],"way_out":"place/konya"},
   "event/the-sufi-orders-in-1925":{"frame":"sufi-orders-1925","kind":"F","order":"islamic","labels":["As Sunni tradition tells it","Academic debate","Official position of Turkey"],"left_to_others":["reaction","backwardness","heresy"],"way_out":"place/konya"},
   "topic/the-bektashis-and-the-alevis":{"frame":"alevis-and-bektashis","kind":"F","order":"islamic","labels":["As Sunni tradition tells it","Academic debate","Official position of Turkey","The Alevi community's own account"],"left_to_others":["heresy"],"way_out":"place/hacibektas"}
   ```

   What becomes of a label without a source of its holder is said in “A framed page”, step 4: one needed account may stand open with its one sentence; a wished one without a source leaves the row; with two needed ones missing the page waits, and so it does when the missing one is the academic account, which can have no such sentence. Nothing of a page that waits is committed but its record.

   **The records:**

   ```json
   {"id":"event/the-end-of-the-caliphate-1924","kind":"law","label":"The end of the caliphate, 1924","imp":1,"desc":"The law of 3 March 1924 that ended the office of caliph and sent the Ottoman family abroad.","start":{"y":1924,"m":3,"d":3},"rel":[["in_period","period/republic"]],"flags":["contested"],"x":{"frame":"end-of-the-caliphate"}},
   {"id":"event/the-sufi-orders-in-1925","kind":"law","label":"The closing of the Sufi lodges, 1925","desc":"The law of 30 November 1925 that closed the lodges and the tombs of the Sufi orders.","imp":2,"x":{"frame":"sufi-orders-1925"}},
   {"id":"topic/the-bektashis-and-the-alevis","kind":"religion","label":"The Bektashi order and the Alevis","desc":"An order of dervishes that goes back to Haji Bektash Veli, and the Alevis who honour him too.","tie":"The central lodge of the Bektashi order stood at Hacıbektaş in Nevşehir.","imp":2,"x":{"frame":"alevis-and-bektashis"}}
   ```

   “A frame on a record” of this folder's README says where they go. A record that no import made: the row, as it stands here, goes into `ingest/selected/the-caliphate-the-sufi-orders-the-bektashis.json`, and “Records by hand” says what you add. A record that an import made (a Q number stands in the first table; look in `data/` by it, and take the id from there): the frame goes into `ingest/frames.json`, the label into `labels` and the `desc` into `descs` of `schema/record-fixes.json`, the flag into `contested` where T-04 has not written it, and the kind stays as the import has it. **By the types of 27 December 2026 no import makes a record of Q2821698:** its row by hand, as printed here, is the record, with the years of step 4, and nothing about it goes into `schema/record-fixes.json`, where a row that finds nothing stops the run. Where an import made the record under another id, that id stands here, in `frames`, in `ingest/frames.json` and in the name of the text.

   **The page on 1924 is the example page of kind F** (section 7 of the frames): write it first. Its engine order is “islamic”: the Sunni account stands first, even while it is the one open gap and holds only its sentence.

   **No label is added for the Sufi orders.** Section 1 of the frames names no Sufi tradition, and the orders closed in 1925 were most of them Sunni: a sheikh's own word stands under `As Sunni tradition tells it`, with the name of his order in the first sentence. A Bektashi's own word stands under the Alevi label only if its author says that he is one; else ask.
3. **No card is written here.** One stands: `content/tensions/the-end-of-the-caliphate-1924-must-muslims-have-a-caliph.json`. The card “Who are the Alevis” of section 5 of the frames stands on `group/alevis` and belongs to T-30a: a card is attached by the beginning of its name, so no page of this order has a slug that begins with `alevis-`.
4. **What binds each record to this land.** A record without `tie`, a level, a region or an edge to a place gets no page, and no check says so. Look at the record that an import made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `event/the-end-of-the-caliphate-1924` | stands with its ties: nothing to write |
   | `event/the-sufi-orders-in-1925` | `start` 1925, `["in_period","period/republic"]` |
   | `topic/the-bektashis-and-the-alevis` | `tie`: “The central lodge of the Bektashi order stood at Hacıbektaş in Nevşehir.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. Count the needed accounts that are still missing, by “A framed page”, step 4: write the sentence of the one gap where the label can have one, or let the page wait and write its row, “`<class>/<slug>` waits: <reason>”, into `docs/work-orders/QUESTIONS.md`. Ask `ground-work` once for the sources that are missing. A page with one gap does not wait for the answer.
6. The writer answers the four questions of “A framed page”, step 17, for each page. Then two fresh readers for each page and each card, one after the other, named by model and role. Repair, read again, and write the lines into `content/reviews/pages.json`. Then run the import once more, because it takes `below-floor` from the records of `ingest/frames.json`; then `private:check`, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- One study alone is no consensus: the label is then `Academic debate`. An official position never rests on a text that is silent on the matter.
- Closed, abolished, banned, permitted: the words of the row, each with the law and its article.
- The museum does not say who was the rightful caliph, whether the office could be ended, or who is a Muslim.
- The last caliph Abdülmecid II and his family are told by the law and by dated papers: the day they left, and by which train or ship only as a source says.
- The lodge at Konya became a museum: the day and the paper come from T-23 or stand open.
- The closing of 1925 is still law. What has changed since is told with its law and its day, or not at all; no order of today is described by its size, its money or its politics.
- Law 677 and the rising of the same year in the south-east are tied to one another only by a source that ties them; the rising belongs to T-53.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a Sunni text of the time names the others as unbelievers: ask before a word of it is quoted;
- a living sheikh or a family of today would be named;
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `node .engine/tools/check/second-reader.ts <id>` for each page of this order | the `saw` that it prints equals `saw` and `second.saw` of the page's line in `content/reviews/pages.json`: compare the three, because the command ends without a fault when there is no line too. A page that waits ends with 2 and has a row in `docs/work-orders/QUESTIONS.md` instead |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/the-sufi-orders-in-1925.md content/en/topic/the-bektashis-and-the-alevis.md` | core 300 to 600 words; two accounts or more, each with a citation and at most 200 words, and at most one that stands open; a WARNING on a short account or on the measure 1.5 is answered by the sentence of “A framed page”, step 3. A page that waits has its row in `docs/work-orders/QUESTIONS.md` and is listed with its reason, not as done. `content/en/event/the-end-of-the-caliphate-1924.md` stands already and is not measured here |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-55a-five.md 9 content/en/event/the-sufi-orders-in-1925.md content/en/topic/the-bektashis-and-the-alevis.md` | “0 faults”: 0 open and 9 rows for each ready page, which the first cell names, and each page that waits is listed by name with its reason, not as done. The 9 rows: four with the answers that the writer gives before the readers come (“A framed page”, step 17), and one for each of the five tests of step 13, with the reader's answer: page, question or test, the sentence that was looked at, and last the answer. Test 2: law 431 and the leaving of the family are tied by the law's own articles; what the Muslims of other lands did after it is tied to it only by who says so.. `content/en/event/the-end-of-the-caliphate-1924.md` stands already and is not measured here |
| `for p in event/the-end-of-the-caliphate-1924 event/the-sufi-orders-in-1925 topic/the-bektashis-and-the-alevis; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where an import made the record, use its id |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the quiet page, without a card with a picture and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; for each account that is missing where you looked, with address and day; which page waits and for what; the answers of both readers; the last page read of each source that ends in a judgment or a count.
