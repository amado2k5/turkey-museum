# Turkey in Layers: the journeys

26 December 2026

This document says how each kind of visitor moves through turkey.islam.museum, step by step, and what stays when the
conditions are hard. It follows from `01-concept.md` (the idea, the parts, the words) and `05-editorial-frames.md`
(painful and contested subjects). The pages it names are described block by block in `03-information-architecture.md`.

Words used here: a **level** is one age of the country. A **band** is the part of a page that shows one level.
**Down** goes to the older level, **Up** to the newer one, **Across** to the rest of the country at the same level. In
an address, `<level>`, `<region>` and `<slug>` stand for the words of a real page.

## 1. Where visitors arrive

### 1.1 The home page, `/`

The first screen gives:

1. The header: the name Turkey in Layers, the words Dig, Levels, Finds, People, Scripts, Stories, and the field "Dig
   for a place or a name".
2. One sentence that says how to read the museum: "The newest level is on top. Go down to go back in time."
3. The top of the country's section: the band of the Republic, then the bands below it. Each band has its name, its
   years, one picture and one sentence.

A visitor can do two things at once: type the name of a town, or open a level.

### 1.2 A record page, reached from a search engine

Most visitors arrive here. They have not seen the home page, so the record page must explain itself. Its first screen
gives:

1. The band at the left edge. It names the level and links to it.
2. The place line: the place, its province, its region, each a link.
3. The title, the name in the script of its level, the years, and one sentence.
4. The lead picture, when the record has one that may be shown.

For an object the place line reads "Found here. Now in <holder>, <city>." For a place, the first screen is the top of
its own section: the name used now and the band of the newest level.

### 1.3 A link that someone shared

A shared link can point to a page or to one band of a page.

- A link to a page opens at its title. The preview card shows the title and, where the record may have one, its
  picture.
- A link to a band, `/place/<slug>/#<level>`, opens with that band at the top of the screen. The heading of the band
  names the level and the place, so the visitor knows where they stand without scrolling up.
- A link to a quiet page has the museum's own card, with no picture of the subject.

## 2. Eight journeys

### 2.1 A child of about ten

**Who.** A child who looks for something interesting, alone or beside an adult.

**Arrives at** `/`.

1. On `/`, the child looks at the section of the country: one picture and one sentence in each band.
2. They tap a band low on the page, First villages.
3. On `/level/<level>/`, they read the first sentence and tap a picture of a find.
4. On `/object/<slug>/`, they read where it was found, and tap the place in the place line.
5. On `/place/<slug>/`, they press Up and see what stood there next.
6. They press Up again until they reach the top band.
7. At the foot of the page they choose a story, `/story/<slug>/`.

**Leaves with** one idea: people built towns on top of older towns, and the ground remembers the order.

**What could stop them, and what prevents it.** Long text: each band opens with one short sentence before anything
else. A strange word: the first use of a term such as *höyük* is explained in the same sentence. A frightening page:
painful subjects open as a quiet page, with a plain notice first and no photograph of the dead.

### 2.2 A school student with homework

**Who.** A student who must write one page about an age and name the sources.

**Arrives at** `/level/<level>/` from a search engine, for example the Seljuks of Rum and the beyliks.

1. On `/level/<level>/`, they read who ruled, who lived here and which languages were written.
2. They open the state, `/state/<slug>/`, from the list of states.
3. They tap the number of a note in the text. It leads to the row of that source at the foot of the page.
4. They press Down at the foot of the page to see what came before this state.
5. They use the band at the left edge to return to the level.
6. They open the place Konya, `/place/konya/`, and read its band for the same level.
7. They copy the line under "How to cite this page".

**Leaves with** facts, the years, and sources with numbers.

**What could stop them, and what prevents it.** They cannot tell a fact from an opinion: a contested matter stands
under labels, and each label says whose account it is. They lose their place: the heading of the level stays at the
top of the screen while its band is read.

### 2.3 A teacher with a class and a projector

**Who.** A teacher who has a lesson, a projector and an unsteady connection.

**Arrives at** `/story/` from the header word Stories.

1. On `/story/`, they choose a story by its line and by the levels it touches. Example: "A sun and a lion on a coin".
2. On `/story/<slug>/`, they show the opening on the projector.
3. They press Down to move to the next part. Each part names its level and its place.
4. They open a coin, `/object/<slug>/`, to show the picture large with its credit.
5. They go back and press Across at the foot of the part. The class sees the rest of the country at that level.
6. They give the class the address of the story. It opens on any phone.

**Leaves with** a lesson in parts, pictures whose licences are stated, and one address for the class.

**What could stop them, and what prevents it.** Weak contrast on the projector: text keeps the ground of the page at
every level, and no meaning depends on a hatching or a colour. No connection after the page has loaded: the story is
one page and needs no script to be read. A pupil who is personally touched by a subject: the teacher sees the notice
of a quiet page before the class does, because it stands first.

