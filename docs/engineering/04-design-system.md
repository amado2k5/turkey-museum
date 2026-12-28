# Turkey in Layers: the design system

26 December 2026. This document fixes how the museum of Turkey looks and moves: colour, type, shape, motion, and
each screen. It follows `01-concept.md` (the idea) and `03-information-architecture.md` (the pages). The numbers
are also in `site/design.json`, which the build and the checks read; where this document and that file differ, the
file is wrong and is corrected. The engine's charter (`docs/engineering/07-eight-designs.md` in `museum-engine`)
says what the eight museums share and what each must own.

A section drawing: full-width bands, one for each level, read from the surface down. The page is a measured drawing,
so it is exact, flat and without shadows.

## 1. Colour

- The body of every band is the page ground (marble in the light theme, obsidian in the dark theme). Text contrast
  is therefore the same at every level.
- Turquoise (`link`) is the link and the focus ring. Iznik red (`accent`) marks the current level on the depth
  scale and nothing else; it never sets body text.
- Nine material colours (`mat…`) colour the 12 px edge of a band and its hatching: obsidian, basalt, bronze,
  marble, porphyry, tile turquoise, cobalt, bole red, concrete. They never lie behind text. A level is always named
  in words beside its edge, so the colour is never the only sign.

Both themes are complete. The theme follows the visitor's system setting, and a control in the footer changes it; the
choice is kept on the visitor's device and sent nowhere.

| Token | Light | Dark |
|---|---|---|
| `ground` | `#E6ECEF` | `#11171C` |
| `ground2` | `#DBDFDB` | `#20262A` |
| `ink` | `#1B1D1F` | `#ECEAE4` |
| `ink2` | `#4A4F54` | `#B4B6B1` |
| `rule` | `#7D837F` | `#7A807D` |
| `link` | `#0A6770` | `#62CBD1` |
| `visited` | `#5B4A84` | `#BCA9E6` |
| `accent` | `#A93420` | `#F07A5E` |
| `onAccent` | `#FFFFFF` | `#15181A` |
| `focus` | `#0A6770` | `#62CBD1` |
| `matObsidian` | `#2B2E33` | `#8E949C` |
| `matBasalt` | `#4A4D52` | `#9AA0A6` |
| `matBronze` | `#3F6B55` | `#6FB08F` |
| `matMarble` | `#7D837F` | `#D9DCD6` |
| `matPorphyry` | `#6E2A4A` | `#C77BA0` |
| `matTile` | `#0A6770` | `#62CBD1` |
| `matCobalt` | `#1F3F8F` | `#7FA2F0` |
| `matBole` | `#A93420` | `#E8806C` |
| `matConcrete` | `#6B6F73` | `#A9ADB0` |
| `focus_on_accent` | `#E6ECEF` | `#11171C` |

### 1.1 Contrast

Every colour is measured on the surface it stands on. Text needs 4.5 to 1 and a control or a mark needs 3 to 1
(WCAG 2.2, level AA). The engine's contrast check reads the surfaces from `site/design.json` and fails for a colour
in a style sheet that no surface lists.

