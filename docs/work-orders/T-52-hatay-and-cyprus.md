# T-52 · Hatay, 1936 to 1939 (the example of kind B), and Cyprus, 1974

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09; T-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/frames.json`, `schema/record-fixes.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus; reader A Sonnet, reader B Opus |
| Size | 2 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

A province that two states have claimed and an island where two peoples live apart are told by dated acts, and each state and each community says for itself what it holds. Hatay is the example page of kind B, and it stands.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.15; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “Hatay, 1936 to 1939”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: B.
   - The agreed core is taken from: The League of Nations' decisions; the vote of 1938; the union of 1939.
   - Perspectives, in this order: Finding of the League; Academic consensus; Official positions of Syria and Turkey; accounts of the communities of the province.
   - The museum's own words: "the Sanjak of Alexandretta, today's Hatay".
   - Left to those who use them: "annexation"; "return".

2. **The row “Cyprus, 1974”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: B.
   - The agreed core is taken from: The coup of July 1974 in Nicosia; the landing of Turkish forces; the United Nations resolutions; counts of the dead, the missing and the displaced on both sides.
   - Perspectives, in this order: Findings of the Security Council and the European Court of Human Rights; Academic consensus; Official positions of Cyprus, Greece and Turkey; Greek Cypriot and Turkish Cypriot accounts.
   - The museum's own words: "the landing of Turkish forces in Cyprus in July 1974"; "the north of the island"; told briefly, because Cyprus lies outside the museum's borders.
   - Left to those who use them: "invasion"; "peace operation"; "occupation"; the name of the entity in the north, which the page gives once with the fact that only Turkey recognises it.

