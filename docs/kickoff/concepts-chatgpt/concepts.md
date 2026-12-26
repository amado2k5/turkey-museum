# Six bold concepts for turkey.islam.museum

:chatgpt-content-reference{index="15"}[**turkey-museum-concepts.md**](sandbox:/mnt/data/turkey-museum-concepts.md)

The complete Markdown brief includes the six concepts, detailed visitor journeys, colour specifications, typography, accessibility, graph requirements, historical references, comparison table and twelve design decisions.

**My recommendation is Meanwhile.** I would make Turkey the museum where visitors discover how many different histories were happening at the same time.

Egypt has the Nile as its organizing principle. Morocco's proposed design builds an atlas from documented journeys and gaps in the evidence. Turkey has something equally distinctive — the extraordinary coexistence of civilizations, languages, political authorities and communities on the same land.

I checked Egypt's live museum and the saved Morocco design proposal. Morocco's live homepage returned a 404 during this review.

---

# 1. Meanwhile

*Keep the date still while the country changes around you.*

This is the concept I would build.

Imagine arriving at turkey.islam.museum and seeing almost nothing except these words.

> **Sis, today’s Kozan**
>
> **1241–1242 CE**
>
> One coin. Two rulers.
>
> On this side, an Armenian king.
>
> **Turn it over**
>
> **Find Sis today**
>
> **Start somewhere I know**

