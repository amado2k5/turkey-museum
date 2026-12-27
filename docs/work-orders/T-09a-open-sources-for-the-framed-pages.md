# T-09a · Open sources for the framed pages

| | |
|---|---|
| Museum | Turkey in Layers, the museum of Turkey (`amado2k5/turkey-museum`) |
| Needs | T-01 |
| May run beside | every other order of group A: it reads the harvest and the web, and changes no record. It shares `ingest/own-manifest.jsonl` (“Files that several orders write”) |
| Model | Opus |
| Size | 26 pages with 34 needed accounts that are not in hand; at most 20 minutes a page, so 8 hours and 40 minutes at the most. Then the rows in hand: 42 pages, 5 minutes a page. Counted from the tables of the orders by `proof.py sources` |
| Second reader | yes: a fresh Sonnet opens every fifth row |

## Goal

Every page under a frame gets its accounts from texts that anyone can open. Whoever writes such a page finds a list that says which text speaks for whom, where it stands, and what it says; and what nobody could find is known before the writing begins.

## Read

- “How a website is opened”, “Where an open source is looked for”, “A framed page” (steps 1, 4, 14 and 16), “A text and its citations”, “A paper of the United Nations” and “Work folders” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, sections 1, 2 and 3.
- The table “Each account has its document” in T-30a, T-30b, T-50a, T-50b, T-51, T-51a, T-52, T-53, T-54, T-54a, T-55, T-55a and T-55b. Nothing else of these orders is needed.

## Inputs

- The harvest, by its manifests, and `MUSEUM_OWN_RAW` with `ingest/own-manifest.jsonl`.
- **The count today:** 42 pages; 16 have every needed account in hand, 10 have one gap, 16 would wait. `python3 -I docs/work-orders/proof.py sources` prints it page by page. The page of 1923 is finished and is not among them.
- **The browser.** One session at a time works in it: ask the lead for the slot by the mailbox before the first page, and give it back when you stop (“How a website is opened”).
- **Files that this order writes:** `docs/work-orders/accounts-found.md` (new), `docs/work-orders/proof/T-09a-reader.md` (new), files in `MUSEUM_OWN_RAW`, lines in `ingest/own-manifest.jsonl`, rows in `schema/closed-sites.json` for a host that asks for a proof that you are human or answers 403 (never for `journals.openedition.org`), one row in `docs/work-orders/QUESTIONS.md`.
- **Not to be touched:** `data/`, `content/`, `schema/perspectives.json`, the harvest, and the orders themselves. No page is written here.
- **Example of a row of the first table,** which T-55 has already and which is not copied:

  ```
  | `topic/the-seven-sleepers` | `As Christian tradition tells it` | needed | Michael the Syrian, Chronicle, translated by J.-B. Chabot, volume 2 (1901) | books-public-domain/archive-org/MichelLeSyrien2/ | public domain | yes: the author was patriarch of the Syriac church (title page) | p. 17 to 21: youths of Ephesus hide in a cave under Decius, one goes to buy bread with an old coin, and they wake under a later emperor | 2026-12-27 |
  ```

## Steps

1. Branch `wo/T-09a-open-sources` from `main`. Run `python3 -I docs/work-orders/proof.py sources` and keep its last three lines: they are “before”.
2. **Begin with the leads:** `/Volumes/country-build/work/design/leads/turkey-chatgpt.md`, 17 rows that ChatGPT named on 27 December 2026. A lead is no source: titles, authors and addresses can be wrong, and each one passes the same test as every other text. The writer of these orders opened most of them; what they say stands in the tables of T-51, T-51a and T-54 with its page. **Papers of the Assembly among them,** each a file with the printed pages in its viewer:

   | Subject | Paper | Address |
   |---|---|---|
   | Kahramanmaraş 1978 | sitting of 26 December 1978, printed p. 41 and 42: the minister of the interior | `https://www5.tbmm.gov.tr/tutanaklar/TUTANAK/TBMM/t18/c018/tbmm18018004.pdf#page=5` |
   | Çorum 1980 | motion 10/807 of 27 members, sitting of 2 July 2010, p. 214 to 216: arguments of members and no word of the state | `https://www5.tbmm.gov.tr/tutanaklar/TUTANAK/TBMM/d23/c074/tbmm23074128.pdf#page=37` |
   | Sivas 1993 | report of the commission of inquiry, number 369, from p. 6; its conclusions have not been read yet: read them | `https://www5.tbmm.gov.tr/tutanaklar/TUTANAK/TBMM/d19/c043/tbmm19043028.pdf#page=258` |
   | September 1955 | bill and reports, number 121: it speaks of compensation alone, and is silent on who and why | `https://www5.tbmm.gov.tr/tutanaklar/TUTANAK/TBMM/d10/c010/tbmm10010047ss0121.pdf#page=1` |
   | The army and the government | none among the leads: look in the archive of the Assembly by the years 1960, 1971 and 1980, and note what it keeps | `https://www5.tbmm.gov.tr/` |

   Rows 16 and 17 (Houshamadyan) and row 7 (suryaniler.com) were not opened.
