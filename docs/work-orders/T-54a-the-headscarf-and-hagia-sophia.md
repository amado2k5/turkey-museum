# T-54a · The headscarf, and Hagia Sophia after 1453: two pages under their frames

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09; T-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/frames.json`, `schema/record-fixes.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus; reader A Sonnet, reader B Opus |
| Size | 2 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Who was kept out of universities and offices for a headscarf, by which rules and until when, and how Hagia Sophia became a mosque, a museum and a mosque again, are told by laws, judgments and dates, with the voices of the women, of scholars, of states and of the Greek Orthodox beside them.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.15; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “The headscarf at universities and in public offices”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Laws and decisions of courts with their numbers and days; counts of women kept out, each with who counted.
   - Perspectives, in this order: Finding of the European Court of Human Rights; Academic debate; Official position of Turkey, by year; the account of the women who wore it.
   - The museum's own words: banned, kept out, permitted.
   - Left to those who use them: "reaction"; "symbol of a party".

2. **The row “Hagia Sophia after 1453”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: The decrees of 1934 and 2020, the judgment of the Council of State, the building's own dates.
   - Perspectives, in this order: Finding of UNESCO; Academic debate; Official position of Turkey; Official position of Greece; Greek Orthodox account.
   - The museum's own words: became a mosque, became a museum, was opened for prayer.
   - Left to those who use them: "reconquest"; "the sword's right"; "theft".

- **Sources, by whose account they carry:** **The headscarf, the core:** the constitution of 1982, `modern/law/`; the decisions of the Constitutional Court of 1989 and 2008 and the judgment Leyla Şahin v. Turkey of 2005, by number; the rules that ended the ban in universities and offices. **Hagia Sophia, the core:** the building's own dates from T-19; the decree of 24 November 1934; the judgment of the Council of State and the decree of 10 July 2020, by number and day. **Own accounts, yes and no:** a woman who was kept from a university, or an association of such women: **yes**; the patriarchate at Istanbul: **yes** for the Greek Orthodox; a newspaper that reports what either thinks: **no**. A book named by its folder stands below `$MUSEUM_RAW/books-public-domain/archive-org/`, a path that begins `modern/` or `official/` below `$MUSEUM_RAW`, a path that begins `own/` is a file of `$MUSEUM_OWN_RAW` (“A book of the harvest” of this folder's README).
- **Each account has its document, and is needed or wished** (“A framed page”, step 4). The last column says where the document was on 27 December 2026 and, with page or paragraph, what it says on the subject. **In hand** is only what was opened and read and speaks of the matter: “harvest”, “opened on …” and “in the museum”. “Missing” is everything else: a text that was not found, not read, or is silent. **Your documents come from this table first and then from `docs/work-orders/accounts-found.md` (T-09a);** when both have one for an account, the open one that speaks most directly on the subject comes first, and both may be cited.

  | Page | Label | Needed or wished | Document | Where |
  |---|---|---|---|---|
  | `the-headscarf` | `Finding of the European Court of Human Rights` | wished | Leyla Şahin v. Turkey, 10 November 2005: not opened | missing |
  | `the-headscarf` | `Academic debate` | needed | none known: the study that was opened (Nalbant, `https://books.openedition.org/pus/8955`) is silent on it | missing |
  | `the-headscarf` | `Official position of Turkey` | needed | none known. The report of Human Rights Watch of 5 June 2008 on the ruling of the Constitutional Court, `https://www.hrw.org/news/2008/06/05/turkey-constitutional-court-ruling-upholds-headscarf-ban`, was read; it is the word of an outside body and stands in the core | missing |
  | `the-headscarf` | `The excluded women's own account` | needed | none known | missing |
  | `hagia-sophia-after-1453` | `Finding of UNESCO` | wished | the words of UNESCO of July 2020 on the change, and the decision of the World Heritage Committee of 2021: not opened. `whc.unesco.org` is closed to programs and may be read in Chrome | missing |
  | `hagia-sophia-after-1453` | `Academic debate` | needed | none known on 1934 and 2020 | missing |
  | `hagia-sophia-after-1453` | `Official position of Turkey` | needed | Ministry of Foreign Affairs, answer QA-68 of 25 July 2020 on the opening of Hagia Sophia for prayer, `https://www.mfa.gov.tr/sc_-68_-ayasofya-i-kebir-camii-i-serifi-nin-ibadete-acilmasina-yunanistan-da-gosterilen-tepkiler-hk-sc.en.mfa` | opened on 27 December 2026: the opening of 24 July 2020 and the answer to Greece |
  | `hagia-sophia-after-1453` | `Official position of Greece` | wished | none known: the answer QA-68 of Turkey says that Greece protested, and a report is no statement. `www.mfa.gr` answers no automated reader; a statement of the prime minister or of the ministry of culture of July 2020 is looked for in Chrome | missing |
  | `hagia-sophia-after-1453` | `The Greek Orthodox (Rum) community's own account` | needed | none known: the host of the patriarchate at Istanbul gave no answer | missing |

  **What is not in hand today,** by `proof.py sources`: **Both pages wait, for documents alone.** `the-headscarf`: nothing that is needed is in hand. `hagia-sophia-after-1453`: without the academic view and without the Greek Orthodox account. T-09a looks for all of them, and step 1 looks again; a page is written when the rule of “A framed page”, step 4, lets it: `the-headscarf` needs its academic account, `hagia-sophia-after-1453` its academic and its Greek Orthodox one, because these can have no stated gap; and at most one other needed account is missing, with two that have a source. A wished account that is missing leaves the row of its page, and the closing part names it.
