# T-31 · The scripts of this land

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-08; T-09 |
| May run beside | every other order of group B; it shares `ingest/order.json`, `museum.json`, `site/theme/record.ts`, `site/strings/en.json`, `ingest/own-manifest.jsonl`, `site/addresses.lock`, `ingest/reports/private-lists.json` and, for a new source, `schema/sources.json` (“Files that several orders write”) |
| Model | Opus for the texts; Sonnet for the records, the tables of signs and the template |
| Size | 12 pages of scripts and 3 short records, counted from section 6 of the concept, section 2.1 of the design system and the registry of shared subjects; 2 short records of trades; 8 tables of signs; 1 template |
| Second reader | yes: each table of signs and each text in a script is compared with its source sign by sign, in a second run by a fresh Sonnet |

## Goal

A visitor sees which scripts people wrote on this ground and at which level: the picture signs of the Luwians, clay tablets, the letters of Lydia, Lycia and Caria, Greek, Syriac, Armenian, Hebrew, Arabic letters for Ottoman Turkish, and Latin letters today. Each page shows the signs as text and one real line that can be read.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.6 and 2.16; `docs/engineering/01-concept.md`, section 6; `docs/engineering/04-design-system.md`, section 2.1.
- “A text and its citations”, “Records by hand”, “The shared subjects” and “The proof of a content order” of this folder's README.
- `site/theme/record.ts`, `site/theme/home.ts` (the part “Scripts”) and `site/theme/level.ts`; the engine's `site/lib/scripts.ts` (the ids and directions) and the rows on typefaces in `docs/engineering/02-architecture.md`, section 5.

## Inputs

- **What each script has,** and where its sources lie. A book stands below `$MUSEUM_RAW/books-public-domain/archive-org/`, a chart below `$MUSEUM_RAW/scripts-and-languages/unicode/`, a typeface below `$MUSEUM_RAW/scripts-and-languages/fonts/`, any other path below `$MUSEUM_RAW`. Looked at on 27 December 2026:

   | Slug | Levels to look for | Sources | Typeface |
   |---|---|---|---|
   | `anatolian-hieroglyphs` | `late-bronze-age`, `iron-age-kingdoms` | Messerschmidt, `CorpusInscriptionumHettiticarum`; Garstang, `landofhittitesac00garsuoft`; the chart `U14400-anatolian-hieroglyphs.pdf`. Both books were printed before the signs were read: what they call the reading is old, and the page takes a reading only from a source of after 1950 that anyone can open | `NotoSansAnatolianHieroglyphs-Regular.ttf`: there |
   | `cuneiform` | `early-and-middle-bronze-age`, `late-bronze-age`, `iron-age-kingdoms` | the inscriptions of the kings of Urartu, `datasets/inscriptions/oracc-ecut` (T-08); Hrozný, `codehittiteprove01hroz`; the chart `U12000-cuneiform.pdf` | Noto Sans Cuneiform: missing |
   | `phrygian-alphabet` | `iron-age-kingdoms`, `persian-rule`, `roman` | Perrot and Chipiez, `historyartinphry00perriala`; Ramsay, `citiesandbishop00ramsgoog` and `citiesandbishop01ramsgoog`. Unicode has no Phrygian letters: the text stands in Greek letters, as the editions print it | Noto Serif, in Greek letters: in `site/fonts/src/` |
   | `lydian` | `iron-age-kingdoms`, `persian-rule` | the Sardis publications, `pt1sardispublica07ameruoft`; the chart `U10920-lydian.pdf` | `NotoSansLydian-Regular.ttf`: there |
   | `lycian` | `persian-rule` | Tituli Asiae Minoris, volume 1, the Lycian inscriptions (1901), `gri_33125010455224`; the chart `U10280-lycian.pdf` | `NotoSansLycian-Regular.ttf`: there |
   | `carian` | `iron-age-kingdoms`, `persian-rule` | the chart `U102A0-carian.pdf`; Perrot and Chipiez, as above, who could not read it. The reading of today is of after 1980 and has to come from an open study | `NotoSansCarian-Regular.ttf`: there |
   | `greek-alphabet` | `iron-age-kingdoms`, `persian-rule`, `hellenistic-kingdoms`, `roman`, `east-roman`, `ottoman` | Aphrodisias, `datasets/inscriptions/iaph2007`; Boeckh, `gri_33125000949897`; the chart `U0370-greek.pdf` | Noto Serif: in `site/fonts/src/` |
   | `latin-alphabet` | `roman`, `republic` | Heidelberg, `edh`; law 1353 of 1928, `modern/law/founding-laws/` | Spectral: in `site/fonts/src/` |
   | `syriac` | `roman`, `east-roman`, `ottoman` | Cureton, `ancientsyriacdoc00cure`; Michael the Syrian; Syriaca.org, `datasets/syriaca` | Noto Sans Syriac: missing |
   | `hebrew-alphabet` | `ottoman` | `texts/sefaria`; the edition of Me'am Lo'ez, `datasets/zenodo/meam-loez-of-pirqey-avot-by-itzhak` | Noto Serif Hebrew: missing |
   | `armenian-alphabet` | `east-roman`, `seljuks-and-beyliks`, `ottoman` | the notices of Calfa, `datasets/armenian-inscriptions`; de Morgan, `historyofarmenia00morg`, p. 133 and 134; the chart `U0530-armenian.pdf` | Noto Serif Armenian: missing |
   | `arabic-script` | `seljuks-and-beyliks`, `ottoman` | Halil Edhem and van Berchem, `MIFAO29`, for Sivas and Divriği; the coins and tiles of T-05; the chart `U0600-arabic.pdf` | Vazirmatn: in `site/fonts/src/` |
   | `ugaritic-alphabet` | none | the source that proves the `tie` | none: the page has no letter table |
   | `phoenician-alphabet` | `iron-age-kingdoms` | the source that proves the `tie` | none: the page has no letter table |
   | `aramaic-alphabet` | `iron-age-kingdoms`, `persian-rule` | the source that proves the `tie` | none: the page has no letter table |
