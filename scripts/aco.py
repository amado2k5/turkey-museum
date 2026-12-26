"""NYU Arabic Collections Online (ACO): every public-domain book relevant to a country, as PDF.

  python3 scripts/aco.py morocco            # discover, then download
  python3 scripts/aco.py morocco --list     # discover only (writes the selection file)
  python3 scripts/aco.py turkey             # the same for Turkey (its rules: RULES["turkey"], reasons_turkey)

Discovery has two parts.
  1. The MARC records in GitHub NYULibraries/aco-karms (shallow clone at $ACO_KARMS, default ~/.cache/aco-karms):
     work/<library>/<batch>/marcxml_out/*.xml, mapped to ACO volume ids by that batch's bsn-se-map.csv.
     Each record is kept when it matches one of the country's rules (place of printing, subjects, author, Sufi
     order, Maliki fiqh, al-Andalus, Maghrib); the reasons are stored with the record.
  2. The ACO site search (aco.dlib.nyu.edu/search), for volumes the repository does not map yet.

Files: books-public-domain/aco/<id>/<id>_hi.pdf (the high-resolution PDF from mc.dlib.nyu.edu; the low-resolution
one when no high one exists), <id>_marcxml.xml (the source record, when there is one) and _record.json.
books-public-domain/aco/_selection.jsonl lists every selected volume with its reasons.
ACO publishes no OCR text (its search covers metadata only), so none is saved.
Licence: ACO's own statement, recorded for every file (license_class pd).
"""
import csv, glob, html, json, os, re, subprocess, sys, time, unicodedata, urllib.parse, urllib.request
import xml.etree.ElementTree as ET
sys.path.insert(0, os.path.dirname(__file__))
from common import ROOT, UA, RateLimiter, fetch, load_manifest, already_have, write_file, record

LICENSE = ("Public domain (Arabic Collections Online statement, https://aco.dlib.nyu.edu/about: 'NYU has researched "
           "copyright requirements and restrictions for each of the countries of publication and believes the materials "
           "displayed on this site are all in the public domain'; all out-of-copyright books selected)")
NS = "{http://www.loc.gov/MARC21/slim}"
KARMS = os.environ.get("ACO_KARMS") or os.path.expanduser("~/.cache/aco-karms")
L_ACO, L_MC = RateLimiter(1.0), RateLimiter(1.0)   # one request a second per host
OUT = "books-public-domain/aco"


def fold(s):
    s = unicodedata.normalize("NFKD", s or ""); s = "".join(c for c in s if not unicodedata.combining(c))
    s = re.sub(r"[ʻʼ`'’‘ʹ]", "", s).lower()
    for a, b in (("أ", "ا"), ("إ", "ا"), ("آ", "ا"), ("ة", "ه"), ("ى", "ي")): s = s.replace(a, b)
    return s


