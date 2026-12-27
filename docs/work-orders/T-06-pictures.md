# T-06 · Pictures

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-05; E-14 |
| May run beside | T-07 and T-08; it shares `ingest/order.json`, `ingest/stamps.json` and `ingest/state.json` (“Files that several orders write”) |
| Model | Sonnet for the import; Opus for every look |
| Size | Measured on 27 December 2026: `wikimedia-commons` 17,685 lines (15,798 files), 15,931 sidecars; pictures of holders: `met` 2,467, `cleveland` 1,376, `berlin-muenzkabinett` 1,226, `princeton` 537, `wellcome` 330; `gertrude-bell` 55, `nasa` 305 lines. The ground work still waits for about 94,300 files of Commons: they come with T-80 |
| Second reader | yes: an independent reader for every picture that waited and that a look let pass, and for a sample of 300 that the rule let pass; two readers where the rule asks for two |

## Goal

Pages have pictures with their maker, licence and a description for people who cannot see them. Before anything is uploaded, every picture that could show a prophet, a Companion, the dead, the wounded or a living private person has been looked at.

## Read

- The engine's `contracts/commons.md`, whole; `contracts/objects.md`, section 7; `docs/runbook.md`, step 3.
- The code of E-14 that reads the files of this order: `tools/media/look.ts` for the looking copies, `ingest/alt.json` for the words of a picture.
- `docs/engineering/03-information-architecture.md`, section 2.0; `docs/engineering/05-editorial-frames.md`, section 6; `docs/engineering/decisions.md`, D9.
- “The look at a picture” and “Run an import” of this folder's README.

## Inputs

- Manifest sources of the size row, kinds `image` and, for Gertrude Bell, `file`: `cc-by-sa` keeps its licence and its credit.
- Record class: `media`. Example, `ingest/selected/first.json`: `media/met-454764`. `schema/media-review/` and `content/reviews/media.json` are there.
- **Examples:** `{"path":"<path of the manifest line>","label":"The İnce Minaret at Konya, 1909","credit":"Gertrude Bell, 1909, Newcastle University"}` for a row of `labels` in `ingest/commons.json`; `["media/met-454764","Dirham of Kaykhusraw II","A round silver coin with a lion walking to the right. Above its back stands a sun with a face and rays."]` for a row of `ingest/alt.json`.
- **Files that this order writes:** `ingest/commons.json`, `ingest/alt.json`, steps in `ingest/order.json`, `schema/picture-links.json`, `schema/flags.lock.json`, `content/reviews/media.json`, `docs/work-orders/pictures-to-delete.md`, `docs/work-orders/proof/T-06-reader.md`. Work folder: `$MUSEUM_WORK/media`. No picture goes into git.

## Steps

1. **The tool first:** `for t in .engine/tools/ingest/commons.ts .engine/tools/ingest/pictures.ts; do if ! test -f $t; then echo $t; fi; done` prints nothing. If it names a file, the pin does not yet hold the version with E-14: stop, write one row into `docs/work-orders/QUESTIONS.md`, and take another order. Read the state and count the lines.
2. Write `ingest/commons.json`: `v` 1; `sources` ["wikimedia-commons","nasa","esa","gertrude-bell"]; `group_a_sets` ["armenian-genocide"]: every picture of this set is held as a whole, whatever its words say, and none of it is used; `leave_out_sets` with every set of films, sounds, stamps, coats of arms and flags of armed groups that the ground work names; `not_the_country` []; `depicts` empty; `labels` as step 5 says. `dvids` is not named: 20 of its 40 lines show people who can be known, and the founder has not opened it.
3. Add the steps `media` after the objects, plan, import. A file of Commons that says “Public domain” without an accepted reason stays held until the ground work's field `templates` gives the reason; nobody writes a reason by hand.
4. Look at every picture that waits, as “The look at a picture” says. **Two lists, one for each road by which a picture comes:**
   - **The pictures of the holders:** `node docs/work-orders/waiting.mjs met` prints each record that waits after the import, with the reason and the object; the same with `princeton`, `cleveland`, `berlin`, `wellcome`. Their copies to look at: `node .engine/tools/media/derive.ts --all met`.
   - **Wikimedia Commons and Gertrude Bell:** `ingest/reports/commons-queue.jsonl` lists the pictures that have no record yet, and `node .engine/tools/media/look.ts` makes the copies.

   Whatever the rule lets pass, a reader also looks at every picture of a religious subject with a human figure (icons, manuscripts, the mosaics and wall paintings of the churches of Istanbul and Cappadocia), at every picture of human remains, at every picture from 1900 or later with people in it, and at every picture of a ruined building or of an earthquake: these are the first rows of the second reader's table.
