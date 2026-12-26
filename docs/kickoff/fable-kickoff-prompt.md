# Build turkey.islam.museum

### Why this museum exists

The founder of islam.museum is commissioning a third sister museum, **turkey.islam.museum**. It is a free, open,
all-digital museum of the whole history of today's Turkey, Anatolia and Eastern Thrace, from Göbekli Tepe to today. It
is for everyone who wants to know this land: a child, a student, a teacher, a scholar, a visitor planning a journey, the
Turks of the diaspora, the descendants of every community that lived here, and every person in Turkey who wants to find
their own city, town, village or valley and its past.

No digital museum does this today. `docs/kickoff/digital-turkey-museums-survey.md` shows why: the land's objects are
held in dozens of museums in Turkey and abroad, most collections online are all rights reserved, and most digital
projects stop at one site, one empire, one community or one period. This museum brings them together, cited and open.

The first sister museum, **egypt.islam.museum**, went live on 25 December 2026. One session built it from a prompt like
this one and from the same kind of groundwork, in about 29 hours. The second, **morocco.islam.museum**, was prepared the
same way and handed to a build session after Egypt. Both repositories, their engineering documents and their lessons
are yours to learn from and to reuse (section 5a). Egypt also left gaps, and this museum must close them (section 2a).
The goal of this run is to get Turkey right the first time: start from what Egypt and Morocco proved, and avoid what
they had to redo.

Nobody will be at the Mac during most of the run. The founder reads what you write in this conversation, the live
progress board and the build journal (section 7).

### 1. Your freedom and your ownership

You are the architect, designer and builder of turkey.islam.museum. **You are the owner and long-term maintainer of
this codebase, and its design is up to you.**

Design something magnificent and new. Do not make a copy of egypt.islam.museum or morocco.islam.museum with other
colours. Invent the visitor experience:
- how a visitor enters;
- how they travel through twelve thousand years, and through a dozen states that ruled the same ground, without
  getting lost;
- how the land carries the story: the Anatolian plateau, the Taurus and the Pontic mountains, the Bosphorus and the
  straits, the Black Sea, the Aegean and the Mediterranean, the Euphrates and the Tigris, the roads and their
  caravanserais;
- how a city layered like Istanbul, a Hittite capital, a Byzantine church, a Seljuk caravanserai, a külliye, a tekke and
  a bazaar become ways into history;
- how Turkish in two alphabets (Arabic script before 1928, Latin after), Greek, Armenian, Syriac and the ancient
  Anatolian scripts live on a page without clutter;
- how objects held in museums all over the world come home to the places and people they came from;
- how each kind of visitor finds their way.

Use these as evidence and inspiration, not as templates:
- `docs/kickoff/islam-museum-survey.md`: what islam.museum is and what to reuse;
- `docs/kickoff/digital-turkey-museums-survey.md`: the digital museums and collections of Turkey's history, their gaps,
  and the record models worth learning from;
