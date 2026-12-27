# T-01 · The base lists

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | the thin slice (on `main`) |
| May run beside | nothing: every other order of this folder waits for it |
| Model | Sonnet |
| Size | 13 levels, 7 regions, 81 provinces, 27 holders, 50 sources; 28 lines of `ingest/own-manifest.jsonl` stand already |
| Second reader | no |

## Goal

The museum has its thirteen levels with their years, its seven regions with their 81 provinces, its holders and its first sources, each row with a source. Every later order files its records under these lists, so a visitor who goes down one level finds the same levels on every page.

## Read

- `docs/engineering/01-concept.md`, sections 4 and 5: the names of the levels and the fixed order of the regions. Its years are working spans; no page takes a year from them.
- `docs/engineering/03-information-architecture.md`, sections 2.3, 2.8 to 2.12 and 4.
- `schema/periods.json`, `schema/areas.json`, `schema/holders.json`, `schema/sources.json`, `schema/caution.json`, `schema/closed-sites.json`: the rows of the slice.
- “The engine”, “Work folders”, “How a website is opened” and “Count the harvest” of this folder's README. This order needs no engine order.
- The engine's `tools/ingest/lib/chronology.ts` (the shape of `schema/periods.json`), `tools/ingest/base.ts`, `tools/ingest/lib/states.ts` and `tools/ingest/lib/leftout.ts`; `contracts/objects.md`, section 5, and `contracts/places.md`, sections 3.4 and 8.

## Inputs

- Record classes made by the step `base`: `period`, `area`, `holder`, `source`.
- Example of a period: the slice's row `period/seljuks-and-beyliks` in `schema/periods.json`. Example of a holder: `holder/metropolitan-museum-of-art` in `schema/holders.json`. Example of a source: `source/wikidata` in `schema/sources.json`.
- **Files that this order writes:** `schema/periods.json`, `schema/areas.json`, `schema/admin.json` (new), `schema/holders.json`, `schema/sources.json`, `schema/states.json` (new), `schema/caution.json`, `schema/closed-sites.json`, `site/strings/en.json`, `site/theme/lists.ts`, `site/theme/quiet.ts`, `site/theme/place.ts`, `ingest/reports/private-lists.json`, `site/addresses.lock`, `docs/work-orders/QUESTIONS.md`.
- Not to be touched: `data/` by hand (the step `base` writes it); the harvest; the paths of the ground work in this repository (`scripts/`, `sources-raw/`, `catalogue/`, `manifests/`, `logs/`, `docs/kickoff/`, `index/must-not-miss/`).

## Steps

