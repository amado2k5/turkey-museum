# Turkey in Layers: the concept

26 December 2026. This is the first design document of turkey.islam.museum. It fixes the idea, the parts and the
rules. The charter of the eight museums is `docs/engineering/07-eight-designs.md` in `amado2k5/museum-engine`; this
museum must stay apart from the other seven and from Egypt and Morocco as that charter says.

## 1. The idea

In Anatolia a town stands on its earlier selves. A *höyük* is a hill made of the towns that stood on one spot, one on
top of the other. An archaeologist reads it by cutting a section through it: today's surface on top, the oldest floor
at the bottom.

**This museum is read the same way. A visitor stands in a place and digs.** Every place page is a section through
that place: today at the top, then each earlier level below it, with the name the place had at that level, in the
script of that time. Going down the page is going back in time. At each level one link leads **across**: to
everything else that stood in the country at that level.

The museum has no ribbon of chapters and no line that says "where and when" on every page. The page itself is the
instrument: where you are on it is when you are.

## 2. Who comes, and what the first minute gives them

| Visitor | First minute |
|---|---|
| Someone looking for their own town or village | Types its name, in any spelling or script. Its section opens: its names through time and what is known of each level. |
| A child | The section of the whole country, with one picture at each level and one sentence. Tapping a level opens it. |
| A student or a teacher | A level page: who ruled, who lived here, which languages were written, with sources that can be cited by number. |
| A scholar | An object or a text with its find-spot, its holder, its identifiers, its licence, and the level it comes from. |
| A traveller | A place, its monuments by level, and what stands near it. |
| A family that left, or was made to leave | Their town under the name they knew, in their own script, with the level in which their community lived there told in full. |

## 3. The parts

| Part | Address | What it is |
|---|---|---|
| The country's section (home) | `/` | One section through all levels, the newest on top. Each band is as thick as the length of time of its level, on a compressed scale, with a least thickness so that every level can be tapped. What the museum holds from it stands in the band as a number. Beside it: "Dig for a place or a name". |
| A place | `/place/<slug>/` | The section of that place. One band for each level that left something there. A level with nothing known is drawn as an empty band, only as thick as its time, and says "nothing is recorded here for this level". |
| A level | `/level/<slug>/` | The whole country at one level: its states, its peoples, its written languages, its places by region. |
| Across | `/across/<level>/<region>/` | One level in one region, when the list of a level page grows long. |
| An object | `/object/<slug>/` | The object, where it was found, where it is kept, and the level it belongs to. |
| A person, a state, a monument, an event, a work, a group | `/<class>/<slug>/` | Record pages. Each one shows its level as a band at its left edge. |
| A script | `/script/<slug>/` | One writing system: where and when it was written here, with texts as text. |
| A story | `/story/<slug>/` | A guided dig: one place or one question, told level by level. |
| Find | `/find/` | Search for places, people and things, with or without diacritics, in common spellings and in other scripts. |

Header words: **Dig** (places), **Levels**, **Finds** (objects), **People**, **Scripts**, **Stories**, and the search
field. The footer has three groups with this museum's own words: "About this dig", "Sources and licences", "Open data".
A fourth, "Help this dig", and three links in the header lead to Volunteer, Shop and Donate (decision D14).

## 4. Time: the levels

Top to bottom. These are working dates for the design. The binding dates and their sources are set in
`schema/periods.json` by work order; no page states a date from this table.

| Level | Working span | Among others |
|---|---|---|
| The Republic | 1923 to today | |
| Ottoman | about 1300 to 1922 | |
| Seljuks of Rum and the beyliks | 1071 to the 1400s | Danishmendids, Artuqids, Karamanids |
| East Roman (Byzantine) | 330 to 1453 | |
| Roman | 133 BCE to 330 CE | |
| Hellenistic kingdoms | 334 to 133 BCE | Pergamon, Pontus, Bithynia, Cappadocia, Commagene |
| Persian rule | about 546 to 334 BCE | |
| Iron Age kingdoms | about 1200 to 546 BCE | Phrygia, Lydia, Urartu, the Neo-Hittite states, Lycia, Caria, the Ionian cities |
| Late Bronze Age | about 1650 to 1200 BCE | the Hittites, Arzawa, Troy VI and VII |
| Early and Middle Bronze Age | about 3000 to 1650 BCE | Troy I to V, Alacahöyük, the merchants of Kanesh |
| Copper Age | about 6000 to 3000 BCE | |
| First villages | about 9600 to 6000 BCE | Göbekli Tepe, Çatalhöyük |
| Before farming | before about 9600 BCE | Karain, Yarımburgaz |

Levels overlap where history did: beyliks stood beside the Ottomans, and East Roman cities beside the Seljuks. A place
shows a level only when something from that level is recorded there, so two levels can stand side by side in one band
of a place. A level has no colour of its own from a rainbow: its band is drawn in the material of its time (section 7).