RULES = {"morocco": dict(
    fez=r"\bfas\b|\bfez\b|\bfes\b",
    mor=(r"\bmorocc|\bmaroc|marruecos|marokko|\bfez\b|\bfes\b|\bfas\b|marrakesh|marrakech|marrakush|tangier|\btanjah\b|\btanger|"
         r"tetuan|tetouan|titwan|tatwan|\brabat\b|\bribat\b|meknes|miknas|sijilmas|idrisid|almoravid|almohad|marinid|merinid|"
         r"saadian|alaouite|ceuta|\bsabtah|essaouira|mogador|suwayrah|agadir|tafilalt|wazzan|ouezzane|larache|araish|\basilah\b|"
         r"azemmour|el jadida|tiznit|taroudant|ouarzazate|rif mountains|abd el-krim|\brif \(morocco|berbers? |berber languages|"
         r"tamazight|\bshilha|tashelhit"),
    mor_ar=(r"المغرب الاقصي|\bمراكش\b|\bفاس\b|\bطنجه\b|\bتطوان\b|\bمكناس\b|\bالرباط\b|\bسجلماسه\b|\bالمرابطين\b|\bالموحدين\b|"
            r"\bبني مرين\b|\bالسعديين\b|\bسبته\b|\bالصويره\b|\bتافيلالت\b|\bالعرائش\b"),
    magh=(r"maghrib|maghreb|africa, north|afrique du nord|algeria|algerie|tunisia|tunisie|libya|tripolitania|tripoli \(libya|"
          r"cyrenaica|ifriqiyah|tlemcen|tilimsan|kairouan|qayrawan|bejaia|ibadites|senussites"),
    andal=(r"spain -- history -- 711-1492|spain history 711-1|andalusia \(spain\)|arabs spain|muslims spain|ulama spain|moriscos|"
           r"mudejar|granada \(spain|granada \(kingdom|cordoba \(spain|cordova|sevilla \(spain|seville \(spain|nasrid|"
           r"umayyad dynasty|almoravides|almohades|spain civilization"),
    sufi=(r"tijan|shadhil|darqaw|jazuli|nasiriyah|kattaniyah|wazzaniyah|isawiyah|aissawa|sanusiyah|senussites|rahmaniyah|"
          r"zarruq|dalail al-khayrat|ibn mashish|abu madyan|habriyah|hamadsha"),
    maliki=r"malikite|maliki|mudawwanah|khalil ibn ishaq|ibn abi zayd",
    auth=(r"\bfasi\b|marrakushi|sijilmasi|wansharisi|\btanji\b|\bsabti\b|miknasi|salawi|ribati|titwani|tatwani|\bsusi\b|"
          r"kattani, (muhammad|abd)|nasiri, (ahmad|muhammad|jafar)|wazzani|ifrani|zayyani|ibn sudah|ibn zaydan|ibn ajibah|\byusi\b|"
          r"tawudi|bannani|hawwat|mayyarah|ibn ashir|ibn ajurrum|ajurrumi|jazuli|zarruq|tamgruti|ayyashi, (abd allah|abu salim)|"
          r"ibn battutah|ibn batuta|iyad ibn musa|ibn ghazi|ibn al-banna|ibn abi zar\b|jaznai|ibn idhari|ibn tufayl|ibn rushd|"
          r"averroes|ibn tumart|ibn khaldun|maqqari|ibn al-khatib|ibn abbad, muhammad ibn ibrahim|ibn juzayy|zaqqaq|sanhaji|"
          r"ibn al-qadi|ibn zakri|kansusi|darqawi|tijani, (ahmad|abu al-abbas)|ibn al-muwaqqit|ibn harzihim|ibn mashish|"
          r"bel, a\.|levi-provencal|ibn simak|ibn al-kardabus|baydhaq|ibn sahib al-salah|abu madyan, shuayb|"
          r"sanusi, muhammad ibn yusuf|leo, africanus"),
    # Maghrib-only records about modern law, government, parliaments or economics are left out (not the brief).
    modern_skip=(r"law and legislation|criminal law|commercial law|obligations \(law\)|constitutional law|petroleum|"
                 r"grand conseil|appropriations|almanacs|taxation|naturalization|labor unions|politics and government congresses|"
                 r"administrative law|education tunisia|students tunisia|harbors|domestic relations|land titles|"
                 r"rommel|lebanon description|crusades|iraq social|kharidat al-qasr|shiites"),
    # titles the site search finds that the repository does not map
    site_queries=[("subject", "Morocco"), ("q", "Morocco"), ("q", "Maroc"), ("pubplace", "Fas"), ("pubplace", "Fez"),
                  ("pubplace", "Morocco"), ("pubplace", "Rabat"), ("pubplace", "Ribat"), ("pubplace", "Titwan"),
                  ("pubplace", "Tetuan"), ("pubplace", "Tanjah"), ("pubplace", "Tangier"), ("pubplace", "Marrakush"),
                  ("pubplace", "Dar al-Bayda"), ("pubplace", "Casablanca"), ("pubplace", "Maghrib"), ("q", "Marrakesh"),
                  ("q", "Fas"), ("q", "Maghrib"), ("q", "Andalus"), ("q", "Tijaniyah"), ("q", "Shadhiliyah"),
                  ("q", "Jazuli"), ("q", "Kattani"), ("q", "Nasiri"), ("q", "Malikites"), ("q", "Idris"),
                  ("q", "Murabitun"), ("q", "Muwahhidun"), ("q", "Marinid"), ("q", "Ibn Battuta"), ("q", "Ibn Khaldun")],
    always=["nyu_aco001799", "cornell_aco000406", "cornell_aco000407", "columbia_aco000997", "auc_aco000455",
            "cornell_aco000560", "princeton_aco000864"],
)}


