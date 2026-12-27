# T-54 · The army and the government, 1960 to 1980; Maraş 1978, Çorum 1980, Sivas 1993

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09; T-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/frames.json`, `schema/record-fixes.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus; reader A Sonnet, reader B Opus |
| Size | 4 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Four pages tell when the army put aside or forced out a government, and three times when Alevis and others were attacked and killed in their own towns: by judgments, the papers of the Assembly and counts, and in the words of the Alevis.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.15; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “The coups of 1960, 1971 and 1980; Maraş 1978, Çorum 1980, Sivas 1993”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Court judgments; parliamentary reports; counts.
   - Perspectives, in this order: Academic consensus; Official position of Turkey; Alevi account where Alevis were the victims.
   - The museum's own words: killed, burned, arrested, tried, executed.
   - Left to those who use them: "martyr"; "anarchist"; "revolution".

- **Sources, by whose account they carry:** **The core:** the constitutions of 1961 and 1982 with what they say of 27 May and 12 September, `modern/law/`; the American papers of 1960, `modern/frus/volumes/`; the minutes and reports of the Assembly. **Turkey:** the minister of the interior on 26 December 1978: **yes** for Maraş; the report of the Assembly's commission of inquiry on Sivas, S. Sayısı 369: **yes** for Sivas, once its conclusions are read; the motion of 26 members on Çorum of 2010: **no**, the words of members of the opposition, not of the state. **Own accounts, yes and no:** İsmail Hardal of Çorum and Elif Dumanlı on Sivas: **yes**; the Alevi Bektaşi Federation: **yes**. A book named by its folder stands below `$MUSEUM_RAW/books-public-domain/archive-org/`, a path that begins `modern/` or `official/` below `$MUSEUM_RAW`, a path that begins `own/` is a file of `$MUSEUM_OWN_RAW` (“A book of the harvest” of this folder's README).
- **Each account has its document, and is needed or wished** (“A framed page”, step 4). The last column says where the document was on 27 December 2026 and, with page or paragraph, what it says on the subject. **In hand** is only what was opened and read and speaks of the matter: “harvest”, “opened on …” and “in the museum”. “Missing” is everything else: a text that was not found, not read, or is silent. **Your documents come from this table first and then from `docs/work-orders/accounts-found.md` (T-09a);** when both have one for an account, the open one that speaks most directly on the subject comes first, and both may be cited.

  | Page | Label | Needed or wished | Document | Where |
  |---|---|---|---|---|
  | `the-army-and-the-government-1960-to-1980` | `Academic debate` | needed | Unfinished Mourning, Religions 17/8 (MDPI), article 897, `https://www.mdpi.com/2077-1444/17/8/897`; Réfugiés kurdes de Turquie, `https://books.openedition.org/pur/192491` | opened on 27 December 2026: the first, §1 (1980 and what followed for the Alevis); the second, §1 (flight after 1980). Neither tells 1960 or 1971: look for a study that does |
  | `the-army-and-the-government-1960-to-1980` | `Official position of Turkey` | needed | Constitution of 1982, as the Resmî Gazete printed it on 9 November 1982, no. 17863, `modern/law/`: its preamble as it stood then on 12 September | missing: the file is in the harvest, and nobody has read the preamble of that day yet. Read it first; if it speaks of the taking of power, it is in hand |
  | `the-army-and-the-government-1960-to-1980` | `The Alevi community's own account` | wished | Alevi Bektaşi Federasyonu, statement of 12 September 2024, `https://pirha.org/haber/alevi-bektasi-federasyonu-12-eylul-darbecileri-yargilansin-halktan-ozur-dilensin-443945` | opened on 27 December 2026: the federation on what 12 September 1980 did to the Alevis, and its demand for an apology |
  | `maras-1978` | `Academic debate` | needed | Unfinished Mourning, Religions 17/8, article 897, as above | opened on 27 December 2026: §1 (Maraş among the killings of Alevis that are mourned together) |
  | `maras-1978` | `Official position of Turkey` | needed | İrfan Özaydınlı, minister of the interior, before the joint sitting of the Assembly, 26 December 1978, `https://www5.tbmm.gov.tr/tutanaklar/TUTANAK/TBMM/t18/c018/tbmm18018004.pdf#page=5` | opened on 27 December 2026: printed p. 41 and 42 (the cinema on 19 December; two teachers shot; the attacks of 23 December on the quarter of Yörükselim and on Alevis; 97 dead by that day) |
  | `maras-1978` | `The Alevi community's own account` | needed | Alevi Bektaşi Federasyonu, statement of 12 September 2024, as above, only if its passage on Maraş is long enough to be an account; it was read for 1980 | missing |
  | `corum-1980` | `Academic debate` | needed | Unfinished Mourning, Religions 17/8, article 897, as above | opened on 27 December 2026: §1 (Çorum among them) |
  | `corum-1980` | `Official position of Turkey` | needed | none known: the motion 10/807 of 2 July 2010 is the word of 26 members, `https://www5.tbmm.gov.tr/tutanaklar/TUTANAK/TBMM/d23/c074/tbmm23074128.pdf#page=37` | missing |
  | `corum-1980` | `The Alevi community's own account` | needed | İsmail Hardal, PİRHA, 19 June 2019, `https://pirha.org/haber/taniklar-corum-katliami-nda-yasananlari-anlatiyor-1-video-176692` | opened on 27 December 2026: what he lived through in the summer of 1980. The text tells injuries: none of them is quoted |
  | `sivas-1993` | `Academic debate` | needed | Unfinished Mourning, Religions 17/8, article 897, as above | opened on 27 December 2026: §1 (Sivas and its memory) |
  | `sivas-1993` | `Official position of Turkey` | needed | Report of the Assembly's commission of inquiry on the events of Sivas, S. Sayısı 369, in the minutes of 16 November 1993, `https://www5.tbmm.gov.tr/tutanaklar/TUTANAK/TBMM/d19/c043/tbmm19043028.pdf#page=258` | opened on 27 December 2026: printed p. 6 and following, p. 9 (the course of 2 July 1993, hour by hour). Its conclusions were not read: read them first |
  | `sivas-1993` | `The Alevi community's own account` | needed | Elif Dumanlı, bianet, 2 July 2010, `https://bianet.org/haber/madimak-muze-olursa-neden-oldukleri-anlatilmali-123122` | opened on 27 December 2026: a survivor on the hotel and on what a museum there would have to tell |

  **What is not in hand today,** by `proof.py sources`: **One gap:** `the-army-and-the-government-1960-to-1980`: `Official position of Turkey`, until the preamble is read. **One gap:** `maras-1978`: the Alevi account. Look at: PİRHA's talks with witnesses, as on Çorum. **One gap:** `corum-1980`: `Official position of Turkey`. Look at: the sittings of the Assembly of July 1980, the judgment of the military court at Erzincan. The leads of `docs/work-orders/T-09a-open-sources-for-the-framed-pages.md`, step 2, name papers of the Assembly on all four. A wished account that is missing leaves the row of its page, and the closing part names it.
