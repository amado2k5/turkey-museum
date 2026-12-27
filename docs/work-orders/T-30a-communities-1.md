# T-30a · Communities 1: Alevis, Greek Orthodox (Rum), Armenians, Syriacs and Assyrians, Jews, Kurds

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09; T-09a |
| May run beside | every other order of group B but T-30b, which writes the same list `ingest/selected/communities.json`; with the others it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/frames.json`, `schema/record-fixes.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus; reader A Sonnet, reader B Opus |
| Size | 6 pages; the core of each 200 to 400 words, each account 100 to 200 words, so that a page has 400 to 800. Counted from the row of the frames, which names eleven communities |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Six communities have their page under the name that they use for themselves, with their own account first and what scholars say after it, at the same size. A member finds a page that was written with their sources and not about them from outside.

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

- **Sources, by whose account they carry:** **Alevis:** the declaration of dedes and writers read at Hacıbektaş in 2017: **yes**. **Greek Orthodox (Rum):** Nikos Uzunoğlu and Mihail Vasiliadis, who speak of themselves as Rum of Istanbul, and the witnesses whom Serdar Korucu prints: **yes**, each with the name of the speaker; the newspaper that prints them is Armenian, and is named as the place. **Armenians:** Karekin Bekçiyan, archbishop, and Maral Dink: **yes**; Jacques de Morgan, `historyofarmenia00morg`: **no**, a French archaeologist who dedicates his book to the Armenians, and the page says both. **Syriacs and Assyrians:** Evgil Türker, head of the federation of Syriac associations, and Paul Shimmon, `treatmentofarmen00toyn_0`, document 37: **yes**. **Jews:** Yusuf Besalel in the newspaper Şalom, and Harun Bozo in the interviews of Centropa: **yes**. **Kurds:** the Kurdish Institute of Paris: **yes**. **Scholars** are **no** voice of a community, wherever they come from. Soane, `tomesopotamiakur00soanuoft`, Hasluck, `christianityandi032456mbp`, and Badger, `nestorianstheirr01badg`, are travellers and visitors: **no**. A book named by its folder stands below `$MUSEUM_RAW/books-public-domain/archive-org/`, a path that begins `modern/` or `official/` below `$MUSEUM_RAW`, a path that begins `own/` is a file of `$MUSEUM_OWN_RAW` (“A book of the harvest” of this folder's README).
- **Each account has its document, and is needed or wished** (“A framed page”, step 4). The last column says where the document was on 27 December 2026 and, with page or paragraph, what it says on the subject. **In hand** is only what was opened and read and speaks of the matter: “harvest”, “opened on …” and “in the museum”. “Missing” is everything else: a text that was not found, not read, or is silent. **Your documents come from this table first and then from `docs/work-orders/accounts-found.md` (T-09a);** when both have one for an account, the open one that speaks most directly on the subject comes first, and both may be cited.

  | Page | Label | Needed or wished | Document | Where |
  |---|---|---|---|---|
  | `alevis` | `The Alevi community's own account` | needed | the sources that `content/en/group/alevis.md` cites under this label | in the museum: the page stands |
  | `alevis` | `Academic debate` | needed | the sources that `content/en/group/alevis.md` cites under this label | in the museum: the page stands |
  | `greek-orthodox` | `The Greek Orthodox (Rum) community's own account` | needed | Nikos Uzunoğlu, interview, Agos 2015, `https://www.agos.com.tr/tr/haber/istanbulda-rumlarin-varligi-devam-etmeli-12666`; Mihail Vasiliadis, interview, Journo 2018, `https://journo.com.tr/apoyevmatini-mihail-vasiliadis`; Serdar Korucu's 32 witnesses, Agos, 5 September 2025, `https://www.agos.com.tr/tr/yazi/o-ni-o-korkuyu-ben-her-eylul-ayinda-yasiyorum-35632` | opened on 27 December 2026: Uzunoğlu on a childhood in Istanbul, the 1960s, and why the Rum should go on living there; Vasiliadis on the newspaper Apoyevmatini and its readers |
  | `greek-orthodox` | `Academic debate` | needed | Une mémoire pour la Ville (IFEA), chapter 2, `https://books.openedition.org/ifeagd/666` | opened on 27 December 2026: §24 to 31 (the Rum of Istanbul from the tax of 1942 to September 1955 and after) |
  | `armenians` | `The Armenian community's own account` | needed | Karekin Bekçiyan, interview, Agos 2024, `https://www.agos.com.tr/tr/haber/bekciyan-sirpazan-ile-son-roportaj-varlik-vergisi-ni-ve-6-7-eylul-u-unutamam-31386`; Maral Dink, Agos, 3 November 2026, `https://www.agos.com.tr/en/news/you-left-but-we-were-finished-off-too-42364` | opened on 27 December 2026: Bekçiyan on childhood, church and family in Istanbul; Dink on what families from Muş and Kars remember |
  | `armenians` | `Academic debate` | needed | Jacques de Morgan, The History of the Armenian People, translated by E. F. Barry (Boston 1918), `historyofarmenia00morg` | harvest: p. 50 to 53 (what Herodotus says of where they came from), p. 133 and 134 (Mesrop and the alphabet), p. 313 and 314 (the counts of the Patriarchate for 1882 and 1912). An old book by a friend of the Armenians: T-09a looks for a study of today |
  | `syriacs-and-assyrians` | `The Syriac and Assyrian community's own account` | needed | Evgil Türker, head of the federation of Syriac associations, bianet, 5 March 2019, `https://bianet.org/haber/suryani-dernekleri-federasyon-baskani-suryani-soykirimi-da-taninmali-206111`; Paul Shimmon, The Treatment of Armenians (1916), document 37, `treatmentofarmen00toyn_0` | opened on 27 December 2026: Türker on the community of today, 20 to 25 thousand people by his count, its property and its wishes; harvest: Shimmon, p. 169 and following, on the villages of Hakkari and the seat of the patriarch at Qudshanis |
  | `syriacs-and-assyrians` | `Academic debate` | needed | none known on the community as a whole: Hannibal Travis (2006), `https://digitalcommons.usf.edu/gsp/vol1/iss3/8/`, was opened, and speaks of the years of the war alone | missing |
  | `jews` | `The Jewish community's own account` | needed | Yusuf Besalel, Şalom, 24 September 2014, `https://www.salom.com.tr/arsiv/haber/92462/turkiye-cumhuriyetinde-antisemitizm-2`; Harun Bozo, interview, Centropa 2005, `https://www.centropa.org/en/biography/harun-bozo` | opened on 27 December 2026: Bozo on a family of Urfa and Istanbul, its languages, feasts and work; Besalel on the years of the Republic |
  | `jews` | `Academic debate` | needed | Burak Basaranlar, New Perspectives on Turkey 72 (2025), p. 132 to 150, CC BY 4.0, `https://www.cambridge.org/core/product/12E31803BF9EEC27CD08B0218A73F3C8/core-reader` | opened on 27 December 2026: the Introduction (the Jews of Thrace, their number and work, and the year 1934). For the arrival after 1492 and the Greek-speaking communities before it another study is wanted |
  | `kurds` | `The Kurdish community's own account` | needed | Kurdish Institute of Paris, `https://www.institutkurde.org/activites_culturelles/appels/peaceful_settlement_of_the_kurdish_question_in_turkey/` | opened on 27 December 2026: §1 and 2 (who the Kurds of Turkey are and what they ask for) |
  | `kurds` | `Academic debate` | needed | Gabriele Leone, The “Kurdish question” in Turkey (University of Liège, 6/2025), `https://popups.uliege.be/2593-9483/index.php?id=401` | opened on 27 December 2026: the abstract and the Introduction, §1 and 2 (language, land and rights) |

  **What is not in hand today,** by `proof.py sources`: **Waits today, a warning and no decision,** because T-09a and step 1 look first: `syriacs-and-assyrians`: without `Academic debate`, and with one account in hand. Look at: the introduction of Gaunt, Atto and Barthoma, `https://mail.berghahnbooks.com/downloads/intros/GauntLet_intro.pdf`; open theses on Tur Abdin. **Every needed account in hand:** `alevis`, `greek-orthodox`, `armenians`, `jews`, `kurds`. A wished account that is missing leaves the row of its page, and the closing part names it.
- **Example, for the form:** `content/en/event/exchange-of-populations-1923.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/exchange-of-populations-1923-rescue-or-uprooting.json`, its lines in `content/reviews/pages.json`. Two readers have passed it.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `content/tensions/alevis-who-they-are.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `ingest/frames.json` and `schema/record-fixes.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it. A page without a record gets it by “Records by hand”, in `ingest/selected/communities.json` with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json` (T-30a writes both, T-30b adds its rows to the list); `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/T-30a-communities-1` from `main`. **First look, for real, for each needed account that is not in hand,** which is each that the table of “Inputs” calls “missing”: first in `docs/work-orders/accounts-found.md`, where T-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that T-09a did not name. Note each place for the hand-back. Then open every source of “Inputs” and note, for each, whose account it carries, what it says on the subject, and the last page that was read. Every website is opened as “How a website is opened” of this folder's README says.
2. **Write these pages,** each as “A framed page” says:

   **One of them stands already and is not written anew:** `group/alevis` (27 December 2026). Its text is `content/en/group/alevis.md`, its record stands in `ingest/selected/communities.json`, its frame in `schema/perspectives.json`; both are printed below as they are. Do not make a second record or a second text for it, also not from an item of the data: an import that brings the same subject joins this record. **What is still to add:** the card `content/tensions/alevis-who-they-are.json` of step 3, whose first reading can now cite both Alevi texts of the page; a text of a Sunni scholar of Turkey on the Alevis; a count of the dead of Çorum, when T-54 has one. Its core has more than 400 words, because it tells the killings of 1937 to 1995 and the state's own answer, for which kind D has no label. Whoever adds a sentence opens the source for it, and two fresh readers read the whole page again.

   | Record | Page |
   |---|---|
   | `group/alevis` | “Alevis” |
   | `group/greek-orthodox` | “Greek Orthodox (Rum)” (Q5602105) |
   | `group/armenians` | “Armenians” (Q2590074) |
   | `group/syriacs-and-assyrians` | “Syriacs and Assyrians” (Q625827) |
   | `group/jews` | “Jews” (Sephardi Jews: Q102251, another record, and it is not this one) |
   | `group/kurds` | “Kurds” (Q12223) |

   **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The labels stand in the order that the engine asks for:

   ```json
   "group/alevis":{"frame":"alevis","kind":"D","order":"strand","labels":["The Alevi community's own account","Academic debate"],"left_to_others":["names given by others"],"way_out":"place/sivas"},
   "group/greek-orthodox":{"frame":"community-greek-orthodox","kind":"D","labels":["The Greek Orthodox (Rum) community's own account","Academic debate"],"left_to_others":["infidels","fifth column"],"way_out":"place/istanbul"},
   "group/armenians":{"frame":"community-armenians","kind":"D","labels":["The Armenian community's own account","Academic debate"],"left_to_others":["infidels","the loyal nation"],"way_out":"place/ani"},
   "group/syriacs-and-assyrians":{"frame":"community-syriacs-and-assyrians","kind":"D","labels":["The Syriac and Assyrian community's own account","Academic debate"],"left_to_others":["Nestorians","Jacobites"],"way_out":"place/midyat"},
   "group/jews":{"frame":"community-jews","kind":"D","labels":["The Jewish community's own account","Academic debate"],"left_to_others":["infidels","dönme"],"way_out":"place/edirne"},
   "group/kurds":{"frame":"community-kurds","kind":"D","labels":["The Kurdish community's own account","Academic debate"],"left_to_others":["mountain Turks"],"way_out":"place/diyarbakir"}
   ```

   What becomes of a label without a source of its holder is said in “A framed page”, step 4: one needed account may stand open with its one sentence; a wished one without a source leaves the row; with two needed ones missing the page waits, and so it does when the missing one is the academic account or that of the Greek Orthodox (Rum) community, which can have no such sentence. Nothing of a page that waits is committed but its record.

   **The records:**

   ```json
   {"id":"group/alevis","kind":"religious-community","label":"The Alevis","imp":2,"desc":"A community of Turkey with worship, poetry and leaders of its own.","tie":"Alevis live in many parts of Turkey.","flags":["contested"],"x":{"frame":"alevis"}},
   {"id":"group/greek-orthodox","kind":"religious-community","label":"Greek Orthodox (Rum)","desc":"The Greek-speaking and Orthodox community that calls itself Rum, today above all in Istanbul.","tie":"The newspaper of the Rum community, Apoyevmatini, is printed in Istanbul.","imp":2,"x":{"frame":"community-greek-orthodox"}},
   {"id":"group/armenians","kind":"people","label":"Armenians","desc":"A people with its own language, alphabet and churches, for centuries in many towns and villages of this land.","tie":"Armenian families lived in Istanbul, Muş and Kars.","imp":2,"x":{"frame":"community-armenians"}},
   {"id":"group/syriacs-and-assyrians","kind":"people","label":"Syriacs and Assyrians","desc":"Christians of the Syriac churches, who speak forms of Aramaic; some call themselves Syriacs, others Assyrians.","tie":"Syriac Christians live at Midyat and in the villages around it.","imp":2,"x":{"frame":"community-syriacs-and-assyrians"}},
   {"id":"group/jews","kind":"religious-community","label":"Jews","desc":"The Jewish communities of this land, among them the Sephardim who came from Spain after 1492.","tie":"Jewish communities lived in Edirne, Çanakkale, Urfa and Istanbul.","imp":2,"x":{"frame":"community-jews"}},
   {"id":"group/kurds","kind":"people","label":"Kurds","desc":"A people with its own languages, above all in the east and south-east, and today in all large towns.","tie":"Kurds live above all in the east and south-east of Turkey.","imp":2,"x":{"frame":"community-kurds"}}
   ```

   “A frame on a record” of this folder's README says where they go. A record that no import made: the row, as it stands here, goes into `ingest/selected/communities.json`, and “Records by hand” says what you add. A record that an import made (a Q number stands in the first table; look in `data/` by it, and take the id from there): the frame goes into `ingest/frames.json`, the label into `labels` and the `desc` into `descs` of `schema/record-fixes.json`, the flag into `contested` where T-04 has not written it, and the kind stays as the import has it. **By the types of 27 December 2026 no import makes a record of Q5602105, Q2590074 and Q625827:** their rows by hand, as printed here, are the records, and nothing about them goes into `schema/record-fixes.json`, where a row that finds nothing stops the run. Where an import made the record under another id, that id stands here, in `frames`, in `ingest/frames.json` and in the name of the text.

   **The page on the Alevis is the example page of kind D** (section 7 of the frames), and it stands. For the other pages: the core tells what is agreed: where people live, languages, since when the community is attested here, what it built and made, and numbers with who counted. Then “The order of these accounts is fixed and says nothing about their weight.”; then the community's own account; then the scholars.

   **`ingest/selected/communities.json` begins here** with `{"v":1,"about":"The communities of the frames that no import made.","by":"<the model>","records":[…]}`, in the shape of `ingest/selected/first.json`.
3. **One card** (`05-editorial-frames.md`, section 5): `content/tensions/alevis-who-they-are.json`, question “Who are the Alevis?”, in the form of “The readings of a tension card” of this folder's README. Two readings, in the order that the engine's check asks for: `The Alevi community's own account` (the declaration of 2017: a faith and a way of its own) and `Academic debate` (the article of 2026, with the scholars whom it names on both sides). In `agreed` stands what nobody disputes: the cem, the dede, the saz, Hacıbektaş. That other Alevis see their way inside Islam is said in the first reading too, with the text of the Cem foundation that the page cites (`source/cem-vakfi-alevilik`). The card hangs on `group/alevis`, because its slug begins with that record's slug.
4. **What binds each record to this land.** A record without `tie`, a level, a region or an edge to a place gets no page, and no check says so. Look at the record that an import made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `group/alevis` | stands with its ties: nothing to write |
   | `group/greek-orthodox` | `tie`: “The newspaper of the Rum community, Apoyevmatini, is printed in Istanbul.” |
   | `group/armenians` | `tie`: “Armenian families lived in Istanbul, Muş and Kars.” |
   | `group/syriacs-and-assyrians` | `tie`: “Syriac Christians live at Midyat and in the villages around it.” |
   | `group/jews` | `tie`: “Jewish communities lived in Edirne, Çanakkale, Urfa and Istanbul.” |
   | `group/kurds` | `tie`: “Kurds live above all in the east and south-east of Turkey.” |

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
- **Alevis:** the law of 1925 and the Bektashi lodges belong to T-55a, Maraş, Çorum and Sivas to T-54, Dersim to T-51. The page on the Alevis tells the killings in short, and links to those pages when they are there.
- **Kurds:** what the armed conflict was belongs to T-53. The core speaks of languages (Kurmanji, Zazaki, and that some speakers of Zazaki call themselves Zaza and not Kurds, with a source), towns, dynasties and books.
- **Greek Orthodox:** the exchange of 1923 has its page: one line and the link. “Rum” is explained once: the word comes from “Roman”.
- **Syriacs and Assyrians:** both names stand in the title and in the first sentence, and the page says which church or body uses which, with the source; the museum does not choose.
- A title of a source that holds the name of an organisation of the hard block is not cited; `https://books.openedition.org/pur/192491` speaks of such organisations by name, and is not used on these pages.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two bodies of one community differ on its name in a way that the title cannot hold;
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `node .engine/tools/check/second-reader.ts <id>` for each page of this order | the `saw` that it prints equals `saw` and `second.saw` of the page's line in `content/reviews/pages.json`: compare the three, because the command ends without a fault when there is no line too. A page that waits ends with 2 and has a row in `docs/work-orders/QUESTIONS.md` instead |
| `python3 -I docs/work-orders/proof.py views core=200-400 account=100-200 content/en/group/greek-orthodox.md content/en/group/armenians.md content/en/group/syriacs-and-assyrians.md content/en/group/jews.md content/en/group/kurds.md` | core 200 to 400 words; two accounts or more, each with a citation and at most 200 words, and at most one that stands open; a WARNING on a short account or on the measure 1.5 is answered by the sentence of “A framed page”, step 3. A page that waits has its row in `docs/work-orders/QUESTIONS.md` and is listed with its reason, not as done. `content/en/group/alevis.md` stands already and is not measured here |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-30a-five.md 9 content/en/group/greek-orthodox.md content/en/group/armenians.md content/en/group/syriacs-and-assyrians.md content/en/group/jews.md content/en/group/kurds.md` | “0 faults”: 0 open and 9 rows for each ready page, which the first cell names, and each page that waits is listed by name with its reason, not as done. The 9 rows: four with the answers that the writer gives before the readers come (“A framed page”, step 17), and one for each of the five tests of step 13, with the reader's answer: page, question or test, the sentence that was looked at, and last the answer. Test 2: migration, conversion and the loss of villages are tied to a cause only by the source that ties them.. `content/en/group/alevis.md` stands already and is not measured here |
| `for p in group/alevis group/greek-orthodox group/armenians group/syriacs-and-assyrians group/jews group/kurds; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where an import made the record, use its id |
| `python3 -I docs/work-orders/proof.py unwritten`, after the build | the sentence “Its page is not written yet.” stands on the letters of `/list/group/` as often as there are records of the class `group` without a page in `dist/`; 0 faults |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the quiet page, without a card with a picture and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; for each account that is missing where you looked, with address and day; which page waits and for what; the answers of both readers; the last page read of each source that ends in a judgment or a count. Also a table by community: record made by whom, own source, academic source, answers of the readers, or why it waits.