This is a real coin. The American Numismatic Society holds it under accession number **1917.215.911**. It weighs three grams. One face identifies the Armenian king Het‘um I. The reverse identifies the Seljuk sultan Kay Khusraw II. [resources.metmuseum.org](https://resources.metmuseum.org/resources/metpublications/pdf/Court_and_Cosmos.pdf?utm_source=chatgpt.com#page=82)

Three grams of silver can introduce the political complexity of medieval Anatolia.

## The first minute

1. **0–8 seconds.** The visitor encounters the Armenian inscription and the name Հեթում (*Het‘um*).
2. **8–18 seconds.** They turn the coin over and encounter كيخسرو (*Kay Khusraw*).
3. **18–35 seconds.** They discover why the two rulers appear on the same coin.
4. **35–60 seconds.** They choose **Meanwhile in Constantinople**. The date stays fixed. They encounter the Latin Empire, then discover Nicaea and Trebizond as contemporary centres of imperial power. [resources.metmuseum.org](https://resources.metmuseum.org/resources/metpublications/pdf/Court_and_Cosmos.pdf?utm_source=chatgpt.com#page=82)

The visitor has already learned an important historical lesson without opening a conventional timeline.

## Navigation

Every page offers three movements.

- **Earlier here** — preserve the place and move backwards.
- **Later here** — preserve the place and move forwards.
- **Elsewhere then** — preserve the time and move geographically.

The graph explains whether two records share a date, a trade relationship, a family, an institution or an actual documented encounter.

## Signature interactions

**Lend this date**

Take the date of any object, person or event and carry it to another town. Discover what was happening there during the same period.

**Find the years all three share**

Compare three archaeological sequences.

| Site | Approximate period used for comparison |
|---|---|
| Göbekli Tepe's monumental structures | 9600–8200 BCE |
| Çayönü's pre-pottery sequence | Ninth through late seventh millennium BCE |
| Çatalhöyük's eastern mound | 7400–6200 BCE |

Çayönü overlaps each of the other two ranges separately. The three ranges have no common interval. Around 800 years separate the first and third. [UNESCO World Heritage Centre](https://whc.unesco.org/en/list/1572/?utm_source=chatgpt.com)

The gap becomes an exhibit in its own right.

**Did they know one another?**

Select two contemporaries. The museum distinguishes shared lifetimes, correspondence, documented meetings, common objects and an absence of evidence for contact.

## Visual language

- Chalk white `#F6F4EC`
- Tarnished silver `#B9C3BF`
- Dark plum `#361E37`
- Pine ink `#114C43`

A large date anchors two editorial passages. Slightly offset rules recall the imperfect alignment of hand-struck coins.

One passage changes while the date remains still. Silver is reserved for decoration.

**Typography:** Noto Serif, Noto Serif Armenian, Noto Sans and Scheherazade New.

## Accessibility and implementation

- **Phone:** One fixed date followed by two short passages.
- **Screen reader:** A complete sentence describes the shared period and relationship.
- **JavaScript off:** Prebuilt comparison pages and ordinary chronological indexes.
- **Graph:** Date intervals, authorities, places, mints, inscriptions, relationships and source evidence.

**Main risk:** Visitors may mistake contemporaneity for influence. Only draw a connecting line when an evidenced relationship exists.

---

# 2. Change Here

*Enter at a present-day stop and change centuries without leaving the neighbourhood.*

The museum behaves like a transport system whose destinations include earlier versions of the place where you are standing.

## The first minute

1. **0–10 seconds.** The visitor reads **Yenikapı. They dug for a railway and found 37 shipwrecks.**
2. **10–24 seconds.** They select **Bring back the water** and discover the Theodosian Harbour.
3. **24–42 seconds.** They descend further into the history of the excavation area and encounter Neolithic human footprints preserved in clay.
4. **42–60 seconds.** They return to modern Istanbul and discover where the ancient shoreline once lay.

The railway excavation genuinely uncovered these remarkably different periods. [Institute of Nautical Archaeology](https://nauticalarch.org/projects/yenikapi-byzantine-shipwrecks-project/?utm_source=chatgpt.com)

## Navigation

Time runs vertically through a place. Geography runs horizontally through each period.

A building has several independent histories covering its construction, fabric, occupants, religious use, restoration and present condition.

## Signature interactions

**Keep the doorway**

At Hagia Sophia, or Ayasofya, select an architectural feature and follow its history through the building's successive uses as a church, mosque, museum and mosque again.

**Follow the absent thing**

Select an excavated ship timber, sculpture or manuscript. Follow it from its original context to its documented current location.

**Can I still see it?**

Every historical feature is classified as surviving, buried, relocated, reconstructed or known only through records.

## Visual language

- Carbon `#202832`
- Lime mortar `#F4F0E6`
- Baked brick `#954431`
- Harbour blue `#17596B`

Alternating courses of brick and stone inspire the spacing and indentation of the interface. An older chapter opens along a masonry joint.

**Typography:** Heavy Noto Sans headings, Noto Serif body text, their Armenian counterparts and Scheherazade New.

## Accessibility and implementation

- **Phone:** One historical stop at a time, with no location permission required.
- **Screen reader:** Ordered descriptions of each phase and surviving feature.
- **JavaScript off:** Linked chronological chapters and printable walks.
- **Graph:** Site identities, construction phases, archaeological contexts, historical footprints and object movements.

**Main risk:** The interface could imply that every discovery occurred in the same vertical excavation. Explicitly distinguish the same feature, plot and wider district.

---

# 3. Which Sea?

*Turn the land on its edge and discover where water, people and messages can get through.*

This is the most geographically ambitious concept.

The opening view is a cross-section of Anatolia, seen from the side.

## The first minute

1. **0–10 seconds.** The visitor encounters a question. **Rain falls on the Konya Plain. Which sea does it reach?**
2. **10–23 seconds.** They discover that the Konya basin drains internally.
3. **23–40 seconds.** They restore the reconstructed ancient river channels around Çatalhöyük.
4. **40–60 seconds.** They choose **Now follow a person** and encounter the caravanserai on the Konya–Aksaray road.

Research into the ancient Çarşamba river system provides a genuine foundation for this experience. [eprints.whiterose.ac.uk](https://eprints.whiterose.ac.uk/id/eprint/178461/1/Wainwright%20and%20Ayala%202021.pdf?utm_source=chatgpt.com#page=3)

## Navigation

The visitor moves between elevation profiles, watersheds, passes, roads and settlements.

Time changes the available historical evidence for coastlines, waterways, roads and human occupation.

The graph explains how people navigated the terrain.

## Signature interactions

**Change what travels**

Send water, a caravan or a message across the same landscape.

In the Black Sea mountains, discover how communities developed whistled speech to communicate across difficult terrain, and how mobile phones have affected the practice. [UNESCO Intangible Cultural Heritage](https://ich.unesco.org/en/USL/whistled-language-00658?USL=00658\&utm_source=chatgpt.com)

**Two inns with one name**

Search for Sultanhanı. Discover two different caravanserais associated with different roads, one between Konya and Aksaray and another between Kayseri and Sivas. [aksaray.ktb.gov.tr](https://aksaray.ktb.gov.tr/TR-63658/hanlar-ve-kervansaraylar.html?utm_source=chatgpt.com)

The visitor identifies the correct place through its geographical relationships.

**Enter from the water**

Travel from the Black Sea through the Bosphorus, Marmara and the Dardanelles into the Aegean. Explore both shores, including Eastern Thrace. Continue along the Mediterranean or inland towards the Euphrates and Tigris.

## Visual language

- Salt white `#FBF7EB`
- Basalt `#222E2C`
- Lake blue `#10586B`
- Ochre `#875123`

Parallel ridges borrow their rhythm from marks left by a potter's comb in wet clay. Elevation profiles unfold on request.

**Typography:** Noto Sans for measurements, Noto Serif for narratives, matching Armenian faces and Scheherazade New.

## Accessibility and implementation

- **Phone:** A vertical sequence of rises, descents, crossings and stops.
- **Screen reader:** Spoken descriptions of elevation changes and geographic relationships.
- **JavaScript off:** Static geographic sections, height tables and route indexes.
- **Graph:** Elevation, drainage, passes, harbours, land cover, reconstructed waterways and documented routes.

**Main risk:** Geography may appear to determine human history. Each route should include human decisions involving trade, security, maintenance, taxation or politics.

---

# 4. The Unpaid Bill

*Enter a great building through the accounts of the people who kept it open.*

This concept gives ordinary workers extraordinary prominence.

## The first minute

1. **0–10 seconds.** The visitor reads **Istanbul, 1585–86. The Süleymaniye kitchen is serving food. Some people are waiting for their wages. How can both be true?**
2. **10–25 seconds.** They inspect the income promised to the foundation.
3. **25–42 seconds.** They inspect the money actually collected and discover the arrears.
4. **42–60 seconds.** They travel to Edirne and discover how income from bazaar shops was intended to support the Selimiye Mosque.

These examples are grounded in surviving financial records and architectural history. [belleten.gov.tr](https://www.belleten.gov.tr/eng/full-text-pdf/132/eng?utm_source=chatgpt.com#page=1)

## Navigation

A visitor enters a room by discovering what it needed to operate.

A kitchen leads to suppliers. A madrasa leads to stipends. A hospital leads to salaries. An endowed shop leads to the institution benefiting from its revenue.

The map reveals the geographical extent of the institution's economic relationships.

## Signature interactions

**Change the meaning of rich**

Switch between promised income, received income and unpaid obligations.

**Read the building from the payroll**

Choose a profession and discover the rooms in which that work took place. Enter a Mevlevi *tekke* through its kitchen and explore the relationship between service, learning and spiritual life.

**Find the earlier worry**

Carry a practical question such as **Who paid the travel costs?** from an Ottoman institution to an Assyrian merchant at Kanesh.

## Visual language

- Rag paper `#FAF3E3`
- Iron ink `#28231F`
- Madder `#842D39`
- Bottle green `#23503F`

Account-book margins become navigation. Figures align vertically. A recorded payment can move from one account to another.

**Typography:** Noto Serif headings, tabular Noto Sans figures, corresponding Armenian fonts and Scheherazade New.

## Accessibility and implementation

- **Phone:** One obligation per line and a plain-language total.
- **Screen reader:** Properly labelled financial tables with original denominations.
- **JavaScript off:** Linked account statements and conventional room directories.
- **Graph:** Endowments, properties, occupations, payments, salaries, beneficiaries, suppliers and source folios.

**Main risk:** Surviving financial records privilege institutions that kept accounts. Unnamed workers and missing beneficiaries must remain visible as gaps.

---

# 5. The Other Edition

*Hold the language steady and change the alphabet. Then do the reverse.*

This could become the museum's most culturally distinctive exhibition.

## The first minute

1. **0–8 seconds.** The visitor reads **Bursa. 8 December 1869. Two alphabets. How many languages?**
2. **8–20 seconds.** They encounter issue 82 of the provincial newspaper *Hüdâvendigâr*.
3. **20–38 seconds.** They discover Turkish printed in both Arabic and Armenian characters.
4. **38–60 seconds.** They continue to Turkish printed in Greek characters, known as *Karamanlidika*, followed by the Latin alphabet adopted in 1928.

The newspaper is real, and its two script editions provide precisely this opportunity. [dergipark.org.tr](https://dergipark.org.tr/tr/download/article-file/842885?utm_source=chatgpt.com#page=13)

## Navigation

Language and script are separate dimensions.

A visitor can preserve Turkish while changing alphabets, or preserve an alphabet while changing languages.

The map distinguishes where something was printed, where the text refers to and where its readership is documented.

## Signature interactions

**Lock the language**

Move through four writing traditions without changing the underlying language.

**What fitted in the margin?**

Compare two editions of the same publication and discover material included, omitted or altered between them.

**Read the name as it arrived**

A descendant of an Armenian family who knows Istanbul as *Bolis* enters through that name. The source spelling remains visible throughout the visit.

## Visual language

- Newsprint `#F7F4EB`
- Lampblack `#1D2021`
- Violet ink `#533E76`
- Printer's red `#9A3825`

Typographic columns become functional navigation. Matched passages share a baseline. The interface preserves each script's natural proportions.

**Typography:** Noto Serif, Noto Sans, Noto Serif Armenian, Noto Sans Armenian and Scheherazade New.

## Accessibility and implementation

- **Phone:** One original line, one Latin reading and one English explanation.
- **Screen reader:** Explicit identification of language, script and transliteration.
- **JavaScript off:** Parallel transcripts and linked alphabetical indexes.
- **Graph:** Original strings, language, script, pronunciation, editions, printing houses, dates and verified textual alignments.

**Main risk:** A writing system can be mistaken for an ethnic or religious identity. Never infer a person's community solely from the alphabet they used.

---

# 6. The Missing Sentence

*Take one source out of a story and discover exactly which words depended on it.*

This is the strongest concept for teaching historical reasoning.

## The first minute

The visitor reads:

> The merchant firm accounted for the cost of feeding donkeys.
>
> One merchant wanted news of companions who might have been detained.

1. **0–12 seconds.** Read both statements.
2. **12–24 seconds.** Select **Set the letter aside**.
3. **24–40 seconds.** The financial statement remains. The concern about the missing companions moves into a section explaining what the remaining evidence cannot support.
4. **40–60 seconds.** Restore the letter and inspect the merchant firm's caravan account.

These are two actual Met objects, **66.245.1** and **66.245.10**. The caravan account even contains a discrepancy of one and one-sixth shekels between its recorded balance and the sum of its figures. [The Metropolitan Museum of Art](https://www.metmuseum.org/art/collection/search/325842?utm_source=chatgpt.com)

## Navigation

Each sentence connects to the evidence supporting it.

Time distinguishes the historical event, the creation of the source and its eventual discovery or publication.

Geography separates the place described from the place where a document was written or found.

## Signature interactions

**Keep only independent witnesses**

Discover when several books, translations and catalogues all depend on one original source.

**Can you still say that verb?**

Explore the difference between someone being detained, being reported detained and another person asking for news.

**What can a plan tell you?**

Examine an Ottoman school plan from the Abdülhamid II albums and distinguish the documented arrangement of rooms from assumptions about what happened inside them.

## Visual language

- Fired clay `#A34B32`
- Pale slip `#FFF7E9`
- Graphite `#262322`
- Deep blue `#283F69`

Small indentations recall ancient clay envelopes. Unsupported clauses move into the margin, where visitors can still read and examine them.

**Typography:** Large Noto Serif passages, Noto Sans evidence notes, matching Armenian faces and Scheherazade New.

## Accessibility and implementation

- **Phone:** Short passages with a concise summary of changes.
- **Screen reader:** Every changed assertion is explained in words.
- **JavaScript off:** Prebuilt alternative readings with permanent addresses.
- **Graph:** Individual claims, source dependencies, translations, reported speech and evidence locations.

**Main risk:** Removing evidence could be misused to imply that an event never occurred. Disable the source-subtraction exercise for atrocities and forced migration. Provide transparent source inspection instead.

---

# Comparison of the six concepts

| Concept | Originality | Whole-history fit | Works on slow phones | Editorial difficulty | Best audience |
|---|---|---|---|---|---|
| **Meanwhile** | Exceptional | Excellent | Excellent | Medium | Everyone |
| **Change Here** | Excellent | Very good | Excellent | High | Residents and tourists |
| **Which Sea?** | Exceptional | Very good | Good | High | Children and geographic explorers |
| **The Unpaid Bill** | Exceptional | Moderate | Excellent | Very high | Students and social historians |
| **The Other Edition** | Exceptional | Good | Excellent | High | Diaspora and multilingual visitors |
| **The Missing Sentence** | Exceptional | Excellent | Excellent | Very high | Scholars and students |

These are design assessments based on the material described in your brief.

# My recommendation

## Build Meanwhile as the museum's identity

I would introduce the other five concepts gradually as specialized experiences.

| Experience | Role |
|---|---|
| Meanwhile | Primary navigation and homepage |
| Change Here | City, settlement and building pages |
| Which Sea? | Geographic exploration |
| The Unpaid Bill | Economic and institutional history |
| The Other Edition | Languages, names and written heritage |
| The Missing Sentence | Evidence and research facilities |

The museum should have one recognizable way of moving through history.

Every visitor, regardless of where they arrive, should immediately understand how to stay in the same place, stay in the same time, or follow a documented relationship.

### How the six audiences would use it

| Visitor | Experience |
|---|---|
| Child | Discover whether three ancient settlements existed simultaneously. |
| Student | Compare the political authorities of Anatolia in 1241–42 and print a sourced comparison. |
| Scholar | Inspect original records, date uncertainty, alternative readings and downloadable assertions. |
| Turk in the diaspora | Find a family town and explore the changes surrounding 1923 or 1928. |
| Descendant of Anatolian Greeks or Armenians | Enter through a remembered place name and investigate community records, displacement and surviving buildings. |
| Tourist | Discover what existed beneath a present-day railway station or behind a familiar landmark. |

---

# Twelve hard questions before building

## 1. What makes a record part of the museum?

Use today's Anatolia and Eastern Thrace as the geographical collecting area.

Include external records through documented relationships. An Assyrian letter sent to Kanesh qualifies. An entire foreign province should not automatically enter because it once belonged to the Ottoman Empire.

Every imported relationship should have a **Why here?** explanation.

## 2. How do we prevent visitors from getting lost across 12,000 years?

Give every page a permanent orientation line.

> **Sis · 1241–42 CE · Silver coin**

Show the three primary movements immediately underneath.

Provide a proportional overview of all time with separate millennium, century and year indexes. Clearly communicate changes in scale.

## 3. What exactly does “at the same time” mean?

Store four possible outcomes.

- Secure overlap.
- Possible overlap.
- Separate periods.
- Insufficient evidence.

Preserve the original calendar, date precision and what the date represents. A coin's possible minting interval and a building's continuous occupancy require different treatment.

## 4. Whose borders should appear on the map?

Default to physical geography and documented settlements.

Political maps should distinguish territorial claims, administration, taxation, military control and coinage.

Allow overlapping authorities. Record the date, source and precision of every boundary.

## 5. Which name appears first?

Use the English identification and the relevant local or historical form. Additional names remain available through **Names people used**.

For Istanbul, the expanded view could contain the following.

| Context | Original form | Reading or transliteration |
|---|---|---|
| Modern Turkish | İstanbul | İstanbul |
| Ottoman Turkish | استانبول | İstanbul, normalized reading |
| Historical Greek | Κωνσταντινούπολις | Kōnstantinoupolis, Constantinople |
| Armenian | Պոլիս | Polis, traditionally Bolis in Western Armenian |

These forms are documented in historical linguistic and geographical sources. [ariadne.ekt.gr](https://ariadne.ekt.gr/ariadne/bitstream/20.500.12776/17165/1/MTSR_places_2023.pdf?utm_source=chatgpt.com#page=8)

Multiple names can coexist. An attestation in a document is insufficient evidence for a universal renaming.

## 6. How do we make four scripts feel equally important?

Use coordinated open-licence font families.

| Purpose | Latin and Greek | Armenian | Ottoman Turkish |
|---|---|---|---|
| Editorial reading | Noto Serif | Noto Serif Armenian | Scheherazade New |
| Navigation | Noto Sans | Noto Sans Armenian | Scheherazade New |

These families are available under the SIL Open Font License. Actual Ottoman text samples must be tested for joining and diacritic coverage before production. [GitHub](https://github.com/notofonts/latin-greek-cyrillic?utm_source=chatgpt.com)

Keep the English interface uncluttered. Reveal additional scripts when they contribute meaning.

## 7. How do communities appear outside chapters about conflict?

Give each community stories about ordinary life, intellectual activity, crafts, trade, education and cultural production.

Cover Romaniote and Sephardic Jewish histories separately. Include Kurdish literature, Armenian and Greek schools, Syriac manuscript traditions, Laz coastal livelihoods, Circassian settlements, Arab trade and Turkish household histories.

Provide distinct treatments of Alevi communities and individual Sunni orders.

Review geographic and community coverage editorially. Record volume should never determine historical importance by itself.

## 8. How do we present painful history without issuing a verdict?

Begin with documented events and human consequences. Then present attributed interpretations, their sources and their evidentiary basis.

| Chapter | Recommended treatment |
|---|---|
| 1915 | Document deportations, killings and losses. Identify survivor testimony, Ottoman documentation, scholarship recognizing the Armenian genocide and the Turkish government's objection to that characterization. |
| 1923 population exchange | Begin with the compulsory exchange convention and its exceptions. Follow affected Orthodox and Muslim families separately. |
| Kurdish question | Separate language rights, identity, representation, displacement, armed conflict and security policies into distinct histories. |
| Cyprus 1974 | Distinguish the July coup, Turkish military landings, August operations and displacement. Attribute competing terminology and interpretations. |

The relevant evidence includes specialist genocide scholarship, the original exchange convention, European human-rights judgments and UN records. [IAGSArmenian Genocide Resolution .docx](https://www.genocidescholars.org/wp-content/uploads/2019/04/IAGSArmenian-Genocide-Resolution-_0.pdf?utm_source=chatgpt.com#page=1)

**No museum verdict does not require equal evidentiary weight for every claim.**

No voting, scoring, role-playing or gamification of human suffering.

## 9. What must remain excluded?

Apply your religious restrictions across the entire publication process.

- No Qur'an text.
- No figurative depictions of prophets or Companions.
- Review coins, manuscripts, inscriptions, photographs and historical illustrations.
- Apply the same exclusions to thumbnails, search results, alternative text and downloadable exports.
- Retain safe descriptive metadata when an object cannot be displayed.

## 10. How can the graph support all this statically?

Use the approximately 300,000 Wikidata candidates as a discovery pool.

Generate at build time:

- Permanent entity pages.
- Dated place histories.
- Selected historical comparisons.
- Human-readable relationship lists.
- Multilingual name indexes.
- Source and provenance pages.
- Downloadable data extracts.

Precompute meaningful comparisons. Generating every possible pair would create an unnecessary combinatorial explosion.

JavaScript may enhance local exploration. **No AI model is called during a visitor's session.**

## 11. What should survive the slowest connection?

My proposed initial performance budget is **50 KB compressed for HTML and CSS combined** on ordinary entry pages.

The first story must be readable before custom fonts, maps, photographs or JavaScript arrive.

Every map needs a place list. Every graph needs named relationships. Every visual comparison needs an equivalent sentence.

Test with keyboard navigation, VoiceOver, TalkBack, large text, reduced motion and disabled JavaScript.

## 12. What would persuade us that the chosen concept is wrong?

Build three small prototypes before committing to the full design.

- The Armenian–Seljuk coin.
- The three Neolithic archaeological sequences.
- The 2013 Marmaray opening and its relationship to the republic's ninetieth anniversary. [invest.gov.tr](https://www.invest.gov.tr/en/news/news-from-turkey/pages/301013-istanbul-undersea-tunnel-marmaray-opened.aspx?utm_source=chatgpt.com)

Test **Meanwhile** against **Change Here** using the same records.

Invite twelve people representing the six visitor groups, including blind participants. Give them one minute without instructions.

Ask them where they are, when they are, why the records are connected and how they would return.

I would require at least ten of twelve to succeed, with no blocked accessibility tasks, before committing to the design.

---

# The identity I would give Turkey

I would avoid making the homepage a grand celebration of imperial succession. The collection offers a much more interesting experience.

A visitor can discover a Seljuk sultan through Armenian silver, a Byzantine harbour through a modern railway, Ottoman Turkish through Armenian printing, and Neolithic settlement through the movement of water across the plateau.

Those discoveries belong together.

My proposed entrance would be remarkably simple.

> **Turkey**
>
> **12,000 years of lives lived alongside one another.**
>
> Choose a place. Choose a moment.
>
> **Discover what was happening elsewhere.**

The measure of success would be a visitor leaving their first exhibit with a question they had never thought to ask.

**“What was happening in my town at the same time?”**