3. Write `docs/work-orders/accounts-found.md` with its title, one sentence on what it is, and two tables under the headings `## Found` and `## Searched for and not found`. The heads, letter by letter, because `proof.py` and the framed orders read them:

   ```
   | Page | Label | Needed or wished | Document | Address | Licence | Whose account, and why | What it says on the subject | Day |
   |---|---|---|---|---|---|---|---|---|

   | Page | Label | Needed or wished | Where it was looked for | Day |
   |---|---|---|---|---|
   ```

   - **Page:** the id between backticks, as step 4 prints it. **Label:** one label between backticks, letter by letter as in the order's table; two labels are two rows. An academic row has the label that the order prints.
   - **Document:** author, title, year; for an article also its journal and number; for a text that another prints, both.
   - **Address:** the page that was opened, or `local_path` for a file of the harvest or of `own/`.
   - **Licence:** as the page itself prints it. Without a word on it: “no licence printed: read and cited, no copy”.
   - **Whose account, and why:** for an own account “yes” and the page that proves that author or publisher belongs to the community (“A framed page”, step 16); for a state the office that speaks; for a scholar the place where they teach or published.
   - **What it says on the subject:** the page or paragraph, then one plain sentence in your own words, 40 words at the most. No quotation, and none of the words that section 2 of the frames leaves to those who use them.
   - **Day:** the day on which you opened it, as `2026-12-27`.
   - No cell holds the sign `|`.
