# T-80 · The final import

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09; T-65; `HARVEST-STATUS.md` gives Turkey as FINAL. Its last step, `check:launch`, needs the orders that fill the floors: T-02, T-06, T-10 to T-19c, T-20 to T-26, T-30a, T-30b, T-31, T-40, T-40a, T-50 to T-55b, T-61 to T-63 |
| May run beside | T-70 to T-72 wait for it when it starts first; else nothing |
| Model | Sonnet; Opus for the looks and the reader |
| Size | the difference between the count of that day and the counts in the pull requests of T-02 to T-08. On 27 December 2026, 02:43 UTC, the state was GROWING, with 91,867 paths in 55 manifest files |
| Second reader | yes: the report of removed records, and every new picture that waited and that a look let pass |

## Goal

The museum holds what the ground work has gathered in the end, and nothing that a source has withdrawn.

## Read

- “Read the state first”, “Run an import” and “The look at a picture” of this folder's README.
- The orders T-02 to T-09: this order runs them again and changes none of their rules.

## Inputs

- `/Volumes/LaCie/country-museums/HARVEST-STATUS.md`; every manifest; the ledgers in `ingest/ledger/`; the settings files of T-02 to T-08.
- What was still coming on 27 December 2026: about 94,300 files of Wikimedia Commons with their licence templates, the books of the last queue, and the text of the scans.
- **Example:** the pull requests of T-02 to T-08: the plan, the numbers and the reports stand there in the form that is wanted here.
- Record classes: all of them. **Files that this order writes:** those of T-02 to T-09, by the same commands; `ingest/unit-lines.json`; `schema/former.json`; `docs/work-orders/proof/T-80-reader.md`.

## Steps

1. Branch `wo/T-80-final-import` from `main`. `node .engine/bin/museum.ts private:check --on <today>`. An import without the lists stops.
2. Count the harvest, and put the table beside that of this folder's README: new sources, new paths, withdrawn paths.
3. For each source that is new, look into the order that names it (T-05 holders, T-06 sets, T-07 roads that waited for a book, T-08 books) and switch it on in its settings file as that order says.
4. Plan the whole import. Read the list of records that would be removed. A record that has an account, a stop in a story, a line in `ingest/unit-lines.json` or a framed page is not removed in silence: find why its source went, then repair or take the text out with it. A person who is removed is named in no report of this repository: the pull request gives a number, and the id goes to the lead in your closing message.
5. Import. Picture looks as in T-06, flags and gaps as in T-09, with `flags:lock`. Renew `docs/work-orders/pictures-to-delete.md`, `docs/work-orders/missing.md` and `docs/work-orders/accounts.md`.
6. The accounts that are new in `docs/work-orders/accounts.md`: list them by order. If there are more than 30, the session that leads this folder writes follow-up orders; else write them here.
7. The pages that say “The museum has found no published text of …”, the pages that wait (their rows in `docs/work-orders/QUESTIONS.md` and in `docs/work-orders/accounts-found.md`), the four scripts without a typeface (T-31), and the groups of `/list/group/` with “Its page is not written yet.”: look whether the source is there now. Do the same for the papers that the founder saved since (`SAVE-BY-HAND.md`, the section on Turkey). If it is, the page's order is opened again, with two fresh readers.
8. **The lines of the provinces:** `node .engine/bin/museum.ts unit-lines`. For each province and level that has its first record now, write the line as T-65 says; for each that has lost its last one, take the line out; then `node .engine/bin/museum.ts unit-lines --fill`.
9. Second reader, checks, build, `addresses:lock`. An address that was public and is gone gets its row in `former` or `gone` of `schema/former.json`, after the import: the import, or `node .engine/tools/ingest/former.ts`, writes those whose heir it finds, and only the rest is written by hand.
10. **`check:launch` runs only when all the orders are merged that fill the floors:** T-10 to T-19c, T-20 to T-26, T-30a, T-30b, T-31, T-40, T-40a, T-50 to T-55b, T-61 to T-63, and T-65. If one of them is open, run `node .engine/bin/museum.ts check:launch --list` instead, copy its points into the pull request, and compare: none may come from this import. T-71 then runs `check:launch` itself.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The report gives one number for all private lists.
- A picture that must go is named for the founder by file, and deleted by the founder.
- What the ground work withdrew stays out, also when an older manifest still names it.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- more than 2% of the records would be removed;
- a withdrawn source is the only one under a framed page.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts private:check --on <today>` | 0 |
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-80-reader.md` | one row for each removed place, state, object, work or monument and each new picture that waited, and last the answer; removed persons and events are one number under the table; 0 open |
| `python3 -I docs/work-orders/proof.py base` | 0 faults |
| `python3 -I docs/work-orders/proof.py pictures` and `python3 -I docs/work-orders/proof.py accounts all` | 0 waiting without a row in `docs/work-orders/QUESTIONS.md`; no record twice |
| `python3 -I docs/work-orders/proof.py contested` | 0 faults |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |
| `python3 -I docs/work-orders/proof.py lines` | 0 faults |
| `node .engine/bin/museum.ts check:launch`, when every order of step 10 is merged; else `check:launch --list` | passes; else the list stands in the pull request, and no point of it comes from this import |

## Hand back

“Hand back, in every order” of this folder's README. Also: the two tables of counts; records added, changed and removed by class.
