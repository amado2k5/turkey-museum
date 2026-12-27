# T-50b · The Greeks of the Ottoman Empire, 1914 to 1918, the war of 1919 to 1922, and the fire of İzmir

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09; T-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/frames.json`, `schema/record-fixes.json`, `ingest/order.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus; reader A Sonnet, reader B Opus |
| Size | 3 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Who had to leave the coast and Eastern Thrace in 1914, and who was sent to the interior in the war, is told with who counted them, and beside it what scholars, two states and the Greeks of the Black Sea coast say of it.

The landing at İzmir, the war, the burned towns on both sides and the fire of September 1922 are told by the reports of those who inquired at the time, and each side's account stands beside them, with what they say of who set the fire, and that they disagree.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, section 2.15; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “The war of 1919 to 1922; the fire of İzmir (Smyrna), September 1922”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: The armistice of Mudros; the reports of the Inter-Allied commissions of 1919 and 1921; the armistice of Mudanya; the Treaty of Lausanne; counts of the dead and the displaced, each with who counted.
   - Perspectives, in this order: Findings of the Inter-Allied commissions; Academic consensus or debate; Official positions of Greece and Turkey; Greek Orthodox and Armenian accounts; account of the Muslims of western Anatolia.
   - The museum's own words: "the war of 1919 to 1922"; "the Greek army landed at İzmir on 15 May 1919"; "the Turkish army entered İzmir on 9 September 1922"; "the fire that began on 13 September 1922", with who the sources say set it, and that they disagree.
   - Left to those who use them: "War of Independence" and "Asia Minor Catastrophe" stand under the label of who uses them; "liberation"; "occupation"; "catastrophe"; "infidel"; "bandits".

