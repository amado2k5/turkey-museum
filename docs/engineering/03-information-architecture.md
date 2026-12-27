# Turkey in Layers: the information architecture

26 December 2026

This document fixes every address, every page type, the blocks of each page and the navigation of turkey.islam.museum.
It follows from `01-concept.md`, which is the law, from `05-editorial-frames.md` for contested subjects, and from
`02-journeys.md` for the way visitors move. Shapes, colours, type and motion are in `04-design-system.md`.

A **level** is a record of the engine's class `period`. A **region** is a record of the class `area`. A **band** is
the part of a page that shows one level.

## 1. The tree of addresses

```
/                                    the country's section (home)

The museum's own structures
/level/                              Levels
/level/<slug>/                       one level: the one page of a `period` record
/across/<level>/<region>/            one level in one region, where the list is long
/across/<level>/<region>/<class>/    one class of it, where that list is long too
/script/                             Scripts
/script/<slug>/                      one writing system: the one page of a `topic` record of the kind `script`

Landing pages at a class word
/place/                              Dig
/object/                             Finds
/person/                             People
/story/                              Stories

Records, class by class
/place/<slug>/                       the section of a place
/place/<slug>/<level>/               all records of one band, where the band is long
/area/<slug>/                        a region
/state/<slug>/                       a state or dynasty
/event/<slug>/                       an event
/route/<slug>/                       a road or crossing
/monument/<slug>/                    a monument or site
/person/<slug>/                      a person
/group/<slug>/                       a people, group or institution
/object/<slug>/                      an object
/holder/<slug>/                      a museum or library
/work/<slug>/                        a work
/source/<slug>/                      a source
/topic/<slug>/                       a subject that is not a script
/story/<slug>/                       a story
/<class>/<slug>/<group>/             all records of one connection, where the page shows only some
/source/<slug>/cited-in/             all records that cite a source, where the page shows only some

Permanent redirects
/period/<slug>/                      -> /level/<slug>/
/topic/<slug>/  (kind `script`)      -> /script/<slug>/
/period/                             -> /level/
/area/                               -> /place/
/<class>/  (no landing page)         -> /list/<class>/
/search/                             -> /find/

Finding
/find/                               the search page
/map/                                the map
/ties/                               how two records are tied
/list/                               every list
/list/<class>/                       one class, from A to Z
/list/<class>/<letter>/              one letter; further pages: /list/<class>/<letter>/2/
/list/<class>/kind/<kind>/           one kind of a class
/list/named/<name>/                  objects that share one name

About the museum
/about/                              About this dig
/about/volunteer/                    Volunteer on this dig
/about/donate/                       Donate to keep the dig open
/about/method/                       how it was made
/about/sources/                      sources
/about/licences/                     licences and credits
/about/cite/                         how to cite
/about/accessibility/                accessibility
/about/privacy/                      privacy
/about/colophon/                     colophon
/about/data/                         open data
/about/api/                          the open API, and MCP for AI

Files that are not pages for reading
/404.html                            the page for a wrong address
/sitemap.xml   /sitemaps/pages-<nn>.xml
/robots.txt    /llms.txt    /share.jpg
/emblem.svg    /favicon.svg    /apple-touch-icon.png    the emblem of the museum
/data/index.json   /data/<file>      the open data
/search/index.json and the files below /search/idx/, /search/sk/, /search/text/    the engine's index
/find/levels/<key>.json              which older name belongs to which level
/map/points/<level>/<region>.json    the points of the moving map
```

### 1.1 One page per thing

A page of a list after the first adds its number: `/place/<slug>/<level>/2/`, `/source/<slug>/cited-in/2/`.

A record has one page. Where a structure of the museum shows a class, the page is at the museum's own address, and the
class address answers with a permanent redirect. Links from sister museums and from the registry therefore still work.

| Class | The museum's own structure | Page | Class address |
|---|---|---|---|
| `period` | Levels | `/level/<slug>/` | redirects to `/level/<slug>/` |
| `topic`, kind `script` only | Scripts | `/script/<slug>/` | redirects to `/script/<slug>/` |
| `topic`, other kinds | none | `/topic/<slug>/` | is the page |
| `area` | none (see below) | `/area/<slug>/` | is the page |
| `place`, `object`, `story` | the concept uses the class address | `/<class>/<slug>/` | is the page |
| every other class with pages | none | `/<class>/<slug>/` | is the page |

`/across/<level>/<region>/` shows a region at one level only. It cannot stand for the region itself, because it needs
a level. So a region keeps its page at `/area/<slug>/`. The class `media` has no page.

Links inside the museum always use the final address. A redirect is for links from outside.

### 1.2 Words on the page for the engine's classes

The address never changes. The page may use its own word.

| Class | Word on the page | Plural |
|---|---|---|
| `period` | level | levels |
| `area` | region | regions |
| `object` | find | finds |
| all other classes | the engine's word | the engine's word |

An object that was not dug up is still listed under Finds. Its own page names its kind ("Coin", "Tile", "Manuscript")
and does not call it a find.

## 2. The page types

| No. | Page type | Address | Page family |
|---|---|---|---|
| 1 | The country's section (home) | `/` | `home` |
| 2 | Dig | `/place/` | `dig` |
| 3 | Levels | `/level/` | `levels` |
| 4 | Finds | `/object/` | `finds` |
| 5 | People | `/person/` | `people` |
| 6 | Scripts | `/script/` | `scripts` |
| 7 | Stories | `/story/` | `stories` |
| 8 | The section of a place | `/place/<slug>/` | `place` |
| 9 | One band in full | `/place/<slug>/<level>/` | `place-level` |
| 10 | A level | `/level/<slug>/` | `level` |
| 11 | Across | `/across/<level>/<region>/` | `across` |
| 12 | A region | `/area/<slug>/` | `area` |
| 13 | An object | `/object/<slug>/` | `object` |
| 14 | A record | `/<class>/<slug>/`, eight classes | `record` |
| 15 | A quiet page | the address of its record | `quiet` |
| 16 | A script | `/script/<slug>/` | `script` |
| 17 | A story | `/story/<slug>/` | `story` |
| 18 | A holder | `/holder/<slug>/` | `holder` |
| 19 | A source | `/source/<slug>/` | `source` |
| 20 | A list of connections | `/<class>/<slug>/<group>/` | `connections` |
| 21 | Find | `/find/` | `find` |
| 22 | The map | `/map/` | `map` |
| 23 | Ties | `/ties/` | `ties` |
| 24 | The index of a list | `/list/`, `/list/<class>/` | `index` |
| 25 | A long list | `/list/<class>/<letter>/` and others | `list` |
| 26 | A page about the museum | `/about/…` | `about` |
| 27 | The page for a wrong address | `/404.html` | `notfound` |

The build writes `/404.html` with `ctx.notFound`, which takes no page family. The name `notfound` is used only in the
museum's own list of pages to test.

### 2.0 What every page shares

**Blocks around the content, on every page, in this order:**

1. The skip link, "Skip to the content".
2. The header (section 3.1).
3. The main part, one `<main id="main">`, with one `<h1>`.
4. "Ways on" (section 3.3), the last block of the main part.
5. The footer (section 3.2).

The subsections below list only the blocks of the main part before "Ways on". They name "Ways on" where it differs.

**Head.** Every page uses `head()`. It writes `<title>` as "<title> · Turkey in Layers", and only the name of the
museum on `/`. "Title" below is the part before the dot.

**Description.** Where nothing else is said, it is the tagline of the museum from `museum.json`.

