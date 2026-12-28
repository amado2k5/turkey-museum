# Turkey in Layers: decisions

The decisions of the museum of Turkey, each with what was decided, why, and how to reverse it. The shared engine's
decisions (E1 and following) are in `docs/decisions.md` of `amado2k5/museum-engine`. Phase B adds its own decisions
below these, with the next number.

All decisions below are of 26 December 2026.

## D1 · The idea: Turkey in Layers

**Decided.** A section drawing: full-width bands, one for each level, read from the surface down. The page is a
measured drawing, so it is exact, flat and without shadows. The header says Dig, Levels, Finds, People, Scripts,
Stories. The move words are Down, Up, Across.

**Why.** In Anatolia a town stands on its earlier selves. A place is therefore read as a section, level by level,
and not as a line of dates. Egypt's museum is entered through a timeline and a room, and Morocco's through its own;
a third museum of the same build would be one site in another colour.

**To reverse.** The idea cannot be changed without a new concept, journeys and architecture. Change `01-concept.md`
first.

## D2 · One page for each thing

**Decided.** The classes that stand at this museum's own addresses: `period` at `/level/<slug>/`; `topic:script` at
`/script/<slug>/`. The class address answers with a permanent redirect. Every other class keeps `/<class>/<slug>/`.

**Why.** Engine decision E16. Two pages for one age or one land would drift apart, and links from sister museums use
the class address.

**To reverse.** Remove the class from `standsFor` in `site/museum.ts` and from `site/design.json`; the engine then
writes the redirects the other way.

## D3 · Words and addresses that are this museum's own

**Decided.** Lists by name stand under `/list/`, the page that ties two records is `/ties/`, and the field in the
header says "Dig for a place or a name". The caption that says where a thing is kept: "Now in <holder>, <city>".
After the check against Egypt and Morocco the field says "Dig for a place or a name", because Morocco's museum has
"Find a place", and the movement across a level has a curve of its own, `cubic-bezier(.45,.05,.15,1)`, because the
old one was the curve of both sisters.

**Why.** The eight museums were compared pair by pair (`09-eight-designs-compared.md` in the engine). A word that
two museums share makes them one site.

**To reverse.** Change the word in `03-information-architecture.md` and in `site/design.json`, and add a row to the
redirect table for an address that was published.

## D4 · Typefaces

**Decided.** Reading: Spectral. Interface: Commissioner. Arabic script: Vazirmatn. The reading face sets every name.

**Why.** A fine, upright book face over a plain technical sans, as a section drawing has a text and a legend.
Vazirmatn holds every letter of Ottoman Turkish and Persian. The choice rests on measured coverage
(`docs/engineering/notes/font-lab.md` in the engine), and no sister uses these faces in these roles.

**To reverse.** Change the face in `site/design.json`, run the lab's script for it, and let `check fonts` read the
built pages.

## D5 · Colour

**Decided.** Light ground `#E6ECEF`, dark ground `#11171C`; links `#0A6770` and `#62CBD1`. After the comparison the
marble ground was made cooler (`#E6ECEF`) and the obsidian ground bluer (`#11171C`), so that neither stands close to
Yemen, Algeria, Syria or Pakistan. Nine material colours for the band edges were added and measured at 3 to 1.

**Why.** Each colour is measured on the surface it stands on and meets WCAG 2.2 AA; the table is in
`04-design-system.md`. The colours are those of materials of this land, named in the concept.

**To reverse.** Change the value in `site/design.json`; the contrast check and the comparison with the sisters must
pass again.

## D6 · Motion

**Decided.** The museum has 2 movements: the level slides sideways to the next region (260 ms); the page moves to
the level below; the browser scrolls (0 ms). Nothing else moves, and with reduced motion nothing moves.

**Why.** A movement here says how the museum is travelled. More movement would be decoration, and would cost
visitors on slow devices.

**To reverse.** Remove the movement from `site/design.json`; every page already works without it.

## D7 · The quiet page

