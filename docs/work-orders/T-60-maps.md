# T-60 · The maps

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-02, which wrote `ingest/maps.json` and the outline; E-09, the tools; E-15, the moving map |
| May run beside | every other order of group B after T-02; it changes no record, and shares `site/strings/en.json`, `site/check-pages.json`, `site/promises.json` and `docs/engineering/03-information-architecture.md` (“Files that several orders write”) |
| Model | Sonnet; the second reader Opus |
| Size | frame of the land `[25.5, 35.5, 45.0, 42.5]`, zooms 4 to 12, two archives, together below 64 MiB by the contract. Measured on 27 December 2026: 193 tiles of Copernicus, the land cover of ESA WorldCover, and the extract of OpenStreetMap, 989,096,956 bytes |
| Second reader | yes: the land at zooms 6, 9 and 12 in both themes at four places, and the page by keyboard, with a screen reader, with two fingers, without scripts and without the archives (step 11) |

## Goal

The map shows the land as a surveyor's sheet: cool grey ground, clear relief, water in the turquoise of a tile, and on it the places of the seven regions. Below it every level keeps its still map and its lists, so that the page is whole when the moving map does not come.

## Read

- The engine's `contracts/maps.md`, whole: section 2.5 for the extract, 3.2 for the credits, 4.1 for the colours, 5 for borders, 6 for the files, **6a** for the page, the points, the address and the words, **6b** for the way of the archives, 9 for the settings. This order names what Turkey writes and does not repeat the rest.
- The engine's order E-15, steps 6 to 12, and `site/reference/pages.ts`, the page `/map/` of the test museum: the pattern of the code, not of the look.
- `docs/engineering/03-information-architecture.md`, section 2.22; `docs/engineering/04-design-system.md`, section 12; `docs/engineering/05-editorial-frames.md`, the rows on Hatay and on Cyprus.
- The engine's `docs/runbook.md`: “The media release is public” and “R2 writes are shared”.

## Inputs

- **Raw files, read-only:** `$MUSEUM_RAW/datasets/elevation/copernicus-dem-glo30/`; `$MUSEUM_RAW/datasets/landcover/esa-worldcover-2021/`; `$MUSEUM_RAW/places/natural-earth/`; `$MUSEUM_RAW/places/admin-divisions/geoBoundaries-TUR-ADM1-all.zip`; the extract `/Volumes/LaCie/country-museums/osm/extracts/turkey.osm.pbf`, of which step 2 makes a copy.
- **The slice's own drawings are the still maps and stay:** `site/theme/drawing.ts` draws them from `site/chart/land.json`. So `build-locator.py` is not run. `map.frame` of `museum.json` is the first view; it stays, and so does `map.known`.
- **What the slice has and this order changes:** `mapPage` in `site/theme/finding.ts`, thirteen sections after T-01, one for each level; `"atlas": false` in `site/promises.json`. There is no `/search/map.json` and no script of a map in the slice.
- **The colours are decided:** `site/map-styles.json` is in the museum and is final (decision E30 of the engine). No order changes it.
- **Example:** the page of the test museum, above; a row of `pairs`: `{"shape":"Konya","place":"place/konya-province"}`; a point: `[37.8728,32.4921,"place/konya","Konya","central-anatolia-region",1,95,null,null]`.
- **Files that this order writes:** `ingest/maps.json`; `derived/tiles/tiles.json` (in git, this path and no other); `schema/geo/water.json`; `schema/geo/units-1.json`, made again by the tool; `mapPage` in `site/theme/finding.ts`; the colophon in `site/theme/about.ts`; `site/theme/map-points.ts`, new, with `groups` and `cut`; `site/scripts/map-address.js`, new; the four custom properties in `site/styles/parts.css`; `site/strings/en.json`; `site/check-pages.json`; `site/promises.json`; section 2.22 and the tree of addresses in `docs/engineering/03-information-architecture.md`, with a row in `docs/engineering/decisions.md`; `docs/work-orders/proof/T-60-looks.md` and `T-60-reader.md`. **Not written by the museum:** the index, the files of points and the scripts of the moving map; the kit makes them. The two archives are not in git.

