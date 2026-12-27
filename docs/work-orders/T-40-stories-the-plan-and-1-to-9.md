# T-40 · Stories: the choice of nineteen, and the first nine

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09; T-07 for the roads |
| May run beside | every other order of group B; it shares `ingest/own-manifest.jsonl`, `ingest/alt.json`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus |
| Size | 1 story to look at, a list of 30 candidates, 19 chosen, 9 written, each of 600 to 1,200 words. Counted from the floor of 20 stories that T-71 sets for the opening, less the one that stands |
| Second reader | no: no story of this list touches a subject of the frames |

## Goal

The next nineteen stories are chosen by count from what the museum really holds, so that every level and every region has its stories, and the first nine of them stand open. Each goes through real places level by level, or follows one question.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.7 and 2.17; `docs/engineering/01-concept.md`, sections 1 to 5; `docs/engineering/02-journeys.md`, sections 2.1 to 2.3.
- `docs/engineering/05-editorial-frames.md`, section 2: the subjects that are never in the list.
- “A text and its citations” and “The proof of a content order” of this folder's README.

## Inputs

- The slice's story: `content/en/story/a-sun-and-a-lion-on-a-coin.md` with its `.cites.json`. It is the example: the head has `by`, `written`, `title`, `kind` and `line`; a part has `:: place`, `:: period`, `:: picture` and `:: see`.
- `docs/work-orders/accounts.md`, and the table of records by level and region in `docs/work-orders/missing.md`, both of T-09.
- **The decision of 27 December 2026:** the 30 candidates are found by the rule of step 3 and the 19 chosen by that of step 5, not by hand.
- **Files that this order writes:** `docs/work-orders/stories.json`, for example `{"stories":[{"title":"…","line":"…","kind":"a craft","stops":["object/…","place/…"],"sources":["source/…"],"taken":1}]}`, where `taken` is 1 to 19 or left out; `docs/work-orders/proof/T-40-choose.py`; `docs/work-orders/stories-for-the-founder.md`; `content/en/story/<slug>.md` with its `.cites.json`, one for each of the nine; rows of `ingest/alt.json`; `ingest/own-manifest.jsonl`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it.

## Steps

1. Branch `wo/T-40-stories` from `main`.
2. Open `/story/a-sun-and-a-lion-on-a-coin/`: each `:: see` still leads to a record after T-05 gave the coins new ids. Repair what does not; change no sentence.
3. **Find 30 candidates by count,** five of each kind. For each kind list the heads, the highest count first; of two with the same count the first by the alphabet. Leave out every head and every stop that has the flag `contested`, a frame, or a subject of section 2 of the frames. A head needs five stops with a record. Take the first five heads of each kind; of a head with more than eight stops take the eight with the most sources in `src`.

   | Kind | Head | Its stops | The count that ranks it | Title |
   |---|---|---|---|---|
   | a town | a `place` | the records of the class `monument` with `located_in` to it | the levels that they touch, and then those monuments | <Place>, level by level |
   | a road | a `route` | its `stops` that have an `id` | those stops | Along <the road> |
   | a craft | a kind of `object` | the places and monuments of its `found_at` and `made_in`, and the objects themselves | the objects of that kind | <The kind, plural>, from place to place |
   | a life | a `person` of importance 1 or 2 who died before 1946 | the places, monuments, events, objects and works that the record is tied to | those records | <Person>: a life in places |
   | a river | a `place` of the kind `river` | the towns, sites and monuments that the article on the river in the English Wikipedia names as lying on it, in the order from its source to its mouth | those records | Down the <river> |
   | a book | a `source` of the kind `book` | the places, monuments, objects and persons whose `src` or whose account names the book | those records | What <author> saw, or: What <book> tells |

   If a kind has fewer than five heads, the next heads of the other kinds fill its places in turn, in the order of this table. Then look at the whole: each of the thirteen levels is touched once or more, each of the seven regions twice or more, and no more than ten candidates lie in one region. While a level or a region is short, take the next head down the lists, kind by kind in the order of the table, that touches it, in place of the lowest candidate whose loss makes nothing short. While a region has more than ten, its lowest candidate gives way to the next head that lies elsewhere. A candidate **lies in** the region that holds more than half of its stops, and **touches** every level and every region that a stop has. The one line of each says what is told, without a judgment.
