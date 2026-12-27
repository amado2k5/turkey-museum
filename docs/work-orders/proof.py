#!/usr/bin/env python3
"""The proofs of "Done when" that no command of the engine gives. Standard library only; it reads and changes nothing.

Run it from the root of the museum:  python3 -I docs/work-orders/proof.py <command> …
  words [600-900] <text> …      words of each text, without its head, headings, citations and directives; with limits: which text is outside
  cited [10/4] <text> …         citations, and the number of different sources; with limits: the least of each
  views [core=300-600] [account=100-200] [page=400-700] <text> …
                                words of the agreed core and of each `:: view`; a short account and a longest one above 1.5 times the shortest give a
                                WARNING and no fault: an account may be short when its sources say no more, and the page says so.
                                One account may be the bare sentence "The museum has found no published text of <whose account>.": nothing else, no citation
  lands <text of a level> …      the seven headings in their order, each with a citation or with the sentence that little is known; an opening before them
  since <year>                  the events that began in that year or later: which have neither the flag `contested` nor a frame
  parts <story> …                words and citations of each part, the stops without a record; the first two parts name a picture, a place or a record
  road <text or list>           the distance in km between one stop and the next, from the positions of the records
  accounts <order>              the rows of docs/work-orders/accounts.md of that order: no text, outside the form (120 to 300 words, 3 citations,
                                2 sources), or no page in dist/
  accounts all                  the whole table: rows by order, records that stand twice, unknown orders, first ranks without a row
  names <order>                 the Q numbers under "must have a page" in that order: record, and page in dist/; a row of QUESTIONS.md excuses one.
                                Persons stand under "get a page where they have a record": one without a record is counted and never named
  count <prov.by> <class> [has=<word>] [lacks=<word>] [least=<n>] [most=<n or n%>]
                                the records of one importer ("ingest/objects-*" is all of a kind), and those of them that have or lack a word
  unwritten                     how often the pages of /list/group/ say "Its page is not written yet." against the records of the class group without a page
  lies <order>                  the pairs "Q… north of Q…" and "Q… east of Q…" of that order, against the records
  table <file> [n]              the rows of the first table of a file; a row whose last cell is empty is open; n is the least number
                                with texts after n, page by page: a page whose text is there is ready and needs n rows that name it in the first cell;
                                a page without a text waits when a row of QUESTIONS.md begins "`event/<slug>` waits: <reason>": it is listed with the
                                reason, and never as done; a page that is neither is a fault
  shared <order>                the table “The shared subjects” of README.md: each record that the order makes is there, with the right `own`
  base                          the lists of T-01: levels, provinces, holders, sources, states.json, caution.json, the own files
  contested                     the rows "contested" of ingest/places.json and ingest/wikidata.json against the flags in data/
  pictures                      pictures that wait (waiting.mjs and the Commons queue); a row of QUESTIONS.md excuses one; the rows of ingest/alt.json
  lines                         ingest/unit-lines.json: 81 provinces by 13 levels, each a line with its source, or "none"
  stories                       docs/work-orders/stories.json: 30 candidates, 19 taken; their stops, levels and regions, with the story “A sun and a lion on a coin”
  sources                       the framed pages, from the tables "Each account has its document" of the orders and from accounts-found.md of T-09a:
                                page by page what is not in hand; the count before and after T-09a; each account has its row
  sources fifth                 the rows 1, 6, 11 ... of accounts-found.md, and whether the reader of T-09a has answered each
It ends with 1 when something is missing.
"""
import collections
import fnmatch
import glob
import hashlib
import json
import math
import os
import re
import subprocess
import sys

GAP = re.compile(r'(?m)^The museum has found no published text of ')
BARE = re.compile(r'The museum has found no published text of [^.{}();]{1,80}\.$')
CITE = re.compile(r'\{cite:([^\s}]+)[^}]*\}')


def text(path):
    with open(path, encoding='utf-8') as f:
        raw = f.read()
    return re.sub(r'\A---\n.*?\n---\n', '', raw, flags=re.S)


def words(body):
    body = re.sub(r'(?m)^(::|#).*$', '', CITE.sub('', body))
    return len(re.findall(r"[^\W_]+(?:['’\-][^\W_]+)*", body))


def limits(args, form):
    """Takes a first word such as 600-900 or 10/4 from the list of files."""
    m = re.fullmatch(form, args[0]) if args else None
    files = args[1:] if m else args
    if not files:
        sys.exit('no text is named')
    return [int(x) for x in m.groups()] if m else None, files


def asked():
    """What stands in QUESTIONS.md: an id or a number there has its question and is no fault."""
    with open('docs/work-orders/QUESTIONS.md', encoding='utf-8') as f:
        return set(re.findall(r'Q\d+|[a-z]+/[a-z0-9-]+', f.read()))


def records():
    out = {}
    for path in sorted(glob.glob('data/*/*.jsonl')):
        if os.path.basename(path).startswith('._'):
            continue
        with open(path, encoding='utf-8') as f:
            for line in f:
                if line.strip():
                    r = json.loads(line)
                    out[r['id']] = r
    return out