2. **The row “The Greeks of the Ottoman Empire, 1914 to 1918”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Orders of the Ottoman government and of its army; who had to leave the coast and Eastern Thrace in 1914, and who was deported to the interior from 1914 to 1918; the labour battalions; the exchange that the two governments prepared in the summer of 1914; counts of the expelled, the deported and the dead, each with who counted.
   - Perspectives, in this order: Academic consensus or debate; Official position of Turkey; Official position of Greece; Greek Orthodox account.
   - The museum's own words: deported, expelled, killed, fled.
   - Left to those who use them: "genocide" (the page says which scholars' bodies, parliaments and states use it, and that Turkey rejects it).

- **Sources, by whose account they carry:** **The Greeks from 1914 to 1918:** the core from Ladas and Toynbee, each number with who counted (the numbers of 1914 are those of Pallis, whom Ladas cites); the inquiry of 1919, `own/frus-1919-v09-d3.html`, annex, item 1; the American papers of 1917, `modern/frus/volumes/frus1917Supp01v01.xml`, document 13 (the ambassadors at Constantinople on the deportation of Greeks from Samsun, January 1917); Ahmed Emin, `turkeyinworldwar0000ahme`, p. 210 (cited, never shown), a scholar and journalist from Turkey who calls the deportations from the coast a matter of military need: he stands in the academic account with his name, and is **no** voice of the state. Dieterich, `hellenisminasiam0000diet`: **no** for the Greeks, a German scholar. **The war and the fire:** **The core and the findings:** the report of the Inter-Allied commission on Smyrna, `own/frus-1919-v09-d3.html`; the two reports on Yalova, Gemlik and İzmit of 1921, `own/gutenberg-73839.txt`; the papers of the United States of 1922, `own/frus-1922-v02-d331.html` and the documents 334, 336, 337, 338, 343, 812, 813 and 819 beside it; Toynbee, `westernquestioni00toynrich`; the armistices and the treaty, `in.ernet.dli.2015.36231`. **Greece:** its delegate before the Council in the same paper of 1919: **yes**. **Turkey:** the book of its Permanent Bureau at Lausanne, `greekatrocitiesi00lausiala`: **yes** for 1919; Mustafa Kemal's speech, `speechdeliveredg010347mbp`: **yes** for the war, and it does not speak of the fire (searched on 27 December 2026). **Own accounts, yes and no:** the archive of Kapoli, `source/kapoli-archive`, Oeconomos, `martyrdomofsmyrn00oecouoft`, and the Black Book, `blackbooktragedy00281prich`: **yes** for the Greek Orthodox; Oeconomos only where he speaks himself, in the preface, or prints a Greek of Asia Minor; the addresses of the people of Aydın, Nazilli, Tire and Menemen in the book of Lausanne: **yes** for the Muslims; Halide Edib, `turkeyfaceswesta010382mbp`: **no** for the people of western Anatolia, she came from Istanbul and stands in the core with her name. A book named by its folder stands below `$MUSEUM_RAW/books-public-domain/archive-org/`, a path that begins `modern/` or `official/` below `$MUSEUM_RAW`, a path that begins `own/` is a file of `$MUSEUM_OWN_RAW` (“A book of the harvest” of this folder's README).
- **Each account has its document, and is needed or wished** (“A framed page”, step 4). The last column says where the document was on 27 December 2026 and, with page or paragraph, what it says on the subject. **In hand** is only what was opened and read and speaks of the matter: “harvest”, “opened on …” and “in the museum”. “Missing” is everything else: a text that was not found, not read, or is silent. **Your documents come from this table first and then from `docs/work-orders/accounts-found.md` (T-09a);** when both have one for an account, the open one that speaks most directly on the subject comes first, and both may be cited.

  | Page | Label | Needed or wished | Document | Where |
  |---|---|---|---|---|
  | `the-greeks-of-the-ottoman-empire-1914-to-1918` | `Academic debate` | needed | Ladas, `source/ladas-exchange`; Pitsos and Dalègre, `source/pitsos-dalegre`; Arnold J. Toynbee, The Western Question in Greece and Turkey (1922), `westernquestioni00toynrich` | in the museum: Ladas, p. 14 to 16 (the aim of the Young Turks, and the numbers of 1914 after Pallis) and p. 440 and 441; the study, §5 (from the end of 1913 to the labour battalions); harvest: Toynbee, p. 139 to 142 (the spring of 1914 at Bergama and on the coast, the refugees from the Balkans before it, the notes of June and July 1914) |
  | `the-greeks-of-the-ottoman-empire-1914-to-1918` | `Official position of Turkey` | needed | none known. Mustafa Kemal's speech of 1927, `speechdeliveredg010347mbp`, in the section on the Pontus question, says of the war years that Greek villages near Samsun were full of arms from abroad, and is silent on who was expelled or deported; `own/mfa-events-of-1915.html` was searched and does not name the Greeks | missing |
  | `the-greeks-of-the-ottoman-empire-1914-to-1918` | `Official position of Greece` | wished | Venizelos before the Council, 8 November 1919, and the Greek observer in annex II, `own/frus-1919-v09-d3.html` | in the museum (`source/smyrna-inquiry-1919`): p. 42 (300,000 refugees from Asia Minor in Greece since May 1914), p. 58 and 59 (persecuted in 1914 and in the war), p. 67 (driven out after 1914, and their property seized) |
  | `the-greeks-of-the-ottoman-empire-1914-to-1918` | `The Greek Orthodox (Rum) community's own account` | needed | Central Council of Pontus, Black Book: the Tragedy of Pontus, 1914 to 1922 (Athens 1922), `blackbooktragedy00281prich` | harvest: the preface of 14 January 1922 (a plan of the Ottoman government since 1914, by their word) and the general table of the communities, churches, schools and people lost in six dioceses, from the archives of the Ecumenical Patriarchate. The table counts the war and the years after it together, and the page says so |
  | `the-war-of-1919-to-1922`, `the-fire-of-izmir-1922` | `Finding of the Inter-Allied commissions` | needed for `the-war-of-1919-to-1922`; else wished | Report of the Inter-Allied commission of inquiry on Smyrna, 1919, `own/frus-1919-v09-d3.html`; Reports on atrocities in the districts of Yalova and Guemlek and in the Ismid peninsula, Cmd. 1478 (1921), `own/gutenberg-73839.txt` | in the museum (`source/smyrna-inquiry-1919`, `source/yalova-inquiry-1921`): 1919, §15 and 16 (the landing of 15 May), §32 to 34 (Aydın), §41 (Bergama), §42 (Menemen), part II, item 7 (who is held responsible), annex II, item 12 (the Greek delegate objects); 1921, first report §6 to 8, second report §1 and 3. Neither speaks of 1922: on the page of the fire the label is left off |
  | `the-war-of-1919-to-1922` | `Academic debate` | needed | Stephen Pericles Ladas, The Exchange of Minorities (1932), `source/ladas-exchange`; Nicolas Pitsos and Joëlle Dalègre, introduction to Cahiers balkaniques 50 (2024), `source/pitsos-dalegre` | in the museum: Ladas, p. 441 (the war and the flight), and the study, §5 (1919 to 1922) |
  | `the-war-of-1919-to-1922` | `Official position of Greece` | needed | Statement of the Greek delegate and of Venizelos before the Council, `own/frus-1919-v09-d3.html`, p. 40 and 41 | in the museum: the troops, the part of the Turkish governor, the heavy penalties that Greek courts gave |
  | `the-war-of-1919-to-1922` | `Official position of Turkey` | needed | Permanent Bureau of the Turkish Congress at Lausanne, Greek Atrocities in the Vilayet of Smyrna, May to July 1919, `greekatrocitiesi00lausiala` | harvest: the official reports printed there, the inquiry p. 58, the governor of Aydın p. 72 and following |
  | `the-war-of-1919-to-1922` | `The Greek Orthodox (Rum) community's own account` | needed | The archive of Kapoli, `source/kapoli-archive`; Oeconomos, The Martyrdom of Smyrna (1922), `martyrdomofsmyrn00oecouoft`; the Black Book, `blackbooktragedy00281prich` | in the museum: Kapoli, §1 to 21 (words of refugees from Asia Minor); harvest: the Black Book of the Central Council of Pontus on the Black Sea coast; Oeconomos, preface, p. 9 and following |
  | `the-war-of-1919-to-1922` | `The Muslims of western Anatolia's own account` | needed | Address of the people of Aydın, of the muftis of Nazilli and Tire and of the notables of Menemen to the representatives of the Allies, in `greekatrocitiesi00lausiala` | harvest: p. 56 and following (Menemen, the killing of June 1919) |
  | `the-war-of-1919-to-1922` | `The Armenian community's own account` | wished | none known | missing |
  | `the-fire-of-izmir-1922` | `Academic debate` | needed | Catherine Halley, September 1922: The Great Fire of Smyrna, JSTOR Daily, 2022, `source/halley-smyrna`; Ladas, `source/ladas-exchange` | in the museum: Halley (who set the fire stays contested; the Turkish history names Greeks and Armenians, the Greek accounts the Turks); Ladas, p. 441 |
  | `the-fire-of-izmir-1922` | `Official position of Turkey` | needed | none known: Halley reports what the official history says, and a report is no statement. The speech of 1927 was searched and does not speak of the fire | missing |
  | `the-fire-of-izmir-1922` | `Official position of Greece` | wished | none known | missing |
  | `the-fire-of-izmir-1922` | `The Greek Orthodox (Rum) community's own account` | needed | Oeconomos, The Martyrdom of Smyrna (1922), `martyrdomofsmyrn00oecouoft`, preface and chapter III | harvest: p. 9 and following (a Greek scholar in London on the burning of the city and whom he holds responsible), and in chapter III the word of the Metropolitan of Ephesus on the death of Chrysostomos (chapter III, part 6). The rest of the book is the work of American, British and French witnesses and belongs to the core. A survivor's text is better: look for one first |
  | `the-fire-of-izmir-1922` | `The Armenian community's own account` | needed | none known | missing |
  | `the-fire-of-izmir-1922` | `The Muslims of western Anatolia's own account` | wished | none known on the days of the fire | missing |

  **What is not in hand today,** by `proof.py sources`: **Waits today, a warning and no decision,** because T-09a and step 1 look first: `the-fire-of-izmir-1922`: without `Official position of Turkey` and without the Armenian account. Look at: the telegrams of the Ankara government of September 1922 in the minutes of the Assembly, `official/tbmm/`, and in the American papers, documents 336 to 343; the fire brigade's report that the literature names; Armenian survivors of Smyrna whose texts are open; the site Houshamadyan (row 16 of the leads). **One gap:** `the-greeks-of-the-ottoman-empire-1914-to-1918`: without `Official position of Turkey`. Look at: the ministry's statements of 19 May and of 14 September of any year on the Greeks and on Pontus, its answers to parliaments, the Ottoman note of April 1914 that Emin cites on p. 60. **Every needed account in hand:** `the-war-of-1919-to-1922`. A wished account that is missing leaves the row of its page, and the closing part names it.