def reasons_turkey(r, R):
    """Turkey: printed in Istanbul or Anatolia; about Turkey, the Ottomans, Istanbul, Anatolia, the Seljuks, Byzantium,
    the Mecelle, the Kurds and Armenians (subjects or the transliterated title); an Ottoman or Anatolian first author;
    an Anatolian Sufi order (Mevlevi, Bektashi ...). The Arabic-script 880 fields are not used: they name imprints
    such as al-Matba'a al-'Uthmaniyya (Cairo, Baabda) and Da'irat al-Ma'arif al-'Uthmaniyya (Hyderabad)."""
    subj, place, title = fold(" | ".join(r["subjects"])), fold(r["place"]), fold(r["title"])
    auth = fold(r["authors"][0] if r["authors"] else "")
    if re.search(R["skip"], subj + " | " + title): return []
    why = []
    if re.search(R["ist"], place): why.append("printed-istanbul")
    elif re.search(R["ana"], place): why.append("printed-anatolia")
    if re.search(R["tur"], subj) or re.search(R["tur"], title): why.append("turkey-subject")
    elif (re.search(R["tur_title"], title) and not re.search(R["title_skip"], title + " | " + subj)
          and not re.search(R["province"], subj)):
        why.append("ottoman-title")
    if re.search(R["sufi"], subj + " | " + title): why.append("anatolian-sufi")
    if re.search(R["auth"], auth): why.append("ottoman-or-anatolian-author")
    return sorted(set(why))


RULES["turkey"] = dict(
    reasons=reasons_turkey,
    ist=(r"istanbul|stanbul|qustant|qistant|qustantin|constantinop|asitan|astanah|istanah|der ?saadet|darsaadat|"
         r"dar al-saadah|dar al-khilafah al-aliyah|konstantinopel"),
    ana=(r"\bankara\b|\bizmir\b|smyrna|\bbursa\b|brusa|\bkonya\b|qunyah|edirne|adrianople|\bdiyarbak|\bmardin\b|trabzon|"
         r"trebizond|\bkayseri\b|\bsivas\b|\berzurum\b|\burfa\b|antakya|iskenderun|alexandretta|\bhatay\b|"
         r"\bturkiya\b|\bturkey\b"),
    tur=(r"\bturkey\b|\bturks\b|\bturkish\b|ottoman|\bosmanli|constantinople|anatolia|asia minor|"
         r"seljuk|saljuq|byzantine empire|mecelle|majallat al-ahkam al-adliyah|rumelia|janissar|abdulhamid|abd al-hamid ii|"
         r"abdulaziz, sultan|mahmud ii, sultan|selim i, sultan|suleyman i, sultan|mehmed ii, sultan|mehmed v|"
         r"sultans turkey|ataturk|hejaz railway|hijaz railway|iskenderun|alexandretta|"
         r"hatay \(turkey|cyprus|crimean war|russo-turkish|greco-turkish|balkan peninsula history|"
         r"kurds(?! iraq)|kurdistan(?! \(iraq)|armenian question|armenians|armenia history"),
    tur_title=(r"dawlah al-aliyah|dawlah al-uthmaniyah|al-uthmaniyin|uthmaniyah|uthmani\b|qustantiniyah|asitanah|"
               r"al-atrak|\bal-turk\b|turkiya|anadol|saljuq|al uthman|bani uthman|inkishariyah"),
    title_skip=r"jahiz|uthman ibn affan|maqtal|masahif|mushaf|\brasm\b|fath al-uthmani|dairat al-maarif|niqula|suyuti",
    province=(r"^(?!.*turkey).*(iraq|egypt|sudan|lebanon|tunisia|syria|libya|damascus|baghdad|bahdinan)"),
    sufi=(r"mevlevi|mawlawiyah|bektash|baktash|bayramiyah|jalwatiyah|celvet|khalidiyah|jalal al-din rumi|"
          r"rumi, jalal al-din|masnavi|mathnawi"),
    auth=(r"tashk[ou]pr|tashkubri|katib celebi|katip celebi|katib chalabi|hajji khalifah|haci halife|ibn kamal pasha|"
          r"ibn kamal basha|kemalpasazade|fenari|fanari, muhammad|mulla khusraw|molla husrev|husrev, molla|khusraw, muhammad|"
          r"halabi, ibrahim ibn muhammad|birgivi|birkawi|birkili|abu al-suud muhammad|ebussuud|qaysari, dawud|"
          r"qunawi|qunyawi|bursawi|brusawi|bursevi|haqqi, ismail|shaykhzadah|shaykh zadah|qushji|kuscu|qadizadah|"
          r"qadi zadah|aqhisari|akhisari|cevdet|jawdat, ahmad|shidyaq, ahmad faris|sayyadi, abu al-huda|"
          r"naqshbandi, khalid|khalid, diya al-din|dhiya al-din khalid|qinalizadah|kinalizade|ibn bibi|aqsarayi|"
          r"aflaki|yazijizadah|lutfi pasha|tursun|sadeddin|khojah sad al-din|muhammad farid, 1868|"
          r"rustam baz|baz, salim rustum|ali haydar|nawfal, nawfal|gumushkhanawi|kumushkhanawi|gumushanevi|"
          r"kawthari|sabri, mustafa|elmalili|bitlisi|bidlisi|kharputi|kharbuti|kalanbawi|khadimi|izmiri|"
          r"kuzalhisari|tuqadi|babani, ismail|kemal, namik|koprulu|ahmet saip|mesut efendi|halil rifat"),
    skip=(r"ibn al-rumi|talkhis al-miftah|france, anatole|eichmann|^wa-al-dhariyat|\bmushaf\b"),
    site_queries=[("subject", "Turkey"), ("q", "Turkey"), ("q", "Ottoman"), ("q", "Uthmaniyah"), ("q", "Turks"),
                  ("q", "Istanbul"), ("q", "Constantinople"), ("q", "Qustantiniyah"), ("q", "Anatolia"),
                  ("q", "Seljuk"), ("q", "Saljuq"), ("q", "Byzantine"), ("q", "Mecelle"), ("q", "Majallah"),
                  ("q", "Ataturk"), ("q", "Abdulhamid"), ("q", "Mevlevi"), ("q", "Bektashi"), ("q", "Mawlawiyah"),
                  ("q", "Kurds"), ("q", "Armenians"),
                  ("q", "Katip Celebi"), ("q", "Tashkubrizadah"), ("q", "Kemalpasazade"), ("q", "Qunawi"),
                  ("pubplace", "Istanbul"), ("pubplace", "Qustantiniyah"), ("pubplace", "Asitanah"),
                  ("pubplace", "Astanah"), ("pubplace", "Constantinople"), ("pubplace", "Dar al-Khilafah"),
                  ("pubplace", "Der Saadet"), ("pubplace", "Dersaadet"), ("pubplace", "Ankara"), ("pubplace", "Izmir"),
                  ("pubplace", "Bursa"), ("pubplace", "Konya")],
    always=[],
)