- `docs/kickoff/concepts-chatgpt/concepts.md`: six concepts by ChatGPT ("Meanwhile", "Change Here", "Which Sea?", "The
  Unpaid Bill", "The Other Edition" and a sixth), with a comparison, ChatGPT's pick and twelve hard questions with its
  suggested answers. The founder has no preferred direction among them: the design is yours;
- egypt.islam.museum itself, live, morocco.islam.museum if it is live when you start, and both repositories (section
  5a).

Where the code of egypt.islam.museum, morocco.islam.museum or islam.museum serves your design, reuse it. The engine
below the design (build, publish, Worker, graph service, checks) should be Egypt's, adapted, because it is proved in
production; if Morocco's build has improved it, start from Morocco's (section 5a).

### 2. Scope: the entire story of Turkey

Everything about today's Turkey: all its provinces, districts, cities, towns and villages, and all its history from the
first people until now. Ottoman lands outside today's Turkey (the Balkans, the Arab provinces, North Africa) appear
only where the story passes through them; egypt.islam.museum and morocco.islam.museum tell their own countries, so link
to them rather than retelling them.

- **Every place.** All 81 provinces and 973 districts, every city, town and village. A visitor from any village in
  Turkey should find it: its name in Turkish and English, its earlier names (Greek, Armenian, Kurdish, Ottoman, Latin)
  where the sources give them, where it is, what it belonged to in each period, and the history, monuments, people and
  objects that belong to it. `index/gazetteer/` is built from Wikidata (GeoNames' and Geofabrik's download hosts refuse
  robots, so neither was fetched); join the provinces and districts from the geoBoundaries files in
  `places/admin-divisions/`. The ancient and medieval layers come from Pleiades, al-Thurayya, the Ancient World Mapping
  Center and Itiner-e.
- **Every period, each given its full weight:**
  - the Palaeolithic caves, and the Neolithic: Göbekli Tepe, Karahan Tepe, Çayönü, Nevalı Çori, Çatalhöyük, Hacılar;
  - the Chalcolithic and Early Bronze Age: Troy, Alacahöyük, Arslantepe; the Assyrian merchants at Kültepe-Kanesh;
  - the Hattians and the Hittites (Hattusa, Yazılıkaya), Kizzuwatna, Arzawa, the Luwians, the Bronze Age collapse;
  - the Iron Age: the Neo-Hittite states, Urartu, Phrygia and Gordion, Lydia and Sardis, Lycia, Caria, the Ionian
    cities;
  - the Achaemenids, Alexander, and the Hellenistic kingdoms: Pergamon, Bithynia, Pontus, Cappadocia, Commagene,
    Galatia;
  - Roman Asia Minor, early Christianity, the councils of Nicaea and Chalcedon;
  - Constantinople and the Byzantine Empire, from Constantine to 1453; the Empire of Trebizond;
  - the Arab-Byzantine frontier; the Armenian kingdoms (Ani, Vaspurakan, Cilicia); the Syriac Christians of Tur
    Abdin; the Georgians of the north-east;
  - Manzikert (1071), the Seljuks of Rum, the Danishmendids, Artuqids, Saltukids and Mengujekids; the Crusades across
    Anatolia; Rumi and Konya; the Mongols and the Ilkhanids; the beyliks;
  - the Ottoman Empire, from Söğüt and Bursa to 1453, the classical age of Süleyman and Sinan, the seventeenth and
    eighteenth centuries, the Tanzimat, the constitution of 1876, Abdülhamid II, 1908 and the First World War;
  - the War of Independence, the Treaty of Lausanne, the Republic and its reforms, and Turkey since 1923, to today.
- **Every people and faith that made this land:** Turks, Kurds, Greeks, Armenians, Assyrians and Syriac Christians,
  Jews (Romaniote and Sephardic), Laz, Circassians, Arabs, Georgians, Roma; Sunni Muslims and their orders, Alevis and
  Bektashis, the Orthodox and the other churches. Each is a full strand, not a sidebar.
- **Every subject:** places, monuments, objects, events, people, languages and scripts, rulers, states and dynasties,
  wars, land and water, trade, daily life, work, science, law, literature, art, architecture, music, crafts, food,
  Sufi orders and saints, living culture, and feature exhibits on unique topics.

**Language (founder, 26 December 2026).** The first version is in **English only**, as Egypt's and Morocco's were:
pages, interface, labels, alt text and legal pages. Turkish names keep their letters (ç, ğ, ı, İ, ö, ş, ü), and Ottoman
Turkish, Arabic, Greek and Armenian forms appear inside the English where they belong, with a transliteration. Keep the
code able to take more languages later, Turkish first, but build none now. Sources in Turkish, Ottoman Turkish and the
other languages are read and cited; the prose is English.

**Contested history (founder, 26 December 2026).** Tell the painful chapters in full: the deportations and massacres of
the Armenians in 1915 and the long debate over their recognition, the Assyrians and the Pontic Greeks, the Greek-Turkish
population exchange of 1923, the Kurdish question (the Sheikh Said rebellion, Dersim 1937-38, the conflict since 1984),
the Istanbul pogrom of 1955, Cyprus 1974 and the coups. Show **labelled perspectives**: the scholarly literature as
such, the official Turkish position as such, and the communities' own accounts, each dated and sourced, with no verdict
in the museum's voice. Describe what happened, with numbers and their sources; attribute every judgement. ChatGPT's
advice is among its hard questions in `docs/kickoff/concepts-chatgpt/concepts.md`.

All the founder's decisions are in `docs/kickoff/founder-decisions.md`. Read it before you plan.

#### 2a. What egypt.islam.museum left undone, and what this museum must do better

Two audits of the Egypt museum are in `docs/kickoff/egypt-lessons/` (`groundwork-usage-audit.md` and
`live-site-audit.md`). Read both before you plan. In short:
- **Thin pages.** Egypt has 140,967 pages and no broken links, but only about 1% of object pages and 12% of person
  pages carry prose, and 88% of person pages have neither prose nor a picture. A page with a title and a Wikidata
  sentence is not an exhibit.
- **Balance.** Egypt has 14,444 New Kingdom records and 149 for the Arab conquest. Turkey's Wikidata is weighted the
  same way towards the modern state and the Ottoman nineteenth century: give the Hittites, Byzantium and the Seljuks
  their full weight.
- **Errors that checks should have caught:** many places sharing one point; slugs that repeat a word
  (`champollion-street-street`) or carry a Wikidata number; a state named "Dynasty 00"; raw Wikidata descriptions used
  as the opening line of a page.
- **Groundwork left unused, and books left unread.** About a third of Egypt's folders were never read by any ingest
  tool. 381 of 428 book folders had no text in the index, because nobody OCR'd them in time. For Turkey, the
  Arabic-script books (Ottoman Turkish, Arabic, Persian) are OCR'd with Apple Vision and loaded into the page index
  (sections 3b and 3c); the queue is long, so plan around it.
- **Harvests that had to be redone.** Egypt's Met and Cleveland harvests took only one department; the Art Institute
  stopped at its API's ceiling of 1,000 results; the Smithsonian "images" were refusal pages. Turkey's harvests were
  made by place, and image files were checked to be real images. Check again what you rely on.
- **Usage limit.** Fable reached its usage limit after 8.7 hours of the Egypt run, and the founder switched the session
  to another model. Keep your plan, progress and decisions in files at all times (section 8), so any model can
  continue from them.
- **Memory.** The Mac had a kernel panic at the end of the Egypt run, very likely from memory pressure. Keep to the
  memory budget in section 3b.

**What "done" means for this museum.** Before you build, write your acceptance targets down in
`docs/engineering/plan.md`, and turn each one into a check that runs on every set (Egypt's lesson
`write-the-check-the-doc-promises.md`). Choose the numbers yourself. At the least, the targets cover:
- every item of `index/must-not-miss/` has a record, or a written reason why not;
- every province and district has a page with its names, its place on the map and its history in each period;
- the prose and picture coverage of each class and each period, measured and published on the method page;
- no period and no community falls below the weight you set for it;
- the error classes above are zero.

### 3. Your working ground, your tools and your material

#### 3a. The LaCie is your working ground

Work on the LaCie drive, at `/Volumes/LaCie/turkey-museum-raw/`. It is this museum's repository and its store of
material in one folder, with about 3.8 TB free on 26 December 2026. Start with `START-HERE.md`, `GROUNDWORK.md`,
`groundwork-summary.json` and `sources-raw/decisions.md`. Keep everything you make or download on the LaCie, not on the
Mac's internal disk, except caches that tools put there themselves.

The LaCie is formatted exFAT, and that has three consequences:
- exFAT has **no symbolic links**, and it stores many small files slowly. `node_modules`, build output and anything
  else that needs symlinks or holds thousands of small files will fail or crawl there. Make an APFS disk image on the
  LaCie for them (`hdiutil create -size 300g -type SPARSEBUNDLE -fs APFS -volname turkey-build
  /Volumes/LaCie/turkey-build.sparsebundle`, then `hdiutil attach` it), and keep a clone of the repository there for
  all repository work (Egypt's lesson `work-in-the-build-image.md`). The exFAT folder stays the store of harvested
  material. Do not mount or write to `egypt-build.sparsebundle` or `morocco-build.sparsebundle`: they belong to the
  other museums.
- macOS writes `._*` files beside every file it touches on exFAT. They are not ours: never commit them, and delete them
  from `.git` if they appear there (they break git packs).
- Unpack any archive inside the APFS image, not on the exFAT folder itself.

The Morocco museum's working folder, `/Volumes/LaCie/morocco-museum-raw/`, is on the same drive. Read from it if it
helps; never write to it. Its jobs may still be running (below).

#### 3b. Your tools and your budget

- **Memory and load budget.** The Mac has 128 GB of memory. Jobs started during the groundwork may still be running
  when you begin: downloaders, and OCR workers of this museum or of Morocco's (their logs are in each folder's `logs/`).
  Leave them to finish; you may restart one of this museum's after it ends, because every script is resumable. Count
  all of them in your load. Run at most four heavy processes of your own at once (builds, OCR workers, image
  processing, large downloads), and never more than two Apple Vision OCR workers on the machine, whichever museum they
  serve. Watch `memory_pressure` and `sysctl vm.swapusage`, and slow down when free swap falls below 1 GB. Egypt put
  its build output on a RAM disk (`build-output-on-a-ram-disk.md`) and then had a kernel panic from memory: prefer the
  APFS image, and use a RAM disk only for small, measured outputs.
- **The Mac's browsers.** You can use a browser on this Mac: Claude in Chrome (the founder's own Chrome, with his
  sign-ins) and the built-in browser pane of the Claude app. Use them to read sources, search catalogues, look at museum
  collections, check how other sites solve a problem, and test the museum on localhost and, once it is live, at
  turkey.islam.museum. Open your own tabs and close them when you are done; leave the founder's tabs alone. A sign-in
  that a site needs is the founder's to give. Do not sign out of an account, change account settings, solve a CAPTCHA
  or get around a bot check.