**Decided.** The band loses its hatching and its material colour: the edge is the `rule` colour. No Iznik red. No
lead picture. The accounts are bands of equal height on wide screens only where their texts are of similar length;
otherwise each takes the height it needs and none is folded. What the sources agree on comes first, then the
accounts in the order of the frames.

**Why.** Painful history is not a place for the museum's ornament. The order with the agreed facts first is the
editorial method's (section 4).

**To reverse.** Not to be reversed without the founder.

## D8 · Names of armed parties

**Decided.** The armed Kurdish group is "an armed Kurdish group" and is not named. The founder decided this on 26
December 2026.

**Why.** islam.museum's hard block, and the naming test of the editorial method (section 6). The founder decided the
open names on 26 December 2026; `05-editorial-frames.md` records each one.

**To reverse.** A decision of the founder; then one line in `05-editorial-frames.md`.

## D9 · Pictures of human remains

**Decided.** A picture of human remains stands behind a notice with a blurred preview, as the engine provides, and
is never a preview card.

**Why.** The founder's rule for all museums.

**To reverse.** Not to be reversed without the founder.

## D10 · What the review of 26 December 2026 changed

**Decided.** A band is as thick as the length of time of its level and no longer as what the museum holds, because
sizing by holdings is Algeria's idea; the count stands in the band as a number. Down and Up are at least 44 px high
wherever they stand. Hebrew has a face, Noto Serif Hebrew.

**Why.** Two readers with no stake read the eight designs, and the lead ruled on each finding. The changes that
touch what two museums shared are in `09-eight-designs-compared.md` in the engine.

**To reverse.** Each point is reversed like the decision it belongs to. A change that parted two museums needs the
comparison to pass again.

## D11 · Grounds that are this museum's own

**Decided.** The marble ground is `#E6ECEF` and its second ground `#DBDFDB`. They were `#EDF0F1` and `#E4E6E1`: the
first stood near Algeria's white plaster.

**Why.** The check of the designs against each other (`fingerprint`) now measures grounds and second grounds of the
eight museums and of Egypt and Morocco with one measure (CIEDE2000), and no two of the same role may stand nearer
than 3.5. The values that stood nearer were moved, each inside its own material. Every colour on them still meets
AA.

**To reverse.** Change `ground2` in `site/design.json`, run the contrast check, and run the fingerprint check in the
engine against the other seven.

## D12 · The thin slice

**Decided.** The lead accepted these choices of the slice on 27 December 2026:

- The slice shows four levels; the full list of levels comes by work order.
- The Seljuk level runs from 1077 to 1466, with its own materials and hatching.
- The scale of the levels is compressed, so that a long level does not push the others off the page.
- The maps are still pictures; Dig has one of its own.
- The regions are shown without their provinces.
- Sivas and Antalya are in the slice beside Konya.
- The account of the Muslims who came in the exchange is labelled "The exchanged Muslims' own account".
- Find shows its lists beside the answers.
- On the exchange of 1923 the label of the commission is "Finding of the Mixed Commission", because eight of its
  eleven members were Greek or Turkish, and the scholars stand under "Academic debate", because they differ.

**Why.** Each is the smallest reading that fits the concept, the journeys and the frames.

**To reverse.** Change the document that the choice belongs to, then the page; a label also changes in
`schema/perspectives.json`, in the text and on the card.

## D13 · Three rows of the frames, two labels, and the words of the search field

**Decided** on 27 December 2026 by Claude Opus 5.6 as the lead of phase A; the founder has not looked at it.

- The frames have a row for the headscarf at universities and in public offices, and one for Hagia Sophia after 1453.
  The second has two wished labels, "Finding of UNESCO" and "Official position of Greece".
- The frames have a row for the Greeks of the Ottoman Empire, 1914 to 1918, of kind A, in the form of the row on 1923.
  "Genocide" is left to those who use it: the page says who does, and that Turkey rejects it.