### 2.4 A scholar

**Who.** A researcher who needs one object or one text, with its identifiers.

**Arrives at** `/object/<slug>/`, or at `/find/` with a museum number.

1. On `/find/`, they type the museum number or the name of the object.
2. On `/object/<slug>/`, they read the find-spot, the holder, the number, the date with its precision, and the
   licence.
3. They open the sources by number and follow the link to the scanned page or the holder's entry.
4. They open the holder, `/holder/<slug>/`, and read what it holds from this land, level by level.
5. They open the script, `/script/<slug>/`, and copy a text as text.
6. On `/ties/`, they choose two records and ask how they are tied.
7. On `/about/data/`, from the footer group "Open data", they download the records of a class.

**Leaves with** a citation, identifiers, a text that can be copied, and the data.

**What could stop them, and what prevents it.** A statement without a source: every statement has a number. A
provenance that sounds neutral and is not: the provenance is given as the holder's own statement, and says so. A date
that looks more exact than it is: the precision and the words of the source stand beside it.

### 2.5 A traveller who is going there or is there now

**Who.** A person with a phone who stands in a town or plans a visit.

**Arrives at** `/place/<slug>/` from a search engine, or at `/` and uses "Dig for a place or a name".

1. In "Dig for a place or a name", they type the name on the road sign.
2. On `/place/<slug>/`, they read the top band: what stands there now.
3. They press Down, level by level, and see which monuments belong to which age.
4. They open a monument, `/monument/<slug>/`, and read what is there and since when.
5. They return and use the list "Near here", with distances in kilometres.
6. They open `/map/` from the place line to see the places around it.

**Leaves with** a list of what to look at, in order of age, and what is close by.

**What could stop them, and what prevents it.** A slow connection: see section 3.2. A wrong point on the map: a rough
or doubtful position is named as such on the page, and takes no part in "Near here". An expectation of opening hours:
the museum does not give them. A monument page links to the website of the site where a source names one.

### 2.6 A person whose family left the country, or was made to leave

**Who.** A person who knows the name of a town as their grandparents said it.

**Arrives at** `/`, often on a phone, with a name in another script or an old spelling.

1. In "Dig for a place or a name", they type the name as they know it, in Greek or Armenian letters or in Latin letters.
2. The answer gives the place as it is called now, and the level at which the older name was used.
3. They choose it. `/place/<slug>/#<level>` opens at that band, with the name they typed as its heading.
4. They read the band: the community that lived there, its buildings, its people, its texts.
5. They open the community, `/group/<slug>/`. Its own account of itself stands first.
6. If they choose to, they open the page on how the community left, `/event/<slug>/`. It is a quiet page.
7. The last line of the quiet page leads back to a calmer page.

**Leaves with** the town under the name they knew, in their own script, and the sources for what happened.

**What could stop them, and what prevents it.** A name that is not found: the page says "No place by that name yet.
These are the nearest spellings." A town whose level says little: the band says so plainly, and does not hide that a
community lived there. A cold or evasive wording: the frames fix plain verbs such as deported, expelled, killed and
left. A sudden photograph: none of the dead, the wounded or the detained is ever shown.

### 2.7 A member of one of the country's communities who looks for their own people

**Who.** A person who belongs, for example, to the Alevis, the Syriacs, the Laz or the Circassians.

**Arrives at** `/person/`, the header word People.

1. On `/person/`, they find the list "Peoples and communities" above the list of single people.
2. They open their community, `/group/<slug>/`. The heading uses the name that the community uses for itself.
3. They read "<Community>'s own account" first. The block "Academic consensus" stands beside it.
4. They see the levels in which the community is recorded, and open one with Across.
5. On `/level/<level>/`, they see their people among the other peoples of that age.
6. They open the script their people wrote in, `/script/<slug>/`, where there is one.
7. They follow the link to the same people in a sister museum, when that sister is open.

**Leaves with** their people as part of the country's levels, not as a note at the side.

**What could stop them, and what prevents it.** A name given by others: such a name is not used by the museum's own
voice. One account that speaks for everyone: where a community has several accounts, the page gives several. A people
told only through painful events: the page of a people starts with its own account of itself.

### 2.8 A person who looks for their own city, town or village

**Who.** A person who types the name of the place they come from.

**Arrives at** `/place/<slug>/` from a search engine, or at `/`.

1. In "Dig for a place or a name", they type the name in any spelling, with or without Turkish letters.
2. If several places have that name, each answer shows its district and province. They choose theirs.
3. On `/place/<slug>/`, they read the name used now, the province and the region in one line.
4. They press Down through the bands. An empty band says "nothing is recorded here for this level".
5. At a band with records, they open an object that was found there.
6. They return and press Across to see what else stood in the country at that level.
7. For a small village, they use "Near here" to reach the next place with a deeper section.

