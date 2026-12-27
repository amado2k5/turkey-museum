# The work orders of Turkey in Layers, the museum of Turkey

This folder holds 58 work orders that turn the thin slice into the whole museum: 10 for its foundation (A), 43 for its content (B)
and 5 for the opening and after it (C). Whoever takes an order needs that order, this file, and the documents that the order names, and nothing else.

The rules of `docs/work-orders/README.md` of the engine apply to every order. `docs/engineering/05-editorial-frames.md` stands above every order:
its words are used to the letter. An order that begins writes its line in `STATE.md`; a question goes into `QUESTIONS.md`.

## All orders, in the order of work

“Needs” names orders of this folder (T), orders of the engine (E), and answers. The full wording stands in the head of each order. Phase B starts
when the lead has moved this museum to the engine's version v0.1.0 (“The engine”).

| ID | Title | Needs | May run beside | Model | Second reader | Size |
|---|---|---|---|---|---|---|
| T-01 | [The base lists](T-01-base-lists.md) | the thin slice (on `main`) | nothing: every other order of this folder waits for it | Sonnet | no | 13 levels, 7 regions, 81 provinces, 27 holders, 50 sources; 28 lines of `ingest/own-manifest.jsonl` stand … |
| T-02 | [Places: the gazetteer](T-02-places.md) | T-01; E-01; E-09, for the outline | T-09a; no other: T-03 to T-08 read what it makes | Sonnet | no | Measured on 27 December 2026 in `index/wikidata/compact.jsonl.gz` (307,989 items): 67,031 items of places … |
| T-03 | [islam.museum's records of this land](T-03-islam-museum-records.md) | T-02, which makes the outline; E-02 | T-08 | Haiku | no | 472 records at the commit named below (`contracts/im.md`, section 8); 1 of them has a protected role, 72 may … |
| T-04 | [States, rulers, persons, events and works](T-04-states-rulers-persons.md) | T-03; E-03 | T-08 | Sonnet | yes | Measured on 27 December 2026 in `index/must-not-miss/summary.json`: 228 states and dynasties, 107 keys with … |
| T-05 | [Objects from the open collections](T-05-objects.md) | T-04; E-13 | T-08 | Sonnet | yes | Measured on 27 December 2026, in records of holders: `met` 2,467, `rijksmuseum` 1,585, `cleveland` 1,384 … |
| T-06 | [Pictures](T-06-pictures.md) | T-05; E-14 | T-07 and T-08 | Sonnet for the import; Opus for every look | yes | Measured on 27 December 2026: `wikimedia-commons` 17,685 lines (15,798 files), 15,931 sidecars; pictures of … |
| T-07 | [Roads, pilgrims, sea ways and railways](T-07-routes.md) | T-02; E-12 | T-03 to T-06 | Sonnet | no | Measured on 27 December 2026: Itiner-e has 2,359 segments inside Turkey; `contracts/routes.md` counts 277 … |
| T-08 | [The library: books, articles, inscriptions](T-08-library.md) | T-02, which makes the outline; E-10; E-11 | T-03 to T-07 | Sonnet | no | Measured on 27 December 2026: `archive-org` 578 items (426 lines for reading only), 255 volumes with a page … |
| T-09 | [Flags, gaps, and the sharing out of the accounts](T-09-flags-and-gaps.md) | T-03; T-04; T-05; T-06; T-07; T-08 | T-09a, which touches no record; no other, because it reads every record | Sonnet; the second reader Opus | yes | every record of `data/`, counted with `wc -l data/*/*.jsonl`; the plan of the engine's contracts gives about … |
| T-09a | [Open sources for the framed pages](T-09a-open-sources-for-the-framed-pages.md) | T-01 | every other order of group A: it reads the harvest and the web, and changes no record. It shares … | Opus | yes | 26 pages with 34 needed accounts that are not in hand; at most 20 minutes a page, so 8 hours and 40 minutes … |
| T-10 | [Level 1: Before farming](T-10-before-farming.md) | T-09 | every other order of group B | Opus | no | estimated: 15 to 25 accounts, almost all of caves, sites and finds; the check list holds no person of this … |
| T-11 | [Level 2: First villages](T-11-first-villages.md) | T-09 | every other order of group B | Opus | no | estimated: 25 to 40 accounts of sites, finds and works; the check list holds no person of this level. The … |
| T-12 | [Level 3: Copper Age](T-12-copper-age.md) | T-09 | every other order of group B | Opus | no | estimated: 15 to 25 accounts of sites and finds; the check list holds no person of this level. The estimate … |
| T-13 | [Level 4: Early and Middle Bronze Age](T-13-early-and-middle-bronze-age.md) | T-09 | every other order of group B | Opus | no | estimated: 25 to 40 accounts, among them 3 persons of the check list. The estimate counts the names of the … |
| T-14 | [Level 5: Late Bronze Age](T-14-late-bronze-age.md) | T-09 | every other order of group B | Opus | no | estimated: 40 to 60 accounts, among them 14 persons of the check list. The estimate counts the names of the … |
| T-15 | [Level 6: Iron Age kingdoms](T-15-iron-age-kingdoms.md) | T-09 | every other order of group B | Opus | no | estimated: 50 to 75 accounts, among them 23 persons of the check list. The estimate counts the names of the … |
| T-16 | [Level 7: Persian rule](T-16-persian-rule.md) | T-09 | every other order of group B | Opus | no | estimated: 50 to 70 accounts, among them 43 persons of the check list. The estimate counts the names of the … |
| T-17 | [Level 8: Hellenistic kingdoms](T-17-hellenistic-kingdoms.md) | T-09 | every other order of group B | Opus | no | estimated: 60 to 85 accounts, among them 63 persons of the check list. The estimate counts the names of the … |
| T-18 | [Level 9: Roman](T-18-roman.md) | T-09 | every other order of group B | Opus | no | estimated: 110 to 150 accounts, among them 135 persons of the check list. The estimate counts the names of … |
| T-19 | [Level 10: East Roman](T-19-east-roman.md) | T-09. The links to the pages of T-54a wait until those pages are read; the order does not | every other order of group B | Opus | yes | estimated: 170 to 230 accounts, among them up to 295 persons of the check list of whom “How the accounts are … |
| T-19a | [Level 11: Seljuks of Rum and the beyliks](T-19a-seljuks-and-beyliks.md) | T-09 | every other order of group B | Opus | yes | estimated: 110 to 150 accounts, among them 190 persons of the check list, of whom importance 1 and 2 get one. … |
| T-19b | [Level 12: Ottoman](T-19b-ottoman.md) | T-09. The links to the pages of T-50a, T-50b and T-55a wait until those pages are read; the order does not | every other order of group B | Opus | yes | estimated: 170 to 230 accounts, among them 208 persons of the check list, of whom importance 1 and 2 get one. … |
| T-19c | [Level 13: The Republic](T-19c-republic.md) | T-09. The links to the pages of T-50 to T-55b wait until those pages are read; the order does not | every other order of group B | Opus | yes | estimated: 70 to 100 accounts, among them 80 persons of the check list. The estimate counts the names of the … |
| T-20 | [The region “Marmara Region”](T-20-marmara-region.md) | T-09 | every other order of group B | Opus | no | estimated: 90 to 130 accounts of places. The estimate takes the names of the check lists below and about as … |
| T-21 | [The region “Aegean Region”](T-21-aegean-region.md) | T-09 | every other order of group B | Opus | no | estimated: 80 to 110 accounts of places. The estimate takes the names of the check lists below and about as … |
| T-22 | [The region “Mediterranean Region”](T-22-mediterranean-region.md) | T-09 | every other order of group B | Opus | no | estimated: 75 to 105 accounts of places. The estimate takes the names of the check lists below and about as … |
| T-23 | [The region “Central Anatolia Region”](T-23-central-anatolia-region.md) | T-09 | every other order of group B | Opus | no | estimated: 85 to 120 accounts of places. The estimate takes the names of the check lists below and about as … |
| T-24 | [The region “Black Sea Region”](T-24-black-sea-region.md) | T-09 | every other order of group B | Opus | no | estimated: 80 to 110 accounts of places. The estimate takes the names of the check lists below and about as … |
| T-25 | [The region “Eastern Anatolia Region”](T-25-eastern-anatolia-region.md) | T-09 | every other order of group B | Opus | no | estimated: 75 to 105 accounts of places. The estimate takes the names of the check lists below and about as … |
| T-26 | [The region “Southeastern Anatolia Region”](T-26-southeastern-anatolia-region.md) | T-09 | every other order of group B | Opus | no | estimated: 65 to 95 accounts of places. The estimate takes the names of the check lists below and about as … |
| T-30a | [Communities 1: Alevis, Greek Orthodox (Rum), Armenians, Syriacs and Assyrians, Jews, Kurds](T-30a-communities-1.md) | T-09; T-09a | every other order of group B but T-30b, which writes the same list `ingest/selected/communities.json`; with … | Opus; reader A Sonnet, reader B Opus | yes | 6 pages; the core of each 200 to 400 words, each account 100 to 200 words, so that a page has 400 to 800. … |
| T-30b | [Communities 2: Yazidis, Circassians, Laz, Arab Alawites, Roma](T-30b-communities-2.md) | T-09; T-09a; T-30a | every other order of group B but T-30a, which writes the same list `ingest/selected/communities.json`; with … | Opus; reader A Sonnet, reader B Opus | yes | 5 pages; the core of each 200 to 400 words, each account 100 to 200 words, so that a page has 400 to 800. … |
| T-31 | [The scripts of this land](T-31-scripts.md) | T-08; T-09 | every other order of group B | Opus for the texts; Sonnet for the records, the tables of signs and the template | yes | 12 pages of scripts and 3 short records, counted from section 6 of the concept, section 2.1 of the design … |
| T-40 | [Stories: the choice of nineteen, and the first nine](T-40-stories-the-plan-and-1-to-9.md) | T-09; T-07 for the roads | every other order of group B | Opus | no | 1 story to look at, a list of 30 candidates, 19 chosen, 9 written, each of 600 to 1,200 words. Counted from … |
| T-40a | [Stories 10 to 19](T-40a-stories-10-to-19.md) | T-40 | every other order of group B | Opus | no | 10 stories of 600 to 1,200 words, each with five to eight parts. Counted from the list of T-40 |
| T-50 | [The page of 1923: what its two readers still wished](T-50-the-readers-wishes-on-the-page-of-1923.md) | T-09 | every other order of group B | Opus; reader A Sonnet, reader B Opus | yes | 1 page, two or three sentences. Counted from the notes of the two readers |
| T-50a | [1915: the Armenians, the Syriacs and the Assyrians](T-50a-the-deportations-and-killings-of-1915.md) | T-09; T-09a | every other order of group B | Opus; reader A Sonnet, reader B Opus | yes | 2 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames |
| T-50b | [The Greeks of the Ottoman Empire, 1914 to 1918, the war of 1919 to 1922, and the fire of İzmir](T-50b-the-war-of-1919-to-1922.md) | T-09; T-09a | every other order of group B | Opus; reader A Sonnet, reader B Opus | yes | 3 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames |
| T-51 | [Dersim, 1937 and 1938](T-51-dersim-1937-and-1938.md) | T-09; T-09a | every other order of group B | Opus; reader A Sonnet, reader B Opus | yes | 1 page; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames |
| T-51a | [Thrace in 1934, the tax of 1942, and 6 and 7 September 1955](T-51a-thrace-1934-the-tax-of-1942-and-september-1955.md) | T-09; T-09a | every other order of group B | Opus; reader A Sonnet, reader B Opus | yes | 3 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames |
| T-52 | [Hatay, 1936 to 1939 (the example of kind B), and Cyprus, 1974](T-52-hatay-and-cyprus.md) | T-09; T-09a | every other order of group B | Opus; reader A Sonnet, reader B Opus | yes | 2 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames |
| T-53 | [The Kurdish question, and the armed conflict since 1984 (the example of kind C)](T-53-the-kurdish-question-and-the-conflict-since-1984.md) | T-09; T-09a | every other order of group B | Opus; reader A Sonnet, reader B Opus | yes | 2 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames |
| T-54 | [The army and the government, 1960 to 1980; Maraş 1978, Çorum 1980, Sivas 1993](T-54-the-army-and-the-government-maras-corum-sivas.md) | T-09; T-09a | every other order of group B | Opus; reader A Sonnet, reader B Opus | yes | 4 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames |
| T-54a | [The headscarf, and Hagia Sophia after 1453: two pages under their frames](T-54a-the-headscarf-and-hagia-sophia.md) | T-09; T-09a | every other order of group B | Opus; reader A Sonnet, reader B Opus | yes | 2 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames |
| T-55 | [The Seven Sleepers, Abraham at Urfa, the ark and Ararat, the house of Mary, Troy](T-55-places-of-belief.md) | T-09; T-09a | every other order of group B | Opus; reader A Sonnet, reader B Opus | yes | 5 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames |
| T-55a | [The end of the caliphate, the Sufi orders in 1925, Alevis and Bektashis](T-55a-the-caliphate-the-sufi-orders-the-bektashis.md) | T-09; T-09a | every other order of group B | Opus; reader A Sonnet, reader B Opus | yes | 3 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames |
| T-55b | [The Lydian hoard, the Pergamon Altar, finds abroad, and human remains](T-55b-finds-abroad-and-human-remains.md) | T-09; T-09a | every other order of group B | Opus; reader A Sonnet, reader B Opus | yes | 4 pages; the core of each 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames |
| T-60 | [The maps](T-60-maps.md) | T-02, which wrote `ingest/maps.json` and the outline; E-09, the tools; E-15, the moving map | every other order of group B after T-02 | Sonnet; the second reader Opus | yes | frame of the land `[25.5, 35.5, 45.0, 42.5]`, zooms 4 to 12, two archives, together below 64 MiB by the … |
| T-61 | [Search](T-61-search.md) | T-09; T-31 for the scripts | every other order of group B | Sonnet | no | 50 guides, 20 typed queries or more and 40 known people (the floors that T-71 sets), and a list of 200 … |
| T-62 | [The graph and Ties](T-62-graph.md) | T-09 | every other order of group B | Haiku | no | the number of records after T-09, about 63,000 with the places by the count of 27 December 2026; limits … |
| T-63 | [The home page and the landing pages](T-63-landing-pages-and-home.md) | T-10 to T-19c; T-20 to T-26; T-31; T-40 | T-50 to T-55b, T-61, T-62, T-65 | Opus for the words; Sonnet for the templates | no | 7 landing pages (`/`, `/place/`, `/level/`, `/object/`, `/person/`, `/script/`, `/story/`), the page … |
| T-64 | [The pages about the museum](T-64-pages-about-the-museum.md) | T-06; T-08; T-09; T-60 for the credits of the maps | every other order of group B | Opus; the reader Sonnet | yes | 9 pages, counted from section 2.26 of the information architecture: `/about/` and eight below it; their words … |
| T-65 | [The lines of the 81 provinces](T-65-the-lines-of-the-provinces.md) | T-02; T-05; T-09 | every other order of group B | Opus; the reader Sonnet | yes | 81 provinces by 13 levels: 1,053 entries, counted from `units` of `schema/admin.json` and `chapters` of … |
| T-70 | [Every screen and every reader](T-70-every-screen-and-every-reader.md) | all of group B | nothing: it reads and repairs the whole site | Sonnet; Opus for what a screen reader hears | no | 30 pages by nine screens, each in two themes: 270 rows, and the whole site by `check:browser` |
| T-71 | [Ready to open](T-71-ready-to-open.md) | T-70 | nothing | Sonnet; the reader Opus | yes | 8 journeys, 8 workflows, one list of launch checks |
| T-72 | [After the founder's first deploy](T-72-after-the-first-deploy.md) | T-71; the founder's first deploy to production | T-81 | Sonnet | no | one deploy; a second one of at most 50 changed files |
| T-80 | [The final import](T-80-final-import.md) | T-09; T-65; `HARVEST-STATUS.md` gives Turkey as FINAL | T-70 to T-72 wait for it when it starts first; else nothing | Sonnet; Opus for the looks and the reader | yes | the difference between the count of that day and the counts in the pull requests of T-02 to T-08. On 27 … |
| T-81 | [A second language, proved on ten pages](T-81-second-language.md) | T-63; question 1 of the README | T-72; T-80 | Opus; the reader Sonnet, and a person who speaks the language if the founder names one | yes | 10 pages and the strings of `site/strings/en.json` (counted with `grep -c '": "' site/strings/en.json` on the … |

## What can run at the same time

- **First T-01, then T-02, each alone** but for T-09a. T-02 also makes the outline of the country, `schema/geo/units-1.json`, which T-03 and T-08 read. After it **T-08** and **T-07** may run
  beside T-03 to T-06.
- **T-03, T-04, T-05 and T-06 run one after the other,** because each reads the records of the one before. They and T-07 and T-08 all write
  `ingest/order.json`, `ingest/stamps.json` and `ingest/state.json`: whoever merges second runs the import again on the new `main`.
- **T-09a needs T-01 alone and runs beside all the others of group A.** It searches and touches no record. The orders with framed pages (T-30a, T-30b, T-50a to T-55b) wait for its table.
- **T-09 stands alone** but for T-09a. Nobody writes an account before it is merged.

  **The framed pages today,** counted from the tables of the orders by `python3 -I docs/work-orders/proof.py sources`: **42 pages; 16 have every needed account in hand; 10 have one gap; 16 would wait.**
  The page of 1923 stands already and is not among them. “In hand” is only what can be opened. The number is a warning and no decision: T-09a searches first, for 34 accounts on 26 pages, and then the order of the page.
- **After T-09 the orders of levels, regions, communities, scripts, stories and frames may run beside each other.** Each touches only its own texts.
  Some files are shared: “Files that several orders write” names them and says who waits. Merge `main` before the pull request.
- **T-30b runs after T-30a:** both write `ingest/selected/communities.json`.
- **Good first orders of group B:** T-50 (one page, two repairs), T-19a (the slice is its base), T-23 (Konya and Sivas are in the slice), T-30a (the page of the Alevis is the example of kind D), T-52 (its words for Hatay stand on
  other pages too), T-31.
- **Best after others:** the links of T-19 after T-54a, those of T-19b after T-50a, T-50b and T-55a, those of T-19c after T-50 to T-55b; T-40a after T-40; T-63 after all levels and regions; T-64 after T-60; T-65 as late as it can,
  because every record that comes after it can turn a “none” into a line.
- **T-70, T-71 and T-72 stand at the end, one after the other.** T-80 runs when the harvest is FINAL and T-65 is merged, but not while T-70 or T-71 is open; its
  last step, `check:launch`, waits for every order that fills a floor (the table in T-71).
- **The machine is shared:** one full build or one import at a time on it. Writing and reading can go on beside.

## Open for the founder

Two questions. The founder's decisions of 26 and 27 December 2026 are not asked again; the five sentences of section 4 of the frames are among them. Until an answer is there, the stricter reading holds, as each row says.

| No. | Question | Answers to choose from | Waits | Until the answer |
|---|---|---|---|---|
| 1 | Which language comes first after English? The concept names none. | (a) Turkish. (b) Another language of this land: Kurdish (Kurmanji), Armenian, Greek or Arabic. (c) None before the museum has been open for some months. | T-81 | English alone; every name in its own tongues. |
| 2 | May somebody write to institutions in the founder's name: for permission to show what is cited only (the American Numismatic Society, whose records were withdrawn from the harvest), and for a published statement where a framed page lacks the voice of a community or an office? | (a) The founder writes to those that they choose. (b) A letter is drafted for each, and the founder sends it. (c) Nobody writes. | nothing | Links only; the pages wait. Nobody writes to anybody. |

**Decided in these orders on 27 December 2026,** from the documents of the museum and the rules of the engine, and not asked: 81 provinces are the unit of `unit-lines` (T-65); the moving map groups its places by region and draws no
border (T-60); the stories are chosen by count (T-40); Old Turkic gets no record, because no inscription in it from this land is in the harvest (T-31); the coffee trade and the spice trade are two short records (T-31); a level
without records keeps its band, and the Copper Age is a level of its own (T-63); a page whose second needed account is missing waits and does not hold the opening (T-71).

**Decided by the lead on 27 December 2026** (decision D13 of `docs/engineering/decisions.md`; the founder has not looked at it): no line is drawn for the Sanjak of Alexandretta before 1939, for good, because the museum draws no disputed line (E30 of the engine); the headscarf, Hagia Sophia after 1453, and the Greeks of the Ottoman Empire from 1914 to 1918 have their rows in the frames.

## Passages that several orders share

An order points to a passage by its heading. The passage then belongs to the order, word for word.

### How a website is opened

The founder decided on 27 December 2026 that every website is opened in Chrome on their Mac, single pages and large collections alike.

- **In Chrome, with the browser tools.** No API of a website, no `curl`, no `wget`, no script that asks a website for pages, and no header of our own: Chrome sends its own.
- **`https://<host>/robots.txt` first,** in Chrome too, and written down with its day. **It no longer closes a site to a visit in Chrome:** the founder decided on 27 December 2026, in this project's own chat, that sites whose `robots.txt` turns AI readers or programs away may be visited in Chrome on their Mac, and files downloaded from them, under their authority. It still binds every script and program, without exception. Where an order says that a host is "closed to us" because of its `robots.txt` or names `schema/closed-sites.json`, this line goes before it. Go gently there: one page at a time, only the pages that a named account needs, never a whole collection.
- **No login, no paywall, no bot check, no CAPTCHA.** Where one appears, or the site refuses the page (403), the page is closed to us, and no other way in is tried: write it down and go on. The licence of a file still decides whether it is published or only cited.
- **An AI is never denied.** If a site or a person asks whether an AI is at work, the answer is yes.
- **Tabs of your own,** closed when you are done. One session at a time works in the browser: ask for it by the mailbox. Never sign out, never change an account.
- **A download goes through Chrome too,** books included: the founder agreed to it on 27 December 2026. Only a work that is free to download and that its licence or its age lets us keep; no pirate copy; nothing that the manifests, the catalogue or the queues of the ground work already hold. The file goes from the download folder to `MUSEUM_OWN_RAW`, with its line in the manifest.
- **A scan without a text layer is read with Apple Vision** on the Mac, with `country-museums/tools/ocr_book.py`, one book at a time. The ground work reads its books on the same Mac: ask it by the mailbox before you start.
- **A large collection is the ground work's.** Its own downloads go on by script (the founder, 27 December 2026: "Keep downloads running"). Ask it by the mailbox for what is missing, write the request into `QUESTIONS.md`, and go on with what the harvest already holds.

This passage stands above every other line of these orders that speaks of opening a page.

### The engine

```sh
npm run engine
```

It fetches the version of the engine that `museum.json` names, into `.engine`, which git ignores. If it stops, stop and tell. These orders are written for v0.1.0 (`engine.ref` `v0.1.0`, `engine.sha` `b5d31b5be20a10fcc61bded9dd2e50e1054316f3`), and their commands were tried with it.
The lead moves the museum to it in a pull request of its own, with the looks at the pictures and a new pack, before T-01 begins.

**A tool that v0.1.0 does not have yet** comes with an order of the engine (E). After each engine order that these orders need is merged, the lead moves the pin; no order of this folder changes `engine.ref` or `engine.sha`.
The first step of each order that needs such a tool tests for its file: T-02 to T-08 and T-60. If the file is not there, the order stops, writes one row into `QUESTIONS.md`, and another order is taken. `museum <command>` in an order means `node .engine/bin/museum.ts <command>`; `node .engine/bin/museum.ts --help`
lists the commands.

### Work folders

Every command that imports needs these. `<id>` is the order's id in small letters, for example `t-02`.

```sh
export MUSEUM_WORK=/Volumes/country-build/work/<id>/turkey
export MUSEUM_RAW=/Volumes/LaCie/turkey-museum-raw
export MUSEUM_OWN_RAW=/Volumes/country-build/work/turkey/own
export MUSEUM_PRIVATE=/Volumes/LaCie/country-museums/private
export PLAYWRIGHT_SKIP_BROWSER_GC=1
mkdir -p "$MUSEUM_WORK"
```

- `MUSEUM_RAW` is read only. Nothing is ever written, moved or deleted there.
- `MUSEUM_OWN_RAW` holds the files that the slice opened; `ingest/own-manifest.jsonl` has their 28 lines.
- `MUSEUM_PRIVATE` is read by the engine's tools alone. Never open, print or copy a file of it.

### Count the harvest

The later line of a path wins. The command prints number, source, kind and licence class, and then the sum.

```sh
timeout 110 python3 -I -c '
import json,glob,os,collections,sys
last={}
for f in sorted(glob.glob(sys.argv[1]+"/manifests/harvest_manifest*.jsonl")):
    if os.path.basename(f).startswith("._"): continue
    for l in open(f,encoding="utf-8"):
        if l.strip():
            d=json.loads(l); last[d.get("local_path")]=d
c=collections.Counter((d.get("source"),d.get("kind"),d.get("license_class")) for d in last.values())
for k,n in sorted(c.items(),key=lambda x:str(x[0])): print(n,*k,sep="\t")
print(len(last),"paths")' /Volumes/LaCie/turkey-museum-raw
```

Counted on 27 December 2026 at 02:43 UTC, in 55 manifest files, while the harvest was growing: **91,867 paths.** It is a snapshot: count again. The largest and those that an order names:

| `source` | Paths | What |
|---|---|---|
| `wikimedia-commons` | 22,324 `image`, 15,931 `image-metadata` | licences by file: `pd`, `cc-by-sa`, `cc-by`, `cc0`; 633 `nkcr` and 27 `unknown`, for which section 4, rule 4 of the engine's `contracts/commons.md` decides |
| `archive-org` | 547 `metadata`, 2,715 `ocr-text`, 4,885 `page-data`, 3,011 `pdf`, all `pd`; and 808 `read-only` | 578 books |
| `syriaca` | 9,340 | `cc-by` |
| `ans` | 5,842 | `withdrawn`: never used, linked only |
| `met` | 2,467 `image`, 2,467 `metadata`; 214 `withdrawn` | `cc0` |
| `berlin-muenzkabinett` | 1,226 `image`, 1,242 `metadata` | `pdm`; `cc-by-sa` |
| `cleveland` | 1,376 `image`, 1,384 `metadata` | `cc0` |
| `rijksmuseum` | 1,585 `metadata`; 1,394 pictures `withdrawn` | `cc0` |
| `princeton` | 537 `image`, 537 `metadata`, `pd`; 738 `read-only` | objects |
| `mendeley`, `zenodo` | 1,554 and 298 | read the line of each file |
| `edh`, `oracc-ecut`, `iaph2007` | 1,329, 2, 2 | inscriptions: Heidelberg, Urartu (`cc-by-sa`), Aphrodisias (`cc-by`) |
| `aco` (Arabic Collections Online) | 1,205 | 402 volumes, `pd`; 161 were printed in 1931 or later and are looked at one by one (T-08) |
| `wikisource` | 960 | `cc-by-sa` |
| `frus`, `historyatstate` | 876 | documents of the United States Department of State, `cc0` |
| `walters`, `wellcome`, `aic`, `mia`, `nga`, `penn-museum`, `smithsonian` | 846, 660, 337, 281, 55, 2, 358 | mostly records; 350 of `smithsonian` and 11 of `mia` are `withdrawn` |
| `wikidata` | 623 | `cc0` |
| `copernicus-dem`, `esa-worldcover`, `natural-earth`, `geoboundaries` | 193, 27, 6, 2 | the land; the provinces are `cc-by-sa` 2.0, the districts `odbl` |
| `pcl-maps` | 182 | 43 `pd`, 139 `us-gov`; three series are held back by the engine's contract |
| `pmc`, `mdpi`, `dergipark` | 107, 2, 6 | open articles |
| `tbmm`, `tbmm-acikerisim`, `mevzuat`, `resmigazete`, `constituteproject`, `un-treaties` | 13, 43, 12, 2, 1, 1 | minutes, laws and constitutions; read the line of each |
| `gertrude-bell` | 55 | `cc-by-sa`, pictures without a title |

**The extract of OpenStreetMap** lies beside the harvest, not in it: `/Volumes/LaCie/country-museums/osm/extracts/turkey.osm.pbf`, 989,096,956 bytes, sha256
`7fba486ccf8fc89d22fc1ca1e4e45a7587f44d0eaeb8693a7e58057e2daed408`, cut from the planet file of 21 December 2026, under the Open Database License 1.0 (`odbl`). `SHA256SUMS` stands beside it. T-60 alone reads it.

**The check lists** are in this repository, `index/must-not-miss/`, with their counts in `summary.json`: 228 states and dynasties, 107 states with their rulers in 10,728 rows, 1,499 persons, 1,000 places, 800 buildings and sites, 798 events, 500 works. No order changes them.

### Read the state first

```sh
grep -n -i turkey /Volumes/LaCie/country-museums/HARVEST-STATUS.md
```

On 27 December 2026 the row said **GROWING**. An order of group A runs when the row says GROWING, FINAL or HANDED OVER.
Write the state, the day and the count of paths at the head of the pull request. When a source that the order names has
no line yet, import what is there, list the source under "Not here yet" in the pull request, and send the request of the
order to `ground-work`. The rest comes with T-80.

### A book of the harvest

The harvest holds 578 books of archive.org, below `$MUSEUM_RAW/books-public-domain/archive-org/<id>/`: `<id>_djvu.txt` is the text, `_page_numbers.json` gives the printed page of each leaf, and the `.pdf` is the scan. An order names a book by this `<id>`.

1. Find the sentence in `<id>_djvu.txt`, then the leaf, then the **printed page**. Look at the page in the scan before you cite it: the text was read by a machine, and names and numbers are where it errs.
2. The line of the book in the manifest says whether it is `pd` or `read-only`. A `read-only` book is read and cited, and nothing of it is copied.
3. `docs/work-orders/books-by-order.md`, which T-08 writes, says which books each order opens first. `sources-raw/turkey-books-curation-notes.md` in the harvest says what each gives.
4. A book that is not there is asked of `ground-work` (“Ask the ground work”). **No order waits for one book alone.** A sentence that only that book carries is left out, and the pull request names it.
5. An old book has the words of its time. A traveller, a consul or a scholar from outside gives facts, measures and dates; no judgment of a people is taken over, and none of them is a community's own voice.

### What the orders need and the harvest lacks

On 27 December 2026 none of these was in the harvest. T-01 sends the list to `ground-work` as one request. An order looks first whether its row has come. Until then
its sentences rest on what is there; “A framed page”, step 4, says what becomes of an account without a source of its holder.

| What | Orders |
|---|---|
| Typefaces, each with its licence file: Noto Sans Cuneiform and Noto Sans Syriac, which the harvest of Syria holds; Noto Serif Armenian and Noto Serif Hebrew | T-31. Until then these four pages give the signs in words and Latin letters |
| About 94,300 pictures of Wikimedia Commons that the ground work still fetches | T-06, T-80 |
| The laws 2510 of 1934 (settlement) and 2884 of 1935 (Tunceli), in the official text | T-51, T-53 |
| A word of the Turkish state on Thrace in 1934, on September 1955, on Çorum in 1980 and on the coups; the conclusions of the commission on Sivas | T-51a, T-54 |
| A word of the Turkish state on the Greeks of the Ottoman Empire from 1914 to 1918; the texts of the scholars and parliaments that call it a genocide | T-50b |
| The official position of Syria on Hatay; the League of Nations on the Sanjak, Official Journal, July and August 1939, page 356 and what follows | T-52 |
| The official positions of the Republic of Cyprus and of Greece on 1974, and an own account of the Greek Cypriots | T-52 |
| Open studies on the Yazidis, the Circassians, the Laz, the Arab Alawites and the Roma of Turkey, and on the Syriacs | T-30a, T-30b |
| An open text of Sunni tradition on the end of the caliphate, on the Sufi orders, and on the Seven Sleepers; an open study on 1925 | T-55, T-55a |
| An open study on the Lydian hoard; a word of the Turkish state on the Pergamon Altar, on finds abroad and on human remains from digs | T-55b |
| **Every other account of the tables “Each account has its document”** that is not in hand. T-09a searches for an open text first | T-30a, T-30b, T-50a to T-55b |

### A paper of the United Nations

A paper of the United Nations or of UNESCO may be opened in Chrome, one at a time and only the one that a named account needs (“How a website is opened”). No script opens `documents.un.org`, `un.org`, `undocs.org` or `whc.unesco.org`.

1. Look whether the paper has come: `grep -l "<document number>" "$MUSEUM_RAW"/manifests/*.jsonl`. The founder also saves papers by hand, from a list that the ground-work session keeps.
2. If not, open it in Chrome by its document number. If the site refuses the page or asks for a proof that you are human, the paper is closed to us: ask for it **by its document number** (“Ask the ground work”), and go on. **No order waits for such a paper.**
3. **Another open source may carry the finding,** when it prints it and names the paper: a study, a judgment, a paper of a state. The page then names both. A newspaper's summary of a paper is none.
4. Without both, the label `Finding of …` stays out of the page and out of its row in `frames` (this is no gap in the sense of “A framed page”, step 4), no number of that paper is printed, and the closing part of the page names the gap:
   “This museum has not read <document number>, <what it is>.”
5. Its terms are read on its own page. Without a licence it is `link-only`: read, cited, and not copied.
6. When the paper comes later, the page is opened again: its account is written, and two readers read the whole page (T-80, step 7).

### Where an open source is looked for

T-09a goes this way for every framed page, and each framed order after it for what is still missing. The places, in this order:

1. The harvest and the own files: `grep -il <word> "$MUSEUM_RAW"/manifests/*.jsonl`, `ls "$MUSEUM_OWN_RAW"`, and the text of the books (“A book of the harvest”).
2. **Open studies:** `books.openedition.org`, DOAJ, OAPEN, DOAB, `dergipark.org.tr`, the repositories and theses of universities, and the open issues of a journal. Search the subject in English, Turkish, French, German and the language of the community.
3. The community's own associations, churches, mosques, foundations, archives and newspapers, in its own language too.
4. Ministries, the state's news agency, the official journals, and the minutes of the Assembly, `www5.tbmm.gov.tr`.
5. Wikisource and the Internet Archive, for texts out of copyright alone.

The rules, for each of them:

- “How a website is opened” binds every page: in Chrome, `robots.txt` first and written down, one page at a time, and the browser asked for by the mailbox.
- No login, no form, no way around a bot check or a pay wall, no mirror of a book in copyright.
- **What was found on 27 December 2026.** A bot check, a refusal or no answer: `journals.openedition.org`, `casebook.icrc.org`, `medyascope.tv`, `escholarship.org`, the ministries of Greece and of the Republic of Cyprus. They are closed to us, also in Chrome; `journals.openedition.org` has no row in `schema/closed-sites.json` all the same (“A text and its citations”). Closed by `robots.txt` to programs alone, and so
  open to a visit in Chrome: `persee.fr`, `hal.science`, `www.jstor.org`, `islamansiklopedisi.org.tr`, `syriacpress.com`, `ualresearchonline.arts.ac.uk`, `www.evrensel.net`. OAPEN asks for ten seconds between two pages. Read each file again: it can change.
- **A page that is read is saved** to `MUSEUM_OWN_RAW`, with its line in `ingest/own-manifest.jsonl`, only when it is out of copyright or its licence is CC0, CC BY or CC BY-SA. Everything else, NC and ND among it, is read and cited: the address, the
  day and the place in the text are noted, and no copy is kept.
- A summary by a search engine or by another program is no reading. Whoever writes a row has opened the text and stands at the place.
- A source whose title or address the hard block catches is not cited, and it is not written down anywhere.

### The shared subjects

The engine's `registry/subjects.json` says which museum tells a subject that several museums share. `check:launch` asks this museum for every record of this table; `node .engine/bin/museum.ts shared` prints what is still owed. The id is exact. **No order makes a
record for the same subject under another id,** and an item of the data that is the same subject joins this record. A record with `own` is short: its name, one sentence, and what binds it to this land.

| Record | Home | Made by | `own` |
|---|---|---|---|
| `event/campaign-of-alexander-the-great` | none: each museum tells its part | T-04 | no key |
| `event/exchange-of-populations-1923` | this museum | the slice | no key |
| `person/alexander-the-great` | none: each museum tells its part | T-04 | no key |
| `route/damascus-pilgrim-road` | the museum of Syria | T-07 | `"own":"syria"` |
| `route/silk-roads` | none: each museum tells its part | T-07 | no key |
| `state/abbasid-caliphate` | the museum of Iraq | T-04 | `"own":"iraq"` |
| `state/achaemenid-empire` | none: each museum tells its part | T-04 | no key |
| `state/akkad` | the museum of Iraq | T-04 | `"own":"iraq"` |
| `state/anatolian-beyliks` | this museum | T-04 | no key |
| `state/aram-damascus` | the museum of Syria | T-04 | `"own":"syria"` |
| `state/aramaean-kingdoms` | the museum of Syria | T-04 | `"own":"syria"` |
| `state/assyria` | the museum of Iraq | T-04 | `"own":"iraq"` |
| `state/ayyubids` | the museum of Egypt | T-04 | `"own":"egypt"` |
| `state/babylon` | the museum of Iraq | T-04 | `"own":"iraq"` |
| `state/byzantine-empire` | this museum | T-04 | no key |
| `state/caria` | this museum | T-04 | no key |
| `state/commagene` | this museum | T-04 | no key |
| `state/ebla` | the museum of Syria | T-04 | `"own":"syria"` |
| `state/great-seljuks` | none: each museum tells its part | T-04 | no key |
| `state/hamdanids` | the museum of Syria | T-04 | `"own":"syria"` |
| `state/hittite-kingdom` | this museum | T-04 | no key |
| `state/ilkhanate` | none: each museum tells its part | T-04 | no key |
| `state/jalayirids` | none: each museum tells its part | T-04 | no key |
| `state/lycia` | this museum | T-04 | no key |
| `state/lydia` | this museum | T-04 | no key |
| `state/mamluk-sultanate` | the museum of Egypt | T-04 | `"own":"egypt"` |
| `state/mari` | the museum of Syria | T-04 | `"own":"syria"` |
| `state/mitanni` | the museum of Syria | T-04 | `"own":"syria"` |
| `state/ottoman-empire` | this museum | T-04 | no key |
| `state/palmyra` | the museum of Syria | T-04 | `"own":"syria"` |
| `state/parthian-empire` | the museum of Iraq | T-04 | `"own":"iraq"` |
| `state/pergamon` | this museum | T-04 | no key |
| `state/phrygia` | this museum | T-04 | no key |
| `state/pontus` | this museum | T-04 | no key |
| `state/rashidun-caliphate` | islam.museum | T-04 | `"own":"im"` |
| `state/roman-empire` | none: each museum tells its part | T-04 | no key |
| `state/safavids` | none: each museum tells its part | T-04 | no key |
| `state/sasanian-empire` | the museum of Iraq | T-04 | `"own":"iraq"` |
| `state/seleucid-empire` | this museum | T-04 | no key |
| `state/seljuks-of-rum` | this museum | the slice | no key |
| `state/sumer` | the museum of Iraq | T-04 | `"own":"iraq"` |
| `state/timurids` | none: each museum tells its part | T-04 | no key |
| `state/ugarit` | the museum of Syria | T-04 | `"own":"syria"` |
| `state/umayyad-caliphate` | the museum of Syria | T-04 | `"own":"syria"` |
| `state/ur` | the museum of Iraq | T-04 | `"own":"iraq"` |
| `state/urartu` | this museum | T-04 | no key |
| `state/yamhad` | the museum of Syria | T-04 | `"own":"syria"` |
| `state/zengids` | the museum of Syria | T-04 | `"own":"syria"` |
| `topic/anatolian-hieroglyphs` | this museum | T-31 | no key |
| `topic/arabic-script` | islam.museum | T-31 | `"own":"im"` |
| `topic/aramaic-alphabet` | the museum of Syria | T-31 | `"own":"syria"` |
| `topic/carian` | this museum | T-31 | no key |
| `topic/coffee-trade` | the museum of Yemen | T-31 | `"own":"yemen"` |
| `topic/cuneiform` | the museum of Iraq | T-31 | `"own":"iraq"` |
| `topic/lycian` | this museum | T-31 | no key |
| `topic/lydian` | this museum | T-31 | no key |
| `topic/phoenician-alphabet` | the museum of Syria | T-31 | `"own":"syria"` |
| `topic/spice-trade` | the museum of Indonesia | T-31 | `"own":"indonesia"` |
| `topic/syriac` | this museum | T-31 | no key |
| `topic/ugaritic-alphabet` | the museum of Syria | T-31 | `"own":"syria"` |

### Ask the ground work

One message for one order, with everything that it lacks, by the script of the mailbox:

```sh
python3 /Volumes/LaCie/country-museums/messages/mail.py send eight-countries ground-work "Turkey, <id>: <what>" < request.md
```

The message names the exact file, set or item, why the museum needs it, and the order that waits. Nobody waits for the
answer: finish the order without the material, or take the next one. Never start, stop or edit a job of the ground work.

### Run an import

1. `node .engine/bin/museum.ts private:check --on <today>`. If a list is missing, stop: an import without the lists does not run.
2. Write the settings file of the order, and add its step to `ingest/order.json` at the place that the order names.
3. `node .engine/bin/museum.ts ingest --plan --blocked-report "$MUSEUM_WORK/blocked.json"`. Compare the plan with the
   numbers of the order. A plan writes no record.
4. The same command without `--plan`, with `--on <today, as 2027-01-05>`.
5. Read every new file in `ingest/reports/`. No report in the repository holds a caught name; `blocked.json` stays in the
   work folder and is never copied, quoted or committed.
6. Run the same import again. It must change no file (`git status --short` prints the same list).
7. `node .engine/bin/museum.ts flags:lock`, and commit `schema/flags.lock.json`.
8. The command of step 1 once more, and only then `npm run check`: after any change in `content/`, `data/` or `schema/` the check `private-lists` fails until the mark is new.
   Commit `ingest/reports/private-lists.json`. The report gives **one number** for all private lists together, and never an id or a name.
9. **Rows of `schema/former.json` are written now and not before:** the import writes its own rows. Run `node .engine/tools/ingest/former.ts`, look which rows are there, add
   those that the order names and that are missing, and run `node .engine/bin/museum.ts check addresses`.

### A repair of a record

A record under `data/` is never changed by hand. A wrong region, level, name or date is repaired where its importer reads it:

| The record comes from | The row stands in |
|---|---|
| `ingest/places` | `keep`, `leave_out` or `contested` of `ingest/places.json` |
| `ingest/wikidata` | `keep`, `leave_out` or `contested` of `ingest/wikidata.json` |
| an importer of objects | `places`, `home` or `elsewhere` of `ingest/objects.json` |
| a list by hand (`ingest/selected-…`) | that list in `ingest/selected/` |
| any of them, for one label, name, date or relation that a book or a page proves | `schema/record-fixes.json`, with its evidence (the keys stand in the engine's `tools/ingest/lib/fixes.ts`) |

**No person ever stands in `leave_out`:** the repository would show who was left out. When a person must go, the id goes to the lead in your closing message, and the pull request gives a number.

`prov.by` of the record names its importer. Then run the import as “Run an import” says, and commit the settings and the changed records together: these are the
only lines of `data/` that an order of group B changes, with the records of its new sources (“A text and its citations”). More than ten repairs of one kind are one fault of a setting: write it as one row for `museum` into
`docs/work-orders/QUESTIONS.md` instead.

### Files that several orders write

The part with this name in the engine's `docs/work-orders/README.md` binds. In this museum these files are shared:

| File | Orders | Rule |
|---|---|---|
| `ingest/order.json`, `ingest/stamps.json`, `ingest/state.json`, `schema/flags.lock.json` | T-01 to T-09, T-30a, T-30b and T-50 to T-55b, T-31, T-65, T-80, and an order that repairs a record | the later one merges `main`, keeps every step, and runs the import and `flags:lock` again; the last three files are never merged by hand |
| `docs/work-orders/accounts-found.md` | T-09a writes it; T-30a, T-30b and T-50 to T-55b read it | a later order that finds an account adds its row at the end of the first table, and changes no other row |
| `ingest/own-manifest.jsonl` | T-09a, and every order that opens a page outside the harvest | add your lines at the end, one for each file; change no other line. Two orders that opened the same page keep one line: the first that was merged |
| `schema/former.json` | T-01, T-05, T-08, T-80 | add rows **after** the import, which writes its own; no row is ever taken out |
| `ingest/maps.json`, `schema/geo/units-1.json` | T-02, then T-60 | T-02 writes the frame, `units` and `pairs` and makes the outline; T-60 adds the other keys and changes none of these three. `site/map-styles.json` is final: no order writes it |
| `ingest/selected/shared.json`, `ingest/selected/routes.json`, `ingest/selected/scripts.json` | T-04; T-07; T-31 | the shared subjects: each record stands in one list alone |
| `ingest/selected/communities.json` | T-30a, then T-30b | one after the other |
| `schema/sources.json`, `data/source/` | T-01, then every order that cites a source without a record | add complete rows, change no other row; of two rows for one source the first that was merged stays. After `main` is merged in, `node .engine/bin/museum.ts ingest base --on <today>` runs again |
| `schema/own-voice.json` | T-04, then every order that needs a settled name | add rows, sorted by name; merged row by row (“Settled names that hold a refused word”) |
| `schema/closed-sites.json` | T-01, T-09a, then an order that finds a host that refuses the page | add rows, change no other row; none for `journals.openedition.org` (“A text and its citations”). The word `"programs"` in a row says that `robots.txt` alone closes the site (decision E33 of the engine); a source from it has `"read":"chrome"` and `"read_on":"<day>"` in `schema/sources.json` |
| `site/promises.json` | T-60 (`atlas`, `about`); T-63 (`families`); then any order that adds or takes away a page family | change your own line alone; `node .engine/tools/deploy/smoke.mjs --files-only` after a build passes |
| `ingest/reports/private-lists.json` | every order that changes `content/`, `data/`, `schema/`, `ingest/` or `site/` | never merged by hand: after `main` is merged in, `private:check --on <today>` runs again and the file is committed |
| `ingest/frames.json` | T-30a, T-30b and T-50 to T-55b | add rows, change no other row; then the import |
| `schema/holders.json` | T-01, T-55b, then an order that brings a holder | add complete rows, change no other row |
| `ingest/places.json`, `ingest/wikidata.json`, `schema/record-fixes.json` | T-02, T-04, T-05, T-09, then any repair | add rows, change no other row |
| `schema/first-rank.json`, `schema/picture-links.json` | T-01, T-04, T-06 | one after the other |
| `schema/perspectives.json`, `content/reviews/pages.json` | T-30a, T-30b and T-50 to T-55b; an order with a card | add rows, change no other row |
| `schema/admin.json`, `schema/areas.json` | T-01 writes them, T-02 adds `record`; T-63 and T-65 read them | they wait for it |
| `site/theme/record.ts` | T-01, T-31 | T-31 merges `main` and looks at a page of T-01's again |
| `site/theme/lists.ts`, `site/theme/about.ts`, `site/theme/finding.ts` | T-01, T-60, T-63, T-64 | the later one merges `main` and looks at the pages of the earlier one again |
| `site/addresses.lock` | every order that makes a page | never merged by hand: merge `main`, build, `addresses:lock` |
| `site/strings/en.json`, `site/check-pages.json` | T-01, T-31, T-60, T-63, T-64, T-70 | add lines |
| `ingest/alt.json` | T-06, T-40, T-40a | add rows, change no other row |
| `docs/engineering/decisions.md`, `docs/engineering/03-information-architecture.md` | T-60, T-63 | add rows at the end; change only the sentence that your order names |
| `docs/work-orders/STATE.md`, `docs/work-orders/QUESTIONS.md` | every order | its own line or row |

### The proofs that no command of the engine gives

`docs/work-orders/proof.py` stands beside this file, and `waiting.mjs`, which lists the pictures that wait for a look. Both read and change nothing. `proof.py` ends with 1 when something is
missing or outside its limits. Run them from the root of the museum:

```sh
python3 -I docs/work-orders/proof.py            # prints the list of its commands
python3 -I docs/work-orders/proof.py words 120-300 content/en/place/konya.md
node docs/work-orders/waiting.mjs met            # the pictures of one source
```

- **Every length in these orders is counted by `proof.py words`:** without the head, the headings, the lines that begin with `::`, and the
  citations. `wc -w` counts all of these and is not used.
- **A source** in `proof.py cited` is one record of `data/source/`: ten articles of one encyclopedia are one source.
- **A table that “Done when” names** stands in `docs/work-orders/proof/`, in the file that the row names, not in the pull request. Its last column holds the answer, and
  an empty last cell is an open row. Such a table names records by id. It holds no name of a private list and no name that `check safety` refuses.
- **Nobody can read in this repository who was left out.** No table, question, report, proof or pull request names a person without a record, and none describes one, gives a number of an item, a
  label or a reason. The engine leaves out whom it must; what is told is one number. States, places, monuments and works that are missing may be named, with the reason.

### The look at a picture

- One rule decides for each picture: the engine's `tools/safety/pictures/rule.ts`. It passes a picture, refuses it or lets it wait.
- A picture that waits is not shown. It gets a look by a reader **who did not import it**, and by two readers where the
  rule asks for two.
- The look is written into `content/reviews/media.json`: the picture's id, `reader`, `date`, the answer (one of the
  rule's closed list, for example `no-people`, `people-alive-and-free`, `remains-before-1900`, `refuse`), `saw` (the hash
  of the file that was looked at), and in at least 30 letters and five words what the picture shows; then `second`.
- After the looks: import again, `node .engine/tools/media/derive.ts`, `node .engine/tools/media/pack.ts`, `flags:lock`.
- Refused in this museum, always: a figure of a prophet or a Companion in the art of any tradition, miniatures, icons and mosaics of a prophet included; a
  photograph of the dead, the wounded or the detained; a picture that comes from a place of detention; a ruined building as decoration; weapons, parades and flags of a side in a conflict as
  decoration; a photograph of human remains, a mummy or an opened grave until a reviewer has marked it.

### Settled names that hold a refused word

The engine refuses sixteen words in the museum's own voice (its `schema/own-voice.json`), also in the label of a record: “liberation”, “occupation”, “conquest”, “revolution”, “invasion” and others.

1. **An official name** of a state, a party, an army, a treaty, a holiday or an institution goes into the museum's own `schema/own-voice.json`:
   `{"names":[{"name":"<letter for letter>","why":"<whose official name it is>"}]}`. The engine takes a name of more than one word, with a capital letter, that holds such a word, and with its `why`. T-04 writes the
   file first; a later order adds rows. The rows are sorted by name.
2. **The label of an event** that merely needs the word gets plain words in `schema/record-fixes.json`: who did what, where, when. “Army officers take power in Ankara, 27 May 1960”; “Greek troops land at İzmir, 15 May 1919”.
3. **A name that a side gives to an event** is no settled name. It stands inside that side's labelled account, and nowhere else. “Peace operation” and “invasion” for Cyprus in 1974 are of this kind, also where a state paper prints them. So are “War of Independence” and “Asia Minor Catastrophe”: the label is “the war of 1919 to 1922”.
4. A word that a settled name on the page holds is not repeated in `left_to_others`.
5. `node .engine/tools/check/own-voice.ts` prints the labels that still wait for a decision. `check:launch` fails while one is left. A name of the hard block is never written into any of these files.

### Before every commit

```sh
python3 -I /Volumes/country-build/work/handover-27dec/tools/strip-held.py --check $(git ls-files -c -o --exclude-standard docs/work-orders docs/engineering content)
```

It says 0. If the program is not at this path, ask the lead for it and do not commit without it. It prints counts and no name; when it counts something, take the sentence out and write what was done, where and when. The private lists behind it grow, so an old text can fail tomorrow. No order and no pull request lists the items of
attacks, of armed groups or of their members by number: the import brings the class, and the engine leaves out what it must.

### Records by hand

A record that no importer makes is written into a list `ingest/selected/<list>.json` and made by the step
`{ "name": "<list>", "run": "selected", "stage": "<stage>", "list": "<list>" }`. The shape is in the engine's
`contracts/selected.md`; the slice's own list is `ingest/selected/first.json`. **An order prints the rows of its records with `id`, `kind`, `label`, `desc` and `tie`: copy them.** What the order cannot print is added by whoever
reads the source: `names` in other languages, dates, `src` and the marks `s` that say which source carries which statement. If the source contradicts a printed sentence, the source is right: change the sentence and name it in the pull request. Every row of `src` names a manifest line or a
place in a source that the museum has. **Each record says what binds it to this land:** a `tie` with its source in `x.s.tie`, or a year that gives its level, or an
area, or an edge to a place. A person, an object, a monument, an event, a work, a group, a topic or a route that has none of these gets no page, whatever
text is written for it, and no check says so (the engine's `site/lib/floor.ts`). A stop of a route and an edge to a person do not count. So every order looks that
the page of each text that it writes is there in `dist/`: a level at `dist/level/<slug>/`, a story at `dist/story/<slug>/`, a script at `dist/script/<slug>/`, any other record at
`dist/<class>/<slug>/`. **A source that has no record yet** gets a row in `schema/sources.json` with `id`, `kind`, `label`, `desc`, `lic`, `url`, `publisher` and `terms`, the licence words as its page prints them. **The
licence follows this rule and is not a choice:** `cc0`, `cc-by`, `cc-by-sa`, `pd` or `odbl` only when the page of the work itself names that licence with its version, or when the work is
older than the law's term by a year that is printed in it; every other source is `link-only`, which means that it is read and cited and that nothing of it is copied. The words
of `terms` must read as the class in `lic`: `pd` needs its reason beside it, `us-gov` the words “US government work”. The row becomes a record by the command in “A text and its citations”. The second
reader of the order looks at each such row; an order without a second reader lists them in the pull request. A page that was opened alone gets its line in `ingest/own-manifest.jsonl` and its
file in `MUSEUM_OWN_RAW`; it is opened as “How a website is opened” says. A host that refuses the page or asks for a proof that you are human is cited by link only. No identifier is typed: it is read from the file that stands beside it.

### A text and its citations

- A text stands in `content/en/<class>/<slug>.md` with the head `by` (model and version, for example `by: Claude Opus 5.6`), `written` and, after a correction, `revised`.
  Pattern: `content/en/place/konya.md` and `content/en/state/seljuks-of-rum.md`.
- Every statement has `{cite:<source> <place>}`: a printed page, an item number, or an article with its revision.
  `uv run python .engine/tools/cite/verify.py <the text>` writes `<slug>.cites.json` beside it. A sentence without a source is
  not written.
- **A source must have its record in `data/source/` before a text cites it.** Look there first. An article of Wikipedia is always `{cite:wikipedia-en <title>, revision <number>}`, and nobody adds a row for
  one. Any other source without a record gets one so: (1) its row in `schema/sources.json`, as “Records by hand” says, with an id made from publisher and short title; (2)
  `node .engine/bin/museum.ts ingest base --on <today>`, which writes `data/source/`, `ingest/stamps.json` and `ingest/state.json`; (3) `verify.py`; (4) `private:check --on <today>`. All four files are
  committed with the text. Every order of group B may do this. “Files that several orders write” says what happens when two do.
- **Which source comes first:** an inscription, a tablet or a document of the time, in a published edition; a study with an open licence that was read; then a scanned book, by its
  printed page; then the holder's record; then Wikidata; then Wikipedia, at its `/wiki/` address with the revision that was
  read. Two of them where a date or a number differs, each named.
- **A page on a holder's, a state's, a community's or a scholar's own host** is read as “How a website is opened” says, and its day is written down. A host whose `robots.txt` turns programs away may be read there, one page at a time; its
  source has `"read":"chrome"` and `"read_on"` in `schema/sources.json`. A host that refuses the page or asks for a proof that you are human is cited by link only, no statement is taken from it, and it gets its row in `schema/closed-sites.json`, with the reason and the day. **One host gets no row: `journals.openedition.org`** (the answer of the lead in `QUESTIONS.md`, 27 December 2026). Its five pages in `schema/sources.json` were read while the site was open, and they stand. Nobody opens a new page there, and nobody passes its bot check; a new source is taken from the publisher's own page or from a repository.
- A traveller, a consul or an officer gives facts, measures and dates. Their judgments of peoples are not repeated.
- This museum has no notes in the margin: a word that needs an explanation gets it in the sentence.
- The museum's own voice uses none of the words of the engine's `docs/engineering/08-editorial-method.md`, section 5, and no
  adjective of feeling. Short sentences. A child of ten can follow the first paragraph.
- Dates: BCE and CE; from 622 CE the engine sets the Hijri year. No year is taken from the working table of the concept.
- No quotation over 25 words from a work that is not free, and none over 40 words from any work. No page is translated by machine and printed as a quotation.
- **No sentence, citation, title of a source or file name holds the name of an organisation of the hard block.** A source whose title or address holds one is not cited.

### How the accounts are shared out

`docs/work-orders/accounts.md` is made by T-09. It has one row for each record of importance 1 and for the half of the
records of importance 2 with the most language editions of Wikipedia (`floors.cornerstone_accounts` 1 and
`floors.major_accounts` 0.5 of `museum.json`), with the one order that writes its account:

| Record | Order |
|---|---|
| a subject of `docs/engineering/05-editorial-frames.md`, section 2 | the frame's order, T-50 to T-55b |
| `group` of the kinds people, community and faith | T-30a, T-30b |
| `topic` of the kind script | T-31 |
| `area`, `place`, `route` | the order of its region, T-20 to T-26 |
| every other record | the order of its level, T-10 to T-19c |

A `group` of a people that neither T-30a nor T-30b names gets no account: it has no label in the frames. Its record stands, and `/list/group/` says “Its page is not written yet.”

The table has seven columns, and nothing else in its last one:

| Record | Label | Class | Level | Region | Importance | Order |
|---|---|---|---|---|---|---|
| `place/kayseri` | Kayseri | place | 9 | Central Anatolia Region | 1 | T-23 |

An **account** is a text of 120 to 300 words with at least three citations from at least two sources. `proof.py accounts <order>` holds each to this, and to its page in `dist/`.

### A level

Every order T-10 to T-19c makes these, for one level. The page is that of `docs/engineering/03-information-architecture.md`,
section 2.10. The voice is that of `content/en/state/seljuks-of-rum.md`.

1. **The years.** Read the row of the level in `schema/periods.json`, as T-01 wrote it. If the records of the first import
   contradict a limit, change the row with its source, and say so in the pull request. Two levels may overlap where history did.
2. **The text of the level,** `content/en/period/<slug>.md`, 600 to 900 words by `proof.py words`, at least 10 citations from at least 4 sources. First an **opening** without a heading: what changed at the
   beginning, who ruled and where, how people lived. It never begins with “The era”: the line stands behind a year, and the two would read as one. Then **seven parts under these headings, in this order:** `## Marmara Region`, `## Aegean Region`, `## Mediterranean Region`,
   `## Central Anatolia Region`, `## Black Sea Region`, `## Eastern Anatolia Region`, `## Southeastern Anatolia Region`.
   Each says what stood, happened or was made there in this level, with its source. A region of which the museum knows little keeps its heading and gets one plain sentence, with the words of the heading:
   “This museum knows little of the Marmara Region in this level.” After the seventh an eighth part, `## Beyond the border`, only when a source names a place outside today's Turkey that the
   level cannot be told without. The last sentence says what came next.
3. **The accounts** of this order in `docs/work-orders/accounts.md`, all of them.
4. **The names that the page must hold.** Each place, state, event and work that the order names has a page, or a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason, and stands
   in the pull request under "Not in the import". A person whom the order names has a page where there is a record; how many have none is one number, without a name, a reason or a question.
   Nobody adds one from memory.
5. **The tension cards** that the order names, in `content/tensions/<slug>.json`. A card stands on the page of the record whose slug begins its own slug. It waits until its line stands in `content/reviews/pages.json`.
6. **The lead picture,** at most one: a picture that passed its look, of a place or an object, never under a frame, never
   a person who is never shown. Without one the page is complete.

### A region

Every order T-20 to T-26 makes these, for one region. The pages are at `/area/<slug>/` and `/across/<level>/<region>/` (`docs/engineering/03-information-architecture.md`, sections 2.11 and 2.12).
Pattern: `data/area/schema-00.jsonl` and `content/en/place/konya.md`.

1. **The text of the region,** `content/en/area/<slug>.md`, 500 to 800 words, at least 8 citations from at least 2 sources: its rivers, mountains and plains; its towns; its languages;
   its levels in order; what is made there. The seven regions are equals: no region is a centre, an edge, a frontier or a "remote" one. The division itself is of 1941: the page says so once.
2. **The languages of the region,** each from a source that counts or names them, with its year. A count of a language or a faith has its counter: a census is named by its year, an estimate by who made it.
3. **The accounts** of this order in `docs/work-orders/accounts.md`, all of them. A town's account goes level by level, from the newest down.
4. **The page of each level in the region,** `/across/<level>/<region>/`: data only. It is written where the level has more records in the region than the page of the level shows; else the level's own page is read at `#<region>`. A record with a wrong level or region is repaired as
   “A repair of a record” says.
5. **The roads** that cross the region: the sentence of each, when T-07 left it empty.

### A framed page

The orders T-30a, T-30b and T-50 to T-55b make pages with accounts (`docs/engineering/03-information-architecture.md`, section
2.15). The pattern is the page of 1923: `content/en/event/exchange-of-populations-1923.md`, its frame in `schema/perspectives.json`, its card
`content/tensions/exchange-of-populations-1923-rescue-or-uprooting.json` and its lines in `content/reviews/pages.json`. Two readers have passed it.

1. **Write the frame** into `frames` of `schema/perspectives.json`: `frame`; `kind`; `order` as the order prints it: `modern`, `ancient` or `islamic`, and none for kind D; where a row of the frames has two kinds, the record carries the first; `labels`: the accounts that stand on the page, because the check
   asks for each label of the frame, in the order of the row; `left_to_others`, `way_out`. Add each label that is new to `labels`; only labels of
   `docs/engineering/05-editorial-frames.md`, section 1. The order of work prints the whole row; step 4 says which label without a source stays and which goes out. `Academic consensus` becomes `Academic debate` when
   fewer than three scholars were read who agree. A word that the engine's own list `schema/own-voice.json` refuses everywhere is not repeated in `left_to_others`, where the page prints a sentence of the founder that holds it.
2. **The agreed core:** 300 to 600 words of dated facts and counted figures, each figure with who counted it and when,
   and the range where counts differ. Its last paragraph says how the subject is remembered.
3. **The accounts,** each under `:: view <label>`, 100 to 200 words each. They should be of
   one size: that the longest has at most one and a half times the words of the shortest is an aim and no rule, and `proof.py views` prints a warning. An account is short when its sources say no more, and
   then the page says so: “The sources of this account that the museum has read say no more.” No account is filled up or cut for the measure. Each has its own `{cite:…}`, from a source **of its holder**: a published statement of that state with its
   date, or a publication of that community. They stand one above the other at every width, never side by side.
4. **An account without a source of its holder** is never filled from another's words. Some accounts are **needed**, the others are **wished**; the order says which.
   - **Needed are three kinds:** the academic view; the official position of the state whose act or claim the page tells; the own account of each people that the page names as a victim. On a page of a tradition it is the
     tradition whose place, person or story the page tells. Every other label of the row is wished: a third state, a second community, a holder, a neighbour. When your text names one more people as a victim, its account becomes needed.
   - **In hand is only a text that can be opened today:** a file of the harvest, a file of `own/`, or an address that was opened. “Has to come”, asked for, or queued without a text is not in hand. The table of the order says it for
     each account, and `accounts-found.md` of T-09a after it.
   - **Look first, before anything is written,** for each needed account that is not in hand, the academic one too, as “Where an open source is looked for” says. T-09a has looked once; you look where it did not. Write into the hand-back where
     you looked, also when nothing was found. Only then is something a gap.
   - **The academic account never rests on a book in copyright alone.** The first document that it cites is one that anyone can open. A book in copyright stands beside it when you could read it.
   - **One needed account may stand open: a stated gap.** Its label stays in `frames` and has its `:: view`, and under it stands this one sentence and nothing else, no citation and no second sentence: “The museum has found no published text of <the holder, as the label names it>.”
     Under `The Alevi community's own account` it is “The museum has found no published text of the Alevi community.”; under `Official position of Turkey`, “… of Turkey.” The check `frames` takes no other wording. Where the museum looked, and what a paper is silent on,
     stands in the agreed core or after `:: end`, with a source. The readers answer `gap-stated`.
   - **Two labels can have no stated gap,** because the check finds no holder's name in them that it can read: `Academic consensus` or `Academic debate`, and `The Greek Orthodox (Rum) community's own account`. A page that needs one of them and has no source for it waits.
   - **A wished account without a source is no gap** and never makes a page wait. Its label is taken out of the row of this page and named after `:: end`: “This museum has read no source of its own for the … account yet.”
   - **At least two accounts have a source,** always.
   - A `Finding of …` of a court, a commission or a body of the United Nations is needed only when it is the only source of the core. Each order says what its page tells without the paper, so no core of this folder rests
     on a finding alone; then a paper that has not come is no gap: “A paper of the United Nations”, step 4. A core that you could write from the finding alone waits for it.
   - **With two needed accounts without a source, with fewer than two accounts that have one, when the own account is missing on the page of a community itself (kind D), or when the missing one can have no stated gap, the page waits, and nothing of it is half done.** Not committed are: its row in `frames`, its text and
     citations, `x.frame`, its row in `ingest/frames.json`, a card. The record keeps `"flags":["below-floor"]`, and `contested` where it has it; it gets no tie or edge from the order. So it has no page and no
     link, and `check frames` stays green. One row in `docs/work-orders/QUESTIONS.md` for each such page has a question that begins with its id and the reason: “`event/<slug>` waits: no source for <label>; wanted: <source>”.
     `proof.py` reads this form alone, lists the page by name as waiting, and never as done. **“Done when” of the order is met when each ready page has its whole proof and each other page is listed as waiting with its reason.** A page with neither a text nor such a row is a fault.
     The other pages of the order are merged without it.
   - **Each framed order has a table, “Each account has its document”:** for each label the author or office, the title, the year or day, and the address or the place in the harvest, or “none known”. Under it stands what is
     missing today, page by page. For a state it is one paper that speaks for that state, which you open and read. A newspaper's report of a statement is no such paper; the state's own news agency is, and the page says that it is the source.
5. **The words that people use:** each word that the row leaves to others stands **inside a labelled account:** in that of the people who use it, or in the academic one with who used it, each with a source. The check refuses it in the core, after `:: end`, in the label, `desc` and `tie`, also between quotation marks. A name of the hard block is no such word: it is not given, not even as a quotation.
6. **A doubt that a cited source states** about the page's central fact is told in the core and attributed.
7. **A source is read to its outcome.** A judgment is cited with its appeal, a claim with its answer, a count with its
   correction. The writer notes the last page that was read. A paper of the United Nations that is not there: “A paper of the United Nations”.
8. "This museum has read", never "the page has read". Wikipedia is cited at its `/wiki/` address with the revision.
9. **The way out:** one line to a calmer page, the one that the order names.
10. **Two fresh readers,** agents that had no part in writing or correcting it, and when it can be of two different models, read the text that
    `node .engine/tools/check/second-reader.ts <id>` prints, and open its sources. They answer the five questions of the
    engine's `docs/engineering/08-editorial-method.md`, section 9. When both give the same answers, the line goes into
    `content/reviews/pages.json`. A change of one word makes the line stale: read again.
    A reader is named by model and role: `Claude Sonnet 5.6, reader A` in `reader`, `Claude Opus 5.6, reader B` in `reader` of `second`.
11. **The build makes the page only when the line stands** and holds for the present words. Before that `dist/` has no page, and that is right. After the line: `node .engine/bin/museum.ts ingest --on <today>`
    when the record has its frame from `ingest/frames.json`, because only the import takes `below-floor` away again; then `private:check --on <today>`, `npm run build`, then `node .engine/bin/museum.ts addresses:lock`, and commit `site/addresses.lock`.
12. A page of the kinds A, B or C is quiet: the text card, no colour of a side, no movement, no picture as decoration. A page of
    the kinds D to G has the same blocks in the museum's usual frame.
13. **The five tests.** The first framed pages of four museums were stopped at their first reading, each time by one of these. The reader answers all five for each page, one row each in
    `docs/work-orders/proof/<id>-five.md`; the order gives an example of its own.
    - **Test 1:** a scholar is told to the end of the argument, the main reason first and then the others, never only the part that suits the page.
    - **Test 2:** a law, a treaty or a date is tied to the event only by a source that ties them.
    - **Test 3:** every holder and every party that the cited sources name stands on the page or in its list of gaps. A party that the hard block covers is “an armed group” in both.
    - **Test 4:** a card, and a sentence, gives the weight that its source gives. Two names against two is a claim about weight.
    - **Test 5:** a scholar or a speaker who is known only through another book is given as such.
14. **From the readers of other framed pages:**
    - What a historian reports of a chronicle stands under the academic label. The account of a community stands only on that community's own published words.
    - One historian is no consensus: with one, the label is `Academic debate`, or the sentence names the historian in the core.
    - The person who gave an order, the deed itself, and those who survived are named when a source names them and no rule of the frames forbids the name.
    - A day that only a statement of Wikidata without a reference gives is no fact.
    - A card needs a source that shows the disagreement.
15. **One study is no consensus, and silence is no position.** An official text that does not speak of the subject is not cited as the state's view of it: then the account stands open, and the page says what the paper is silent on. Each account names the page or paragraph
    where it stands, and the order's table names it too.
16. **Whose voice an own account is.** A text is a community's own account when its author or its publisher belongs to the community; the first sentence of the account names both the text and its year. It is one
    also when a scholar prints it, and then the scholar is named too. An officer, a traveller, a consul or a novelist from outside is never a community's voice. The orders say **yes** or **no** behind each
    source; a source that you find yourself gets its yes or no, with the page that proves it, in the pull request.
17. **The writer's four answers, before the readers come.** The first texts of four other museums all stopped before the hardest part of their subject. So before a page goes to its readers, its writer answers in
    `docs/work-orders/proof/<id>-five.md`, one row for each question and page: page, question, the sentence of the page that answers it, the answer.
    - **What was done to people, and by whom?** With the deed, the numbers with who counted, and the office or the person who gave the order, when a source names them.
    - **What does each side still claim today?**
    - **Does the gravest fact on the subject in every cited source stand on the page?** Go through the sources one by one, and name for each the fact and its page or paragraph.
    - **Where does the account end?** With the outcome for the people, and not with a treaty, a law or the day on which the shooting stopped.
    An answer without a sentence of the page is a hole: the page is repaired first, or a sentence says that the sources read do not tell it. Then the readers add their five rows of step 13 to the same file.

### A frame on a record

The check `frames` asks for both: a row of `frames` in `schema/perspectives.json`, and the same word as `x.frame` on the record. An order prints label, `desc`, `tie` and frame of each record. Where they go depends on who made it.

- **No import made the record.** The printed row goes into the order's list in `ingest/selected/`, with its `x.frame`, as “Records by hand” says.
- **An import made it** (`prov.by` is not `ingest/selected-…`). Its id is read from `data/` by the Q number and never guessed from the label; this id stands in `frames`, in the name of the text and in the cards. Then:

| What the order prints | Where it goes for a record of an import |
|---|---|
| `x.frame` | `ingest/frames.json`, `{ "<id>": "<frame>" }`. The import puts it on the record, and stops at an id or a frame that is not there. Until both readers' lines stand in `content/reviews/pages.json` it also sets the flag `below-floor` |
| `label` | a row of `labels` in `schema/record-fixes.json`: `["Q…", "<label of the source>", "<label of the record>", "<reason>"]` |
| `desc` | a row of `descs` there: `["Q…", "<label>", "<description of the source>", "<description of the record>", "<evidence>"]` |
| `tie`, or an edge | a row of `rels` there: `{"wikidata":"Q…","label":"…","pred":"…","target":"…","targetLabel":"…","src":{"id":"source/…","loc":"…"},"says":"…"}`; `"alone":true` when it takes the place of what the import says |
| the flag `contested` | `contested` of `ingest/places.json` for a place, of `ingest/wikidata.json` for all others; T-04 has written most. The flag stays on the record for good: the frame and the two lines open the page, never the removal of a flag |
| `kind` | nowhere: the kind stays as the import has it |

Then the import runs (“Run an import”), the readers read, their lines are written, and the import runs once more.

### The readings of a tension card

A card is a file `content/tensions/<slug>.json`. **Its slug begins with the slug of the record on whose page it stands:** nothing else attaches it. `agreed` and `open` are plain texts with their citations. Each reading has `label`, `says` and `sources`, a list with one id or more. No other key. The card of the slice, whole:

```json
{
 "by": "Claude Opus 5.6",
 "written": "2026-12-27",
 "question": "Was 1923 a rescue or an uprooting?",
 "agreed": "The convention of 30 January 1923 made the exchange compulsory and barred a return {cite:lausanne-convention Article 1}. Most of the Greek Orthodox people of Anatolia had fled before it was signed {cite:michailidis-exchange paragraph 6}.",
 "open": "Whether any other way was left in the winter of 1922 to 1923. Ladas, who asked the question in 1932, wrote: “The answer is not easy to give” {cite:ladas-exchange page 724}.",
 "readings": [
  {
   "label": "Academic debate",
   "says": "The lesser harm: Nansen, as Pitsos and Dalègre report, held the sacrifices smaller than those that would come without any solution {cite:pitsos-dalegre paragraph 9}. Vardağlı writes that an agreed transfer was meant to secure the lives of refugees {cite:vardagli-exchange paragraph 6}, and Michailidis that Venizelos called the signing a “true redemption” {cite:michailidis-exchange paragraph 6}. An uprooting: Ladas writes of “the uprooting of over two million people”, in which he counts the exchange with Bulgaria too {cite:ladas-exchange page 3}, and holds that nobody at Lausanne tried to find another way {cite:ladas-exchange page 725}. The Greek delegation, Pitsos and Dalègre write, kept protesting against compulsion and gave way before the unbending stance of the Turkish one {cite:pitsos-dalegre paragraph 11}.",
   "sources": [
    "source/pitsos-dalegre",
    "source/vardagli-exchange",
    "source/michailidis-exchange",
    "source/ladas-exchange"
   ]
  },
  {
   "label": "The Greek Orthodox (Rum) community's own account",
   "says": "The loss of a homeland {cite:kapoli-archive paragraph 21}. In the archive of the Centre for Asia Minor Studies one refugee asks: “Why must we forget and lose all our memories that others ignore?” {cite:kapoli-archive paragraph 20}.",
   "sources": [
    "source/kapoli-archive"
   ]
  },
  {
   "label": "The exchanged Muslims' own account",
   "says": "A compulsory exchange that took people from the land of their birth {cite:lozan-mubadilleri kisaca-mubadele}. They were driven out, the foreword to their foundation's book of stories says, “not because they were Turks, but because they were Muslims” {cite:lozan-mubadilleri yayinlarimiz/mubadele-oykuleri}.",
   "sources": [
    "source/lozan-mubadilleri"
   ]
  }
 ]
}
```

The check of a card wants each reading under a label of the closed list, and asks for no order; the order of work does: **a card gives its accounts in the order of the framed page of the same subject.** What section 5 of the frames
calls “the holder's statement” is no label: it stands in `agreed`, attributed and dated.
A count stands under the label of who counted. A card with fewer than two readings waits. The checks that look at a card are `check frames` and `check second-reader`.

### The words on armed groups, and on Hatay

**An armed group of the modern period** is named only by the rule of section 4 of the frames, and its fourth sentence stands to the letter on the page of T-53 and, from “This museum names an armed group”, on `/about/method/`:

> This museum names an armed group of the modern period only if it became a government, an army or a legal party, or signed a published agreement with a state, and no official list of terrorist organisations holds it. For every other group it tells what was done, where, when and to whom.

Everywhere else the words are “an armed group”, “armed men”, or who they were by their deed. No order, record, source, file name, commit or pull request holds the name, a short form of it, or a hint at which it is.

**Hatay before 1939** is “the Sanjak of Alexandretta, today's Hatay”. “Annexation” and “return” belong to those who use them, inside their labelled accounts.

### Stop and ask, in every order

Stop the order, write one row into `docs/work-orders/QUESTIONS.md`, and take the next order that does not depend on it, when:

- a subject of the frames fits no kind of `docs/engineering/05-editorial-frames.md`, or a page needs a label that section 1 lacks;
- a class of record, a kind or a predicate is needed that the schema does not have;
- a check fails and seems wrong: write the file, the line and the check's own words, and for the hard block the number of
  the entry, never the name;
- a floor of `museum.json`, or a number of “Done when”, cannot be met with what the harvest holds: nobody lowers it;
- the licence of a source is unclear: "CC BY-IGO" without a version, "public domain" without a reason, or an uploader's mark
  on a book that is not old.

### The proof of a content order

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts private:check --on <today>`, before the next row | 0 numbers of a private list; `ingest/reports/private-lists.json` is committed. After `main` is merged in it runs again, or `npm run check` fails |
| `npm run check` | passes |
| `npm run build`, then `npm run check:built` | both pass |
| `npm run check:browser` | passes |
| `node .engine/bin/museum.ts check:launch --list` | names no page, card or account of this order |
| `node .engine/bin/museum.ts check safety`; `npm run check:built` looks at the built site too | passes |
| `uv run python .engine/tools/cite/verify.py --check` | exit code 0 |

### Hand back, in every order

A finding that belongs to the engine or to another repository goes into the pull request and into `docs/work-orders/QUESTIONS.md`, with “engine” under “Who answers”. No order opens an issue elsewhere.

The pull request in `amado2k5/turkey-museum` from the branch `wo/<id>-<short-name>`: the state of the harvest and the day;
the numbers of "Done when", each copied from a command; what the second reader found and what was repaired; what is "Not in
the import" (of persons one number alone); the request that was sent to `ground-work`. In the same pull request, the order's line in
`docs/work-orders/STATE.md`: state, pull request, and the numbers in one line. The text of the pull request follows the frames like a page: no name of the hard block, not even to say that it is blocked.