def qid(r):
    """The Q number of a record: `ext.wikidata` is a string, or an object with `id`."""
    q = (r.get('ext') or {}).get('wikidata')
    return str(q.get('id')) if isinstance(q, dict) else str(q) if q else None


def page(r):
    cls, slug = r['id'].split('/', 1)
    cls = 'level' if cls == 'period' else 'story' if cls == 'story' else 'script' if cls == 'topic' and r.get('kind') == 'script' else cls
    return os.path.exists(f'dist/{cls}/{slug}/index.html')


def order_file(order):
    found = glob.glob(f'docs/work-orders/{order}-*.md')
    if len(found) != 1:
        sys.exit(f'no order {order}')
    with open(found[0], encoding='utf-8') as f:
        return f.read()


def rows(path):
    """The rows of the first table of a file, as lists of cells."""
    out = []
    with open(path, encoding='utf-8') as f:
        for line in f:
            if line.startswith('|'):
                out.append([c.strip() for c in line.strip().strip('|').split('|')] if not line.rstrip().endswith('||')
                           else [c.strip() for c in line.strip()[1:-1].split('|')])
            elif out:
                break
    if len(out) < 2:
        sys.exit(f'no table in {path}')
    return out[2:]


def targets(r, *predicates):
    return [e[1] for e in r.get('rel', []) if e[0] in predicates]


def levels():
    with open('schema/periods.json', encoding='utf-8') as f:
        return json.load(f)['chapters']


def level(r, chapters):
    given = targets(r, 'in_period')
    if given:
        return given[0]
    y = (r.get('start') or r.get('end') or {}).get('y')
    if y is None:
        return None
    here = [c for c in chapters if c['start'] <= y and (c['end'] is None or y < c['end'])]
    return min(here, key=lambda c: (c['end'] or 9999) - c['start'])['id'] if here else None


def land(r, recs, depth=0):
    given = targets(r, 'in_area')
    if given or depth > 3:
        return given[0] if given else None
    for t in targets(r, 'located_in', 'part_of', 'found_at', 'made_in', 'occurred_at', 'buried_in', 'died_in', 'born_in'):
        got = land(recs[t], recs, depth + 1) if t in recs else None
        if got:
            return got
    return None


def km(a, b):
    (p, q), (s, t) = ([math.radians(x) for x in v] for v in (a, b))
    h = math.sin((s - p) / 2) ** 2 + math.cos(p) * math.cos(s) * math.sin((t - q) / 2) ** 2
    return 12742 * math.asin(math.sqrt(h))


def c_words(args):
    least, files = limits(args, r'(\d+)-(\d+)')
    bad = False
    for f in files:
        n = words(text(f))
        wrong = n == 0 or bool(least) and not least[0] <= n <= least[1]
        bad |= wrong
        print(n, f, 'OUTSIDE' if wrong else '', sep='\t')
    return bad


def c_cited(args):
    least, files = limits(args, r'(\d+)/(\d+)')
    least, bad = least or [1, 1], False
    for f in files:
        got = CITE.findall(text(f))
        wrong = len(got) < least[0] or len(set(got)) < least[1]
        bad |= wrong
        print(f'{len(got)} citations', f'{len(set(got))} sources', f, 'TOO FEW' if wrong else '', sep='\t')
    return bad


def c_views(args):
    size, files = {'core': (300, 600), 'account': (100, 200), 'page': None}, []
    for a in args:
        m = re.fullmatch(r'(core|account|page)=(\d+)-(\d+)', a)
        if m:
            size[m[1]] = (int(m[2]), int(m[3]))
        else:
            files.append(a)
    if not files:
        sys.exit('no text is named')
    if size['page'] and not any(a.startswith('core=') for a in args):
        size['core'] = None
    bad = False

    def out(n, kind):
        return '' if not size[kind] or size[kind][0] <= n <= size[kind][1] else f'OUTSIDE {size[kind][0]} to {size[kind][1]}'
    for f in files:
        # A view ends at the next `:: view` or at its `:: end`. What stands before the first view is the core.
        core, views, here = [], [], None
        for line in text(f).split('\n'):
            head = re.match(r':: view (.+)$', line)
            if head:
                here = []
                views.append((head[1].strip(), here))
            elif re.match(r':: end\s*$', line):
                here = None
            elif here is not None:
                here.append(line)
            elif not views:
                core.append(line)
        n = words('\n'.join(core))
        say, gaps = [(n, 'agreed core', out(n, 'core'))], []
        for label, lines in views:
            body = '\n'.join(lines)
            gap = bool(GAP.search(body))
            bare = bool(BARE.match(' '.join(body.split())))
            n = words(body)
            short = bool(size['account']) and n < size['account'][0] and not gap
            if gap:
                wrong = '' if bare and not label.startswith('Academic') and '(' not in label else 'NO STATED GAP: THE BARE SENTENCE ALONE, AND NEVER UNDER AN ACADEMIC LABEL OR ONE WITH BRACKETS'
            else:
                wrong = ('' if short else out(n, 'account')) or ('' if CITE.search(body) else 'NO CITATION')
            gaps.append(gap)
            say.append((n, label + (f' - WARNING: below {size["account"][0]}; does the page say that its sources say no more?' if short else ''), wrong))
        whole = words(text(f))
        say.append((whole, 'the whole page', out(whole, 'page')))
        sizes = [words('\n'.join(x)) for (_, x), gap in zip(views, gaps) if not gap]
        ratio = max(sizes) / max(min(sizes), 1) if sizes else 0
        say.append((f'{ratio:.2f}', 'longest against shortest' + (' - WARNING: more than 1.5; does the page say that a source says no more?' if ratio > 1.5 else ''), ''))
        say.append((sum(gaps), 'accounts without a published text', 'MORE THAN 1: THE PAGE WAITS' if sum(gaps) > 1 else ''))
        say.append((len(views), 'accounts', 'FEWER THAN 2' if len(views) < 2 else ''))
        print(f)
        for row in say:
            print('', *row, sep='\t')
            bad |= bool(row[2])
    return bad


