# T-30b · Communities 2: Yazidis, Circassians, Laz, Arab Alawites, Roma

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09; T-09a; T-30a |
| May run beside | every other order of group B but T-30a, which writes the same list `ingest/selected/communities.json`; with the others it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/frames.json`, `schema/record-fixes.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus; reader A Sonnet, reader B Opus |
| Size | 5 pages; the core of each 200 to 400 words, each account 100 to 200 words, so that a page has 400 to 800. Counted from the row of the frames, which names eleven communities |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Five communities of which few books speak have their page as soon as two sourced accounts stand beside one another. Until then the list of the communities says honestly that the page is not written yet, and nobody fills it with what outsiders told.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.15; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “The Alevis; the Greek Orthodox; the Armenians; the Syriacs; the Jews; the Kurds; the Yazidis; the Circassians; the Laz; the Arab Alawites; the Roma”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: D.
   - The agreed core is taken from: each community's own published sources.
   - Perspectives, in this order: The community's own account first; Academic consensus or debate beside it.
   - The museum's own words: the name the community uses for itself.
   - Left to those who use them: names given by others.

- **Sources, by whose account they carry:** **Yazidis:** Sewredin Akan, Medeni Ağırman, Mecide Atalan and others of the village Güven, in the report of an agency that Rudaw prints: **yes**, for their village. **Circassians:** the statement of the federation KAFFED of 21 May 2019: **yes**. **Laz:** the association Laz Kültür Derneği by its own site: **yes**. **Arab Alawites:** Metin Solunoğlu of the association Kilikya Nehir Derneği at Mersin: **yes**. **Roma:** the appeal of the Sulukule Platform of 2008: **yes**, when the page of the appeal shows that Roma of the quarter signed it, else **no**; two Roma speakers in the report of 24 January 2023: **yes**, for what they say of themselves, and the first name that the report prints is not carried over. Hasluck, `christianityandi032456mbp`, and Badger, `nestorianstheirr01badg`, on Yazidis or Alawites: **no**, visitors who claimed to print secrets; their claims on belief are not repeated. A book named by its folder stands below `$MUSEUM_RAW/books-public-domain/archive-org/`, a path that begins `modern/` or `official/` below `$MUSEUM_RAW`, a path that begins `own/` is a file of `$MUSEUM_OWN_RAW` (“A book of the harvest” of this folder's README).
- **Each account has its document, and is needed or wished** (“A framed page”, step 4). The last column says where the document was on 27 December 2026 and, with page or paragraph, what it says on the subject. **In hand** is only what was opened and read and speaks of the matter: “harvest”, “opened on …” and “in the museum”. “Missing” is everything else: a text that was not found, not read, or is silent. **Your documents come from this table first and then from `docs/work-orders/accounts-found.md` (T-09a);** when both have one for an account, the open one that speaks most directly on the subject comes first, and both may be cited.

  | Page | Label | Needed or wished | Document | Where |
  |---|---|---|---|---|
  | `yazidis` | `The Yazidi community's own account` | needed | people of the village Güven in the province of Mardin, Rudaw (report of the agency ANKA), `https://rudaw.net/turkish/middleeast/turkey/1309202532` | opened on 27 December 2026: twelve villages were emptied in the 1980s and 1990s, more than fifty families have come back, and what returning is like |
  | `yazidis` | `Academic debate` | needed | none known | missing |
  | `circassians` | `The Circassian community's own account` | needed | KAFFED, federation of Caucasian associations, statement of 21 May 2019, bianet, `https://bianet.org/haber/kaffed-soykirima-surgune-ve-asimilasyona-ragmen-sonsuza-kadar-var-olacagiz-208697` | opened on 27 December 2026: the war of 101 years, the exile of one and a half to two million people by the federation's count, and what it asks for language and identity |
  | `circassians` | `Academic debate` | needed | none known | missing |
  | `laz` | `The Laz community's own account` | needed | Laz Kültür Derneği, Laz Tarihi, `https://lazkulturdernegi.org.tr/laz-tarihi`; its pages on culture and on the alphabet, `/laz-kulturu` and `/laz-alfabesi` | opened on 27 December 2026: Colchis and Lazica, the first mention in Arrian, Pazar and Arhavi in the Ottoman registers, the moves after the war of 1877 and 1878 |
  | `laz` | `Academic debate` | needed | none known | missing |
  | `arab-alawites` | `The Arab Alawite community's own account` | needed | Metin Solunoğlu, Kilikya Nehir Derneği, Mersin, bianet, 20 May 2025, `https://bianet.org/haber/gorunmezligin-ve-korkunun-otesinde-bir-kimlik-mucadelesi-307582` | opened on 27 December 2026: the wish to be seen as citizens and as Arab Alawites, language and faith at home and at school. What the report says of armed groups across the border is not carried over |
  | `arab-alawites` | `Academic debate` | needed | none known | missing |
  | `roma` | `The Roma community's own account` | needed | Sulukule Platform, appeal, bianet, 4 January 2008, `https://bianet.org/haber/roma-call-for-support-against-destruction-of-neighbourhood-103958`; two speakers in bianet, 24 January 2023, `https://bianet.org/haber/new-policies-for-turkiye-s-roma-population-met-with-skepticism-273248` | opened on 27 December 2026: the quarter Sulukule in Istanbul and what its people asked for; what the two speakers say of work and school. Thin: T-09a looks for a federation of Roma associations |
  | `roma` | `Academic debate` | needed | none known | missing |

  **What is not in hand today,** by `proof.py sources`: **Waits today, a warning and no decision,** because T-09a and step 1 look first: all five, `yazidis`, `circassians`, `laz`, `arab-alawites` and `roma`: each without `Academic debate`, and with one account in hand. An own account alone makes no framed page, because section 1 of the frames asks for two that have a source. Look at: theses of Turkish universities in Chrome, `https://dergipark.org.tr/`, `https://books.openedition.org/`, the open books of `https://library.oapen.org/`, open articles at Cambridge and MDPI. A wished account that is missing leaves the row of its page, and the closing part names it.
- **Example, for the form:** `content/en/event/exchange-of-populations-1923.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/exchange-of-populations-1923-rescue-or-uprooting.json`, its lines in `content/reviews/pages.json`. Two readers have passed it.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `ingest/frames.json` and `schema/record-fixes.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it. A page without a record gets it by “Records by hand”, in `ingest/selected/communities.json` with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json` (T-30a writes both, T-30b adds its rows to the list); `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/T-30b-communities-2` from `main`. **First look, for real, for each needed account that is not in hand,** which is each that the table of “Inputs” calls “missing”: first in `docs/work-orders/accounts-found.md`, where T-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that T-09a did not name. Note each place for the hand-back. Then open every source of “Inputs” and note, for each, whose account it carries, what it says on the subject, and the last page that was read. Every website is opened as “How a website is opened” of this folder's README says.
2. **Write these pages,** each as “A framed page” says:

   | Record | Page |
   |---|---|
   | `group/yazidis` | “Yazidis” (Q200885) |
   | `group/circassians` | “Circassians” (Q15763 and, for Turkey, Q732421) |
   | `group/laz` | “Laz” (Q208551) |
   | `group/arab-alawites` | “Arab Alawites” |
   | `group/roma` | “Roma” (Q7361510) |

   **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The labels stand in the order that the engine asks for:

   ```json
   "group/yazidis":{"frame":"community-yazidis","kind":"D","labels":["The Yazidi community's own account","Academic debate"],"left_to_others":["devil worshippers","heretics"],"way_out":"place/mardin"},
   "group/circassians":{"frame":"community-circassians","kind":"D","labels":["The Circassian community's own account","Academic debate"],"left_to_others":["muhacir"],"way_out":"place/duzce"},
   "group/laz":{"frame":"community-laz","kind":"D","labels":["The Laz community's own account","Academic debate"],"left_to_others":["Karadenizli"],"way_out":"place/rize"},
   "group/arab-alawites":{"frame":"community-arab-alawites","kind":"D","labels":["The Arab Alawite community's own account","Academic debate"],"left_to_others":["Nusayri","Fellah"],"way_out":"place/antakya"},
   "group/roma":{"frame":"community-roma","kind":"D","labels":["The Roma community's own account","Academic debate"],"left_to_others":["Gypsies","Çingene"],"way_out":"place/edirne"}
   ```

   What becomes of a label without a source of its holder is said in “A framed page”, step 4: one needed account may stand open with its one sentence; a wished one without a source leaves the row; with two needed ones missing the page waits, and so it does when the missing one is the academic account, which can have no such sentence. Nothing of a page that waits is committed but its record.

   **The records:**

   ```json
   {"id":"group/yazidis","kind":"religious-community","label":"Yazidis","desc":"A community of faith whose people speak Kurmanji; in Turkey its villages lie in the south-east.","tie":"Yazidi families have come back to the village Güven in the province of Mardin.","imp":2,"x":{"frame":"community-yazidis"}},
   {"id":"group/circassians","kind":"people","label":"Circassians","desc":"People from the north-west of the Caucasus, who call themselves Adyghe, and came above all after 1864.","tie":"Circassian villages stand in many provinces of Turkey.","imp":2,"x":{"frame":"community-circassians"}},
   {"id":"group/laz","kind":"people","label":"Laz","desc":"A people of the south-eastern coast of the Black Sea, with a language of its own beside Turkish.","tie":"Laz people live at Pazar and Arhavi on the coast of the Black Sea.","imp":2,"x":{"frame":"community-laz"}},
   {"id":"group/arab-alawites","kind":"religious-community","label":"Arab Alawites","desc":"An Arabic-speaking community of faith, above all in Hatay, Adana and Mersin.","tie":"Arab Alawites live in Hatay, Adana and Mersin.","imp":2,"x":{"frame":"community-arab-alawites"}},
   {"id":"group/roma","kind":"people","label":"Roma","desc":"A people of many groups and trades, for centuries in the towns of Thrace, Istanbul and the west.","tie":"Roma lived in the quarter Sulukule in Istanbul.","imp":2,"x":{"frame":"community-roma"}}
   ```

   “A frame on a record” of this folder's README says where they go. A record that no import made: the row, as it stands here, goes into `ingest/selected/communities.json`, and “Records by hand” says what you add. A record that an import made (a Q number stands in the first table; look in `data/` by it, and take the id from there): the frame goes into `ingest/frames.json`, the label into `labels` and the `desc` into `descs` of `schema/record-fixes.json`, the flag into `contested` where T-04 has not written it, and the kind stays as the import has it. **By the types of 27 December 2026 no import makes a record of Q7361510:** its row by hand, as printed here, is the record, and nothing about it goes into `schema/record-fixes.json`, where a row that finds nothing stops the run. Where an import made the record under another id, that id stands here, in `frames`, in `ingest/frames.json` and in the name of the text.

   Write the page first for which T-09a found the academic account that speaks most directly; the others follow in the order of the table. **A community whose page waits** has its record all the same, with its label, its `desc` and its `tie`, and one row in `docs/work-orders/QUESTIONS.md` that names the account that is wanted.

   Arab Alawites and Alevis are two communities. Each page says so in one sentence with a source, and links to the other.
3. No tension card belongs to this order by section 5 of the frames.
4. **What binds each record to this land.** A record without `tie`, a level, a region or an edge to a place gets no page, and no check says so. Look at the record that an import made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `group/yazidis` | `tie`: “Yazidi families have come back to the village Güven in the province of Mardin.” |
   | `group/circassians` | `tie`: “Circassian villages stand in many provinces of Turkey.” |
   | `group/laz` | `tie`: “Laz people live at Pazar and Arhavi on the coast of the Black Sea.” |
   | `group/arab-alawites` | `tie`: “Arab Alawites live in Hatay, Adana and Mersin.” |
   | `group/roma` | `tie`: “Roma lived in the quarter Sulukule in Istanbul.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. Count the needed accounts that are still missing, by “A framed page”, step 4: write the sentence of the one gap where the label can have one, or let the page wait and write its row, “`<class>/<slug>` waits: <reason>”, into `docs/work-orders/QUESTIONS.md`. Ask `ground-work` once for the sources that are missing. A page with one gap does not wait for the answer.
6. The writer answers the four questions of “A framed page”, step 17, for each page. Then two fresh readers for each page and each card, one after the other, named by model and role. Repair, read again, and write the lines into `content/reviews/pages.json`. Then run the import once more, because it takes `below-floor` from the records of `ingest/frames.json`; then `private:check`, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- One study alone is no consensus: the label is then `Academic debate`. An official position never rests on a text that is silent on the matter.
- The title is the name that the community uses for itself, with the source that shows it. A name given by others stands once, in the academic account, with who used it; never in a title, an address or an alternative text.
- No sentence says what a community “really” is, believes or comes from. The verbs are “says”, “tells”, “keeps”. No page says whether a community belongs to Islam, to a church or to another people: its own words stand there, with their source and year.
- A speaker speaks for a community only as far as the text shows it: the account names the person or the body and the year (“In 2017 a group of dedes and writers said …”), and where another body of the same community says it otherwise and a source is in hand, both stand.
- No total of a community is printed without who counted and in which year; where two differ, both stand. An estimate is called an estimate, with its author.
- What members of the community suffered has its own page under its own frame (T-50a, T-51, T-51a, T-53, T-54): here one dated line, and the link once that page is read.
- Living members are not named as examples. A speaker is named as the author of the text, and nothing is told of a family.
- What Yazidis and Arab Alawites keep to themselves is not told. The page says that a teaching is not public when the community's own source says so.
- **Circassians:** the war and the exile happened under the Russian Empire, outside this land: one dated line with who says it, and which word the federation uses for it stands in its own account.
- **Laz:** no sentence makes the Laz a part of another people; what linguists say of the language stands with the scholar's name.
- **Roma:** no trade and no crime is told as a trait of the people.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the only text on a community was printed against its wish;
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `node .engine/tools/check/second-reader.ts <id>` for each page of this order | the `saw` that it prints equals `saw` and `second.saw` of the page's line in `content/reviews/pages.json`: compare the three, because the command ends without a fault when there is no line too. A page that waits ends with 2 and has a row in `docs/work-orders/QUESTIONS.md` instead |
| `python3 -I docs/work-orders/proof.py views core=200-400 account=100-200 content/en/group/yazidis.md content/en/group/circassians.md content/en/group/laz.md content/en/group/arab-alawites.md content/en/group/roma.md` | core 200 to 400 words; two accounts or more, each with a citation and at most 200 words, and at most one that stands open; a WARNING on a short account or on the measure 1.5 is answered by the sentence of “A framed page”, step 3. A page that waits has its row in `docs/work-orders/QUESTIONS.md` and is listed with its reason, not as done |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-30b-five.md 9 content/en/group/yazidis.md content/en/group/circassians.md content/en/group/laz.md content/en/group/arab-alawites.md content/en/group/roma.md` | “0 faults”: 0 open and 9 rows for each ready page, which the first cell names, and each page that waits is listed by name with its reason, not as done. The 9 rows: four with the answers that the writer gives before the readers come (“A framed page”, step 17), and one for each of the five tests of step 13, with the reader's answer: page, question or test, the sentence that was looked at, and last the answer. Test 2: the emptying of villages, the exile and the clearing of a quarter are tied to who did it only by the source that says so. |
| `for p in group/yazidis group/circassians group/laz group/arab-alawites group/roma; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where an import made the record, use its id |
| `python3 -I docs/work-orders/proof.py unwritten`, after the build | the sentence “Its page is not written yet.” stands on the letters of `/list/group/` as often as there are records of the class `group` without a page in `dist/`; 0 faults |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the quiet page, without a card with a picture and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; for each account that is missing where you looked, with address and day; which page waits and for what; the answers of both readers; the last page read of each source that ends in a judgment or a count. Also a table by community: record made by whom, own source, academic source, answers of the readers, or why it waits and where you looked, with address and day.
