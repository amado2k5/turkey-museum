I am building a free, non-commercial digital museum of the whole history of Turkey (turkey.islam.museum, part of
islam.museum): today's Anatolia and Eastern Thrace in every era, from the Neolithic to the Republic. Its first version
will be written in English, but it must stand on Ottoman Turkish, modern Turkish, Arabic, Persian, Greek, Armenian,
Syriac, Latin, French, German and Hebrew/Ladino sources. Please search the web, Google Books and Turkish, Greek,
Armenian, French and German library sites for sources we can download and reuse.

## What I need most

1. **Ottoman chronicles, biographical dictionaries and geographies, in public-domain printed editions or scans**:
   Aşıkpaşazade (Istanbul 1914), Neşri, Oruç Bey, Tursun Bey, Sadeddin's *Tacü't-tevarih*, Selaniki, Peçevi, Naima,
   Raşid, Silahdar, Cevdet Pasha's *Tarih*, Evliya Çelebi's *Seyahatname* (Istanbul 1896-1938), Katip Çelebi's
   *Cihannüma* (Müteferrika 1732), *Kashf al-zunun* (Flügel 1835-58) and *Takvimü't-tevarih*, Taşköprüzade's
   *al-Shaqa'iq al-Nu'maniyya*, Mehmed Süreyya's *Sicill-i Osmani*, Hammer-Purgstall's *Geschichte des osmanischen
   Reiches*, the Salnames (state and provincial yearbooks), the *Düstur*, and the *Takvim-i Vekayi*. For each, the
   edition, its date, where a scan can be downloaded, and whether it is free.
2. **Seljuk, Byzantine and earlier sources** in public-domain editions or translations: Ibn Bibi (Houtsma 1902),
   Aksarayi, Aflaki's *Manaqib al-'arifin*, Rumi's *Masnavi* (Nicholson's edition: check its status), Ibn Battuta on
   Anatolia, Procopius, Anna Komnene, Niketas Choniates, Doukas, Kritoboulos, Sphrantzes, the Corpus Scriptorum
   Historiae Byzantinae (Bonn), Strabo, Herodotus, Xenophon's *Anabasis*, Pausanias, Hittite texts in early editions
   (Hrozný, Forrer), and the Kültepe tablets in early publications.
3. **19th- and early 20th-century scholarship and travel** (many are public domain): Texier, Hamilton, Fellows, Ramsay
   (*Historical Geography of Asia Minor*, *Cities and Bishoprics of Phrygia*), Garstang, Perrot and Guillaume, Humann,
   Sarre, Gurlitt (*Die Baukunst Konstantinopels*), van Berchem, Strzygowski, Bell and Ramsay (*The Thousand and One
   Churches*), Lynch's *Armenia*, Busbecq, Montagu, Tournefort, Pococke, von Moltke, Mordtmann. Which are free to
   download (Internet Archive, HathiTrust, Gallica, Heidelberg, BSB/MDZ, Google Books), and which items are public
   domain? Give the author's death year where it matters.
4. **Turkish official sources.** Turkish Law 5846, Article 31, excludes laws, regulations and court decisions from
   protection. Find where these can be downloaded, with their terms: the Resmî Gazete (since 1920), the constitutions
   (1876 Kanun-ı Esasi, 1921, 1924, 1961, 1982), the Düstur, the TBMM records (Zabıt Ceridesi), the treaties (Küçük
   Kaynarca, Paris 1856, Berlin 1878, Sèvres, Lausanne, Montreux), the TÜİK census results (1927 onwards) and the
   Ottoman censuses (1831, 1881-93, 1905-06, 1914), and data.tuik.gov.tr or other open-data portals.
5. **Turkish libraries and archives online**: the Turkish Presidency State Archives (Ottoman archives), the National
   Library (Milli Kütüphane, its digital library), the Süleymaniye manuscript library (YEK), İSAM, Atatürk Library
   (Istanbul municipality), SALT Research (Garanti), the Atatürk Kitaplığı digital archive, the TBMM library, the
   Hakkı Tarık Us collection, Boğaziçi and Bilkent university repositories, DergiPark. What can be downloaded, and on
   what terms?
6. **Communities of Anatolia**: open collections on Armenian history (the Armenian National Institute, the Calouste
   Gulbenkian Foundation, Houshamadyan), Greek Orthodox Anatolia (the Centre for Asia Minor Studies, ELIA), Syriac
   Christians (the Syriac Digital Humanities projects, Syriaca.org), Jewish and Ladino heritage (the National Library of
   Israel, the Sephardic studies collections), and Kurdish history (Kurdish Institute of Paris library). Mark which
   side each source comes from where history is contested.
7. **Photographs, postcards and film before 1930**, and open photographic archives of Turkish cities, mosques,
   bridges, caravanserais and excavations: the Abdülhamid II albums (Library of Congress), Abdullah Frères, Sébah &
   Joaillier, Gertrude Bell's archive (Newcastle), the German Archaeological Institute's iDAI.objects, the British
   Institute at Ankara, SALT, the Getty Research Institute, Europeana, the Freely-licensed Ottoman postcards collections.
8. **Archaeology and epigraphy**: open reports and data for Göbekli Tepe, Çatalhöyük (the Çatalhöyük Research Project
   archive), Hattusa, Troy, Gordion, Sardis, Ephesus, Aphrodisias, Pergamon, Zeugma; inscription databases (Searchable
   Greek Inscriptions/PHI, the Hethitologie Portal Mainz, the Corpus of Luwian inscriptions, Thesaurus Linguae
   Aegyptiae-style corpora for Hittite, the Arabic and Ottoman inscriptions of Anatolia (Thesaurus d'épigraphie
   islamique)), coin hoards and Anatolian coin databases.

## How to answer

**Return the answer as a JSONL file**: one JSON object per line, in a code block, or as a downloadable file named
`turkey-gemini-1.jsonl`. Every object has these fields (null when not known):

`id, name, institution, home_url, category, periods, themes, content_types, languages, approx_volume, access_method,
endpoint, turkey_filter, example_request, auth, rate_limit, robots_or_terms_on_crawling, reuse_class, license,
pd_basis, license_detail, attribution_required, terms_url, terms_quote, verified, priority, notes`

- `reuse_class` is `reuse` (we may republish it: public domain, CC0, CC BY, CC BY-SA, official texts),
  `read-and-cite` (we may read and cite it but not republish it) or `link-only`.
- For an Internet Archive item, put its identifier in `endpoint` and its `date` and `possible-copyright-status` in
  `notes`. For a HathiTrust item, give its full-view record URL and its rights code (for example `pd` or `pdus`). For a
  Gallica item, give its ark identifier.
- Only give an item you actually found today. Mark `verified: true` only for what you opened.
- Leave out pirated copies and shadow libraries, and anything produced by, about or sympathetic to extremist or
  designated terrorist organisations.
- Aim for at least 100 items, most valuable first.
