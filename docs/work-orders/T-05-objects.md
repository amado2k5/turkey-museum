# T-05 · Objects from the open collections

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-04; E-13 |
| May run beside | T-08; it shares `ingest/order.json`, `ingest/stamps.json` and `ingest/state.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | Measured on 27 December 2026, in records of holders: `met` 2,467, `rijksmuseum` 1,585, `cleveland` 1,384, `berlin-muenzkabinett` 1,242 lines (615 readable coins, of which the cap leaves about 420 in 65 groups), `princeton` 537 and 738 for reading only, `aic` 337, `wellcome` 330, `mia` 270, `walters` 846 lines, `nga` 55 lines, `smithsonian` 8. Records estimated: 3,500 to 6,500 |
| Second reader | yes: 100 objects chosen as every n-th, each against its holder's page; every sentence about where an object came from |

## Goal

The things of this land that stand in open collections abroad have their page: the thing, the place where it was found or made, and the level it belongs to. Each page says who keeps the thing and how it came there, in the holder's words.

## Read

- The engine's `contracts/objects.md`, whole: sections 4 (where an object comes from), 7 and 8 (pictures, what is left out) and 11 (settings for Turkey).
- `docs/engineering/03-information-architecture.md`, sections 2.4, 2.13 and 2.18; `docs/engineering/05-editorial-frames.md`, the row on objects abroad; `docs/engineering/decisions.md`, D9, on human remains.
- `/Volumes/LaCie/turkey-museum-raw/sources-raw/decisions.md`: what the ground work leaves out and why.

## Inputs

- Manifest sources of the size row; `cc0` or `pd` but `berlin-muenzkabinett` (records `cc-by-sa`, pictures public domain) and what is `read-only`.
- Record classes: `object`, `media`. Example, `ingest/selected/first.json`: `object/dirham-of-kaykhusraw-ii-met-99-35-2379` with its picture `media/met-454764`.
- **Files that this order writes:** `ingest/objects.json`; one step `objects` in `ingest/order.json`; `schema/former.json`; `ingest/selected/first.json`; `site/check-pages.json`; the text of the coin and the first story, with their ids alone; `docs/work-orders/proof/T-05-provenance.md` and `T-05-reader.md`.

## Steps

1. **The tool first:** `for t in .engine/tools/ingest/objects.ts; do if ! test -f $t; then echo $t; fi; done` prints nothing. If it names a file, the pin does not yet hold the version with E-13: stop, write one row into `docs/work-orders/QUESTIONS.md`, and take another order. Read the state and count the lines by source.
2. Write `ingest/objects.json`: `v` 1; `holders` ["met","cleveland","princeton","rijksmuseum","berlin-muenzkabinett","walters","aic","mia","nga","smithsonian","wellcome"]; `units` ["nmah","chndm","saam","fsg"]; `penn-museum` and the unit `nmnhanthro` stay off. The cap of 12 coins for each mint and period stays.
3. `home`: "turkey", "türkiye", "turkije", "ottoman empire", "anatolia*", "asia minor", "constantinople", "constantinopel", "istanbul", "iznik", "bursa", "konya", "antakya", "antioch", "sardis", "ephesus", "izmir", "smyrna", "kültepe", "acemhöyük", "lydia*", "phrygia*", "urartu*", "hittite". `elsewhere`: "egypt*", "iran*", "persia*", "iraq*", "syria", "greece", "italy", "france", "germany", "england", "netherlands", "india", "china". `not_the_country`: "turkey rhubarb", "turkey red", "turkey oak".
4. **“Ottoman” and “Byzantine” name an empire, not a place.** An object of which the holder says only that gets no edge to a place: the holder's words stand in the fact “place of origin”. When the holder names a place outside today's Turkey (Cairo, Damascus, the Balkans), the object is `elsewhere`, whatever its culture. Walters names for 88 of 90 records only a culture: they are `neither`, and that is right.
5. `places`: rows `{ "word", "name", "id", "line" }`; `line` is the path of the file in which the item stands, and `name` its label there: Istanbul Q406 and Ephesus Q47611 in `wikidata/entities/part-00000.jsonl.gz`, Konya Q79857 in `part-00001.jsonl.gz`, İznik Q217125 in `part-00003.jsonl.gz`. “Constantinople” goes to Istanbul. A further word that the plan lists more than five times is added in the same way: `timeout 60 zgrep -l '"title": "Q232615"' "$MUSEUM_RAW"/wikidata/entities/part-0000*.gz` looks for the file of an item, a few parts at a time; the compact file names the item first. **The country itself has a row too:** `{ "word": "turkey", "name": "Turkey", "id": "Q43", "line": "wikidata/entities/part-00000.jsonl.gz" }` (read there on 27 December 2026). Without it a thing of which the holder says only “Turkey” has no edge to a place.
6. **One thing, one record.** Five objects of the slice were made by hand, and the importer of the Met makes them again under `object/met-<number>`, where the number is that of the picture: `object/dirham-of-kaykhusraw-ii-met-99-35-2379` → `object/met-454764`, `object/dirham-of-kaykhusraw-ii-met-99-35-2392` → `object/met-453444`, `object/hexagonal-tiles-with-sphinx-met-1976-245` → `object/met-452817`, `object/stucco-frieze-with-animals-met-1984-505` → `object/met-453249`, `object/shaped-tiles-cuerda-seca-met-08-185` → `object/met-445345`. In the run that brings them, take the five and their five `media` out of `ingest/selected/first.json`; **after the import** look that `former` of `schema/former.json` has these five rows. The import writes them by holder and accession number; write by hand only one that is missing. Then the new ids go into `site/check-pages.json` (the page `object`), the head and the `:: see` and `:: picture` lines of `content/en/story/a-sun-and-a-lion-on-a-coin.md`, and the name of the text `content/en/object/dirham-of-kaykhusraw-ii-met-99-35-2379.md` with its citations: `grep -rl met-99-35 content site ingest` finds them. Each new record keeps the edges `found_at`, `made_in` and to a person that the old one had: look at each, and add what is missing in `schema/record-fixes.json`.
7. **One step for all holders**, after `wikidata` in `ingest/order.json`: `{"name": "objects", "run": "objects", "stage": "objects"}`. It runs them in the order of `holders`; a step for each holder does not exist. Then follow the eleven steps of the engine's `contracts/objects.md`, section 12.1, in their order: plan, compare with the counts, import, the looks at the pictures, and the import again until it ends with exit 0. If the pinned engine has no section 12.1, its version is too old: stop and ask.
8. Read the list “things from graves” and the flags. A mummy, a bone, hair or cloth from a body is a record in words, without a picture (D9). A gravestone with a portrait is no human remains.
9. Read the ten objects with the longest provenance, and every object from Sardis, Ephesus, Antioch, Pergamon, Troy and Zincirli. The museum repeats the holder's words: “excavated”, “purchased”, “gift of”. It never calls a thing a gift or a find of its own accord. An object whose record gives no way before 1970 goes with its number into `docs/work-orders/proof/T-05-provenance.md` for T-55b; so does one that a holder says was asked back, seized or returned.
10. **Count the kinds** for the pages of finds: a table in the pull request with the objects by kind and by level: coins, tiles and ceramics, textiles and carpets, metalwork, manuscripts, glass, sculpture, seals.
11. Second reader, repair, then the end of “Run an import”. The pictures wait for T-06.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No picture is copied from the Rijksmuseum (1,394 are withdrawn) or the Smithsonian (350 withdrawn); Princeton's 738 records for reading only are links.
- The American Numismatic Society (5,842 withdrawn lines) is cited by link only.
- A Torah case, a Qur'an leaf, an icon or a vessel for the Eucharist is described in words that its community would use; the holder's label stands beside it as the holder's.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a holder's record calls a thing human remains and shows it;
- the holder's number of an object of the slice is another than the number of its picture: write both, and rename nothing;
- the plan makes more than 6,500 records.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py count "ingest/objects-*" object least=3000 most=6500` | within the limits, with the number of each holder. The records of T-08 are not among them |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-05-reader.md 100` | 100 rows, 0 open: object, sentence on its provenance, the holder's words, and last the answer |
| `python3 -I docs/work-orders/proof.py count "ingest/objects-*" object lacks=held_by most=0` | 0 of them are without a holder |
| `grep -rlE "(met-99-35|sphinx-met-1976|animals-met-1984|cuerda-seca-met-08)" data content site ingest schema` | `schema/former.json`, `ingest/former.jsonl` where the import keeps it, and `site/addresses.lock`; nothing else |
| `node .engine/bin/museum.ts check addresses` | passes |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by holder: lines, records, `home`, `both`, `elsewhere`, `neither`, with a place, without a place; the table of the kinds.
