# T-03 · islam.museum's records of this land

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-02, which makes the outline; E-02 |
| May run beside | T-08; it shares `ingest/order.json`, `ingest/stamps.json` and `ingest/state.json` (“Files that several orders write”) |
| Model | Haiku |
| Size | 472 records at the commit named below (`contracts/im.md`, section 8); 1 of them has a protected role, 72 may be living, 274 stand in the harvest of Wikidata too, 14 are places |
| Second reader | no |

## Goal

The records of islam.museum that belong to this land stand in this museum too, unchanged, with their flags and a link home. The two museums never contradict each other on a person, a mosque or a battle.

## Read

- The engine's `contracts/im.md`, whole: it decides which records are copied, and how.
- “Run an import” of this folder's README; the engine's `docs/engineering/03-data-and-ingest.md`, section 6a.

## Inputs

- islam.museum at the commit `dd36d8908e15967c3c6641aad2968990a322bd81`, from a clone of your own: `git clone https://github.com/amado2k5/islam-museum.git /Volumes/country-build/work/t-03/islam-museum-turkey`, and `export IM_REPO` to it.
- The outline of the country, `schema/geo/units-1.json`, which T-02 made. This order does not change it.
- Record classes: `person`, `place`, `monument`, `event`, `state`, `work`, `topic`, `source`, all with `own: "im"`. The slice has no example of a copied record: see the engine's `contracts/im.md`, section 7.
- **Files that this order writes:** `ingest/im.json`, its step in `ingest/order.json`, `ingest/reports/im-suggestions.md`, and `data/` by the import.
- Not to be touched: any other clone of islam.museum on this machine; the repository `amado2k5/islam-museum`.

## Steps

1. **The tool first:** `for t in .engine/tools/ingest/im.ts; do if ! test -f $t; then echo $t; fi; done` prints nothing. If it names a file, the pin does not yet hold the version with E-02: stop, write one row into `docs/work-orders/QUESTIONS.md`, and take another order. Read the state of the harvest. Run `node .engine/bin/museum.ts private:check --on <today>`. An import without the lists stops, and that is right.
2. Write `ingest/im.json`: `v` 1; `commit` as above; `review` ["published"]; `lived_in` true; `max_records` 5000; `keep` empty; `expect` {"records": 472, "within": 0.15}; `leave_out` with a row for each state that the plan brings and that the table “The shared subjects” gives to T-04: `["polity/<id>","<label>","shared subject state/<slug>"]`. T-04 writes the short record of these.
3. Add the step `im` after `places` in `ingest/order.json`. Plan. Read the counts by class and by the relation that brought each record in. Then import.
4. Read the list of flags in `ingest/reports/im.md`. The person with a protected role keeps `no-depiction`; look at that record by its id, and look that no picture stands on it. The 72 who may be living keep the engine's test of the living.
5. Compare ten copied records, chosen as every forty-seventh of the report, with their page on islam.museum: label, years, relations, flags. Look at Rumi Q43347, Ibn Arabi Q46420 and Yunus Emre Q378902 by name: each stands once, with `own: "im"` if it was copied, and T-04 joins it by its number.
6. What looks wrong in a copied record goes into `ingest/reports/im-suggestions.md`, by its id. A copied record is never corrected here.
7. Finish “Run an import” from step 5 on.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- Nothing of `content/` and no picture is copied from islam.museum.
- The report gives one number for the private lists, never an id or a name.
- Section 3 of the frames says which person has no record: none is made here either, whatever the source holds.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a copied record stands under a frame of this museum (the caliphate, a Sufi order, Hagia Sophia): write its id and the frame, and leave the record as it is;
- a report of this step would have to name a removed biography.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts private:check --on <today>` | 0 numbers of a private list stand in the repository |
| `grep -c dd36d8908e15967c3c6641aad2968990a322bd81 ingest/reports/im.md` | 1 or more; the number of records stands beside it and is within 15% of 472, else the import stops by itself |
| `git -C "$IM_REPO" status --short` | empty |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by class; flags by kind; the one number of the private lists.