1. Branch `wo/T-01-base-lists` from `main`. `npm run engine`: right result “.engine is v0.1.0 (b5d31b5).”, or a later version that the lead has set. If it stops, or `engine.ref` of `museum.json` is no version, the lead's pull request with the pin is not merged yet: stop and tell. Then `npm run check` on the untouched `main`: it passes, because that pull request also brings the looks at five pictures and a new pack. If it fails, stop and tell; this order repairs neither the pin nor the pictures.
2. **Write the first nine rows of `chapters`** in `schema/periods.json`, letter by letter as they stand here. Every year, line and note is final; nothing is added from memory. The step `base` prints the note behind the names of the two limits.

   ```json
   {"n":1,"id":"period/before-farming","label":"Before farming","long":"The level in which people lived from hunting and gathering, and used caves at Yarımburgaz and Karain.","start":-250000,"end":-10000,"deep":true,"shown_start":"the first people","src":{"start":{"wikidata":"Q6537899","label":"Yarımburgaz Cave","note":"People used the cave in the Lower Palaeolithic; the working limit of the concept, 250,000 years ago, stands for the oldest layers that the museum shows (English Wikipedia, “Yarımburgaz Cave”, revision 1392131528)."},"end":{"periodo":"p0qv6m8gfj2","label":"Pre-Pottery Neolithic A","authority":"DEFC, 2017","note":"The source begins it at about 10,000 BCE. The oldest buildings of Göbekli Tepe are dated from about 9500 BCE (English Wikipedia, “Göbekli Tepe”, revision 1392623501)."}}},
   {"n":2,"id":"period/first-villages","label":"First villages","long":"The level in which people raised the stone pillars of Göbekli Tepe, settled in villages, and began to grow grain and keep animals.","start":-10000,"end":-6000,"src":{"start":{"periodo":"p0qv6m8gfj2","label":"Pre-Pottery Neolithic A","authority":"DEFC, 2017","note":"The source begins it at about 10,000 BCE. The oldest buildings of Göbekli Tepe are dated from about 9500 BCE (English Wikipedia, “Göbekli Tepe”, revision 1392623501)."},"end":{"periodo":"p0qv6m8bxnn","label":"Early Chalcolithic","authority":"DEFC, 2017","note":"The source begins it at about 6000 BCE."}}},
   {"n":3,"id":"period/copper-age","label":"Copper Age","long":"The level in which villages grew, and people began to work copper.","start":-6000,"end":-3000,"src":{"start":{"periodo":"p0qv6m8bxnn","label":"Early Chalcolithic","authority":"DEFC, 2017","note":"The source begins it at about 6000 BCE."},"end":{"periodo":"p0m63njncbv","label":"Early Bronze Age","authority":"The Levantine Ceramics Project, 2012","note":"The source begins it at about 3000 BCE."}}},
   {"n":4,"id":"period/early-and-middle-bronze-age","label":"Early and Middle Bronze Age","long":"The level in which towns had walls and rulers, and merchants from Ashur wrote letters on clay at Kültepe.","start":-3000,"end":-1650,"src":{"start":{"periodo":"p0m63njncbv","label":"Early Bronze Age","authority":"The Levantine Ceramics Project, 2012","note":"The source begins it at about 3000 BCE."},"end":{"periodo":"p03wskdtwgw","label":"Old Hittite Anatolia (1650–1450 BC)","authority":"Pleiades, 2025","note":"The source begins it at about 1650 BCE."}}},
   {"n":5,"id":"period/late-bronze-age","label":"Late Bronze Age","long":"The level in which the Hittite kings ruled from Hattusa and wrote to the kings of Egypt.","start":-1650,"end":-1200,"src":{"start":{"periodo":"p03wskdtwgw","label":"Old Hittite Anatolia (1650–1450 BC)","authority":"Pleiades, 2025","note":"The source begins it at about 1650 BCE."},"end":{"periodo":"p0m63nj24nd","label":"Iron Age I","authority":"The Levantine Ceramics Project, 2012","note":"The source gives 1200 to 850 BCE; its first year is taken."}}},
   {"n":6,"id":"period/iron-age-kingdoms","label":"Iron Age kingdoms","long":"The level of many kingdoms: Phrygia, Lydia, Urartu, and the smaller kingdoms of the south-east.","start":-1200,"end":-547,"src":{"start":{"periodo":"p0m63nj24nd","label":"Iron Age I","authority":"The Levantine Ceramics Project, 2012","note":"The source gives 1200 to 850 BCE; its first year is taken."},"end":{"periodo":"p0m63njf3rx","label":"Persian Period","authority":"The Levantine Ceramics Project, 2012","note":"The source gives 547 to 333 BCE; its first year is taken. The siege of Sardis is put into 547 or 546 BCE (English Wikipedia, “Siege of Sardis (547 BC)”, revision 1386101022)."}}},
   {"n":7,"id":"period/persian-rule","label":"Persian rule","long":"The level in which the Persian kings ruled this land through governors, the satraps.","start":-547,"end":-334,"src":{"start":{"periodo":"p0m63njf3rx","label":"Persian Period","authority":"The Levantine Ceramics Project, 2012","note":"The source gives 547 to 333 BCE; its first year is taken. The siege of Sardis is put into 547 or 546 BCE (English Wikipedia, “Siege of Sardis (547 BC)”, revision 1386101022)."},"end":{"wikidata":"Q192938","label":"Battle of the Granicus","note":"The battle was fought in May 334 BCE (English Wikipedia, “Battle of the Granicus”, revision 1387053445)."}}},
   {"n":8,"id":"period/hellenistic-kingdoms","label":"Hellenistic kingdoms","long":"The level in which kings who followed Alexander ruled, among them those of Pergamon, Pontus and Commagene.","start":-334,"end":-133,"src":{"start":{"wikidata":"Q192938","label":"Battle of the Granicus","note":"The battle was fought in May 334 BCE (English Wikipedia, “Battle of the Granicus”, revision 1387053445)."},"end":{"wikidata":"Q309804","label":"Attalus III","note":"He died in 133 BCE and left the kingdom of Pergamon to Rome (English Wikipedia, “Attalus III”, revision 1378197608)."}}},
   {"n":9,"id":"period/roman","label":"Roman","long":"The level in which this land was ruled from Rome, province by province.","start":-133,"end":330,"src":{"start":{"wikidata":"Q309804","label":"Attalus III","note":"He died in 133 BCE and left the kingdom of Pergamon to Rome (English Wikipedia, “Attalus III”, revision 1378197608)."},"end":{"wikidata":"Q16869","label":"Constantinople","note":"The city was dedicated on 11 May 330 (English Wikipedia, “Constantinople”, revision 1392112854)."}}}
   ```

   The four rows of the slice follow, unchanged but for `n`: `period/east-roman` gets 10, `period/seljuks-and-beyliks` 11, `period/ottoman` 12, `period/republic` 13. The last level keeps `"end":null`. **Levels overlap where history did** (330 to 1453, 1077 to 1466, 1299 to 1922): that is meant, and no year is moved to close or to open a gap. The Copper Age is a level of its own.
3. **The other keys of the file,** also final:
   - `first_sure_year` stays 1500, `first_dated_year` becomes -585: the first event of this land that a source dates to the day is the battle by the Halys that an eclipse ended, 28 May 585 BCE (English Wikipedia, “Eclipse of Thales”, revision 1378907867). A bare year before it prints with “c.”.
   - `first_days` {"1923":[10,29]}: the day of the Republic, as the note of the slice's row says.
   - `about`: say what these keys mean, from which source each comes, that the cut into thirteen levels is the museum's own, that levels overlap, and that the newest has the highest number.
   - `words`:

   ```json
   [["pala?eolithic|mesolithic","period/before-farming"],["neolithic","period/first-villages"],["chalcolithic","period/copper-age"],["early bronze|middle bronze|assyrian colony","period/early-and-middle-bronze-age"],["late bronze|hittite empire|mycenaean","period/late-bronze-age"],["phrygian|lydian|urartian|neo-hittite|syro-hittite|iron age","period/iron-age-kingdoms"],["achaemenid","period/persian-rule"],["hellenistic|seleucid|attalid","period/hellenistic-kingdoms"],["(?<!late )(?<!eastern )(?<!east )(?<!holy )roman(?!esque)","period/roman"],["byzantine|late roman|east(?:ern)? roman","period/east-roman"],["seljuk|seljuq|saljuq|beylik|karamanid|artuqid","period/seljuks-and-beyliks"],["ottoman","period/ottoman"],["republican turkey|republic of turkey","period/republic"]]
   ```