def c_parts(files):
    recs, bad = records(), False
    for f in files:
        body = text(f)
        parts = re.split(r'(?m)^## (.+)$', body)
        print(f'{words(body)}\tthe whole\t{f}')
        for i, (title, part) in enumerate(zip(parts[1::2], parts[2::2])):
            ids = [x for row in re.findall(r'(?m)^:: (?:place|period|see|picture) (.+)$', part) for x in re.split(r'[,\s]+', row.strip()) if x]
            lost = [i for i in ids if i not in recs]
            n = len(CITE.findall(part))
            half = i < 2 and not re.search(r'(?m)^:: (?:place|picture|see) ', part)
            bad |= bool(lost) or n == 0 or half
            print(f'{words(part)}\t{title}\t{n} citations' + (f'\tno record: {", ".join(lost)}' if lost else '')
                  + ('\tthis half names no picture, place or record' if half else ''))
        print(f'{len(parts) // 2}\tparts')
        bad |= len(parts) // 2 < 2
    return bad


# The two shared roads of T-07 of which only a piece lies in this land.
SHORT = ('route/silk-roads', 'route/damascus-pilgrim-road')


def c_road(files):
    recs, bad = records(), False
    for f in files:
        with open(f, encoding='utf-8') as h:
            raw = h.read()
        if f.endswith('.json'):
            lists = {r['id']: r.get('stops', []) for r in json.loads(raw)['records']}
        else:
            lists = {f: re.findall(r'(?m)^:: place (\S+)', raw)}
        for name, stops in lists.items():
            bare = f.endswith('.json') and any(not isinstance(s, dict) or 's' not in s for s in stops)
            bad |= len(stops) < (2 if name in SHORT else 3) or bare
            print(name, f'{len(stops)} stops', 'a stop without its source (s)' if bare else '', sep='\t')
            last = None
            for s in stops:
                i = s.get('id') if isinstance(s, dict) else s
                geo = recs.get(i, {}).get('geo') or (s.get('geo') if isinstance(s, dict) else None)
                say = i or s.get('t')
                print(f'  {km(last, geo):.1f} km' if last and geo else '  -', say, '' if geo else '(no position)', sep='\t')
                last = geo or last
    return bad


def c_accounts(args):
    if args == ['all']:
        return all_accounts()
    if not args:
        sys.exit('name an order, or "all"')
    recs, bad, mine = records(), 0, []
    for r in rows('docs/work-orders/accounts.md'):
        if r[-1] == args[0]:
            mine.append(r[0].strip('`'))
    for i in mine:
        f = f'content/en/{i}.md'
        if not os.path.exists(f):
            say = 'no text'
        else:
            body = text(f)
            got = CITE.findall(body)
            say = ', '.join(x for x in (
                f'{words(body)} words' if not 120 <= words(body) <= 300 else '',
                f'{len(got)} citations' if len(got) < 3 else '',
                'one source' if len(set(got)) < 2 else '',
                'no record' if i not in recs else '' if page(recs[i]) else 'no page in dist/') if x)
        if say:
            bad += 1
            print(i, say, sep='\t')
    print(f'{len(mine)} accounts of {args[0]}, {bad} missing or outside the form')
    return bad or not mine


def all_accounts():
    listed = [(r[0].strip('`'), r[-1]) for r in rows('docs/work-orders/accounts.md')]
    orders = {os.path.basename(f).split('-')[1] for f in glob.glob('docs/work-orders/T-*.md')}
    twice = [i for i, n in collections.Counter(i for i, _ in listed).items() if n > 1]
    unknown = [r for r in listed if r[1].removeprefix('T-') not in orders]
    for o, n in sorted(collections.Counter(o for _, o in listed).items()):
        print(n, o, sep='\t')
    ids = {i for i, _ in listed}
    print('without a row, of the first rank:', *sorted(i for i, r in records().items() if r.get('imp') == 1 and i not in ids))
    print(f'{len(listed)} rows; twice: {twice}; unknown order: {unknown}')
    return twice or unknown or not listed


def load(path):
    with open(path, encoding='utf-8') as f:
        return json.load(f)