## 5. The land

- The seven geographical regions that Turkey's geographers named in 1941, then the 81 provinces, then districts,
  towns and villages. A place page names its province and region in one line.
- Neighbouring lands appear where a level reaches over today's border (Antioch's hinterland, the Aegean islands,
  Cyprus, the Armenian highlands, northern Mesopotamia). They are named and linked, and their home museum, when one of
  the sisters is, gets the link.
- **Objects held abroad come home to their level.** An object stands in the band of the place and level where it was
  found, with one plain line: "Found here. Now in <holder>, <city>." The provenance is the holder's own statement.

## 6. Many scripts on one page

A script appears at the level where people wrote it, and nowhere else. The name of a place at a level is set first in
the script of that level, then in Latin letters: Anatolian hieroglyphs and cuneiform for the Hittite levels; Lydian,
Lycian, Carian and Phrygian for the Iron Age; Greek from the Iron Age to 1923; Armenian and Syriac where those
communities lived; Old Turkic for the inscriptions it is known from; Ottoman Turkish in Arabic letters for the Ottoman
level; Hebrew where Jews lived, in inscriptions and on gravestones; Turkish and Kurdish in today's Latin letters at
the top. So one page can hold six scripts, and each one has its
place: a level never shows more than its own. Every string of another script is text, marked with its language and
direction, and isolated.

## 7. Shape, colour, type and motion

- **Shape.** Full-width bands, each as thick as its level was long, on a compressed scale. A depth scale in the left
  margin with a tick at each level boundary and the year beside it. The heading of each level stays at the top of the
  screen while its band is read (it is `position: sticky`, so this needs no script). It grows to hold Down and Up,
  which are at least 44 px high. The hatchings of section drawings (stone, mud brick, ash, fill) as thin line
  patterns in the band's edge, drawn in CSS. No bordered cards and no shadows. Controls have a 6-pixel corner.
- **Colour.** Grounds: marble (light theme) and obsidian (dark theme). Links: turquoise. Second colour: the red of
  Iznik bole, for marks and the current level, never for body text. A band's edge takes the colour of a material of
  its time: obsidian for the first villages, basalt, bronze green, marble, porphyry, the turquoise of Seljuk tile, the
  cobalt and red of Iznik, concrete grey for today. The body of a band stays the page ground, so text contrast is the
  same at every level.
- **Type.** One book face for reading that holds Latin and Turkish. Greek is set in Noto Serif, because the reading
  face holds no Greek letters. One plain face for the interface. Armenian and Ottoman Turkish each get a face that
  matches the reading face in weight. The measured choice is in `04-design-system.md`.
- **Motion.** Only two movements exist. Down and Up move along the page. Across slides the level sideways. Both stop
  at once for a visitor who asks for reduced motion.

## 8. The signature interactions, exactly

1. **The section of a place.** A list of levels in the page, newest first. Each is a `<section>` with a heading
   (the name then, the years) and its records. It is complete without scripts. With scripts, the depth scale marks the
   level in view and "Down" and "Up" step one level.
2. **Across.** A link at the foot of each level of a place: "Across the country at this level". It leads to the level
   page, at the region of the place.
3. **Dig for a place or a name.** The search field accepts today's name, an old name, and any of the scripts. It answers with the
   place and the level at which that name was used. Three states are designed; the thin slice tests them: results, no
   result ("No place by that name yet. These are the nearest spellings."), and search not loaded (a link to the list
   of places A to Z).

## 9. The quiet page

Pages on 1915 and the Armenians, the war of 1919 to 1922 and the fire of İzmir (Smyrna), the population exchange, the
Kurdish question and Cyprus in 1974 are quiet pages. The bands lose their hatching and their material colours. What
the sources agree on comes first. Then come the labelled perspectives, each in its own block with equal room, in a
fixed order that the frame states, and no block is called the answer. Sources stand directly under each perspective.
The frames, the labels and the words to avoid are in `05-editorial-frames.md`.

## 10. What this museum never does

No "bridge between East and West". No tulips, crescents, tughras or evil-eye beads as ornament. No balloons over
Cappadocia as a hero picture and no ruins at sunset. No dervish in silhouette. No harem scenes. No battle picture as
decoration. No picture of a prophet or a Companion: Ottoman and Persian miniatures and Christian icons that show them
keep their record and their text, and the picture is never shown.

## 11. Choices that wait for the material

- How many levels a place page shows when most of its levels are empty: decided from the counts after the first import.
- Whether the Copper Age keeps a level of its own or joins the First villages: decided from how many records it has.
- The compressed scale of the bands and their least thickness: set when the binding years of the levels are known.

## 12. The thin slice

Konya under the Seljuks of Rum: the place Konya with its levels, the state, a few dated coins and a tile with open
pictures, one event, one story ("A sun and a lion on a coin"), the level page, search, the map, the graph, the
publisher in plan-only mode and the Worker in the local runtime.