def karms():
    if not os.path.isdir(os.path.join(KARMS, "work")):
        subprocess.run(["git", "clone", "--depth", "1", "-q", "https://github.com/NYULibraries/aco-karms.git", KARMS], check=True)
    return KARMS


def marc_records(base):
    """Every repository MARC record with its ACO volume ids."""
    for mapf in sorted(glob.glob(base + "/work/**/bsn-se-map.csv", recursive=True)):
        d = os.path.dirname(mapf); mp = {}
        for row in csv.reader(open(mapf, encoding="utf8", errors="replace")):
            if len(row) >= 2: mp[row[0].strip()] = row[1].strip()
        for x in sorted(glob.glob(d + "/marcxml_out/*.xml") or glob.glob(d + "/marcxml_in/*.xml")):
            bsn = re.match(r"[^_]+_(.+?)_marcxml", os.path.basename(x)).group(1)
            se = mp.get(bsn) or mp.get(bsn.lstrip("0"))
            if not se: continue
            try: r = ET.parse(x).getroot()
            except ET.ParseError: continue
            if r.tag != NS + "record": r = r.find(".//" + NS + "record")
            if r is None: continue
            dfs = lambda tag: r.findall(f'{NS}datafield[@tag="{tag}"]')
            def txt(df, codes=None):
                return " ".join((s.text or "") for s in df.findall(NS + "subfield")
                                if (codes is None or s.get("code") in codes) and s.get("code") not in "6058").strip()
            c008 = r.find(f'{NS}controlfield[@tag="008"]')
            vols = []
            for part in se.split("|"):
                vid, _, lab = part.partition(":"); vid = vid.strip()
                if re.match(r"^[a-z]+_aco\d+$", vid): vols.append((vid, lab.strip("'\" ")))
            yield dict(bsn=bsn, marcxml=x, volumes=vols,
                       title=" ".join(txt(df, "abnp") for df in dfs("245")),
                       authors=[txt(df, "abcdq") for t in ("100", "110", "700", "710") for df in dfs(t)],
                       subjects=[txt(df) for t in ("600", "610", "630", "650", "651", "655") for df in dfs(t)],
                       place=" | ".join(txt(df, "a") for t in ("260", "264") for df in dfs(t)),
                       publisher=" | ".join(txt(df, "b") for t in ("260", "264") for df in dfs(t)),
                       date=(c008.text[7:11] if c008 is not None and c008.text else ""),
                       date_statement=" | ".join(txt(df, "c") for t in ("260", "264") for df in dfs(t)),
                       arabic=[txt(df) for df in dfs("880")],
                       handle=" ".join(txt(df, "u") for df in dfs("856")),
                       contributed=" ".join(txt(df) for df in dfs("500") if "ACO" in txt(df)))