**Preview card.** Where nothing else is said, it is the museum's own `/share.jpg`. A record's own card comes from
`v.card`. It is never used for a record with one of the flags `prophet-depiction`, `no-depiction`, `human-remains` or
`image-withheld` (`cardOf` sees to this), nor for a record with the flag `contested`, nor for a quiet page. For these
last two the museum's template must leave out both `card` and the `image` of `v.jsonLd`, because `cardOf` does not
look at `contested`.

**Pictures.** Every picture on a page comes from `figure()`, and every small picture in a list from `thumb()`. No
template writes an `<img>` for a record. So these rules hold everywhere:

- A prophet or a Companion is never shown. The notice of `figure()` stands in the place of the picture, and the text
  of the record stays.
- Human remains are told in words. A picture stands only after a review, behind the notice and the blurred preview.
- No photograph of the dead, the wounded or the detained is in the museum's data, so no page can show one.

**Records without a page.** A record below the floor has no page. In a list, its row is plain text (`Row.url` is
absent).

**Without scripts.** Where a subsection says "complete", the page has no part that a script fills.

**Own kit code.** A view marked "museum's own" is not in `site/kit/`. The museum writes it in `site/theme/`, from the
store.

### 2.1 The country's section (home)

- **Address:** `/`
- **For:** showing the idea at once. One section through all levels, and a field to find a place.
- **Blocks:**
  1. The name of the museum (`<h1>`) and one sentence: "The newest level is on top. Go down to go back in time."
  2. "Dig for a place or a name": the field, its button "Find", and the link "All places, A to Z".
  3. The section: an ordered list of bands, the newest level first. Each band is one link to `/level/<slug>/` and
     holds the name of the level, its years, one small picture, one sentence and the number "<n> records".
  4. "Start with a story": one row for each story chosen for the start, as text with a small picture.
- **Data:** `store.chapters` in reverse order; `chapterYears` for the years; `store.inChapter` for the count; the
  `period` record for the sentence (`desc`) and the picture (`thumb`).
- **Thickness of a band:** the length of time of its level, on a compressed scale, with a least thickness so that
  every band can be tapped. It does not depend on what the museum holds. The count stands in the band as a number.
- **Fields:** `periods.json`: `id`, `label`, `start`, `end`, `shown_start`, `deep`. `period` record: `desc`, `img`.
- **Without scripts:** complete. The form leads to `/find/`.
- **Three states:** the answers of "Dig for a place or a name" under the field use the states and the words of section 2.21.
- **A missing part:** a level with no picture shows none, and its band keeps its text. No grey box stands in its
  place.
- **Title and description:** the name of the museum; the tagline.
- **Card:** the museum's own.
- **Ways on:** the bands themselves are the ways on. The block "Ways on" is not repeated.

### 2.2 Dig

- **Address:** `/place/`
- **For:** the header word Dig: choosing a place to stand in.
- **Blocks:**
  1. Title "Dig" and one sentence: "Choose a place. Its page is a section through its own levels."
  2. "Dig for a place or a name", as on the home page.
  3. "By region": each region with a still map, its number of places and its provinces as links.
  4. "Places with many levels": the places with records at the most levels.
  5. Links: "All places, A to Z" (`/list/place/`) and "The map" (`/map/`).
- **Data:** `store.areas`; `areaView` for `units` and `total`; the museum's own `placeLevels` (section 2.8) for block
  4; `rowOf` for rows.
- **Fields:** `areas.json`: `label`, `order`, `units`. `place`: `label`, `names`, `within`.
- **Without scripts:** complete, except the answers of the field. The regions and the list are plain links.
- **Three states:** those of section 2.21 under the field.
- **Title and description:** "Dig: the places of Turkey"; the sentence of block 1.
- **Card:** the museum's own.

### 2.3 Levels

- **Address:** `/level/`
- **For:** the header word Levels: all ages in one list, with more text than the home page has.
- **Blocks:**
  1. Title "Levels" and one sentence: "The newest level is on top. Levels overlap where history did."
  2. The list of levels, the newest first: name, years, sentence, "<n> records", and its states as links.
  3. "How the levels were dated": one paragraph and a link to `/about/method/`.
- **Data:** `chapterView` for each level (`years`, `total`, `groups` for the states).
- **Fields:** as for the home page.
- **Without scripts:** complete.
- **Title and description:** "Levels"; the sentence of block 1.
- **Card:** the museum's own.

### 2.4 Finds

- **Address:** `/object/`
- **For:** the header word Finds: the objects, by level, by kind and by holder.
- **Blocks:**
  1. Title "Finds" and one line that counts the objects and their holders.
  2. "By level": each level, the newest first, with "<n> finds" and a few rows with small pictures.
  3. "By kind": the kinds with their counts, each a link to `/list/object/kind/<kind>/`.
  4. "By holder": the museums and libraries with the number of objects each keeps, in this country and abroad.
  5. Link: "All finds, A to Z" (`/list/object/`).
- **Data:** `holdingsLine` and `holdings` (`site/lib/holdings.ts`); `chapterView`; `rowOf`; `thumb`.
- **Fields:** `object`: `kind`, `label`, `img`, `rel` `held_by`.
- **Pictures:** `thumb()` leaves out hidden and veiled pictures. Objects that are human remains have a text row only.
- **Without scripts:** complete.
- **Title and description:** "Finds"; the line of block 1.
- **Card:** the museum's own.

### 2.5 People

- **Address:** `/person/`
- **For:** the header word People: peoples and communities first, then single people.
- **Blocks:**
  1. Title "People" and one sentence: "The peoples and communities of this land, and the people who are known by
     name."
  2. "Peoples and communities": rows in alphabetical order, each under the name it uses for itself.
  3. "People by level": each level, the newest first, with a few rows.
  4. Links: "All people, A to Z" (`/list/person/`), "All groups and institutions, A to Z" (`/list/group/`).
- **Data:** `store.byClass` for `group` of the kinds `people` and `religious-community`; `byName`; `chapterView`;
  `rowOf`.
- **Fields:** `group`: `kind`, `label`, `names`. `person`: `label`, `names`, `start`, `end`, `chapter`.
- **Pictures:** none in block 2. In block 3 by `thumb()`, which gives none for a person who is never shown.
- **Without scripts:** complete.
- **Title and description:** "People"; the sentence of block 1.
- **Card:** the museum's own.

### 2.6 Scripts

- **Address:** `/script/`
- **For:** the header word Scripts: the writing systems, by the level where people wrote them.
- **Blocks:**
  1. Title "Scripts" and one sentence: "A script stands at the level where people wrote it."
  2. The levels, the newest first. In each: its scripts, each with its name, a few of its letters as text, and "<n>
     texts". A script that was written at several levels stands in each of them.
- **Data:** `topic` records of the kind `script`; the museum's own `scriptLevels`, which reads their `in_period`
  edges; `name()`.
- **Fields:** `topic`: `label`, `names`, `rel` `in_period`. `museum.json`: `scripts`.
- **Without scripts of the browser:** complete.
- **Title and description:** "Scripts"; the sentence of block 1.
- **Card:** the museum's own.

### 2.7 Stories

- **Address:** `/story/`
- **For:** the header word Stories: the guided digs.
- **Blocks:**
  1. Title "Stories" and one sentence: "One place or one question, told level by level."
  2. The stories: title, line, the levels it goes through, its number of parts, a small picture.
- **Data:** `store.stories`; the `story` records of `store.byClass`; `thumb`.
- **Fields:** the front part of the story file: `title`, `kind`, `line`; each part's `period`.
- **An empty list** says: "No story is written yet." and links to Levels.
- **Without scripts:** complete.
- **Title and description:** "Stories"; the sentence of block 1.
- **Card:** the museum's own.

