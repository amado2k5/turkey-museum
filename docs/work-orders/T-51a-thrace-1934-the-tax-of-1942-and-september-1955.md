# T-51a · Thrace in 1934, the tax of 1942, and 6 and 7 September 1955

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09; T-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/frames.json`, `schema/record-fixes.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus; reader A Sonnet, reader B Opus |
| Size | 3 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Three pages tell how Jews left the towns of Thrace, how a tax was laid by lists, and what was broken in Istanbul in two nights: by laws, minutes and counts, and in the words of Jews, Greeks and Armenians who lived through it.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.15; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “The nights of 6 and 7 September 1955 in Istanbul; the tax of 1942; Thrace in 1934”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Court records; counts of shops, churches and homes damaged; laws.
   - Perspectives, in this order: Academic consensus; Official position of Turkey; Greek Orthodox, Armenian and Jewish accounts.
   - The museum's own words: attacked, destroyed, taxed, left.
   - Left to those who use them: "pogrom" (the page says who uses it).

- **Sources, by whose account they carry:** **The core:** law 4305 of 11 November 1942 and its end; the Assembly's papers on compensation of 1955; the counts that the studies give. **Turkey:** the text of law 4305: **yes** for the tax; the paper of 26 December 1955, S. Sayısı 121: **no** as a position on the nights: it speaks of compensation alone and is silent on who and why, and it stands in the core. **Own accounts, yes and no:** Yusuf Besalel in Şalom, the newspaper of the Jews of Istanbul, and Harun Bozo at Centropa: **yes**; Archbishop Karekin Bekçiyan in Agos: **yes** for the Armenians; Mihail Vasiliadis of the newspaper Apoyevmatini, Nikos Uzunoğlu, and the 32 witnesses of Serdar Korucu: **yes** for the Greek Orthodox; the interviews with scholars in bianet of 2022: **no**, scholars. A book named by its folder stands below `$MUSEUM_RAW/books-public-domain/archive-org/`, a path that begins `modern/` or `official/` below `$MUSEUM_RAW`, a path that begins `own/` is a file of `$MUSEUM_OWN_RAW` (“A book of the harvest” of this folder's README).
- **Each account has its document, and is needed or wished** (“A framed page”, step 4). The last column says where the document was on 27 December 2026 and, with page or paragraph, what it says on the subject. **In hand** is only what was opened and read and speaks of the matter: “harvest”, “opened on …” and “in the museum”. “Missing” is everything else: a text that was not found, not read, or is silent. **Your documents come from this table first and then from `docs/work-orders/accounts-found.md` (T-09a);** when both have one for an account, the open one that speaks most directly on the subject comes first, and both may be cited.

  | Page | Label | Needed or wished | Document | Where |
  |---|---|---|---|---|
  | `thrace-1934` | `Academic debate` | needed | Burak Basaranlar, New Perspectives on Turkey 72 (2025), p. 132 to 150, CC BY 4.0, `https://www.cambridge.org/core/product/12E31803BF9EEC27CD08B0218A73F3C8/core-reader` | opened on 27 December 2026: the introduction (about 3,000 of 13,000 Jews left; it began at Çanakkale at the end of June 1934). The row says consensus; one study is a debate |
  | `thrace-1934` | `Official position of Turkey` | needed | none known: the statements of İnönü and of the ministry of July 1934 were found only as reports of others | missing |
  | `thrace-1934` | `The Jewish community's own account` | needed | Yusuf Besalel, Şalom, 24 September 2014, `https://www.salom.com.tr/arsiv/haber/92462/turkiye-cumhuriyetinde-antisemitizm-2` | opened on 27 December 2026: the section “Trakya Olayları” (the towns, the threats, the flight to Istanbul) |
  | `the-tax-of-1942` | `Academic debate` | needed | Une mémoire pour la Ville (Institut français d'études anatoliennes), chapter 2, `https://books.openedition.org/ifeagd/666`, and its chronology, `https://books.openedition.org/ifeagd/675`; two scholars in bianet, 11 November 2022, `https://bianet.org/haber/eighty-years-after-wealth-tax-memories-are-silenced-269831` | opened on 27 December 2026: chapter 2, §24 to 27; the chronology, p. 52 to 56; bianet (1,229 people sent to labour, 21 died). With a third scholar the label becomes `Academic consensus` |
  | `the-tax-of-1942` | `Official position of Turkey` | needed | Law 4305 on the wealth tax, 11 November 1942, `https://www5.tbmm.gov.tr/tutanaklar/KANUNLAR_KARARLAR/kanuntbmmc024/kanuntbmmc024/kanuntbmmc02404305.pdf#page=1` | opened on 27 December 2026: articles 1 and 2 (who is taxed and why, in the law's words). The clause on labour, p. 3, was not read: read it first |
  | `the-tax-of-1942` | `The Greek Orthodox (Rum) community's own account` | needed | Mihail Vasiliadis, Journo, 2018, `https://journo.com.tr/apoyevmatini-mihail-vasiliadis` | opened on 27 December 2026: he speaks of the tax and of the years after it |
  | `the-tax-of-1942` | `The Armenian community's own account` | needed | Archbishop Karekin Bekçiyan, Agos, 2024, `https://www.agos.com.tr/tr/haber/bekciyan-sirpazan-ile-son-roportaj-varlik-vergisi-ni-ve-6-7-eylul-u-unutamam-31386` | opened on 27 December 2026: he speaks of the tax, which he says he cannot forget |
  | `the-tax-of-1942` | `The Jewish community's own account` | needed | Harun Bozo, Centropa, 2005, `https://www.centropa.org/en/biography/harun-bozo`; Besalel in Şalom, 2014, as above | opened on 27 December 2026: Bozo tells the tax in his family's life; Besalel has a section on it |
  | `6-and-7-september-1955` | `Academic debate` | needed | Une mémoire pour la Ville, chapter 2, `https://books.openedition.org/ifeagd/666`, and its chronology, `https://books.openedition.org/ifeagd/675` | opened on 27 December 2026: §28 to 31 (the two nights, and the leaving that followed) |
  | `6-and-7-september-1955` | `Official position of Turkey` | needed | none known: S. Sayısı 121 of 26 December 1955 was read and speaks of compensation alone, `https://www5.tbmm.gov.tr/tutanaklar/TUTANAK/TBMM/d10/c010/tbmm10010047ss0121.pdf#page=1` | missing |
  | `6-and-7-september-1955` | `The Greek Orthodox (Rum) community's own account` | needed | Serdar Korucu with 32 witnesses, Agos, 5 September 2025, `https://www.agos.com.tr/tr/yazi/o-ni-o-korkuyu-ben-her-eylul-ayinda-yasiyorum-35632`; Nikos Uzunoğlu, Agos, 2015, `https://www.agos.com.tr/tr/haber/istanbulda-rumlarin-varligi-devam-etmeli-12666` | opened on 27 December 2026: the witnesses on the night, the shops and the churches; Uzunoğlu on the Greeks of Istanbul after them |
  | `6-and-7-september-1955` | `The Armenian community's own account` | needed | Archbishop Karekin Bekçiyan, Agos, 2024, as above | opened on 27 December 2026: he speaks of the two nights, which he says he cannot forget |
  | `6-and-7-september-1955` | `The Jewish community's own account` | needed | Harun Bozo, Centropa, 2005, as above; Besalel in Şalom, 2014, as above | opened on 27 December 2026: both on September 1955 |

  **What is not in hand today,** by `proof.py sources`: **One gap:** `thrace-1934`: `Official position of Turkey`. Look at: the minutes of the Assembly of 5 July 1934 (İnönü's speech), row by row in the archive of the Assembly. **One gap:** `6-and-7-september-1955`: `Official position of Turkey`. Look at: the sitting of 12 September 1955 of the Assembly, the judgment of Yassıada of 1961. A wished account that is missing leaves the row of its page, and the closing part names it.
- **Example, for the form:** `content/en/event/exchange-of-populations-1923.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/exchange-of-populations-1923-rescue-or-uprooting.json`, its lines in `content/reviews/pages.json`. Two readers have passed it.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `ingest/frames.json` and `schema/record-fixes.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it. A page without a record gets it by “Records by hand”, in `ingest/selected/thrace-1934-the-tax-of-1942-and-september-1955.json` with the step `{ "name": "thrace-1934-the-tax-of-1942-and-september-1955", "run": "selected", "stage": "library", "list": "thrace-1934-the-tax-of-1942-and-september-1955" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/T-51a-thrace-1934-the-tax-of-1942-and-september-1955` from `main`. **First look, for real, for each needed account that is not in hand,** which is each that the table of “Inputs” calls “missing”: first in `docs/work-orders/accounts-found.md`, where T-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that T-09a did not name. Note each place for the hand-back. Then open every source of “Inputs” and note, for each, whose account it carries, what it says on the subject, and the last page that was read. Every website is opened as “How a website is opened” of this folder's README says.
2. **Write these pages,** each as “A framed page” says:

   | Record | Page |
   |---|---|
   | `event/thrace-1934` | “Thrace, summer 1934” (Q1129968) |
   | `event/the-tax-of-1942` | “The wealth tax of 1942” (Q1384023) |
   | `event/6-and-7-september-1955` | “The nights of 6 and 7 September 1955” (Q934470) |

   **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The labels stand in the order that the engine asks for:

   ```json
   "event/thrace-1934":{"frame":"istanbul-1955","kind":"A","order":"modern","labels":["Academic debate","Official position of Turkey","The Jewish community's own account"],"left_to_others":["pogrom"],"way_out":"place/edirne"},
   "event/the-tax-of-1942":{"frame":"istanbul-1955","kind":"A","order":"modern","labels":["Academic debate","Official position of Turkey","The Greek Orthodox (Rum) community's own account","The Armenian community's own account","The Jewish community's own account"],"left_to_others":["pogrom"],"way_out":"place/istanbul"},
   "event/6-and-7-september-1955":{"frame":"istanbul-1955","kind":"A","order":"modern","labels":["Academic debate","Official position of Turkey","The Greek Orthodox (Rum) community's own account","The Armenian community's own account","The Jewish community's own account"],"left_to_others":["pogrom"],"way_out":"place/istanbul"}
   ```

   What becomes of a label without a source of its holder is said in “A framed page”, step 4: one needed account may stand open with its one sentence; a wished one without a source leaves the row; with two needed ones missing the page waits, and so it does when the missing one is the academic account or that of the Greek Orthodox (Rum) community, which can have no such sentence. Nothing of a page that waits is committed but its record.

   **The records:**

   ```json
   {"id":"event/thrace-1934","kind":"event","label":"Thrace, summer 1934","desc":"Attacks and threats against the Jews of Thrace, and their leaving, in June and July 1934.","imp":2,"flags":["contested"],"x":{"frame":"istanbul-1955"}},
   {"id":"event/the-tax-of-1942","kind":"law","label":"The wealth tax of 1942","desc":"The tax of 11 November 1942, and the men who were sent to labour when they could not pay.","imp":2,"flags":["contested"],"x":{"frame":"istanbul-1955"}},
   {"id":"event/6-and-7-september-1955","kind":"event","label":"The nights of 6 and 7 September 1955","desc":"The attacks on the shops, homes and churches of the Greeks and others of Istanbul.","imp":2,"flags":["contested"],"x":{"frame":"istanbul-1955"}}
   ```

   “A frame on a record” of this folder's README says where they go. A record that no import made: the row, as it stands here, goes into `ingest/selected/thrace-1934-the-tax-of-1942-and-september-1955.json`, and “Records by hand” says what you add. A record that an import made (a Q number stands in the first table; look in `data/` by it, and take the id from there): the frame goes into `ingest/frames.json`, the label into `labels` and the `desc` into `descs` of `schema/record-fixes.json`, the flag into `contested` where T-04 has not written it, and the kind stays as the import has it. **By the types of 27 December 2026 no import makes a record of Q1129968, Q1384023 and Q934470:** their rows by hand, as printed here, are the records, with the years of step 4, and nothing about them goes into `schema/record-fixes.json`, where a row that finds nothing stops the run. Where an import made the record under another id, that id stands here, in `frames`, in `ingest/frames.json` and in the name of the text.

   “Pogrom” stands with who uses it. The page on the tax is written first: all its accounts are in hand.
3. No tension card belongs to this order by section 5 of the frames.
4. **What binds each record to this land.** A record without `tie`, a level, a region or an edge to a place gets no page, and no check says so. Look at the record that an import made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `event/thrace-1934` | `start` 1934, `["occurred_at","place/edirne"]` |
   | `event/the-tax-of-1942` | `start` 1942, `end` 1944, `["occurred_at","place/istanbul"]` |
   | `event/6-and-7-september-1955` | `start` 1955, `["occurred_at","place/istanbul"]` |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. Count the needed accounts that are still missing, by “A framed page”, step 4: write the sentence of the one gap where the label can have one, or let the page wait and write its row, “`<class>/<slug>` waits: <reason>”, into `docs/work-orders/QUESTIONS.md`. Ask `ground-work` once for the sources that are missing. A page with one gap does not wait for the answer.
6. The writer answers the four questions of “A framed page”, step 17, for each page. Then two fresh readers for each page and each card, one after the other, named by model and role. Repair, read again, and write the lines into `content/reviews/pages.json`. Then run the import once more, because it takes `below-floor` from the records of `ingest/frames.json`; then `private:check`, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- One study alone is no consensus: the label is then `Academic debate`. An official position never rests on a text that is silent on the matter.
- Attacked, destroyed, taxed, left: the verbs of the row.
- What people were taxed is told by the law and by the lists; that the lists sorted people by faith is told with the study that shows it.
- A witness of today is named only as the newspaper names them, and nothing is told of them that is not in the text.
- The three pages carry one frame and stand apart: no sentence makes one the consequence of the other.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a count of damaged shops of 1955 differs by more than half between two sources and neither says how it counted;
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `node .engine/tools/check/second-reader.ts <id>` for each page of this order | the `saw` that it prints equals `saw` and `second.saw` of the page's line in `content/reviews/pages.json`: compare the three, because the command ends without a fault when there is no line too. A page that waits ends with 2 and has a row in `docs/work-orders/QUESTIONS.md` instead |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/thrace-1934.md content/en/event/the-tax-of-1942.md content/en/event/6-and-7-september-1955.md` | core 300 to 600 words; two accounts or more, each with a citation and at most 200 words, and at most one that stands open; a WARNING on a short account or on the measure 1.5 is answered by the sentence of “A framed page”, step 3. A page that waits has its row in `docs/work-orders/QUESTIONS.md` and is listed with its reason, not as done |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-51a-five.md 9 content/en/event/thrace-1934.md content/en/event/the-tax-of-1942.md content/en/event/6-and-7-september-1955.md` | “0 faults”: 0 open and 9 rows for each ready page, which the first cell names, and each page that waits is listed by name with its reason, not as done. The 9 rows: four with the answers that the writer gives before the readers come (“A framed page”, step 17), and one for each of the five tests of step 13, with the reader's answer: page, question or test, the sentence that was looked at, and last the answer. Test 2: the news of the bomb at Salonica is tied to the nights of 1955 only by the source that ties it, with who was tried for it and by which court. |
| `for p in event/thrace-1934 event/the-tax-of-1942 event/6-and-7-september-1955; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where an import made the record, use its id |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the quiet page, without a card with a picture and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; for each account that is missing where you looked, with address and day; which page waits and for what; the answers of both readers; the last page read of each source that ends in a judgment or a count.
