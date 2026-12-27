# T-63 · The home page and the landing pages

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-10, T-11, T-12, T-13, T-14, T-15, T-16, T-17, T-18, T-19, T-19a, T-19b, T-19c; T-20, T-21, T-22, T-23, T-24, T-25, T-26; T-31; T-40 |
| May run beside | T-50 to T-55b, T-61, T-62, T-65; it shares `site/theme/lists.ts`, `site/strings/en.json` and `site/promises.json` with T-01, T-31 and T-60 (“Files that several orders write”) |
| Model | Opus for the words; Sonnet for the templates |
| Size | 7 landing pages (`/`, `/place/`, `/level/`, `/object/`, `/person/`, `/script/`, `/story/`), the page `/list/`, 13 levels, and at most 91 pages of a level in a region (13 by 7) |
| Second reader | no; a fresh reader comes in T-71 |

## Goal

The home page and each page behind a word of the header show the real museum: true numbers, thirteen levels from the newest to the oldest, seven regions, and a way on from everywhere.

## Read

- `docs/engineering/03-information-architecture.md`, sections 1, 2.1 to 2.7, 2.10 to 2.12, 2.24, 2.25 and 3 to 8; `docs/engineering/01-concept.md`, sections 1 to 5; `docs/engineering/02-journeys.md`, section 1.
- `docs/engineering/04-design-system.md`: the bands, the depth scale, the two grounds.

## Inputs

- The slice's templates `site/theme/home.ts`, `level.ts`, `levels.ts` and `lists.ts`, `site/museum.ts`, `site/strings/en.json`.
- **Example:** the slice's own pages: `npm run build`, then `dist/index.html`, `dist/level/index.html`, `dist/place/index.html`.
- The records and texts of groups A and B. Record classes: all; none is changed. Not to be touched: a text of another order. A fault in one goes to its order as a line in the pull request.
- **Files that this order writes:** the four templates; `site/strings/en.json`; `site/check-pages.json`; `site/promises.json`; `docs/engineering/decisions.md`; `docs/work-orders/proof/T-63-blocks.md`; `ingest/reports/private-lists.json`.

## Steps

1. Branch `wo/T-63-landing-pages-and-home` from `main`.
2. **The home page,** section 2.1. The picture of a level is that of its `period` record (`thumb`); a level whose record has none gets one by this rule, written as `img` through “A repair of a record”: of its objects and monuments with an open picture that passed its look, without a caution flag and without a frame, the one with the most sources in `src`; of two, the one with the higher importance; of two again, the first by the alphabet of the ids. No picture stands at two levels.
3. **“Start with a story”** shows three rows and no more. The rule: the story “A sun and a lion on a coin”, then the first `walk` and the first `tour` in the order of `docs/work-orders/stories-for-the-founder.md` that are built. The slice sorts all stories by name and takes the first `FEW`: write the three slugs as a list into `site/theme/home.ts`; the build stops when one has no page.
4. **The thickness of a band and empty levels.** Section 7 of the information architecture left two choices open. They are decided here: a level without records keeps its band and says so; the Copper Age keeps a level of its own, because T-12 writes it. The height of a band follows the length of the level on the scale of the slice, with the least height that holds a link of 44 pixels. Look at the thirteen bands together at 390 and 1440 pixels. One row in `docs/engineering/decisions.md`; take both rows out of section 7.
5. **Dig,** section 2.2: “By region” gets, for each region, its still map, its number of places and its **provinces as links**, from `units` of `schema/areas.json` and `record` of `schema/admin.json`, which the slice did not have. The slice prints every place of a region as a link in this block: after T-02 that would be thousands, so the block names the provinces, and “All places, A to Z” leads to the rest. “Places with many levels” shows twelve.
6. Levels, Finds, People, Scripts, Stories and the lists A to Z, each with its blocks in the order written in its section. “Peoples and communities” stands in alphabetical order, each under the name it uses for itself, with the sentence “Its page is not written yet.” where that is so. Each number is counted from the data and has its `data-claim`, as section 6 asks.
7. **Across:** the page `/across/<level>/<region>/` is written only where a region has more records at a level than the page of the level shows. Walk Up, Down and Across from one of each region: where a page was not written, the link leads to `/level/<level>/#<region>`.
8. **What the museum promises.** The smoke test of a deploy asks for one page of each family in `families` of `site/promises.json`. Add one line for each class that now has a page in `dist/` and has no line there: `event`, `group`, `holder`, `route`, `source`, `topic`, `work`, each as `"event": "/event/"`; the scripts as `"script": "/script/"`; the crossings as `"across": "/across/"`. A class without a page gets no line. `atlas` belongs to T-60.
9. Walk from every word of the header to a record and back without the browser's Back key. Repair in the theme. Write `docs/work-orders/proof/T-63-blocks.md`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No number is typed. No “largest”, “oldest” or “first” without a source.
- The seven regions have the same size and weight everywhere and stand in the order of `schema/areas.json`; no region is told by who claims it.
- A page that waits for its readers is named without a link.
- No picture of a person, of human remains, or of a page under a frame stands on the home page.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a landing page has a block that no record can fill, and section 2 does not say what then;
- a level has no picture by the rule of step 2: it stands without one, and the pull request names it.

## Done when

| Command | Result |
|---|---|
| `npm run check:built` | passes; every `data-claim` equals its count |
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | passes |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-63-blocks.md 8` | one row for each of the seven landing pages and `/list/`: address, the blocks that its section names, the blocks in the built page in their order, and last “the same” or what was left out by which rule; 0 open |
| `grep -o 'class="[^"]*home-band' dist/index.html` piped to `wc -l` | 13 |
| `grep -o '/story/[a-z0-9-]*/' dist/index.html` piped to `sort -u` and `wc -l` | 3 |
| `grep -o 'href="/place/[a-z-]*-province/"' dist/place/index.html` piped to `sort -u` and `wc -l` | 81 |
| `ls -d dist/across/*/*/` piped to `wc -l` | 91 or fewer, and the number that the pull request gives |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: pictures of the home page and of `/level/` at 390 and 1440 pixels in both themes; the picture of each level with the rule's count.
