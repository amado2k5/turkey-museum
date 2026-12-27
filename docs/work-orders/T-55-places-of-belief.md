# T-55 · The Seven Sleepers, Abraham at Urfa, the ark and Ararat, the house of Mary, Troy

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09; T-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/frames.json`, `schema/record-fixes.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus; reader A Sonnet, reader B Opus |
| Size | 5 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Whoever stands at a cave, a pool, a mountain, a small stone house or a mound finds here what stands there today and since when it is attested, what scholars say of the place, and what each tradition tells there, in its own words and with its own book.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.15; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “Abraham at Urfa; the Seven Sleepers; Noah's ark and Mount Ararat; the house of Mary at Ephesus; Troy and Homer”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: E.
   - The agreed core is taken from: what stands at the place today, and since when it is attested.
   - Perspectives, in this order: Academic consensus on the site; As each tradition tells it.
   - The museum's own words: "is told", "is shown", "pilgrims visit".
   - Left to those who use them: "really", "in fact", "myth", "legend" as a judgment.

- **Sources, by whose account they carry:** **The core:** what stands at each place and since when a source speaks of it: Wood, Discoveries at Ephesus, `discoveriesateph00wood`; Le Strange, `landsofeasternca00lest`; Schliemann, `ilioscitycountry1880schl`; Dörpfeld, `trojaundilionerg00drpf`. **Scholars:** Hasluck, Christianity and Islam under the Sultans, `christianityandi032456mbp`, and Le Strange: **no** voice of a tradition, though both retell one. **Traditions, yes and no:** Michael the Syrian, patriarch of the Syriac church, `MichelLeSyrien2`: **yes**, Christian; Mustawfi, a Muslim geographer of the fourteenth century, `TheGeographicalPartOFTheNuzhatAlQulub`: **yes**, Islamic; Evliya Çelebi, `evliyaelebisey03evliuoft`: **yes**, Islamic; Chamich, a priest and historian of the Armenians, `historyarmenia01avdagoog`: **yes**, Christian; Strabo of Amasya, `geographyofstrab06strauoft`: **yes**, a Greek of this land who argues from Homer; Schliemann: **no**, a digger who believed Homer, and he stands in the core. A book named by its folder stands below `$MUSEUM_RAW/books-public-domain/archive-org/`, a path that begins `modern/` or `official/` below `$MUSEUM_RAW`, a path that begins `own/` is a file of `$MUSEUM_OWN_RAW` (“A book of the harvest” of this folder's README).
- **Each account has its document, and is needed or wished** (“A framed page”, step 4). The last column says where the document was on 27 December 2026 and, with page or paragraph, what it says on the subject. **In hand** is only what was opened and read and speaks of the matter: “harvest”, “opened on …” and “in the museum”. “Missing” is everything else: a text that was not found, not read, or is silent. **Your documents come from this table first and then from `docs/work-orders/accounts-found.md` (T-09a);** when both have one for an account, the open one that speaks most directly on the subject comes first, and both may be cited.

  | Page | Label | Needed or wished | Document | Where |
  |---|---|---|---|---|
  | `the-seven-sleepers` | `Academic debate` | needed | the sources that `content/en/topic/the-seven-sleepers.md` cites under this label | in the museum: the page stands |
  | `the-seven-sleepers` | `As Christian tradition tells it` | needed | the sources that `content/en/topic/the-seven-sleepers.md` cites under this label | in the museum: the page stands |
  | `the-seven-sleepers` | `As Islamic tradition tells it` | needed | the sources that `content/en/topic/the-seven-sleepers.md` cites under this label | in the museum: the page stands |
  | `abraham-at-urfa` | `Academic debate` | needed | F. W. Hasluck, volume 1, `christianityandi032456mbp` | harvest: p. 317 and 318, note (the stories of Nimrod and the furnace came to Urfa when it was taken for Ur; the two columns), p. 244 to 249 (fish that are held sacred, from antiquity on) |
  | `abraham-at-urfa` | `As Islamic tradition tells it` | needed | Evliya Çelebi, Seyahatname, volume 3 (Istanbul 1314), in Ottoman Turkish, `evliyaelebisey03evliuoft` | harvest: the two sections on Urfa in the volume's list of contents, on the catapult of Abraham and on the places of pilgrimage at Urfa (the fire that became a garden, the cave of the birth, the pool and its fish). The text layer reads the page numbers badly: take them from the scan, near p. 149 to 160 |
  | `abraham-at-urfa` | `As Christian tradition tells it` | wished | none known: the Teaching of Addai and Joshua the Stylite were searched, `ancientsyriacdoc00cure`, and do not speak of Abraham | missing |
  | `abraham-at-urfa` | `As Jewish tradition tells it` | wished | none known | missing |
  | `noahs-ark-and-mount-ararat` | `Academic debate` | needed | G. Le Strange, The Lands of the Eastern Caliphate, `landsofeasternca00lest`; Yasin Meral, Milel ve Nihal 11/2 (2014), `https://dergipark.org.tr/tr/pub/milel/article/260911` | harvest: Le Strange, p. 182 (the mountain and its Arabic names); opened on 27 December 2026: Meral, the abstract alone (how the books of the three faiths name the mountain of the ark) |
  | `noahs-ark-and-mount-ararat` | `As Christian tradition tells it` | needed | Michael Chamich, History of Armenia, translated by J. Avdall, volume 1 (1827), `historyarmenia01avdagoog` | harvest: the first chapter, “The origin of the Armenians” (the sons of Noah live about Mount Ararat, where the ark came to rest; Haik goes back to the country of Ararat). Take the page from the scan |
  | `noahs-ark-and-mount-ararat` | `As Islamic tradition tells it` | needed | Mustawfi, `TheGeographicalPartOFTheNuzhatAlQulub` | harvest: p. 184 (Mount Judi in the district of Mosul and Jazirat Ibn 'Umar, where the ark came to rest; the village of the eighty) and p. 190 (the other mountain, told without an ark) |
  | `noahs-ark-and-mount-ararat` | `As Jewish tradition tells it` | wished | none known | missing |
  | `house-of-the-virgin-mary` | `Academic debate` | needed | none known: Wood and Hasluck were searched and do not speak of the house | missing |
  | `house-of-the-virgin-mary` | `As Christian tradition tells it` | needed | none known: a text of the shrine itself, of the archdiocese of İzmir, or of the Holy See on its visits | missing |
  | `house-of-the-virgin-mary` | `As Islamic tradition tells it` | wished | none known | missing |
  | `troy-and-homer` | `Academic debate` | needed | Wilhelm Dörpfeld, Troja und Ilion (1902), `trojaundilionerg00drpf`; the note of the Loeb Strabo that sets Leaf against Schliemann, `geographyofstrab06strauoft` | harvest: Dörpfeld, section X, p. 601 to 632, above all p. 606 to 608 (he compares the sixth citadel with the city of the poem and finds that they agree); the note on p. 50 and 51 of the Strabo |
  | `troy-and-homer` | `As ancient Greek tradition tells it` | needed | Strabo, Geography, book 13, chapter 1, translated by H. L. Jones, volume 6 (1929), `geographyofstrab06strauoft` | harvest: 13.1.25, p. 50 and 51 (the people of Ilium say that theirs is the city of Homer; he and others place it at the village of the Ilians, thirty stadia higher), and 13.1.34 to 36, p. 66 to 71 (his reasons, line by line from the Iliad) |

  **What is not in hand today,** by `proof.py sources`: **Waits today, a warning and no decision,** because T-09a and step 1 look first: `house-of-the-virgin-mary`: nothing that is needed is in hand. Look at: the page of the shrine, the archdiocese of İzmir, the Holy See's own texts on the visits of 1967, 1979 and 2006, an article of the Austrian excavators. **Every needed account in hand:** `the-seven-sleepers`, `abraham-at-urfa`, `noahs-ark-and-mount-ararat`, `troy-and-homer`. A wished account that is missing leaves the row of its page, and the closing part names it.
- **Example, for the form:** `content/en/event/exchange-of-populations-1923.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/exchange-of-populations-1923-rescue-or-uprooting.json`, its lines in `content/reviews/pages.json`. Two readers have passed it.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `content/tensions/the-seven-sleepers-where-they-slept.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `ingest/frames.json` and `schema/record-fixes.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it. A page without a record gets it by “Records by hand”, in `ingest/selected/places-of-belief.json` with the step `{ "name": "places-of-belief", "run": "selected", "stage": "library", "list": "places-of-belief" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/T-55-places-of-belief` from `main`. **First look, for real, for each needed account that is not in hand,** which is each that the table of “Inputs” calls “missing”: first in `docs/work-orders/accounts-found.md`, where T-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that T-09a did not name. Note each place for the hand-back. Then open every source of “Inputs” and note, for each, whose account it carries, what it says on the subject, and the last page that was read. Every website is opened as “How a website is opened” of this folder's README says.
2. **Write these pages,** each as “A framed page” says:

   **One of them stands already and is not written anew:** `topic/the-seven-sleepers` (27 December 2026). Its text is `content/en/topic/the-seven-sleepers.md`, its record stands in `ingest/selected/places-of-belief.json`, its frame in `schema/perspectives.json`; both are printed below as they are. Do not make a second record or a second text for it, also not from an item of the data: an import that brings the same subject joins this record. **What is still to add:** a text by the people who keep the cave at Afşin or the one near Lice. Whoever adds a sentence opens the source for it, and two fresh readers read the whole page again.

   | Record | Page |
   |---|---|
   | `topic/the-seven-sleepers` | “The Seven Sleepers” (the places: Q1409276, Q38251003) |
   | `topic/abraham-at-urfa` | “Abraham at Urfa” (the pool: Q805908) |
   | `topic/noahs-ark-and-mount-ararat` | “Noah's ark, Mount Ararat and Mount Judi” (the mountains: Q72303, Q1143135) |
   | `monument/house-of-the-virgin-mary` | “The house of Mary at Ephesus” (Q135779) |
   | `topic/troy-and-homer` | “Troy and Homer” (the site: Q22647) |

   **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The labels stand in the order that the engine asks for:

   ```json
   "topic/the-seven-sleepers":{"frame":"places-of-belief","kind":"E","order":"ancient","labels":["Academic debate","As Christian tradition tells it","As Islamic tradition tells it"],"left_to_others":["myth","legend"],"way_out":"place/ephesus"},
   "topic/abraham-at-urfa":{"frame":"places-of-belief","kind":"E","order":"ancient","labels":["Academic debate","As Christian tradition tells it","As Islamic tradition tells it","As Jewish tradition tells it"],"left_to_others":["myth","legend"],"way_out":"place/sanliurfa"},
   "topic/noahs-ark-and-mount-ararat":{"frame":"places-of-belief","kind":"E","order":"ancient","labels":["Academic debate","As Christian tradition tells it","As Islamic tradition tells it","As Jewish tradition tells it"],"left_to_others":["myth","legend"],"way_out":"place/mount-ararat"},
   "monument/house-of-the-virgin-mary":{"frame":"places-of-belief","kind":"E","order":"ancient","labels":["Academic debate","As Christian tradition tells it","As Islamic tradition tells it"],"left_to_others":["myth","legend"],"way_out":"place/ephesus"},
   "topic/troy-and-homer":{"frame":"places-of-belief","kind":"E","order":"ancient","labels":["Academic debate","As ancient Greek tradition tells it"],"left_to_others":["myth","legend"],"way_out":"place/troy"}
   ```

   What becomes of a label without a source of its holder is said in “A framed page”, step 4: one needed account may stand open with its one sentence; a wished one without a source leaves the row; with two needed ones missing the page waits, and so it does when the missing one is the academic account, which can have no such sentence. Nothing of a page that waits is committed but its record.

   **The records:**

   ```json
   {"id":"topic/the-seven-sleepers","kind":"belief","label":"The Seven Sleepers","imp":2,"desc":"The young men who slept in a cave for generations, and the caves in Turkey where they are shown.","tie":"Caves of the Seven Sleepers are shown near Ephesus, near Tarsus and near Elbistan.","rel":[["related_to","place/ephesus"]],"flags":["contested"],"x":{"frame":"places-of-belief"}},
   {"id":"topic/abraham-at-urfa","kind":"belief","label":"Abraham at Urfa","desc":"What is told of Abraham at the cave and the pools of Şanlıurfa.","tie":"A cave and two pools at Şanlıurfa are visited for the sake of Abraham.","imp":2,"x":{"frame":"places-of-belief"}},
   {"id":"topic/noahs-ark-and-mount-ararat","kind":"belief","label":"Noah's ark, Mount Ararat and Mount Judi","desc":"The two mountains in Turkey where the ark of Noah is told to have come to rest.","tie":"Mount Ararat and Mount Judi stand in the east of Turkey.","imp":2,"x":{"frame":"places-of-belief"}},
   {"id":"monument/house-of-the-virgin-mary","kind":"shrine","label":"The house of Mary at Ephesus","desc":"A small stone house above Ephesus that pilgrims visit as the last home of Mary.","imp":2,"x":{"frame":"places-of-belief"}},
   {"id":"topic/troy-and-homer","kind":"belief","label":"Troy and Homer","desc":"The mound of Hisarlık and the city of the Iliad.","tie":"The mound of Hisarlık near Çanakkale is shown as Troy.","imp":2,"x":{"frame":"places-of-belief"}}
   ```

   “A frame on a record” of this folder's README says where they go. A record that no import made: the row, as it stands here, goes into `ingest/selected/places-of-belief.json`, and “Records by hand” says what you add. A record that an import made (a Q number stands in the first table; look in `data/` by it, and take the id from there): the frame goes into `ingest/frames.json`, the label into `labels` and the `desc` into `descs` of `schema/record-fixes.json`, the flag into `contested` where T-04 has not written it, and the kind stays as the import has it. Where an import made the record under another id, that id stands here, in `frames`, in `ingest/frames.json` and in the name of the text.

   **The page on the Seven Sleepers is the example page of kind E** (section 7 of the frames), and it stands.

   The label `As ancient Greek tradition tells it` stands in section 1 of the frames (decision D13 of `docs/engineering/decisions.md`).
3. **One card,** `content/tensions/the-seven-sleepers-where-they-slept.json`, **stands already: change it only with its page.** It was written (`05-editorial-frames.md`, section 5) in the form of “The readings of a tension card” of this folder's README: `content/tensions/the-seven-sleepers-where-they-slept.json`, question “Where did the Seven Sleepers sleep?”. One reading for each label, in the order of the framed page, and each says which place it names: `Academic debate`, near Elbistan (Hasluck, p. 318, who reports the shrine and the names that Turks and Armenians give it); `As Christian tradition tells it`, Ephesus (Michael the Syrian, p. 17 to 21); `As Islamic tradition tells it`, Amorium and Tarsus (Mustawfi, p. 185 and 263, one author who tells both). No reading is called the right one.
4. **What binds each record to this land.** A record without `tie`, a level, a region or an edge to a place gets no page, and no check says so. Look at the record that an import made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `topic/the-seven-sleepers` | stands with its ties: nothing to write |
   | `topic/abraham-at-urfa` | `tie`: “A cave and two pools at Şanlıurfa are visited for the sake of Abraham.” |
   | `topic/noahs-ark-and-mount-ararat` | `tie`: “Mount Ararat and Mount Judi stand in the east of Turkey.” |
   | `monument/house-of-the-virgin-mary` | `["located_in","place/selcuk"]` |
   | `topic/troy-and-homer` | `tie`: “The mound of Hisarlık near Çanakkale is shown as Troy.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. Count the needed accounts that are still missing, by “A framed page”, step 4: write the sentence of the one gap where the label can have one, or let the page wait and write its row, “`<class>/<slug>` waits: <reason>”, into `docs/work-orders/QUESTIONS.md`. Ask `ground-work` once for the sources that are missing. A page with one gap does not wait for the answer.
6. The writer answers the four questions of “A framed page”, step 17, for each page. Then two fresh readers for each page and each card, one after the other, named by model and role. Repair, read again, and write the lines into `content/reviews/pages.json`. Then run the import once more, because it takes `below-floor` from the records of `ingest/frames.json`; then `private:check`, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- One study alone is no consensus: the label is then `Academic debate`. An official position never rests on a text that is silent on the matter.
- “Is told”, “is shown”, “pilgrims visit”: the words of the row. “Really”, “in fact”, “myth” and “legend” are no words of the museum.
- **A verse of the Qur'an is never typed or translated here.** The page names the sura and the verse and links to it, as the engine's method says. The same holds for a hadith.
- No picture shows a prophet, a companion of a prophet or an angel, and no page links to one. The pictures of a cave, a pool, a mountain or a mound come from the records of T-06.
- The museum does not say where the ark came to rest, who slept in which cave, or whether a war was fought at Hisarlık. A search for the ark by expeditions of today is told, if at all, in one dated line in the academic account.
- Hasluck writes of “superstition” and “survival”: these are his words and are not taken over.
- Strabo is a voice of the Greeks of his day and argues against the city of Ilium. Both claims stand in his account, his own and the one that he reports.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a tradition's text says of another community what the museum would not say in its own voice;
- the record of Mount Ararat or of Ephesus has a second name for the same place that takes a side;
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `node .engine/tools/check/second-reader.ts <id>` for each page of this order | the `saw` that it prints equals `saw` and `second.saw` of the page's line in `content/reviews/pages.json`: compare the three, because the command ends without a fault when there is no line too. A page that waits ends with 2 and has a row in `docs/work-orders/QUESTIONS.md` instead |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/topic/abraham-at-urfa.md content/en/topic/noahs-ark-and-mount-ararat.md content/en/monument/house-of-the-virgin-mary.md content/en/topic/troy-and-homer.md` | core 300 to 600 words; two accounts or more, each with a citation and at most 200 words, and at most one that stands open; a WARNING on a short account or on the measure 1.5 is answered by the sentence of “A framed page”, step 3. A page that waits has its row in `docs/work-orders/QUESTIONS.md` and is listed with its reason, not as done. `content/en/topic/the-seven-sleepers.md` stands already and is not measured here |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-55-five.md 9 content/en/topic/abraham-at-urfa.md content/en/topic/noahs-ark-and-mount-ararat.md content/en/monument/house-of-the-virgin-mary.md content/en/topic/troy-and-homer.md` | “0 faults”: 0 open and 9 rows for each ready page, which the first cell names, and each page that waits is listed by name with its reason, not as done. The 9 rows: four with the answers that the writer gives before the readers come (“A framed page”, step 17), and one for each of the five tests of step 13, with the reader's answer: page, question or test, the sentence that was looked at, and last the answer. Test 2: the pool at Urfa is tied to antiquity only by Hasluck, and to Abraham only by those who tell it.. `content/en/topic/the-seven-sleepers.md` stands already and is not measured here |
| `for p in topic/the-seven-sleepers topic/abraham-at-urfa topic/noahs-ark-and-mount-ararat monument/house-of-the-virgin-mary topic/troy-and-homer; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where an import made the record, use its id |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the quiet page, without a card with a picture and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; for each account that is missing where you looked, with address and day; which page waits and for what; the answers of both readers; the last page read of each source that ends in a judgment or a count.