5. **Gertrude Bell, maps and early photographs.** The 55 photographs of 1909 have no title: each gets a row in `labels`, whose words come from the photograph's own number in the archive's catalogue; without them it stays held. Each map that draws a border gets a row too: the label has the year, the credit the maker and the year, and the words “Its borders are those of its maker and its year.” A photograph of 1909, 1915, 1922, 1923, 1938 or 1955 that shows people in flight, a fire, a march or a crowd stands nowhere: the framed pages are quiet and carry no picture.
6. Write the alt text of each picture that is the first of a record of importance 1 or 2 into `ingest/alt.json`, rows `["media/<id>", "<title of the file>", "<alt text>"]` (never into `data/`): what is seen, in 20 to 160 signs, without a judgment. The five pictures of the slice keep the words of their `desc`, cut to that length.
7. Import again. `node .engine/tools/media/derive.ts`, `node .engine/tools/media/pack.ts`, `node .engine/tools/media/share.ts`, `node .engine/tools/media/pack.ts --family cards`. **The slice's own tool `tools/pack-cards.ts` did the last step because the engine could not. The engine does it now: delete `tools/pack-cards.ts` in this order,** and look with `grep -rn pack-cards .github docs package.json tools` that nothing calls it. Then `node .engine/bin/museum.ts flags:lock`; commit `schema/flags.lock.json`.
8. In `schema/picture-links.json` take away each entry under `none` whose record has a picture now; the check `media` finds one that is forgotten. The entry of the exchange of 1923 stays.
9. Write `docs/work-orders/pictures-to-delete.md`: the files that must not be in the bucket, by file name and reason, for the founder. If there is none, the file says so with the day. It names no person.
10. Second reader: every picture that waited and that a look let pass, and 300 that the rule let pass. Repair, and run step 7 again.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No flag of `schema/flags.lock.json` is removed. A look is a line in `content/reviews/media.json`, and the engine's rule reads it.
- A picture that waits is not shown. Nobody shortens the wait by changing the words of a record.
- No upload. The founder starts the media workflow.
- No picture of destruction as decoration, and no pair “before and after”. No picture from a place of detention, whatever its licence.
- A portrait of a sultan or of Rumi by a later hand carries the painter and the year in its label: nobody takes it for a likeness.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the rule and your eyes disagree: write the picture's id and what is seen;
- a licence template that no list of the engine knows;
- a photograph of a village or a street shows a person who can be known and may be alive.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check depiction` and `check licences` | both pass |
| `python3 -I docs/work-orders/proof.py pictures` | 0 waiting pictures without a row in `docs/work-orders/QUESTIONS.md`; 0 rows of `ingest/alt.json` without its three parts; 0 first pictures of importance 1 and 2 without a row |
| `grep -c '20[0-9][0-9]-[01][0-9]-[0-3][0-9]' docs/work-orders/pictures-to-delete.md` | 1 or more: the day |
| `ls tools` | no `pack-cards.ts` |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-06-reader.md 300` | 300 rows or more, and one for every picture that waited and passed; 0 open |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: pictures by source: lines, passed, refused, waiting, by reason as a number; the size of the packs.