4. **The provinces.** Write `schema/admin.json`: `{"about":"…","unit_key":"unit","levels":[{"kind":"country","rank":5},{"kind":"province","rank":4,"words":["Province"]},{"kind":"district","rank":3,"words":["District"]}],"units":[…]}`; `about` names its source, the shapes of geoBoundaries of 2021 and the items of Wikidata. The keys are the codes that stand in the file of shapes. The 81 rows, letter by letter:

   ```json
   {"unit": "TR-01", "kind": "province", "name": "Adana Province", "item": "Q40549"},
   {"unit": "TR-02", "kind": "province", "name": "Adıyaman Province", "item": "Q43924"},
   {"unit": "TR-03", "kind": "province", "name": "Afyonkarahisar Province", "item": "Q45220"},
   {"unit": "TR-04", "kind": "province", "name": "Ağrı Province", "item": "Q80051"},
   {"unit": "TR-05", "kind": "province", "name": "Amasya Province", "item": "Q80036"},
   {"unit": "TR-06", "kind": "province", "name": "Ankara Province", "item": "Q2297724"},
   {"unit": "TR-07", "kind": "province", "name": "Antalya Province", "item": "Q40249"},
   {"unit": "TR-08", "kind": "province", "name": "Artvin Province", "item": "Q43745"},
   {"unit": "TR-09", "kind": "province", "name": "Aydın Province", "item": "Q79846"},
   {"unit": "TR-10", "kind": "province", "name": "Balıkesir Province", "item": "Q47117"},
   {"unit": "TR-11", "kind": "province", "name": "Bilecik Province", "item": "Q46763"},
   {"unit": "TR-12", "kind": "province", "name": "Bingöl Province", "item": "Q79760"},
   {"unit": "TR-13", "kind": "province", "name": "Bitlis Province", "item": "Q83239"},
   {"unit": "TR-14", "kind": "province", "name": "Bolu Province", "item": "Q82089"},
   {"unit": "TR-15", "kind": "province", "name": "Burdur Province", "item": "Q80088"},
   {"unit": "TR-16", "kind": "province", "name": "Bursa Province", "item": "Q43690"},
   {"unit": "TR-17", "kind": "province", "name": "Çanakkale Province", "item": "Q47813"},
   {"unit": "TR-18", "kind": "province", "name": "Çankırı Province", "item": "Q272662"},
   {"unit": "TR-19", "kind": "province", "name": "Çorum Province", "item": "Q272947"},
   {"unit": "TR-20", "kind": "province", "name": "Denizli Province", "item": "Q82096"},
   {"unit": "TR-21", "kind": "province", "name": "Diyarbakır Province", "item": "Q83081"},
   {"unit": "TR-22", "kind": "province", "name": "Edirne Province", "item": "Q83102"},
   {"unit": "TR-23", "kind": "province", "name": "Elazığ Province", "item": "Q483091"},
   {"unit": "TR-24", "kind": "province", "name": "Erzincan Province", "item": "Q483173"},
   {"unit": "TR-25", "kind": "province", "name": "Erzurum Province", "item": "Q376797"},
   {"unit": "TR-26", "kind": "province", "name": "Eskişehir Province", "item": "Q483053"},
   {"unit": "TR-27", "kind": "province", "name": "Gaziantep Province", "item": "Q483154"},
   {"unit": "TR-28", "kind": "province", "name": "Giresun Province", "item": "Q482779"},
   {"unit": "TR-29", "kind": "province", "name": "Gümüşhane Province", "item": "Q482788"},
   {"unit": "TR-30", "kind": "province", "name": "Hakkâri Province", "item": "Q93209"},
   {"unit": "TR-31", "kind": "province", "name": "Hatay Province", "item": "Q83274"},
   {"unit": "TR-32", "kind": "province", "name": "Isparta Province", "item": "Q268043"},
   {"unit": "TR-33", "kind": "province", "name": "Mersin Province", "item": "Q132637"},
   {"unit": "TR-34", "kind": "province", "name": "Istanbul Province", "item": "Q534799"},
   {"unit": "TR-35", "kind": "province", "name": "İzmir Province", "item": "Q344490"},
   {"unit": "TR-36", "kind": "province", "name": "Kars Province", "item": "Q83077"},
   {"unit": "TR-37", "kind": "province", "name": "Kastamonu Province", "item": "Q483191"},
   {"unit": "TR-38", "kind": "province", "name": "Kayseri Province", "item": "Q483472"},
   {"unit": "TR-39", "kind": "province", "name": "Kırklareli Province", "item": "Q131597"},
   {"unit": "TR-40", "kind": "province", "name": "Kırşehir Province", "item": "Q134187"},
   {"unit": "TR-41", "kind": "province", "name": "Kocaeli Province", "item": "Q83965"},
   {"unit": "TR-42", "kind": "province", "name": "Konya Province", "item": "Q81551"},
   {"unit": "TR-43", "kind": "province", "name": "Kütahya Province", "item": "Q126874"},
   {"unit": "TR-44", "kind": "province", "name": "Malatya Province", "item": "Q131384"},
   {"unit": "TR-45", "kind": "province", "name": "Manisa Province", "item": "Q130553"},
   {"unit": "TR-46", "kind": "province", "name": "Kahramanmaraş Province", "item": "Q482834"},
   {"unit": "TR-47", "kind": "province", "name": "Mardin Province", "item": "Q131293"},
   {"unit": "TR-48", "kind": "province", "name": "Muğla Province", "item": "Q123934"},
   {"unit": "TR-49", "kind": "province", "name": "Muş Province", "item": "Q131387"},
   {"unit": "TR-50", "kind": "province", "name": "Nevşehir Province", "item": "Q430693"},
   {"unit": "TR-51", "kind": "province", "name": "Niğde Province", "item": "Q155219"},
   {"unit": "TR-52", "kind": "province", "name": "Ordu Province", "item": "Q483180"},
   {"unit": "TR-53", "kind": "province", "name": "Rize Province", "item": "Q483481"},
   {"unit": "TR-54", "kind": "province", "name": "Sakarya Province", "item": "Q83069"},
   {"unit": "TR-55", "kind": "province", "name": "Samsun Province", "item": "Q483040"},
   {"unit": "TR-56", "kind": "province", "name": "Siirt Province", "item": "Q482825"},
   {"unit": "TR-57", "kind": "province", "name": "Sinop Province", "item": "Q134413"},
   {"unit": "TR-58", "kind": "province", "name": "Sivas Province", "item": "Q483100"},
   {"unit": "TR-59", "kind": "province", "name": "Tekirdağ Province", "item": "Q129387"},
   {"unit": "TR-60", "kind": "province", "name": "Tokat Province", "item": "Q483195"},
   {"unit": "TR-61", "kind": "province", "name": "Trabzon Province", "item": "Q388995"},
   {"unit": "TR-62", "kind": "province", "name": "Tunceli Province", "item": "Q620742"},
   {"unit": "TR-63", "kind": "province", "name": "Şanlıurfa Province", "item": "Q388469"},
   {"unit": "TR-64", "kind": "province", "name": "Uşak Province", "item": "Q483078"},
   {"unit": "TR-65", "kind": "province", "name": "Van Province", "item": "Q80550"},
   {"unit": "TR-66", "kind": "province", "name": "Yozgat Province", "item": "Q75445"},
   {"unit": "TR-67", "kind": "province", "name": "Zonguldak Province", "item": "Q219956"},
   {"unit": "TR-68", "kind": "province", "name": "Aksaray Province", "item": "Q83073"},
   {"unit": "TR-69", "kind": "province", "name": "Bayburt Province", "item": "Q483063"},
   {"unit": "TR-70", "kind": "province", "name": "Karaman Province", "item": "Q482975"},
   {"unit": "TR-71", "kind": "province", "name": "Kırıkkale Province", "item": "Q484392"},
   {"unit": "TR-72", "kind": "province", "name": "Batman Province", "item": "Q80370"},
   {"unit": "TR-73", "kind": "province", "name": "Şırnak Province", "item": "Q647378"},
   {"unit": "TR-74", "kind": "province", "name": "Bartın Province", "item": "Q83342"},
   {"unit": "TR-75", "kind": "province", "name": "Ardahan Province", "item": "Q79840"},
   {"unit": "TR-76", "kind": "province", "name": "Iğdır Province", "item": "Q125506"},
   {"unit": "TR-77", "kind": "province", "name": "Yalova Province", "item": "Q483083"},
   {"unit": "TR-78", "kind": "province", "name": "Karabük Province", "item": "Q483168"},
   {"unit": "TR-79", "kind": "province", "name": "Kilis Province", "item": "Q128978"},
   {"unit": "TR-80", "kind": "province", "name": "Osmaniye Province", "item": "Q281206"},
   {"unit": "TR-81", "kind": "province", "name": "Düzce Province", "item": "Q432391"}
   ```

   T-02 adds the key `record` to each row after its import.