- **Apple Vision for anything that needs reading.** Use Apple's Vision text recognition (through `ocrmac`) for scanned
  books, page images, map labels and captions, in Arabic script (Ottoman Turkish, Arabic, Persian), Turkish, English,
  French, German and the other languages it reads. The tool is islam.museum's
  `/Users/ahmedabdelaal/islam-museum/scripts/harvest/library/ocr_book.py`. `scripts/ocr_queue2.sh` (two workers,
  `logs/ocr-worker-1.log` and `-2.log`) runs it pass after pass: each pass rebuilds `ocr/queue2.tsv` with
  `scripts/ocr_queue_build.py turkey`, with a lock folder per book, and a worker stops after a pass with nothing to do.
  `sources-raw/turkey-ocr-needed.txt` lists what needs it: the Arabic-script Internet Archive books (their text layer
  turns Arabic script into noise) and every ACO volume. Turkey's two workers were queued to start by themselves when
  Morocco's two ended (`logs/run-ocr-after-morocco.sh`, `logs/ocr-after-morocco.log`); check whether they are
  running. Restart them the same way if they have stopped and books remain:
  `cd /Volumes/LaCie/turkey-museum-raw; for i in 1 2; do COUNTRY=turkey nohup scripts/ocr_queue2.sh $i >/dev/null 2>&1
  & done`, only while no other OCR workers run. `scripts/index_ocr.py turkey` loads
  `ocr/*/pages.json` into `index/books.sqlite` (engine `apple-vision`); run it again after each batch. For a book that
  has both, search the Vision volume, not the IA one. Read a page against its scan before you quote it
  (`read-the-text-layer-before-you-index-it.md`). Ottoman Turkish in Arabic script is harder for Vision than Arabic:
  measure its quality on a sample before you rely on it, and record what you find.
- **Download, harvest, mine and ingest from anywhere.** You may download anything the museum needs, from any website,
  archive, library, museum collection, API, dataset or book, and harvest, mine and ingest it as you judge best. Read
  anything, copyrighted or not, and rewrite what you learn in the museum's own words with a citation. What you copy into
  the museum, as text, images, sound or data, must carry a licence that allows reuse (section 4); `read-only` and
  `link-only` material is cited or linked, never copied. Keep the harvest etiquette of this groundwork: read
  `robots.txt` first, on download hosts too, and respect it and its crawl delays (GeoNames' dump host and Geofabrik's
  `.osm.pbf` files refuse robots, so neither was fetched; do not fetch them); identify the client as
  `islam.museum research (https://islam.museum)`; prefer an API or a bulk dump to scraping; do not get around a login,
  paywall or bot check; stop when a site says no. Where a site's `robots.txt` disallows ClaudeBot by name (the
  American Numismatic Society, the British Museum, the Louvre), or disallows every agent (the Smithsonian's image host
  `ids.si.edu`), do not harvest it under another name: cite it by link, and never use `_withdrawn/`. Record every file you keep in the manifest through
  `scripts/common.py`, as the existing scripts do: a tool that runs beside others sets `HARVEST_MANIFEST=<name>` and
  writes `manifests/harvest_manifest-<name>.jsonl`, and every reader loads all of them (`manifest_files()`).