def c_lands(files):
    want, bad = [x['label'] for x in sorted(load('schema/areas.json')['areas'], key=lambda x: x['order'])], False
    if not files:
        sys.exit('no text is named')
    for f in files:
        parts = re.split(r'(?m)^## (.+)$', text(f))
        heads = [h.strip() for h in parts[1::2]]
        faults = [] if words(parts[0]) and CITE.search(parts[0]) else ['no opening with a citation before the first heading']
        if heads[:7] != want or heads[7:] not in ([], ['Beyond the border']):
            faults.append(f'the headings are {heads}')
        for h, part in zip(heads, parts[2::2]):
            if not CITE.search(part) and not re.search(r'This museum knows little of the ' + re.escape(h) + r' in this level\.', part):
                faults.append(f'"{h}" has no citation and does not say that little is known')
        print(f, f'{len(heads)} headings', '; '.join(faults) or 'right', sep='\t')
        bad |= bool(faults)
    return bad


def c_since(args):
    year = int(args[0]) if args and args[0].isdigit() else sys.exit('name a year')
    frames = load('schema/perspectives.json').get('frames', {})
    framed = set(frames) if isinstance(frames, dict) else {x.get('id') for x in frames}
    late = [r for i, r in records().items() if i.startswith('event/') and (r.get('start') or r.get('end') or {}).get('y', -99999) >= year]
    bare = [r['id'] for r in late if 'contested' not in r.get('flags', []) and r['id'] not in framed]
    print(*bare, sep='\n') if bare else None
    print(f'{len(late)} events since {year}, {len(bare)} without the flag or a frame')
    return bare


def c_shared(args):
    """The shared subjects that an order makes, against the records and their key `own`."""
    with open('docs/work-orders/README.md', encoding='utf-8') as f:
        found = re.findall(r'(?m)^\| `([a-z]+/[a-z0-9-]+)` \| [^|]+ \| ([^|]+) \| (no key|`"own":"([a-z]+)"`) \|$', f.read())
    mine = [(i, own or None) for i, by, _, own in found if by.strip() == args[0]]
    if not mine:
        sys.exit(f'no row of the table names {args[0]}')
    recs, bad = records(), []
    for i, own in mine:
        if i not in recs:
            bad.append(f'{i}: no record')
        elif recs[i].get('own') != own:
            bad.append(f'{i}: own is {recs[i].get("own")}, and the table says {own or "no key"}')
    print(*bad, sep='\n') if bad else None
    print(f'{len(mine)} shared subjects of {args[0]}, {len(bad)} faults')
    return bad


def c_base(_):
    bad = []
    chapters = levels()
    if [c['n'] for c in chapters] != list(range(1, 14)):
        bad.append(f'{len(chapters)} levels, and the numbers 1 to 13 are asked')
    # The levels of this museum may overlap; each begins later than the one below it.
    bad += [f'level {b["n"]} does not begin after level {a["n"]}' for a, b in zip(chapters, chapters[1:]) if b['start'] <= a['start']]
    bad += [f'level {c["n"]} has no end' for c in chapters[:-1] if c.get('end') is None]
    if 'end' not in chapters[-1] or chapters[-1]['end'] is not None:
        bad.append('the last level needs "end": null')
    bad += [f'level {c["n"]} has no line' for c in chapters if not c.get('long')]
    units = load('schema/admin.json')['units']
    held = [u for a in load('schema/areas.json')['areas'] for u in a.get('units', []) if not re.fullmatch(r'Q\d+', u)]
    if len(units) != 81 or sorted(held) != sorted(u['unit'] for u in units):
        bad.append(f'{len(units)} provinces, and the regions hold {len(held)}; both are 81')
    known = {s['id'] for s in load('schema/sources.json')['sources']}
    holders = load('schema/holders.json')['holders']
    if len(holders) < 27 or len(known) < 50:
        bad.append(f'{len(holders)} holders and {len(known)} sources; at least 27 and 50 are asked')
    bad += [f'{h["id"]}: no source {h["source"]}' for h in holders if h['source'] not in known]
    states, caution = load('schema/states.json'), load('schema/caution.json')
    bad += [f'states.json lacks {k}' for k in ('line', 'dynasties', 'eras', 'others', 'out') if not isinstance(states.get(k), list)]
    bad += [f'caution.json: {k}' for k in ('person_desc', 'person_occupation', 'event_desc') if caution.get(k) != '(?!)']
    own = os.environ.get('MUSEUM_OWN_RAW', '/Volumes/country-build/work/turkey/own')
    good = total = 0
    if os.path.exists('ingest/own-manifest.jsonl'):
        with open('ingest/own-manifest.jsonl', encoding='utf-8') as f:
            for line in f:
                if line.strip():
                    r, total = json.loads(line), total + 1
                    path = os.path.join(own, r['local_path'])
                    if os.path.exists(path):
                        with open(path, 'rb') as g:
                            good += hashlib.sha256(g.read()).hexdigest() == r['sha256']
    if good != total or not total:
        bad.append('own files are missing or differ, or ingest/own-manifest.jsonl is not there')
    print(*bad, sep='\n') if bad else None
    print(f'{len(chapters)} levels, {len(units)} provinces, {len(holders)} holders, {len(known)} sources, {good} of {total} own files, {len(bad)} faults')
    return bad