### 2.8 The section of a place

- **Address:** `/place/<slug>/`. One band has the address `/place/<slug>/#<level>`.
- **For:** the main page of the museum: one place, read from the newest level down.
- **Blocks:**
  1. The place line: district, province, region, each a link; then "On the map" (`/map/#<level>`, at the newest level
     of the place that has records).
  2. The name used now (`<h1>`), the kind of place, and one sentence.
  3. The home notice, when a sister museum owns the record.
  4. The lead picture, when there is one.
  5. The account, when one is written.
  6. **The section:** an ordered list of bands, the newest first. Each band is a `<section id="<level>">` with:
     1. The heading: the name of the place at that level, first in the script of that level, then in Latin letters;
        then the name of the level, its years and "<n> records". It stays at the top while the band is read. It
        grows to hold the links Down and Up, each at least 44 px high.
     2. What stood there: monuments, states and events.
     3. The finds: each with a small picture and "Found here. Now in <holder>, <city>."
     4. The people and the texts of that level.
     5. Where the band is long: "All <n> records of this band" (`/place/<slug>/<level>/`).
     6. Across: "Across the country at this level" (`/level/<level>/#<region>`).
  7. "Level not known": records tied to the place whose level no source gives. Absent when there are none.
  8. "Its names": every form of the name, its language, who used it, and its source.
  9. "Near here": places and monuments with their distances.
  10. "At a glance": position, area, population and other facts, each with its date and source.
  11. "In open books", "Identifiers", credits, then "Sources" and "How to cite this page".
- **Thickness of a band:** at least the length of time of its level, on the compressed scale of the home page. A band
  with records grows to hold them.
- **An empty band** has only the thickness of its time. It has the name and the years of the level and the words
  "nothing is recorded here for this level". It has the link Across and no other block.
- **Two levels in one band.** Where two levels overlap in time and both left something here, they stand side by side.
  On a narrow screen the later one stands first and the other directly below it. Each has its own heading.
- **When no name is recorded for a level,** the heading has the name used now and the words "no name is recorded for
  this level".
- **Data:** `recordView(store, r, { near })` for blocks 1 to 5 and 7 to 11; `cites`, `name`, `figure`, `sourceLine`,
  `credit`. Block 6 is the museum's own view `placeLevels(store, r)`. It takes the records that have an edge to the
  place, and those whose `within` holds the place, and groups them by `chapter`. `v.groups` is not printed, because
  the bands show the same records. `v.through` is not printed, because it counts the region and not the place.
- **Fields:** `label`, `names`, `kind`, `desc`, `geo`, `geop`, `within`, `area`, `img`, `facts`, `src`, `ext`. For the
  name of a band: `x.level_names`, a list of `{ "period": "period/<slug>", "t": <the name>, "lang": <its language>,
  "latin": <in Latin letters, optional>, "s": <index in src> }`. A name stands in a band only when a source ties it to
  that level.
- **Without scripts:** complete. Down and Up are links to the next band of the page. The depth scale has its ticks and
  years. The mark of the level in view is absent.
- **Three states:** no part is filled by a script. The script only marks the level in view and moves the focus.
- **Pictures:** a depiction of a prophet or a Companion among the finds keeps its row and its text and has no picture.
- **Title:** the label; `v.fullTitle` where two places share it. **Description:** `v.description`.
- **Card:** the record's own, under the rules of section 2.0.
- **Ways on:** Across at the newest level that has records; the nearest place; the province.

### 2.9 One band in full

- **Address:** `/place/<slug>/<level>/`, written only when a band has more records than the place page shows.
- **For:** all records of one place at one level.
- **Blocks:**
  1. The place line, with a link back to the band (`/place/<slug>/#<level>`).
  2. The title: the name at that level and the name of the level; the years; "<n> records".
  3. The records, grouped by class, as rows. A list of more than one page has page links.
- **Data:** the museum's own `placeLevels`; `listView`; `rowOf` with `from`; `thumb`.
- **Fields:** those of a row.
- **Without scripts:** complete.
- **Title and description:** "<Place>: <level>"; "<n> records of <place> at this level."
- **Card:** the museum's own.
- **Ways on:** Up and Down to the bands of the same place; Across to `/level/<level>/#<region>`.

### 2.10 A level

- **Address:** `/level/<slug>/`. The class address `/period/<slug>/` redirects to `/level/<slug>/`.
- **For:** the whole country at one level. This is where Across leads.
- **Blocks:**
  1. The heading of the level: name and years, with Down and Up. It stays at the top while the page is read.
  2. One sentence, then the lead picture.
  3. The account: who ruled, who lived here, which languages were written.
  4. "States", as rows.
  5. "Peoples", as rows.
  6. "Written languages": the scripts of this level, each with a short text as text.
  7. "Places by region": one part for each region, `id="<region>"`. Each has its count, a few rows and, where there
     are more, "All of <region> at this level" (`/across/<level>/<region>/`).
  8. "Events", "People", "Monuments", "Finds" and "Works", each with a few rows.
  9. "Beyond the border": places in neighbouring lands that this level reaches, as rows. A subject whose home is an
     open sister museum has the link to it.
  10. "Sources" and "How to cite this page", with the sources of the first and the last year.
- **Data:** `chapterView` (`record`, `years`, `groups`, `areas`, `earlier`, `later`); `crossingView` for the rows of
  block 7; `scriptLevels`; `figure`; `sourceLine`.
- **Fields:** `period`: `label`, `desc`, `img`, `src`. `periods.json`: `start`, `end`, `src`.
- **An empty region** says "nothing is recorded in this region for this level".
- **Without scripts:** complete. Down and Up are links to the next level's page.
- **Title and description:** "<Level> (<years>)"; `v.record.description`.
- **Card:** the record's own, under the rules of section 2.0.
- **Ways on:** Up is `later`, Down is `earlier`. Across leads to Places by region on the same page.

### 2.11 Across

- **Address:** `/across/<level>/<region>/`, written only when a region has more records at a level than the level page
  shows.
- **For:** one level in one region, in full.
- **Blocks:**
  1. Title "<Region>: <level>", the years, "<n> records", and links to the level and the region.
  2. The records by class: places, monuments, states, events, people, finds, works. Each group has its count and its
     rows.
  3. "The same level in other regions": each region with its count.
- **Data:** `crossingView` with `most` set to `PER_PAGE`; the counts from `store.inCrossing`. A class with more rows
  leads to further pages from `listView`, at `/across/<level>/<region>/<class>/`.
- **Fields:** those of a row.
- **Without scripts:** complete.
- **Title and description:** "<Region>: <level>"; "<n> records of <region> at this level."
- **Card:** the museum's own.
- **Ways on:** Up and Down to the same region at the next level; Across to the next region at this level. Where that
  page was not written, the link leads to `/level/<level>/#<region>`.

### 2.12 A region

- **Address:** `/area/<slug>/`
- **For:** one geographical region: its provinces and what the museum holds from it at each level.
- **Blocks:**
  1. Title, one sentence, a still map.
  2. The account, when one is written.
  3. "Its levels": each level, the newest first, with its years and count, as a link to `/level/<level>/#<region>`.
  4. "Its provinces": rows.
  5. "Places to stand in": the best-known places.
  6. "Sources", with the source of the division into regions, and "How to cite this page".
- **Data:** `areaView` (`record`, `chapters`, `units`, `groups`).
- **Fields:** `area`: `label`, `desc`, `src`. `areas.json`: `units`, `order`.
- **Without scripts:** complete.
- **Title and description:** the label; `v.record.description`.
- **Card:** the record's own, under the rules of section 2.0.
- **Ways on:** Across to `before` and `after` in the order of `areas.json`.