5. **The regions.** In `schema/areas.json` each row gets its `units`; order, ids, labels and notes stay. The division is that of the congress of geographers of 1941 (English Wikipedia, “Geographical regions of Turkey”, revision 1367034865; “Provinces of Turkey”, revision 1393058969). A province belongs to one region whole, although the regions of 1941 cut through some of them: say that in `about`.

   | Region | Provinces | `units` |
   |---|---|---|
   | `area/marmara-region` | 11 | `["TR-10","TR-11","TR-16","TR-17","TR-22","TR-34","TR-39","TR-41","TR-54","TR-59","TR-77"]` |
   | `area/aegean-region` | 8 | `["TR-03","TR-09","TR-20","TR-35","TR-43","TR-45","TR-48","TR-64"]` |
   | `area/mediterranean-region` | 8 | `["TR-01","TR-07","TR-15","TR-31","TR-32","TR-46","TR-33","TR-80"]` |
   | `area/central-anatolia-region` | 13 | `["TR-68","TR-06","TR-18","TR-26","TR-70","TR-38","TR-71","TR-40","TR-42","TR-50","TR-51","TR-58","TR-66"]` |
   | `area/black-sea-region` | 18 | `["TR-05","TR-08","TR-74","TR-69","TR-14","TR-19","TR-81","TR-28","TR-29","TR-78","TR-37","TR-52","TR-53","TR-55","TR-57","TR-60","TR-61","TR-67"]` |
   | `area/eastern-anatolia-region` | 14 | `["TR-04","TR-75","TR-12","TR-13","TR-23","TR-24","TR-25","TR-30","TR-76","TR-36","TR-44","TR-49","TR-62","TR-65"]` |
   | `area/southeastern-anatolia-region` | 9 | `["TR-02","TR-72","TR-21","TR-27","TR-79","TR-47","TR-56","TR-63","TR-73"]` |
