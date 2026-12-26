# Digital museums and collections of Turkey: a survey for turkey.islam.museum

Checked 25 December 2026 (local time; some servers stamped their replies 26 December, UTC). Written for the architect, Claude Fable 5.2. For each project I read the home page and one or more inner pages, called public APIs where there are any, and ran web searches where a site refused automated reading. Nothing was downloaded beyond single HTML pages, JSON API answers and counts; I did not log in, register or fill in any form. It follows the shape of `/Volumes/LaCie/morocco-museum-raw/docs/kickoff/digital-morocco-museums-survey.md`. Scope follows `docs/kickoff/founder-decisions.md`: today's Turkey (Anatolia and Eastern Thrace), every era.

**Status labels:** *live* means I read it today. *bot-refused* means the site answered 403 or 429, or showed a "Just a moment" challenge, so it is probably up, but the details come from search results until someone checks in a browser. *did not answer* means a DNS failure or a connection timeout today. Several Turkish state hosts resolved but never answered from the network I used; they may refuse traffic from abroad (unverified). *second-hand* means I took the fact from a search result or a press report, not from the source itself. *unverified* marks any claim I could not confirm.

**Quotations** are kept short and mostly limited to licence and copyright notices. Turkish notices are quoted in Turkish with a translation.

## Key findings