### 2.13 An object

- **Address:** `/object/<slug>/`
- **For:** one object: where it was found, where it is kept, which level it belongs to.
- **Blocks:**
  1. The band at the left edge: the level, as a link; then the place line, "Found here. Now in <holder>, <city>." The
     words "Found here" stand beside the name of the find-spot, which is a link to its band. When no find-spot is
     recorded, the line is "Where it was found is not recorded. Now in <holder>, <city>."
  2. The title, the name line, the kind, the date with its precision, one sentence.
  3. The home notice, when a sister or islam.museum owns the record.
  4. The lead picture, large, with its caption, credit and licence. Then the other pictures.
  5. The account, when one is written.
  6. The text on the object, when there is one: first in its script, then in Latin letters, then in English. Each
     version names who read or translated it.
  7. "Where it comes from": the provenance, under the label "As <holder> states it". For an object under the frame on
     collections, the labelled accounts of that frame follow (section 2.15).
  8. "At a glance": material, size, number, licence.
  9. "Tied to": the connections, in groups.
  10. "Identifiers", credits, "Sources", "How to cite this page".
- **Data:** `recordView`; `figure`; `credit`; `connections` through `v.groups`; `v.kept`; `name`; `cites`.
- **Fields:** `label`, `names`, `kind`, `start`, `end`, `chapter`, `rel` (`found_at`, `held_by`, `made_in`,
  `minted_at`), `facts`, `img`, `src`, `ext`, `flags`.
- **Human remains:** told in words. The notice and the blurred preview come from `figure()`. No row, no card and no
  other page shows the picture.
- **A depiction of a prophet or a Companion:** the notice of `figure()` stands in block 4, with the link to the
  holder. All text blocks stay.
- **Without scripts:** complete. A model opens as a file; a film and a sound play in the browser's own player.
- **Three states:** no part is filled by a script, except a model that the visitor asks for. Its answer is the model.
  Empty: the control is absent when the record has no model. Service away: "The model did not load. The picture and
  the text are complete without it."
- **Title and description:** `v.fullTitle`; `v.description`.
- **Card:** the record's own, under the rules of section 2.0.

### 2.14 A record

- **Address:** `/<class>/<slug>/` for `state`, `event`, `route`, `monument`, `person`, `group`, `work`, `topic`.
- **For:** everything the museum knows of one record of these classes. They share one layout.
- **Blocks:**
  1. The band at the left edge: the level, as a link; then the place line.
  2. The title, the name line, the kind, the years, one sentence.
  3. The tie to the country, when the person or the thing comes from elsewhere.
  4. The home notice, when a sister or islam.museum owns the record.
  5. The lead picture.
  6. The account. Where the record is under a frame of the kinds D, E or F, the labelled accounts stand here in the
     order of the frame.
  7. The block of its class (see the table).
  8. "At a glance" and "Its names".
  9. "Tied to": the connections, in groups. A long group leads to its own list.
  10. "Near here", for a monument.
  11. The other pictures.
  12. "In open books", "Identifiers", credits, "Sources", "How to cite this page".

| Class | Block 7 | What else differs |
|---|---|---|
| `state` | "Its rulers", in order; "Its places at this level" | A state of several levels names each in block 1 |
| `event` | "Where and when", with the place | An event under a frame of kind A, B or C is a quiet page |
| `route` | "Its stops", in order | No name line when there is no name in another script |
| `monument` | "What stands there now" | Block 1 leads to the band of its place |
| `person` | "Offices", with years | No picture for a person who is never shown |
| `group` | "The levels where it is recorded" | A community's own account stands first (kind D) |
| `work` | "Its text", as text where it is open | "Written by" stands beside the title |
| `topic` | "Where it is met": places by level | A script is not here (section 2.16) |

- **Data:** `recordView` (`account`, `dates`, `facts`, `names`, `groups`, `stops`, `near`, `books`, `ids`, `home`,
  `earlier`, `later`, `way`); `figure`; `name`; `cites`; `hijri`; `honorific` for text that is not from the account;
  `sourceLine`. The rulers of a state come from `rulersOf` (`site/lib/rulers.ts`).
- **Fields:** `label`, `names`, `kind`, `desc`, `tie`, `start`, `end`, `chapter`, `rel`, `facts`, `stops`, `geo`,
  `img`, `src`, `ext`, `flags`, `own`.
- **A person of the Islamic era** whom islam.museum holds is shown as a copy, with the link to the full record there.
- **Without scripts:** complete.
- **Title and description:** `v.fullTitle`; `v.description`.
- **Card:** the record's own, under the rules of section 2.0.
- **Ways on:** Up is `v.later`, Down is `v.earlier`. Where neither exists, `v.way` gives "Before in the list", "Next
  in the list" and "The list".

### 2.15 A quiet page

- **Address:** the address of its record, most often `/event/<slug>/` or `/topic/<slug>/`.
- **For:** a subject under a frame of kind A (a painful event), B (a contested land or status) or C (a war whose
  parties the hard block covers). The page has `data-tone="quiet"`.
- **The war of 1919 to 1922; the fire of İzmir (Smyrna), September 1922** has its page here, of kind A, at
  `/event/<slug>/`. Its place line leads to İzmir. Its accounts stand in this order: Findings of the Inter-Allied
  commissions; Academic consensus or debate; Official positions of Greece and Turkey; the Greek Orthodox and Armenian
  accounts; the account of the Muslims of western Anatolia. On the fire, the page gives who each source says set it,
  and says that they disagree.
- **Blocks:**
  1. The place line. The band at the left edge has no hatching and no colour of a material.
  2. The title in the museum's own words from the frame, the years, one sentence. The engine's kind is not printed,
     because some kinds are words of judgment.
  3. The notice: "This page is about painful history. It shows no photograph of the dead, the wounded or the
     detained."
  4. "What the sources agree on": dated facts, and figures with who counted, when, and the range.
  5. "The order of these accounts is fixed and says nothing about their weight." Then the labels, each a link.
  6. The accounts: one block for each label, in the order of the frame, with equal width and equal type. None is
     folded. Directly under each: "Sources of this account".
  7. The tension cards of the subject. Each has its question, what is agreed, what is open, and its readings with
     their sources.
  8. "How it is remembered", for kind A.
  9. "Words that people use for this": each word that the frame leaves to its users, with who uses it, when and in
     which document.
  10. Documents, memorials, buildings or a map. For kind B, every map carries the note of the page.
  11. The places and records of the page, as plain rows without pictures.
  12. "Sources" and "How to cite this page".
  13. The way out: "Leave this subject: go to <a place> and its levels."
- **Data:** `recordView` for names, dates, sources and rows; `prose` and `Notes` (`site/lib/prose.ts`) for blocks 4 to
  9, one block for each label. The labels come from `schema/perspectives.json`, the cards from
  `content/tensions/<slug>.json` through `tensionView`.
- **Fields:** those of a record, and `x.frame`, the slug of its frame.
- **The line on the second reader** stands with the sources: "A second reader read this page." It says that this reader
  is an AI model.
- **When the page exists:** only when a second reader has read it (its line in `content/reviews/pages.json`). The
  founder decided the sentences on the armed part of the Kurdish question on 26 December 2026. Until the second reader
  has read a page, the record carries the flag `below-floor`: it has no page, its rows are plain text and no link
  leads to it.
- **Names:** the group of the armed part of the Kurdish question is "an armed Kurdish group"; any other is "an armed
  group" or "militants". The page says: "This museum names an armed group of the modern period only if it became a
  government, an army or a legal party, or signed a published agreement with a state, and no official list of
  terrorist organisations holds it. For every other group it tells what was done, where, when and to whom."