| Theme | Surface | Colour | Value | On | Ratio | Needs |
|---|---|---|---|---|---|---|
| light | ground | ink | `#1B1D1F` | `#E6ECEF` | 14.18 | 4.5 |
| light | ground | ink2 | `#4A4F54` | `#E6ECEF` | 6.94 | 4.5 |
| light | ground | link | `#0A6770` | `#E6ECEF` | 5.53 | 4.5 |
| light | ground | visited | `#5B4A84` | `#E6ECEF` | 6.39 | 4.5 |
| light | ground | rule | `#7D837F` | `#E6ECEF` | 3.25 | 3 |
| light | ground | focus | `#0A6770` | `#E6ECEF` | 5.53 | 3 |
| light | ground | matObsidian | `#2B2E33` | `#E6ECEF` | 11.42 | 3 |
| light | ground | matBasalt | `#4A4D52` | `#E6ECEF` | 7.12 | 3 |
| light | ground | matBronze | `#3F6B55` | `#E6ECEF` | 5.11 | 3 |
| light | ground | matMarble | `#7D837F` | `#E6ECEF` | 3.25 | 3 |
| light | ground | matPorphyry | `#6E2A4A` | `#E6ECEF` | 8.41 | 3 |
| light | ground | matTile | `#0A6770` | `#E6ECEF` | 5.53 | 3 |
| light | ground | matCobalt | `#1F3F8F` | `#E6ECEF` | 8.13 | 3 |
| light | ground | matBole | `#A93420` | `#E6ECEF` | 5.50 | 3 |
| light | ground | matConcrete | `#6B6F73` | `#E6ECEF` | 4.25 | 3 |
| light | ground | accent | `#A93420` | `#E6ECEF` | 5.50 | 3 |
| light | ground2 | ink | `#1B1D1F` | `#DBDFDB` | 12.55 | 4.5 |
| light | ground2 | ink2 | `#4A4F54` | `#DBDFDB` | 6.14 | 4.5 |
| light | ground2 | link | `#0A6770` | `#DBDFDB` | 4.89 | 4.5 |
| light | ground2 | visited | `#5B4A84` | `#DBDFDB` | 5.65 | 4.5 |
| light | ground2 | focus | `#0A6770` | `#DBDFDB` | 4.89 | 3 |
| light | accent | onAccent | `#FFFFFF` | `#A93420` | 6.56 | 4.5 |
| light | accent | focus | `#E6ECEF` | `#A93420` | 5.50 | 3 |
| dark | ground | ink | `#ECEAE4` | `#11171C` | 15.01 | 4.5 |
| dark | ground | ink2 | `#B4B6B1` | `#11171C` | 8.83 | 4.5 |
| dark | ground | link | `#62CBD1` | `#11171C` | 9.44 | 4.5 |
| dark | ground | visited | `#BCA9E6` | `#11171C` | 8.56 | 4.5 |
| dark | ground | rule | `#7A807D` | `#11171C` | 4.48 | 3 |
| dark | ground | focus | `#62CBD1` | `#11171C` | 9.44 | 3 |
| dark | ground | matObsidian | `#8E949C` | `#11171C` | 5.90 | 3 |
| dark | ground | matBasalt | `#9AA0A6` | `#11171C` | 6.84 | 3 |
| dark | ground | matBronze | `#6FB08F` | `#11171C` | 7.12 | 3 |
| dark | ground | matMarble | `#D9DCD6` | `#11171C` | 13.03 | 3 |
| dark | ground | matPorphyry | `#C77BA0` | `#11171C` | 5.82 | 3 |
| dark | ground | matTile | `#62CBD1` | `#11171C` | 9.44 | 3 |
| dark | ground | matCobalt | `#7FA2F0` | `#11171C` | 7.16 | 3 |
| dark | ground | matBole | `#E8806C` | `#11171C` | 6.65 | 3 |
| dark | ground | matConcrete | `#A9ADB0` | `#11171C` | 7.99 | 3 |
| dark | ground | accent | `#F07A5E` | `#11171C` | 6.58 | 3 |
| dark | ground2 | ink | `#ECEAE4` | `#20262A` | 12.72 | 4.5 |
| dark | ground2 | ink2 | `#B4B6B1` | `#20262A` | 7.48 | 4.5 |
| dark | ground2 | link | `#62CBD1` | `#20262A` | 8.00 | 4.5 |
| dark | ground2 | visited | `#BCA9E6` | `#20262A` | 7.26 | 4.5 |
| dark | ground2 | focus | `#62CBD1` | `#20262A` | 8.00 | 3 |
| dark | accent | onAccent | `#15181A` | `#F07A5E` | 6.50 | 4.5 |
| dark | accent | focus | `#11171C` | `#F07A5E` | 6.58 | 3 |

## 2. Type

| Role | Face | Use |
|---|---|---|
| Reading | Spectral | All running text, and every name of a person, a place or a thing, wherever it stands |
| Interface | Commissioner | The museum's own words, labels and figures |
| Arabic script | Vazirmatn | As the table of scripts says |

All faces are under the SIL Open Font License. The measured coverage is in the engine's
`docs/engineering/notes/font-lab.md`. Font files are files of this repository, split by Unicode range and cut to the
characters that the records use. No page fetches a font from another host.

The imported names require Arabic digits and Urdu letters. The cut of Mirza carries them where Vazirmatn lacks them. The two Noto Serif files for Greek and the Latin fallback come from the regular and italic originals in the same folder. The cut keeps the Greek letters, the punctuation and the Latin letters that need a fallback, together with their marks. The pages still use Spectral for the body and Commissioner for the interface. The heaviest page in the trial can load 227,056 bytes of fonts against the limit of 280,000.

| Step | Size at 18 px base | Use |
|---|---|---|
| -1 | 15 px | notes, captions, the colophon or foot |
| 0 | 18 px | running text |
| 1 | 21.5 px | lead sentence, headings inside a block |
| 2 | 26 px | heading of a block |
| 3 | 31 px | heading of a page on a phone |
| 4 | 37.5 px | heading of a page |
| 5 | 45 px | the name of the museum on the home page |

