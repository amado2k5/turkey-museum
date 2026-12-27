# T-64 · The pages about the museum

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-06; T-08; T-09; T-60 for the credits of the maps |
| May run beside | every other order of group B; it shares `site/theme/about.ts` and `site/strings/en.json` with T-60, which comes before it |
| Model | Opus; the reader Sonnet |
| Size | 9 pages, counted from section 2.26 of the information architecture: `/about/` and eight below it; their words stand in `site/strings/en.json` under `tl.about`, their order in `aboutPages` of `site/theme/about.ts` |
| Second reader | yes: every claim against a count or a file, every credit against its licence |

## Goal

A visitor can see who made this museum, from what, under which licences, what it does not have, and how to report a fault. Every sentence is true on the day it is read.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.26 and 6; `docs/engineering/05-editorial-frames.md`, section 4, sentence 4; `docs/engineering/decisions.md`.
- The engine's `contracts/library.md`, `contracts/maps.md` section 3.2 and `contracts/commons.md`: the credits.

## Inputs

- `aboutPages` in `site/theme/about.ts` with the pages `method`, `sources`, `licences`, `cite`, `accessibility`, `privacy`, `colophon`, `data`; `site/strings/en.json`; `site/promises.json`; `schema/gaps.json`; `docs/work-orders/missing.md` of T-09.
- **Example:** the nine pages of the slice, which are true for the slice, and the way in which they print a number with its claim.
- `data/source/`, `data/media/`, `schema/sources.json`, `site/fonts/`. No record class is changed. **Files that this order writes:** `site/theme/about.ts`, `site/strings/en.json`, `docs/work-orders/proof/T-64-reader.md`, `ingest/reports/private-lists.json`.

## Steps

1. Branch `wo/T-64-pages-about-the-museum` from `main`.
2. **How it was made.** `/about/method/` says that AI agents built this museum under the direction of the founder of islam.museum, how a text is written, that the second reader of a page is an AI model with no part in the writing, how the levels were dated and why two may overlap, what the numbers of the notes are, the labels and their order, the rule on pictures, and what a quiet page is.
3. **The sentence on armed groups** is the second and third sentence of number 4 of section 4 of the frames, to the letter, from “This museum names an armed group” to “to whom.” No other wording of it stands anywhere on the site, and the page does not say which group it is about.
4. **Sources and licences,** two pages: one line for each source with its terms as its page prints them; the credits of pictures, maps, typefaces and data sets, word for word; what is read and cited only, and why; which files hold records under a share-alike licence (`data/*-by-sa.jsonl.gz`); that `schema/geo/units-1.json`, the shapes of the provinces, stands under CC BY-SA 2.0.
5. **What is missing:** from `docs/work-orders/missing.md`, `docs/work-orders/accounts-found.md` and the frames: the communities without an account of their own, the framed pages that wait, the scripts without a typeface, the thin regions and levels, the kind of source that nobody could open. Plain sentences, counted, in a part “What this museum lacks” at the end of `/about/data/`.
6. **Privacy:** what the site stores and sends, read from the built files and the headers, not from a wish: the script of the host, `/.webmcp/bridge.js`, and what Ties sends to the museum's own service, are named.
7. **Accessibility:** the screens and ways that T-70 tests are named only when T-70 has tested them; until then the page says what was tested so far.
8. **Colophon:** the typefaces with their licences and the names that cut files carry; the engine and its version; the drawings and the moving map with their sources.
9. Every number has a `data-claim`. The second reader checks each sentence against a file, a count or a licence page, one row each in `docs/work-orders/proof/T-64-reader.md`: page, sentence, the file, count or page, and last the answer. Repair and build.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No praise of the museum. No claim that a check does not hold.
- The page says that lists of people who are left out exist and are private. It gives no number by list and no name.
- How to report a fault: the issues of the museum's repository, as the slice has it, and islam.museum; no address of a private person.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a licence asks for a credit that the page's form cannot carry.

## Done when

| Command | Result |
|---|---|
| `for p in about about/method about/sources about/licences about/cite about/accessibility about/privacy about/colophon about/data; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-64-reader.md 27` | 0 open; one row for every sentence that claims something. 27 is the least that can be right, three for each of the nine pages; the writer counts the sentences first, writes “<number> sentences” under the table, and the number of rows that the command prints is the same |
| `npm run check:built` | every `data-claim` equals its count |
| `grep -c 'This museum names an armed group of the modern period only if it became a government, an army or a legal party, or signed a published agreement with a state, and no official list of terrorist organisations holds it. For every other group it tells what was done, where, when and to whom.' dist/about/method/index.html` | 1 or more |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the claims that were wrong and what they say now.