def c_contested(_):
    want = {}
    for f in ('ingest/places.json', 'ingest/wikidata.json'):
        want.update({r[0]: r[1] for r in load(f)['contested']})
    by = {qid(r): r for r in records().values() if qid(r)}
    bare = [by[q]['id'] for q in want if q in by and 'contested' not in by[q].get('flags', [])]
    print(f'{len(want)} rows, {sum(q not in by for q in want)} of them without a record, {len(bare)} records without the flag', *bare)
    return bare


def c_pictures(_):
    got = subprocess.run(['node', 'docs/work-orders/waiting.mjs'], capture_output=True, text=True)
    if got.returncode:
        sys.exit('docs/work-orders/waiting.mjs did not run: ' + next((x for x in got.stderr.splitlines() if 'Error' in x), 'no message'))
    waiting = [line.split('\t')[0] for line in got.stdout.splitlines() if line]
    queue = 'ingest/reports/commons-queue.jsonl'
    if os.path.exists(queue):
        seen = {r['id'] for r in load('content/reviews/media.json')['reviewed']}
        with open(queue, encoding='utf-8') as f:
            waiting += [i for i in (json.loads(line)['id'] for line in f if line.strip()) if i not in seen]
    waiting = list(dict.fromkeys(waiting))
    excused = asked()
    left = [i for i in waiting if i not in excused]
    alt = load('ingest/alt.json')
    alt = alt if isinstance(alt, list) else next(v for v in alt.values() if isinstance(v, list))
    broken = [r for r in alt if len(r) != 3 or not all(str(x).strip() for x in r)]
    first = {r['img'][0] for r in records().values() if r.get('img') and r.get('imp') in (1, 2)}
    none = sorted(first - {r[0] for r in alt})
    print(*('waits: ' + i for i in left), *('no words: ' + i for i in none), sep='\n')
    print(f'{len(waiting)} waiting, {len(left)} of them without a row in QUESTIONS.md; {len(alt)} rows of words, {len(broken)} broken; {len(none)} first pictures without words')
    return left or broken or none


def c_names(args):
    steps = order_file(args[0]).split('\n## Steps')[1].split('\n## Rules')[0]
    want, people = [], []
    for line in steps.splitlines():
        for head, into in (('must have a page', want), ('get a page where they have a record', people)):
            if head in line:
                into += re.findall(r'\bQ\d+\b', line.split(head, 1)[1])
    recs, excused = records(), asked()
    by = {qid(r): r for r in recs.values() if qid(r)}
    lost = told = 0
    for q in dict.fromkeys(want + [p for p in people if p in by]):
        r = by.get(q)
        say = 'no record' if not r else '' if page(r) else 'no page in dist/'
        if say:
            if q in excused or r and r['id'] in excused:
                told += 1
                say += ', and a row in QUESTIONS.md'
            else:
                lost += 1
            print(q, r['id'] if r else '-', say, sep='\t')
    # Nobody can read here who was left out: a person without a record is one of a number.
    away = sum(p not in by for p in set(people))
    many = away * 4 > len(set(people))
    print(f'{len(set(want))} names and {len(set(people))} persons, {lost} without a page and without a row in QUESTIONS.md, {told} with a row')
    print(f'{away} persons have no record' + ('. MORE THAN A QUARTER: ask, with this number alone' if many else ''))
    return lost or many or not want + people


def c_count(args):
    if len(args) < 2:
        sys.exit('name an importer and a class: count "ingest/objects-*" object')
    limit = dict(a.split('=', 1) for a in args[2:])
    if set(limit) - {'has', 'lacks', 'least', 'most'}:
        sys.exit('the limits are has=, lacks=, least= and most=')
    mine = [r for i, r in records().items() if i.startswith(args[1] + '/') and fnmatch.fnmatchcase(str((r.get('prov') or {}).get('by')), args[0])]
    got = mine
    for key in ('has', 'lacks'):
        if key in limit:
            got = [r for r in got if (limit[key] in json.dumps(r, ensure_ascii=False)) == (key == 'has')]
    for by, n in sorted(collections.Counter(r['prov']['by'] for r in mine).items()):
        print(n, by, sep='\t')
    share = 100 * len(got) / len(mine) if mine else 0
    most = limit.get('most', '')
    bad = not mine or len(got) < int(limit.get('least', 0)) or bool(most) and (share > float(most[:-1]) if most.endswith('%') else len(got) > int(most))
    print(f'{len(got)} of {len(mine)} records ({share:.1f}%)', 'OUTSIDE' if bad else '')
    return bad


def c_unwritten(_):
    bare = [i for i, r in records().items() if i.startswith('group/') and not page(r)]
    # The pages of the letters hold each record once; a class without such pages has the one list.
    files = [f for f in glob.glob('dist/list/group/*/**/index.html', recursive=True) if f.split('/')[3] != 'kind'] or glob.glob('dist/list/group/index.html')
    said = 0
    for path in files:
        with open(path, encoding='utf-8') as f:
            said += f.read().count('Its page is not written yet.')
    print(f'{said} times on {len(files)} pages of the list, {len(bare)} records of the class group without a page')
    return not files or said != len(bare)