**Leaves with** the names of their place through time, or an honest statement that little is recorded.

**What could stop them, and what prevents it.** Two villages with one name: the district and the province stand in
every answer. An empty page: every place page has its province, its region, what is near it and a way across. No
scripts: the list of places from A to Z holds every place.

## 3. The same journey under hard conditions

The test journey is the one of section 2.8, with Konya: find the place, read its bands, press Down, open one object,
go Across.

### 3.1 With no scripts

**Stays.** Every page, every band, every picture, every source. The heading of a level still stays at the top while
its band is read, because that needs no script. Down, Up and Across are plain links: Down and Up lead to the next band
of the page, Across to another page. The theme follows the device. The notice before human remains opens and closes.

**Absent.** The answers of "Dig for a place or a name". The form still leads to `/find/`, and that page says that the word was not
looked up and links to the list of places from A to Z. The mark of the current level on the depth scale is absent; its
ticks and years stay. The moving map is absent; `/map/` shows each region with a still map and its places. The answer
of `/ties/` is absent; the page links to the lists. The theme switch is absent.

### 3.2 On a slow phone connection with late pictures

**Stays.** The text comes first and can be read at once. The space of every picture is kept, so nothing moves when it
arrives. The caption, the credit and the alt text are there before the picture. Only the lead picture is asked for
early.

**Absent.** Pictures further down, until the visitor comes near them. Films, sounds and models, until the visitor
starts them.

### 3.3 On a low, wide phone screen (740 × 360 and 844 × 390)

**Stays.** All content. The heading of the level is one line of text. Down and Up stand in it, each at least 44 px
high, so the heading is as high as they are and a thumb reaches them. The depth scale stands in the left margin with
its ticks.

**Absent.** The header does not stay on the screen; it scrolls away with the page. Only the one line of the level
heading stays. The years beside the ticks are absent, because the heading holds them. A picture is never taller than
the screen below the heading.

### 3.4 On a classroom projector (1280 × 720, weak contrast)

**Stays.** Text on the plain ground of the page, at the same contrast at every level. The level named in words. Lines
around bands and tables that are strong enough to see.

**Absent.** Nothing is removed. The hatchings and the material colours of the band edges may wash out. No meaning is
lost, because the name and the years of the level are always written.

### 3.5 On a large TV from three metres with a remote control

**Stays.** One column of text at a size for three metres. The focus ring is thick and visible from the sofa. The arrow
keys of the remote scroll the page or move the focus, as the browser of the TV decides. Down and Up are real links and
take the focus.

**Absent.** Nothing that needs a pointer to hover, because the museum has no such part on any screen. Typing on a
remote is slow, so Dig offers the regions and the list of places as links.

### 3.6 With a screen reader

**Stays.** The skip link. One main heading. One heading for each level, with the name the place had then and the
years, so the list of headings is the section of the place. Each name in another script is marked with its language.
The number of a note is read as "Source" and its number. When Down or Up is used, the focus moves to the heading of
the new band, and that heading is read.

**Absent.** The hatchings, the ticks of the depth scale and the thickness of the bands are drawing only and are not
read. What they say is in the text: the name and the years of the level. The count, "<n> records", is read as text.

### 3.7 With the keyboard only

**Stays.** Every link and control can be reached with Tab, in the order in which it stands on the page. The focus is
never hidden under the heading that stays at the top. In "Dig for a place or a name", the arrow keys move through the answers,
Enter opens one, and Escape closes the list. The moving map can be moved and zoomed with keys, and the same places
stand in a list below it.

**Absent.** The museum sets no single-letter shortcuts. It does not take over the arrow keys, Space or Page Down.

### 3.8 With reduced motion

**Stays.** Down, Up and Across work. The page is at the new place at once.

**Absent.** The movement along the page and the sideways slide of Across. There is no other movement in the museum.

## 4. A journey through painful history

The example is the exchange of populations, 1923. The frame is of kind A, a painful event.

### 4.1 How a visitor reaches the page

- From a place: in the band of the level, a plain row with the title and the year. The row has no picture and no mark.
- From a community, `/group/<slug>/`: a link in its account, after the community has been introduced.
- From a level, `/level/<level>/`: in the list of events, among the others.
- From `/find/` or from a search engine.

No quiet page is offered on the home page, in "Start here" lists or as the next thing to read after a story for
children. Nobody meets it by chance as decoration.

### 4.2 What they see, in order

1. The header, as on every page.
2. The title in the museum's own words, "The exchange of populations", then the years and the place line.
3. The notice: "This page is about painful history. It shows no photograph of the dead, the wounded or the detained."
4. "What the sources agree on": dated facts and counted figures. Each figure stands with who counted it and when, and
   with the range where counts differ. The verbs are moved, expelled and resettled.