- The names of the signs: `scripts-and-languages/unicode/UnicodeData.txt`, the Unicode Standard.
- The slice has no page of a script. **Example of a table of signs,** one row of `schema/alphabets/lydian.json`:

   ```json
   {"about":"The Lydian signs of the Unicode Standard, with the names that the Standard gives to them.","source":"source/unicode","loc":"10920 to 1093F","lang":"xld","signs":[{"t":"𐤠","code":"U+10920","name":"A","group":"letter"}]}
   ```

   A sign may also have `sound`, only where a source gives it, with `src` and `loc` beside it.
- Record class: `topic`, kind `script`; the two trades have the kind `history`.
- **Files that this order writes:** `ingest/selected/scripts.json`, and at the end of `ingest/order.json` its step `{ "name": "scripts", "run": "selected", "stage": "library", "list": "scripts" }`; `schema/alphabets/<slug>.json`; `content/en/topic/<slug>.md` with its `.cites.json`; `site/theme/record.ts` and `site/strings/en.json`; `scripts` in `museum.json`; typefaces in `site/fonts/src/` with their rows in `site/fonts/sources.json` and what `fonts:subset` makes of them; `site/check-pages.json`; `ingest/own-manifest.jsonl`; for a new source `schema/sources.json` and what `ingest base` makes of it; `ingest/reports/private-lists.json`; `docs/work-orders/proof/T-31-strings.md`.

## Steps