- **Example, for the form:** `content/en/event/exchange-of-populations-1923.md` with its `.cites.json`, its entry in `frames` of `schema/perspectives.json`, its card `content/tensions/exchange-of-populations-1923-rescue-or-uprooting.json`, its lines in `content/reviews/pages.json`. Two readers have passed it.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `ingest/frames.json` and `schema/record-fixes.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it. A page without a record gets it by “Records by hand”, in `ingest/selected/the-war-of-1919-to-1922.json` with the step `{ "name": "the-war-of-1919-to-1922", "run": "selected", "stage": "library", "list": "the-war-of-1919-to-1922" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/T-50b-the-war-of-1919-to-1922` from `main`. **First look, for real, for each needed account that is not in hand,** which is each that the table of “Inputs” calls “missing”: first in `docs/work-orders/accounts-found.md`, where T-09a wrote what it found; then, only for an account that stands there in the second table or nowhere, in the places of “Where an open source is looked for” of this folder's README that T-09a did not name. Note each place for the hand-back. Then open every source of “Inputs” and note, for each, whose account it carries, what it says on the subject, and the last page that was read. Every website is opened as “How a website is opened” of this folder's README says.
2. **Write these pages,** each as “A framed page” says:

   | Record | Page |
   |---|---|
   | `event/the-greeks-of-the-ottoman-empire-1914-to-1918` | “The Greeks of the Ottoman Empire, 1914 to 1918” (Q911233) |
   | `event/the-war-of-1919-to-1922` | “The war of 1919 to 1922” (Q87138) |
   | `event/the-fire-of-izmir-1922` | “The fire of İzmir (Smyrna), September 1922” (Q1205622) |

   **The frames,** for `frames` of `schema/perspectives.json`, letter by letter, and each label also into `labels`. The labels stand in the order that the engine asks for:

   ```json
   "event/the-greeks-of-the-ottoman-empire-1914-to-1918":{"frame":"the-greeks-of-the-ottoman-empire-1914-to-1918","kind":"A","order":"modern","labels":["Academic debate","Official position of Turkey","Official position of Greece","The Greek Orthodox (Rum) community's own account"],"left_to_others":["genocide"],"way_out":"area/aegean-region"},
   "event/the-war-of-1919-to-1922":{"frame":"war-of-1919-to-1922","kind":"A","order":"modern","labels":["Finding of the Inter-Allied commissions","Academic debate","Official position of Greece","Official position of Turkey","The Greek Orthodox (Rum) community's own account","The Armenian community's own account","The Muslims of western Anatolia's own account"],"left_to_others":["War of Independence","Asia Minor Catastrophe","liberation","occupation","catastrophe","infidel","bandits"],"way_out":"place/izmir"},
   "event/the-fire-of-izmir-1922":{"frame":"war-of-1919-to-1922","kind":"A","order":"modern","labels":["Academic debate","Official position of Greece","Official position of Turkey","The Greek Orthodox (Rum) community's own account","The Armenian community's own account","The Muslims of western Anatolia's own account"],"left_to_others":["War of Independence","Asia Minor Catastrophe","liberation","occupation","catastrophe","infidel","bandits"],"way_out":"place/izmir"}
   ```

   What becomes of a label without a source of its holder is said in “A framed page”, step 4: one needed account may stand open with its one sentence; a wished one without a source leaves the row; with two needed ones missing the page waits, and so it does when the missing one is the academic account or that of the Greek Orthodox (Rum) community, which can have no such sentence. Nothing of a page that waits is committed but its record.

   **The records:**

   ```json
   {"id":"event/the-greeks-of-the-ottoman-empire-1914-to-1918","kind":"expulsion","label":"The Greeks of the Ottoman Empire, 1914 to 1918","desc":"The expulsion and the deportation of Greek Orthodox people of the Ottoman Empire from 1914 to 1918.","imp":2,"flags":["contested"],"x":{"frame":"the-greeks-of-the-ottoman-empire-1914-to-1918"}},
   {"id":"event/the-war-of-1919-to-1922","kind":"war","label":"The war of 1919 to 1922","desc":"The war between the Greek army and the government at Ankara in Anatolia.","imp":1,"flags":["contested"],"x":{"frame":"war-of-1919-to-1922"}},
   {"id":"event/the-fire-of-izmir-1922","kind":"event","label":"The fire of İzmir (Smyrna), September 1922","desc":"The fire that began on 13 September 1922 and burned a large part of the city.","imp":2,"flags":["contested"],"x":{"frame":"war-of-1919-to-1922"}}
   ```

   “A frame on a record” of this folder's README says where they go. A record that no import made: the row, as it stands here, goes into `ingest/selected/the-war-of-1919-to-1922.json`, and “Records by hand” says what you add. A record that an import made (a Q number stands in the first table; look in `data/` by it, and take the id from there): the frame goes into `ingest/frames.json`, the label into `labels` and the `desc` into `descs` of `schema/record-fixes.json`, the flag into `contested` where T-04 has not written it, and the kind stays as the import has it. **By the types of 27 December 2026 no import makes a record of Q911233 and Q1205622:** their rows by hand, as printed here, are the records, with the years of step 4, and nothing about them goes into `schema/record-fixes.json`, where a row that finds nothing stops the run. Where an import made the record under another id, that id stands here, in `frames`, in `ingest/frames.json` and in the name of the text.

   **The design names one page for the war and the fire** (`03-information-architecture.md`, §2.15) and the frames one row. This order makes two pages with that frame, because the needed accounts of the two are different: the war is not kept waiting by the fire. The page on the war has one paragraph on the fire in the museum's words, and the link when that page is read. Write the war first, then `event/the-greeks-of-the-ottoman-empire-1914-to-1918`, then the fire.

   **The page on the years 1914 to 1918** ends with the armistice of October 1918. The item in the data, Q911233, runs from 1913 to 1922, and no import makes a record of it: the row by hand has `start` 1914 and `end` 1918, and there is nothing to repair. One sentence with a link leads to the page of the war, one to the page of 1923, one to the page of 1915. The item on the Greeks of Pontus (Q3567911) gets no page: its subject is told here and on the page of the war, its record keeps `contested`, and the hand-back says so. **The word “genocide”** stands only in the academic account, or in the account of a state that uses it, each time with who used it, when, and in which document: look first at the resolution of the association of genocide scholars of December 2007, at the laws of the Greek parliament of 1994 and 1998 and at the vote of the Swedish parliament of 2010. None of them has been opened yet: one that you cannot open is not written. That Turkey rejects the word is written with a statement of Turkey that speaks of the Greeks. If none is found, the closing part says that the museum has read none.
3. No tension card belongs to this order by section 5 of the frames. What each source says of who set the fire stands on the page itself, one account below the other.
4. **What binds each record to this land.** A record without `tie`, a level, a region or an edge to a place gets no page, and no check says so. Look at the record that an import made; where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `event/the-greeks-of-the-ottoman-empire-1914-to-1918` | `start` 1914, `end` 1918, `["in_area","area/marmara-region"]`, `["in_area","area/aegean-region"]`, `["in_area","area/black-sea-region"]` |
   | `event/the-war-of-1919-to-1922` | `start` 1919, `end` 1922, `["in_area","area/aegean-region"]` |
   | `event/the-fire-of-izmir-1922` | `start` 1922, `["occurred_at","place/izmir"]` |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says.
5. Count the needed accounts that are still missing, by “A framed page”, step 4: write the sentence of the one gap where the label can have one, or let the page wait and write its row, “`<class>/<slug>` waits: <reason>”, into `docs/work-orders/QUESTIONS.md`. Ask `ground-work` once for the sources that are missing. A page with one gap does not wait for the answer.
6. The writer answers the four questions of “A framed page”, step 17, for each page. Then two fresh readers for each page and each card, one after the other, named by model and role. Repair, read again, and write the lines into `content/reviews/pages.json`. Then run the import once more, because it takes `below-floor` from the records of `ingest/frames.json`; then `private:check`, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- One study alone is no consensus: the label is then `Academic debate`. An official position never rests on a text that is silent on the matter.
- “Deported, expelled, killed, fled” are the museum's words for 1914 to 1918. The refugees from the Balkans, and what had been done to them, stand in the core before the spring of 1914, with their number and who counted, and never as a reason that excuses it.
- “The fire that began on 13 September 1922”: who set it, only as what a named source says, and that they disagree.
- The burned villages of Yalova and İzmit, of Aydın and of the retreat of 1922 are told with who counted and who burned by that count, Muslims and Christians alike and in the same words.
- Turkish and Greek names of a town both stand: İzmir and Smyrna, Aydın and Aidin.
- The Armenian account leaves the row of the war's page while no text of it is read; the closing part says so.
- The page of 1923 tells the same weeks: the two must not contradict each other in a day or a number.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a commission's report names a guilty side and its annex holds the objection of that side: both stand, or ask;
- a number of the dead of the fire has no counter;
- the two readers give different answers to one of the five questions, twice in a row.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | passes |
| `node .engine/tools/check/second-reader.ts <id>` for each page of this order | the `saw` that it prints equals `saw` and `second.saw` of the page's line in `content/reviews/pages.json`: compare the three, because the command ends without a fault when there is no line too. A page that waits ends with 2 and has a row in `docs/work-orders/QUESTIONS.md` instead |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/the-greeks-of-the-ottoman-empire-1914-to-1918.md content/en/event/the-war-of-1919-to-1922.md content/en/event/the-fire-of-izmir-1922.md` | core 300 to 600 words; two accounts or more, each with a citation and at most 200 words, and at most one that stands open; a WARNING on a short account or on the measure 1.5 is answered by the sentence of “A framed page”, step 3. A page that waits has its row in `docs/work-orders/QUESTIONS.md` and is listed with its reason, not as done |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-50b-five.md 9 content/en/event/the-greeks-of-the-ottoman-empire-1914-to-1918.md content/en/event/the-war-of-1919-to-1922.md content/en/event/the-fire-of-izmir-1922.md` | “0 faults”: 0 open and 9 rows for each ready page, which the first cell names, and each page that waits is listed by name with its reason, not as done. The 9 rows: four with the answers that the writer gives before the readers come (“A framed page”, step 17), and one for each of the five tests of step 13, with the reader's answer: page, question or test, the sentence that was looked at, and last the answer. Test 2: the deportations of the war years are tied to an order of the government only where a source names the order; the landing of 15 May 1919 is tied to the killing that day by the commission's report, §15 and 16, and by nothing else. |
| `for p in event/the-greeks-of-the-ottoman-empire-1914-to-1918 event/the-war-of-1919-to-1922 event/the-fire-of-izmir-1922; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where an import made the record, use its id |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the quiet page, without a card with a picture and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; for each account that is missing where you looked, with address and day; which page waits and for what; the answers of both readers; the last page read of each source that ends in a judgment or a count.
