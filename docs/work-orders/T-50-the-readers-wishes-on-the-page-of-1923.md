# T-50 · The page of 1923: what its two readers still wished

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09 |
| May run beside | every other order of group B; it shares `content/reviews/pages.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` with what `ingest base` makes of it (“Files that several orders write”) |
| Model | Opus; reader A Sonnet, reader B Opus |
| Size | 1 page, two or three sentences. Counted from the notes of the two readers |
| Second reader | yes, both fresh readers read the page again, whole, with the sources open |

## Goal

The finished page on the exchange of populations tells its months in the right order and says plainly what is known of the inquiry that was agreed in June 1922. Nothing else of the page and nothing of its card changes.

## Read

- “A framed page” and “A text and its citations” of this folder's README.
- `content/en/event/exchange-of-populations-1923.md` and its `.cites.json`, whole; its lines in `content/reviews/pages.json`.

## Inputs

- **The page is finished and two readers have passed it.** This is the only order that may change its text. Its frame, its labels, its accounts and its card `content/tensions/exchange-of-populations-1923-rescue-or-uprooting.json` stay to the letter.
- **The wishes of the readers:** (1) the sentence “In the autumn of 1922 the Greeks of the Black Sea coast began to leave in haste” with its citation of Ladas, page 17, stands in the paragraph on September 1922 before the entry into Smyrna; it belongs behind the sentences on the fire of Smyrna. (2) The page says “In June Washington agreed to take part” in an inquiry and does not say whether the inquiry took place. (3) Document 336 of the American papers holds more than the page tells: the relief worker adds that he takes the order for the final decision of the government at Ankara, and calls it a “solution of race problem”. (4) Document 819: Washington asked also for a second inquiry at the same time in the districts that the Greek army held.
- **Sources:** `own/frus-1922-v02-d336.html`, `own/frus-1922-v02-d819.html` and its neighbours 812 and 813 below `$MUSEUM_OWN_RAW`; the whole chapter of that volume in the harvest, `modern/frus/volumes/`, the volume of 1922, if it is there; `source/ladas-exchange`.
- **Example:** the page itself.
- **Files that this order writes:** `content/en/event/exchange-of-populations-1923.md` and its `.cites.json`; `content/reviews/pages.json`; `docs/work-orders/proof/T-50-five.md`; `ingest/reports/private-lists.json`.

## Steps

1. Branch `wo/T-50-the-readers-wishes-on-the-page-of-1923` from `main`.
2. Move the sentence of wish 1, with its citation, behind the last sentence on the fire of Smyrna. Change no word of it.
3. Read the documents after 819 in the harvest's volume of 1922 for what became of the inquiry. If a document says it, write one sentence with its citation. If none does, write: “The museum has found no paper that says whether the inquiry took place.” Add document 819's second inquiry in the Greek-held districts in the same sentence or the next.
4. Wish 3: add to the sentence that cites document 336 whose judgment it is, “a relief worker who took it for the government's final decision”. The phrase on “race” is not quoted: it is his, it explains nothing that the page needs, and the reader can open the document.
5. The writer answers the four questions of “A framed page”, step 17, for the page as it stands now, one row each in `docs/work-orders/proof/T-50-five.md`. An answer that shows a hole is written into the hand-back and repaired only within the 60 words. Then both readers read the whole page again. Write their lines for the present words into `content/reviews/pages.json`. Build and look at `/event/exchange-of-populations-1923/`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No other sentence is touched, also not to make it shorter or finer. The page may grow by at most 60 words.
- The page gets no new source but the American papers that it cites already.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a document says that the inquiry took place and gives a finding: a finding changes the core;
- a reader of this order asks for a change that the two earlier readers had refused.

## Done when

| Command | Result |
|---|---|
| `git diff --stat main -- content` | the text of 1923, its citations and `content/reviews/pages.json`, and nothing else |
| `git diff main -- content/tensions schema/perspectives.json` | empty |
| `python3 -I docs/work-orders/proof.py views core=300-1200 account=100-200 content/en/event/exchange-of-populations-1923.md` | no fault that `main` does not have: run it on `main` first and compare |
| `node .engine/tools/check/second-reader.ts event/exchange-of-populations-1923` | the `saw` that it prints equals `saw` and `second.saw` of the line in `content/reviews/pages.json`, which has both readers and the new day |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-50-five.md 4` | 0 open, 4 rows: the four questions of “A framed page”, step 17, each with the sentence that was looked at and the writer's answer |
| `test -f dist/event/exchange-of-populations-1923/index.html && echo there`, after the build | there |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: the sentences before and after; whether a paper on the inquiry was found, and in which documents you looked.