1. Branch `wo/T-31-scripts` from `main`. Write the records by hand into `ingest/selected/scripts.json`, letter by letter (“Records by hand” says what you add; each `tie` is read in a source first, and if the source says it otherwise, write what the source says):

   ```json
   {"id":"topic/anatolian-hieroglyphs","kind":"script","label":"Anatolian hieroglyphs","desc":"The picture signs in which Luwian was written in the Late Bronze Age and the Iron Age.","tie":"Inscriptions in these signs are cut into rock and stone at Hattusa and Yazılıkaya.","imp":1},
   {"id":"topic/cuneiform","kind":"script","label":"Cuneiform","desc":"The signs that scribes pressed into clay with a reed, in many languages.","tie":"Clay tablets in cuneiform were found at Kültepe and at Hattusa.","imp":2,"own":"iraq"},
   {"id":"topic/phrygian-alphabet","kind":"script","label":"Phrygian","desc":"The alphabet of the Phrygians, close to that of the Greeks.","tie":"Phrygian words are cut into the rock at Yazılıkaya in the province of Eskişehir.","imp":2},
   {"id":"topic/lydian","kind":"script","label":"Lydian","desc":"The alphabet of the Lydians in the west of this land.","tie":"Lydian inscriptions were found at Sardis.","imp":2},
   {"id":"topic/lycian","kind":"script","label":"Lycian","desc":"The alphabet of Lycia on the south coast.","tie":"Lycian inscriptions stand on tombs at Xanthos and Myra.","imp":2},
   {"id":"topic/carian","kind":"script","label":"Carian","desc":"The alphabet of Caria in the south-west.","tie":"Carian inscriptions were found at towns of Caria.","imp":2},
   {"id":"topic/greek-alphabet","kind":"script","label":"Greek alphabet","desc":"The alphabet in which Greek is written.","tie":"Greek inscriptions were found at Ephesus, Miletus and Aphrodisias.","imp":2},
   {"id":"topic/latin-alphabet","kind":"script","label":"Latin alphabet","desc":"The alphabet in which Latin was written, and today Turkish and Kurdish.","tie":"A law of 1928 introduced the Turkish alphabet in Latin letters.","imp":2},
   {"id":"topic/syriac","kind":"script","label":"Syriac","desc":"The letters in which Syriac is written, in its three hands.","tie":"The oldest Syriac inscriptions were found in and near Edessa, today's Şanlıurfa.","imp":1},
   {"id":"topic/hebrew-alphabet","kind":"script","label":"Hebrew alphabet","desc":"The square letters in which Hebrew is written, and in which Ladino was printed.","tie":"Hebrew books were printed in Istanbul.","imp":2},
   {"id":"topic/armenian-alphabet","kind":"script","label":"Armenian alphabet","desc":"The alphabet in which Armenian is written, and in which Turkish was printed too.","tie":"Armenian inscriptions stand on the churches of Ani.","imp":2},
   {"id":"topic/arabic-script","kind":"script","label":"Arabic script and its hands","desc":"The letters in which Arabic is written, and in which Ottoman Turkish was written until 1928.","tie":"Inscriptions in this script stand on mosques and schools at Konya, Bursa and Istanbul.","imp":2,"own":"im"},
   {"id":"topic/ugaritic-alphabet","kind":"script","label":"Ugaritic alphabet","desc":"The alphabet of thirty signs that was written on clay at Ugarit.","tie":"The kings of Ugarit were subjects of the Hittite kings at Hattusa.","imp":3,"own":"syria"},
   {"id":"topic/phoenician-alphabet","kind":"script","label":"Phoenician alphabet","desc":"The alphabet of twenty-two letters of the cities on the coast of Lebanon and Syria.","tie":"A long Phoenician inscription stands beside one in hieroglyphs at Karatepe.","imp":3,"own":"syria"},
   {"id":"topic/aramaic-alphabet","kind":"script","label":"Aramaic alphabet","desc":"The alphabet in which Aramaic was written from the first millennium BCE.","tie":"One of the three texts on the stele of Xanthos is in Aramaic.","imp":3,"own":"syria"},
   {"id":"topic/coffee-trade","kind":"history","label":"Coffee trade","desc":"The trade in coffee from Yemen to the ports of the Red Sea and the Mediterranean.","tie":"Coffee from Yemen was sold and drunk in Istanbul from the 16th century.","imp":3,"own":"yemen"},
   {"id":"topic/spice-trade","kind":"history","label":"Spice trade of the islands","desc":"The trade in cloves, nutmeg and pepper from the islands of Indonesia to the west.","tie":"Spices came to the Spice Bazaar of Istanbul by way of Egypt.","imp":3,"own":"indonesia"}
   ```

   Twelve of these ids are shared subjects: they are those of the registry (“The shared subjects”), and seven carry `own`. If an import made a record of the same script, its item goes into `leave_out` of `ingest/wikidata.json` (a script may stand there, a person never), so that no script has two records. **Old Turkic gets no record,** though section 6 of the concept names it: no inscription in it from this land is in the harvest, and a script stands only at a level where people wrote it here.