5. The sentence "The order of these accounts is fixed and says nothing about their weight." After it, the list of the
   labels, each a link to its block.
6. The accounts, each in a block of its own with equal room, in the order of the frame:
   1. Finding of the Mixed Commission
   2. Academic debate
   3. Official position of Greece
   4. Official position of Turkey
   5. The Greek Orthodox (Rum) community's own account
   6. The exchanged Muslims' own account
7. The sources of each account, directly under that account.
8. The tension card "Was 1923 a rescue or an uprooting", with its readings. None is marked right.
9. How it is remembered.
10. "Words that people use for this": the words the museum's own voice does not use, and who uses each one.
11. The places and people of the page, as plain rows.
12. All sources, and how to cite the page.
13. The way out.

No account is folded away, placed in a tab or set in smaller type. None is called the answer.

### 4.3 What the page does not have

The bands lose their hatching and their material colours. The red mark is absent. Down, Up and Across are plain links
with no movement. The page may show a map, a document, a memorial, a building or a published list of names, below the
accounts. It has no preview card with a picture. On a subject of kind B, a contested land or status, every map carries
the same note as the text.

### 4.4 How they leave

The last line reads: "Leave this subject: go to <a place> and its levels." It leads to the top of the page of a place
that the event touched. Beside it stands Across, to the level.

### 4.5 When the hard block applies

On the armed part of the Kurdish question the page says "an armed Kurdish group"; on attacks in the cities in this
century it says "an armed group" or "militants". It gives the date, the place and the number of the dead from an
official or UN source. It does not name the group and says openly: "This museum names an armed group of the modern
period only if it became a government, an army or a legal party, or signed a published agreement with a state, and no
official list of terrorist organisations holds it. For every other group it tells what was done, where, when and to
whom." The founder decided the sentences of the page on the armed conflict since 1984 on 26 December 2026
(`05-editorial-frames.md`, section 4). Until a second reader has read the page, no link leads to it.

## 5. Journeys between museums

A shared subject has one home museum. The home museum has the full page. The others have a short page of their own.

### 5.1 Out: from this museum to a subject's home

The subject is cuneiform. Its home is the museum of Iraq.

1. A visitor stands in a band of the Late Bronze Age in `/place/<slug>/` and sees a name in cuneiform.
2. They open the script, `/script/<slug>/`.
3. They read what was written in cuneiform in this country, with texts as text.
4. Under the opening they see "Kept by the museum of Iraq" and the link "Read the full record at the museum of Iraq".
5. The link leads to `https://iraq.islam.museum/topic/<slug>/`. If that museum shows its scripts at an address of its
   own, the class address leads on to it.

If the museum of Iraq is not open yet, step 4 has the name of the home and no link. The short page stands alone and
ends with its own way on.

### 5.2 In: from a sister to this museum

The subject is the Seljuks of Rum. Its home is this museum.

1. A visitor of the museum of Syria reads a short page about this state.
2. They follow the link to `https://turkey.islam.museum/state/<slug>/`.
3. They land on the full page. The band at the left edge names the level, Seljuks of Rum and the beyliks.
4. They open Konya in the place line and stand in its section, at that level.
5. They press Down and find what stood in Konya before.

A link from a sister to `/period/<slug>/` is answered with a permanent redirect to `/level/<slug>/`, so it still
works.

## 6. What the museum never asks of a visitor

- No account and no sign-in.
- No cookie banner, because the museum sets no cookies.
- No tracking. What is typed in "Dig for a place or a name" is looked up in the browser and is not sent to the museum. On `/ties/`,
  the two chosen records are sent to the museum's own service to find the answer, and the page says so.
- No permission for a position. "Near here" is measured from the place on the page, not from the visitor.
- No AI at run time. Pages are made ahead of time, and nothing a visitor does starts a model.
- No payment, no newsletter, no window over the page.
- **No dead end.** Every page ends with "Ways on": Up, Down and Across, each with the name of the page it leads to. A
  page that has no neighbour in time leads to its list instead. A quiet page ends with its way out. The page for a
  wrong address leads to "Dig for a place or a name", to Dig and to Levels.

## 7. Choices made in this document

- A shared link can lead to one band of a place: `/place/<slug>/#<level>`.
- Quiet pages are not offered on the home page or in "Start here" lists.
- The way out of a quiet page leads to a place that the event touched. The frames do not name a way out for each
  subject.
- The museum sets no single-letter shortcuts and does not take over the arrow keys.
- The words of the notice on a quiet page, of its headings and of its last line are written here.
- Cuneiform and the Seljuks of Rum are the two example subjects between museums.