4. **Search, page by page,** in this order of the table and for the accounts of its third column. A clock stands beside you: 20 minutes a page, and then the next one, also when nothing was found. The way and its rules are “Where an open source is looked for” of the README; the last column says where to look besides.

   | Page | Order | Needed, and not in hand | Look also at |
   |---|---|---|---|
   | `group/syriacs-and-assyrians` | T-30a | `Academic debate` | the introduction of Gaunt, Atto and Barthoma, `https://mail.berghahnbooks.com/downloads/intros/GauntLet_intro.pdf`; theses on Tur Abdin and on the churches of the Syriac rite |
   | `group/yazidis` | T-30b | `Academic debate` | open theses and journals (`https://dergipark.org.tr/`), the open books of `https://books.openedition.org/` and `https://library.oapen.org/`, open articles at Cambridge and MDPI |
   | `group/circassians` | T-30b | `Academic debate` | open theses and journals (`https://dergipark.org.tr/`), the open books of `https://books.openedition.org/` and `https://library.oapen.org/`, open articles at Cambridge and MDPI; above all on the settling after 1864 |
   | `group/laz` | T-30b | `Academic debate` | open theses and journals (`https://dergipark.org.tr/`), the open books of `https://books.openedition.org/` and `https://library.oapen.org/`, open articles at Cambridge and MDPI; linguists on the Laz language too |
   | `group/arab-alawites` | T-30b | `Academic debate` | open theses and journals (`https://dergipark.org.tr/`), the open books of `https://books.openedition.org/` and `https://library.oapen.org/`, open articles at Cambridge and MDPI; studies on Hatay, Adana and Mersin |
   | `group/roma` | T-30b | `Academic debate` | open theses and journals (`https://dergipark.org.tr/`), the open books of `https://books.openedition.org/` and `https://library.oapen.org/`, open articles at Cambridge and MDPI; for the own account, which is thin, a federation of Roma associations |
   | `event/the-syriacs-and-assyrians-in-1915` | T-50a | `Official position of Turkey` | the ministry's other pages, answers to questions in the Assembly, the reply to the Swedish parliament of 2010; also two more scholars (Gaunt, Atto and Barthoma, as above) and the resolutions of the association of genocide scholars of 1997 and 2007 |
   | `event/the-greeks-of-the-ottoman-empire-1914-to-1918` | T-50b | `Official position of Turkey` | the ministry's statements of 19 May and 14 September of any year on the Greeks and on Pontus; answers to parliaments that voted on it, the Swedish one of 2010 and the Greek one of 1994 and 1998; the Ottoman notes of April and July 1914; the book of the Ottoman government of 1917, `aspirationsetagi00istauoft`. Note also, for the core, the resolution of the association of genocide scholars of 2007 and the Greek laws themselves |
   | `event/the-fire-of-izmir-1922` | T-50b | `Official position of Turkey`, `The Armenian community's own account` | telegrams of the Ankara government of September 1922 in the minutes of the Assembly, `official/tbmm/`, and in the American papers, documents 336 to 343; Armenian survivors of Smyrna whose texts are open; the site Houshamadyan |
   | `event/thrace-1934` | T-51a | `Official position of Turkey` | the minutes of the Assembly of 5 July 1934, the speech of the prime minister |
   | `event/6-and-7-september-1955` | T-51a | `Official position of Turkey` | the sitting of the Assembly of 12 September 1955; the judgment of Yassıada of 1961 |
   | `topic/hatay-1936-to-1939` | T-52 | `Official position of Syria` | the Syrian memoranda to the League of 1937 and 1938, the official journal of the Syrian Republic, the American papers of 1938 and 1939 from Beirut |
   | `event/cyprus-1974` | T-52 | `Official position of Cyprus`, `The Greek Cypriots' own account` | the American volumes `modern/frus/volumes/frus1961-63v16.xml`, `frus1964-68v16.xml`, `frus1969-76v29.xml` and `frus1969-76v30.xml`, which print notes of the government of Cyprus; the minutes of the Security Council of July and August 1974; the committee of the relatives of the missing |
   | `topic/the-army-and-the-government-1960-to-1980` | T-54 | `Official position of Turkey` | the preamble of the constitution of 1982 in its first wording, `modern/law/`; the first declaration of the army of 12 September 1980 in the Resmî Gazete |
   | `event/maras-1978` | T-54 | `The Alevi community's own account` | PİRHA's talks with witnesses and the statements of Alevi federations on the anniversaries |
   | `event/corum-1980` | T-54 | `Official position of Turkey` | the sittings of the Assembly and the Senate of July 1980; the judgment of the military court at Erzincan |
   | `topic/the-headscarf` | T-54a | `Academic debate`, `Official position of Turkey`, `The excluded women's own account` | studies on the ban of 1982 to 2013; the ministry of education and the council of higher education by their own circulars; the judgment of the constitutional court of 5 June 2008; associations of the women who were shut out, by their own sites |
   | `topic/hagia-sophia-after-1453` | T-54a | `Academic debate`, `The Greek Orthodox (Rum) community's own account` | open theses and journals (`https://dergipark.org.tr/`), the open books of `https://books.openedition.org/` and `https://library.oapen.org/`, open articles at Cambridge and MDPI; the words of the Ecumenical Patriarch of June and July 2020, on the patriarchate's own site or printed whole by a newspaper of the community |
   | `monument/house-of-the-virgin-mary` | T-55 | `Academic debate`, `As Christian tradition tells it` | the page of the shrine, the archdiocese of İzmir, the Holy See's own texts on the visits of 1967, 1979 and 2006; an article of the Austrian excavators of Ephesus |
   | `event/the-end-of-the-caliphate-1924` | T-55a | `As Sunni tradition tells it` | the speech of Seyyid Bey in the minutes of the Assembly of 3 March 1924; Rashid Rida's writing on the caliphate at Wikisource in Arabic; the answer of the scholars of al-Azhar of March 1924 |
   | `event/the-sufi-orders-in-1925` | T-55a | `Academic debate`, `As Sunni tradition tells it` | the rest of the chapter `https://books.openedition.org/editionscnrs/24126`; open studies of law 677; memoirs of a sheikh whose rights have ended |
   | `topic/the-bektashis-and-the-alevis` | T-55a | `As Sunni tradition tells it` | a dated text of a Sunni scholar of Turkey on the Bektashi order |
   | `topic/the-lydian-hoard` | T-55b | `Academic debate` | open studies of the case of 1993 and of the law of cultural property |
   | `topic/the-pergamon-altar` | T-55b | `Official position of Turkey` | the ministry's and the city of Bergama's own words on the altar, `https://kvmgm.ktb.gov.tr/` |
   | `topic/finds-from-turkey-in-museums-abroad` | T-55b | `Academic debate`, `Official position of Turkey` | the ministry's pages on returned objects, `https://kvmgm.ktb.gov.tr/`; a study that compares several cases |
   | `topic/human-remains-from-digs` | T-55b | `Official position of Turkey` | the ministry's directive on excavations, and its words on human remains |

   **Then the rows that already count as in hand,** in every framed order of this folder, files of the harvest included: open each one, and write into `## Found` with page or paragraph what it says on the subject. A document that does not speak of its subject, that nobody can read, or that speaks for somebody else counts as missing from then on, and is looked for like the others. An official position never rests on a text that is silent on the matter. One study alone is no consensus.

   **Wished accounts that the orders ask you to look at** when their page is open before you: the two judgments of the European Court of Human Rights that T-53 names; the Alevi account of Dersim (T-51); a text of an Alevi body that sees its way inside Islam, for the card of T-30a.
