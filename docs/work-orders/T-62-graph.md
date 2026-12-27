# T-62 · The graph and Ties

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-09 |
| May run beside | every other order of group B; no other order writes `schema/graph.json` |
| Model | Haiku |
| Size | the number of records after T-09, about 63,000 with the places by the count of 27 December 2026; limits 170,000 nodes and 340,000 relations (85% is 144,500 and 289,000) |
| Second reader | no |

## Goal

The connections of the museum fit into the graph database with room to spare, and the page “Ties” finds a way between two things that a visitor names.

## Read

- The engine's `docs/engineering/05-graph.md`; `docs/engineering/03-information-architecture.md`, section 2.23.
- `schema/graph.json`; `floors` in `museum.json`.

## Inputs

- `data/`; `node .engine/bin/museum.ts graph:plan`.
- **Example:** the two records Konya and Seljuks of Rum in `site/check-pages.json` (`/ties/#from=place/konya&to=state/seljuks-of-rum`); the slice's own plan: run it on `main` first, and note the number.
- Record classes: all but `media` and `source`, which are never loaded. **Files that this order writes:** `schema/graph.json`, when step 2 cuts; `docs/work-orders/proof/T-62-chains.py` and `T-62-pairs.md`; its row in `docs/work-orders/STATE.md`; `ingest/reports/private-lists.json`; for a repair, what “A repair of a record” names. Not to be touched: the database. This order writes no node.

## Steps

1. Branch `wo/T-62-graph` from `main`. `node .engine/bin/museum.ts graph:plan --summary "$MUSEUM_WORK/graph.md"`. Write down nodes, relations and the largest classes.
2. If a number is above 85%: leave out of the projection first the villages without a relation of their own beyond their province, then the works without a page, through `schema/graph.json`. Plan again.
3. Write the planned numbers into `docs/work-orders/STATE.md`, in the row of T-62, as the proposal for `floors.min_nodes`: 80% of the planned nodes, rounded down to a thousand. `museum.json` is not changed here: T-71 sets the floors.
4. **The chains are found without the database,** by a small script that this order writes, `docs/work-orders/proof/T-62-chains.py`: it reads the relations of `data/**/*.jsonl`, leaves out what `schema/graph.json` leaves out and every step through a period or an area, as the engine's `docs/engineering/05-graph.md` says, and prints the shortest chain of at most six steps between two ids, with the word and the source of each step. It uses the standard library of Python only and writes nothing.
5. Test twelve pairs that a visitor would think far apart, of different levels and regions, with a chain of three to six steps. No pair has a record under a frame at an end. Read each chain aloud: every step is a true sentence with a source. One row for each pair in `docs/work-orders/proof/T-62-pairs.md`: the two ids, the chain, its steps, and last “true, each step has a source”.
6. A step that is false or that nobody could understand is a repair of the record or of the words for the relation: “A repair of a record”. Check, build, look at `/ties/` with and without scripts, and at its line “This service covers <n> of <m> records.”

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The projection leaves records out of the graph, never out of the museum.
- A relation that a frame governs (who conquered, who belongs to whom, who is buried where) is not used as a step of a tested pair.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the plan is above the limit after both cuts of step 2;
- the script finds fewer than twelve pairs with a chain of three to six steps.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts graph:plan` | at most 144,500 nodes and 289,000 relations |
| `grep T-62 docs/work-orders/STATE.md` | the planned nodes and relations, and the proposal for `floors.min_nodes` |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-62-pairs.md 12` | 12 rows, 0 open |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: the numbers of the plan before and after; the classes that were cut.
