# T-53 · The Kurdish question, and the armed conflict since 1984 (the example of kind C)

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09; T-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/frames.json`, `schema/record-fixes.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus; reader A Sonnet, reader B Opus |
| Size | 2 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Two pages: how the Kurds of Turkey have been treated and what they have asked for since 1923, by laws and judgments; and the armed conflict since 1984, in the sentences that the founder wrote, with the counts of the dead and of the emptied villages.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.15; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “The Kurdish question”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: C and A.
   - The agreed core is taken from: Laws and decrees; court judgments; counts of the dead and the displaced with who counted.
   - Perspectives, in this order: Findings of the European Court of Human Rights; Academic consensus or debate; Official position of Turkey; Kurdish account.
   - The museum's own words: "the Kurdish question"; "the Kurdish-majority provinces of the south-east"; "an armed Kurdish group".
   - Left to those who use them: "terrorist"; "separatist"; "guerrilla"; "martyr"; a name for the region that a party uses.

- **Sources, by whose account they carry:** **The core:** the constitutions of 1924, 1961 and 1982 and the founding laws, `modern/law/`; the judgments of the European Court of Human Rights on emptied villages, by name and number; the counts of the Assembly and of the ministry of the interior; the yearly conflict figures of a university that names its method. **Turkey:** its foreign ministry on the displaced: **yes**. **Own accounts, yes and no:** the Kurdish Institute of Paris: **yes**, an institute of Kurdish scholars and writers that is no party and no armed group. A statement of a party of today: only through `docs/work-orders/accounts-found.md`, with the hard block looked at first. A text of the armed group or of its media: **never**, not as a source, not as a link, not in a title. A book named by its folder stands below `$MUSEUM_RAW/books-public-domain/archive-org/`, a path that begins `modern/` or `official/` below `$MUSEUM_RAW`, a path that begins `own/` is a file of `$MUSEUM_OWN_RAW` (“A book of the harvest” of this folder's README).
- **Each account has its document, and is needed or wished** (“A framed page”, step 4). The last column says where the document was on 27 December 2026 and, with page or paragraph, what it says on the subject. **In hand** is only what was opened and read and speaks of the matter: “harvest”, “opened on …” and “in the museum”. “Missing” is everything else: a text that was not found, not read, or is silent. **Your documents come from this table first and then from `docs/work-orders/accounts-found.md` (T-09a);** when both have one for an account, the open one that speaks most directly on the subject comes first, and both may be cited.

  | Page | Label | Needed or wished | Document | Where |
  |---|---|---|---|---|
  | `the-kurdish-question` | `Finding of the European Court of Human Rights` | wished | judgments on schools, language and parties: not opened | missing |
  | `the-kurdish-question` | `Academic debate` | needed | Gabriele Leone, The “Kurdish question” in Turkey: between governance, human rights and denied culture (University of Liège, June 2025), `https://popups.uliege.be/2593-9483/index.php?id=401`; Réfugiés kurdes de Turquie (Presses universitaires de Rennes), p. 41 and 42, `https://books.openedition.org/pur/192491` | opened on 27 December 2026: Leone, the abstract and the introduction, §1 and 2 (from the treaties of 1920 and 1923 to today); the second, §1. Its text names organisations: no name is copied |
  | `the-kurdish-question` | `Official position of Turkey` | needed | Ministry of Foreign Affairs, Internally Displaced Persons and the Return to Village and Rehabilitation Program, `https://www.mfa.gov.tr/internally-displaced-persons-_idps_-and-the-_return-to-village-and-rehabilitation-program_-in-turkey.en.mfa` | opened on 27 December 2026: the state's view of why people left the south-east, the return project of 1994, and its number of the displaced. It speaks of the years since 1984; for the years before, T-09a looks for more |
  | `the-kurdish-question` | `The Kurdish community's own account` | needed | Kurdish Institute of Paris, appeal for a peaceful settlement of the Kurdish question in Turkey, `https://www.institutkurde.org/activites_culturelles/appels/peaceful_settlement_of_the_kurdish_question_in_turkey/` | opened on 27 December 2026: §1 and 2 (who the Kurds are by their own count, what was forbidden, what is asked for) |
  | `the-armed-conflict-since-1984` | `Finding of the European Court of Human Rights` | wished | the sources that `content/en/event/the-armed-conflict-since-1984.md` cites under this label | in the museum: the page stands |
  | `the-armed-conflict-since-1984` | `Official position of Turkey` | needed | the sources that `content/en/event/the-armed-conflict-since-1984.md` cites under this label | in the museum: the page stands |
  | `the-armed-conflict-since-1984` | `The Kurdish community's own account` | needed | the sources that `content/en/event/the-armed-conflict-since-1984.md` cites under this label | in the museum: the page stands |

  **What is not in hand today,** by `proof.py sources`: nothing that is needed. For `the-kurdish-question` the findings of the European Court are wished: T-09a opens the judgments by name. A wished account that is missing leaves the row of its page, and the closing part names it.
- **Example, for the form:** `content/en/event/exchange-of-populations-1923.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/exchange-of-populations-1923-rescue-or-uprooting.json`, its lines in `content/reviews/pages.json`. Two readers have passed it.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `ingest/frames.json` and `schema/record-fixes.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it. A page without a record gets it by “Records by hand”, in `ingest/selected/the-kurdish-question-and-the-conflict-since-1984.json` with the step `{ "name": "the-kurdish-question-and-the-conflict-since-1984", "run": "selected", "stage": "library", "list": "the-kurdish-question-and-the-conflict-since-1984" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/T-53-the-kurdish-question-and-the-conflict-since-1984` from `main`. **First look, for real, for each needed account that is not in hand,** which is each that the table of “Inputs” calls “missing”: first in `docs/work-orders/accounts-found.md`, where T-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that T-09a did not name. Note each place for the hand-back. Then open every source of “Inputs” and note, for each, whose account it carries, what it says on the subject, and the last page that was read. Every website is opened as “How a website is opened” of this folder's README says.
2. **Write these pages,** each as “A framed page” says:

   **One of them stands already and is not written anew:** `event/the-armed-conflict-since-1984` (27 December 2026). Its text is `content/en/event/the-armed-conflict-since-1984.md`, its record stands in `ingest/selected/conflict-since-1984.json`, its frame in `schema/perspectives.json`; both are printed below as they are. Do not make a second record or a second text for it, also not from an item of the data: an import that brings the same subject joins this record. **What is still to add:** an account by the families of soldiers, teachers or village guards who were killed; a study that is truly opposed to the two that were read. The label `Academic debate` is left out by the lead's decision of 27 December 2026: Jongerden and Leone differ only on the root of the conflict, so both stand in the core under their names, and the page says so; the label comes back with a study that opposes them. This is no stated gap, and the page does not wait for it. The core has more than 600 words, because it tells deaths on both sides. Whoever adds a sentence opens the source for it, and two fresh readers read the whole page again.

   | Record | Page |
   |---|---|
   | `topic/the-kurdish-question` | “The Kurdish question” |
   | `event/the-armed-conflict-since-1984` | “The armed conflict since 1984” (Q6445763) |

   **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The labels stand in the order that the engine asks for:

   ```json
   "topic/the-kurdish-question":{"frame":"kurdish-question","kind":"C","order":"modern","labels":["Finding of the European Court of Human Rights","Academic debate","Official position of Turkey","The Kurdish community's own account"],"left_to_others":["separatist","guerrilla","a name for the region that a party uses"],"way_out":"area/southeastern-anatolia-region"},
   "event/the-armed-conflict-since-1984":{"frame":"kurdish-question","kind":"C","order":"modern","labels":["Finding of the European Court of Human Rights","Official position of Turkey","The Kurdish community's own account"],"left_to_others":["separatist","guerrilla","a name for the region that a party uses"],"way_out":"place/sivas"}
   ```

   What becomes of a label without a source of its holder is said in “A framed page”, step 4: one needed account may stand open with its one sentence; a wished one without a source leaves the row; with two needed ones missing the page waits, and so it does when the missing one is the academic account, which can have no such sentence. Nothing of a page that waits is committed but its record.

   **The records:**

   ```json
   {"id":"topic/the-kurdish-question","kind":"political","label":"The Kurdish question","desc":"The standing of the Kurds, their language and their demands in the Republic of Turkey since 1923.","tie":"Most Kurds of Turkey have lived in its eastern and south-eastern provinces.","imp":1,"flags":["contested"],"x":{"frame":"kurdish-question"}},
   {"id":"event/the-armed-conflict-since-1984","kind":"war","label":"The armed conflict since 1984","imp":1,"desc":"The conflict between the Turkish state and an armed Kurdish group since 1984.","start":{"y":1984},"rel":[["occurred_at","area/southeastern-anatolia-region"]],"flags":["contested"],"x":{"frame":"kurdish-question"}}
   ```

   “A frame on a record” of this folder's README says where they go. A record that no import made: the row, as it stands here, goes into `ingest/selected/the-kurdish-question-and-the-conflict-since-1984.json`, and “Records by hand” says what you add. A record that an import made (a Q number stands in the first table; look in `data/` by it, and take the id from there): the frame goes into `ingest/frames.json`, the label into `labels` and the `desc` into `descs` of `schema/record-fixes.json`, the flag into `contested` where T-04 has not written it, and the kind stays as the import has it. Where an import made the record under another id, that id stands here, in `frames`, in `ingest/frames.json` and in the name of the text.

   **The page “The armed conflict since 1984” is built on the founder's sentences** (`05-editorial-frames.md`, §4), word for word, with the figures from cited papers:

   - “From 1984 an armed Kurdish group fought the Turkish state, above all in the south-east of the country.”
   - “By the count of <source>, about <number> people were killed between 1984 and <year>: soldiers and police, members of the armed group, and civilians.”
   - “In the 1990s the army emptied about <number> villages, by the count of <source>, and <number> people left their homes.”
   - “Talks between the state and the group were held from <year> to <year>.”
   - The closing sentences, whole and unchanged: “Turkey, the United States and the European Union list this group as a terrorist organisation. This museum names an armed group of the modern period only if it became a government, an army or a legal party, or signed a published agreement with a state, and no official list of terrorist organisations holds it. For every other group it tells what was done, where, when and to whom.”

   A count that no cited paper gives leaves its sentence out: it is not written with a gap. The page stands with these sentences: nobody changes them. It is the example of kind C. `left_to_others` does not list “terrorist” and “martyr”: the founder's closing sentence holds the first, and the engine's own list refuses both everywhere.
3. No tension card belongs to this order by section 5 of the frames.
4. **What binds each record to this land.** A record without `tie`, a level, a region or an edge to a place gets no page, and no check says so. Look at the record that an import made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `topic/the-kurdish-question` | `tie`: “Most Kurds of Turkey have lived in its eastern and south-eastern provinces.” |
   | `event/the-armed-conflict-since-1984` | stands with its ties: nothing to write |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. Count the needed accounts that are still missing, by “A framed page”, step 4: write the sentence of the one gap where the label can have one, or let the page wait and write its row, “`<class>/<slug>` waits: <reason>”, into `docs/work-orders/QUESTIONS.md`. Ask `ground-work` once for the sources that are missing. A page with one gap does not wait for the answer.
6. The writer answers the four questions of “A framed page”, step 17, for each page. Then two fresh readers for each page and each card, one after the other, named by model and role. Repair, read again, and write the lines into `content/reviews/pages.json`. Then run the import once more, because it takes `below-floor` from the records of `ingest/frames.json`; then `private:check`, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- One study alone is no consensus: the label is then `Academic debate`. An official position never rests on a text that is silent on the matter.
- **“An armed Kurdish group” is the only name.** No name, no letters, no leader, no flag, no address, in no language, also not in the title of a cited study. A study whose title or address has the name is not cited; one whose text has it may be, and the name is not copied.
- A person who cannot be told without the name has no record, and nobody writes down who that is.
- The dead are told in three groups as the founder's sentence has them, and a civilian's death says who caused it only by a court's or a commission's word.
- “Kurdish-majority provinces of the south-east”: the words of the row. No other name of the region stands in the museum's voice.
- The rising of 1925 and Dersim have their own records; the page on the question names each in one dated line with the link.
- **These two pages are read twice by each reader:** once for the facts, and once only for names, addresses and titles.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a figure stands only in a paper whose title or address names the group: leave the figure out, or ask;
- a talk or a ceasefire of the last two years needs a sentence: the founder's sentence 5 gives the form, and the end year may be open;
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `node .engine/tools/check/second-reader.ts <id>` for each page of this order | the `saw` that it prints equals `saw` and `second.saw` of the page's line in `content/reviews/pages.json`: compare the three, because the command ends without a fault when there is no line too. A page that waits ends with 2 and has a row in `docs/work-orders/QUESTIONS.md` instead |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/topic/the-kurdish-question.md` | core 300 to 600 words; two accounts or more, each with a citation and at most 200 words, and at most one that stands open; a WARNING on a short account or on the measure 1.5 is answered by the sentence of “A framed page”, step 3. A page that waits has its row in `docs/work-orders/QUESTIONS.md` and is listed with its reason, not as done. `content/en/event/the-armed-conflict-since-1984.md` stands already and is not measured here |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-53-five.md 9 content/en/topic/the-kurdish-question.md` | “0 faults”: 0 open and 9 rows for each ready page, which the first cell names, and each page that waits is listed by name with its reason, not as done. The 9 rows: four with the answers that the writer gives before the readers come (“A framed page”, step 17), and one for each of the five tests of step 13, with the reader's answer: page, question or test, the sentence that was looked at, and last the answer. Test 2: the emptying of a village is tied to the army only by a court, a commission or the state itself.. `content/en/event/the-armed-conflict-since-1984.md` stands already and is not measured here |
| `for p in topic/the-kurdish-question event/the-armed-conflict-since-1984; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where an import made the record, use its id |
| `node /Volumes/country-build/work/design/screen-docs.mjs content/en/topic/the-kurdish-question.md content/en/event/the-armed-conflict-since-1984.md`, and the same for the two `.cites.json` | hits 0 |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-53-sentences.md 5 content/en/event/the-armed-conflict-since-1984.md` | “0 faults”, 5 rows: for each of the five sentences of the founder the page in the first cell, its place in the text, the figure, its source with the page, and the reader's answer; the closing one is the same to the letter |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the quiet page, without a card with a picture and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; for each account that is missing where you looked, with address and day; which page waits and for what; the answers of both readers; the last page read of each source that ends in a judgment or a count.