- **Example, for the form:** `content/en/event/exchange-of-populations-1923.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/exchange-of-populations-1923-rescue-or-uprooting.json`, its lines in `content/reviews/pages.json`. Two readers have passed it.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `ingest/frames.json` and `schema/record-fixes.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it. A page without a record gets it by “Records by hand”, in `ingest/selected/the-headscarf-and-hagia-sophia.json` with the step `{ "name": "the-headscarf-and-hagia-sophia", "run": "selected", "stage": "library", "list": "the-headscarf-and-hagia-sophia" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/T-54a-the-headscarf-and-hagia-sophia` from `main`. **First look, for real, for each needed account that is not in hand,** which is each that the table of “Inputs” calls “missing”: first in `docs/work-orders/accounts-found.md`, where T-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that T-09a did not name. Note each place for the hand-back. Then open every source of “Inputs” and note, for each, whose account it carries, what it says on the subject, and the last page that was read. Every website is opened as “How a website is opened” of this folder's README says.
2. **Write these pages,** each as “A framed page” says:

   | Record | Page |
   |---|---|
   | `topic/the-headscarf` | “The headscarf at universities and in offices” (Q4822567) |
   | `topic/hagia-sophia-after-1453` | “Hagia Sophia: church, mosque, museum, mosque” (for the building: Q12506) |

   **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The labels stand in the order that the engine asks for:

   ```json
   "topic/the-headscarf":{"frame":"headscarf","kind":"A","order":"modern","labels":["Finding of the European Court of Human Rights","Academic debate","Official position of Turkey","The excluded women's own account"],"left_to_others":["reaction","symbol of a party"],"way_out":"period/republic"},
   "topic/hagia-sophia-after-1453":{"frame":"hagia-sophia","kind":"A","order":"modern","labels":["Finding of UNESCO","Academic debate","Official position of Turkey","Official position of Greece","The Greek Orthodox (Rum) community's own account"],"left_to_others":["reconquest","the sword's right","theft"],"way_out":"monument/hagia-sophia"}
   ```

   What becomes of a label without a source of its holder is said in “A framed page”, step 4: one needed account may stand open with its one sentence; a wished one without a source leaves the row; with two needed ones missing the page waits, and so it does when the missing one is the academic account or that of the Greek Orthodox (Rum) community, which can have no such sentence. Nothing of a page that waits is committed but its record.

   **The records:**

   ```json
   {"id":"topic/the-headscarf","kind":"political","label":"The headscarf at universities and in offices","desc":"The ban on the headscarf at universities and in public offices, and its end.","tie":"Turkey banned the headscarf at universities for years, and ended the ban.","imp":2,"flags":["contested"],"x":{"frame":"headscarf"}},
   {"id":"topic/hagia-sophia-after-1453","kind":"political","label":"Hagia Sophia: church, mosque, museum, mosque","desc":"What Hagia Sophia was made in 1453, in 1934 and in 2020, and what is said of it.","tie":"Hagia Sophia in Istanbul became a mosque in 1453, a museum in 1934 and a mosque again in 2020.","imp":2,"flags":["contested"],"x":{"frame":"hagia-sophia"}}
   ```

   “A frame on a record” of this folder's README says where they go. A record that no import made: the row, as it stands here, goes into `ingest/selected/the-headscarf-and-hagia-sophia.json`, and “Records by hand” says what you add. A record that an import made (a Q number stands in the first table; look in `data/` by it, and take the id from there): the frame goes into `ingest/frames.json`, the label into `labels` and the `desc` into `descs` of `schema/record-fixes.json`, the flag into `contested` where T-04 has not written it, and the kind stays as the import has it. **By the types of 27 December 2026 no import makes a record of Q4822567:** its row by hand, as printed here, is the record, and nothing about it goes into `schema/record-fixes.json`, where a row that finds nothing stops the run. Where an import made the record under another id, that id stands here, in `frames`, in `ingest/frames.json` and in the name of the text.
3. No tension card belongs to this order by section 5 of the frames.
4. **What binds each record to this land.** A record without `tie`, a level, a region or an edge to a place gets no page, and no check says so. Look at the record that an import made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `topic/the-headscarf` | `tie`: “Turkey banned the headscarf at universities for years, and ended the ban.” |
   | `topic/hagia-sophia-after-1453` | `tie`: “Hagia Sophia in Istanbul became a mosque in 1453, a museum in 1934 and a mosque again in 2020.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. Count the needed accounts that are still missing, by “A framed page”, step 4: write the sentence of the one gap where the label can have one, or let the page wait and write its row, “`<class>/<slug>` waits: <reason>”, into `docs/work-orders/QUESTIONS.md`. Ask `ground-work` once for the sources that are missing. A page with one gap does not wait for the answer.
6. The writer answers the four questions of “A framed page”, step 17, for each page. Then two fresh readers for each page and each card, one after the other, named by model and role. Repair, read again, and write the lines into `content/reviews/pages.json`. Then run the import once more, because it takes `below-floor` from the records of `ingest/frames.json`; then `private:check`, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- One study alone is no consensus: the label is then `Academic debate`. An official position never rests on a text that is silent on the matter.
- While a page waits, no other page says more of its subject than one dated fact. The account of the building Hagia Sophia (T-19) has one dated line for 1453, one for 1934 and one for 2020.
- Women speak for themselves: those who wore the headscarf and were kept out, and, if a text is found, women who argued for the ban.
- UNESCO's and Greece's words of 2020 are positions with their dates.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a label of the rows has no holder that can be named;
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `node .engine/tools/check/second-reader.ts <id>` for each page of this order | the `saw` that it prints equals `saw` and `second.saw` of the page's line in `content/reviews/pages.json`: compare the three, because the command ends without a fault when there is no line too. A page that waits ends with 2 and has a row in `docs/work-orders/QUESTIONS.md` instead |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/topic/the-headscarf.md content/en/topic/hagia-sophia-after-1453.md` | core 300 to 600 words; two accounts or more, each with a citation and at most 200 words, and at most one that stands open; a WARNING on a short account or on the measure 1.5 is answered by the sentence of “A framed page”, step 3. A page that waits has its row in `docs/work-orders/QUESTIONS.md` and is listed with its reason, not as done |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-54a-five.md 9 content/en/topic/the-headscarf.md content/en/topic/hagia-sophia-after-1453.md` | “0 faults”: 0 open and 9 rows for each ready page, which the first cell names, and each page that waits is listed by name with its reason, not as done. The 9 rows: four with the answers that the writer gives before the readers come (“A framed page”, step 17), and one for each of the five tests of step 13, with the reader's answer: page, question or test, the sentence that was looked at, and last the answer. Test 2: the opening for prayer in 2020 is tied to the judgment of the Council of State by the decree that names it. |
| `for p in topic/the-headscarf topic/hagia-sophia-after-1453; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where an import made the record, use its id |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the quiet page, without a card with a picture and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; for each account that is missing where you looked, with address and day; which page waits and for what; the answers of both readers; the last page read of each source that ends in a judgment or a count.
