# T-40a · Stories 10 to 19

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-40 |
| May run beside | every other order of group B; it shares `ingest/own-manifest.jsonl`, `ingest/alt.json`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus |
| Size | 10 stories of 600 to 1,200 words, each with five to eight parts. Counted from the list of T-40 |
| Second reader | no: no story touches a subject of the frames |

## Goal

Ten more stories stand open: the numbers 10 to 19 of the list. With them the museum has twenty, and each level and each region is in one of them.

## Read

- `docs/engineering/03-information-architecture.md`, section 2.17; `docs/engineering/02-journeys.md`, sections 2.1 to 2.3.
- T-40, steps 7 and 8, and its rules: they bind this order too.
- “A text and its citations” and “The proof of a content order” of this folder's README.

## Inputs

- `docs/work-orders/stories-for-the-founder.md`, the numbers 10 to 19: title, line, kind, stops by record id, sources; `docs/work-orders/stories.json`.
- **Example:** the nine stories of T-40, and `content/en/story/a-sun-and-a-lion-on-a-coin.md` for the form of the file.
- Record class: `story`, made by the build from the file; no record of another class is changed.
- **Files that this order writes:** `content/en/story/<slug>.md` with its `.cites.json`, one for each story; `docs/work-orders/stories.json`, only where a stop is replaced; rows of `ingest/alt.json`; `ingest/own-manifest.jsonl`; `ingest/reports/private-lists.json`; for a new source `schema/sources.json` and what `ingest base` makes of it.

## Steps

1. Branch `wo/T-40a-stories-10-to-19` from `main`. Look that each stop still has its record and no frame. A stop that has gone is replaced by the next full record of the same region and level, by the alphabet; if fewer than five are left, stop that story and write a question.
2. Write each story as T-40, step 7, says.
3. Read each story aloud against its sources. A sentence that no source carries goes out. Look at all twenty titles and lines together: no two begin with the same words.
4. Build; look at `/story/`, each new page at 390, 844 × 390 and 1440 pixels, and the pages of the levels that now list it; `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The title, the kind and the stops are those of the list; only a stop whose record has gone is replaced, as step 1 says. Nobody swaps one story for another.
- No sentence on a subject of the frames beyond one dated line.
- No “imagine”, no invented speech, no feeling put into a person of the past.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the material shows that a story touches a subject of the frames after all: it goes out of the list, and the question names it.

## Done when

| Command | Result |
|---|---|
| `git diff --name-only --diff-filter=A main...HEAD -- content/en/story` piped to `grep -c '\.md$'` | ten: the numbers 10 to 19 of the list, or fewer with a row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py stories` | no fault, also after a stop was replaced |
| `python3 -I docs/work-orders/proof.py parts` with the new stories | no fault; each has 600 to 1,200 words and five to eight parts, and each part has a citation |
| `python3 -I docs/work-orders/proof.py cited 5/3` with the new stories | 5 citations or more and 3 sources or more in each |
| `for f in content/en/story/*.md; do s=$(basename $f .md); if ! test -f dist/story/$s/index.html; then echo $s; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md` |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words, parts and sources of each story.