def reasons(r, R):
    if "reasons" in R: return R["reasons"](r, R)   # a country with its own rules (Turkey)
    subj, place, title = fold(" | ".join(r["subjects"])), fold(r["place"]), fold(r["title"])
    auth, allauth, ar = fold(r["authors"][0] if r["authors"] else ""), fold(" | ".join(r["authors"])), fold(" | ".join(r["arabic"]))
    why = []
    if re.search(R["fez"], place): why.append("printed-fez")
    elif re.search(R["mor"], place): why.append("printed-morocco")
    if "lithograph" in subj and re.search(R["mor"] + "|" + R["magh"], subj + " " + place): why.append("maghrib-lithograph")
    if re.search(R["mor"], subj) or re.search(R["mor"], title) or re.search(R["mor_ar"], ar): why.append("morocco-subject")
    if re.search(R["auth"], auth): why.append("maghribi-author")
    if re.search(R["sufi"], subj): why.append("maghrib-sufi")
    if re.search(R["maliki"], subj) and (why or re.search(R["magh"] + "|" + R["mor"], subj + " " + place) or re.search(R["auth"], allauth)):
        why.append("maghrib-maliki")
    if re.search(R["andal"], subj): why.append("andalus")
    if re.search(R["magh"], subj) or re.search(r"\bmaghrib\b", title): why.append("maghrib-subject")
    if why and set(why) <= {"maghrib-subject", "andalus"} and re.search(R["modern_skip"], subj + " " + title): return []
    return sorted(set(why))


def site_search(R, have):
    """Volumes the ACO site search returns for the country's queries and the repository does not map."""
    found = {}
    for field, value in R["site_queries"]:
        page = 1
        while True:
            url = "https://aco.dlib.nyu.edu/search?" + urllib.parse.urlencode({field: value, "scope": "containsAny", "rpp": 40, "page": page})
            try: body = fetch(url, L_ACO)[0].decode("utf8", "replace")
            except Exception as e: print("search error", field, value, str(e)[:80], flush=True); break
            items = body.split('<div class="item flexrow">')[1:]
            for it in items:
                m = re.search(r'aco\.dlib\.nyu\.edu/book/([a-z]+_aco\d+)/1">([^<]*)', it)
                if not m or m.group(1) in have or m.group(1) in found: continue
                def grab(cls): return [html.unescape(x).strip() for x in re.findall(rf'class="{cls}"[^>]*>([^<]*)<', it)]
                d = re.search(r'md_pubdate">\s*<span[^>]*>[^<]*</span>\s*([^<]*)<', it)
                found[m.group(1)] = dict(volumes=[(m.group(1), "")], title=html.unescape(m.group(2)), authors=grab("md_author"),
                                         subjects=grab("md_subject"), place=" | ".join(grab("md_pubplace")),
                                         publisher=" | ".join(grab("md_publisher")), date=(d.group(1).strip() if d else ""),
                                         provider=" | ".join(grab("md_provider")), arabic=[])
                why = reasons(dict(found[m.group(1)], subjects=[x.replace(" -- ", " ") for x in found[m.group(1)]["subjects"]]), R)
                if why: found[m.group(1)]["why"] = why + [f"site-search:{field}={value}"]
                else: del found[m.group(1)]
            n = re.search(r'numfound">([0-9,]+)<', body); total = int(n.group(1).replace(",", "")) if n else 0
            if page * 40 >= total or not items: break
            page += 1
    return found