6. `schema/holders.json`: these 27 rows, and no other, letter by letter. The ids of the first fourteen are those of the engine's `contracts/objects.md`, section 5: the importer of T-05 stops when one is missing. A row without `url` has none because nobody has read the address; the pages of T-55b add it when they open it.

   ```json
   {"id":"holder/metropolitan-museum-of-art","label":"The Metropolitan Museum of Art","short":"The Met","city":"New York","country":"United States","url":"https://www.metmuseum.org/","wikidata":"Q160236","source":"source/met"},
   {"id":"holder/cleveland-museum-of-art","label":"The Cleveland Museum of Art","short":"Cleveland","city":"Cleveland","country":"United States","url":"https://www.clevelandart.org/","wikidata":"Q657415","source":"source/cleveland"},
   {"id":"holder/princeton-university-art-museum","label":"Princeton University Art Museum","short":"Princeton","city":"Princeton","country":"United States","url":"https://artmuseum.princeton.edu/","wikidata":"Q2603905","source":"source/princeton"},
   {"id":"holder/rijksmuseum","label":"Rijksmuseum","short":"Rijksmuseum","city":"Amsterdam","country":"Netherlands","url":"https://www.rijksmuseum.nl/","wikidata":"Q190804","source":"source/rijksmuseum"},
   {"id":"holder/muenzkabinett-berlin","label":"Münzkabinett, Staatliche Museen zu Berlin","short":"Münzkabinett Berlin","city":"Berlin","country":"Germany","url":"https://ikmk.smb.museum/","source":"source/berlin-muenzkabinett"},
   {"id":"holder/walters-art-museum","label":"The Walters Art Museum","short":"The Walters","city":"Baltimore","country":"United States","url":"https://thewalters.org/","wikidata":"Q210081","source":"source/walters"},
   {"id":"holder/art-institute-of-chicago","label":"Art Institute of Chicago","short":"Chicago","city":"Chicago","country":"United States","url":"https://www.artic.edu/","wikidata":"Q239303","source":"source/aic"},
   {"id":"holder/minneapolis-institute-of-art","label":"Minneapolis Institute of Art","short":"Minneapolis","city":"Minneapolis","country":"United States","url":"https://www.artsmia.org/","wikidata":"Q1700481","source":"source/mia"},
   {"id":"holder/national-gallery-of-art","label":"National Gallery of Art","short":"National Gallery, Washington","city":"Washington","country":"United States","url":"https://www.nga.gov/","wikidata":"Q214867","source":"source/nga"},
   {"id":"holder/national-museum-of-american-history","label":"National Museum of American History","short":"American History, Washington","city":"Washington","country":"United States","url":"https://americanhistory.si.edu/","wikidata":"Q148584","source":"source/smithsonian"},
   {"id":"holder/cooper-hewitt","label":"Cooper Hewitt, Smithsonian Design Museum","short":"Cooper Hewitt","city":"New York","country":"United States","url":"https://www.cooperhewitt.org/","wikidata":"Q1129820","source":"source/smithsonian"},
   {"id":"holder/smithsonian-american-art-museum","label":"Smithsonian American Art Museum","short":"American Art, Washington","city":"Washington","country":"United States","url":"https://americanart.si.edu/","wikidata":"Q1192305","source":"source/smithsonian"},
   {"id":"holder/national-museum-of-asian-art","label":"National Museum of Asian Art","short":"Asian Art, Washington","city":"Washington","country":"United States","url":"https://asia.si.edu/","wikidata":"Q105749808","source":"source/smithsonian"},
   {"id":"holder/wellcome-collection","label":"Wellcome Collection","short":"Wellcome","city":"London","country":"United Kingdom","url":"https://wellcomecollection.org/","wikidata":"Q7981191","source":"source/wellcome"},
   {"id":"holder/istanbul-archaeology-museums","label":"Istanbul Archaeology Museums","short":"Istanbul Archaeology","city":"Istanbul","country":"Turkey","wikidata":"Q636978","source":"source/wikidata"},
   {"id":"holder/museum-of-anatolian-civilizations","label":"Museum of Anatolian Civilizations","short":"Anatolian Civilizations, Ankara","city":"Ankara","country":"Turkey","wikidata":"Q754322","source":"source/wikidata"},
   {"id":"holder/ephesus-archaeological-museum","label":"Ephesus Archaeological Museum","short":"Ephesus Museum","city":"Selçuk","country":"Turkey","wikidata":"Q1346784","source":"source/wikidata"},
   {"id":"holder/antalya-museum","label":"Antalya Museum","short":"Antalya","city":"Antalya","country":"Turkey","wikidata":"Q843241","source":"source/wikidata"},
   {"id":"holder/zeugma-mosaic-museum","label":"Zeugma Mosaic Museum","short":"Zeugma, Gaziantep","city":"Gaziantep","country":"Turkey","wikidata":"Q196982","source":"source/wikidata"},
   {"id":"holder/hatay-archaeology-museum","label":"Hatay Archaeology Museum","short":"Hatay, Antakya","city":"Antakya","country":"Turkey","wikidata":"Q636888","source":"source/wikidata"},
   {"id":"holder/topkapi-palace-museum","label":"Topkapı Palace Museum","short":"Topkapı","city":"Istanbul","country":"Turkey","wikidata":"Q64682290","source":"source/wikidata"},
   {"id":"holder/turkish-and-islamic-arts-museum","label":"Turkish and Islamic Arts Museum","short":"Turkish and Islamic Arts, Istanbul","city":"Istanbul","country":"Turkey","wikidata":"Q525939","source":"source/wikidata"},
   {"id":"holder/usak-museum-of-archaeology","label":"Uşak Museum of Archaeology","short":"Uşak","city":"Uşak","country":"Turkey","wikidata":"Q7905542","source":"source/wikidata"},
   {"id":"holder/konya-archaeological-museum","label":"Konya Archaeological Museum","short":"Konya Archaeology","city":"Konya","country":"Turkey","wikidata":"Q20988472","source":"source/wikidata"},
   {"id":"holder/sakip-sabanci-museum","label":"Sakıp Sabancı Museum","short":"Sabancı, Istanbul","city":"Istanbul","country":"Turkey","wikidata":"Q3395851","source":"source/wikidata"},
   {"id":"holder/pera-museum","label":"Pera Museum","short":"Pera, Istanbul","city":"Istanbul","country":"Turkey","wikidata":"Q1662392","source":"source/wikidata"},
   {"id":"holder/bergama-museum","label":"Bergama Museum","short":"Bergama","city":"Bergama","country":"Turkey","wikidata":"Q6052546","source":"source/wikidata"}
   ```

   A museum that only a framed page names, such as the one that keeps the Pergamon Altar, gets its row from T-55b.
