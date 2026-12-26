# The founder's decisions for turkey.islam.museum

Asked in one question card on 26 December 2026, when the founder said "Start Turkey" after the Morocco ground work was
ready for Fable. These bind the architect (Claude Fable 5.2) unless the founder changes them.

| # | Question | Decision |
|---:|---|---|
| 1 | Place and time | **Today's Turkey, every era**: Anatolia and Eastern Thrace from Göbekli Tepe and the Hittites through Byzantium, the Seljuks, the beyliks, the Ottomans and the Republic. Ottoman lands elsewhere (the Balkans, the Arab provinces, North Africa) appear only where the story passes through them; egypt.islam.museum and morocco.islam.museum already tell their own countries. |
| 2 | Contested modern topics (1915 and the Armenians, the Kurdish question, Cyprus 1974, the population exchange) | **Labelled perspectives**, as islam.museum's rules require: each view stated, cited and labelled (the academic consensus as such, the official Turkish position as such, the communities' own accounts), with no verdict in the museum's voice. |
| 3 | Language of the first version | **English only**, as for Egypt and Morocco; more languages later. Turkish, Ottoman Turkish and other sources are still gathered and cited. This is an exception to the seven-language rule of islam.museum's AGENTS.md, to be recorded in the repository when the build starts. |
| 4 | Graph database | **A new AuraDB Free account** under turkey@islam.museum, isolated from Egypt's and Morocco's. Created with the founder (the verification code comes to the founder's mail). |
| 5 | Recording | Not asked; taken as **no recording**, as the founder chose for Morocco. |

## Carried over from Morocco (same answers unless the founder says otherwise)

- The Turkey banner goes right after the Morocco banner on islam.museum, and turkey.islam.museum is created the same
  way as Egypt and Morocco, through the deploy workflow on GitHub.
- A separate R2 folder `turkey/` in the same buckets (`islam-museum-search`, `islam-museum-uat`).
- The founder starts every deploy; no agent deploys.
- No PDF, book, scan or other original file goes into the repository; originals stay on the LaCie.

## Still open (26 December 2026)

Each item needs the founder; the build can go on without any of them.

1. **The AuraDB Free instance** (decision 4). Chrome on this Mac is signed in to Morocco's Aura account, so the
   founder signs up for turkey@islam.museum in another browser profile or after signing out of Morocco's account
   there. The verification code goes to the founder's mail. Name the instance `turkey-islam-museum` and keep its
   credentials file.
2. **The nine secrets of `amado2k5/turkey-museum`**, set by the founder from the terminal as for Morocco:
   `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `TURKEY_INDEXNOW_KEY`,
   `NEO4J_URI`, `NEO4J_USERNAME`, `NEO4J_PASSWORD`, `NEO4J_DATABASE`. None is set on 26 December
   (`gh secret list --repo amado2k5/turkey-museum`).
3. **The missing name in the safety list** (Egypt open point 7): one blocked group is missing from the list Egypt
   copied, and no file names it. The founder gives the name once.
4. **Keys or accounts** for Europeana, SearchCulture.gr (Greek collections: ELIA, the Pontic and Sumela material), MKG
   Hamburg, Te Papa and Paris Musées.
5. **Terms to ask about:** the American Numismatic Society (its `robots.txt` disallows ClaudeBot for the whole site, so
   all its records were withdrawn on 26 December 2026, decision 24; permission would have to come from the ANS),
   Minneapolis (its open-access page and its GitHub README
   disagree on images), Penn Museum (images on request), TÜİK (no reuse terms found), the iDAI.gazetteer (no data
   licence stated), Open Heritage 3D (its pages say CC BY-NC, DataCite says CC BY for six datasets).
6. **A partnership with Kültür Envanteri** (87,953 cultural assets, CC BY-SA 4.0): the strongest open Turkish dataset.
   Whether to approach it is the founder's call.
7. **59 Wikimedia Commons files whose only rights statement is "No restrictions"**: shown only if the founder allows it
   (Egypt open point 1).
8. **Openly licensed items over the 2 GB limit** (the builder may fetch them if the founder agrees): the Çatalhöyük
   photogrammetry (9.97 GB), Kurmanji audio (50 GB), the Harbetsuvan geophysics (6.13 GB).
9. **Sites behind bot checks, not bypassed** (a person may fetch from them, or they are cited by link): the Library of
   Congress (Abdülhamid II albums, Photochrom, Bain, Matson), HathiTrust full text, Gallica, SALT Research, the National
   Library of Israel, the Qatar Digital Library, the Deutsche Digitale Bibliothek, Finna, Museums Victoria, OAPEN.
10. **Books:** the undated salnames (yearbooks) and the Türk Tarih Encümeni volumes are marked `read-only` until the
    authors' death dates are checked.

The Morocco open points (its founder-decisions file) are unchanged by this work.