def c_lies(args):
    by = {qid(r): r for r in records().values() if qid(r)}
    pairs = re.findall(r'(Q\d+)\W+(north|east) of\W[^|\n]*?(Q\d+)', order_file(args[0]))
    bad = not pairs
    for a, way, b in pairs:
        axis = 0 if way == 'north' else 1
        ra, rb = by.get(a), by.get(b)
        if not (ra and rb and ra.get('geo') and rb.get('geo')):
            say = 'no record or no position'
        else:
            say = 'right' if ra['geo'][axis] > rb['geo'][axis] else 'WRONG'
        bad |= say != 'right'
        print(ra['id'] if ra else a, f'{way} of', rb['id'] if rb else b, say, sep='\t')
    return bad


def c_table(args):
    least, texts = int(args[1]) if len(args) > 1 else 0, args[2:]
    if not texts:
        got = rows(args[0])
        for r in got:
            if not r[-1]:
                print('open:', *r[:3], sep='\t')
        openrows = sum(not r[-1] for r in got)
        print(f'{len(got)} rows, {openrows} open')
        return bool(openrows) or len(got) < least
    ready, waits, false = sort_pages(texts)
    got = rows(args[0]) if ready or os.path.exists(args[0]) else []
    bad = len(false)
    of = {i: [] for i in ready + list(waits) + false}
    for r in got:
        # The first cell names the page: `event/<slug>`, the slug alone, or the path of the text.
        hit = [i for i in of if re.search(r'(?<![\w-])' + re.escape(i.split('/')[1]) + r'(?![\w-])', r[0])]
        if len(hit) == 1:
            of[hit[0]].append(r)
        else:
            bad += 1
            print('a row that names no page of this order:', *r[:3], sep='\t')
    for i in ready:
        openrows = [r for r in of[i] if not r[-1]]
        for r in openrows:
            print('open:', *r[:3], sep='\t')
        wrong = bool(openrows) or len(of[i]) < least
        bad += wrong
        print(f'ready: {i}', f'{len(of[i])} rows of {least}', f'{len(openrows)} open', 'NO WHOLE PROOF' if wrong else 'proved', sep='\t')
    for i, why in waits.items():
        print(f'waits, not done: {i}', why, f'{len(of[i])} rows, not counted', sep='\t')
    for i in false:
        print(f'FALSE: {i}', 'no text, and no row in QUESTIONS.md that says that it waits and why', sep='\t')
    print(f'{len(ready)} ready, {len(waits)} waiting, {len(false)} neither; {bad} faults')
    return bad


def c_lines(_):
    units = [u['unit'] for u in load('schema/admin.json')['units']]
    chapters = [c['id'] for c in levels()]
    known = {r for r in records() if r.startswith('source/')}
    got = load('ingest/unit-lines.json')['lines']
    bad, told, none = [f'unknown province {u}' for u in got if u not in units], 0, 0
    for u in units:
        bad += [f'{u}: unknown level {c}' for c in got.get(u, {}) if c not in chapters]
        for c in chapters:
            x = got.get(u, {}).get(c)
            if x == {'none': True}:
                none += 1
            elif not x or not str(x.get('line', '')).strip():
                bad.append(f'{u} {c}: nothing')
            else:
                told += 1
                bad += [f'{u} {c}: {len(x["line"])} signs'] if len(x['line']) > 200 else []
                bad += [f'{u} {c}: no source {x.get("src")}'] if x.get('src') not in known else []
                bad += [f'{u} {c}: no place in the source ("at")'] if not str(x.get('at', '')).strip() else []
    print(*bad, sep='\n') if bad else None
    print(f'{len(units)} provinces by {len(chapters)} levels: {told} lines, {none} "none", {len(bad)} faults')
    return bad