7. `schema/sources.json`: 50 rows: the 21 of the slice, unchanged, and these 29, letter by letter. `link-only` means that each file or set has a licence of its own, and that the record of the museum carries that one.

   ```json
   {"id":"source/mia","kind":"museum-collection","label":"Minneapolis Institute of Art: collection records","desc":"The open records of the collection of the Minneapolis Institute of Art","lic":"cc0","url":"https://collections.artsmia.org/","publisher":"Minneapolis Institute of Art","terms":"metadata CC0 1.0"},
   {"id":"source/nga","kind":"museum-collection","label":"National Gallery of Art: open data","desc":"The open records and pictures of the National Gallery of Art in Washington","lic":"cc0","url":"https://www.nga.gov/open-access-images.html","publisher":"National Gallery of Art","terms":"CC0 1.0"},
   {"id":"source/rijksmuseum","kind":"museum-collection","label":"Rijksmuseum: collection data","desc":"The open records of the collection of the Rijksmuseum; its pictures are not copied here","lic":"cc0","url":"https://data.rijksmuseum.nl/","publisher":"Rijksmuseum","terms":"metadata CC0 1.0"},
   {"id":"source/berlin-muenzkabinett","kind":"museum-collection","label":"Münzkabinett Berlin: interactive catalogue","desc":"The catalogue of the coins of the Staatliche Museen zu Berlin; its pictures carry the Public Domain Mark","lic":"cc-by-sa","url":"https://ikmk.smb.museum/","publisher":"Münzkabinett, Staatliche Museen zu Berlin","terms":"CC BY-SA 4.0"},
   {"id":"source/walters","kind":"museum-collection","label":"The Walters Art Museum: open data","desc":"The open records and pictures of the Walters Art Museum","lic":"cc0","url":"https://art.thewalters.org/","publisher":"The Walters Art Museum","terms":"CC0 1.0"},
   {"id":"source/aic","kind":"museum-collection","label":"Art Institute of Chicago: open data","desc":"The open records of the Art Institute of Chicago","lic":"cc0","url":"https://api.artic.edu/docs/","publisher":"Art Institute of Chicago","terms":"CC0 1.0"},
   {"id":"source/smithsonian","kind":"museum-collection","label":"Smithsonian Open Access","desc":"The open records of the museums of the Smithsonian Institution","lic":"cc0","url":"https://www.si.edu/openaccess","publisher":"Smithsonian Institution","terms":"CC0 1.0"},
   {"id":"source/wellcome","kind":"museum-collection","label":"Wellcome Collection: catalogue","desc":"The open records of the Wellcome Collection; each picture has a licence of its own","lic":"cc0","url":"https://wellcomecollection.org/collections","publisher":"Wellcome Collection","terms":"CC0 1.0 (catalogue data)"},
   {"id":"source/cleveland","kind":"museum-collection","label":"The Cleveland Museum of Art: open access","desc":"The open records and pictures of the Cleveland Museum of Art","lic":"cc0","url":"https://www.clevelandart.org/open-access","publisher":"The Cleveland Museum of Art","terms":"CC0 1.0"},
   {"id":"source/pleiades","kind":"gazetteer","label":"Pleiades","desc":"A gazetteer of ancient places, with their names and positions","lic":"cc-by","url":"https://atlantides.org/downloads/pleiades/json/","publisher":"Institute for the Study of the Ancient World","terms":"CC BY 3.0"},
   {"id":"source/al-thurayya","kind":"gazetteer","label":"al-Thurayya","desc":"A gazetteer of places of the early Islamic world, after the atlas of Georgette Cornu","lic":"cc-by","url":"https://althurayya.github.io/","publisher":"Masoumeh Seydi and Maxim Romanov","terms":"CC BY 4.0"},
   {"id":"source/itiner-e","kind":"dataset","label":"Itiner-e","desc":"A digital atlas of the roads of the Roman Empire","lic":"cc-by","url":"https://itiner-e.org/","publisher":"Itiner-e","terms":"CC BY 4.0"},
   {"id":"source/syriaca","kind":"reference","label":"Syriaca.org","desc":"Records of persons, places and works of Syriac history","lic":"cc-by","url":"https://syriaca.org/","publisher":"Syriaca.org","terms":"CC BY 3.0"},
   {"id":"source/wikimedia-commons","kind":"media-collection","label":"Wikimedia Commons","desc":"Pictures by many makers, each with a licence of its own","lic":"link-only","url":"https://commons.wikimedia.org/","publisher":"Wikimedia Foundation","terms":"each file has its own licence"},
   {"id":"source/gertrude-bell","kind":"archive","label":"Gertrude Bell Archive","desc":"Photographs that Gertrude Bell took on her journeys, with the captions of the archive","lic":"cc-by-sa","url":"https://gertrudebell.ncl.ac.uk/","publisher":"Newcastle University","terms":"CC BY-SA 4.0"},
   {"id":"source/nasa","kind":"media-collection","label":"NASA: images","desc":"Pictures of the Earth from space and from the air","lic":"us-gov","url":"https://images.nasa.gov/","publisher":"NASA","terms":"US government work: NASA material is not protected by copyright unless noted"},
   {"id":"source/copernicus-dem","kind":"dataset","label":"Copernicus DEM GLO-30","desc":"The heights of the land in squares of 30 metres","lic":"copernicus","url":"https://registry.opendata.aws/copernicus-dem/","publisher":"European Space Agency","terms":"Copernicus DEM GLO-30 licence"},
   {"id":"source/esa-worldcover","kind":"dataset","label":"ESA WorldCover 2021","desc":"What covers the land, in squares of 10 metres: fields, trees, steppe, water, houses","lic":"cc-by","url":"https://esa-worldcover.org/","publisher":"ESA WorldCover project","terms":"CC BY 4.0"},
   {"id":"source/openstreetmap","kind":"map","label":"OpenStreetMap","desc":"A map of the world that many people make together","lic":"odbl","url":"https://www.openstreetmap.org/copyright","publisher":"OpenStreetMap contributors","terms":"Open Database License 1.0"},
   {"id":"source/natural-earth","kind":"map","label":"Natural Earth","desc":"Coasts, rivers and lakes of the world, drawn for small maps","lic":"pd","url":"https://www.naturalearthdata.com/","publisher":"Natural Earth","terms":"in the public domain, by the statement of the makers"},
   {"id":"source/zenodo","kind":"archive","label":"Zenodo","desc":"An archive of research data; each set has a licence and a record of its own","lic":"link-only","url":"https://zenodo.org/","publisher":"CERN","terms":"each set has its own licence"},
   {"id":"source/islam-museum","kind":"reference","label":"islam.museum","desc":"The records of islam.museum that belong to this land","lic":"cc-by-sa","url":"https://islam.museum/","publisher":"islam.museum","terms":"CC BY-SA 4.0"},
   {"id":"source/wikipedia-en","kind":"encyclopedia","label":"Wikipedia, the English edition","desc":"Single articles, each named with its title and its revision where a text cites it","lic":"cc-by-sa","url":"https://en.wikipedia.org/","publisher":"Wikimedia Foundation","terms":"CC BY-SA 4.0"},
   {"id":"source/princeton","kind":"museum-collection","label":"Princeton University Art Museum: collection records","desc":"The open records and pictures of the Princeton University Art Museum","lic":"pd","url":"https://artmuseum.princeton.edu/","publisher":"Princeton University Art Museum","terms":"in the public domain, by the mark on each record that is copied"},
   {"id":"source/geoboundaries","kind":"dataset","label":"geoBoundaries: provinces of Turkey","desc":"The shapes of the 81 provinces as of 2021, drawn from OpenStreetMap","lic":"cc-by-sa","url":"https://www.geoboundaries.org/","publisher":"geoBoundaries","terms":"CC BY-SA 2.0"},
   {"id":"source/oracc","kind":"dataset","label":"Oracc: the electronic corpus of Urartian texts","desc":"Editions of the cuneiform texts of the kings of Urartu","lic":"cc-by-sa","url":"https://oracc.museum.upenn.edu/ecut/","publisher":"Oracc","terms":"CC BY-SA 3.0"},
   {"id":"source/periodo","kind":"dataset","label":"PeriodO","desc":"A gazetteer of the definitions that scholars give to periods of time, each with the book and the page that states it","lic":"cc0","url":"https://perio.do/","publisher":"PeriodO","terms":"CC0 1.0"},
   {"id":"source/edh","kind":"database","label":"Epigraphic Database Heidelberg","desc":"Records and readings of Latin and other inscriptions of the Roman provinces","lic":"cc-by-sa","url":"https://edh.ub.uni-heidelberg.de/","publisher":"Heidelberg Academy of Sciences and Humanities","terms":"CC BY-SA 4.0"},
   {"id":"source/iaph2007","kind":"database","label":"Inscriptions of Aphrodisias (2007)","desc":"An edition of the inscriptions found at Aphrodisias, by Joyce Reynolds, Charlotte Roueché and Gabriel Bodard","lic":"cc-by","url":"http://insaph.kcl.ac.uk/iaph2007/","publisher":"King's College London","terms":"CC BY 2.5"}
   ```

   `source/wikipedia-en` stands for every article: a citation names the title and the revision (“A text and its citations”), and nobody makes a second row for Wikipedia. Before you commit, compare `lic` and `terms` of each row with the first line of its source in the manifests: where the line says otherwise, the line is right, and the pull request names the change. Books and articles get their records from T-08.
