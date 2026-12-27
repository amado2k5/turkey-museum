# T-08 · The library: books, articles, inscriptions

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-02, which makes the outline; E-10; E-11 |
| May run beside | T-03 to T-07; it shares `ingest/order.json`, `ingest/stamps.json` and `ingest/state.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | Measured on 27 December 2026: `archive-org` 578 items (426 lines for reading only), 255 volumes with a page index; `aco` 402 volumes, 161 of them printed in 1931 or later; `pmc` 36 articles; `mendeley` 1,554 paths, `wikisource` 960, `zenodo` 251, `frus` 874; inscriptions: Aphrodisias 1,505, Heidelberg at most 1,323 (1,179 inside the land), Urartu at most 816 |
| Second reader | no |

## Goal

Every book, article and inscription that a page cites has its own page: title, author, year, licence, and what rests on it. A visitor can go to the printed page or to the stone.

## Read

- The engine's `contracts/library.md` and `contracts/inscriptions.md`: the rows for Turkey and the settings.
- `docs/engineering/03-information-architecture.md`, sections 2.13, 2.16 and 2.19.
- `/Volumes/LaCie/turkey-museum-raw/sources-raw/decisions.md` and `turkey-books-curation-notes.md` beside it: what each book gives, and which 25 books are for reading only.

## Inputs

- Manifest sources of the size row; `edh` (`cc-by-sa`), `iaph2007` (`cc-by`), `oracc-ecut` (`cc-by-sa`), `mdpi`, `dergipark`, `mevzuat`, `tbmm`, `tbmm-acikerisim`, `resmigazete`, `constituteproject`, `un-treaties`.
- Record classes: `source`, `work`, `object`. Example of a source: `source/loytved-konia` in `schema/sources.json`. The slice has no example of `work` and of an inscription: see the engine's `fixture/data/work/test-00.jsonl` and `contracts/inscriptions.md`, section 5.
- **Files that this order writes:** `ingest/library.json`, `ingest/article-titles.jsonl`, `schema/official-law.json`, `ingest/inscriptions.json`, two steps in `ingest/order.json`, `docs/work-orders/books-by-order.md`, `docs/work-orders/proof/T-08-inscriptions.md`.
- Not to be touched: the sources of T-01 and of the slice.

## Steps

1. **The tool first:** `for t in .engine/tools/ingest/library.ts .engine/tools/ingest/inscriptions.ts; do if ! test -f $t; then echo $t; fi; done` prints nothing. If it names a file, the pin does not yet hold the version with E-10 and E-11: stop, write one row into `docs/work-orders/QUESTIONS.md`, and take another order. Read the state. Count the lines of `archive-org`, `aco` and `pmc`.
2. Write `ingest/library.json`: `v` 1; `off` []; `datasets`: the `source_id` prefixes of the items of Zenodo and Mendeley that are articles or tables of finds; `works`: {}. Write `ingest/article-titles.jsonl` with one row for each article whose file has no title: title, authors, journal, year, address, licence, each read on the article's own page, which is opened as “How a website is opened” of this folder's README says.
3. **`schema/official-law.json`:** Turkey's Law No. 5846 on intellectual and artistic works, article 31, leaves officially published laws, regulations and court decisions free. The text stands in `modern/law/founding-laws/` (law 5846): copy the article's number and its words from there. By it the constitutions of 1876, 1921, 1924, 1961 and 1982 and the founding laws may be quoted in Turkish. A translation belongs to its translator: read and cite.
4. Of the 402 volumes of Arabic Collections Online 161 were printed in 1931 or later: they get a record and a citation, and no page of them is copied. The page index of the harvest is for reading only and is opened with `?mode=ro`: numbers of pages may come from it, and never a text.
5. Write `ingest/inscriptions.json` with the defaults and `sites` {"iaph2007":{"place":"place/aphrodisias","pleiades":"638753"}}. `edh` and `oracc-ecut` stand under a share-alike licence: their records go into data files of their own, `data/*-by-sa.jsonl.gz`, with the licence at their head. The file of Aphrodisias says CC BY 2.5 and asks for a link to `http://insaph.kcl.ac.uk/`: the file wins over the line of the manifest. The 7,589 notices of Calfa on Armenian inscriptions were read by a machine and are **not** imported; they may lead a writer to the printed book.
6. Add the steps `library` and `inscriptions` after the routes. Plan, import.
7. **Ten inscriptions are compared with their data file,** in `docs/work-orders/proof/T-08-inscriptions.md`: number, place, language, the first line as the file has it, the first line as the page has it, and last “same” or the difference: four of Aphrodisias, three of Heidelberg, three of the kings of Urartu.
8. For each book that a content order names, look whether its title page and its text are there. What is missing goes into one request to `ground-work`: the item, and the pages that are cited.
9. Write `docs/work-orders/books-by-order.md`: a part `## T-…` for each order from T-10 to T-55b with the sources of the harvest that serve it, by `source/…` id: the travellers by region, the excavation reports by site and level (Boğazköy, Sardis, Pergamon, Ephesus, Troy, Zincirli, Miletus), the articles of `pmc` on Göbekli Tepe, Çatalhöyük, Aşıklı Höyük and the Hittites by level, the laws by year. The content orders read this list first.
10. **Whose voice a book is,** in the same file under `## T-30a` and `## T-30b`: for every book on a community the file says **yes** or **no**, with the page on which the author says who they are; a book about a community by somebody else is a no. The harvest has no own book of Yazidis, Circassians, Laz, Roma, Arab Alawites or Jews. For the Armenians, the Greeks and the Syriacs begin with `chroniquedematt00mattgoog`, `historyarmenia01avdagoog`, `martyrdomofsmyrn00oecouoft`, `chroniquedemiche01mich`, and for the Bektashis with `lessaintsdesderv01jalauoft` of the Mevlevis as the example of an own book of another order.
11. Import again, check, build, `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A source whose title or address the hard block catches has no record and is not cited.
- Read and cite only, no copy of text or picture: every licence with NC or ND; an Arabic book of 1931 or later; the files of class `read-only`.
- A transcription by a third party is a citation only. The text of the Qur'an is never typed.
- No quotation over 40 words from any book, and none from a book that is not free beyond 25.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a book has no title page in the harvest and another edition would fit;
- two editions of one inscription read it differently and a page wants to print it.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py count ingest/base source least=50` | 50 or more: the sources of T-01, and those that another order has added since |
| `python3 -I docs/work-orders/proof.py count ingest/library source least=1` | one record for each distinct work of the inputs; the plan's number and this one are the same |
| `grep -c '^## T-' docs/work-orders/books-by-order.md` | 37: one part for each order from T-10 to T-55b; a part without a source names the request |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-08-inscriptions.md 10` | 10 rows, 0 open |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and made again after `main` is merged in |

## Hand back

“Hand back, in every order” of this folder's README. Also: sources by licence class; the request to `ground-work`; inscriptions by script, for T-31.