- Scale 1.2. Line height 1.6 for running text, 1.2 for headings. Measure 66 characters at most.
- Interface text is 14 px at the least. Headings have weight 600; running text 400.
- Sizes are set in `rem`, so a visitor's own text size is kept. Text can be enlarged to 200 % without loss, and the
  page reflows at 320 px width without sideways scrolling.
- Figures in tables and counts have equal width (`font-variant-numeric: tabular-nums`).
- A string in another script is one element with `lang` and `dir`. Inside a line of another direction it is
  isolated (`<bdi>` or `dir` on its own element). Arabic text in parentheses inside a Latin line is wrapped in the
  isolates U+2066 and U+2069 by the engine, so that the parentheses do not turn.
- The first screen preloads two font files at most: the reading face in weight 400 and the interface face, each
  for the basic Latin range. Every other range loads when a page uses it, with `font-display: swap` and a fallback
  of matched width so that lines do not jump.

### 2.1 Scripts

| Script or language | Face |
|---|---|
| Anatolian hieroglyphs | Noto Sans Anatolian Hieroglyphs |
| Cuneiform | Noto Sans Cuneiform |
| Lydian, Lycian, Carian | Noto Sans Lydian, Noto Sans Lycian, Noto Sans Carian |
| Phrygian | Greek letters, as the editions print it |
| Greek | Noto Serif, because the reading face holds no Greek letters |
| Armenian | Noto Serif Armenian |
| Syriac | Noto Sans Syriac |
| Hebrew | Noto Serif Hebrew |
| Old Turkic | Noto Sans Old Turkic |
| Ottoman Turkish | Vazirmatn |
| Kurdish in Latin letters | the reading face |
| The sign after the Prophet's name | one extra file with the sign U+FDFA alone, cut from Scheherazade New 400 (SIL Open Font License); Vazirmatn lacks the sign. It stands behind Vazirmatn with `unicode-range: U+FDFA`, has no other use and is not loaded early. Its family name is "Turkey Layers Sign", because the licence reserves the name of the source |

These faces are chosen from measured coverage of their character maps; joining and shaping are tested in the thin
slice's browser check. That check uses a real name from the records for each script, and the check `fonts` then
holds the face for every built page. A script that Unicode does not hold is shown as a picture of the object, with
its reading as text. Search finds a name with and without its marks; the folds for this museum are in
`schema/search.json`.

### 2.2 Large screens

Running text (step 0) grows with the width of the screen, and every other size grows with it. The numbers are
`type.steps` in `site/design.json`.

| Step | Up to 1599 px | From 1600 px | From 1920 px | From 2560 px | From 3840 px |
|---|---|---|---|---|---|
| -1 | 15 px | 16 px | 17 px | 23.5 px | 33.5 px |
| 0 | 18 px | 19 px | 20.5 px | 28 px | 40 px |
| 1 | 21.5 px | 23 px | 24.5 px | 33.5 px | 48 px |
| 2 | 26 px | 27.5 px | 29.5 px | 40.5 px | 57.5 px |
| 3 | 31 px | 33 px | 35.5 px | 48.5 px | 69 px |
| 4 | 37.5 px | 39.5 px | 42.5 px | 58 px | 83 px |
| 5 | 45 px | 47.5 px | 51 px | 69.5 px | 99.5 px |
| interface, at the least | 14 px | 15 px | 16 px | 22 px | 31 px |

- A projector that shows 1280 × 720 gets the same layout as a laptop, with the body size one step up: 19 px, the
  size from 1600 px. The style sheet knows it by a page area of exactly 1280 by 720 px, so a window of exactly that
  size gets it too.
- The columns are set in `rem` and grow with the text, so a line keeps its number of letters.

## 3. Shape and space

- Bands run from edge to edge. No bordered cards, no shadows, no rounded panels.
- The newest band is on top: the visitor digs down.
- A band is as thick as the length of time of its level, on a compressed scale and with a least thickness. Its
  thickness never says how much the museum holds: that count stands in the band as a number.
- The heading of a level is `position: sticky` and stays at the top while its band is read. This needs no script.
  It holds the links Down and Up, each at least 44 px high, and grows to hold them.
- The depth scale: a vertical line with a tick at each level boundary and the year beside the tick, in the
  interface face with figures of equal width.
- Hatchings are CSS line patterns in the band edge: stone (diagonal), mud brick (broken horizontals), ash (dots),
  fill (crossed diagonals).

- Corners: controls 6 px, panels 0 px, figures 0 px.
- Space is counted in steps of 4 px: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Texture: four hatchings of section drawings (stone, mud brick, ash, fill) as CSS line patterns in a 12 px band
  edge. Textures are drawn in CSS or SVG by the build. No texture is a photograph, and none lies behind text.