2. **The levels.** Give each record `["in_period","period/<level>",{"s":<n>}]` for each level of the table above for which a dated text from this land is in hand, with the source of that text. A level without such a text gets no edge. `/script/` and the pages of the levels read these edges: the slice's templates do it already.
3. **The template.** `recordPage` in `site/theme/record.ts` has no block for a script. Write `scriptBlock(store, v)`, called for `r.cls === 'topic' && r.kind === 'script'`, with the blocks 5 to 7 of section 2.16 in their order: “Its signs”, from `schema/alphabets/<slug>.json`, each sign with its name and, where there is one, its sound, marked with `lang` and the direction that the engine's table of scripts gives; “Texts”, the inscriptions and objects that the record is tied to; “Where it was written”, places by level. Without a table the first block falls away; without a text the page says “No text in this script is in the museum yet.” The words go into `site/strings/en.json` under `tl.script.signs`, `tl.script.texts`, `tl.script.noText` and `tl.script.where`. On `/script/` a row shows the name of the script in its own letters where the record's `names` have one. Add `/script/lycian/` to `site/check-pages.json` as the family `script`.
4. **The text of each of the twelve pages,** 200 to 400 words, five citations or more: when and where it is first attested in this land; its direction; who wrote in it and for what; one real line with its reading and its translation, from an inscription of T-08, an object of T-05 or a source of the table; which older script it is compared with, where a source does so. The home museum of `cuneiform` and `arabic-script` writes the whole subject: these two pages tell only what was written in this land, and the notice says where the whole is told. The three short records get no text.
5. **The tables of signs,** for the eight scripts whose typeface is there: `anatolian-hieroglyphs` (the 60 signs that the page's own text and the most frequent inscriptions of its sources use, and no more, because the block has over 580), `lydian`, `lycian`, `carian`, `phrygian-alphabet` (in Greek letters, with the source's table), `greek-alphabet`, `latin-alphabet` (the 29 letters of the law of 1928) and `arabic-script` (the 28 letters, and those that Persian and Ottoman Turkish add). Names come from `UnicodeData.txt`; its row in `schema/sources.json` is `{"id":"source/unicode","kind":"dataset","label":"The Unicode Standard: character data","desc":"The names and numbers of the signs of all scripts of the standard","lic":"open","url":"https://www.unicode.org/ucd/","publisher":"Unicode, Inc.","terms":"Unicode Terms of Use"}`, with the licence word and the terms that the manifest line gives.
6. **Typefaces come only from files that are there.** Copy the four that the table calls “there” with the licence file beside each into `site/fonts/src/`, give each its row in `site/fonts/sources.json`, and each script its entry in `scripts` of `museum.json` with the engine's id: `hluw`, `lydi`, `lyci`, `cari`. Then `npm run build` and `node .engine/bin/museum.ts fonts:subset`. The budget `fonts` of `museum.json` stays as it is: only the pages that show a script load its face.

   **Four scripts have no file:** cuneiform, Syriac, Hebrew and Armenian. Nobody downloads one: “What the orders need and the harvest lacks” of the README names them for `ground-work`, and says that the harvest of Syria holds two of the four. Until a face has come, these four pages have no table and no sign of the script in their text: the letters are named in words with their sound and their transcription, and the page says: “This museum has no typeface for this script yet, so the signs are given in Latin letters.” The real line stands in transcription with its translation, or as a picture of the object that passed its look.
