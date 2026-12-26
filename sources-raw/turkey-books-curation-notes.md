# Turkey books: curation notes (Internet Archive and NYU ACO)

Written 25 December 2026 by the books ground-work agent for turkey.islam.museum. Companion to `scripts/countries/turkey-books.json` and `books-public-domain/aco/_selection.jsonl`.

## How the IA list was made

1. About 240 IA advancedsearch queries (tag + query; 1 request a second, user agent naming only islam.museum) for named works and authors: Ottoman chronicles and registers (Aşıkpaşazade, Neşri, Sadeddin, Selaniki, Peçevi, Naima, Raşid, Vasıf, Cevdet, Lütfi, Evliya, Katib Çelebi, Sicill-i Osmani, salnames, Düstur, Takvim-i Vekayi), Hammer-Purgstall, Zinkeisen, Iorga, d'Ohsson, Cantemir, Rycaut, Knolles, Creasy, Gibbons, Lybyer, Lane-Poole, Hasluck, Gibb; travellers (Busbecq, Montagu, Tournefort, Pococke, Chandler, Leake, Arundell, Hamilton, Ainsworth, Fellows, Texier, Tchihatcheff, Moltke); archaeology (Perrot-Chipiez, Ramsay, Bell, Garstang, Hittite studies, Cappadocian tablets, Phrygia, Sardis, Pergamon, Priene, Magnesia, Ephesus, Troy, Lycia, Pamphylia, Pontus, MAMA, TAM, Le Bas); Byzantine historians (Bonn corpus and translations); classical authors on Asia Minor; Seljuk and medieval sources (Houtsma's Ibn Bibi, Aflaki, Rumi, Ibn Battuta, Clavijo, Schiltberger, Matthew of Edessa, Michael the Syrian); Armenian, Greek, Syriac, Jewish and Kurdish community histories; the Young Turk era, the First World War, the War of Independence and the early Republic; official texts. Plus a full pull of IA's Ottoman-Turkish (`language:ota`) texts (2,862 items), filtered by keyword and read by hand.
2. About 560 items picked by hand (the best pre-1931 copy of each work: original printing preferred, complete multi-volume sets where IA has them), then every identifier checked through `/metadata/<id>`: existence, date, `access-restricted-item` and lending collections, PDF files, sizes.
3. Status by the Morocco rule (see the note in the JSON). 60 picks were then dropped to keep the list at 500 (below).
4. Labels: author, short title, edition and date as the item shows them; where the IA date is the series date (Loeb, Bonn, Toronto multi-volume) the label keeps the volume's own year. Volume numbers the IA metadata does not give are written as 'volume a/b/c'.

## Trust criteria (recorded for audit)