8. **Two lists that the importers read.** `schema/states.json`: `{"about":"…","line":[],"dynasties":[],"eras":[],"others":[],"out":[]}` in the shape of the engine's `tools/ingest/lib/states.ts`, with the slice's two states in `line`: `["state/seljuks-of-rum","Q975405","Sultanate of Rum"]` and `["state/karamanids","Q1469100","Karamanids"]`; T-04 fills it. `schema/caution.json`: the slice's patterns would take persons and events out of the museum by a single word. This museum leaves nobody out by a word, so each is a pattern that matches nothing: `{"about":"This museum leaves no person and no event out by the words of a description. “(?!)” matches nothing.","keep":[],"person_desc":"(?!)","person_occupation":"(?!)","event_desc":"(?!)"}`.
9. **Closed hosts.** The founder decided on 27 December 2026 that `robots.txt` no longer closes a site to a visit in Chrome (“How a website is opened”). It still binds every script. So each reason in `schema/closed-sites.json` that rests on `robots.txt` gets the words “closed to every script by robots.txt; single pages may be read in Chrome”, the day of the change, and `"programs"` as its fourth element. These are six rows: `www.italaw.com`, `islamansiklopedisi.org.tr`, `pleiades.stoa.org`, `whc.unesco.org`, `ozguryayinlari.com`, `en.kms.org.gr`; for example `["whc.unesco.org","closed to every script by robots.txt; single pages may be read in Chrome","2026-12-27","programs"]`. `www.mfa.gr`, which answers no automated reader, keeps its three elements and its reason. **A source from a page of such a host** says itself that it was read in Chrome: `"read":"chrome","read_on":"<the day on which it was read>"` in its row of `schema/sources.json`, and only when it really was. The row `source/pleiades` of step 7 needs neither: its address is the folder of open data at `atlantides.org` from which the ground work took the files, by the lines of the manifest, and no page of `pleiades.stoa.org` was read. Three rows are added, each with three elements and the day 2026-12-27: `medyascope.tv` and `casebook.icrc.org` (“a bot check stands before the pages”) and `escholarship.org` (“the site refuses the page, 403”). **`journals.openedition.org` gets no row,** although a bot check stands before its pages too: five sources of the page of 1923 are articles from it, whose saved copies stand in `ingest/own-manifest.jsonl`, and a row would make the check `closed` refuse them. No new page of it is opened (“Where an open source is looked for”), nobody passes its bot check, and a new source is taken from the publisher's own page or from a repository: the answer of the lead stands in `docs/work-orders/QUESTIONS.md`. `about` says the same in one sentence. If the check `closed` then stops at a source of the slice, stop and ask: nobody takes a row away to please it.
10. **Two small repairs of the theme.**
   - Add `"page.unwritten": "Its page is not written yet."` to `site/strings/en.json`, and print it in `site/theme/lists.ts` behind the name of each row of the class `group` that has no page, as `<p class="row-says">`, in every list that `listPages` makes. T-30a and T-30b check it at `/list/group/`. Look at it once in a build with one made-up `group` that is taken out again.
   - A tension card is drawn today only by `framedParts` in `site/theme/quiet.ts`, so it appears on framed pages alone. The card on the names of Istanbul (T-20) stands on a place without a frame. Take the part of `framedParts` that reads and draws the cards out into a function of its own, `cardsOf(store, v, notes)`, let `framedParts` call it, and let `placePage` in `site/theme/place.ts` print its result behind the account when the place has no frame. The pages of the slice stay the same, byte for byte: compare `dist/` before and after.