4. A stop counts as **full** when its record exists and has two sources or more in `src`. `proof.py stories` prints for each candidate the region that it lies in and its full stops, and for all together the levels and regions.
5. **Choose nineteen by this rule,** with a small script, `docs/work-orders/proof/T-40-choose.py`, that reads `stories.json` and writes `taken`. (a) What is still missing: each level that no chosen story touches counts 1; each region counts 2, less the chosen stories that touch it, never below 0. The slice's story counts as chosen from the start. (b) Take the candidate that fills the most of what is missing. (c) If two fill the same, take the one with more full stops. (d) If they are still equal, take the first by the alphabet of the titles. (e) Skip a candidate that would make more than six of the twenty stories, the slice's among them, lie in one region. (f) When nothing is missing, go on with (c), (d) and (e) until there are nineteen.
6. Write `docs/work-orders/stories-for-the-founder.md`: the nineteen, numbered 1 to 19 in the order in which the rule took them, each with its row of step 4, its stops and its sources; then the eleven that were not taken. The list is for the founder's information: name it in the pull request. Nobody waits for an answer. This order writes 1 to 9, T-40a 10 to 19.
7. **Write each of the nine,** in one file `content/en/story/<slug>.md`:

   - `kind`: `walk` for a town, a road and a river; `exhibit` for a craft and a book; `tour` for a life. The kind `long-view` is not used.
   - An opening of 40 to 80 words that says what is told and in which order. **A story that follows one place starts at the newest level and goes down;** any other order is said in the opening (section 2.17).
   - Five to eight parts, each of 80 to 180 words, with its place, its level, the records it names, and one citation or more; the first two name a picture, a place or a record. The whole has 600 to 1,200 words and three sources or more.
   - A road and a town give the distance between the stops, as `proof.py road` prints it from the positions of the records (a straight line: say “about”). A life goes by dates. A craft shows the thing, the hand and the tool, each from a source. A river goes from its source to its mouth.
   - A picture for a part only when it passed its look and has its row in `ingest/alt.json`.
8. Read each story aloud against its sources. A sentence that no source carries goes out. Two of the nine are read once more for the journey 2.1, a child of about ten: a word that a child would not know is said in plain words in the same sentence.
9. Build; look at `/story/`, each new page at 390, 844 × 390 and 1440 pixels, Down and Up between the parts, and the pages of the levels that now list it; `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A subject of the frames, section 2, is never in the list, and no stop is a page under a frame: nothing on 1915, 1919 to 1923, Dersim, Thrace, the tax, September 1955, Cyprus, Hatay before 1939, the coups or the conflict since 1984; no Abraham at Urfa, no Seven Sleepers, no ark, no house of Mary, no Homer’s Troy as told by the poem.
- A candidate without five stops that have a record is no candidate.
- The rule gives the list. Nobody puts Istanbul or Göbekli Tepe into it by taste.
- No “imagine”, no invented speech, no feeling put into a person of the past.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- fewer than 30 candidates can be found, or the rule ends with a level or a region still missing: hand over what there is, with the levels and regions that are thin;
- the material shows that a story touches a subject of the frames after all: it goes out of the list, and the question names it.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py stories` | no fault: 30 candidates, 19 of them numbered, no stop without a record; the candidates, and the chosen with the slice's story, touch each level once or more and each region twice or more; at most 10 of the candidates and 6 of the twenty lie in one region |
| `python3 -I docs/work-orders/proof/T-40-choose.py`, run twice, then `git diff --stat docs/work-orders/stories.json` | empty: the same nineteen in the same order |
| `git diff --name-only --diff-filter=A main...HEAD -- content/en/story` piped to `grep -c '\.md$'` | nine: the numbers 1 to 9 of the list, or fewer with a row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py parts` with the slice's story and the new ones | no fault; each new one has 600 to 1,200 words and five to eight parts, and each part has a citation |
| `python3 -I docs/work-orders/proof.py cited 5/3` with the new stories | 5 citations or more and 3 sources or more in each |
| `for f in content/en/story/*.md; do s=$(basename $f .md); if ! test -f dist/story/$s/index.html; then echo $s; fi; done`, after the build | prints nothing |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the nineteen by title and line, for the founder's information; words, parts and sources of each story written.