- **Pictures:** below the accounts only. Never the dead, the wounded or the detained. No picture of war as decoration.
  No lead picture.
- **Without scripts:** complete.
- **Title and description:** the title of the frame's own words; the sentence of block 2, never a word that the frame
  leaves to its users.
- **Card:** always the museum's own `/share.jpg`. No `image` in the JSON-LD.
- **Ways on:** block 13 stands in its place, with Across to the level as a plain link.

Pages under the frames of kinds D, E, F and G are not quiet pages. They keep the look of their class. They use blocks
5, 6 and 7 of this page in the place of the account, and need a second reader too.

### 2.16 A script

- **Address:** `/script/<slug>/`. The class address `/topic/<slug>/` redirects to `/script/<slug>/`.
- **For:** one writing system: where and when it was written here, with texts as text.
- **Blocks:**
  1. The band at the left edge, with every level at which the script was written.
  2. The title, the name of the script in its own letters where a source gives one, one sentence.
  3. The home notice, when a sister owns the subject.
  4. The account.
  5. "Its signs": the letters as text, each with its sound where a source gives it. Direction and language are marked.
  6. "Texts": each in the script, then in Latin letters, then in English; then the object it stands on and its
     find-spot.
  7. "Where it was written": places by level.
  8. "Tied to", "Sources", "How to cite this page".
- **Data:** `recordView`; `name`; `connections`; the museum's own `scriptLevels`; `rowOf`.
- **Fields:** `topic`: `kind` `script`, `label`, `names`, `rel` `in_period`. `work` and `object`: their edges to the
  script, and the text in the content files.
- **Without scripts of the browser:** complete.
- **An empty list of texts** says: "No text in this script is in the museum yet."
- **Title and description:** the label; `v.description`.
- **Card:** the record's own, under the rules of section 2.0.
- **Ways on:** Up and Down lead to the scripts of the newer and the older level; Across to the level.

### 2.17 A story

- **Address:** `/story/<slug>/`. One part has the address `#s-<n>`.
- **For:** a guided dig: one place or one question, told level by level.
- **Blocks:**
  1. The title and the line. "Goes through:" with the levels, each a link to its part.
  2. The opening.
  3. The parts, each a band: the heading with the title of the part, its level and its place, with Down and Up; the
     picture; the text; the labelled accounts, when a matter is told in more than one way; what to open next; Across
     to the level.
  4. Who wrote the story and on which day.
  5. "Sources" and "How to cite this page".
- **Order:** a story that follows one place starts at the newest level and goes down. A story that follows one
  question may have another order, and its opening says so.
- **Data:** `store.stories`; `prose`; `Notes`; `figure`; `sourceRows`; `sourceLine`.
- **Fields:** the story file: `title`, `kind`, `line`, and for each part its text, `picture`, `place`, `period`,
  `see`, `view`.
- **Kinds:** `exhibit`, `tour` and `walk`. The kind `long-view` is not used, because the engine demands that its parts
  go forward in time.
- **Without scripts:** complete. Down and Up are links to the next part.
- **Title and description:** `story.title`; `story.line`.
- **Card:** the record's own, under the rules of section 2.0. A story that touches a quiet subject has the museum's
  own card.
- **Ways on:** the place of the last part, the level of the last part, and the list of stories.

### 2.18 A holder

- **Address:** `/holder/<slug>/`
- **For:** a museum or library, in this country or abroad, and what it holds from this land.
- **Blocks:**
  1. The place line: city and country. A holder has no band, because it belongs to no level.
  2. The title, the kind, one sentence.
  3. "What it holds from this land": "<n> objects", then the levels, the newest first, each with its count and a few
     rows. Each row has the object's number at the holder.
  4. "How these objects came here": the holder's own statements of provenance, under the label "As <holder> states
     it". Absent when it has published none.
  5. The link to the list of all its objects.
  6. "At a glance", "Identifiers", "Sources", "How to cite this page".
- **Data:** `recordView`; the group of `held_by` in `v.groups` for the full list; `holdings` for the count; the
  museum's own grouping by `chapter`; `rowOf` with `from`, which prints the museum number; `thumb`.
- **Fields:** `holder`: `label`, `names`, `desc`, `geo`, `facts` `website`, `src`. `object`: `held_by`, `chapter`, the
  number.
- **Wording:** excavated, bought, removed, exported, returned. Not "gift" for an object that was taken, and not
  "stolen" unless a court said so.
- **Without scripts:** complete.
- **Title and description:** "<Holder>: what it holds from this land"; `v.description` and the count.
- **Card:** the record's own, under the rules of section 2.0.
- **Ways on:** the next and the previous holder in the list, and Finds.

### 2.19 A source

- **Address:** `/source/<slug>/`
- **For:** one source: what it is, its licence, and which records rest on it.
- **Blocks:**
  1. The title, the kind, one sentence. No band.
  2. "At a glance": author, year, publisher, licence of the data, the day it was read.
  3. The link to the source itself.
  4. "Records that rest on it": "<n> records", then rows in groups by class. A long list leads to
     `/source/<slug>/cited-in/`.
  5. "Identifiers" and "How to cite this page".
- **Data:** `recordView` (`facts` has the licence); the museum's own `citedIn(store, r)`, which reads `src` of every
  record, because the engine gives no such list; `listView` for the long list.
- **Fields:** `source`: `kind`, `label`, `facts`, `page`, `ext`. Every record: `src`.
- **Without scripts:** complete.
- **Title and description:** the label; `v.description`.
- **Card:** the museum's own.
- **Ways on:** the next and the previous source in the list, and `/about/sources/`.

### 2.20 A list of connections

- **Address:** `/<class>/<slug>/<group>/`, written when a group has more records than the page shows.
  `/source/<slug>/cited-in/` has the same form.
- **For:** one group of connections in full.
- **Blocks:**
  1. The record it belongs to, as a link.
  2. The title "<Record>: <name of the group>" and "<n> records".
  3. The rows. A doubt that a source states stands in the row.
  4. The page links.
- **Data:** `connections` (`url`, `list`, `cert`); `listView`; `rowOf`; `thumb`.
- **Fields:** those of a row.
- **Without scripts:** complete.
- **Title and description:** as block 2, with "page <n>" from the second page on; the same words.
- **Card:** the museum's own.
- **Ways on:** back to the record.

### 2.21 Find

- **Address:** `/find/`, with the query in `#q=`, which never reaches a server. `/search/` redirects to `/find/`.
- **For:** finding a place, a person or a thing by any of its names, in any spelling or script.
- **Blocks:**
  1. Title "Find" and one sentence: "Type a name in any spelling or script: a town, a person, a monument, a find, a
     museum number."
  2. The field, with the button "Find".
  3. The status line, which a screen reader announces.
  4. The answers. Places stand first. Each has its name now, its district and province and, when an old name was
     typed, "<old name>: its name at the level <level>". Such an answer opens the place at that band.
  5. "In the texts": passages of accounts and stories.
  6. "Lists from A to Z": every class. This block is always there.
- **Data:** the engine's index (`emitSearch`), read by `search-keys.js`, and its texts (`emitTexts`), read by
  `search-text.js`. The level of an old name comes from the museum's own files `/find/levels/<key>.json`, written with
  `ctx.out.write` from `x.level_names`. The engine's index does not have it.