- Section 1 of the frames has the label "As ancient Greek tradition tells it", for the page on Troy and Homer.
- `02-journeys.md`, section 1.1, has the words of D3 for the field: "Dig for a place or a name".
- No line is drawn for the Sanjak of Alexandretta before 1939: the museum draws no disputed line (decision E30 of the
  engine). The words "the Sanjak of Alexandretta, today's Hatay" say what is meant.

**Why.** Each subject is painful or contested, and without a row it could have no page. The page on 1923 tells the years
from 1912 to 1918 in a few sentences only, and the expulsions and deportations of those years have victims of their own.
Troy is told by a Greek of this land, and no label had a place for Strabo. The journey and D3 said two things.

**To reverse.** Take the row or the label out of `05-editorial-frames.md`, and the page with its frame in
`schema/perspectives.json`, its card and its line in `content/reviews/pages.json`; put the old words back into the
journey. A line on the map needs a new decision in the engine first.

## D14 · The emblem, and the links to Volunteer, Shop and Donate

**Decided** on 27 December 2026. The founder asked for an emblem in every place where one belongs, the address
turkey@islam.museum on About, a page for volunteers and a page for gifts of this museum's own, and links to both and to
shop.islam.museum on every page. How this museum does it:

- The emblem is a drawing from ChatGPT, `site/static/emblem.svg`: a trench cut through three layers of ground, from the
  second of two rounds. The first showed three stacked sheets. The colophon says so, and the page on the making of the
  museum says that no picture of a place, a person or a find was made by AI.
- The three links are a second list in the header, "Help this dig", and a fourth group in the footer. The six words of the
  design stay as they are, so `site/design.json` and its copy in the engine do not change.
- The page for volunteers reads what is missing from the records and types no figure.
- The address, the shop and the seven ways to give stand in `site/giving.json`. The ways belong to islam.museum.
- The list of the rulers of a state has a plain link on the page of the state. It had none.

**Why.** The founder's words of 27 December 2026. A visitor who looks for the collection must not take a link to a shop for
a part of it, so the three stand apart.

**To reverse.** Take `HELP` out of the header and the footer in `site/theme/shell.ts`. The pages keep their addresses; if
they go, `schema/former.json` and `site/addresses.lock` need a line for each. For another emblem, change `emblem.svg` and
run `node tools/static.mjs --drawn`.

## D15 · The base lists (order T-01)

**Decided** on 27 December 2026 with the order `docs/work-orders/T-01-base-lists.md`, whose rows stand letter by letter in
`schema/`. What the order left open, or what had changed since it was written:

- `schema/sources.json` held 76 rows when the order began, not the slice's 21: the framed pages had added theirs. The 29
  rows of the order are added and none is taken out, so there are 105, not 50.
- `source/iaph2007` has `"terms": "CC BY 4.0"`, not “CC BY 2.5”: the lines of the harvest manifest say 4.0.
- `source/walters` keeps `cc0`: the first manifest line of that source is a withdrawn path without a licence text, and the
  live lines say CC0 1.0.
- A place without a frame now prints its tension cards behind its account, and their sources are numbered after those of
  the page (`cardsOf` in `site/theme/quiet.ts`).
- A group without a page says “Its page is not written yet.” in the lists, as a line of its row.
- A link in the line under a name on the About pages has padding (`site/styles/parts.css`): with the new sources, thirteen
  licence links of `/about/sources/` were too small to tap, and the check of every screen size stopped.

**Why.** The order, and the rule that a manifest line that says otherwise is right.

**To reverse.** Take the rows out of the schema files and run `museum ingest base --on <day>`.

## The lettering of the imported names, 28 December 2026

The trial brought in names with Arabic digits, Urdu letters and marks whose bases must be set in the same face. The first cut held the names but took 292,616 bytes on the heaviest list page. Twelve pages exceeded the budget. For the Greek and Latin fallback, the museum now cuts the two Noto Serif sources to the Greek ranges and the required Latin letters and marks. Both originals remain beside these cuts. A new name that needs another letter calls for a new cut from those originals.
