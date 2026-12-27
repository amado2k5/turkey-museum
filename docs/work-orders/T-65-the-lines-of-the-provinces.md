# T-65 · The lines of the 81 provinces

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-02; T-05; T-09 |
| May run beside | every other order of group B; no other order of this group writes `ingest/unit-lines.json`; it shares `ingest/state.json`, `schema/flags.lock.json` and `ingest/reports/private-lists.json` (“Files that several orders write”) |
| Model | Opus; the reader Sonnet |
| Size | 81 provinces by 13 levels: 1,053 entries, counted from `units` of `schema/admin.json` and `chapters` of `schema/periods.json`. How many are lines and how many say “none” is what the command of step 2 prints. The work goes region by region, one commit for each of the seven |
| Second reader | yes: every line against its source, and every line on Hatay, Tunceli, Van, İzmir, Edirne and Istanbul against the frames |

## Goal

A visitor who opens the page of a province sees at each of the thirteen levels one sentence on what this museum holds there, with its source, or the plain sentence that it holds nothing yet. No level of a province is silent, and nothing is said that no record carries.

## Read

- The engine's contract of `ingest/unit-lines.json`, and the check `places-complete` in `tools/check/launch.ts`: it asks each unit for a line for every level, and without these lines `check:launch` never passes.
- `docs/engineering/05-editorial-frames.md`, section 2; “A text and its citations” and “Run an import” of this folder's README.

## Inputs

- The records of `data/` after T-09; the accounts that are written already; `schema/admin.json` (the keys `TR-01` to `TR-81`, each with its `record` since T-02); `schema/periods.json`.
- **The file that this order writes,** `ingest/unit-lines.json`: `{"v":1,"lines":{"<unit>":{"<id of the level>":{"line":"…","src":"source/…","at":"<the place in the source>"}}}}`; a level of which the museum holds nothing has `{"none":true}`. Also `docs/work-orders/proof/T-65-reader.md`, and the records that the import changes.
- **Example of the form,** to be compared with the citations of `content/en/object/dirham-of-kaykhusraw-ii-met-99-35-2379.md` before it goes in: `{"v":1,"lines":{"TR-42":{"period/seljuks-and-beyliks":{"line":"<one sentence on what was struck, built or written at Konya, with its year>","src":"source/met","at":"99.35.2379"}}}}`. If the source names another town as the mint, the line belongs to the province of that town.
- Record class: `place`, the 81 records of the provinces; the lines come to them by the import, never by hand.

## Steps

1. Branch `wo/T-65-the-lines-of-the-provinces` from `main`. Look that `node .engine/bin/museum.ts --help` names `unit-lines`. If it does not, stop and tell. Look also that each of the 81 places has `x.unit` with its key: the import writes it from `record` of `schema/admin.json`. Without it `check:launch` says “has no record” of that province.
2. `node .engine/bin/museum.ts unit-lines` prints, for each province and each level, the records that the museum holds. Keep the list in `$MUSEUM_WORK/unit-lines.txt`.
3. **One line for each province and level that has a record.** One sentence, at most 200 signs, that says what stood, happened, was made or was found **in this province in this level**. Take the record with the lowest number of importance; of two, the one with more sources in `src`; of two again, the first by the alphabet. The sentence rests on one place in one source, which was opened: `src` is the id of the source, `at` the item, the page or the article with its revision.
4. A record under a frame gives no line while another record is there. If it is the only one, the line is a dated sentence of the agreed core of its page, once both readers have passed that page; until then the entry is missing, and the pull request names it. The level of the Republic has another record in every province: the province itself, with the year and the law of its founding.
5. `node .engine/bin/museum.ts unit-lines --fill` writes `{"none":true}` where the museum holds no record. The page then says that this museum holds nothing for this level here yet. Write that entry nowhere by hand, and never where a record exists.
6. The second reader opens the source of every line, one row each in `docs/work-orders/proof/T-65-reader.md`: province, level, line, source with its place, and last the answer. Repair.
7. Run the import as the contract says, `flags:lock`, check, build. Open the pages of three provinces of each region, 21 pages: thirteen levels, each with its line or that sentence.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The sentence tells the province and the level, and not the museum: no “best known”, no “important”, no “only”.
- A province is a unit of today: a line says “at Sardis”, not “in the province of Manisa under the Lydians”.
- A year stands in a line only when the source gives it. The line does not say that the land was empty, poor or without history where the museum holds nothing.
- The 81 provinces are the unit, because the harvest holds their shapes and the law its list; the districts get no lines.
- Hatay before 1939 is “the Sanjak of Alexandretta, today's Hatay”; Tunceli has both its names as the frames give them.
- Lines are written once more when records come: T-71 and T-80 run the command again.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the only record of a province and a level is contested and has no frame;
- the command counts a record to a province that the record's own source does not name: it is a repair of the record, and not of the line.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts unit-lines` | names no province and level that has a record and no line |
| `python3 -I docs/work-orders/proof.py lines` | “81 provinces by 13 levels”, 0 faults: each line has at most 200 signs, a source that the museum has, and its place; the lines and the “none” are 1,053 together |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-65-reader.md $(python3 -I -c "import json;print(sum('line' in l for u in json.load(open('ingest/unit-lines.json'))['lines'].values() for l in u.values()))")` | 0 open; the inner command counts the entries with a line, and the table has one row for each |
| `node .engine/bin/museum.ts check:launch --list` piped to `grep -c -e 'has no line for' -e 'has no record'` | 0 |
| `python3 -I -c "import json,os;print([u['unit'] for u in json.load(open('schema/admin.json'))['units'] if u['kind']=='province' and not os.path.exists('dist/'+u['record']+'/index.html')])"`, after the build | `[]` |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table of the 81 provinces by the thirteen levels, with “line” or “none” in each field.
