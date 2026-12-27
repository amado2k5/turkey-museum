# T-61 · Search

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09; T-31 for the scripts |
| May run beside | every other order of group B; it changes `schema/search.json` and `schema/search-guides.json`, which no other order touches |
| Model | Sonnet |
| Size | 50 guides, 20 typed queries or more and 40 known people (the floors that T-71 sets), and a list of 200 questions |
| Second reader | no |

## Goal

Whoever types a name finds it: “Istanbul”, “İstanbul”, “Constantinople”, “Κωνσταντινούπολη”, “Diyarbekir”, “Amed”, “Կարին”, “قونيه”. A question that the museum cannot answer gets an honest sentence.

## Read

- `docs/engineering/03-information-architecture.md`, section 2.21: the exact words of each state, and the spellings that are one; `docs/engineering/02-journeys.md`, sections 2.6 to 2.8.
- The engine's `docs/engineering/02-architecture.md`, the rows on search and guides, and `site/lib/guides.ts`: the form of the guides.

## Inputs

- `schema/search.json` of the slice: `words`, `article`, `folds`. The museum has no `schema/search-guides.json` yet: the slice's typed queries stand where `museum.json` counts them; `grep -rn typed_queries .engine/tools/check` shows where the check reads them.
- The records of T-02 to T-09 and their names; `x.level_names`, from which the files `/find/levels/` are made.
- **Example** of a row of the 200: `| Διδυμότειχο | Greek | a town of another land | none | none | rightly-none |` and `| Kaisareia | Latin letters | an old name | place/kayseri | place/kayseri | came-first |`. **Example** of `schema/search-guides.json`: `{"about":"…","guides":[{"words":["seljuks","selçuklular"],"other":["سلجوقيان"],"title":"The Seljuks of Rum","to":["state/seljuks-of-rum","place/konya","story/a-sun-and-a-lion-on-a-coin"]}],"first":[{"words":["antioch"],"to":["place/antakya"]}],"start":{"people":{"person/<slug>":1237}},"typed":[["Konya","/place/konya/"]]}`.
- **Files that this order writes:** `schema/search.json`; `schema/search-guides.json`, new; `docs/work-orders/search-200.md`; `docs/work-orders/proof/T-61-search.mjs`; `ingest/reports/private-lists.json`. Not to be touched: the engine's index and its scripts.

## Steps

1. Branch `wo/T-61-search` from `main`.
2. Write `docs/work-orders/search-200.md`: one table with 200 questions as people ask them: the words, script and language, the kind, the id of the page that must be the first answer (“none” for the ten that are nonsense words or places of other lands: no question is written for a person who has no record), the id that came first, and last the verdict: `came-first`, `rightly-none`, or the reason of the miss. At least 50 Turkish with and without the letters ç, ğ, ı, ö, ş, ü; 20 Kurdish; 20 in Greek letters; 20 in Armenian letters; 15 in Arabic letters, Ottoman spellings among them; 8 in Hebrew; 8 in Syriac; 20 ancient names in Latin and Greek spellings; 15 transliterations with dots, hooks and macrons and the same without; 14 villages with an older name; 10 that must find nothing.
3. Spellings that are one go into `schema/search.json`, as section 2.21 lists them. One fold at a time: run the 200 questions after each, and drop a fold that breaks an answer. The dotless i and the marks that the engine folds already need no row.
4. Write 50 guides into `schema/search-guides.json`: the words that people type, a plain title, and two to four pages. Every level, every region and every word of the header has one: 13, 7 and 6; the other 24 are the states, cities and peoples of importance 1, by the number of their sources, the most first.
5. `first`: for each name that several records share (Antioch, Ankara, Caesarea, Selim, Osman), the page that comes first, with a reason in the pull request.
6. `start.people`: 40 known people from at least nine levels and all seven regions, at least ten women among them, none under a frame, none who may be living. `typed`: 20 questions of the list or more, with their answers; those of the slice stay.
7. Write `docs/work-orders/proof/T-61-search.mjs`: it asks the names index of `dist/` with the functions that the engine's own check uses (`answer` and `lookup` of the engine's `site/scripts/search-keys.js`; pattern: `tools/check/search.ts`) and writes the last two columns. Run it on the built site, repair, and run it again.
8. For ten old names of the list look at `/find/`: the answer says “<old name>: its name at the level <level>” and opens the place at that band.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A word that a frame leaves to its users leads to the page of the subject, and is never the title or the first line of the answer. “Smyrna”, “Dersim”, “Kurdistan”, “Alexandretta” and “Constantinople” each find their page, once it is read.
- A question for a blocked organisation finds nothing, and no guide mentions that something was left out. Such a question, or one for any person without a record, is not written into the list.
- No question of a real visitor is copied: the list is invented, and says so.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a private person who may be living is found by a name that the museum should not know;
- a fold for Turkish breaks a Kurdish or an Arabic name, or the other way round.

## Done when

| Command | Result |
|---|---|
| `node docs/work-orders/proof/T-61-search.mjs`, then `python3 -I docs/work-orders/proof.py table docs/work-orders/search-200.md 200` | 200 rows, 0 open |
| `grep -c -e came-first -e rightly-none docs/work-orders/search-200.md` | 190 or more; the 10 that must find nothing are all right |
| `python3 -I -c "import json;d=json.load(open('schema/search-guides.json'));print(len(d['guides']),len(d['start']['people']),len(d['typed']))"` | 50 or more, 40 and 20 or more; `npm run check` refuses a guide that leads to no record |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: the result by script and kind of question; the folds that were dropped, and why.