## Steps

1. Branch `wo/T-60-maps` from `main`. Look that `.engine/tools/maps/build-basemap.py` (E-09), `.engine/site/kit/atlas.ts` and `.engine/tools/maps/release-tiles.mjs` (both E-15) are there. If one is not, stop and tell. Count the harvest for the map's sources.
2. **Copy the extract to the Mac's own disk** and check its hash there, because the build reads it many times and the drive is shared:

   ```sh
   mkdir -p /Volumes/country-build/work/maps/osm /Volumes/country-build/work/maps/turkey/tiles
   cp /Volumes/LaCie/country-museums/osm/extracts/turkey.osm.pbf /Volumes/country-build/work/maps/osm/
   (cd /Volumes/country-build/work/maps/osm && grep ' turkey.osm.pbf$' /Volumes/LaCie/country-museums/osm/extracts/SHA256SUMS | shasum -a 256 -c -)
   ```

   Right result: `turkey.osm.pbf: OK`. The copy is deleted when the archives are accepted.
3. **Extend `ingest/maps.json`,** which T-02 began. `frame`, `units` and the 81 `pairs` stay as they are. The other keys are those of the contract, section 9, and no other, because an unknown key stops the tools:

   - `zooms` `[4, 12]`; `detail_tiles` `6000`;
   - `osm`: `{"path":"/Volumes/country-build/work/maps/osm/turkey.osm.pbf","sha256":"7fba486ccf8fc89d22fc1ca1e4e45a7587f44d0eaeb8693a7e58057e2daed408","planet":"2026-12-21"}`;
   - `notes`: one sentence: “This map draws no border. Where a border or the name of a region was disputed, the page of that subject tells it.”;
   - `no_points`: `["kind:arsenal","kind:prison","kind:cemetery","kind:necropolis","kind:tumulus","kind:cave-site","kind:settlement-site","flag:human-remains"]`. An unguarded dig is shown by the town or the ancient city that it belongs to; its own page and the lists keep it. The kind `tomb` is not in the list, because here it holds the türbes, which people visit;
   - `overlays`: `[]`.
4. **Borders. The land has none, and there is no overlay to turn on.** The provinces of geoBoundaries come from OpenStreetMap, which draws who controls the ground, so they only say in which province a point lies. No line of the Sanjak of Alexandretta before 1939 is drawn, for good: this museum draws no disputed line (decision E30 of the engine), and the words say what is meant. Cyprus lies in the picture as land abroad, without a line and without a point. Should an overlay ever be allowed here: `frame` has one exact form, and the tools stop at any other: `05-editorial-frames.md, section 2`, and behind it, when one row is meant, a comma and the first cell of that row, letter for letter.

4a. **The notes on printed maps,** `schema/map-notes.json` (contract, section 7b). A scan of a printed map that shows land with a disputed border, or whose date is doubtful, waits in the import until this file has a note for it. The note then stands before the credit of the map on every page. An engine without `schema/disputed-borders.json` does not know the file: stop and tell. The file is `{ "notes": [ … ] }`, and its rows are:

   - **a disputed land,** `{ "land": "<id>", "note": "…" }`: one or two sentences in the words of its row in section 2 of `docs/engineering/05-editorial-frames.md`, without a verdict and without a word that the row does not carry:

     | `land` | The row of the frames | Scans that show it |
     |---|---|---|
     | `hatay` | “Hatay, 1936 to 1939” | 24 |
     | `cyprus` | “Cyprus, 1974” | 24 |
     | `kurdish-lands` | “The Kurdish question” | 2 |

   - **a doubtful date,** `{ "map": "<local_path of its line>", "note": "…" }`, for each such map that a page or a list of the museum uses: the date that is printed on the map itself, or the one in the record of its holder, and the note says which of the two. Open the map or the record; nobody guesses a year. When both are silent, the note says that. A row for a map takes the place of the notes on lands: when the map also shows a land of the table, the note says both.

   Counted on 27 December 2026: 62 scans pass the rule of the maker; 24 of them wait for a land and 31 for their date (`country` 18, `iraq-iran-253k-k501` 6, `europe-500k` 4, `syria-200k-k521` 3). A map without its note stays out, and the hand-back says how many. The import reads the file by itself.