def c_stories(_):
    listed = load('docs/work-orders/stories.json')['stories']
    recs, chapters, bad = records(), levels(), False
    seen = {c: (collections.Counter(), collections.Counter(), collections.Counter()) for c in (True, False)}

    def look(stops):
        """The levels and the regions that the stops touch, and the region that holds more than half of them."""
        here = [recs[i] for i in stops if i in recs]
        lands = [x for x in (land(r, recs) for r in here) if x]
        most = collections.Counter(lands).most_common(1)
        return {x for x in (level(r, chapters) for r in here) if x}, set(lands), most[0][0] if most and most[0][1] * 2 > len(stops) else None, here

    def count(chosen, got):
        for table, more in zip(seen[chosen], (got[0], got[1], [got[2]] if got[2] else [])):
            table.update(more)
    for s in listed:
        lost = [i for i in s['stops'] if i not in recs]
        got = look(s['stops'])
        count(False, got)
        if s.get('taken') is not None:
            count(True, got)
        if lost or not 5 <= len(s['stops']) <= 8:
            bad = True
            print(s['title'], f'{len(s["stops"])} stops', 'no record: ' + ', '.join(lost) if lost else '', sep='\t')
        else:
            full = sum(len(r.get('src', [])) > 1 for r in got[3])
            print(s.get('taken', '-'), s['title'], got[2] or 'no one region', f'{full} of {len(got[3])} full', sep='\t')
    # “A sun and a lion on a coin” is chosen from the start.
    first = re.findall(r'(?m)^:: (?:place|period|see) (.+)$', text('content/en/story/a-sun-and-a-lion-on-a-coin.md'))
    first = list(dict.fromkeys(x for row in first for x in re.split(r'[,\s]+', row.strip()) if x))
    got = look([i for i in first if not i.startswith('period/')])
    count(True, (got[0] | {i for i in first if i.startswith('period/')}, *got[1:3]))
    taken = sorted(s['taken'] for s in listed if s.get('taken') is not None)
    faults = [] if len(listed) == 30 else [f'{len(listed)} candidates, and 30 are asked']
    if taken != list(range(1, 20)):
        faults.append(f'{len(taken)} are taken, and the numbers 1 to 19 are asked')
    every = [x['id'] for x in load('schema/areas.json')['areas']]
    for chosen, name, most in ((False, 'the candidates', 10), (True, 'the chosen and the first story', 6)):
        a, l, h = seen[chosen]
        faults += [f'{name}: no stop in the level {c["n"]}' for c in chapters if not a[c['id']]]
        faults += [f'{name}: {k} is touched {l[k]} times, and 2 are asked' for k in every if l[k] < 2]
        faults += [f'{name}: {n} lie in {k}, and {most} is the most' for k, n in h.items() if n > most]
        print(f'{name}: levels', *(f'{c["n"]}:{a[c["id"]]}' for c in chapters))
        print(f'{name}: regions touched', *(f'{k.split("/")[1]}:{n}' for k, n in sorted(l.items())))
        print(f'{name}: lie in', *(f'{k.split("/")[1]}:{n}' for k, n in sorted(h.items())))
    print(*faults, sep='\n') if faults else None
    return bad or faults


FOUND, READER = 'docs/work-orders/accounts-found.md', 'docs/work-orders/proof/T-09a-reader.md'
HEAD = '| Page | Label | Needed or wished |'
CLOSED = re.compile(r'journals\.openedition\.org|casebook\.icrc\.org|medyascope\.tv|escholarship\.org')


def same(label):
    """The two academic labels are one account."""
    return 'Academic' if label.startswith('Academic ') else label


def cells(line):
    return [c.strip() for c in line.strip()[1:-1].split('|')]


def framed_pages():
    """page -> its order, its accounts, the needed ones and those in hand, from the tables of the framed orders."""
    out = {}
    for path in sorted(glob.glob('docs/work-orders/T-*.md')):
        inside = False
        with open(path, encoding='utf-8') as f:
            for line in f:
                line = line.strip()
                if line.startswith(HEAD + ' Document | Where |'):
                    inside = True
                    continue
                if not line.startswith('|'):
                    inside = False
                if not inside or line.startswith('|---'):
                    continue
                pages, label, need, _, where = cells(line)
                pages = re.findall(r'`([^`]+)`', pages)
                labels = [same(x) for x in re.findall(r'`([^`]+)`', label)]
                named = re.findall(r'`([^`]+)`', need)
                for page in pages:
                    p = out.setdefault(page, {'order': os.path.basename(path)[:5].rstrip('-'), 'all': set(), 'need': set(), 'hand': set()})
                    p['all'].update(labels)
                    if need == 'needed' or page in named:
                        p['need'].update(labels)
                    if where.startswith(('harvest', 'opened', 'in the museum')):
                        p['hand'].update(labels)
    return out


def state(page, p, hand):
    """The needed accounts that are not in hand, and: full, one gap, or waits ("A framed page", step 4)."""
    gaps = sorted(x for x in p['need'] - hand if not x.startswith('Finding of'))
    own = p['order'].startswith('T-30') and any(x.endswith('own account') for x in gaps)
    # The engine takes no stated gap under a label that names nobody, or that holds brackets (site/lib/frames.ts, isGap).
    cannot = any(x.startswith('Academic') or '(' in x for x in gaps)
    return gaps, 'waits' if len(gaps) > 1 or len(hand) < 2 or own or cannot else 'one gap' if gaps else 'full'


def found_tables():
    """The rows of the two tables of accounts-found.md, with their numbers of cells."""
    out, now = {9: [], 5: []}, None
    if os.path.exists(FOUND):
        with open(FOUND, encoding='utf-8') as f:
            for line in f:
                if line.startswith(HEAD):
                    now = len(cells(line))
                elif not line.startswith('|'):
                    now = None
                elif now in out and not line.startswith('|---'):
                    out[now].append(cells(line))
    return out[9], out[5]


