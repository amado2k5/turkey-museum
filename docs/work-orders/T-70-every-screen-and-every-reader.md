# T-70 · Every screen and every reader

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | all of group B: T-10, T-11, T-12, T-13, T-14, T-15, T-16, T-17, T-18, T-19, T-19a, T-19b, T-19c; T-20, T-21, T-22, T-23, T-24, T-25, T-26; T-30a, T-30b, T-31; T-40, T-40a; T-50, T-50a, T-50b, T-51, T-51a, T-52, T-53, T-54, T-54a, T-55, T-55a, T-55b; T-60, T-61, T-62, T-63, T-64, T-65 |
| May run beside | nothing: it reads and repairs the whole site |
| Model | Sonnet; Opus for what a screen reader hears |
| Size | 30 pages by nine screens, each in two themes: 270 rows, and the whole site by `check:browser` |
| Second reader | no |

## Goal

The museum can be read on a small phone in the sun, on a school projector, on a TV from three metres, with a keyboard, by a screen reader, on a slow line, and without scripts, in every script that it shows.

## Read

- `docs/engineering/03-information-architecture.md`, section 5; `docs/engineering/04-design-system.md`, sections 5 and 6; `docs/engineering/02-journeys.md`, section 3.
- The engine's `docs/engineering/01-pitfalls.md`.

## Inputs

- The built site: `npm run build` then `node .engine/bin/museum.ts serve`; `site/check-pages.json`.
- Screens: 320 × 568, 390 × 844, 740 × 360, 844 × 390, 768 × 1024, 1280 × 720, 1440 × 900, 1920 × 1080, 3840 × 2160; themes “Marble” (light) and “Obsidian” (dark).
- **Example** of a row of the table of looks: `| /level/roman/ | 740 × 360 | right | the figure is higher than the screen | repaired in site/styles/band.css |`: page, screen, Marble, Obsidian, and last the answer.
- Record classes: none is changed. **Files that this order writes:** `site/check-pages.json`, `docs/work-orders/proof/T-70-looks.md` and `T-70-journeys.md`; repairs stand in `site/styles/`, `site/theme/` and `site/strings/en.json`; the page `/about/accessibility/` says at the end what was tested.

## Steps

1. Branch `wo/T-70-every-screen-and-every-reader` from `main`. Choose for each of the 27 page types of the information architecture (the table of section 2) one real page, and three more: the longest text, the page with the most names, the page with the longest word. Add them to `site/check-pages.json`.
2. Look at each at the nine screens in both themes, one row for each page and screen in `docs/work-orders/proof/T-70-looks.md`: nothing is cut, nothing lies on something else, no line runs beside the screen; the heading of the level that stays takes at most 48 pixels of a phone on its side; Syriac, Arabic, Armenian and the hieroglyphs are whole above and below their line; a name of a right-to-left script does not turn its neighbour.
3. With the keyboard alone: skip link, header, the field, Down, Up and Across in each band, the notes, the list of the map, the theme switch in the footer. The focus is always seen, also from three metres; on the TV the arrow keys of a remote lead through Down, Up and Across in that order.
4. The outline that a screen reader gets: one first heading, headings in order, each level with its name and its years, each foreign string with its language, each picture with its text, each labelled account with its label.
5. Without scripts: the eight journeys of `docs/engineering/02-journeys.md` can be walked, one row for each in `docs/work-orders/proof/T-70-journeys.md`. On a slow line (1.5 megabits, 300 milliseconds): the text stands before the pictures and nothing jumps.
6. The quiet pages, section 2.15: the calm look of the design system, no picture in a list, the accounts one above the other in the order of the frame at every width, and the way out at the end.
7. With reduced motion, with 200% text, and printed: the page keeps its text and its sources.
8. Repair in the museum's theme. A fault of the engine is written into the pull request and as a row for `engine` in `docs/work-orders/QUESTIONS.md`, with the page, the screen and what is seen. No issue is opened in another repository.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A page that waits for an answer of the founder, or an order that is held by one, does not hold this order: list it in the pull request, and look at it when it comes.
- A check is never weakened, no page is taken out of `site/check-pages.json`, and no text is shortened to fit.
- A repair of a colour keeps the contrast that the design system states.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a repair would change a decision of `docs/engineering/decisions.md`.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-70-looks.md 270` | 270 rows (30 pages by 9 screens), each with both themes; 0 open |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-70-journeys.md 8` | the eight journeys without scripts, and last what was repaired; 0 open |
| `npm run check:browser` | passes on all pages of `site/check-pages.json` |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: the faults by kind; the rows for the engine in `docs/work-orders/QUESTIONS.md`.