5. **One known pair for each region.** Before a tile is built, prove that no source has its columns exchanged:

   | Region | The pair |
   |---|---|
   | Marmara | Edirne Q43387 north of Çanakkale Q199712 |
   | Aegean | Afyonkarahisar Q166824 east of Denizli Q170967 |
   | Mediterranean | Mersin Q134291 east of Antalya Q6487 |
   | Central Anatolia | Sivas Q107401 east of Konya Q79857 |
   | Black Sea | Trabzon Q45301 east of Samsun Q160450 |
   | Eastern Anatolia | Kars Q127063 north of Van Q83061 |
   | Southeastern Anatolia | Mardin Q188022 east of Gaziantep Q93338 |
6. **Build, one command after the other,** and read the output of each before the next:

   ```sh
   node .engine/tools/maps/inputs.ts --work "$MUSEUM_WORK"
   uv run .engine/tools/maps/build-basemap.py --work "$MUSEUM_WORK" --out /Volumes/country-build/work/maps/turkey/tiles
   uv run .engine/tools/maps/build-geo.py --work "$MUSEUM_WORK"
   node .engine/tools/maps/tile-list.mjs --from /Volumes/country-build/work/maps/turkey/tiles --out derived/tiles/tiles.json
   ```

   The first names the files that may be used and the credits, and stops when something is held, missing or in a wrong colour; the second makes `light-<yyyymmdd>.pmtiles` and `dark-<yyyymmdd>.pmtiles`; the third `schema/geo/water.json` and the outline; the fourth the list with `credit`, name, hash and size. `$MUSEUM_WORK/report.json` then has the tiles and bytes by zoom and the Class A operations of an upload. After the third command `git diff schema/geo/units-1.json` is empty: T-02 made the same file. An archive never changes under its name: a new build has a new day.
7. **The page.** `mapPage` calls `mapPart(ctx, o)` of `#engine/site/kit/atlas.ts` and puts `part` below the title, `scripts` at the end of the body and `styles` into the head. The thirteen sections of the levels stay below it as they are. The options:

   - `still`: the drawing of all places together, as `/place/` has it (`tl.map.words.all`), with its text for people who do not see it;
   - `lists`: the seven regions, each with **all** its places as links: the contract wants the lists whole. Where a region has more than 300, the list stands in a `details` element with the number in its summary, closed at first. A place whose position is rough stands here and says so on its own page;
   - `groups`, from `site/theme/map-points.ts`: the seven regions in the order of `schema/areas.json`, each with its slug and its label. **The groups are the regions and not the levels,** because a place has one region and many levels, and the kit gives a place one group;
   - `cut`, from the same file, a pure function. `group` is the region of the record; without a region it gives `null`. `file` is `<region>-<level>` with the slugs, `marmara-region-ottoman`, by the level of the record, and `<region>-all` for a place without one; where the build stops because a file is above 100,000 bytes, that file is cut by province, `marmara-region-ottoman-tr-34`. `step`: 1 for the seat of a province and for a place of importance 1, 2 for importance 2 and for a monument of importance 1, 3 for the rest. `rank`: the seat of a province 95; importance 1, 2, 3 gives 74, 49, 24 for a place and 64, 39, 14 for a monument. The higher rank gets its name first. If `/map/first.json` is above 100,000 bytes, only the seats and the kinds `city` and `ancient-city` keep step 1;
   - `address`: `map-address.js`.

   The kit alone decides what a sure position is, leaves out `no_points`, writes `/map/index.json`, `/map/first.json` and the files, and counts what it left out. Take these counts into the hand-back.