def c_sources(args):
    found, lost = found_tables()
    bad = []
    if args[:1] == ['fifth']:
        read = {r[0]: r for r in rows(READER)} if os.path.exists(READER) else {}
        for n in range(1, len(found) + 1, 5):
            row, answer = found[n - 1], read.get(str(n))
            print(n, row[0], row[1], row[4] if len(row) > 4 else '', answer[-1] if answer else 'not read', sep='\t')
            if not answer or not answer[-1]:
                bad.append(f'row {n} has no answer of the reader')
        if not found:
            bad.append(f'{FOUND} has no row')
        print(*bad or ['no fault'], sep='\n')
        return bad
    pages = framed_pages()
    extra, asked_for = collections.defaultdict(set), collections.defaultdict(set)
    for kind, n, table in (('found', 9, found), ('not found', 5, lost)):
        for i, r in enumerate(table, 1):
            page = r[0].strip('`').split('/')[-1]
            label = same(r[1].strip('`')) if len(r) > 1 else ''
            if len(r) != n or not all(r):
                bad.append(f'{kind}, row {i}: {len(r)} cells, or an empty one; {n} are asked')
            elif page not in pages or label not in pages[page]['all']:
                bad.append(f'{kind}, row {i}: no such page or label in the orders')
            elif not re.fullmatch(r'\d{4}-\d\d-\d\d', r[-1]) or r[2] not in ('needed', 'wished'):
                bad.append(f'{kind}, row {i}: the day, or needed or wished')
            elif n == 9 and CLOSED.search(r[4]):
                bad.append(f'{kind}, row {i}: its address is on a closed host')
            else:
                asked_for[page].add(label)
                if n == 9:
                    extra[page].add(label)
    count, todo = {'before': collections.Counter(), 'after': collections.Counter()}, 0
    for page, p in pages.items():
        gaps, was = state(page, p, p['hand'])
        left, now = state(page, p, p['hand'] | extra[page])
        count['before'][was] += 1
        count['after'][now] += 1
        todo += len(gaps) or was == 'waits'
        if left or now == 'waits':
            print(p['order'], page, now, ', '.join(left) or 'only one account in hand', sep='\t')
        bad += [f'{page}: no row for {x}' for x in gaps if x not in asked_for[page]]
        if was == 'waits' and not gaps and not asked_for[page]:
            bad.append(f'{page}: no row for a second account')
    if not os.path.exists(FOUND):
        bad = [f'{FOUND} is not there yet: T-09a writes it']
    print(*bad, sep='\n') if bad else None
    for when, c in count.items():
        print(f'{when}: {len(pages)} pages; {c["full"]} have every needed account in hand; {c["one gap"]} have one gap; {c["waits"]} would wait')
    print(f'{todo} accounts to look for; {len(found)} rows found, {len(lost)} not found; {len(bad) or "no"} fault{"" if len(bad) == 1 or not bad else "s"}')
    return bad


def waiting():
    """The pages that wait, with the reason: the rows of QUESTIONS.md whose question begins "`event/<slug>` waits: <reason>". Another row that names a page excuses nothing."""
    with open('docs/work-orders/QUESTIONS.md', encoding='utf-8') as f:
        lines = [cells(x) for x in f if x.startswith('|')]
    found = (re.match(r'`([a-z-]+/[a-z0-9-]+)` waits: (\S.{9,})', x[2]) for x in lines if len(x) > 2)
    return {m[1]: m[2] for m in found if m}


def sort_pages(texts):
    """The ids of these texts: ready (the text is there, whatever QUESTIONS.md says), waiting with the reason, and neither."""
    ready, waits, false, known = [], {}, [], waiting()
    for a in texts:
        m = re.fullmatch(r'content/[a-z]{2}/([a-z-]+/[^/]+)\.md', a)
        if not m:
            sys.exit(f'{a} is no text of a page')
        if os.path.exists(a):
            ready.append(m[1])
        elif m[1] in known:
            waits[m[1]] = known[m[1]]
        else:
            false.append(m[1])
    return ready, waits, false


def goes_in(args):
    """The arguments without the texts of pages that wait. A text that is missing and does not wait stays, and the command stops at it."""
    texts = [a for a in args if re.fullmatch(r'content/[a-z]{2}/[a-z-]+/[^/]+\.md', a)]
    if not texts:
        return args
    ready, waits, false = sort_pages(texts)
    for i, why in waits.items():
        print(f'waits, not done: {i}', why, sep='\t')
    if not ready and not false:
        print('every page of this command waits; none is done')
        sys.exit(0)
    return [a for a in args if a not in texts or a.split('/', 2)[2][:-3] not in waits]


COMMANDS = {k[2:]: v for k, v in globals().items() if k.startswith('c_')}
if __name__ == '__main__':
    if len(sys.argv) < 2 or sys.argv[1] not in COMMANDS:
        sys.exit(__doc__)
    try:
        failed = COMMANDS[sys.argv[1]](sys.argv[2:] if sys.argv[1] == 'table' else goes_in(sys.argv[2:]))
    except FileNotFoundError as e:
        sys.exit(f'the file {e.filename} is not there')
    except json.JSONDecodeError as e:
        sys.exit(f'a file is no JSON: {e}')
    except KeyError as e:
        sys.exit(f'a list lacks the key {e}: see its shape in the order that writes it')
    except IndexError:
        sys.exit(f'the command "{sys.argv[1]}" needs one more word: run proof.py without words to see its form')
    sys.exit(1 if failed else 0)