- **Fields:** `label`, `names`, `within`, `kind`, `x.level_names`.
- **Spellings that are one.** `schema/search.json` holds them for the names of this museum:
  - Turkish: dotted and dotless i, small and capital; ç and c, ğ and g, ö and o, ş and s, ü and u; â, î and û with and
    without their sign. Kurdish: ê and e, î and i, û and u.
  - Ottoman Turkish in Arabic letters: with and without vowel marks; the forms of alif and hamza; the forms of kaf and
    of ya; the final he.
  - Greek with and without accents and breathings, and both forms of sigma. Armenian, small and capital. Hebrew with
    and without vowel points, and the final forms of its letters. Syriac with and without vowel marks.
  - Latin transliterations of the old languages with and without their dots, hooks and macrons, such as š and s, ḫ
    and h.

  The list grows from the names in the data. The thin slice proves it with a list of questions, each a spelling and the
  record it must find.
- **Without scripts:** the field stays, and this stands above the lists: "The word you typed was not looked up,
  because scripts are off in this browser. The lists below hold every record."

| State | What the visitor reads |
|---|---|
| Before typing | "Type two letters or more." |
| An answer | "<n> results for “<word>”" |
| No place, other records found | "No place by that name yet. These records use the name." |
| Nothing, near spellings exist | "No place by that name yet. These are the nearest spellings." |
| Nothing at all | "No place by that name yet. The lists below hold every record." |
| The service away | "The finder did not load. All places, A to Z, are in the list of places." |
| The level files alone away | The answers without the line on the old name; they open the place at its top |

- In the state "service away", "the list of places" is a link to `/list/place/`.
- The space for the answers is kept, so nothing below moves when they come.
- **Title and description:** "Find"; the sentence of block 1.
- **Card:** the museum's own.
- **Ways on:** the lists of block 6.

### 2.22 The map

- **Address:** `/map/`, with `#<level>` for one level.
- **For:** seeing where places lie, at one level at a time.
- **Blocks:**
  1. Title "The map" and one sentence: "The places of one level. Down goes to the older level, Up to the newer one."
  2. The level shown, with Down and Up. The newest level is shown first.
  3. The moving map. Relief, rivers and coast. Lines of borders are off at first; each one names its source and date.
  4. The regions, each with a still map and its places at that level, as links. This block is always there.
- **Data:** the engine's map tiles; points from the museum's own files `/map/points/<level>/<region>.json`; the
  locator drawing of each region; `store.inCrossing`.
- **The moving map** is the engine's part of order E-15: `site/kit/atlas.ts` prints its element, and
  `site/scripts/atlas.js` fills it, with the colours of `site/map-styles.json` (`04-design-system.md`, section 12).
  The still map and the lists stand first, and the page is complete with them. The script lays the moving map over the
  still one only when the tiles, the index and the points are there. Nothing is asked of another host.
- **Its files.** The index is `/map/index.json`: `{ "frame", "tiles": { "light", "dark" }, "first", "files": [{
  "file", "box", "group" }], "groups", "notes", "credits" }`. A point is `[lat, lon, id, name, group, step 1 to 3,
  rank 0 to 99, name in its own script or null, its language or null]`. There is one file for each level and region,
  `/map/points/<level>/<region>.json`. No file is above 100 KB. The files hold only records with a sure position, and
  none that `no_points` of `ingest/maps.json` names.
- **Its address** is `#<zoom>/<lat>/<lon>`. A function of the museum reads its own form, `#<level>`.
- **Lines and credit.** The picture of the land holds no border. Overlays are off at first, each with its source and
  date. The museum's sentence on borders and the full credit stand under the map and are always visible.
- **Fields:** `place` and `monument`: `geo`, `geop`, `label`, `chapter`, `area`, `flags`.
- **Without scripts:** blocks 1 and 4, for all levels together. The words: "The moving map needs a script. The regions
  and their places are listed here."
- **Three states:** an answer: "<n> places at this level". An empty answer: "No place with a known position is
  recorded for this level." The service away: "The map did not load. The regions and their places are listed below."
- **Contested lines:** a subject under a frame of kind B has the same note on the map as on its page.
- **Title and description:** "The map"; the sentence of block 1.
- **Card:** the museum's own.

### 2.23 Ties

- **Address:** `/ties/`, with `#from=<id>&to=<id>`; a record page links to it with `#q=<id>&name=<name>`.
- **For:** one question to the graph: how are two records tied?
- **Blocks:**
  1. Title "Ties" and one sentence: "Choose two records. The museum looks for the shortest way between them."
  2. Two fields, "From" and "To", and the button "Look".
  3. The answer: a list of steps in words, each record a link. There is no drawing of a net.
  4. "This service covers <n> of <m> records. What you choose here is sent to the museum's own service."
  5. Links to Dig, People and Finds.
- **Data:** the museum's graph Worker, the question "shortest paths between two records". The numbers of block 4 come
  from `derived/graph-plan.json`.
- **Fields:** none of its own; the ids of the two records.
- **Without scripts:** "This question needs a script. Every record page lists what it is tied to."
- **Three states:** an answer: "<A> and <B> are tied in <n> steps." An empty answer: "These two are not tied in this
  museum's records." The service away: "The connections service is resting. Every record page is complete without it."
- **Title and description:** "Ties"; the sentence of block 1.
- **Card:** the museum's own.

### 2.24 The index of a list

- **Address:** `/list/` and `/list/<class>/`
- **For:** the way by letters. It holds every record and needs no script.
- **Blocks of `/list/`:** title "Lists"; each class with its plural word and its count. `period` leads to `/level/`,
  `area` to `/place/`, `story` to `/story/`.
- **Blocks of `/list/<class>/`:** the title "<Plural>, A to Z"; the letters with their counts; "Start here", the
  best-known records; the kinds with their counts.
- **Data:** `azView`; `letterOf`; `kindLabel`; `store.byClass`. The addresses are given to the engine as `classIndex`
  in `site/museum.ts`.
- **Fields:** `label`, `sort`, `kind`, `imp`.
- **"Start here"** leaves out the records of quiet pages.
- **Turkish letters:** the engine sorts by the plain letter, so Ç stands under C and Ş under S. The page says so.
- **Without scripts:** complete.
- **Title and description:** as above; "<n> records, by first letter."
- **Card:** the museum's own.
- **Ways on:** the header word of the class, or `/list/`.

### 2.25 A long list

- **Address:** `/list/<class>/<letter>/`, `/list/<class>/kind/<kind>/`, `/list/named/<name>/`. Further pages add
  `<n>/`.
- **For:** the rows of one letter, one kind or one shared name.
- **Blocks:**
  1. The title and "<n> records"; the letters.
  2. The rows: small picture, name, name in its script, kind, place or holder, years, one line.
  3. The page links: the first, the last, those around this one, "Previous page" and "Next page".
- **Data:** `azView` (`letters[].pages`), `listView`, `rowOf`, `thumb`, `nameGroups` for the shared names
  (`sharedNames` in `site/museum.ts` is `/list/named/`).
- **Fields:** those of a row.
- **Without scripts:** complete.
- **An empty list** says: "Nothing of this kind is recorded yet."
- **Title and description:** "<Plural>: <letter>", with "page <n>" from the second page on; the count.
- **Card:** the museum's own.
- **Ways on:** the next page, or the index of the list.

### 2.26 A page about the museum

- **Address:** `/about/` and the pages below it.
- **For:** how the museum works, and on what terms.