1. **No one tells Turkey's whole story online, in one place.** The Ministry of Culture and Tourism runs a ticketing site (muze.gov.tr), a culture portal and a virtual-museum page, but none has an object catalogue. Its national inventory system, MUES, is an internal management tool; I found no public front for it ([mues.ktb.gov.tr](https://mues.ktb.gov.tr/TR-399353/about-the-mues-project.html)). English Wikipedia's "Timeline of Turkish history" starts in 1600 BCE with the Hittites, so it leaves out Göbekli Tepe and Çatalhöyük. Most entries carry no citation, and none has a Hijri date ([page](https://en.wikipedia.org/wiki/Timeline_of_Turkish_history)).
2. **Turkish content is closed.** These all print "all rights reserved" or keep images behind fees: the Kültür Portalı ("Tüm hakları saklıdır"), the virtual-museum site, the National Palaces (Topkapı, Dolmabahçe), the National Library, the TDV encyclopedia ("Her hakkı mahfuzdur"), Pera and Rahmi Koç. Koç University charges per image under the Ministry's revolving-fund tariff, for example 50 TL a pose for a rare manuscript ([price schedule](https://librarydigitalcollections.ku.edu.tr/en/how-to-use/materials-usage/)).
3. **The best open Turkish dataset is independent.** Kültür Envanteri, run by volunteers since 2019, shows 87,953 cultural assets, 11,111 persons, 1,811 institutions and 102,030 images. Its place hierarchy runs down to the neighbourhood. Its data is **CC BY-SA 4.0** and each image carries its own licence ([kulturenvanteri.com](https://kulturenvanteri.com/), [licence page](https://kulturenvanteri.com/lisans), last updated 27 Nov 2026). Its records are built to match Wikidata.
4. **The big Ottoman paper archives are huge, but you must sign in.** The State Archives catalogue needs a researcher account or e-Devlet ([katalog.devletarsivleri.gov.tr](https://katalog.devletarsivleri.gov.tr/)). Press reports say 30 million+ documents are digitised, out of about 95 million documents and 400,000 registers in the Ottoman Archive (second-hand). The Türkiye Manuscripts Institution's portal is reported to hold about 485,000 digitised manuscripts and rare printed works, with free membership needed to download (second-hand).
5. **Some of the best record models are Turkish, and they are closed.** Three examples:
   - The Topkapı manuscript catalogue records the palace library (Hazine, Revan, Bağdat and others), the copyist, and the dates of authorship and copying, each in both Hijri and Gregorian ([National Palaces](https://www.millisaraylar.gov.tr/Hizmetler/YazmaEserler)).
   - The Sakıp Sabancı Museum's CONTENTdm records name the calligrapher, illuminator, binder and tughra-maker, and record the provenance. A public API answered today and gave 17,191 records in its Ottoman manuscripts and collectors portal. Every record says "© … Tüm hakları saklıdır" (all rights reserved).
6. **Communities' heritage is mapped by civil society, not the state.** The Hrant Dink Foundation maps Armenian, Greek, Syriac and Jewish buildings in Anatolia; secondary sources give nearly 10,000 buildings. Houshamadyan reconstructs Ottoman Armenian town and village life, province by province. The Lozan Mübadilleri Vakfı keeps the memory of the 1923 population exchange. The Kurdish Institute of Paris holds 6,423 monographs on the Kurds in 23 languages. None of these is linked to the state museums.
7. **Places down to the village exist, in pieces:**
   - the TAY Project's inventory of archaeological settlements (since 1993; last updated 23 April 2025);
   - Nişanyan's settlement inventory of current and former place names;
   - two open Ottoman gazetteers on Zenodo. Kabadayı et al. list 16,296 populated places (CC BY 4.0); Will Hanley's is built from Tahir Sezen's *Osmanlı Yer Adları*;
   - iDAI.gazetteer, whose API lists 46,904 populated places and 719 archaeological sites under Türkiye;
   - Syriaca.org's multilingual gazetteer (CC BY 4.0).

   No one joins them.
8. **The open images are abroad.**
   - **Our own harvests on the LaCie:** the Met (CC0; 1,489 records kept) and Cleveland (CC0; 1,384).
   - **Europeana:** 176,932 results for "Turkey OR Türkiye OR Turquie OR Türkei", 117,851 of them openly reusable (API, today).
   - **Berlin (SMB):** 9,249 results for "Türkei". The museums aim for public domain and allow CC BY-SA images to be reused commercially.
   - **The V&A:** 3,240 objects with Turkey as place, 2,157 of them with images. Its terms cap images at 768 px and bar caching API content beyond four weeks.
   - **The Louvre:** text is under the Etalab open licence, but commercial image use is paid.
   - **Closed:** the Hermitage and the David Collection are all rights reserved.
9. **3D and virtual tours are uneven.** The Ministry's virtual-museum site lists 59 entries ([sanalmuze.gov.tr](https://www.sanalmuze.gov.tr/)). The Hagia Sophia site has a 360° tour from 19 points. Open Heritage 3D's 14 Turkish datasets are all from two sites: 13 come from Çatalhöyük and one from the Church of the Redeemer at Ani ([openheritage3d.org/data](https://openheritage3d.org/data)).
10. **Contested history is told in separate places, by each side.** Each institution gives its own account:
    - Türkiye's foreign ministry has an overview of "the events of 1915".
    - The Armenian Genocide Museum-Institute in Yerevan runs a chronology, maps and survivors' stories, in five languages including Turkish.
    - Turkish official sources call Cyprus 1974 a "Peace Operation", the Republic of Cyprus calls it an invasion (second-hand).
    - The Hagia Sophia site presents the 2020 change of status through the 1462 endowment charter.

    No digital museum puts these accounts side by side, labelled and cited. That is the gap the founder's decision on labelled perspectives fills.

## 1. The projects at a glance

| # | Project | URL | Owner | Periods | Languages | Licence | Status |
|---|---|---|---|---|---|---|---|
| 1 | muze.gov.tr (Müze Kart, MuseumPass, e-ticket) | muze.gov.tr | Ministry of Culture and Tourism, DÖSİMM | All, by site | EN/TR | No notice found; treat as © | live |
| 2 | Istanbul Archaeology Museums | muze.gov.tr IAR01; istanbularkeoloji.gov.tr | Ministry | Prehistory to Ottoman | EN/TR | — | ticket page live; own domain certificate mismatch |
| 3 | Museum of Anatolian Civilizations, Ankara | muze.gov.tr AMM01 | Ministry | Palaeolithic to Classical | EN/TR | — | ticket page live; own domain did not answer |
| 4 | Ephesus | muze.gov.tr EFS01 | Ministry | Classical to Byzantine | EN/TR | — | live |
| 5 | Museum of Turkish and Islamic Arts (TİEM) | muze.gov.tr TIE01; tiem.gov.tr | Ministry | Umayyad to Ottoman | EN/TR | — | ticket page live; own domain did not answer |
| 6 | Hagia Sophia (mosque site) and Hagia Sophia History and Experience Museum | ayasofyacamii.gov.tr; muze.gov.tr YSM01 | Directorate of Communications; Ministry | Byzantine to today | TR/EN; museum 23 audio languages | No notice found | live |
| 7 | Topkapı Palace and the National Palaces | millisaraylar.gov.tr | Presidency, Directorate of National Palaces | 1460s to 1920s | TR/EN | © 2023 all rights reserved | live; topkapisarayi.gov.tr did not answer |
| 8 | Kültür Portalı | kulturportali.gov.tr | Ministry | All | TR | © 2026 Tüm hakları saklıdır | live |
| 9 | Sanal Müze (virtual museums) | sanalmuze.gov.tr | Ministry, General Directorate of Cultural Heritage and Museums | 59 sites | TR | © 2026 Tüm hakları saklıdır | live |
| 10 | MUES (Museum National Inventory System) | mues.ktb.gov.tr | Ministry | All | TR/EN | Internal system | project pages only |
| 11 | Pera Museum | peramuzesi.org.tr | Suna and İnan Kıraç Foundation | Prehistory to early Republic | TR/EN | © 2026 Tüm Hakları Saklıdır | live |
| 12 | Sakıp Sabancı Museum and digitalSSM | sakipsabancimuzesi.org; digitalssm.org | Sabancı University | 14th–20th c. | TR/EN | © all rights reserved, per record | live; CONTENTdm API answered |
| 13 | SALT Research | saltonline.org; archives.saltresearch.org | Salt (Garanti BBVA) | 19th–20th c. | TR/EN | CC BY-NC-ND 4.0, individual research | live; archive bot-refused |
| 14 | Rahmi M. Koç Museum | rmk-museum.org.tr | Private museum (Rahmi M. Koç) | Industry, transport | TR/EN | © 2024 Tüm Haklar Saklıdır | live |
| 15 | Koç University: VEKAM, ANAMED, Suna Kıraç Library digital collections | vekam.ku.edu.tr; anamed.ku.edu.tr; librarydigitalcollections.ku.edu.tr | Koç University | Ankara; Anatolia; all | TR/EN | Per-image fees | live (WebFetch refused; browser user-agent read) |
| 16 | Boğaziçi University archives | buarchives.bogazici.edu.tr; bogaziciarsivleri.bogazici.edu.tr | Boğaziçi University | 1850s–1990s | TR/EN | Not stated on the pages read | live |
| 17 | Istanbul Research Institute (İAE) | iae.org.tr | Suna and İnan Kıraç Foundation | Byzantine, Ottoman, Republic | TR/EN | © 2013–2024 | live |
| 18 | Presidency State Archives | devletarsivleri.gov.tr; katalog.devletarsivleri.gov.tr | Presidency | Ottoman and Republic | TR/EN | Not stated; sign-in required | live |
| 19 | National Library digital library | dijital-kutuphane.mkutup.gov.tr | Ministry, National Library | Manuscripts, periodicals | TR/EN/AR | "Tüm Hakları … Milli Kütüphane Başkanlığı'na aittir" | live; mkutup.gov.tr did not answer |
| 20 | Türkiye Manuscripts Institution | yek.gov.tr; portal.yek.gov.tr | Ministry | Manuscripts | TR | Not seen | live, portal needs JavaScript; yazmalar.gov.tr did not answer |
| 21 | Atatürk Library (İBB) | ataturkkitapligi.ibb.gov.tr | Istanbul Metropolitan Municipality | Maps, postcards, albums | TR/EN | Has an "open access policy" page (unread) | did not answer |
| 22 | TDV İslâm Ansiklopedisi | islamansiklopedisi.org.tr | Türkiye Diyanet Foundation, ISAM | All Islamic history | TR | "Her hakkı mahfuzdur" | live |
| 23 | Kültür Envanteri | kulturenvanteri.com | Independent volunteers (since 2019) | All | TR/EN | Data CC BY-SA 4.0; images per item | live |
| 24 | TAY Project | tayproject.org | Independent (since 1993) | Palaeolithic to Ottoman sites | TR/EN | "Copyright 1998 TAY Project" | live (certificate error; HTTP read) |
| 25 | Nişanyan Yeradları / Index Anatolicus | nisanyanyeradlari.com | Sevan Nişanyan | Place names | EN/TR | Not seen | partly read (title only; curl 403) |
| 26 | Hrant Dink Foundation: Cultural Heritage Map, KarDes app | turkiyekulturvarliklari.hrantdink.org; hrantdink.org | Hrant Dink Foundation | Armenian, Greek, Syriac, Jewish | TR/EN/HY | Not stated | live (map needs JavaScript) |
| 27 | Houshamadyan | houshamadyan.org | Houshamadyan e.V. (Berlin) | Ottoman Armenian life | EN/HY/TR | Personal non-commercial use only | live |
| 28 | Lozan Mübadilleri Vakfı | lozanmubadilleri.org.tr | Foundation (2001) | 1923 exchange | TR | Not seen | live |
| 29 | UNESCO World Heritage and Intangible Heritage | whc.unesco.org/en/statesparties/tr; ich.unesco.org/en/state/turkiye-TR | UNESCO | 22 sites; 36 elements | EN/FR+ | Per item | WHC bot-refused; ICH live |
| 30 | Europeana | europeana.eu | Europeana Foundation | All | 24+ | Metadata CC0; items per rights statement | API live |
| 31 | Google Arts & Culture | artsandculture.google.com | Google | Mixed | Many | Platform terms | live |
| 32 | The Met | metmuseum.org | The Met | Hittite to Ottoman | EN | CC0 open access | API bot-walled; our harvest exists |
| 33 | V&A | collections.vam.ac.uk; api.vam.ac.uk | V&A | All | EN | Non-commercial, 768 px; API cache ≤ 4 weeks | API live |
| 34 | British Museum | britishmuseum.org/collection | BM | All | EN | CC BY-NC-SA 4.0 (second-hand) | bot-refused |
| 35 | Louvre | collections.louvre.fr | Louvre | All | FR/EN | Text Etalab; images paid for commercial use | live |
| 36 | Berlin State Museums: Museum für Islamische Kunst, Pergamonmuseum | search.smb.museum | SMB | All | DE/EN | Public domain or CC BY-SA per object | live |
| 37 | Hermitage | hermitagemuseum.org | State Hermitage | All | RU/EN | © 1998–2026 all rights reserved | live (certificate error) |
| 38 | David Collection | davidmus.dk | C.L. David Foundation | 7th–19th c. Islamic | DA/EN | © The David Collection | live |
| 39 | Calouste Gulbenkian Museum | gulbenkian.pt/museu | Gulbenkian Foundation | Islamic East (Iznik, textiles) | PT/EN | Not stated | live |
| 40 | Benaki Museum (incl. Museum of Islamic Art) | benaki.org | Benaki | Byzantine, Islamic, Asia Minor | EL/EN | © credits (second-hand) | bot-refused |
| 41 | Khalili Collections | khalilicollections.org | Khalili Foundation | Islamic, Hajj | EN | © 2026 | live |
| 42 | Discover Islamic Art (MWNF) | islamicart.museumwnf.org | Museum With No Frontiers | Umayyad to Ottoman | EN/FR/ES/AR | © MWNF | live |
| 43 | Syriaca.org | syriaca.org | Vanderbilt and partners | Late antique to modern | EN + Syriac, Arabic names | CC BY 4.0 | live |
| 44 | Pleiades | pleiades.stoa.org | ISAW NYU and others | Ancient | EN | CC BY | live |
| 45 | iDAI.gazetteer | gazetteer.dainst.org | German Archaeological Institute | All | DE/EN | Unverified | API live; web app blocked by a filter on my network |
| 46 | DARMC | darmc.harvard.edu | Harvard | Roman and medieval | EN | — | access denied |
| 47 | Tabula Imperii Byzantini (TIB, DigTIB) | tib.oeaw.ac.at | Austrian Academy of Sciences | 4th–15th c. | DE/EN | CC BY-SA 3.0 link on site | live |
| 48 | Ottoman gazetteers (Kabadayı et al.; Hanley; MAPOE; OpenOttoman) | zenodo.org/records/7351936; /4660216 | Koç University team; Will Hanley; Stanford | 19th c. | EN | CC BY 4.0; "other-open" | Zenodo API live |
| 49 | Çatalhöyük Research Project archive | catalhoyuk.com | Project (1993–2017) | Neolithic | EN/TR | CC BY-NC 4.0 | live |
| 50 | OpenITI | openiti.org | University consortium (not checked) | Islamicate texts | EN | Not stated on home page | live |
| 51 | Open Heritage 3D, Hethitologie-Portal, Archnet, Kurdish Institute library | various | various | Single topics | EN/DE/FR | Mixed | mixed |
| 52 | Wikipedia "Timeline of Turkish history" | en.wikipedia.org | Wikimedia | 1600 BCE to 2020 | Many | CC BY-SA 4.0 | live |

## 2. Project notes

Each note gives: what it is and how big; what it does well; its weaknesses; its licence; an idea worth borrowing.

### Turkish state museums and portals

**1. muze.gov.tr: [muze.gov.tr](https://muze.gov.tr/).** The Ministry of Culture and Tourism's site for MuseumPass (Müze Kart), e-tickets and "Museum Night Experience", run with DÖSİMM (the Ministry's revolving-fund enterprise). The museum listing I read links 28 museum and site pages, among them the Istanbul Archaeology Museums, Ephesus, Troy, Hierapolis-Pamukkale, Aphrodisias, Perge, Patara and the Galata Tower ([/muzeler](https://muze.gov.tr/muzeler)). Each page gives opening hours, prices, a few paragraphs of history, brochures and nearby museums.
- **Strengths:** clear visitor facts in English and Turkish, and one network page for the ticketed state sites.
- **Weaknesses:** it is a ticket shop, not a museum. There is no collection search, no object records and no inventory numbers. Topkapı and Hagia Sophia are not in the listing, because they are run by other bodies (nos. 6 and 7).
- **Licence:** I found no copyright notice in the footer, only legislation, data-protection and cookie links. Do not read silence as permission; treat it as all rights reserved.
- **Borrow:** a "venue" record for every ticketed site, with its Ministry SectionId (`IAR01`, `EFS01`, `AMM01`, `TIE01`) as an external identifier, so our place pages can link to the live opening hours instead of copying them.

**2. Istanbul Archaeology Museums: [muze.gov.tr IAR01](https://muze.gov.tr/muze-detay?SectionId=IAR01&DistId=IAR).** The page tells the museum's own history:
- Osman Hamdi Bey became director in 1881 and excavated at Nemrud Dağı, Myrina, Kyme and Lagina, and at Sidon in 1887–88, where he found the royal necropolis and the "Alexander Sarcophagus".
- The Tiled Pavilion of 1472 is the oldest building in the complex.
- The Neoclassical building by Alexandre Vallaury opened in 1891, under an inscription with the tughra of Abdülhamid II.

The museum's own domain, istanbularkeoloji.gov.tr, answered with a certificate issued for `*.ktb.gov.tr`, so automated readers refuse it.
- **Weaknesses:** history of the building, but no objects online.
- **Borrow:** **the museum as an exhibit of Ottoman modernity.** Osman Hamdi's excavations, the Ottoman antiquities regulations (the 1884 law; general knowledge, check before citing) and the Sidon finds tell how Ottoman archaeology began. That gives a room on who collected what and where it went, which joins naturally to the objects abroad (§2, museums abroad).

**3. Museum of Anatolian Civilizations, Ankara: [muze.gov.tr AMM01](https://muze.gov.tr/muze-detay?SectionId=AMM01&DistId=AMM).**
- **The building:** a restored Ottoman covered bazaar (the Mahmut Paşa bedesten) and the Kurşunlu Han. Restoration ran from 1938 to 1968, and the central hall opened in 1943.
- **The display:** it is shown in chronological sections. They run from the Palaeolithic, the Chalcolithic, the Early Bronze Age and the Assyrian trading colonies through the Hittite, Phrygian, Late Hittite and Urartian kingdoms to the Classical periods and "Ankara through the ages".
- **The award:** the page says it was named "European Museum of the Year" in 1997.
- **Weaknesses:** no object list; its own domain did not answer.
- **Borrow:** **its period sequence is a ready-made spine for the pre-Islamic half of our timeline.** That half is the part islam.museum has least of.

**4. Ephesus: [muze.gov.tr EFS01](https://muze.gov.tr/muze-detay?SectionId=EFS01&DistId=EFS).** A good narrative page: the Persian and Greek periods, Ephesus as capital of the Roman province of Asia, the Augustan and Tiberian building programme, the Library of Celsus. It ends with a "while you are here" note on the village of Şirince, which says the village was settled in 1923 by Turks from Greece after its Greek inhabitants left in the population exchange. This is one of the few places where a state museum page mentions the exchange (see §4).
- **Borrow:** the "while you are here" line. Our place records can point to the next village and its own story.

**5. Museum of Turkish and Islamic Arts (TİEM): [muze.gov.tr TIE01](https://muze.gov.tr/muze-detay?SectionId=TIE01&DistId=TIE).**
- **History:** it opened in 1914 in the imaret of the Süleymaniye complex and moved in 1983 to the İbrahim Paşa Palace, built in 1520.
- **Collection:** it holds Umayyad, Abbasid, Artuqid, Ayyubid, Ilkhanid, Timurid, Safavid, Qajar, Mamluk, Seljuk and Ottoman works. The page calls its carpets, including 13th-century Seljuk carpets, among the best in the world.
- **Online:** its own domain (tiem.gov.tr) did not answer. Its best online records are not on a Turkish site at all: Discover Islamic Art (no. 42) has object records for TİEM pieces. One is an Umayyad milestone of ʿAbd al-Malik, "Hegira 66–86 / AD 685–705", which records how the object reached the museum, from Jericho to the Tiled Pavilion.
- **Borrow:** carpets as a chronology of Anatolian Turkish art, from Seljuk Konya to Uşak and Hereke.

**6. Hagia Sophia: the mosque site and the History and Experience Museum.**
- **The mosque site:** [ayasofyacamii.gov.tr](https://www.ayasofyacamii.gov.tr/en) is run by the Presidency's Directorate of Communications (it links to iletisim.gov.tr). It has pages on the history, "Conquest and Hagia Sophia", "Status of Hagia Sophia", "Perspective of International Law" and a manifesto, plus a free book PDF. The "Virtual Tour" is "360˚ virtual tour from 19 points", with a VR mode. The status page grounds the 2020 return to use as a mosque in Mehmed II's endowment: it says the 1462 foundation charter records Hagia Sophia as endowed as a mosque ([status page](https://www.ayasofyacamii.gov.tr/en/ayasofyanin-statusu)).
- **The museum:** the Ministry's Hagia Sophia History and Experience Museum ([muze.gov.tr YSM01](https://muze.gov.tr/muze-detay?SectionId=YSM01&DistId=MRK)) is in the former Defter-i Hakani building. It tells 1,700 years in 13 halls, with 23 audio languages, in four sections: "Church, Mosque, Museum, and Mosque again".
- **Licence:** no copyright line on the mosque site; many gallery file names begin "anadoluimages", which suggests Anadolu Agency photographs. Link only.
- **Borrow:** **the four-phase arc** (church, mosque, museum, mosque) as the structure of a building's own timeline. Show the 2020 status change as a dated event with the official legal reasoning labelled as such (see §4).

**7. Topkapı Palace and the National Palaces: [millisaraylar.gov.tr](https://www.millisaraylar.gov.tr/Lokasyon/2/Topkapi-Sarayi).** The Presidency's Directorate of National Palaces lists nine palaces and pavilions: Topkapı, Dolmabahçe, Yıldız, Beylerbeyi, Küçüksu, Ihlamur, Beykoz Mecidiye, Aynalıkavak and Maslak. It also lists museums and factories, among them the Islamic Civilisations Museum, the Painting Museum and the Hereke carpet and silk works.
- **Topkapı's history:** the page says Topkapı was built by Mehmed II in 1460–1478 and became a museum on 3 April 1924. It describes the palace as holding "nearly 300,000 archive documents".
- **The manuscripts catalogue** ([/Hizmetler/YazmaEserler](https://www.millisaraylar.gov.tr/Hizmetler/YazmaEserler)) is searchable by palace library: Hazine, III. Ahmed, Emanet Hazinesi, Hırka-i Saadet, Medine, Revan, Bağdat, Koğuşlar, Mehmed Reşat-Tiryal Hanım, Gayr-ı İslami, Nadir Basmalar, Yeni Yazmalar, Halil Ethem Arda and İsfendiyaroğulları. It searches in Arabic, Turkish, Persian, Chagatai, French, English and Italian. Each record gives the inventory number, copyist, place and date of authorship, and date of copying, **each date in both Miladi and Hicri**, with folios and lines per page. The old domain, topkapisarayi.gov.tr, did not answer today (DNS timeout).
- **Weaknesses:** no object collection online, no images in the catalogue, TR/EN only.
- **Licence:** "© 2023 … Directorate of National Palaces. All rights reserved".
- **Borrow:** **the manuscript record shape**: library, shelf mark, copyist, place and date of authorship, date of copying, both calendars. Carry the Topkapı shelf mark (for example "Revan 1234"; the number here is a placeholder) as an identifier on our book and manuscript records.

**8–10. Kültür Portalı, Sanal Müze and MUES.**
- **Kültür Portalı:** [kulturportali.gov.tr](https://www.kulturportali.gov.tr/) is a Turkish-language portal. It has categories for museums, archaeology and history, World Heritage, folk culture and cuisine, a map of 81 provinces in 7 regions, and a media library. Its notice reads "© 2026 TÜRKİYE KÜLTÜR PORTALI - Tüm hakları saklıdır" ("all rights reserved").
- **Sanal Müze:** [sanalmuze.gov.tr](https://www.sanalmuze.gov.tr/) lists 59 entries, among them the Museum of Anatolian Civilizations, Ephesus Museum, Troy Museum, Göreme and Göbekli Tepe. It is Turkish only, with "Tüm hakları saklıdır © 2026 | T.C. Kültür ve Turizm Bakanlığı".
- **MUES:** [mues.ktb.gov.tr](https://mues.ktb.gov.tr/TR-399353/about-the-mues-project.html) is the national museum inventory, with modules for inventory, a restoration laboratory and anti-trafficking. Press reports say it has given digital identities to more than 600,000 works ([NTV](https://www.ntv.com.tr/turkiye/600-bin-tarihi-esere-dijital-kimlik-korumasi-1717242), second-hand). A parliamentary question of April 2026 asks why its planned transfer target was not reached and whether it will follow UNESCO or European data standards ([TBMM](https://cdn.tbmm.gov.tr/KKBSPublicFile/D28/Y4/T7/WebOnergeMetni/990b045a-1957-4a07-a147-9262aa085371.pdf), second-hand). **I found no public catalogue drawn from MUES.**
- **Statistics:** TÜİK's 2025 cultural-heritage statistics are reported as 664 museums and about 130,632 registered immovable cultural assets ([summary](https://www.alomaliye.com/2026/09/07/turkiyede-muze-sayisi-664e-yukseldi/), second-hand).
- **Borrow:** design place and object records with room for a future MUES or immovable-asset registry number. Link to Sanal Müze tours from place pages, as we do for Morocco's FNM tours.

### Palaces, foundations and private museums

**11. Pera Museum: [peramuzesi.org.tr](https://www.peramuzesi.org.tr/koleksiyon).** The Suna and İnan Kıraç Foundation's museum has three permanent collections:
- the Orientalist paintings, including Osman Hamdi Bey's *The Tortoise Trainer*;
- the **Anatolian Weights and Measures** collection, "around 10,000 objects" from prehistory to the early Republic, covering surveying, trade, architecture, jewellery, pharmacy, astronomy and time;
- Kütahya tiles and ceramics, 18th–20th centuries.

A selection of objects is published in 3D from photogrammetry.
- **Weaknesses:** no online catalogue; Turkish pages are fuller than the English.
- **Licence:** "© 2026 Tüm Hakları Saklıdır".
- **Borrow:** **weights and measures as a thread through every era.** It is one of the few object types that runs unbroken from the Neolithic to the Republic, like Bank Al-Maghrib's coins for Morocco.

**12. Sakıp Sabancı Museum and digitalSSM: [sakipsabancimuzesi.org](https://www.sakipsabancimuzesi.org/en/collections), [digitalssm.org](https://digitalssm.org/).** Four collections:
- book arts and calligraphy, late 14th to 20th century: Qur'an manuscripts, albums, imperial documents, calligraphers' tools;
- painting, Ottoman to early Republic;
- furniture and decorative arts;
- 22 late-antique architectural stones in the garden.

digitalSSM is a CONTENTdm instance whose public API answered today (`dmGetCollectionList`, `dmQuery`). Its record counts:
- Kitap Sanatları ve Hat 609;
- Resim 824;
- Mobilya 54;
- Arkeolojik 22;
- Emirgan Arşivi 383;
- Abidin Dino Arşivi 430;
- Hüseyin Avni Lifij Arşivi 46;
- **"Osmanlı Yazma Kitap Koleksiyonları ve Koleksiyonerleri Portalı" 17,191**.

Its field list includes the calligrapher, illuminator, binder, tughra-maker and master, script, illuminations, binding, colophon (*ketebe*), seals, conservation, current location, inventory number, mode and date of acquisition, and copyright.
- **Strengths:** the richest field model for Ottoman book arts I found online.
- **Licence:** every record I sampled carries "© Sabancı Üniversitesi Sakıp Sabancı Müzesi. Tüm hakları saklıdır." That means all rights reserved: link and cite only.
- **Borrow:** **the field list.** Copy the *idea* of separate roles for calligrapher, illuminator, binder and tughra-maker into our `story_roles` and object predicates.

**13. SALT Research: [saltonline.org](https://saltonline.org/en/2762), [archives.saltresearch.org](https://archives.saltresearch.org/).** SALT's archive holds:
- the Ottoman Bank Archive;
- architecture and design archives (for example the Ülgen and Söylemezoğlu family archives);
- photographs, glass negatives, slides, postcards and press images of 19th- and 20th-century Turkey.

The DSpace archive refused automated requests (403), but its pages are indexed.
- **Licence:** the rights statement: digitised visual material on saltresearch.org and Flickr Commons is "provided solely for the purpose of individual research" under **CC BY-NC-ND 4.0**. Commercial use needs a request, and some documents can be viewed only on Wi-Fi in Salt buildings ([rights statement](https://saltresearch.org/discovery/custom/90GARANTI_INST-90SALT_VU1/html/salt/info_rights_en.html)). NC and ND are incompatible with our CC BY-SA, so we link and do not copy.
- **Borrow:** the Ottoman Bank's branch photographs as a dated layer of late-Ottoman towns, linked from place pages.

**14. Rahmi M. Koç Museum: [rmk-museum.org.tr](https://www.rmk-museum.org.tr/).** Industry, transport and communications, on the Golden Horn and in Ankara. The site is in TR/EN, with "© 2024 Rahmi M. Koç Müzesi. Tüm Haklar Saklıdır." I found no online catalogue.
- **Borrow:** the Republic's industrial history (Hasköy shipyard, railways) deserves rooms; link to this museum as the venue.

### Universities and research institutes

**15. Koç University: VEKAM, ANAMED and the Suna Kıraç Library.**
- **VEKAM** ([vekam.ku.edu.tr](https://vekam.ku.edu.tr/en/)) was founded in 1994 for Ankara studies. It runs a library and archive with digital collections, the *Journal of Ankara Studies* and the Ankara Orchard House collections (calligraphy, Çanakkale ceramics, carpets, copper, textiles). Its rules forbid unauthorised photographs and send research to the digital copies ([terms](https://vekam.ku.edu.tr/en/library-archive/terms-and-use/)).
- **ANAMED** ([anamed.ku.edu.tr](https://anamed.ku.edu.tr/en/)) is the Research Center for Anatolian Civilizations. Its Merkez Han building also houses the American Research Institute in Türkiye (ARIT), the Netherlands Institute (NIT), the Turkish Foundation for Underwater Archaeology (TINA) and TEBE. It has digital exhibitions, virtual tours, a library and the *Valonia* blog.
- **The Suna Kıraç Library's digital collections** ([librarydigitalcollections.ku.edu.tr](https://librarydigitalcollections.ku.edu.tr/en/)) run digital exhibitions on Hattusa and Midas inscriptions, Karatepe-Aslantaş, Neo-Hittite city states, Cahide Tamer's photographs of the Istanbul walls, and the first Grand National Assembly. Their use is **charged per image** under the Ministry's tariff ("Per Pose 50 TL"; 125 TL for pages with miniatures, edicts or maps; fees doubled for some users), free only for Koç staff and students ([price schedule](https://librarydigitalcollections.ku.edu.tr/en/how-to-use/materials-usage/)).
- **Borrow:** **digital exhibitions as scholarly essays with objects.** The Neo-Hittite and Karatepe exhibitions are exactly the pre-Islamic rooms our museum needs. Link to them; write our own text.

**16. Boğaziçi University archives: [buarchives.bogazici.edu.tr](https://buarchives.bogazici.edu.tr/en/pages/about/6857), [bogaziciarsivleri.bogazici.edu.tr](https://bogaziciarsivleri.bogazici.edu.tr/en/collections.php).**
- **Rare books:** about 30,000 works from the 16th to the 20th century, founded on the Robert College library.
- **The archive centre:** opened in 2015 in Barnum House.
- **Seven collections** covering 1850s–1990s Istanbul: the Scott Family, Aziz Ogan, İsmayıl Hakkı Baltacıoğlu, Traugott Fuchs, Aptullah Kuran and Feza Gürsey collections, and the Robert College, American College for Girls and Boğaziçi University archives.
- **Online:** a 4 April 2018 announcement said three were online, at the digital archive ([announcement](https://bogazici.edu.tr/en/announcements/bogazici-archives-are-accessible-online/718)). The Robert College originals are kept at Columbia University. Boğaziçi holds digital copies under a 2013 protocol (second-hand).
- **Licence:** the terms page linked from the announcement was not read; unverified.
- **Borrow:** Aziz Ogan, director of the Istanbul Archaeology Museums, and Aptullah Kuran, a historian of Ottoman architecture, are *people* records with archives attached. A person page can link to "where this person's papers are".

**17. Istanbul Research Institute (İAE): [iae.org.tr](https://www.iae.org.tr/).** Another Suna and İnan Kıraç Foundation body, with departments for Byzantine studies (and the Semavi Eyice library), Ottoman studies (and the Şevket Rado manuscript library), and Atatürk and Republic studies. It runs many exhibitions and digital exhibitions, from *Ahşap İstanbul* (wooden Istanbul) to Ali Emîrî Efendi. "© 2013–2024".
- **Borrow:** one institute that treats Byzantine, Ottoman and Republican Istanbul as one city is the model for our city pages.

### Libraries and archives

**18. Presidency State Archives: [devletarsivleri.gov.tr](https://www.devletarsivleri.gov.tr/), [katalog.devletarsivleri.gov.tr](https://katalog.devletarsivleri.gov.tr/).**
- **Access:** the catalogue opens with a sign-in screen. You need a researcher account or e-Devlet (the Turkish government's citizen login), and there is no public search before sign-in. The main site lists document requests, institutional publications, an e-exhibition and a DergiPark journal, and gives no holdings figures on the home page.
- **Size (press, second-hand):** 30 million+ documents digital ([Türkiye Gazetesi](https://www.turkiyegazetesi.com.tr/kultur-sanat/devlet-arsivindeki-belgeler-artik-dijital-ortamda-697284)), out of about 95 million documents and 400,000 registers in the Ottoman Archive ([DergiPark](https://dergipark.org.tr/en/pub/hed/article/1676792)). The two figures measure different things.
- **Licence:** none shown on the sign-in page.
- **Borrow:** **fonds codes as identifiers.** BOA collections such as Cevdet, İrade or Tahrir Defterleri can be cited on event and place records as "held at". Do not scrape; the catalogue is behind a login.

**19. National Library digital library: [dijital-kutuphane.mkutup.gov.tr](https://dijital-kutuphane.mkutup.gov.tr/).** Manuscripts (with a rare-works catalogue), periodicals, books and non-book materials, with a TR/EN/AR interface.
- **Downloads:** a notice says the maximum number of downloadable poses has been raised to 5,000.
- **Size:** press reports give 25,854,643 digital items in early 2026 ([TRT Haber](https://www.trthaber.com/haber/kultur-sanat/milli-kutuphanedeki-dijital-belge-ve-kaynak-sayisi-100-milyona-ulasti-929337.html), second-hand).
- **Licence:** "Tüm Hakları Kültür ve Turizm Bakanlığı Milli Kütüphane Başkanlığı'na aittir" ("all rights belong to the National Library"). The main domain mkutup.gov.tr did not answer.
- **Borrow:** Ottoman Turkish periodicals as dated sources for late-Ottoman and early-Republican events. Cite them with the library's record number.

**20. Türkiye Manuscripts Institution (Türkiye Yazma Eserler Kurumu): [yek.gov.tr](https://www.yek.gov.tr/).** It runs the manuscript libraries:
- Süleymaniye, Beyazıt, Hacı Selim Ağa, Millet and Selimiye;
- İnebey (Bursa), Kastamonu, Konya, Amasya, Erzurum and Manisa;
- Raşit Efendi (Kayseri) and Ziya Gökalp (Diyarbakır).

It also has a "Book Hospital" conservation directorate and an e-dictionary. The portal (portal.yek.gov.tr) returned an empty page without JavaScript; the old yazmalar.gov.tr did not answer. Press reports say 485,000 manuscripts and rare printed works are digitised ([Sabah](https://www.sabah.com.tr/yasam/485-bin-yazma-ve-nadir-matbu-eseri-dijital-ortama-tasindi-7643185)). A separate report counts 784,000 works in the inventory ([Dünya](https://www.dunya.com/kultur-sanat/yazma-eser-envanteri-784-bini-dijital-erisim-13-milyonu-asti-haberi-821515)). Free membership is reportedly needed to download (all second-hand).
- **Licence:** not seen; unverified.
- **Borrow:** the libraries are themselves places. Every manuscript library is a building with a founder and a *waqf*, so give each one a place record and hang the manuscripts on it.

**21. Atatürk Library, Istanbul Metropolitan Municipality: [ataturkkitapligi.ibb.gov.tr](https://ataturkkitapligi.ibb.gov.tr/en/Kitaplik/Koleksiyonlar).** It did not answer today from either network I used. Search snippets of its own collection pages give:
- 92,312 postcards;
- 14,808 maps, 6,000+ of them digitised;
- 12,053 engravings and photographs in 775 albums;
- 44,132 digitised books;
- 1,261 digitised periodicals.

It has a "Digitization and Open Access Policy" page ([link](https://ataturkkitapligi.ibb.gov.tr/en/Kitaplik/Hakkinda/Digitization-and-Open-Access-Policy/105)) that I could not read. Its reuse terms are **unverified** and are the first thing to check in a browser.
- **Borrow:** old maps and postcards of Istanbul as dated layers on place pages, *if* the open-access policy allows it.

**22. TDV İslâm Ansiklopedisi: [islamansiklopedisi.org.tr](https://islamansiklopedisi.org.tr/hakkinda).** The Diyanet Foundation's encyclopedia, prepared by its Centre for Islamic Studies (ISAM). It is free online in Turkish, with Arabic-script headwords and subject fields running from fiqh and kalām to architecture, music and "Turkish history and civilisation". It calls itself the first original encyclopedia of its kind prepared by Muslims. The notice is "Her hakkı mahfuzdur. 2016-2026 TDV İslâm Araştırmaları Merkezi" ("all rights reserved").
- **Strengths:** deep, signed, scholarly articles with bibliographies on nearly every Ottoman and Seljuk person, place and institution.
- **Borrow:** a **Sunni scholarly reference in Turkish**, citable article by article. Register it as a source family; cite it, never copy it. Its view is a Turkish Sunni scholarly view, so label it as such where accounts differ.

### Independent inventories and community heritage

**23. Kültür Envanteri: [kulturenvanteri.com](https://kulturenvanteri.com/).** An independent, volunteer inventory founded in 2019, at first for monuments only. It now also covers museum objects, inscriptions and gravestones, persons, institutions and sources ([about](https://kulturenvanteri.com/hakkinda)).
- **Counts on the home page today:** 87,953 cultural assets, 11,111 persons, 1,811 institutions, 433 sources, 102,030 visual documents, 70 editors and 24 Patreon supporters.
- **What a record looks like** (the Temple of Augustus in Ankara, [record](https://kulturenvanteri.com/asset/ankyra-augustus-tapinagi)):
  - types (temple, church, madrasa) and cultures (Roman, Byzantine, Ottoman);
  - century and access status;
  - an administrative chain *Türkiye › İç Anadolu › Ankara › Altındağ › Hacı Bayram*, which ends at the neighbourhood;
  - linked persons (Augustus) and contained assets (the Monumentum Ancyranum);
  - a gallery where **each image states its own licence**. Images run from CC0 (1928–1938 photographs from "Cumhuriyetin Başkenti") to CC BY-NC-ND 4.0 (SALT) and "no licence stated".
- **Editorial rule:** the about page says it does not scrape, and that an empty field means unknown, not guessed.
- **Licence:** record texts, metadata, locations, taxonomies and relations are **CC BY-SA 4.0**. Images belong to their makers, and unlicensed images are all rights reserved ([licence](https://kulturenvanteri.com/lisans)). Contributions are irrevocably CC BY-SA 4.0. An image whose uploader picks no licence becomes CC BY-NC-ND 4.0 ([terms](https://kulturenvanteri.com/kullanim-kosullari)).
- **What the licence allows us:** CC BY-SA is compatible with our prose licence, but not with our **CC0 data** layer. We cannot copy their records into `data/`. We can cite each record as a source, verify facts against it, carry its slug as an identifier, and reuse the CC0 images among its photographs.
- **Borrow:** **the whole design.** It is the closest thing to what turkey.islam.museum's place layer should be: a typed, cited, Wikidata-aligned graph of monuments down to the neighbourhood, with per-image licences. Treat it as the strongest partner candidate (any partnership is a founder decision).

**24. TAY Project, Archaeological Settlements of Turkey: [tayproject.org](http://www.tayproject.org/enghome.html).** An independent project since 1993, "with no institutional affiliation". It aims to document every archaeological settlement in Turkey (mounds, monuments, tumuli, cemeteries) as a chronological inventory. It also monitors destruction ("Destruction on Field", Turkish only). Last update 23 April 2025 (v.111). The HTTPS certificate failed verification; I read it over HTTP. "Copyright 1998 TAY Project".
- **Weaknesses:** an old site; much of it Turkish only; reuse terms not stated.
- **Borrow:** the **site inventory with periods**, and the *destruction log* as dated events on a place. Link out; do not copy.

**25. Nişanyan Yeradları (Index Anatolicus): [nisanyanyeradlari.com](https://www.nisanyanyeradlari.com/).** The site is titled "Inventory of Settlements in Turkey and Surrounding Countries". Plain requests got 403, so I read only the title and a banner pointing to the Nişanyan Portal. A 2018 description counted 42,156 current records and 33,685 old place names ([blog](https://erkansaka.net/2018/03/24/index-anatolicus-a-website-to-find-out-previous-place-names-in-anatolia), second-hand). Nişanyan's own estimate of renamed places by original language is about 4,200 Greek, 4,000 Kurdish, 3,600 Armenian, 750 Arabic, 400 Assyrian, 300 Georgian and 200 Laz. That estimate comes from Wikipedia's article on place-name changes (second-hand, unverified on the source).
- **Licence:** not seen; treat as all rights reserved.
- **Borrow:** **every place has several names, and the old names are history.** Our place records need a dated `names[]` block (language, script, period, source). This must be neutral: it records names, and makes no claim on who belongs where.

**26. Hrant Dink Foundation: the Cultural Heritage Map and KarDes: [turkiyekulturvarliklari.hrantdink.org](https://turkiyekulturvarliklari.hrantdink.org/), [hrantdink.org](https://hrantdink.org/en/activities/projects/cultural-heritage).** The map ("Anadolu'nun Çok Kültürlü Kültürel Mirası") has sections for buildings, photographs, videos, 360° panoramas, sound-recorded buildings, people, tours, contributors, methodology and bibliography. It needs JavaScript. Secondary sources give about 4,600 Armenian, 4,100 Greek, 650 Syriac and 300 Jewish sites, and say it was funded by the foundation, the EU and the Republic of Turkey ([Daily Sabah](https://www.dailysabah.com/life/2016/08/24/digital-map-records-turkeys-minorities-cultural-heritage), second-hand). The KarDes app runs "multicultural memory tours" of Istanbul, Diyarbakır, İzmir and Ankara and reports 35,000+ downloads. The foundation reported in 2021 that it had been told the map was used by treasure hunters (second-hand, from search).
- **Licence:** not stated on the pages read; treat as all rights reserved.
- **Borrow:** two lessons:
  - **Memory tours** as walking routes over place records.
  - **Precise coordinates can endanger a site.** For vulnerable rural churches, monasteries and cemeteries, publish the village, not the exact point. Make that a field in our place schema.

**27. Houshamadyan: [houshamadyan.org](https://www.houshamadyan.org/home.html).** "A project to reconstruct Ottoman Armenian town and village life", in English, Armenian and Turkish. You browse a map of Ottoman provinces, then districts or town plans, then themes: economy, religion, local characteristics, education. Recent articles include Kayseri silversmiths, Sassoun demography and Malatya monasteries. It also has music and video libraries and named family collections.
- **Licence:** reproduction is not allowed "except for your own personal, non-commercial use"; other use needs written permission ([copyright](https://www.houshamadyan.org/copyright.html)). Link only.
- **Borrow:** **the province › district › town › theme browse.** It is the best model I found for telling a community's everyday life place by place, rather than only the story of its end.

**28. Lozan Mübadilleri Vakfı (Lausanne Exchangees Foundation): [lozanmubadilleri.org.tr](https://www.lozanmubadilleri.org.tr/).** Founded in 2001, it keeps the memory of the *mübadiller*, the Muslims who came from Greece in the 1923 exchange, and their descendants. It runs a museum in Çatalca, reunion visits to ancestral villages, a choir singing in Turkish, Greek and Balkan languages, and publications (it counts 35 books and 12 exhibitions). Its motto, translated, is that the suffering endured should never happen again.
- **Borrow:** the exchange told from **both shores** and through families. Pair it with the Centre for Asia Minor Studies in Athens, whose site was bot-refused today (§4).

### International heritage bodies and platforms

**29. UNESCO.**
- **World Heritage:** the property page ([whc.unesco.org/en/statesparties/tr](https://whc.unesco.org/en/statesparties/tr)) was bot-refused. Second-hand: Türkiye reached **22 properties** when Sardis and the Lydian Tumuli of Bin Tepe were inscribed in July 2025 ([MFA](https://eu-pr.mfa.gov.tr/Mission/ShowAnnouncement/414049)). Whether the 2026 session added any is unverified.
- **Intangible heritage:** [ich.unesco.org](https://ich.unesco.org/en/state/turkiye-TR) answered and shows **36 elements**. They run from the Meddah storytellers and the Mevlevi Sema (2008) to 2026's transhumance, baklava, yogurt-making and felt-making. The list includes Karagöz, âşıklık, Semah (the Alevi-Bektaşi ritual), the Kırkpınar oil-wrestling festival, ebru, Turkish coffee, Hüsn-i Hat, miniature and Ahlat stonework. The whistled language and olive cultivation are on the Urgent Safeguarding List. Several elements are shared with other states (Nawrouz, Dede Korkut, Nasreddin Hodja, iftar). Their exact partners are to be checked per element.
- **Licence:** per item (see the Morocco survey for UNESCO's CC BY-SA 3.0 IGO and NC variants).
- **Borrow:** UNESCO ids on place and practice records. Semah and the Mevlevi Sema are two Islamic practices that a Sunni-default museum must still describe, labelled, in their own terms.

**30. Europeana: API ([search.json](https://api.europeana.eu/record/v2/search.json), demo key, today).**

| Query | All results | Openly reusable |
|---|---:|---:|
| Turkey OR Türkiye OR Turquie OR Türkei | 176,932 | 117,851 |
| Ottoman OR Osmanlı | 39,383 | 3,046 |
| Anatolia OR Anadolu | 7,262 | 3,021 |
| Istanbul OR Constantinople | 43,509 | 11,324 |

These are keyword hits, not all about Turkey.
- **Licence:** metadata CC0; each item carries its own `edm:rights` (Morocco survey).
- **Borrow:** filter on `reusability=open` and store the rights statement as data.

**31. Google Arts & Culture: [search "Turkey"](https://artsandculture.google.com/search?q=Turkey).** It shows 11,699 items and 456 stories. Turkish partners in the results include the Sadberk Hanım Museum, Salt, Pera, Sakıp Sabancı, Elgiz, Borusan Contemporary and Istanbul Modern. No Ministry museum appeared among the visible partners.
- **Licence:** platform terms; not reusable. Link only.

### Museums abroad

**32. The Met: [metmuseum.org](https://www.metmuseum.org/).** Our harvest log (`/Volumes/LaCie/turkey-museum-raw/met-open-access/search-objectIDs.json`) has 6,788 object ids from 21 queries, all with images. Among them: geoLocation=Turkey (1,554), Byzantine (2,660), Turkey (2,275), Lydian (392), Iznik (117), Hittite (70) and Seljuk (72). After review, 1,489 metadata records were kept (`met-open-access/metadata/`) and 1,351 were withdrawn as not about Turkey (`withdrawn-not-turkey.jsonl`).
- **The API:** today the first API request returned a notice that `/public/collection/v1/search` **was retired on 2026-10-01**, with `/public/collection/v1.1/search` (Elastic-backed) to be used instead. Every request after that hit a bot wall. **Any re-harvest must use v1.1.** The open-access page answered 429.
- **Licence:** CC0 for open-access works (read for the Morocco survey).
- **Borrow:** the Met's Byzantine and Ottoman essays, with object links inside the text.

**33. Victoria and Albert Museum: [api.vam.ac.uk](https://api.vam.ac.uk/v2/objects/search?q_place_name=Turkey).** The API answered today:
- 7,847 records for keyword "Turkey";
- **3,240 with place "Turkey", 2,157 of them with images**;
- 1,139 with place "Istanbul";
- 505 for "Iznik".
- **Licence:** non-commercial images "at a maximum 768 pixels along the longest side". API content may not be cached "for more than four weeks" ([terms](https://www.vam.ac.uk/info/va-websites-terms-conditions)). No V&A data in git; link and cite.

**34. British Museum: [britishmuseum.org/collection](https://www.britishmuseum.org/collection).** Bot-refused today (Cloudflare challenge). Its Anatolian holdings include the Nereid Monument from Xanthos and the Mausoleum of Halicarnassus sculptures (general knowledge; check before citing).
- **Licence:** most images are CC BY-NC-SA 4.0 (second-hand, as in the Morocco survey). NC conflicts with CC BY-SA, so link only.
- **Borrow:** **where it is now and how it got there.** Many Anatolian monuments are abroad, so each object record needs a neutral, cited acquisition line.

**35. Louvre: [collections.louvre.fr](https://collections.louvre.fr/en/page/cgu).** Terms last updated 19 March 2026:
- **Text:** entry texts are public information under the **Etalab Open Licence**, which allows commercial reuse with attribution and the date of the last update.
- **Images:** medium-format images of public-domain works are free only for listed museum, scientific and educational uses. Commercial uses go through Rmn-GP for a fee.
- I did not count its Anatolian or Ottoman records.
- **Borrow:** facts from Louvre entries can be cited (Etalab); images stay links.

**36. Berlin State Museums: Museum für Islamische Kunst and Pergamonmuseum: [search.smb.museum](https://search.smb.museum/en?q=T%C3%BCrkei).**
- **Size:** the database holds 343,324 objects from 18 museums and institutes. A search for "Türkei" gave **9,249 results**, "Iznik" 184 and "Osmanisch" 328. The records carry a dynasty field ("Osmanen / Ottomans") and English date fields.
- **Licence:** the SMB "generally strives for a designation as public domain". Images marked CC BY-SA "may also be used" for all purposes, including commercial, with the holder's name; protected images are marked ([rights and terms](https://www.smb.museum/en/open-science/use/)). The search site states its content may not be used for AI model training.
- **Online offers:** the Museum für Islamische Kunst's page offers virtual tours, a film about a dragon carpet, and a Public Domain Mark example image. It also has an item on the "Reopening of the Pergamonmuseum" whose dates I did not check ([page](https://www.smb.museum/en/museums-institutions/museum-fuer-islamische-kunst/online-offers/museum-collection/)).
- **Borrow:** **the best open source for Anatolian objects abroad after the Met.** Harvest only items marked public domain or CC BY-SA, keep the credit line, and respect the no-AI-training notice: harvest by script, read by people.

**37. State Hermitage: [hermitagemuseum.org](https://www.hermitagemuseum.org/wps/portal/hermitage/explore/collections).** It has a collection search and Oriental and Byzantine departments. The notice reads "© 1998–2026 Государственный Эрмитаж. Все права защищены" ("all rights reserved"). Its certificate failed verification for WebFetch. Link only.

**38. The David Collection, Copenhagen: [davidmus.dk](https://www.davidmus.dk/kunst-fra-islams-verden).** Its Islamic collection runs from Spain to India and from the 7th to the 19th century, with an Ottoman section ("Osmannerne") and a collection search. Its texts mark Hijri dates with an "H" beside the Christian year. The notice is "Copyright 2026 © - The David Collection", and its image files are named "copyright_david-collection_…". The English URLs I tried returned 404. No reuse terms found; treat as all rights reserved.
- **Borrow:** the dual-date convention on every label.

**39. Calouste Gulbenkian Museum, Lisbon: [gulbenkian.pt/museu](https://gulbenkian.pt/museu/en/collection/).** About 6,000 pieces, around 1,000 on display, including "the Islamic Orient" (its Iznik ceramics and Ottoman textiles are well known; not checked on the page). It offers a 360° tour and Google Arts & Culture stories. No online database or image terms stated. Link only.

**40. Benaki Museum, Athens.** Bot-refused. Its Museum of Islamic Art covers the 7th to 19th century ([visitgreece.gr](https://visitgreece.gr/experiences/culture/museums/benaki-museum-of-islamic-art/), second-hand). Images are credited "© Benaki Museum" in third-party publications (second-hand). Its Asia Minor and refugee holdings are unverified.
- **Borrow:** the Greek side of Anatolian history (Cappadocia, Pontus, Smyrna) needs a venue record here and at the Centre for Asia Minor Studies.

**41. Khalili Collections: [khalilicollections.org](https://khalilicollections.org/).** Islamic Art and "Hajj and the Arts of Pilgrimage", among other collections; "© 2026 Khalili Collections". The terms page URL I tried returned 404. Link only. The Ottoman Hajj material (*kiswa* and *mahmal* textiles) joins Istanbul to Mecca; it belongs to Turkey's story only where it passes through Istanbul.

**Our other open harvests** (CC0 or public domain, on the LaCie under `/Volumes/LaCie/turkey-museum-raw/museums/` and `cleveland-open-access/`), as metadata records kept:
- Cleveland 1,384;
- Rijksmuseum 1,272;
- Walters 843;
- Princeton 693;
- ANS coins 649;
- AIC 337;
- Wellcome 330;
- Mia 270 (metadata CC0);
- Penn 2,272 CSV rows;
- Smithsonian folders.

Each harvest has a `withdrawn-not-turkey.jsonl`.

### Digital humanities projects and record models

**42. Discover Islamic Art (Museum With No Frontiers): [islamicart.museumwnf.org](https://islamicart.museumwnf.org/).** I counted **35 Turkish monument records** (`monument;ISL;tr;Mon01;1–35`). They run from the Great Mosque of Diyarbakır ("Hegira first half of the 5th century / AD 11th century", Anatolian Seljuq / Artuqid) through the Alaeddin Mosque, Kubadabad Palace, the İlyas Bey complex in Miletus, Kilitbahir, the Çakırağa Mansion and İshak Paşa Palace to the Kırkçeşme water system and the Nuruosmaniye Mosque. I also counted **50 object records** (`object;ISL;tr;Mus01;1–50`). Each object record gives:
- holding museum and inventory number;
- Hegira and AD dates, period and dynasty;
- provenance;
- a field "How was object obtained by museum".

I found no other Turkish museum codes under the patterns I tried (Mus02–Mus12).
- **Licence:** © MWNF; reuse terms unverified (Morocco survey). Treat as all rights reserved.
- **Borrow:** the acquisition field and the dual dating, as for Morocco.

**43. Syriaca.org: [syriaca.org](https://syriaca.org/).** The Syriac Gazetteer, the Biographical Dictionary, saints, authors and a bibliography of 27,000+ publications. It has CC BY 4.0 links and TEI/XML for each record. Its Edessa record ([place/78](https://syriaca.org/place/78)) shows:
- names in Syriac, Greek, Arabic (الرها) and Ottoman (اورفه) script and in Latin forms (Urhay, Urfa), each **footnoted to a numbered source**;
- two sets of coordinates, also sourced;
- a dated list of events, from the Seleucid renaming to the Arab, Crusader, Zengid and Ottoman conquests and World War I. That list includes "Massacres of some of Armenian and Syriac Christians during World War I" and the emigration of the remaining Christians to Aleppo.
- **Licence:** CC BY 4.0. Compatible with our prose licence with attribution. For CC0 data, cite and restate the facts rather than copy the records.
- **Borrow:** **the place record as a list of cited names and cited events.** It is the closest existing model to our place pages, and it already covers south-eastern Turkey's Syriac towns (Edessa, Nisibis, Tur Abdin).

**44. Pleiades: [pleiades.stoa.org](https://pleiades.stoa.org/).** "A community-built gazetteer and graph of ancient places"; all content "under the terms of a Creative Commons Attribution license (cc-by)". It covers Anatolia densely for the Classical period.
- **Borrow:** Pleiades URIs on every ancient place record.

**45. iDAI.gazetteer (German Archaeological Institute): [gazetteer.dainst.org](https://gazetteer.dainst.org/).** The JSON API answered today. Under "Türkiye Cumhuriyeti" (gazId 2043686) the type facets show 46,904 populated places, 719 archaeological sites, 196 buildings and institutions, and smaller counts for landforms, islands and rivers. Records carry identifiers, links and provenance. The web app was blocked by a content filter on the network I used, not by the DAI. Licence unverified. iDAI.world also hosts the Göbekli Tepe and Pergamon excavation data (not checked today).
- **Borrow:** gazIds as identifiers, and the DAI's excavation archives as sources for Göbekli Tepe, Pergamon and Boğazköy.

**46. DARMC (Digital Atlas of Roman and Medieval Civilizations): [darmc.harvard.edu](https://darmc.harvard.edu/).** It returned "Access Denied" today. Its Roman roads, settlements and late-antique layers are known to cover Anatolia (not verified today).
- **Borrow:** check again in a browser. If its layers are openly licensed, they are a base map for the Roman and Byzantine rooms.

**47. Tabula Imperii Byzantini (Austrian Academy of Sciences): [tib.oeaw.ac.at](https://tib.oeaw.ac.at/).** The historical geography of the Byzantine Empire from the 4th to the mid-15th century, volume by volume. Five new volumes on Asia Minor and the Balkans are in preparation. **DigTIB** offers a toponym register, an image collection and a map application. A CC BY-SA 3.0 link appears on the site; whether it covers all of DigTIB is unverified.
- **Borrow:** TIB's toponym register as the Byzantine layer of our place names, and its volumes as cited sources for Byzantine Anatolia, region by region.

**48. Ottoman gazetteers.**
- **Kabadayı, Boykov, Sefer and Gerrits:** *Ottoman NFS Gazetteer*, 16,296 populated places, 23 November 2022, **CC BY 4.0**. Built from mid-19th-century Ottoman population registers by Koç University's UrbanOccupationsOETR (ERC) and POPGEO projects ([Zenodo 7351936](https://zenodo.org/records/7351936)).
- **Will Hanley:** *Ottoman Gazetteer*, built from the tables of Tahir Sezen's *Osmanlı Yer Adları* (the State Archives' Ottoman place-name dictionary). Zenodo licence "other-open" ([Zenodo 4660216](https://zenodo.org/records/4660216)).
- **In progress:** Stanford's MAPOE historical gazetteer, to be published through the World Historical Gazetteer, and OpenOttoman (formerly the Digital Ottoman Platform) (both second-hand).
- **Borrow:** these give the Ottoman administrative layer (*vilayet*, *sancak*, *kaza*, *nahiye*, village). Our place hierarchy needs it beside the modern one (province, district, neighbourhood). CC BY 4.0 data can be used with attribution, but not as CC0; keep them as cited sources and identifiers.

**49. Çatalhöyük Research Project: [catalhoyuk.com](https://www.catalhoyuk.com/).** The project published annual **archive reports from 1993 to 2015**, in HTML and PDF, in English with Turkish abstracts or abridged Turkish versions ([archive reports](https://www.catalhoyuk.com/archive_reports/)). Its excavation **database** can be browsed and searched ([database](https://www.catalhoyuk.com/research/database)), and a pilot "Living Archive" publishes linked data with spatio-temporal views. A 2021 note says new excavations are directed by Ali Ozan of Pamukkale University. The site licence is **CC BY-NC 4.0**. Open Heritage 3D holds 13 Çatalhöyük laser-scan datasets (2012–2017).
- **Borrow:** **the Neolithic as data, not legend.** Annual reports become dated events. Building numbers (Building 77, Building 49) become object-like records. Being non-commercial, link the 3D data and do not re-host it.

**50. OpenITI: [openiti.org](https://openiti.org/).** The Open Islamicate Texts Initiative's corpus is mainly Arabic and Persian. Its blog shows an Ottoman Turkish manuscript reading group (October 2025) and links to eScriptorium for manuscript OCR. No licence is shown on the home page; the corpus licence is unverified.
- **Borrow:** OpenITI URIs for Arabic works written in Anatolia (Konya, Bursa, Istanbul authors), and eScriptorium as the route for Ottoman-script OCR in the build phase.

**51. Other projects, briefly.**
- **Open Heritage 3D:** 14 Turkish datasets: 13 Çatalhöyük and the **Church of the Redeemer at Ani** ([data](https://openheritage3d.org/data)); licence per dataset, unverified.
- **Hethitologie-Portal Mainz:** has moved to [hethport.net](https://hethport.net/) (JavaScript only today). It is known as the main online resource for Hittite cuneiform editions and fragment concordances (contents not read today).
- **Archnet:** answered 429 today; its Turkish monument pages were not checked.
- **Kurdish Institute of Paris library:** [institutkurde.org](https://www.institutkurde.org/en/library/) holds "6,423 monographs on the Kurds, in 23 languages", with periodicals, photographs, film and sound archives, open to the public.
- **Library of Congress, Abdul Hamid II Collection:** the sultan's photograph albums of the empire. Bot-refused today; rights to be checked in a browser.

**52. Wikipedia "Timeline of Turkish history": [page](https://en.wikipedia.org/wiki/Timeline_of_Turkish_history).** It runs from 1600 BCE (the Hittite Empire) to 2020, with about 300 entries, densest in the 19th and 20th centuries. It has about 21 references, a "citation needed" tag and no Hijri dates. It calls itself a "dynamic list".
- **Gap:** no Neolithic (Göbekli Tepe, Çatalhöyük), thin citations, one calendar.

## 3. Patterns that work

- **A manuscript record with both calendars** (Topkapı: library, shelf mark, copyist, place and date of authorship, date of copying, Miladi and Hicri).
- **Separate craft roles on a book or object** (digitalSSM: calligrapher, illuminator, binder, tughra-maker, master, colophon, seals).
- **A cited place record** (Syriaca.org: every name and event footnoted; multilingual scripts; TEI/XML; CC BY).
- **An open, typed monument graph down to the neighbourhood** (Kültür Envanteri: CC BY-SA data, per-image licences, Wikidata-aligned, "an empty field means unknown").
- **Acquisition history on every object** (Discover Islamic Art's "How was object obtained by museum"; SMB's credit lines).
- **A chronological spine** (the Museum of Anatolian Civilizations' sections; TAY's chronological site inventory).
- **One object type through every era** (Pera's weights and measures, prehistory to Republic).
- **A building's own timeline** (Hagia Sophia: church, mosque, museum, mosque again; Topkapı a museum from 3 April 1924).
- **Province › district › town › theme** (Houshamadyan) and **memory tours** (KarDes).
- **The Ottoman administrative layer** (open gazetteers from population registers and *Osmanlı Yer Adları*).
- **Open data and an API** (Europeana; the Met, v1.1 now; the V&A with terms to respect; CONTENTdm's public API at digitalSSM; iDAI.gazetteer's JSON).

## 4. Contested history: how institutions present it today

The founder's decision is **labelled perspectives**: each view is stated, cited and labelled, with no verdict in the museum's voice. Below is only *how institutions present each topic online*, from what I read. It is a starting map of whose voices exist, not the museum's text. Where I did not read the page itself, I say so.

**1915 and the Armenians.**
- **Türkiye's foreign ministry** keeps an overview page, "The Events of 1915 and the Turkish-Armenian Controversy over History" ([mfa.gov.tr](https://www.mfa.gov.tr/the-events-of-1915-and-the-turkish-armenian-controversy-over-history_-an-overview.en.mfa)). It says Türkiye does not deny Armenian suffering and loss of life in the war, and that greater numbers of Turks died. It says Türkiye "objects to the one-sided presentation of this tragedy as a genocide". The site's language menu offers 11 languages, Greek and Arabic among them.
- **The Armenian Genocide Museum-Institute** in Yerevan ([genocide-museum.am](https://www.genocide-museum.am/eng/)) presents the events as the Armenian Genocide. It has sections for a chronology, mapping, photographs, documents grouped by the country of origin of their archives (American, British, German, Russian, French, Austrian, Turkish), survivors' stories, eyewitnesses and recognition by states, in English, Armenian, Turkish, Russian and French.
- **Academic and gazetteer framing:** Syriaca.org's Edessa record lists, as a dated event, "Massacres of some of Armenian and Syriac Christians during World War I".
- **Everyday life before 1915:** Houshamadyan reconstructs pre-war life rather than the events, and the Hrant Dink Foundation maps surviving buildings.
- **For the architect:** the founder's decision names three labels: the academic consensus as such, the official Turkish position as such, and the communities' own accounts. The academic-consensus label still needs its own cited scholarly sources (for example statements of genocide-studies bodies and standard histories). None were read for this survey; see §7.

**The 1923 population exchange.**
- **State museum page:** the Ephesus page mentions the exchange in passing, through the resettlement of Şirince (no. 4).
- **The Lozan Mübadilleri Vakfı** tells it through the families who came from Greece: a museum in Çatalca, homeland visits, songs in both languages.
- **The Greek side:** the Centre for Asia Minor Studies in Athens is known for its oral testimonies of refugees from Anatolia ([kms.org.gr](https://www.kms.org.gr/en/), bot-refused; unverified today).
- **The perspectives:** Muslims who left Greece; Orthodox Christians who left Anatolia (including the Turkish-speaking Karamanlides); and the Lausanne Convention itself as a dated event.

**The Kurdish question.**
- **The Turkish state pages I read** (muze.gov.tr, Kültür Portalı, Sanal Müze) present places by province and period. I found no page among them about Kurdish history or language. That is a statement about the pages I read, not about every state body.
- **Abroad:** the Kurdish Institute of Paris is the largest Kurdish library in the West by its own account.
- **Place names:** Nişanyan's estimate of about 4,000 renamed places of Kurdish origin (second-hand) and the renaming committee that worked until 1978 (Wikipedia, second-hand) are documented facts that need sources of their own.
- **The hard block applies.** Describe the armed conflict since 1984 only as "armed conflict", with dates, places and cited casualty figures. Name states, parties in parliament and institutions; **never name, link or cite any designated organisation** (AGENTS.md hard block; `docs/agents/content-safety.md`).

**Cyprus 1974.** I read neither government's main page; this is from search results only.
- **The Turkish government** (foreign ministry and Directorate of Communications) calls it the "Cyprus Peace Operation". It marks 20 July as "Peace and Freedom Day", grounds the operation in the 1960 Treaty of Guarantee, and rejects the word "occupation" ([MFA no. 142, 20 July 2024](https://www.mfa.gov.tr/no_-142_-20-temmuz-baris-ve-ozgurluk-bayrami-nin-50-yil-donumu-hk.en.mfa)).
- **The Republic of Cyprus** (Press and Information Office and foreign ministry) calls it the Turkish invasion and occupation. It cites the UN Charter and gives a figure of over 36.2% of its territory ([mfa.gov.cy](https://mfa.gov.cy/turkish-military-invasion-and-occupation.html); [PIO publications](https://publications.gov.cy/en/publications/2023/06/15/cyprus-still-occupied-still-divided-1974-2023)).
- **Scope:** Cyprus lies outside today's Turkey, so by the founder's scope it enters only where Turkey's story passes through it (as an event in Republican history), with both labels.

**Hagia Sophia (1453, 1934, 2020).**
- **The Directorate of Communications site** presents the 2020 reconversion through the 1462 endowment charter and foundation law, and has a page on international law.
- **The Ministry's museum** presents the building's four phases.
- **UNESCO's response** to the 2020 change is not covered here (WHC was bot-refused). Add it, labelled, from UNESCO's own decision text.

**Pattern across all five:** each institution presents one perspective, on its own site, in its own languages. The museum's contribution is to put them **side by side**, labelled, cited and dated, in a `perspectives` block on the event record. Sunni scholarly sources come first where a religious question is involved (AGENTS.md), then the academic view, the official positions and the communities' accounts, with no verdict.

## 5. Gaps turkey.islam.museum should fill

1. **One unbroken story, Neolithic to the Republic.** It would run:
   - Göbekli Tepe and Çatalhöyük;
   - Hatti, the Assyrian trading colonies and the Hittites; Troy; Urartu, Phrygia, Lydia, Lycia and Caria; the Achaemenids;
   - the Hellenistic kingdoms (Pergamon, Commagene); Roman Asia; Byzantium;
   - the Arab–Byzantine frontier; Manzikert; the Seljuks of Rum and the Danishmendids; the Artuqids; the Mongols and Ilkhanids;
   - the beyliks (Karaman, Germiyan, Aydın, the early Ottomans); the Ottoman centuries; the Tanzimat;
   - the wars and the exchange; the Republic.

   No site does this. The closest are the Anatolian Civilizations museum's galleries (to the Classical period) and Wikipedia's thinly cited timeline (from 1600 BCE).
2. **Every community in the main story.** Turks, Greeks, Armenians, Kurds, Syriacs, Jews, Laz, Circassians, Georgians, Alevis and Bektashis, Levantines, and the Balkan and Caucasian Muslim refugees. Today each has its own site (the Hrant Dink map, Houshamadyan, the Kurdish Institute, the Lozan foundation, Syriaca) and the state portals tell a single national story.
3. **Open licences.** Every Turkish state site I read is all rights reserved, and university images are sold per pose. Kültür Envanteri (CC BY-SA data) and the two Ottoman gazetteers (CC BY) are the only open Turkish datasets I found. Our CC0 data and CC BY-SA prose would be a first for a museum of Turkey.
4. **English access with Turkish depth.** The richest material (Kültür Portalı, Sanal Müze, TDV, TAY's monitoring, Kültür Envanteri's records, most of the Topkapı catalogue) is in Turkish. English-first prose that cites Turkish and Ottoman sources fills that gap. More languages can follow later (founder decision 3).
5. **Places down to the village, with all their names.** TAY, Nişanyan, the Ottoman gazetteers, iDAI, Pleiades, TIB, Syriaca and Kültür Envanteri each hold one layer. No one joins the ancient, Byzantine, Ottoman and modern names and hierarchies on one place record with cited sources.
6. **Objects joined back to their places.** Thousands of Anatolian objects are in Berlin (9,249 "Türkei" hits), London (3,240 at the V&A), New York (1,489 kept in our Met harvest), Paris, Copenhagen, Lisbon and St Petersburg, with no link to their village, site or workshop.
7. **Contested history with labelled perspectives,** side by side (§4). No digital museum does this for 1915, the exchange, the Kurdish question, Cyprus or Hagia Sophia.
8. **Citations on the page.** No Turkish state museum page I read cites a source. TDV, Syriaca and Discover Islamic Art do; we should do it on every page.
9. **Manuscripts and archives made findable.** Topkapı, the Manuscripts Institution, the National Library and the State Archives hold millions of pages behind logins, JavaScript portals or per-image fees. Our book and event records can carry their shelf marks and fonds codes and send readers to the right holding.
10. **Durability.** Seven Turkish state hosts did not answer today: topkapisarayi, anadolumedeniyetlerimuzesi, tiem, mkutup, efesmuzesi, yazmalar and ataturkkitapligi. One (istanbularkeoloji) served the wrong certificate, and the Met retired an API endpoint in October 2026. A static museum in git outlives them.
11. **Islam in Anatolia as lived religion,** not only monuments: the Mevlevi and Bektashi orders, Semah, *sohbet*, the *waqf* system that funded libraries and mosques, Diyanet and the Republic. UNESCO's list names the practices; no museum connects them to places, people and endowments.

## 6. What turkey.islam.museum should take from this

1. **Make the place graph the foundation, and model it on Kültür Envanteri and Syriaca.** Give each place typed records with a modern chain (il › ilçe › mahalle/köy) and an Ottoman chain (vilayet › sancak › kaza › nahiye › karye). Add a dated, sourced `names[]` block (language, script, period), and identifiers: Wikidata, Kültür Envanteri slug, Pleiades, iDAI gazId, TIB, Syriaca, the Ottoman gazetteer ids, UNESCO, the Ministry SectionId, and a future MUES or registry number.
2. **Copy the Topkapı and digitalSSM record fields, not their content.** Manuscripts need library and shelf mark, copyist, the date of authorship and the date of copying in both calendars, and separate roles for calligrapher, illuminator, binder and tughra-maker. These map onto islam.museum's EDTF + Hijri dates and `story_roles`.
3. **Run the timeline through every era,** using the Anatolian Civilizations museum's sequence for the pre-Islamic half. Use islam.museum's Seljuk, beylik and Ottoman records for the rest. Use the Republic's institutions (the Grand National Assembly, Diyanet, the 1924 museums) for the modern rooms. Thread single object types through it: weights and measures (Pera), coins (ANS harvest), carpets (TİEM).
4. **Put labelled perspectives on every contested event.** Each `perspectives` block names whose view it is (Sunni scholarship where religious, then academic consensus, the official Turkish position, the communities' own accounts, other states) and cites it, with no verdict (§4). Write the hard block into the Kurdish and modern-conflict rooms from the start.
5. **Add a sensitivity field for exact coordinates.** The Hrant Dink map's reported misuse by treasure hunters argues for publishing rural churches, monasteries, cemeteries and unexcavated mounds at village precision only.
6. **Give every object "where it is now and how it got there".** Holding museum, inventory number and a neutral, cited acquisition line (excavation share, Ottoman permit, purchase, transfer), as in Discover Islamic Art and the SMB credit lines.
7. **Take images only from open sources:**
   - the Met (CC0; re-harvest through API v1.1 only);
   - Cleveland and our other CC0 harvests;
   - SMB items marked public domain or CC BY-SA;
   - Europeana filtered to open reuse;
   - Kültür Envanteri images marked CC0 or CC BY-SA, checked per image;
   - public-domain maps.

   Never copy images from Turkish state sites, SALT (NC-ND), the V&A (768 px and four weeks), the BM (NC), the Louvre (paid), Houshamadyan, Hermitage, David or Khalili.
8. **Register Turkish scholarly sources as source families:** TDV İslâm Ansiklopedisi (labelled as Turkish Sunni scholarship), TAY, the Çatalhöyük archive reports, TIB volumes, *Osmanlı Yer Adları*, the State Archives' published catalogues and Koç's digital exhibitions. Cite them; never copy them.
9. **Check every outbound link on each build.** Seven state hosts were unreachable today and one served the wrong certificate; the automated link check from the Morocco plan should report them.
10. **Treat partner candidates as a founder decision.** Kültür Envanteri (open data, Wikidata-aligned) and the Koç Ottoman gazetteer team (CC BY) are the natural first conversations. Contact and partnership are outward-facing and are the founder's to start.

## 7. Things to avoid

- **Branding:** never use the Ministry's, the National Palaces', Diyanet's, a museum's or the state's name, logo or colours, and never look like an official Turkish site.
- **Images:** © on every state site; per-pose fees at Koç; NC-ND at SALT; personal-use-only at Houshamadyan; NC at the BM and Çatalhöyük; a four-week cache limit at the V&A; paid commercial use at the Louvre. Use only CC0, public domain or whitelisted images, credited, and link to the rest.
- **Licence mixing:** CC BY-SA (Kültür Envanteri) and CC BY (Syriaca, Pleiades, the Kabadayı gazetteer) data cannot be poured into our CC0 `data/`. Cite, restate facts, keep their ids.
- **Text:** our own words, cited to source and page, with at most 40 words of quotation. Do not scrape TDV, the State Archives, Topkapı's catalogue or digitalSSM. The SMB search site bars AI training on its content, so harvest only structured, licensed records.
- **Exact coordinates** of vulnerable sites (rural churches, monasteries, cemeteries, unexcavated mounds).
- **Verdicts in the museum's voice** on 1915, the exchange, the Kurdish question, Cyprus or Hagia Sophia. Each view is labelled and cited.
- **Designated organisations:** the islam.museum hard block applies in full. Nothing in this survey names or links one, and none of the projects surveyed is by or sympathetic to one. One government page I read refers to a 1970s–80s campaign of attacks on diplomats; our text describes such acts and attributes them, without naming any designated group.
- **Unverified figures:** the State Archives' 30 and 95 million, the Manuscripts Institution's 485,000 and 784,000, the National Library's 25.85 million, the Atatürk Library's collection counts, the Hrant Dink map's ~10,000 buildings, Nişanyan's counts and estimates, and TÜİK's 664 museums and 130,632 assets all come from the press or snippets. Check them before publication.

## 8. Open checks for a browser session

- **Atatürk Library:** its "Digitization and Open Access Policy" (the most promising possible open source in Turkey) and whether its host refuses foreign traffic.
- **The Türkiye Manuscripts Institution portal** (portal.yek.gov.tr): reuse terms and access without membership.
- **The State Archives:** whether any catalogue search is public without sign-in; published holdings figures.
- **The Ministry hosts** that did not answer (tiem.gov.tr, anadolumedeniyetlerimuzesi.gov.tr, efesmuzesi.gov.tr, mkutup.gov.tr, topkapisarayi.gov.tr), from a Turkish network if possible.
- **UNESCO WHC:** the exact list of Turkish properties and the tentative list. Also UNESCO's 2020 statements on Hagia Sophia.
- **Academic-consensus sources** for 1915 (scholarly bodies and standard histories) to sit beside the official Turkish position and the communities' accounts.
- **Licences:** iDAI.gazetteer's data licence, DigTIB's scope under CC BY-SA, OpenITI's corpus licence, Open Heritage 3D's per-dataset licences for Çatalhöyük and Ani, and the Boğaziçi digital archive's terms.
- **Bot-refused sites:** the British Museum, Benaki, Centre for Asia Minor Studies, DARMC, Archnet, LoC Abdul Hamid II albums and Nişanyan Yeradları (counts and terms).
- **The Hrant Dink Cultural Heritage Map:** current counts, methodology and terms (JavaScript app).
- **The Met API v1.1:** confirm the new search endpoint and its limits before any re-harvest.