- A US-public-domain claim rests only on IA metadata (date field, Hijri/Rumi year in it, or a year in title/description; for the Toronto Salname-i Devlet volumes the Hijri year in the identifier, because their date field is blank and their description holds only 'Ceased publication 1928?').
- Undated uploads stay read-only even where their file names carry Hijri years (the vilayet salnames: e.g. `salname-Vilayet-Konya-1285-01.pdf`). They are certainly Ottoman imprints, but the rule is the metadata, so they wait for a check.
- The Türk Tarih Encümeni mecmuası volumes are read-only: the series ran into 1931, and a 1931 issue is not yet public domain in the US.
- Contested topics: sources from each side are listed and labelled as perspectives (Bryce-Toynbee 1916 and Lepsius 1919; the Ottoman government's *Aspirations et agissements révolutionnaires des comités arméniens* 1917; Oeconomos 1922 and the Pontus Black Book 1922; *Greek atrocities in the vilayet of Smyrna* 1919). None is a source for the museum's own voice.
- Hard block: nothing by, about or sympathetic to a designated organisation; no Qur'an edition (none was picked; the ACO rules also skip `mushaf`).

## Read-only items (25)

- `edirnevilyetslnm00edir`: Edirne vilayeti salnamesi (IA date: blank; no pre-1931 date in IA metadata)
- `trhiaima01ayntuoft`: Ahmed Asım Ayıntabi, Tarih-i Asım, vol. 1 (IA date: [n.d.]; no pre-1931 date in IA metadata)
- `trhiaima02ayntuoft`: Ahmed Asım Ayıntabi, Tarih-i Asım, vol. 2 (IA date: [n.d.]; no pre-1931 date in IA metadata)
- `hdavendigrvilyet00unse`: Hüdavendigar vilayeti salname-i resmisi (IA date: blank; no pre-1931 date in IA metadata)
- `turktarihencumen1911unse`: Türk Tarih Encümeni mecmuası (IA volume '1911') (IA date: 1910; no pre-1931 date in IA metadata)
- `turktarihencumen1912unse`: Türk Tarih Encümeni mecmuası (IA volume '1912') (IA date: 1910; no pre-1931 date in IA metadata)
- `turktarihencumen1915unse`: Türk Tarih Encümeni mecmuası (IA volume '1915') (IA date: 1910; no pre-1931 date in IA metadata)
- `adna-vilayeti-salname`: Adana vilayeti salnamesi (IA date: blank; no pre-1931 date in IA metadata)
- `ankarh-Vilayeti-salname`: Ankara vilayeti salnamesi (IA date: blank; no pre-1931 date in IA metadata)
- `aydin-vilayeti-salname-1319-21`: Aydın vilayeti salnamesi 1319-21 AH (IA date: blank; no pre-1931 date in IA metadata)
- `diyarbakir-vilayeti-salname`: Diyarbakır vilayeti salnamesi (IA date: blank; no pre-1931 date in IA metadata)
- `erzurum-vilayet-salname`: Erzurum vilayeti salnamesi (IA date: blank; no pre-1931 date in IA metadata)
- `kastamonu-vilayeti-salname`: Kastamonu vilayeti salnamesi (IA date: blank; no pre-1931 date in IA metadata)
- `salname-Vilayet-Konya`: Konya vilayeti salnamesi (IA date: blank; no pre-1931 date in IA metadata)
- `sivas-vilayeti-salname`: Sivas vilayeti salnamesi (IA date: blank; no pre-1931 date in IA metadata)
- `trabzon-vilayeti-salnmh`: Trabzon vilayeti salnamesi (IA date: blank; no pre-1931 date in IA metadata)
- `van-vilayet-salname`: Van vilayeti salnamesi (IA date: blank; no pre-1931 date in IA metadata)
- `salname-vilayeti-bitlis`: Bitlis vilayeti salnamesi (IA date: blank; no pre-1931 date in IA metadata)
- `turkishlettersof0000busb`: O. G. de Busbecq, The Turkish letters, tr. E. S. Forster (1927) (IA date: 1927; date 1927)
- `monumentaasiaemi0001unse`: W. M. Calder (ed.), Monumenta Asiae Minoris Antiqua, vol. 1 (1928) (IA date: 1928; date 1928)
- `hellenisminasiam0000diet`: K. Dieterich, Hellenism in Asia Minor (1918) (IA date: 1918; date 1918)
- `assyrianstheirne0000wigr`: W. A. Wigram, The Assyrians and their neighbours (1929) (IA date: 1929; date 1929)
- `TS00113`: Treaty of Sèvres (1920) (IA date: blank; no pre-1931 date in IA metadata)
- `memoirsofhalide00haliuoft`: Halide Edib, Memoirs (1926) (IA date: [n.d.]; no pre-1931 date in IA metadata)
- `turkeyinworldwar0000ahme`: Ahmed Emin (Yalman), Turkey in the World War (1930) (IA date: 1930; date 1930)

## Dropped after checking (kept as leads; 60)

Dropped to keep the list at 500, as duplicates of a better copy, or as off the Turkey scope (Persia, Greece, the Balkans): 
`lugatitarihiyeva01rifa`, `lugatitarihiyeva02rifa`, `lugatitarihiyeva03rifa`, `lugatitarihiyeva04rifa`, `lugatitarihiyeva05rifa`, `lugatitarihiyeva06rifa`, `lugatitarihiyeva07rifa`, `mecelleiumrubele03ergiuoft`, `mecelleiumrubele04ergiuoft`, `mecelleiumrubele05ergiuoft`, `salnameyidevleti00unse_0`, `salnameyidevleti00unse_1`, `Takvim-i-Vekayi`, `histoiredelempir01hammuoft`, `histoiredelempir02hammuoft`, `histoiredelempir03hammuoft`, `lifeofstratfordc00laneuoft`, `lifeofstratfordc02laneuoft`, `mohammadandynast00lane`, `lettersworksofla02inmont`, `gri_relationdunv00tour`, `gri_relationdunv01tour`, `vingtquatretabl00golegoog`, `cappadociancunei00saycrich`, `troyitsremainsna00schl`, `asiemineuredescr01chik`, `bub_gb_B1Nwi8z6pNAC`, `memoircberdieco00kiepgoog`, `voyageenasiemin00waddgoog`, `enturquiedasien00dutegoog`, `dietrkeireiseh00buscuoft`, `miletetlegolfel00thomgoog`, `ioannismalalaec00malagoog`, `ecclesiasticalhi00evag`, `historyoflaterro01buryuoft`, `historyoflaterr02buryuoft`, `geschichtederbyz00krumuoft`, `lpopebyzant02schl`, `figuresbyzantine00dieh`, `anabasisofxenoph00xenouoft`, `cu31924026460752`, `appiansromanhist02appi`, `iliadmurray01homeuoft`, `romanhistoryof00ammiiala`, `fragmentahistori01mueluoft`, `persianmysticsja00jala`, `ibnelathirichro00torngoog`, `ibnelathirichro01torngoog`, `dictionnairego00yaqu`, `athositsmonaster0000hasl`, `lalittraturesy00duva`, `JourneysInPersiaAndKurdistanVolII`, `twoyearsinkurdis00hayw`, `easternquestionf01argyuoft`, `newzealandersatg00waituoft`, `historyofbulgari00forbuoft`, `geschichtedesosm04zinkuoft`, `geschichtedesosm05zinkuoft`, `geschichtedesosm06zinkuoft`, `geschichtedesosm07zinkuoft`.

Not found on IA under the identifiers first noted (fixed or dropped): `trhininci00mehmuoft` (real id `trhninci00mehmuoft`), `sicilliosmani02sruoft` (Sicill-i Osmani vol. 2 is not on IA under that id: a gap), `peace-handbooks-v11-turkey-in-asia` (only part 2, Arabia, is on IA), `herodotuswitheng01herouoft`.

## Leads not taken

- Hammer-Purgstall, Geschichte des osmanischen Reiches, first edition (Pest 1827-35, 10 vols; many Google scans `geschichtedesos*purgoog`, `bub_gb_*`, volume numbers missing in IA metadata): the 2nd edition in 4 vols (1840) was taken instead.
- Hammer, Histoire de l'Empire ottoman, Hellert's 18-volume French translation (1835-43; `histoiredelempi*turkgoog`): dropped with Dochez's 3-volume version, the German is the original.
- Naima, Istanbul 1863-64 edition (6 vols): not found on IA; the Müteferrika 1734 printing `tarihinaima008800` is in.
- Takvim-i Vekayi: only the per-year uploads with a Hijri year in the title are in; `Takvim-i-Vekayi` (322 PDFs, undated) was dropped. Servet-i Fünun (494 PDFs, 7.7 GB) is in.
- Ali Haydar Efendi, Dürerü'l-hükkam (large), Hammer's Turkish translation, modern Turkish theses and transcriptions on IA (post-1931; read-only leads only).
- Byzantine: Bonn volumes whose author IA does not name (`corpusscriptoru*`) were left out; Malalas, Evagrius, Zonaras vol. 1-2, Theophanes vol. 2 are leads.
- Greek-script Karamanlidika and Armeno-Turkish (Turkish in Armenian script) imprints: a later search.

## NYU ACO

`scripts/aco.py` was generalised by the smallest change that works: `reasons()` hands over to a country's own function when `RULES[country]` has `reasons`, and `RULES["turkey"]` with `reasons_turkey()` was added (Morocco's rules are unchanged; they still select the same 467 records). Turkey's reasons, in order: printed in Istanbul (`printed-istanbul`), printed in Anatolia (`printed-anatolia`), a Turkey/Ottoman/Anatolian subject heading or title word (`turkey-subject`), an Ottoman title word in the transliterated title (`ottoman-title`), an Anatolian Sufi subject (`anatolian-sufi`), a first author who was Ottoman or Anatolian (`ottoman-or-anatolian-author`); the Arabic-script 880 fields are not matched (they caught imprint names such as al-Matba'a al-'Uthmaniyya in Hyderabad). 402 volumes; reasons (a volume may carry several): turkey-subject 185, printed-istanbul 155, ottoman-or-anatolian-author 105, anatolian-sufi 13, ottoman-title 11, printed-anatolia 5, site-search 1.