| Page | What stands on it, in order |
|---|---|
| `/about/` | "About this dig", beside the large emblem: the idea; what the museum holds, in numbers; "Write to the museum" with the address turkey@islam.museum; the pages below; its family |
| `/about/volunteer/` | "Volunteer on this dig", beside the large emblem: what a dig is here; "Where the section is still empty", read from the records (the oldest level, the regions without a record, the finds of one holder, the scripts); what a visitor can do; how to begin |
| `/about/donate/` | "Donate to keep the dig open", beside the large emblem: where the gift goes; the seven ways to give of islam.museum; who handles the payment; help without a gift |
| `/about/method/` | How this museum was made: AI agents built it under the direction of the founder of islam.museum; the second reader is an AI model. How levels were dated; how records are made; labelled accounts; pictures not shown |
| `/about/sources/` | What counts as a source; the collections of data, each with its licence |
| `/about/licences/` | The licence of the texts, of the data and of the pictures |
| `/about/cite/` | How to cite a page, a find and the museum; the day of this state of the museum |
| `/about/accessibility/` | What was tested, on which screens; what does not work yet |
| `/about/privacy/` | No cookies, no accounts; what the browser keeps; the script that the host adds; what happens with a letter, and on the pages of the shop and the services for gifts |
| `/about/colophon/` | Who built it, the AI models included; where the emblem comes from; the typefaces and their licences; the code |
| `/about/data/` | The files to download, each with its class, count, size and terms |
| `/about/api/` | Open API: the records as JSON, the MCP server for AI, the questions to the graph, the terms. The engine writes the words (`site/kit/api-page.ts`); each heading keeps the id of the engine, because the footer leads to `#mcp` |

- **Blocks of each:** the title, one sentence, the parts of the table, "Ways on".
- **Data:** `config`; `family`; `licenceName`, `textLicence` and `dataTermsLine` (`site/lib/licence.ts`);
  `holdingsLine`; `repositoryUrl`; the `source` records of the kinds `dataset` and `museum-collection`. Every number
  stands in a `data-claim` element, which the check `claims` compares with the data.
- **Fields:** `source`: `label`, `kind`, `facts`.
- **The address for letters, the shop and the ways to give** stand in one file, `site/giving.json`. No template types one.
- **What a page for volunteers names as missing** is read at each build. A region that gets its first record leaves the
  list by itself.
- **The script that the host adds:** `/.webmcp/bridge.js` is named on the privacy page.
- **Without scripts:** complete.
- **Title and description:** the title of each page; its first sentence.
- **Card:** the museum's own.

### 2.27 The page for a wrong address

- **Address:** `/404.html`, served with the status 404.
- **For:** a visitor whose link leads nowhere.
- **Blocks:**
  1. Title "Nothing is recorded at this address".
  2. "The page may have moved, or the address has a mistake in it."
  3. "Dig for a place or a name", with its field.
  4. Links: Dig, Levels, "All places, A to Z".
- **Data:** none.
- **Fields:** none.
- **Without scripts:** complete; the form leads to `/find/`.
- **Three states:** those of section 2.21 under the field.
- **Title and description:** as block 1; the tagline. `head()` is called with `index: false`.
- **Card:** the museum's own.

## 3. Navigation

### 3.1 The header

In this order:

| Order | Word | Address |
|---|---|---|
| 1 | Turkey in Layers | `/` |
| 2 | Dig | `/place/` |
| 3 | Levels | `/level/` |
| 4 | Finds | `/object/` |
| 5 | People | `/person/` |
| 6 | Scripts | `/script/` |
| 7 | Stories | `/story/` |
| 8 | Volunteer | `/about/volunteer/` |
| 9 | Shop | `https://shop.islam.museum/` |
| 10 | Donate | `/about/donate/` |
| 11 | Dig for a place or a name (field) | `/find/` |

- The emblem stands before the name, inside the same link. It is decoration there: the name is the words of the link.
- Volunteer, Shop and Donate are a second list of links, "Help this dig", so that nobody takes them for parts of the
  collection. They are no words of the design file, which names the parts of the museum only.
- **From 640 px up** the header has two rows: the emblem, the name and the field; then the six words at the left and the
  three links at the right.

- The word of the current page has `aria-current="page"`. On a record page, the word of its class has the mark by a
  class on the body, `under-<word>`, because the engine's check knows `aria-current="page"` alone: Dig for places,
  regions and monuments; Levels for levels, states and events; Finds for objects and holders; People for people and
  groups; Scripts for scripts; Stories for stories. A route, a work, a subject or a source marks no word.
- The field is always labelled "Dig for a place or a name" in full, so that nobody confuses it with the word Finds. It also finds
  people and things, and `/find/` says so.
- **The field in the header is a plain form** that leads to `/find/`. It gives no answers of its own, so no script
  fills the header. The fields that answer while the visitor types stand in the main part of the home page, Dig, Find
  and the page for a wrong address. On those four pages the header has the link "Dig for a place or a name" and no second field.
- **On a phone upright,** the name and "Dig for a place or a name" stand in the first row. The field becomes a link with the same
  words to `/find/`. The six words stand in the rows below it and wrap. Under a thin rule
  the three links have a row of their own. Where the first row is too narrow, the link to the field moves below the name. There is no menu button, so nothing is hidden
  and no script is needed.
- **On a phone on its side** the header has the two rows that it has from 640 px up.
- The header scrolls away with the page. Only the heading of the level stays.

### 3.2 The footer

| Group | Its links |
|---|---|
| About this dig | About, How it was made, How to cite, Accessibility, Privacy, Colophon |
| Sources and licences | Sources, Licences and credits, All sources from A to Z |
| Open data | Download the records, Open API and MCP for AI (put in by the engine), Source code, Every list, The map, Ties |
| Help this dig | Volunteer, Shop, Donate, turkey@islam.museum |

The emblem and the name of the museum stand above the groups.

The addresses are those of section 1. "All sources from A to Z" is `/list/source/`. "Every list" is `/list/`. "Source
code" is `repositoryUrl()`.

Below the four groups stand one line on the licence of the texts and the data, and one line "Museums of the same
family", with islam.museum and the sisters that are live (`family()`). When no sister is live, only islam.museum
stands there. The last thing in the footer is the theme switch (section 3.5).

### 3.3 The move words

| Word | On a place or a story | On a level | On another record |
|---|---|---|---|
| Down | the next band, older | the page of the older level | the record before it in time |
| Up | the band above, newer | the page of the newer level | the record after it in time |
| Across | the level page, at the region of the place | its places by region | the page of its level |

- Down and Up stand in the heading of the band and, on record pages, in "Ways on". Each is at least 44 px high
  wherever it stands. The heading that stays at the top grows to hold them, or they stand beside it. Across stands at
  the foot of a band and in "Ways on".
- Each word is followed by the name of where it leads: "Down: Roman". The word alone is never the whole label for a
  screen reader.
- At the top band Up is absent, and at the lowest band Down is absent. No dead control is shown.
- **"Ways on"** is the last block of the main part of every page: a `<nav>` with that name, and up to three links in
  the order Up, Down, Across. It lies like the last band of a section: full width, with no card and no picture.

### 3.4 Where the visitor is

There is no trail of links across the top of a page. The museum has two forms of its own:

- **The band at the left edge** says when: the level, as a link.
- **The place line** says where: the place, its province, its region, each a link.

On a place page, the heading that stays at the top says both. On list pages and pages about the museum, one link above
the title leads to the list or the page that holds it.

### 3.5 Skip link, theme and language

- **Skip link:** the first thing that takes the focus. "Skip to the content", to `#main`. On a place page a second one
  follows: "Skip to the levels", to the first band.
- **Theme switch:** in the footer of every page. It is a button with the words of the theme it leads to, "Obsidian
  (dark)" or "Marble (light)". It uses `theme.js`. Without a choice, the page follows the device. Without scripts the
  button is hidden. `theme.js` also knows a mode of a sister museum in its query; this museum has no control for it
  and no style.