- **Sources, by whose account they carry:** **Hatay, the core:** the decisions of the League and the vote of 1938 as the American papers report them, `modern/frus/volumes/frus1938v02.xml`, document 851, and `modern/frus/volumes/frus1939v04.xml`, documents 886, 888, 891, 898 and 899; the French and Turkish texts in the League's Treaty Series, by number alone. **Turkey on Hatay:** the declaration that its ambassador signed: **yes**. **Cyprus, the core:** the resolutions of the Security Council of July and August 1974 by number; the volumes on Cyprus of the American papers, `modern/frus/volumes/frus1969-76v30.xml` first, which were not searched yet. **Own accounts, yes and no:** the public information office of the Turkish Cypriots: **yes**, their administration speaking of their own years 1963 to 1974; Emir 'Adil Arslān, whom Honvault prints: **no**, a Druze politician of Syria, who stands in the core with his name. A book named by its folder stands below `$MUSEUM_RAW/books-public-domain/archive-org/`, a path that begins `modern/` or `official/` below `$MUSEUM_RAW`, a path that begins `own/` is a file of `$MUSEUM_OWN_RAW` (“A book of the harvest” of this folder's README).
- **Each account has its document, and is needed or wished** (“A framed page”, step 4). The last column says where the document was on 27 December 2026 and, with page or paragraph, what it says on the subject. **In hand** is only what was opened and read and speaks of the matter: “harvest”, “opened on …” and “in the museum”. “Missing” is everything else: a text that was not found, not read, or is silent. **Your documents come from this table first and then from `docs/work-orders/accounts-found.md` (T-09a);** when both have one for an account, the open one that speaks most directly on the subject comes first, and both may be cited.

  | Page | Label | Needed or wished | Document | Where |
  |---|---|---|---|---|
  | `hatay-1936-to-1939` | `Academic debate` | needed | the sources that `content/en/topic/hatay-1936-to-1939.md` cites under this label | in the museum: the page stands |
  | `hatay-1936-to-1939` | `Official position of Syria` | needed | the sources that `content/en/topic/hatay-1936-to-1939.md` cites under this label | in the museum: the page stands |
  | `hatay-1936-to-1939` | `Official position of Turkey` | needed | the sources that `content/en/topic/hatay-1936-to-1939.md` cites under this label | in the museum: the page stands |
  | `hatay-1936-to-1939` | `The Armenian community's own account` | wished | the sources that `content/en/topic/hatay-1936-to-1939.md` cites under this label | in the museum: the page stands |
  | `hatay-1936-to-1939` | `The Arab Alawite community's own account` | wished | the sources that `content/en/topic/hatay-1936-to-1939.md` cites under this label | in the museum: the page stands |
  | `cyprus-1974` | `Finding of the European Court of Human Rights` | wished | Cyprus v. Turkey, judgment of 10 May 2001, as the Turkish ministry prints and rejects it, `https://www.mfa.gov.tr/press-release-on-the-cyprus-v_-turkey-decision-of-the-echr_br_may-10_-2001.en.mfa`; the judgment itself was not opened | missing |
  | `cyprus-1974` | `Academic debate` | needed | A chapter in a volume of the Presses de l'Inalco, `https://books.openedition.org/pressesinalco/16967` | opened on 27 December 2026: §12 to 19 (1960 to 1974) and §32 to 35 (after 1974) |
  | `cyprus-1974` | `Official position of Cyprus` | needed | none known: the host of its foreign ministry refused the page (403). Its statements to the Security Council of July 1974 are published papers | missing |
  | `cyprus-1974` | `Official position of Greece` | wished | none known: the host of its foreign ministry refused the page (403) | missing |
  | `cyprus-1974` | `Official position of Turkey` | needed | Ministry of Foreign Affairs, The Cyprus Issue (Overview), `https://www.mfa.gov.tr/the-cyprus-issue-overview.en.mfa` | opened on 27 December 2026: the coup of 15 July 1974, the treaty of guarantee as the ground of the landing, and what Turkey holds today |
  | `cyprus-1974` | `The Greek Cypriots' own account` | needed | none known | missing |
  | `cyprus-1974` | `The Turkish Cypriots' own account` | wished | Public Information Office, History, the part 1963 to 1974, `https://pio.mfa.gov.ct.tr/en/history/` | opened on 27 December 2026: the years 1963 to 1974 as the Turkish Cypriots' administration tells them |

  **What is not in hand today,** by `proof.py sources`: **Every needed account in hand:** `hatay-1936-to-1939`, whose page stands. For what is still to add, look at: the Syrian memoranda to the League of 1937 and 1938, the official journal of the Syrian Republic, the American papers of 1938 and 1939 from Beirut. **Waits today, a warning and no decision,** because T-09a and step 1 look first: `cyprus-1974`: without `Official position of Cyprus` and without the Greek Cypriot account. Look at: the American volumes of the harvest named above, the minutes of the Security Council of July 1974 (a site that may now be visited in Chrome), the committee of the relatives of the missing. A wished account that is missing leaves the row of its page, and the closing part names it.
- **Example, for the form:** `content/en/event/exchange-of-populations-1923.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/exchange-of-populations-1923-rescue-or-uprooting.json`, its lines in `content/reviews/pages.json`. Two readers have passed it.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `ingest/frames.json` and `schema/record-fixes.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it. A page without a record gets it by “Records by hand”, in `ingest/selected/hatay-and-cyprus.json` with the step `{ "name": "hatay-and-cyprus", "run": "selected", "stage": "library", "list": "hatay-and-cyprus" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/T-52-hatay-and-cyprus` from `main`. **First look, for real, for each needed account that is not in hand,** which is each that the table of “Inputs” calls “missing”: first in `docs/work-orders/accounts-found.md`, where T-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that T-09a did not name. Note each place for the hand-back. Then open every source of “Inputs” and note, for each, whose account it carries, what it says on the subject, and the last page that was read. Every website is opened as “How a website is opened” of this folder's README says.
2. **Write these pages,** each as “A framed page” says:

   **One of them stands already and is not written anew:** `topic/hatay-1936-to-1939` (27 December 2026). Its text is `content/en/topic/hatay-1936-to-1939.md`, its record stands in `ingest/selected/hatay.json`, its frame in `schema/perspectives.json`; both are printed below as they are. Do not make a second record or a second text for it, also not from an item of the data: an import that brings the same subject joins this record. **What is still to add:** the papers of the League of Nations on the Sanjak, with the label `Finding of the League of Nations`; a text of Syria of 1937 to 1939 and one from after 2023; a word of the government of Turkey of today. Whoever adds a sentence opens the source for it, and two fresh readers read the whole page again.

   | Record | Page |
   |---|---|
   | `topic/hatay-1936-to-1939` | “Hatay, 1936 to 1939” (for the state of 1938: Q146761; for the province: Q83274) |
   | `event/cyprus-1974` | “Cyprus, 1974” (Q1050999) |

   **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The labels stand in the order that the engine asks for:

   ```json
   "topic/hatay-1936-to-1939":{"frame":"hatay-1936-to-1939","kind":"B","order":"modern","labels":["Academic debate","Official position of Syria","Official position of Turkey","The Armenian community's own account","The Arab Alawite community's own account"],"left_to_others":["annexation","return"],"way_out":"area/mediterranean-region"},
   "event/cyprus-1974":{"frame":"cyprus-1974","kind":"B","order":"modern","labels":["Finding of the European Court of Human Rights","Academic debate","Official position of Cyprus","Official position of Greece","Official position of Turkey","The Greek Cypriots' own account","The Turkish Cypriots' own account"],"left_to_others":["invasion","peace operation","occupation"],"way_out":"area/mediterranean-region"}
   ```

   What becomes of a label without a source of its holder is said in “A framed page”, step 4: one needed account may stand open with its one sentence; a wished one without a source leaves the row; with two needed ones missing the page waits, and so it does when the missing one is the academic account, which can have no such sentence. Nothing of a page that waits is committed but its record.

   **The records:**

   ```json
   {"id":"topic/hatay-1936-to-1939","kind":"political","label":"Hatay, 1936 to 1939","imp":2,"desc":"How the Sanjak of Alexandretta, today's Hatay, passed from the French Mandate to Turkey.","tie":"The Sanjak of Alexandretta became the province of Hatay in 1939.","rel":[["related_to","area/mediterranean-region"]],"flags":["contested"],"x":{"frame":"hatay-1936-to-1939"}},
   {"id":"event/cyprus-1974","kind":"military-operation","label":"Cyprus, 1974","desc":"The landing of Turkish forces in Cyprus in July 1974, and what went before and after it.","tie":"Turkish forces landed in Cyprus in July 1974.","imp":2,"flags":["contested"],"x":{"frame":"cyprus-1974"}}
   ```

   “A frame on a record” of this folder's README says where they go. A record that no import made: the row, as it stands here, goes into `ingest/selected/hatay-and-cyprus.json`, and “Records by hand” says what you add. A record that an import made (a Q number stands in the first table; look in `data/` by it, and take the id from there): the frame goes into `ingest/frames.json`, the label into `labels` and the `desc` into `descs` of `schema/record-fixes.json`, the flag into `contested` where T-04 has not written it, and the kind stays as the import has it. Where an import made the record under another id, that id stands here, in `frames`, in `ingest/frames.json` and in the name of the text.

   “The Sanjak of Alexandretta, today's Hatay” is the name at its first use, on the page and in the search. The State of Hatay of 1938 to 1939 has its own record from T-04 and links here.
3. No tension card belongs to this order by section 5 of the frames.
4. **What binds each record to this land.** A record without `tie`, a level, a region or an edge to a place gets no page, and no check says so. Look at the record that an import made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `topic/hatay-1936-to-1939` | stands with its ties: nothing to write |
   | `event/cyprus-1974` | `start` 1974, `tie`: “Turkish forces landed in Cyprus in July 1974.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. Count the needed accounts that are still missing, by “A framed page”, step 4: write the sentence of the one gap where the label can have one, or let the page wait and write its row, “`<class>/<slug>` waits: <reason>”, into `docs/work-orders/QUESTIONS.md`. Ask `ground-work` once for the sources that are missing. A page with one gap does not wait for the answer.
6. The writer answers the four questions of “A framed page”, step 17, for each page. Then two fresh readers for each page and each card, one after the other, named by model and role. Repair, read again, and write the lines into `content/reviews/pages.json`. Then run the import once more, because it takes `below-floor` from the records of `ingest/frames.json`; then `private:check`, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- One study alone is no consensus: the label is then `Academic debate`. An official position never rests on a text that is silent on the matter.
- The vote of 1938: who was registered by which community, by whom, and how many seats each got, with the source. That the lists were disputed is told with who disputed them.
- Who left in 1939, and to where, stands in the core with its counter.
- The museum draws no border of before 1939 over the map while no open source for it is in hand (this folder's README, “Open for the founder”).
- Cyprus is told briefly, because it lies outside the borders of the museum: the core has 300 to 400 words. The entity in the north has its name once, with the fact that only Turkey recognises it.
- The dead and the missing of both sides, of 1963 to 1974 and of 1974, stand with the committee that counted them.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a map of today shows Hatay as part of another state and a source needs it;
- a source for the Greek Cypriot account speaks for a party;
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `node .engine/tools/check/second-reader.ts <id>` for each page of this order | the `saw` that it prints equals `saw` and `second.saw` of the page's line in `content/reviews/pages.json`: compare the three, because the command ends without a fault when there is no line too. A page that waits ends with 2 and has a row in `docs/work-orders/QUESTIONS.md` instead |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/cyprus-1974.md` | core 300 to 600 words; two accounts or more, each with a citation and at most 200 words, and at most one that stands open; a WARNING on a short account or on the measure 1.5 is answered by the sentence of “A framed page”, step 3. A page that waits has its row in `docs/work-orders/QUESTIONS.md` and is listed with its reason, not as done. `content/en/topic/hatay-1936-to-1939.md` stands already and is not measured here |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-52-five.md 9 content/en/event/cyprus-1974.md` | “0 faults”: 0 open and 9 rows for each ready page, which the first cell names, and each page that waits is listed by name with its reason, not as done. The 9 rows: four with the answers that the writer gives before the readers come (“A framed page”, step 17), and one for each of the five tests of step 13, with the reader's answer: page, question or test, the sentence that was looked at, and last the answer. Test 2: that Hatay joined Turkey in 1939 is tied to the treaty with France of 23 June 1939 only by the papers that say so (document 899).. `content/en/topic/hatay-1936-to-1939.md` stands already and is not measured here |
| `for p in topic/hatay-1936-to-1939 event/cyprus-1974; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where an import made the record, use its id |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the quiet page, without a card with a picture and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; for each account that is missing where you looked, with address and day; which page waits and for what; the answers of both readers; the last page read of each source that ends in a judgment or a count.
