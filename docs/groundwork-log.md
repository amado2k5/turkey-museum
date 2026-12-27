# How the Turkey ground work was done: a log and a playbook for the next country

Kept by Claude Code (Opus 5.5) for the founder, from 26 December 2026. It follows Morocco's playbook
(`docs/kickoff/morocco-lessons/groundwork-log-morocco.md`) and records every step in order: what was run, which
prompts went to Gemini and ChatGPT, what went wrong and how it was fixed.

## The path, step by step

| # | Step | What was done | Output |
|---:|---|---|---|
| 1 | Founder questions first | One card, before any work: place and time, contested topics, language, graph database | `docs/kickoff/founder-decisions.md` |
| 2 | Working tree | `/Volumes/LaCie/turkey-museum-raw`, the working tree of the new public repository `amado2k5/turkey-museum`; Morocco's `.gitignore`, licence and check workflows | |
| 3 | Reuse Morocco's harvesters | Morocco's `scripts/` copied; the OCR queue, OCR loader, summary and gazetteer made country-neutral; Turkish labels added to the gazetteer; GeoNames optional | `scripts/` |
| 4 | One manifest per harvester | `common.py` writes `manifests/harvest_manifest-<name>.jsonl` when `HARVEST_MANIFEST=<name>` is set and reads them all; the classifier and summary read them all (Morocco lesson: helpers rewrote one shared file) | `scripts/common.py` |
| 5 | Country settings | Wikidata Q43 with the Hittites, Hatti, Urartu, Phrygia, Byzantium, the Seljuk Empire, the Sultanate of Rum and the Ottoman Empire; Anatolia and East Thrace as extra areas; sultan, grand vizier, president and prime minister as positions; museum search words; ids resolved with the Wikidata API, not guessed | `scripts/countries/turkey.json` |
| 6 | robots.txt before the first request | Every download host's robots.txt read first (Morocco lesson). Geofabrik disallows `*.osm.pbf`: no OSM extract for Turkey | |
| 7 | Files | Places, periods, fonts and Unicode charts for Old Turkic, Anatolian hieroglyphs, Lycian, Carian and Lydian; Copernicus DEM (143 tiles), ESA WorldCover (28), NOAA GHCN (59 stations) | `turkey-files.json`, `turkey-r3-files.json` |
| 8 | Wikidata | The backbone query: 300,963 items | `wikidata/` |
| 9 | islam.museum's own records | 9,083 records on main that touch Turkey; 1,957 about Turkey itself | `existing-museum/turkey-records.jsonl` |
| 10 | Helpers in parallel | Three helpers from the start, on different hosts: books and ACO; museums, coins and Commons; data, maps and modern sources | `sources-raw/turkey-*-report.md` |
| 11 | Source research, ChatGPT | The sources prompt rewritten for Turkey, pasted as a text block in one chat with browsing | `chatgpt-sources-prompt.md` |
| 12 | Source research, Gemini | The sources prompt in three inline batches, each in a new chat | `gemini-sources-prompt.md`, `sources-raw/gemini-*-turkey.*` |
| 13 | Wider Wikidata pass | `wikidata_extra.py turkey`, from every historical state, after wars and periods were taken out of the state list: 7,034 more items; the compact file keeps labels in Turkish, Ottoman Turkish, Kurdish, Zazaki, Greek, Armenian, Georgian, Laz, Persian and Ladino too | `index/wikidata/compact.jsonl.gz` (307,989 items) |
| 14 | Must-not-miss lists, filtered to the land | `must_not_miss.py turkey` with the `land` block of `turkey.json`: 228 states and dynasties, 10,351 ruler rows, the top people, places, sites, events and works that lie in, come from or ruled today's Turkey | `index/must-not-miss/` |
| 15 | Cross-library | The Egypt library index (read only) searched for Turkey's place and state names | `index/egypt-books-turkey-relevant.json` |
| 16 | Digital museums survey | A helper read the Turkish and foreign museums, archives and projects | `docs/kickoff/digital-turkey-museums-survey.md` |
| 17 | OCR queued behind Morocco | Two Apple Vision workers at most on the machine: Turkey's start by themselves when Morocco's two end | `logs/run-ocr-after-morocco.sh` |

## What went wrong, and how it was fixed

- **Geofabrik's robots.txt disallows `*.osm.pbf`.** Morocco's extract (`places/osm/morocco-latest.osm.pbf`) was fetched
  before this was noticed, like GeoNames before it. For Turkey no OSM extract was fetched; the gazetteer is built from
  Wikidata alone, and geoBoundaries gives the administrative areas.
- **The gazetteer's one big Wikidata query was cut off** at the server's time limit (truncated JSON, then HTTP 500).
  Fixed: the settlements are asked for type by type (`scripts/gazetteer.py`).
- **Gemini declined batch 3 twice** ("I'm having a hard time fulfilling your request") after giving six checked rows;
  not pushed further. ChatGPT's single chat covered the same ground (165 rows, 161 checked).