- **Example, for the form:** `content/en/event/exchange-of-populations-1923.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/exchange-of-populations-1923-rescue-or-uprooting.json`, its lines in `content/reviews/pages.json`. Two readers have passed it.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `ingest/frames.json` and `schema/record-fixes.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it. A page without a record gets it by “Records by hand”, in `ingest/selected/the-army-and-the-government-maras-corum-sivas.json` with the step `{ "name": "the-army-and-the-government-maras-corum-sivas", "run": "selected", "stage": "library", "list": "the-army-and-the-government-maras-corum-sivas" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/T-54-the-army-and-the-government-maras-corum-sivas` from `main`. **First look, for real, for each needed account that is not in hand,** which is each that the table of “Inputs” calls “missing”: first in `docs/work-orders/accounts-found.md`, where T-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that T-09a did not name. Note each place for the hand-back. Then open every source of “Inputs” and note, for each, whose account it carries, what it says on the subject, and the last page that was read. Every website is opened as “How a website is opened” of this folder's README says.
2. **Write these pages,** each as “A framed page” says:

   | Record | Page |
   |---|---|
   | `topic/the-army-and-the-government-1960-to-1980` | “The army and the government, 1960, 1971 and 1980” (for the days: Q1859259, Q931943, Q1758028) |
   | `event/maras-1978` | “Kahramanmaraş, December 1978” (Q2096206) |
   | `event/corum-1980` | “Çorum, summer 1980” (Q1142820) |
   | `event/sivas-1993` | “Sivas, 2 July 1993” (Q897808) |

   **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The labels stand in the order that the engine asks for:

   ```json
   "topic/the-army-and-the-government-1960-to-1980":{"frame":"coups-and-attacks-on-alevis","kind":"A","order":"modern","labels":["Academic debate","Official position of Turkey","The Alevi community's own account"],"left_to_others":["anarchist"],"way_out":"place/ankara"},
   "event/maras-1978":{"frame":"coups-and-attacks-on-alevis","kind":"A","order":"modern","labels":["Academic debate","Official position of Turkey","The Alevi community's own account"],"left_to_others":["anarchist"],"way_out":"place/kahramanmaras"},
   "event/corum-1980":{"frame":"coups-and-attacks-on-alevis","kind":"A","order":"modern","labels":["Academic debate","Official position of Turkey","The Alevi community's own account"],"left_to_others":["anarchist"],"way_out":"place/corum"},
   "event/sivas-1993":{"frame":"coups-and-attacks-on-alevis","kind":"A","order":"modern","labels":["Academic debate","Official position of Turkey","The Alevi community's own account"],"left_to_others":["anarchist"],"way_out":"place/sivas"}
   ```

   What becomes of a label without a source of its holder is said in “A framed page”, step 4: one needed account may stand open with its one sentence; a wished one without a source leaves the row; with two needed ones missing the page waits, and so it does when the missing one is the academic account, which can have no such sentence. Nothing of a page that waits is committed but its record.

   **The records:**

   ```json
   {"id":"topic/the-army-and-the-government-1960-to-1980","kind":"political","label":"The army and the government, 1960, 1971 and 1980","desc":"Three times when the army took power in Turkey or forced a government to resign.","tie":"The army took power in Turkey in 1960 and in 1980, and forced the government to resign in 1971.","imp":2,"flags":["contested"],"x":{"frame":"coups-and-attacks-on-alevis"}},
   {"id":"event/maras-1978","kind":"event","label":"Kahramanmaraş, December 1978","desc":"The killing of more than a hundred people, most of them Alevis, in December 1978.","imp":2,"flags":["contested"],"x":{"frame":"coups-and-attacks-on-alevis"}},
   {"id":"event/corum-1980","kind":"event","label":"Çorum, summer 1980","desc":"The attacks on the Alevis of Çorum between May and July 1980.","imp":2,"flags":["contested"],"x":{"frame":"coups-and-attacks-on-alevis"}},
   {"id":"event/sivas-1993","kind":"event","label":"Sivas, 2 July 1993","desc":"The burning of the Madımak hotel during a festival for Pir Sultan Abdal.","imp":2,"flags":["contested"],"x":{"frame":"coups-and-attacks-on-alevis"}}
   ```

   “A frame on a record” of this folder's README says where they go. A record that no import made: the row, as it stands here, goes into `ingest/selected/the-army-and-the-government-maras-corum-sivas.json`, and “Records by hand” says what you add. A record that an import made (a Q number stands in the first table; look in `data/` by it, and take the id from there): the frame goes into `ingest/frames.json`, the label into `labels` and the `desc` into `descs` of `schema/record-fixes.json`, the flag into `contested` where T-04 has not written it, and the kind stays as the import has it. **By the types of 27 December 2026 no import makes a record of Q1859259, Q2096206, Q1142820 and Q897808 (the type of the last three is skipped):** their rows by hand, as printed here, are the records, with the years of step 4, and nothing about them goes into `schema/record-fixes.json`, where a row that finds nothing stops the run. Where an import made the record under another id, that id stands here, in `frames`, in `ingest/frames.json` and in the name of the text.

   The label and the `desc` of a record hold no number that its source does not give: “more than a hundred” on Maraş stands only when a cited count says so. `left_to_others` does not repeat “martyr” and “revolution”, which the engine's own list refuses everywhere. Write the page on Sivas first.
3. No tension card belongs to this order by section 5 of the frames.
4. **What binds each record to this land.** A record without `tie`, a level, a region or an edge to a place gets no page, and no check says so. Look at the record that an import made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `topic/the-army-and-the-government-1960-to-1980` | `tie`: “The army took power in Turkey in 1960 and in 1980, and forced the government to resign in 1971.” |
   | `event/maras-1978` | `start` 1978, `["occurred_at","place/kahramanmaras"]` |
   | `event/corum-1980` | `start` 1980, `["occurred_at","place/corum"]` |
   | `event/sivas-1993` | `start` 1993, `["occurred_at","place/sivas"]` |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. Count the needed accounts that are still missing, by “A framed page”, step 4: write the sentence of the one gap where the label can have one, or let the page wait and write its row, “`<class>/<slug>` waits: <reason>”, into `docs/work-orders/QUESTIONS.md`. Ask `ground-work` once for the sources that are missing. A page with one gap does not wait for the answer.
6. The writer answers the four questions of “A framed page”, step 17, for each page. Then two fresh readers for each page and each card, one after the other, named by model and role. Repair, read again, and write the lines into `content/reviews/pages.json`. Then run the import once more, because it takes `below-floor` from the records of `ingest/frames.json`; then `private:check`, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- One study alone is no consensus: the label is then `Academic debate`. An official position never rests on a text that is silent on the matter.
- The engine refuses “coup” in the museum's voice (`schema/own-voice.json` of the engine). The museum says who did what: “the army took power”, “the army forced the government to resign”. The word stands inside an account, with its user.
- Killed, burned, arrested, tried, executed: the verbs of the row.
- The attempt of July 2016 is no subject of the row and gets no page: one dated line on the level “The Republic”, if an official count is cited, in the words “part of the army tried to take power”, and nobody is named as its author except as an account says so.
- The dead of Sivas are named only if the page of their families or of the federation names them; the injuries are never described.
- Attackers are told as the court or the report calls them. No party or movement of today is charged by the museum.
- A page on an Alevi victim names other victims too, Sunnis and passers-by, where the count does.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a judgment names the guilty by an organisation that the hard block covers;
- the counts of the dead of Maraş differ between the state and the federation by more than half;
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `node .engine/tools/check/second-reader.ts <id>` for each page of this order | the `saw` that it prints equals `saw` and `second.saw` of the page's line in `content/reviews/pages.json`: compare the three, because the command ends without a fault when there is no line too. A page that waits ends with 2 and has a row in `docs/work-orders/QUESTIONS.md` instead |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/topic/the-army-and-the-government-1960-to-1980.md content/en/event/maras-1978.md content/en/event/corum-1980.md content/en/event/sivas-1993.md` | core 300 to 600 words; two accounts or more, each with a citation and at most 200 words, and at most one that stands open; a WARNING on a short account or on the measure 1.5 is answered by the sentence of “A framed page”, step 3. A page that waits has its row in `docs/work-orders/QUESTIONS.md` and is listed with its reason, not as done |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-54-five.md 9 content/en/topic/the-army-and-the-government-1960-to-1980.md content/en/event/maras-1978.md content/en/event/corum-1980.md content/en/event/sivas-1993.md` | “0 faults”: 0 open and 9 rows for each ready page, which the first cell names, and each page that waits is listed by name with its reason, not as done. The 9 rows: four with the answers that the writer gives before the readers come (“A framed page”, step 17), and one for each of the five tests of step 13, with the reader's answer: page, question or test, the sentence that was looked at, and last the answer. Test 2: the bomb in the cinema of 19 December 1978 is tied to the attacks of 23 December only by the minister, and the sentence says so. |
| `for p in topic/the-army-and-the-government-1960-to-1980 event/maras-1978 event/corum-1980 event/sivas-1993; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where an import made the record, use its id |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the quiet page, without a card with a picture and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; for each account that is missing where you looked, with address and day; which page waits and for what; the answers of both readers; the last page read of each source that ends in a judgment or a count.