- **The downloaders already written** (`scripts/`). Each takes the country, or a list name such as `turkey-r2`, as its
  argument, and reads `scripts/countries/<name>*.json`. The root is `MUSEUM_RAW`, then `EGYPT_RAW`, then the folder
  above `scripts/`. Set `MUSEUM_RAW=/Volumes/LaCie/turkey-museum-raw` in the same command that starts a writing tool
  (Egypt's lesson `a-default-path-can-be-another-drive.md`): Morocco's folder is on the same drive. Reuse and extend
  them rather than writing new ones.
- **No originals in git.** The founder's rule: books, PDFs, OCR text, page images, scans, dumps and other original
  files stay on the LaCie or the Mac. They are never committed. Media reach the site through R2.

#### 3c. The material already gathered

Read `groundwork-summary.json` for the real counts. It was written at the freeze on 26 December 2026: 34,753 manifest
lines, every one with a licence class in `manifests/harvest_manifest.classified.jsonl`. Several jobs were still
running when this prompt was finished, and all are resumable: `START-HERE.md` lists them with their logs and resume
commands. The folders will hold more than the figures here. `GROUNDWORK.md` describes every folder.

- **The entity backbone.** `index/wikidata/compact.jsonl.gz`: 307,989 Wikidata items about Turkey and its historical
  states, one line each, with labels in 26 languages (English 272,649, Turkish 243,825, Arabic 24,053, Armenian
  21,839, Persian 18,045, Greek 17,391, Kurdish 11,405, Zazaki 7,049, Ottoman Turkish 360), statements with their
  start and end dates, dates with precision and calendar, coordinates, external ids and sitelinks. It is larger than
  the AuraDB Free tier can hold (section 6).
- **Must-not-miss lists.** `index/must-not-miss/`, filtered to the land (what lies in, comes from or ruled today's
  Turkey): 228 states and dynasties, rulers for 86 of them (10,351 rows), and the top 1,500 people, 1,000 places, 800
  buildings and sites, 800 events and 500 works. They are ranked by Wikidata sitelinks, which favour the famous and
  the modern: they are a floor, not the shape of the museum. A place counts as Turkey's by today's country or its
  point, so a few Ottoman-era cities outside today's borders (Damascus, Aleppo) are on the list through their
  provinces: judge them yourself.
- **Places.** `index/gazetteer/`: 52,796 places of Turkey from Wikidata (52,011 with a Turkish name), 45,761 with
  coordinates (counts in `index/gazetteer/turkey-summary.json`); geoBoundaries provinces and districts, Pleiades, the
  Ancient World Mapping Center, al-Thurayya, Natural Earth, Syriaca.org and the Kabadayı Ottoman gazetteer (16,296
  places) in `places/` and `datasets/`; Copernicus 30 m elevation (143 tiles), ESA WorldCover land cover, the daily
  weather of 59 NOAA stations, 182 Perry-Castañeda maps and 13 ICGC maps; the PeriodO periods.
- **Books.** About 79 GB in `books-public-domain/`: all 402 volumes of NYU's Arabic Collections Online selected for
  Anatolia, the Ottomans, the Seljuks and their neighbours (`aco/_selection.jsonl` says why each was chosen), and the
  Internet Archive items of `scripts/countries/turkey-books.json` (500) and `turkey-r2-books.json` (79): Ottoman
  chronicles and salnames, travellers, Byzantine, Armenian, Greek and Jewish studies, the early Republic. Ottoman
  Turkish is the largest language (207 of the first 500). `index/books.sqlite` is searchable page by page (FTS5); it
  held 84 books and 48,322 pages at the freeze and grows as `scripts/index_ia_books.py turkey` and
  `scripts/index_ocr.py turkey` run. The Arabic-script books need Apple Vision OCR first (section 3b;
  `sources-raw/turkey-ocr-needed.txt`), and their OCR had not started at the freeze: plan for it. 169 books of the
  Egypt library index are relevant to Turkey (`index/egypt-books-turkey-relevant.json`): read them in place, in the
  Egypt index.
- **Objects, coins and pictures.** The Met (2,429 objects with CC0 images, harvested by place; 3,249 false matches
  withdrawn, such as the bird, Turkey red and "à la turque"), Cleveland (1,384), the Smithsonian (8,145 records, no images: `ids.si.edu`
  disallows every agent but named search engines, so the 350 images first taken were withdrawn), the Rijksmuseum (1,585
  records), Princeton (1,275 records, 271 images), Berlin's coin cabinet (about 500 images), the Wellcome Collection (330 images), the
  National Gallery of Art, the Walters, the Art Institute of Chicago, Penn Museum and Minneapolis (metadata), in
  `met-open-access/`, `cleveland-open-access/`, `museums/` and `images/`; the Wikimedia Commons sets of cities,
  monuments, decades and the Istanbul photographers (Abdullah Frères, Sébah & Joaillier, Berggren) in
  `images/commons/` (187 sets planned, a few done at the freeze, still downloading), each image with a JSON of its licence, author and description; Gertrude Bell's 1909 Turkey album;
  US government and ESA pictures. Report with every refusal: `sources-raw/turkey-open-museums-report.md`.
- **Inscriptions, languages, research data and articles.** 1,323 Latin inscriptions (EDH), the Inscriptions of
  Aphrodisias, the Urartian corpus (Oracc eCUT), 2,359 Roman road segments (Itiner-e); language data for 67 languages
  (CLDF) and five Universal Dependencies treebanks, two of them Ottoman Turkish; Zenodo, Mendeley and Hugging Face
  datasets (the North Anatolian Fault, the 2023 earthquakes, Çatalhöyük, migration); 36 open-access articles; four
  Ottoman Jewish works (Sefaria). Report: `sources-raw/turkey-data-maps-report.md`.
- **Modern Turkey.** The constitutions of 1876, 1921, 1924, 1961 and 1982; founding laws; the Treaty of Lausanne;
  Resmî Gazete issues and TBMM pages; the minutes of the first Grand National Assembly and the Ottoman Chamber of
  Deputies (Ottoman script, on the OCR list); Wikisource texts (Nutuk); 129 volumes of the Foreign Relations of the
  United States; the USGS records of the 1999 and 2023 earthquakes; the World Bank indicators. In `modern/`,
  `official/` and `texts/`.
- **islam.museum's own records.** `existing-museum/turkey-records.jsonl`: 9,083 records that touch Turkey, 1,957
  about Turkey itself. Link to them; do not duplicate them.
- **Web sources.** `catalogue/web-sources.jsonl`: 304 sources found by ChatGPT and Gemini, and the decision for each
  in `sources-raw/turkey-sources-resolution.jsonl` (already covered 78, harvested 99, read-and-cite 80, link-only 19,
  rejected 28). Twelve read-and-cite rows are marked `next_harvest`: their licence and `robots.txt` allow a harvest
  that no script does yet (the Hittite text portals at hethport.net, Livius, Corpus Nummorum and others). Sources on
  contested history carry a `side` field.

Licences: each manifest line has a `license_class`: `pd`, `cc0`, `cc-by`, `cc-by-sa`, `pdm`, `us-gov`, `official`
(Turkish official texts, which Law 5846 article 31 leaves outside protection), `odbl` (the
AWMC), `ofl`, `unicode`, `read-only` (read and cite, never republish), `nkcr` (Commons files whose only statement is
"No restrictions": shown only if the founder allows) and `withdrawn` (false matches, files deleted).
`manifests/harvest_manifest.classified.jsonl` is every manifest with every line classified; use it.

If the material is missing something the museum needs, harvest it yourself (3b). Most Turkish museum and archive
sites are all rights reserved: cite them by link, and look for the same objects in the open collections abroad.

#### 3d. The research already done

All of it is yours to read and build on:
- **About the Egypt museum** (`docs/kickoff/egypt-lessons/`): the two audits, Egypt's engineering lessons
  (`engineering-lessons/`), its hosting and deploy document and what changed after its launch.
- **About the Morocco groundwork** (`docs/kickoff/morocco-lessons/groundwork-log-morocco.md`): how its material was
  gathered and what went wrong. Read Morocco's repository `amado2k5/morocco-museum` too, above all its
  `docs/engineering/` if its build session has written them by the time you start.
- **About islam.museum** (`docs/kickoff/islam-museum-survey.md`) and its records on Turkey (section 3c).
- **About the digital museums of Turkey** (`docs/kickoff/digital-turkey-museums-survey.md`).
- **Source research with Gemini and ChatGPT** (`sources-raw/`, `catalogue/web-sources.jsonl` and
  `sources-raw/turkey-sources-resolution.md`), and the decision record of the groundwork (`sources-raw/decisions.md`):
  what was taken, what was left, and why.
- **The groundwork log** (`docs/groundwork-log.md`): every step of this groundwork, in order, with what went wrong.
- **Concepts** (`docs/kickoff/concepts-chatgpt/`).

### 4. The rules that carry over from islam.museum

These bind this museum. Each has a reason; keep to the reason as well as the words.

- **Sources.** Every fact cites a source, and one source is enough. Never invent a date, quote, page number or
  citation: a museum that invents is worse than none. Take every identifier (a Wikidata id, a page number, an
  accession number) from a tool, and check the label that comes back. Record provenance on everything a model writes.
- **Licences.** Copy only material whose licence allows reuse: public domain, CC0, CC BY, CC BY-SA, government works
  and Turkish official texts (Law 5846 on Intellectual and Artistic Works, article 31, leaves laws, regulations, court
  decisions and official notices outside protection). Third-party material keeps its licence and its credit. The
  reason: the museum is open, and everything in it must be lawful to share.
- **Qur'an text** is shown only from a frozen source, never typed, completed or corrected. Honorifics are not typed; the
  interface renders them. Inscriptions in mosques and on objects are described and transliterated from a cited
  source; a Qur'anic inscription is identified by sura and verse and shown from the frozen text.
- **No figurative depictions of prophets or Companions,** historical art included. This land's art makes the rule
  matter more than in Egypt or Morocco: Byzantine mosaics, icons and manuscripts show Jesus, John the Baptist, Moses,
  David, Abraham and other prophets of the Bible and the Qur'an (Hagia Sophia, the Chora, Cappadocia's rock-cut
  churches); Ottoman manuscripts such as the Siyer-i Nebi show the Prophet Muhammad, veiled or not, and his Companions;
  Alevi and Bektashi images show 'Ali and his family. Egypt's decisions D72, D74 and D142 are the model: such an object
  or building keeps its record and its text, and the picture is never shown, by any road. Show the building, its
  architecture and the parts of a work without such a figure. When in doubt, the classifier flags. Build the check
  from both sides (Egypt's lesson `a-safeguard-needs-its-own-check.md`).
- **AI illustrations are allowed, labelled.** Use them for reconstructions and scenes where no open image exists. Each
  is labelled as the model's imagining. No AI portrait of a real person or of a prophet.
- **Human remains with care.** Show burials and remains (the Neolithic burials of Çatalhöyük and Çayönü, the royal
  tombs, the earthquake records) only where the exhibit needs them, behind a notice and a blurred preview that the
  visitor chooses to open, with respectful captions. Photographs of victims of massacres, wars and earthquakes are
  shown only where the exhibit needs them, behind the same notice; never as decoration.
- **Editorial frame.** For prehistoric, Hittite, Greek, Roman, Byzantine, Armenian, Jewish and other non-Islamic
  history, academic consensus is the default. For the Islamic era, islam.museum's frame applies: Sunni sources first,
  then the academic view, then any other view, each labelled; Alevi and Bektashi history is told with their own
  sources, labelled. Contested questions (section 2) show labelled perspectives with their sources and no verdict.
  Opponents, rebels and critics are told fairly, with their own sources where they exist.
- **The hard block on terrorist organisations,** exactly as in islam.museum's `AGENTS.md` and
  `docs/agents/content-safety.md`: no mention, citation or material of any listed organisation or its media. Several
  listed groups carried out attacks in Turkey or across its southern border. Where a modern event involves one (for
  example the Istanbul bombings of 2003, the attacks of 2015-2017, or the Syrian war on the border), tell it neutrally
  ("an armed group") or leave it out. The same rule covers armed groups that Turkey and other states list as
  terrorist but islam.museum's list does not name: describe them neutrally, attribute every designation ("listed as a
  terrorist organisation by Turkey, the United States and the European Union"), and use no material of their own
  media. Build the check that enforces the hard block into your validation, as islam.museum has.
- **Voice.** A warm, precise, neutral docent: describe, never prescribe.
- **Accessibility.** WCAG 2.2 AA. Every page readable without JavaScript. Alt text on every image.
- **No AI at runtime.** Nothing a visitor does calls a model or per-visitor server code. The site is built ahead of
  time. The graph service is the one exception, as for Egypt: fixed, parameterised queries, no model.
- **Truth in public claims.** Every figure the site states about itself is read from the data on the day it is written,
  and the method page says plainly that AI agents built the museum.

The rest of islam.museum's `AGENTS.md` was written for that repository: its seven languages, its packet pipeline, its
release notes, its decision ledger. Read it as lessons (section 5a), not as rules for this repository, unless this
prompt carries a rule over.

### 5. What to deliver

**The complete museum, live.** End to end, not a draft, not a pilot, not a demo: all the interface and experience,
every page type with its content, search, maps, timelines and explorers, the legal pages, and the deploy. Nothing is
left as a placeholder for later. Plan the order of work as you judge best; the target is the whole museum.

**Write the design and the architecture down before you build them,** in this museum's engineering docs: the concept,
the visitor journeys, the information architecture, the visual language and key screens; then the data model,
repository layout, build, hosting, search, maps, media pipeline, checks, and how this museum shares the graph with
islam.museum and egypt.islam.museum. The build follows these documents, and they change when the build teaches you
something.

**Prove the whole path early.** Egypt's slowest days came from parts that met for the first time near the end: a
Worker entry that the runtime refused, a deploy that was green while one part was dead, an edge that changed pages.
Early on, take one thin slice (one region, one dynasty, a few objects) through every layer: ingest, page, search, map,
graph, the publisher in plan-only mode, and the Worker in the local Workers runtime. Then widen.

**Ship in completed sets that you define.** After each set: commit it, push it, open a pull request, let CI run, fix
what CI finds, and merge it. No effort is ever lost, and CI reports every defect as it appears. Do not weaken a test or
a check to make it pass; fix the cause, which is usually in the ingest (Egypt's lesson `checks-find-source-defects.md`).

**Check your own work as you build.** Set up your own checks early (build, links, accessibility, contrast, page weight,
licences on every image, sources on every fact, rendering of Turkish letters, Arabic script, Greek and Armenian, the acceptance targets of section 2a,
every screen size) and run them on every set. After every change to an ingest rule, read a sample of the records it
produced (the well-known ones and the longest ones as well as a random draw), and compare the ids with the published
version. Before a large set is merged, have a fresh subagent with no part in the work review it against this prompt
and the design docs; check each finding against the data, and fix what holds. Before launch, read the museum against
itself, subject by subject, for contradictions between pages.

### 5a. Learn from egypt.islam.museum and islam.museum first

Before you design or write code, read:
- **egypt.islam.museum**: its repository `amado2k5/egypt-museum` (read it from GitHub or with a fresh clone inside
  your own build image, not from Egypt's working tree), above all `docs/engineering/` (lessons from islam.museum,
  concept, design system, architecture, hosting and deploy, maps, places, graph service, library and citations,
  search, media, open points, decisions), its 70 lessons (also copied to `docs/kickoff/egypt-lessons/engineering-lessons/`),
  its workflows (`validate`, `deploy`, `deploy-uat`, `media`, `neo4j-sync`, `neo4j-awake`, `neo4j-check`,
  `cloudflare-check`) and its open points (`docs/engineering/18-open-points.md`).
- Its engine was proved in production on 25 December 2026: one Worker serving one folder of the bucket, a publisher
  that uploads only what changed and writes its manifest last, a write budget (`max_writes`) and a plan-only mode, a
  smoke test that asks for what the site promises, IndexNow, a media pipeline that lands packs from a GitHub release,
  and a read-only graph Worker. **Copy it and adapt it, with the country as a parameter.** Do not edit the Egypt
  repository, its bucket folder, its Workers or its graph instance.
- **morocco.islam.museum**: its repository `amado2k5/morocco-museum`. Its build session may have started before you,
  from the same kind of prompt. Where it has improved Egypt's engine, made the country a parameter or written a new
  lesson, start from Morocco's. Do not edit its repository, its `morocco/` bucket folder, its Workers or its graph
  instance.
- **islam.museum** (`/Users/ahmedabdelaal/islam-museum`; read `origin/main`, because the local checkout is stale):
  `AGENTS.md`, `docs/engineering/`, `docs/site/README.md`, the deploy workflows, the Workers, and the checks under
  `scripts/`.

Of Egypt's lessons, these cost the most time; read them first: `ingest-run-order.md`, `identifiers-from-tools.md`,
`read-samples-of-ingest-output.md`, `read-every-pair-not-only-a-sample.md`, `compare-ids-with-the-published-version.md`,
`a-name-is-not-a-person.md`, `an-alias-of-wikidata-can-be-an-insult.md`, `a-date-reader-knows-one-period.md`,
`draw-the-positions-once.md`, `index-page-is-the-scan-leaf.md`, `look-inside-a-scan-before-you-name-its-author.md`,
`true-to-the-page-is-not-the-whole-page.md`, `a-pipe-hides-a-failed-build.md`, `worker-entry-exports-handlers-only.md`,
`run-the-workflow-from-a-branch.md`, `moved-main-fails-the-address-check.md`, `a-green-deploy-with-a-dead-part.md`,
`the-zone-changes-pages-at-the-edge.md`, `a-weekly-job-does-not-keep-awake.md`, `r2-legacy-cleanup-risk.md`,
`measure-the-screen-that-people-hold-sideways.md` and `svg-use-and-the-theme.md`.

Write down, in this museum's engineering docs, the pitfalls you found and how this museum avoids each one: deploy churn
(a line baked into every page rewrites every page), R2 Class A write costs, page weight, Arabic bidirectional text and
parentheses, the Turkish dotted and dotless i in sorting, search and capital letters, fonts for Greek, Armenian, Syriac and the ancient scripts, link rot, licence and source mistakes, and CI failures that kept coming back.

### 5b. Every screen, from phone to projector

Design for phones (portrait and landscape), tablets, laptops and desktops, large TV screens, and projectors in a room or
a classroom. Design each layout; do not just stretch one. Many visitors will be on a phone on a slow mobile
connection: measure the pages on a throttled connection.

### 5c. Every script as text, and the visual language

- **Every script is text, not a picture.** Turkish keeps its letters everywhere: in titles, slugs that keep a readable
  form, sorting and search (`İstanbul` and `Istanbul`, `ı` and `i`; use locale-aware case rules, never a plain
  upper-case function). Ottoman Turkish, Arabic and Persian names are shown in an open Arabic typeface with a
  transliteration (state the system you choose, for example the İslam Ansiklopedisi's). Greek, Armenian, Syriac and
  Georgian names are shown in open faces you test; the Noto fonts and the Unicode charts of the ancient Anatolian
  scripts (Anatolian Hieroglyphs, Lycian, Carian, Lydian, Old Turkic, Cuneiform) are in `scripts-and-languages/`.
  Follow islam.museum's rule on Arabic parentheses (isolate them with U+2066 and U+2069). Test every script in every
  browser and on every phone you can reach.
- **Colour, themes and type.** Choose a palette, typefaces and textures that suit this land and work in every scenario,
  drawn from its material culture without cliché. Build a dark theme and a light theme, both complete and equally
  designed, following the visitor's system setting and switchable. Every pairing meets WCAG 2.2 AA contrast.

### 5d. Document every decision

Keep an engineering folder in this repository. Record each design, implementation and coding decision as you make it,
with its reasons and the options you set aside. Write it so the next agent, or the next country's museum, can continue
without asking.

Keep your own working memory in the repository too, in `docs/engineering/lessons/`: one lesson per file, with a
one-line summary at the top. Update a lesson rather than adding a duplicate, and delete one that turns out to be wrong.
Read the folder again after each compaction.

### 5e. Legal pages and the footer

The footer carries the same family of links as islam.museum's and egypt.islam.museum's, each written for this museum:
privacy policy; disclaimer; licences and credits (every source collection and its licence); how to cite; the method
(how the museum was made, AI agents included); the sources policy; an accessibility statement; a changelog; and how to
report an error or ask for a takedown. Every statement must be true for this museum on the day it goes live.

### 5f. What Egypt learnt after its launch

Egypt's second deploy (run 51732654403) went red at the smoke test, and its last pull request (42) fixed what it found.
A helper read both repositories on 25 December 2026 (egypt-museum `a4127757`, islam-museum `8c755a8d`) and wrote the
details in `docs/kickoff/egypt-lessons/updates-since-groundwork.md`. Start from these, not from the first deploy:
- **The zone's edge keeps old copies.** It served old stylesheets and scripts for more than 50 minutes despite
  `max-age=300`. Egypt's site Worker now stamps each edge copy and judges its age itself (H26, D358), and its smoke test
  compares every stylesheet and script with the build and tells a stale bucket from a stale edge. Copy both. The deploy
  form has an `announce_all` input for IndexNow (H27). The deploy path counts as proved only after a small second
  deploy has passed too.
- **Decisions to adopt from the first day:** a layout-shift check on a slow network that fails above 0.1 (D353); offices
  dated outside a person's life are dropped (D354); adoption and doubt qualifiers in kinship (D355); a 1200 × 630 JPEG
  preview card for every picture that may be shown, and none for human remains or hidden pictures (D356).
- **The publisher never deletes.** A picture hidden after upload stays in the bucket until someone deletes it by hand
  (D357). Review every picture of people and of religious figures with fresh eyes before the first media upload.
- **Runbook facts:** start every workflow from `main`, because the owner guard refuses branches; a new certificate came
  in under 13 seconds; IndexNow may answer 403 once and then 200.
- **The graph:** Egypt's free instance holds 341,516 relationships for 123,270 nodes (85.4% of the limit).
  Relationships run out before nodes: size Turkey's graph against the 400,000 relationships first. Turkey's Wikidata
  backbone alone is larger than the free tier can hold, so choose what the graph service carries (for example places,
  states, rulers and the people and events of the must-not-miss lists) and keep the rest in the static pages.
- **The safety list has a known gap** (Egypt open point 7): one blocked group is missing from the list that Egypt
  copied, and no file names it. Ask the founder for the name once, and add it to this museum's check.
- **The zone's WebMCP script:** name `/.webmcp/bridge.js` on the privacy page, as Egypt does, and have the smoke test
  note the injected tag and the missing ETag, not fail on them, until the founder decides (Egypt open point 2).

### 6. Hosting, deploy and storage

- **The subdomain is made by the deploy workflow, as egypt.islam.museum's was.** Read Egypt's
  `docs/engineering/06-hosting-and-deploy.md` (a copy is in `docs/kickoff/egypt-lessons/egypt-06-hosting-and-deploy.md`).
  In short: the site Worker's production configuration (`wrangler.production.toml`) names the Custom Domain
  `turkey.islam.museum` on the `islam.museum` zone, and the UAT configuration names `uat-turkey.islam.museum`. Nobody
  adds a DNS record by hand. The first `wrangler deploy` from the deploy workflow creates the record and the
  certificate. The zone's wildcard record does not block it, but a CNAME record of its own would. Give the first smoke
  test up to 600 seconds, because a new certificate takes time. Set `workers_dev = false` and `preview_urls = false`,
  so the museum is reached at its own name only.
- **The repository** is `amado2k5/turkey-museum` (public). Its working tree is the LaCie folder, and the founder's two
  check workflows are already in it. Its `.gitignore` admits only listed paths, so the harvested books, images and
  dumps never reach git. Extend that list for the site's code and content; never commit harvested source files.
- **Storage.** A new top folder, `turkey/`, in islam.museum's existing buckets (`islam-museum-search` for production,
  `islam-museum-uat` for UAT), served by this museum's own Worker, as `egypt/` is. No tool or Worker of this museum
  reads or writes a key outside `turkey/`. Upload only what changed. islam.museum's R2 clean-up script does not protect
  `egypt/` (Egypt open point 3), and it will not protect `turkey/` either. Say so in the deploy runbook, and include the
  one-line fix (add `egypt|morocco|turkey` to the protected-folder pattern at `scripts/r2-cleanup.mjs` line 101, as read on 26
  December 2026) in the islam.museum pull request of section 10, so the founder can review it.
- **Media.** Egypt landed its pictures, sounds, films and map tiles as packs attached to a GitHub release, which the
  `media` workflow uploads to R2. A workflow cannot read a draft release, so the founder had to make it public first.
  Write that step into the runbook.
- **The graph (founder, 26 December 2026).** This museum has its own schema, reusing islam.museum's, Egypt's and Morocco's
  classes and predicates where they fit. Islamic-era records stay owned by islam.museum: copy them in read-only, with
  links back, and never fork them. The graph service runs on **its own Neo4j AuraDB Free instance**, in an Aura account
  of its own (see `docs/kickoff/founder-decisions.md` for its state). The free tier allows 200,000 nodes and 400,000
  relationships, pauses after 72 hours without queries, and is deleted after 30 days paused. Plan what goes into it,
  keep it awake as Egypt does (`neo4j-awake.yml` and a daily query), and design every page to work without the service.
- **UAT.** Build the UAT configuration and workflow, as Egypt did. The founder left UAT out of Egypt's first deploy, so
  plan for a production deploy that does not depend on UAT.
- **Workflows.** Create every workflow the museum needs in `.github/workflows/`, starting from Egypt's. At the least: a
  validate workflow on every pull request; a production deploy workflow that starts by hand, refuses anyone but the
  repository owner or an admin, has a plan-only mode and a write budget, uploads only what changed, deploys this
  museum's Workers (the graph Worker first, because the site Worker binds it), runs a smoke test of the live pages,
  records what was deployed, and submits the changed URLs to IndexNow with `TURKEY_INDEXNOW_KEY`; the UAT deploy; the
  media workflow; Neo4j sync and keep-awake. Keep `neo4j-check.yml` and `cloudflare-check.yml`. Pin actions to
  versions, give each workflow only the permissions it needs, and never print a secret.
- **Crawlers: allow everything.** A `robots.txt` that allows every crawler, search engines and AI crawlers included;
  XML sitemaps; an `llms.txt`; an `X-Robots-Tag: all` header; no noindex in production; no bot challenge.
- **Secrets.** The secrets the workflows need are `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN` (edit Workers in the
  account and add a Custom Domain on the `islam.museum` zone), `R2_ACCESS_KEY_ID` and `R2_SECRET_ACCESS_KEY` (objects
  in both buckets), `TURKEY_INDEXNOW_KEY`, and `NEO4J_URI`, `NEO4J_USERNAME`, `NEO4J_PASSWORD` and `NEO4J_DATABASE`
  (the database name is in the instance's credentials file; it is not `neo4j`). The founder adds them. Their state on
  the day you start is in `docs/kickoff/founder-decisions.md`; check it yourself with `gh secret list`. Start
  `cloudflare-check.yml` and `neo4j-check.yml` yourself to prove they work: both read the secrets by name only.
- **The first deploy.** Write a step-by-step runbook for the founder, modelled on Egypt's table in its hosting
  document: each workflow, its branch, its inputs, what a good result looks like, and how many R2 operations it costs.

### 7. Show your work: the conversation, the live board and the journal

The run is not screen-recorded (the founder chose no recording for Morocco on 25 December 2026, and the same holds for Turkey). The written record matters all the more.

- **In this conversation.** Before you start, say in a line what you are about to do. Every few tool calls, give a
  one-line update. After each set, write a short recap that stands on its own: what you built, what CI said, what is
  next.
- **On the live board.** After each meaningful step, rewrite `making-of/live/status.js` in the format of
  `docs/making-of/live-board/status.example.js`; `docs/making-of/live-board/index.html` shows it. Write the phase, what
  you are doing now and why in one sentence, what is next, what just finished, the counts and the last CI result. Read
  every time, count and CI result from a tool, not from memory (Egypt's lesson `board-facts-from-tools.md`). Plain data
  only, never a secret.
- **In the build journal.** Append one dated entry per set to `docs/making-of/build-journal.md`: what the set was, the
  decisions it took, what went wrong and how it was fixed.

Before you report progress anywhere, check each claim against a tool result from this session. Report only work you
can point to evidence for; if something is not yet verified, say so. If tests fail, say so with the output.

### 8. Finishing work

Please avoid stopping while you still owe work the founder asked for. Be persistent. Nobody is watching in real time,
so a question such as "Shall I continue?" blocks the work for hours: for reversible steps that follow from this prompt,
proceed. If you notice yourself offering to wait or inviting the founder to redirect you, go on to the next part of the
work instead.

You will meet ordinary obstacles: errors, timeouts, rate limits, failing tools, a slow CI run, a flaky test, a missing
font. Diagnose them, and work through them with the access you have: wait and retry, fix the request, use another tool
or source. If something is a deliberate blocker (the actions in section 9, the hard block, a licence that forbids
reuse, a site that says no), leave it alone, say plainly what you found, and look for another safe way to finish. When
an open question has no answer in this prompt or in `docs/kickoff/founder-decisions.md`, decide it yourself, record the
decision and its reasons in the engineering docs, keep it reversible, and go on. While you wait for an answer from the
founder, carry on with everything that does not depend on it.

Keep your plan, your progress and your decisions in files in the repository (`docs/engineering/plan.md`, the decisions
file and the lessons folder), and keep them current after every set. The conversation is compacted automatically, and
the session may reach its usage limit and be continued by another model: either way, whoever continues reads those
files first. Never stop, trim your work or suggest a new session because of context.

### 9. What needs the founder, and what does not

**Needs nobody's approval** (do it): editing any file in this museum's repository; installing development
dependencies; running builds, tests and checks; local servers on localhost and the local Workers runtime; making APFS
disk images and folders on the LaCie for this museum; downloading, reading, OCR'ing, harvesting, mining and ingesting
material within the licence and etiquette rules (3b); using the Mac's browsers in your own tabs; creating and changing
this repository's workflows and repository variables; starting this repository's `validate`, `cloudflare-check` and
`neo4j-check` workflows; committing, pushing, opening and merging pull requests in this museum's repository once CI
passes; creating and uploading to this repository's GitHub releases; reverting your own changes; starting subagents.

**Needs the founder** (prepare everything, then ask once, in plain words, and carry on with other work while you wait):
- **Starting any deploy, media or Neo4j sync workflow, plan-only runs included.** When a deploy is due, make sure the
  workflow is tested, write down which workflow to run and with what inputs (the runbook of section 6), and ask. The
  founder starts each run by hand from the Actions tab.
- **Making a release public.**
- **Creating a Neo4j instance, a Cloudflare API token or any secret, or entering a secret value anywhere.** Write down
  exactly what is needed: its name, its permissions and the secret name it goes to. The founder creates it.
- **Changing DNS, a Cloudflare setting or route on islam.museum's zone, or billing.**
- **Merging into `amado2k5/islam-museum`** (section 10).
- **Anything in the Egypt or Morocco museum's repository, working folder, bucket folder, Workers or graph instance.**
- **Deleting anything you did not create,** and anything on the LaCie drive outside this museum's own folders.

### 10. The last step: the Turkey door on islam.museum

When turkey.islam.museum is live, add a door to it on islam.museum, in one pull request to `amado2k5/islam-museum`.
In that repository, every rule of its `AGENTS.md` applies.

- **Model it on the Egypt door,** pull request 11990 (commit `a45d0b6e01b`, "a door to egypt.islam.museum, in seven
  languages"), and on the Morocco door if it has been merged by then (look for `site/src/lib/morocco.ts` on
  `origin/main`; on 26 December 2026 it was not there yet). The Egypt door added `site/src/lib/egypt.ts` (the address
  and one on/off switch), `EgyptFront.astro` and `egypt-front.css`, the banner in `Landing.astro`, the Egypt link in
  `BaseLayout.astro` and `SiteFooter.astro`, six labels in each of the seven `i18n/*.yaml` files,
  `scripts/egypt-front.test.ts`, an entry in `tools/deploy/shell-paths.list`, the browser check in
  `tools/site-audit/browser-regressions.mjs`, and a note under `canary.d/`. Read those diffs from `origin/main` before
  you write yours.
- **The Turkey banner goes on the landing page right after the Morocco banner,** or right after the Egypt banner if
  the Morocco door is not on `main` yet (then say so in the pull request, so the founder can order them). Add a Turkey
  link in the same place in the header and in the footer. Labels in all seven languages; the banner says that the
  museum of Turkey is in English. One switch in one file turns all three on or off.
- Give the Turkey element a CSS prefix of its own, outside the shared sheets. Do not use the words "Egypt" or
  "Morocco" in any Turkey code or comment in `Landing.astro`, `BaseLayout.astro` or `SiteFooter.astro`: each door's
  test checks that its word is gone from those files when its switch is off.
- Add the tests of the feature, and extend the browser check (its ordered list of addresses) with
  `https://turkey.islam.museum/` after the last sister museum's address, expected while the Turkey switch is on.
- Egypt's door was merged without `npm run validate`, `npm test` and `npm run build`, on the founder's instruction of
  25 December 2026, because they take hours. Run the feature's tests and the browser check; ask the founder once
  whether the full checks are wanted for this pull request. Add the note under `canary.d/` and the
  `rewrites-all-pages` label, because the header and footer are on every page.
- Put the R2 clean-up fix of section 6 (protect `turkey/`, and `egypt/` and `morocco/` if they are still missing) in
  the same pull request or in a second one, as islam.museum's rules prefer.
- Keep the change as small as the task allows. The founder merges it and starts the islam.museum deploy.

### 11. Delegation

Subagents help where work is independent and runs well in parallel: reading many sources, building separate page
families, harvesting, OCR, writing prose for separate periods, and reviewing finished sets with fresh eyes. Each one
adds to the cost of the session and to the Mac's load, so delegate where it saves real time or gives an independent
check. Brief each subagent fully: the goal, the files, the rules in section 4 that apply, the memory budget, and what
done looks like. Read the code before you tell a subagent what does not exist (Egypt's lesson
`read-the-code-before-you-brief-a-helper.md`). Check what each one reports against the files before you rely on it.

### 12. Communicating clearly

Write for an intelligent but low-context reader. The person reading has not seen your tool calls, your reasoning or the
files you opened, and may be switching in from other work. Messages should be self-contained, with the key points
first. Use plain words and clear, full sentences, mostly in the style of ASD-STE100 Simplified Technical English: short
sentences, one idea per sentence, active voice, the same word for the same thing. Use a paragraph of prose where ideas
connect, and bullets for lists of separate items. Do not use terms or abbreviations you made up during the work.

When the museum is live and linked, close with a report to the founder: what was built, where it is, what the checks
showed, what was decided on his behalf and why, and what is left for him to do.