11. Send one message to `ground-work` (“Ask the ground work”) with the list “What the orders need and the harvest lacks” of this folder's README.
12. Run the step `base` and then the list of the slice: `node .engine/bin/museum.ts ingest --plan`, then `node .engine/bin/museum.ts ingest --on <today>`; then the end of “Run an import”, `npm run check`, `npm run build`, `node .engine/bin/museum.ts addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year is written without its source in `src`.
- The label of a level is that of the concept, letter by letter.
- The text of each level and its records belong to T-10 to T-19c, the text of each region to T-20 to T-26. Until then a level page says of each region without a record “nothing is recorded in this region for this level”.
- No level and no region is called a centre, an edge or a frontier.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source that you open states another year than the `note` that names it: write both into the question, and leave the year of this order;
- `npm run engine` stops;
- a printed row of a holder or a source is refused by the step `base`: give the row and the words of the step.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py base` | 13 levels in order, the last without an end; 7 regions that hold the 81 provinces, each once; at least 27 holders and 50 sources, and the `source` of each holder has its row; three patterns that match nothing; every line of `ingest/own-manifest.jsonl` has its file with the same `sha256` |
| `wc -l data/period/schema-00.jsonl data/area/schema-00.jsonl data/holder/schema-00.jsonl data/source/schema-00.jsonl` | 13, 7, 27 and 50 lines |
| `grep -c "Its page is not written yet" site/strings/en.json` and `grep -c page.unwritten site/theme/lists.ts` | 1 and 1 |
| `grep -c cardsOf site/theme/quiet.ts` and `grep -c cardsOf site/theme/place.ts` | 2 or more, and 2 |
| `ls -d dist/level/*/ | wc -l`, after the build | 13 |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: the text of the message to `ground-work`; each row whose licence the manifest corrected; the comparison of `dist/` for the change of the cards.