8. **The address.** `site/scripts/map-address.js` exports `readAddress(hash, index)`: for the slug of a region that stands in `index.groups` it gives `{ group }`, for anything else `null`. So `/map/#black-sea-region` opens a region, `/map/#8/37.8728/32.4921` a view, which the kit reads itself, and `/map/#ottoman` goes to the section of that level on the page, as in the slice: the script leaves an anchor alone. **There is no `?` in an address of the map:** it would reach the server. Correct section 2.22 and section 1 of `docs/engineering/03-information-architecture.md` to this: the files are `/map/<region>-<level>.json`, because the name of a file has no folder in the contract; the moving map shows all levels, by region; the levels stand below it. One row in `docs/engineering/decisions.md` says so with the reason.
9. **The words and the look.**

   - The strings of the contract, section 6a, in `site/strings/en.json`, in the voice of this museum. `map.off`: “The map did not load. The regions and their places are listed below.” `map.none`, which speaks of a view: “No place with a sure position lies in this view. The lists below name them all.” Without scripts stands: “The moving map needs a script. The regions and their places are listed here.” `tl.map.line` becomes “The places of the museum, by region. Below the map each level has a drawing of its own.”; `tl.map.still` stays.
   - `site/styles/parts.css`, for `.map-part`: `--map-text` is the text colour of the theme and `--map-face` its interface face, by the names that `site/styles/tokens.css` has for them; `--map-size: 0.8125rem`; `--map-room: clamp(20rem, 70vh, 44rem)`. The colours of the points come from `site/map-styles.json`.
   - The colophon links to `/assets/vendor/licences.txt`, “The licences of the programs that draw the map”, and its part `colophon.map` says what the map is made from.
   - **Names** come with the points, from the records; the picture of the land holds none. The disputed areas of Natural Earth have words of their own: none of them is printed. Where the Sanjak is named, it is “the Sanjak of Alexandretta, today's Hatay”.
10. **The checks and the promise.**

   - `site/check-pages.json`: the family `map` stays `/map/`. Under `scripted` comes `{ "fills": "map", "page": "/map/#8/37.8728/32.4921", "service": "map", "ready": "#map-part[data-answered]", "region": "#map-part", "empty": "/map/#10/42.1/37.6" }`; the second view is the open Black Sea.
   - `site/promises.json`: `"atlas": { "page": "/map/", "index": "/map/index.json" }` in place of `false`; `about` becomes “What Turkey in Layers promises its visitors, as the smoke test of a deploy asks for it (engine: docs/engineering/04-hosting-and-deploy.md). The map has its page, its index and its land.” No other line changes.
   - Look at `/map/`, `/place/`, a place, a road and a region at 390, 768 and 1440 pixels, in both themes, with and without scripts, with `node .engine/bin/museum.ts serve --tiles /Volumes/country-build/work/maps/turkey/tiles`: one row for each of the 60 looks in `docs/work-orders/proof/T-60-looks.md` (page, width, theme, scripts, and last what was found). On the four pages other than `/map/` the still map stands as in the slice, and no script of the map is there.
11. **The second reader,** with the real archives, by the same command. One row for each of the 29 looks in `docs/work-orders/proof/T-60-reader.md` (what, zoom or way, theme, and last “right” or what was found).

   **24 looks at the land:** zooms 6, 9 and 12 in both themes at four places, by changing the first number of the address:

   | Place | View |
   |---|---|
   | the Euphrates at Birecik, a great river | `#9/37.03/37.98` |
   | Mount Ararat, a mountain | `#9/39.70/44.30` |
   | Konya, a town in the plain | `#9/37.87/32.49` |
   | Antakya, in a province that was once disputed | `#9/36.20/36.16` |

   Right is: no line of a border, no name in the picture, no seam between two tiles or two sources, also not at the nine squares of 90 metres in the north-east; the river lies in its bed.

   **5 looks at the page:**

   | Way | Right is |
   |---|---|
   | by keyboard alone | the map, its seven buttons, the switches and the lists are reached in the order of the page; Escape closes the card; nothing holds the focus |
   | with a screen reader | the map has its name, the status is spoken, and the list gives the places of the view with their links |
   | with two fingers, on a phone or its simulator | two fingers move and zoom the map, and one finger scrolls the page over it |
   | without scripts | the drawing, the note, the credit, the seven lists and the thirteen levels are complete, and no empty room is left |
   | without the archives (`serve` without `--tiles`) | the drawing stays and the status says the words of `map.off` |