- **Language:** English only now. A language switch will stand in the footer, to the right of the theme switch, and
  on a phone in the same row. No empty place, no greyed word and no promise is shown before a second language exists.

### 3.6 Links to sister museums

They stand in two places only: in the footer, and on the page of a shared subject. On that page `v.home` gives the
notice "Kept by <museum>" and the link "Read the full record at <museum>". The link is there only when the sister is
live. The registry document suggests other words for this link; this museum uses the engine's.

## 4. Names and titles

### 4.1 The order of names

- **In a band of a place:** first the name in the script of that level, then in Latin letters. A level never shows a
  script that is not its own. In the top band the Turkish name stands first and the Kurdish name, where a source gives
  one, directly after it with the same weight.
- **On a record page:** the title in Latin letters (`label`), then the **name line**: the name in the script of its
  level (`v.forms`), then its Latin form where a source gives one. Where several scripts belong to the level, they
  follow in alphabetical order of their languages' English names. The page of a people starts with the name the people
  use for themselves.
- **"Its names"** holds every form from every level, with its language, its kind, who used it and its source.

### 4.2 Which face sets them

The reading face sets every name, in every place: in the header, in lists, in tables and on the map. The interface
face sets only the museum's own words and figures. Each other script has the face named in `04-design-system.md`.
`name()` marks the language and the direction and isolates the text.

### 4.3 Dates

- Years are written with BCE and CE as the engine writes them (`date`, `span`, `chapterYears`). A span that crosses
  the change of era names both.
- An uncertain year has "c.". A century, a decade or deep time stays as wide as the source says it.
- From 622 CE on, the Hijri year stands beside the date: "AH <year> (computed)" (`hijri()`). A Hijri date that a
  source or a coin gives is printed as that source gives it, and is not called computed.
- A regnal year stands as the source gives it (`remark`), with the computed year beside it.
- No template types a year. The years of a level come from `schema/periods.json`, not from the table of the concept.

### 4.4 Slugs

- A slug has lower-case letters from a to z, digits and hyphens. It is made from the English label by the engine's id
  registry.
- Turkish letters become the plain letter: ç to c, ğ to g, ı and İ to i, ö to o, ş to s, ü to u.
- When two records would have one slug, the later one adds its province, or for an object its holder and number.
- A slug never changes. A former id goes into `aliases`, and its address redirects.
- The slug of a level or a region is the slug of its `period` or `area` record. A slug holds no year, because a date
  can be corrected.

## 5. Each screen

| Screen | Home | A record page | The section of a place |
|---|---|---|---|
| Phone upright, 360 to 430 | Field, then bands | One column; band edge a thin strip | Ticks, no years |
| Phone, 740 × 360, 844 × 390 | Field and sentence in a row | Picture beside title | One-line heading |
| Tablet | Field above the section | One column; facts below | Years; finds in two columns |
| Laptop | Field beside the section | Facts beside the text | Years; overlaps side by side |
| Large TV, 1920 × 1080 | Large type; few bands | Large type; one column | Large type; thick focus ring |
| Projector, 1280 × 720 | Strong rules between bands | As laptop | Level always in words |

- On every screen the order in the page is the same. Only the placing changes.
- Two overlapping levels stand one under the other on phones and side by side from the tablet up.
- No screen scrolls sideways. A wide table scrolls inside its own frame and can be reached with the keyboard.
- The browser cannot tell a TV or a projector from a monitor. The museum goes by width and height only. A reader at a
  desk with a wide window also gets the large type step, and can make it smaller with the browser.

## 6. Figures the museum states about itself

No number is typed. Each stands in an element with `data-claim` where the check `claims` knows it.

| Figure | Where | Read from |
|---|---|---|
| "<n> records" of a level | home, Levels, level | `store.inChapter`, `chapterView().total` |
| thickness of a band (no number is shown) | home, place | the years of the level in `schema/periods.json` |
| "<n> records" of a region at a level | level, Across, region | `store.inCrossing` |
| "<n> records of this band" | place | the museum's own `placeLevels` |
| "<n> places" of a region | Dig, map | `areaView().groups`, class `place` |
| "<n> finds" of a level | Finds | `chapterView().groups`, class `object` |
| objects, and how many name a holder | Finds, About | `holdings`, `holdingsLine` |
| "<n> objects" of a holder | holder, Finds | `holdings().keepers` |
| "<n> objects held abroad" | About | `held_by`, and the country of the holder's place |
| "<n> texts" in a script | Scripts, script | works and objects tied to the script |
| "<n> records" of a source | source | the museum's own `citedIn` |
| "<n> records" of a list | lists | `azView().total`, `listView().total` |
| "<n> of <m> records" in the graph | Ties, method | `derived/graph-plan.json` |
| files, records and sizes of the open data | open data | `/data/index.json` |
| "<n> results" | Find | the index, counted in the browser |

A holder whose country is not recorded is not counted as abroad. The page then says how many objects this concerns.

## 7. What waits for the material

| Open choice of the concept | Page types it changes |
|---|---|
| How many levels a place shows when most are empty | 8 (place); its form until then is one empty band each |
| Whether the Copper Age keeps a level of its own or joins the First villages | 1, 3, 8, 9, 10, 11, 12, 22 |
| The compressed scale of the bands and their least thickness | 1 (home), 8 (place) |

The concept says two things about empty levels. Its section 3 draws an empty band. Its section 4 shows a level
only when something is recorded there. Until the counts are known, this document follows section 3, because it gives
the exact words.

If the Copper Age joins the First villages after a first deploy, its address must redirect to the level that takes it
in. So this choice is made before the first deploy.

## 8. Choices made in this document

**Addresses and structure**

- The landing pages of Dig, Finds, People and Stories stand at the bare class word.
- Lists from A to Z stand below `/list/`, so that a letter can never be taken for the slug of a record.
- Levels stand for `period`. Scripts stand for `topic` records of the kind `script` only. No structure of the concept
  stands for `area`, so a region keeps `/area/<slug>/`.
- `/search/` redirects to `/find/`, because the concept names the page Find.
- `/place/<slug>/<level>/` exists for a band that is too long for its place page.
- The map is at `/map/` and shows one level at a time.
- The graph of the thin slice has one page, Ties, which answers one question in words.
- The pages about the museum stand below `/about/`, because the engine links to `/about/method/`.

**Pages**

- The words of every state, notice and empty list that the concept does not give.
- In a band, an unknown name is said to be unknown. Records without a level stand in a block of their own.
- Frames of the kinds A, B and C make a quiet page. Frames of the kinds D to G keep the look of their class.
- On a quiet page the agreed core stands before the labelled accounts, as the concept and the method document order.
  Pictures, rows and lists come after the accounts.
- The accounts follow the order of the frame, the same on every page of the subject, as the method document says.
- A quiet page does not print the engine's kind of the event.
- The way out of a quiet page leads to a place that the event touched.
- A record with the flag `contested` has no preview card with a picture.
- A story of one place goes from the newest level down.

**Navigation**

- Volunteer, Shop and Donate stand apart from the six words, and in a group of the footer.
- The field in the header leads to `/find/`; only a field in the main part answers while the visitor types.
- The header has no menu button and does not stay on the screen.
- The place line and the band at the left edge say where the visitor is.
- The theme switch uses the names of the two grounds, with "dark" and "light" beside them.

**What the engine must have for these pages**

- A place for the level of a name. This document uses `x.level_names`, which needs a check of its own.
- A level for records of years in which two levels overlap. The engine gives a year to the shortest level that holds
  it. An East Roman record of such a year would fall to the Seljuks of Rum, so the ingest must state `in_period` for
  every record of those years.