def stream(url, rel, limiter, tries=4):
    """Write a large file to disk in 8 MB pieces; returns its size."""
    path = os.path.join(ROOT, rel); os.makedirs(os.path.dirname(path), exist_ok=True)
    for t in range(tries):
        try:
            limiter.wait()
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=900) as r, open(path + ".part", "wb") as out:
                if "pdf" not in (r.headers.get("Content-Type") or ""): raise ValueError("not a PDF: " + str(r.headers.get("Content-Type")))
                while True:
                    b = r.read(8 << 20)
                    if not b: break
                    out.write(b)
            with open(path + ".part", "rb") as f:
                if f.read(5) != b"%PDF-": raise ValueError("bytes are not a PDF")
            os.replace(path + ".part", path); return os.path.getsize(path)
        except urllib.error.HTTPError as e:
            if e.code == 404: raise
            print("retry", rel, e, flush=True); time.sleep(20 * (t + 1))
        except Exception as e:
            print("retry", rel, str(e)[:100], flush=True); time.sleep(20 * (t + 1))
    if os.path.exists(path + ".part"): os.remove(path + ".part")
    raise RuntimeError("gave up " + url)


def main():
    country = sys.argv[1]; R = RULES[country]
    base = karms(); sel = {}
    for r in marc_records(base):
        why = reasons(r, R)
        forced = [v for v, _ in r["volumes"] if v in R["always"]]
        if forced: why = sorted(set(why + ["named-in-source-list"]))
        if not why: continue
        r["why"] = why
        for vid, lab in r["volumes"]:
            sel[vid] = dict(r, id=vid, volume=lab, volumes=[v for v, _ in r["volumes"]])
    print(len(sel), "volumes selected from the repository", flush=True)
    extra = site_search(R, sel)
    for vid, r in extra.items(): sel[vid] = dict(r, id=vid, volume="", volumes=[vid])
    for vid in R["always"]:
        if vid not in sel: sel[vid] = dict(id=vid, volume="", volumes=[vid], title="", why=["named-in-source-list"])
    print(len(extra), "more from the site search;", len(sel), "volumes in all", flush=True)
    os.makedirs(os.path.join(ROOT, OUT), exist_ok=True)
    with open(os.path.join(ROOT, OUT, "_selection.jsonl"), "w", encoding="utf8") as f:
        for vid in sorted(sel): f.write(json.dumps({k: v for k, v in sel[vid].items() if k != "arabic"}, ensure_ascii=False) + "\n")
    if "--list" in sys.argv: return
    done = load_manifest(); n = total = 0
    for i, vid in enumerate(sorted(sel)):
        r = sel[vid]; d = f"{OUT}/{vid}"
        meta = {k: v for k, v in r.items() if k not in ("marcxml",)}
        meta.update(aco_url=f"https://aco.dlib.nyu.edu/book/{vid}/1", license=LICENSE, terms_url="https://aco.dlib.nyu.edu/about",
                    ocr="none published by ACO (its search covers metadata only)")
        pdf = None
        for kind in ("hi", "lo"):
            rel = f"{d}/{vid}_{kind}.pdf"
            if already_have(done, rel): pdf = rel; break
            url = f"http://mc.dlib.nyu.edu/files/books/{vid}/{vid}_{kind}.pdf"
            try:
                size = stream(url, rel, L_MC)
            except urllib.error.HTTPError as e:
                print("missing", kind, vid, e.code, flush=True); continue
            except Exception as e:
                print("ERROR", vid, kind, str(e)[:100], flush=True); continue
            record("aco", vid, rel, url, LICENSE, {"kind": "book-pdf", "resolution": kind, "title": (r.get("title") or "")[:200],
                                                    "why": r.get("why")})
            pdf = rel; n += 1; total += size; break
        if not pdf: continue
        meta["pdf"] = os.path.basename(pdf)
        rel = f"{d}/_record.json"
        write_file(rel, json.dumps(meta, ensure_ascii=False, indent=1).encode())
        if not already_have(done, rel):
            record("aco", vid, rel, meta["aco_url"], LICENSE, {"kind": "metadata"})
        if r.get("marcxml"):
            rel = f"{d}/{vid}_marcxml.xml"
            if not already_have(done, rel):
                write_file(rel, open(r["marcxml"], "rb").read())
                record("aco", vid, rel, "https://github.com/NYULibraries/aco-karms/blob/master/" + os.path.relpath(r["marcxml"], base),
                       "Public domain (NYULibraries/aco-karms repository, The Unlicense: released into the public domain)", {"kind": "marcxml"})
        if (i + 1) % 25 == 0: print(f"{i + 1}/{len(sel)} volumes, {n} PDFs, {total / 1e9:.1f} GB this run", flush=True)
    print(f"done: {n} PDFs, {total / 1e9:.2f} GB this run", flush=True)


if __name__ == "__main__":
    main()