12. **The archives are handed over, not uploaded** (contract, section 6b). Run `node .engine/tools/maps/release-tiles.mjs --from /Volumes/country-build/work/maps/turkey/tiles`. It compares the two files with `derived/tiles/tiles.json` and prints the commands for the founder; it uploads nothing. Its output goes into the hand-back, with this line: “For the founder: attach the two archives to the release `media-packs` with these commands, then start the workflow Media.” A file on a public release is public at once, so nobody else does it, and no builder looks for a way to.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No map is drawn by hand, from memory or from an image. No layer is used whose licence the engine does not open.
- The tools read rivers, canals, water and the coast from OpenStreetMap, and no name, road, building, border or military object.
- No checkpoint, base, front line or camp gets a point, and T-02 leaves such items out before this order sees them.
- The scans of old maps are objects, not layers; the three series that the contract holds back stay out altogether.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two sources draw the coast, a river or a lake behind a dam differently, and it is seen;
- the tiles are above the budget: lower `detail_tiles`, and if that does not suffice, ask;
- a colour of the style looks wrong: say where, and change nothing;
- the kit asks for an option, a string or a key that this order does not name.

## Done when

| Command | Result |
|---|---|
| `git diff --stat origin/main -- site/map-styles.json site/chart/land.json`, and `node .engine/bin/museum.ts check map-styles` | the first prints nothing; the second passes |
| `python3 -I docs/work-orders/proof.py lies T-60` | seven pairs, all right |
| `node -e 'import("./.engine/tools/ingest/lib/map-notes.ts").then((m) => console.log(m.mapRules().notes.length))'` | 3 or more: the notes on printed maps are read, and no row has a fault |
| `python3 -I -c "import json;d=json.load(open('ingest/maps.json'));print(sorted(d),len(d['pairs']),len(d['overlays']),len(d['notes']),d['osm']['planet'])"` | the nine keys of the contract, section 9, and then 81, 0, 1 and 2026-12-21 |
| `git ls-files derived/tiles schema/geo derived/geo` | `derived/tiles/tiles.json`, `schema/geo/units-1.json` and `schema/geo/water.json`, and no `.pmtiles` |
| `node .engine/tools/maps/release-tiles.mjs --from /Volumes/country-build/work/maps/turkey/tiles` | both archives have the bytes and the hash of the list; it prints the founder's commands |
| `npm run build`, then `node .engine/bin/museum.ts check:built map` | passes: the note, the whole credit, both archives, every file of points at most 100,000 bytes, every point with its page, and the scripts of the page at most 75,000 bytes compressed |
| `grep -c '"place/konya"' dist/map/first.json` | 1 |
| `grep -o '<section class="[^"]*" id="[a-z-]*"' dist/map/index.html` piped to `wc -l` | 13 or more: the levels stand below the moving map |
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | passes |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-60-looks.md 60` | 60 rows, 0 open |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-60-reader.md 29` | 29 rows, 0 open |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |
| `npm run check:browser` | passes, with the states of the map |

## Hand back

“Hand back, in every order” of this folder's README. Also: tiles and bytes by zoom; the layers that were drawn; how many places are points and how many were left out, by the kit's reasons, as numbers; the output of `release-tiles.mjs` with the line for the founder.
