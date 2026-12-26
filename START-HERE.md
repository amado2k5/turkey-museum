# turkey.islam.museum: start here

**Purpose (founder, 26 December 2026).** Everything in this folder is ground work for Claude Fable 5.2, which designs,
builds and prepares the deploy of turkey.islam.museum from it. The kickoff prompt is
`docs/kickoff/fable-kickoff-prompt.md`.

**Where things live.** This folder (`/Volumes/LaCie/turkey-museum-raw`) is the working ground and the working tree of
the public repository `amado2k5/turkey-museum`. Git holds the scripts, source lists, decision records, the catalogue,
the summaries and these notes. The downloaded books, images, data and indexes stay out of git (`.gitignore` admits
only listed paths). Morocco's folder, `/Volumes/LaCie/morocco-museum-raw`, is on the same drive: read it, never write
to it, and always set `MUSEUM_RAW=/Volumes/LaCie/turkey-museum-raw` when you run a script here.

## Read in this order

1. `docs/kickoff/founder-decisions.md`: what the founder has decided (scope, contested history, language, graph
   database, recording, the door on islam.museum, the subdomain, the R2 folder) and what is still open.
2. `GROUNDWORK.md`: the scope, and every folder with its source, script, licence and use.
3. `groundwork-summary.json`: the counts measured on the disk and in the manifests (run
   `MUSEUM_RAW=$PWD python3 scripts/groundwork_summary.py` again for fresh numbers).
4. `sources-raw/decisions.md`: the judgements made while gathering: which sources to trust, licences, refusals.
5. `docs/kickoff/egypt-lessons/` and `docs/kickoff/morocco-lessons/`: two audits of egypt.islam.museum, its
   engineering lessons and hosting document, and the Morocco groundwork log.
6. `docs/kickoff/digital-turkey-museums-survey.md`, `docs/kickoff/concepts-chatgpt/concepts.md`,
   `docs/kickoff/islam-museum-survey.md`.
7. `docs/groundwork-log.md`: how this ground work was done, step by step, with what went wrong (also the playbook for
   the next country).

## State at the freeze, 26 December 2026, about 05:00 UTC

- Manifests: 34,753 lines in `manifests/harvest_manifest-*.jsonl`; the classified copy
  `manifests/harvest_manifest.classified.jsonl` gives every line a licence class (cc0 13,514; cc-by 6,964; pd 5,888; cc-by-sa 2,694; odbl 2,368; pdm 1,632; read-only 849; us-gov 484; withdrawn 226; nkcr 89;
  official 24; unicode 11; ofl 10).
- Books: 79 GB. All 402 ACO volumes (76 GB). Internet Archive items of the two book lists (579 in all) were still
  downloading (252 folders at the freeze). `index/books.sqlite` held 84 books and 48,322 pages, and was being
  extended.
- Objects and images: the Met (2,429 objects with CC0 images), Cleveland (1,384), the Smithsonian (8,145 records, no
  images), Princeton (1,275), the Rijksmuseum (1,585), the Wellcome Collection, the National Gallery of
  Art, Berlin's coins, and the Wikimedia Commons sets (still running).
- Wikidata: 307,989 items in `index/wikidata/compact.jsonl.gz`; must-not-miss lists in `index/must-not-miss/` (228
  states and dynasties, 10,351 ruler rows, and the top people, places, sites, events and works of the land).
- Gazetteer: 52,796 places in `index/gazetteer/`, 45,761 with coordinates.
- Catalogue: 304 web sources in `catalogue/web-sources.jsonl`, each resolved in
  `sources-raw/turkey-sources-resolution.jsonl`.
- Graph database: not created yet (founder's list, item 1). Secrets of `amado2k5/turkey-museum`: none set yet (item 2).

## Jobs still running at the freeze

Every one is resumable: run the same command again and it skips what its manifest records. Run each from this folder
with `export MUSEUM_RAW=$PWD` and the `HARVEST_MANIFEST` named.

| Job | Log | Resume |
|---|---|---|
| Wikimedia Commons, 187 sets (a few done) | `logs/commons.log` | `HARVEST_MANIFEST=commons python3 -u scripts/commons.py turkey >> logs/commons.log 2>&1` |
| Internet Archive books | `logs/books.log` | `HARVEST_MANIFEST=books python3 -u scripts/books.py turkey`, then `turkey-r2` with `HARVEST_MANIFEST=books-r2` |
| Book index | `logs/index-ia-books-r2.log` | `python3 -u scripts/index_ia_books.py turkey` (again after the downloads) |
| Rijksmuseum, Princeton, Berlin coins | `logs/rijksmuseum.log`, `princeton-2.log`, `ikmk.log` | the commands in `sources-raw/turkey-open-museums-report.md` |
| Image re-check by magic bytes | `logs/check-images.log` | `python3 -u scripts/check_images.py cleveland wellcome smithsonian nga ikmk met commons` |
| Git snapshots (Syriaca, then Calfa, UD) | `logs/git.log` | `HARVEST_MANIFEST=git python3 -u scripts/git_snapshot.py turkey` |
| Zenodo second list | `logs/zenodo-r2.log` | `HARVEST_MANIFEST=zenodo-r2 python3 -u scripts/zenodo.py turkey-r2` |
| TBMM minutes (Ottoman script) | `logs/tbmm-dspace.log` | `HARVEST_MANIFEST=tbmm-dspace python3 -u scripts/tbmm_dspace.py turkey` |
| Apple Vision OCR | `logs/ocr-after-morocco.log`, then `logs/ocr-worker-1.log`, `-2.log` | starts by itself when Morocco's two workers end; or `for i in 1 2; do COUNTRY=turkey nohup scripts/ocr_queue2.sh $i >/dev/null 2>&1 & done`, only while no other OCR worker runs |

After the harvests stop: rerun `python3 scripts/recheck_matches.py turkey met …` (`HARVEST_MANIFEST=recheck`),
`scripts/classify_manifest.py` and `scripts/groundwork_summary.py`, and delete the `._*` files that macOS wrote in the
harvest folders (never inside another museum's folder).

**Withdrawn on 26 December 2026, after the freeze (decisions 24 and 25):** the 5,842 lines of the American Numismatic
Society manifest (numismatics.org disallows ClaudeBot for the whole site; `scripts/ans.py` now refuses to run) and the
350 Smithsonian image files (`ids.si.edu` disallows every agent but named search engines; the CC0 records stay). Their
files are in `_withdrawn/`, out of use. The licence counts above are those of the freeze: run
`scripts/classify_manifest.py` again for the corrected ones.