7. **Two shared subjects that are no scripts,** the coffee trade and the spice trade, stand in the same list. They get no text: the home museums tell them.
8. Compare every string in a script with its source, sign by sign, in a second run by a fresh reader; write each into `docs/work-orders/proof/T-31-strings.md`: page, string, reading, source with page, first comparison, second comparison.
9. Build; look at `/script/`, each script's page and the levels Late Bronze Age, Iron Age kingdoms and Persian rule at 390 and 1440 pixels in both themes: no sign is cut, no box stands for a sign, each text runs in its own direction, and no right-to-left name turns its neighbour. `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No sign, reading or translation comes from memory. A line without a source's page is left out.
- A script stands only at the levels at which people wrote it here, never “since then”.
- “The oldest” and “the first” stand with who says it and of which find.
- **Languages of today:** Turkish and Kurdish in Latin letters are told as they are written, with the law of 1928 by its number. What was forbidden, by which law and until when, is one dated sentence with its source and a link to T-53's page once it is read; the page takes no side.
- The text of the Qur'an is never typed. A page of a manuscript is shown as an object with its holder's words.
- Whose alphabet came from whom is a scholar's sentence, with the name.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a typeface lacks a sign that a source prints;
- two editions read one line differently;
- the check `fonts` or the budget stops a page that only shows its own script.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py shared T-31` | the twelve shared subjects have their records, with the right `own`; 0 faults |
| `cd schema/alphabets && ls anatolian-hieroglyphs.json lydian.json lycian.json carian.json phrygian-alphabet.json greek-alphabet.json latin-alphabet.json arabic-script.json` | eight files; cuneiform, Syriac, Hebrew and Armenian follow with their typeface |
| `for p in script/anatolian-hieroglyphs script/cuneiform script/phrygian-alphabet script/lydian script/lycian script/carian script/greek-alphabet script/latin-alphabet script/syriac script/hebrew-alphabet script/armenian-alphabet script/arabic-script script/ugaritic-alphabet script/phoenician-alphabet script/aramaic-alphabet topic/coffee-trade topic/spice-trade; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py words 200-400 content/en/topic/anatolian-hieroglyphs.md content/en/topic/cuneiform.md content/en/topic/phrygian-alphabet.md content/en/topic/lydian.md content/en/topic/lycian.md content/en/topic/carian.md content/en/topic/greek-alphabet.md content/en/topic/latin-alphabet.md content/en/topic/syriac.md content/en/topic/hebrew-alphabet.md content/en/topic/armenian-alphabet.md content/en/topic/arabic-script.md` | each 200 to 400 words |
| `python3 -I docs/work-orders/proof.py cited 5/3 content/en/topic/anatolian-hieroglyphs.md content/en/topic/cuneiform.md content/en/topic/phrygian-alphabet.md content/en/topic/lydian.md content/en/topic/lycian.md content/en/topic/carian.md content/en/topic/greek-alphabet.md content/en/topic/latin-alphabet.md content/en/topic/syriac.md content/en/topic/hebrew-alphabet.md content/en/topic/armenian-alphabet.md content/en/topic/arabic-script.md` | 5 citations or more and 3 sources or more in each |
| `grep -c 'dir="rtl"' dist/script/lydian/index.html` and `grep -c 𐊀 dist/script/lycian/index.html` | each 1 or more |
| `node .engine/bin/museum.ts check:built fonts`, after the build | passes |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/T-31-strings.md 12` | 12 rows or more, one line for each page at the least; 0 open |
| `npm run check:browser` | passes, with `/script/lycian/` among its pages |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the table of scripts with levels, words, signs, texts and face; what waits for a source or a typeface.