- **Gemini answered without search.** The first batch came back as a Python script whose 110 entries all say "search
  disabled". Fixed: the script is parsed as data with Python's `ast` (never run), and later batches ask for Google
  Search and plain JSONL first.
- **Copying long answers.** The page's own copy button puts a code block on the clipboard; `pbpaste` saves it to a file
  without passing through the conversation.

- **Wars and periods in the state list.** The state list holds World War I and II and periods such as the "Crisis of
  the Third Century", because Wikidata types them as historical periods. Walking out from them through "conflict"
  pulled in about 100,000 soldiers. Fixed: `wikidata_extra.py` drops wars, battles, periods and events from the list it
  walks from, and lists each state once.
- **The must-not-miss lists were the backbone's most famous items, not the land's.** The first lists began with
  Michael Jackson and Madonna, and Babylon, Pompeii and Rome. The backbone holds anything with a tie to Turkey: a
  concert, an ambassador, an empire's far provinces. Fixed: a `land` block in the country file. A place belongs to the
  land by today's country (P17) or by a point inside the box, never by a past empire, and the test never walks through
  a state, because Rome, Mecca and Cairo all name the Byzantine or Ottoman Empire as a country. A person belongs by a
  birth or death place in the land or by citizenship of one of the land's states; an event by its place or its
  participants; a work by its origin, place or author. Without a `land` block the script behaves as before.
- **Offices dated outside the state's life** (Egypt's decision D354): the Ottoman list began with Avicenna and Nizam
  al-Mulk, holders of the generic office of vizier. Ruler rows that start more than 25 years before a state begins, or
  after it ends, are dropped.
- **Check that a wait loop cannot match itself.** `pgrep -f name` inside a shell command whose own text contains `name`
  never ends. Wait on a process id, or match `[s]cripts/name.py`.

## For the next country

**Iraq is next (founder, 26 December 2026), and it does not start until the Turkey prompt and every other piece of the
Turkey ground work is ready for Fable.**

What to do the same way, and what to change, for Iraq:

1. **Founder questions first**, in one card: place and time (today's Iraq, every era, from the Neolithic of the
   Zagros and Sumer to today), contested history (the Ba'th years, the Kurdish region, Halabja and the Anfal, the wars
   since 1980), language, graph database, recording.
2. **Copy Turkey's `scripts/`, not Morocco's**: they take the country everywhere and carry the fixes (one manifest per
   harvester, the gazetteer queried type by type, the land filter, the wider pass without wars and periods, the
   compact languages, the word-bounded licence pattern, the drive's errno 70 retry). Write `iraq.json` with a `land`
   block and `position_states` from the start, and check every Q-id through the API.
3. **Read `robots.txt` before the first request to any host.** Skip GeoNames' dump host and Geofabrik's extracts.
4. **Three helpers from the start, on different hosts** (books and ACO; museums, coins and Commons; data, maps and
   modern), then a fourth for the chatbots' rows and a fifth for the digital-museums survey. Ask each for its report
   while long jobs still run: Commons alone runs for many hours.
5. **Harvest by place.** Iraq's objects are mostly in museums abroad (the Met, the British Museum, the Louvre, Penn,
   the Oriental Institute): the place words matter more than the departments. Cuneiform corpora (CDLI, Oracc, ETCSL)
   need their own harvesters; check each licence.
6. **The hard block weighs more for Iraq.** Several blocked organisations were active there after 2003. Harvest the
   modern period from academic, UN and official sources only, and screen every image set and FRUS-style volume.
7. **OCR is the bottleneck.** Two Vision workers on the machine at most; queue Iraq's behind Turkey's and say so in
   the prompt.
8. **The prompt**: start from Turkey's `docs/kickoff/fable-kickoff-prompt.md`. Rewrite sections 1, 2, 3c, 4 (the
   rules on depiction, human remains and the hard block for Iraq's material), 5c (cuneiform, Syriac, Arabic, Kurdish,
   Neo-Aramaic scripts) and 10 (the door after Turkey's), and carry the rest.

**After the freeze, 26 December 2026 (founder: "Fix Turkey too").** Iraq's ground work showed that a site naming
ClaudeBot in its `robots.txt` is not harvested under another name. Turkey had two such harvests: the American
Numismatic Society (5,842 manifest lines, withdrawn; `scripts/ans.py` now refuses to run) and the Smithsonian's image
host `ids.si.edu`, which disallows every agent but named search engines (350 images withdrawn; the CC0 records from the
AWS bucket stay). Both robots files were read again that day. Decisions 24 and 25; files in `_withdrawn/`.

**27 December 2026: fuller ruler lists, and no states among the events.** Wikidata often ties a ruler to a state only in words
("third sultan of ..."), not by a formal link. `scripts/must_not_miss.py` now reads those words and follows crowned fathers and sons. Such
rows carry `linked_by`: they are leads, to be checked against a source before a page calls the person a ruler. A name that a state shares
with a region stands under `region:<id>`. Former states no longer stand in the list of events. Work orders written before this day quote the older counts.