- Layout: bands. Text column 44 rem at most. Margin: a depth scale 72 px wide on the left, from 768 px up; a 4 px
  edge strip on phones.

### 3.1 Addresses and words that are this museum's own

- The museum's own structures: `/level/<slug>/`, `/across/<level>/<region>/`, `/script/<slug>/`.
- A class whose page stands at an own address: `period` at `/level/<slug>/`; `topic:script` at `/script/<slug>/`. The class address redirects to it (engine decision E16).
- Lists by name stand under `/list/`, and the page that ties two records is `/ties/`.
- The header: Dig, Levels, Finds, People, Scripts, Stories. The field in it says "Dig for a place or a name". The
  move words: Down, Up, Across.
- The caption that says where a thing is kept: "Now in <holder>, <city>". It never has "From here." before it.
- The footer has this museum's own words: "About this dig", "Sources and licences", "Open data", and "Help this dig" for
  Volunteer, Shop, Donate and the address for letters.

### 3.2 The emblem

- A trench, cut down in steps through three layers of ground. The drawing is `site/static/emblem.svg`. It stands on a
  marble tile of its own, so one drawing serves both themes. It is not redrawn, turned, coloured anew or cut.
- ChatGPT drew it in two rounds. The first drawing showed three sheets, one above the other. The second shows the trench,
  and it is the one in use.
- It stands in the header before the name, in the footer above the groups, large on About, Volunteer and Donate, in the
  browser tab, on the start screen of a phone, and on the preview card.
- `favicon.svg`, `apple-touch-icon.png` and the emblem on `share.jpg` are made from it: `node tools/static.mjs --drawn`.
- Sizes: 32 px in the header (28 px on an upright phone, 24 px on a phone on its side), 48 px in the footer, 128 px at the
  right of the title of About, Volunteer and Donate (88 px on a phone). It adds no height to a page. All sizes are set in
  `rem` and grow with the text. The browser tab shows it at 16 px.
- It is decoration beside the name and has an empty text alternative. It is never a pattern and never a button alone.

## 4. Motion

| Move | Time | Curve | What moves |
|---|---|---|---|
| across | 260 ms | `cubic-bezier(.45,.05,.15,1)` | the level slides sideways to the next region |
| down | 0 ms | `none` | the page moves to the level below; the browser scrolls |

- These are the only movements of the museum. Nothing moves by itself: no carousel, no parallax, no film that starts
  alone.
- With `prefers-reduced-motion: reduce`, every movement is replaced by an immediate change.
- A movement never carries meaning alone: the page that it leads to has its own address and its own heading.

## 5. Each screen

| Screen | What changes |
|---|---|
| Phone, upright (320 to 430 wide) | The depth scale becomes a 4 px strip at the left edge with the level name above each band. Down and Up are two buttons at the foot of the band, 44 px high. |
| Phone, on its side (740 × 360, 844 × 390) | The sticky level heading is one line: the name of the level, Down and Up. The two links stay at least 44 px high, so the line is not lower than that. |
| Tablet (768 to 1024) | The depth scale appears, 72 px wide. Text column 44 rem at most. |
| Laptop (1280 to 1440) | Depth scale, text column, and a right column for the figures of the band. |
| Projector (1280 × 720) | The same layout as the laptop, with the body size one step up: 19 px. |
| Wide screen (1600) | As the laptop, base size 19 px. |
| Large screen (1920) | The same three columns, centred, base size 20.5 px. |
| TV and projector (2560, 3840) | Base size 28 px and 40 px. The depth scale is 120 px wide. Down, Up and Across take the focus in that order with the arrow keys of a remote. |

- This design is drawn for these sizes, and the thin slice tests it at them: 320 × 568, 360 × 740, 390 × 844,
  430 × 932, 740 × 360, 844 × 390, 768 × 1024, 1024 × 768, 1280 × 720, 1366 × 768, 1440 × 900, 1600 × 900,
  1920 × 1080, 2560 × 1440, 3840 × 2160.
- From 1600 px up the base size grows by the steps of section 2.2, because a large screen is read from further away.
- Nothing depends on a pointer: every control can be reached and used with the keys of a keyboard or a remote,
  in the order of the page.
- A phone on its side has little height. No bar stays fixed that takes more than 48 px of it.

## 6. Controls and states

- The focus ring is 3 px in the `focus` colour, 2 px away from the control, on every control and link. It is never
  removed. On a block of the `accent` colour it takes `focus_on_accent`. It has 3 to 1 on every ground (section 1.1).