5. **A text counts as found** when all four are true. Otherwise go on searching, and name it in the second table with what it lacks.
   - You opened it and stand at the place that speaks on the subject of the page. A text that says one sentence on it is too little: an account has 100 words or more.
   - Its holder is the holder of the label: a scholar for the academic account; the state itself or its own news agency, with a day, for an official position; a member or a body of the community for an own account. A text of theirs that a scholar prints word for word counts, and the row names both; what a historian or a newspaper reports of them does not.
   - Anyone can open it, without a login and without paying.
   - Neither its title nor its address names an organisation of the hard block, and for the conflict since 1984 its author did not speak for a force that took part in the fighting, the state's own offices aside, whose words stand as an official position.

   Two texts for one account are two rows; more than three are not written down. For the academic account look for three scholars, because fewer make the label `Academic debate`. A wished account gets a row when you meet its text on the way; nobody searches for one.
6. **When the 20 minutes are over and an account is not found,** write its row into the second table: the places by name, in the order in which you went, the words that you searched for and in which languages, and what came nearest. This row is what a page later tells its visitors: the sentence “The museum has found no published text of …” under the label, and where it looked in the agreed core or the closing part (“A framed page”, step 4). An account that was found has no row there.
7. **Keep what may be kept,** as “Where an open source is looked for” says: a file in `MUSEUM_OWN_RAW` and its line in `ingest/own-manifest.jsonl`, in the shape of its 28 lines of the slice. The name of the file is the slug of the page, a hyphen, and a short word for the text.
8. **The second reader,** a fresh Sonnet that has not seen the search, gets `accounts-found.md` alone and opens the rows 1, 6, 11 and so on of the first table: `python3 -I docs/work-orders/proof.py sources fifth` prints them. For each it writes one row into `docs/work-orders/proof/T-09a-reader.md`: number, page, label, address, what the text says at that place in the reader's own words, and last “right” or what is wrong. It asks four things: does the address open; are author, title, year and licence as printed there; is the text the voice of its holder; does it say what the row says. **One wrong row:** repair it, and the reader opens the four rows after it too. **Three wrong rows or more:** the writer goes through the whole table again, and another fresh reader reads every fifth row, from row 2 on.
9. Run `python3 -I docs/work-orders/proof.py sources` again: its last three lines are now “after”. Write both, before and after, under the title of `accounts-found.md`. Ask `ground-work` once for what is missing (“Ask the ground work”): one row in `docs/work-orders/QUESTIONS.md` that points to the second table and names no page, because `proof.py` takes a page that is named there as one that waits, and only the order of the page may say that.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- Nobody writes a sentence of a page here, and nobody decides that a page waits: the order of the page does, after its own look.
- A blocked organisation is never written down, not as an author, not as a place where you looked, and not to say that it is blocked: “a source that the hard block stops” is enough, without its address.
- Where the engine gives an office without a name (its decision E25), the page writes the office and the date. A living private person who is no author and no speaker of a body is not named.
- No book is asked for or bought, nobody writes to an author, no account is made at any site, and no login, paywall or proof that you are human is passed.
- The same text may serve several pages: each page has its own row, with the place that speaks on its own subject.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a text seems right and its author or publisher took part in the fighting since 1984, or you cannot tell;
- two bodies of one community each say that they alone speak for it: write both rows, and ask;
- a state's statement stands only on a host that is closed to us: write the link into the second table, and ask `ground-work` for a print.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py sources` | “no fault”: every needed account that is not in hand by the tables of the orders (34 on 26 pages today) has a row in one of the two tables, every row has all its cells, a known page, a label of its order, and a day. It prints pages, in hand and waiting, before and after |
| `python3 -I docs/work-orders/proof.py sources fifth` | “no fault”: the reader's table has a row for each fifth row, and each ends with its answer |
| `grep -n -e journals.openedition.org -e casebook.icrc.org -e medyascope.tv -e escholarship.org docs/work-orders/accounts-found.md` | only rows of the second table: nothing was taken from a closed host |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check` | both pass; `ingest/reports/private-lists.json` is committed |

## Hand back

“Hand back, in every order” of this folder's README. Also: the three lines before and after; the accounts found and not found, by label; the hosts that refused us.