- A control is at least 44 by 44 px. A link in running text is exempt, as WCAG allows. On a screen lower than 480 px the
  links of the header are 28 px high, so that its two rows leave room for the page.
- A part that a script fills has three designed states: an answer, an empty answer, and the service away. The words
  of each are in `03-information-architecture.md`. In the third state the page gives a plain link that does the
  same work without the service.
- Every page is complete without scripts. A script may add a movement or a filter; it never adds content.
- No state is shown by colour alone: the current place has words ("you are here") or `aria-current`, and a mark.

## 7. A slow connection

- The text of a page is in its HTML. Style sheets, fonts and pictures come after it and never hold it back.
- Every picture has its width and height in the HTML, loads lazily below the first screen, and has a text
  alternative. A page is useful before any picture has arrived.
- The budgets for style sheets and scripts are in `museum.json`, and the built check holds them.
- The browser check loads pages over a slow connection (150 ms for each request, pictures half a second late) and
  fails when the page jumps while it arrives.

## 8. The quiet page

A page about painful history carries `data-tone="quiet"`. On it:

- The band loses its hatching and its material colour: the edge is the `rule` colour.
- No Iznik red. No lead picture.
- The accounts are bands of equal height on wide screens only where their texts are of similar length; otherwise
  each takes the height it needs and none is folded.

- It never has a preview card with a picture. It uses the museum's text card.

## 9. The preview card

`/share.jpg`, a JPEG of 1200 by 630 px: Marble ground, the name in Spectral, the emblem above it, and a depth scale with five
ticks at the left edge. A record with a picture that may be shown uses that picture, cut by the engine. A record under a
frame, or with a caution flag, uses `/share.jpg`.

## 10. What this design does not use

- Nothing that Egypt's or Morocco's museum uses as its voice: their faces, their grounds, their header words, their
  motion.
- No ruin at sunset, no war picture as decoration, no pattern taken from a people as wallpaper.
- No picture of a prophet or a Companion, in any tradition's art. Human remains stand behind a notice with a blurred
  preview.

## 11. What the thin slice proves

- Each face of section 2 with real names, in both themes, at 320 px and at 3840 px.
- Each movement of section 4, with and without reduced motion.
- The contrast table against the rendered page, not only against the tokens.

## 12. The land map

A surveyor's sheet: the ground is a cool grey, the relief is clear, the cover of the land is nearly silent, and the
water is in the turquoise of a tile.

The file `site/map-styles.json` holds these colours for both themes. The engine draws the land with them
(order E-09, `tools/maps/build-basemap.py`), and the moving map takes the colour of its places from it
(`03-information-architecture.md`, section 2.22). The file is final, by decision E30 of the engine; no order changes it.

| What it is | Name in the file | Light | Dark |
|---|---|---|---|
| The ground of the page | `background` | `#E6ECEF` | `#11171C` |
| Bare land, in shadow | `land.shadow` | `#B4BFC4` | `#0B1013` |
| Bare land, flat | `land.flat` | `#DCE4E7` | `#1D252A` |
| Bare land, in the light | `land.light` | `#F4F8F9` | `#3A454B` |
| Farmland, in shadow | `cultivated.shadow` | `#BCC8BF` | `#17241F` |
| Farmland, flat | `cultivated.flat` | `#D3DDD3` | `#22332C` |
| Farmland, in the light | `cultivated.light` | `#E4EBE3` | `#32473D` |
| Scrub | `scrub` | `#D2DBD6` | `#232D2C` |
| Built land | `built` | `#C9BFB8` | `#3B3634` |
| Wetland | `wetland` | `#B9D3D2` | `#1C3C40` |
| Shallow water | `water_shallow` | `#8FBEC4` | `#1F5259` |
| Deep water | `water_deep` | `#B7D3D8` | `#12303A` |
| Rivers | `river_line` | `#6FA9B1` | `#2A6A72` |
| Canals | `canal_line` | `#8FBEC4` | `#1F5259` |
| The coast | `coast_line` | `#4A4F54` | `#7A807D` |
| A place on the map | `point` | `#A93420` | `#F07A5E` |
| Strength of scrub, a share of 1 | `scrub_strength` | 0.35 | 0.35 |
| Strength of built land, a share of 1 | `built_strength` | 0.8 | 0.8 |
| Strength of the coast, a share of 1 | `coast_strength` | 0.7 | 0.6 |
| Strength of the relief on farmland, a share of 1 | `relief_on_cultivated` | 0.8 | 0.8 |

- A place has at least 3 to 1 against every layer of the land, the shadows included.
- The picture of the land holds no border and no name.
