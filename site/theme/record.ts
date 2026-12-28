// The page of one record: the band of its level at the left edge, then what the museum knows of it, in the order of
// docs/engineering/03-information-architecture.md, sections 2.13, 2.14, 2.18 and 2.19. A place and a quiet page have files of their own.
import type { Ctx } from '#engine/site/kit/museum.ts';
import { cites } from '#engine/site/kit/parts.ts';
import { listView, recordView, rowOf, type Group, type RecordView } from '#engine/site/kit/views.ts';
import { year } from '#engine/site/lib/dates.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { frameOf } from '#engine/site/lib/frames.ts';
import { h, join, num, raw, type Raw } from '#engine/site/lib/html.ts';
import { byTime, type R, type Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { bandClass, depth, levelLine, levelsOf, levelUrl, moves, newestFirst, waysOn } from './levels.ts';
import { block, citeBlock, classIndex, creditLines, FEW, glance, homeNotice, idsBlock, keptLine, linked, more, namesBlock, nameLine, nRecords, partOf, picture, placeLine, plainRow, row, rows, sourcesBlock, tieLine, ties } from './parts.ts';
import { placePage } from './place.ts';
import { framedParts, isQuiet, quietPage } from './quiet.ts';
import { page, wordOf } from './shell.ts';

/** The order of the groups of ties: places first, then what stands and happened there, then people and things. */
export const GROUP_ORDER = ['units', 'i-places', 'place', 'monument', 'state', 'event', 'object', 'person', 'group', 'work', 'route', 'topic', 'holder'] as const;
/** What the engine is asked for on every page of a record. */
export const viewOf = (store: Store, r: R): RecordView => recordView(store, r, { classIndex: classIndex(), near: { km: 60, most: 6 }, groupOrder: GROUP_ORDER, groupCap: FEW });

/** The page of one record as a band: the margin with the level, the text, and beside it from the size of a laptop on the figures. */
export function recordBand(store: Store, level: string | undefined, main: Raw, side: Raw | ''): Raw {
  const c = store.chapters.find((x) => x.id === level);
  return h`<article class="${bandClass(c)}">${depth(store, level)}<div class="in${raw(side ? ' two' : '')}"><div class="col-main">${main}</div>${side ? h`<div class="col-side">${side}</div>` : ''}</div></article>`;
}

/** "Ways on" of a record: Up and Down in time, Across to its level. A record without a neighbour in time has its places in the list. */
export function recordWays(store: Store, v: RecordView): Raw | '' {
  const to = (x: R | undefined) => (x && hasPage(store, x) ? { href: x.url, label: x.label } : undefined);
  const c = store.chapters.find((x) => x.id === v.r.chapter);
  const area = v.r.area ? `#${v.r.area.slice(5)}` : '';
  const list = moves({ up: to(v.later), down: to(v.earlier), across: c && { href: `${levelUrl(c)}${area}`, label: c.label } });
  const w = v.way;
  const near = (key: string, x: R | undefined): Raw[] => (x && hasPage(store, x) ? [h`<a class="move" href="${x.url}"><span class="move-word">${t(key)}:</span> <span class="move-to">${x.label}</span></a>`] : []);
  return waysOn([...list, ...(w ? [...near('tl.move.before', w.prev), ...near('tl.move.next', w.next), h`<a class="move" href="${w.up.url}"><span class="move-word">${t('tl.move.list')}:</span> <span class="move-to">${w.up.label}</span></a>`] : [])]);
}

const groupsOf = (v: RecordView, keys: readonly string[]): Group[] => v.groups.filter((g) => keys.includes(g.key));

// ---- The block of a class (section 2.14) -------------------------------------------------------------------------

type ClassBlock = { body: Raw | ''; skip: readonly string[]; first?: boolean };
const NOTHING: ClassBlock = { body: '', skip: [] };

function stateBlock(store: Store, v: RecordView): ClassBlock {
  const { r } = v;
  const reigns = r.inb.filter((e) => e[0] === 'ruler_of').map((e) => ({ rec: store.byId.get(e[1]), from: e[2]?.from as number | undefined, to: e[2]?.to as number | undefined }))
    .filter((x): x is { rec: R; from: number | undefined; to: number | undefined } => Boolean(x.rec)).sort((a, b) => (a.from ?? 1e9) - (b.from ?? 1e9));
  const years = (x: { from: number | undefined; to: number | undefined }): string => (x.from === undefined ? '' : x.to !== undefined && x.to !== x.from ? t('date.range', year(x.from), year(x.to)) : year(x.from));
  const places = groupsOf(v, ['i-capital_of-place', 'i-under_state-place', 'i-related_to-place', 'o-related_to']).flatMap((g) => g.list).filter((x) => x.cls === 'place');
  const seats = new Set(r.inb.filter((e) => e[0] === 'capital_of').map((e) => e[1]));
  return {
    body: h`${block('rulers', t('tl.rulers'), reigns.length ? h`<ol class="rows rulers">${reigns.map((x) => plainRow(hasPage(store, x.rec) ? x.rec.url : undefined, x.rec.label, years(x)))}</ol>${groupsOf(v, ['i-ruler_of-person', 'i-ruler_of']).filter((g) => g.rest).map((g) => more(g.url, t('tl.rulers.list')))}` : '')}${
      block('places', t('tl.placesOfState'), places.length ? h`<ul class="rows">${[...new Set(places)].map((x) => row(store, rowOf(store, x, { from: r.id }), seats.has(x.id) ? t('tl.seat') : ''))}</ul>` : '')}`,
    skip: ['i-ruler_of-person', 'i-ruler_of', 'i-capital_of-place', 'i-under_state-place', 'i-related_to-place', 'o-related_to'],
  };
}
function eventBlock(store: Store, v: RecordView): ClassBlock {
  const places = groupsOf(v, ['o-occurred_at']).flatMap((g) => g.list);
  return {
    body: block('where', t('tl.whereWhen'), h`<dl class="facts"><div><dt>${t('tl.when')}</dt><dd>${v.when || t('tl.notRecorded')}</dd></div><div><dt>${t('tl.where')}</dt><dd>${places.length ? join(places.map((x) => linked(store, x)), ', ') : t('tl.notRecorded')}</dd></div></dl>`),
    skip: ['o-occurred_at'],
  };
}
function personBlock(v: RecordView): ClassBlock {
  const offices = v.facts.find((f) => f.key === 'offices');
  const reigns = (v.r.rel ?? []).filter((e) => e[0] === 'ruler_of' && typeof e[2]?.from === 'number');
  const line = (e: (typeof reigns)[number]): Raw => {
    const s = typeof e[2]?.s === 'number' ? v.r.src[e[2].s] : undefined;
    const note = s && v.sources.find((x) => x.id === s.id && (x.loc ?? '') === (s.loc ?? ''))?.n;
    const [from, to] = [e[2]!.from as number, e[2]!.to as number | undefined];
    const of = v.groups.flatMap((g) => g.list).find((x) => x.id === e[1]);
    return h`<div><dt>${of ? h`<a href="${of.url}">${of.label}</a>` : e[1]}</dt><dd>${t('tl.ruled', to !== undefined && to !== from ? t('date.range', year(from), year(to)) : year(from))}${cites(note || undefined)}</dd></div>`;
  };
  return { body: block('offices', t('tl.offices'), reigns.length || offices ? h`<dl class="facts">${reigns.map(line)}${offices ? h`<div><dt>${offices.label}</dt><dd>${join(offices.parts.map(partOf), '; ')}</dd></div>` : ''}</dl>` : ''), skip: ['o-ruler_of'] };
}
const groupBlock = (store: Store, v: RecordView): ClassBlock => {
  const at = newestFirst(store).filter((c) => levelsOf(v.r).includes(c.id));
  return { body: block('levels', t('tl.levelsOfGroup'), at.length ? h`<ul class="rows">${at.map((c) => plainRow(levelUrl(c), c.label))}</ul>` : ''), skip: [] };
};

/** A holder: what it holds from this land, level by level, and how these objects came to it, in its own words. */
function holderBlock(store: Store, v: RecordView): ClassBlock {
  const held = v.groups.find((g) => g.list.some((x) => x.cls === 'object'));
  const list = (held?.list ?? []).filter((x) => x.cls === 'object').sort(byTime);
  const levels = newestFirst(store).map((c) => ({ c, own: list.filter((x) => x.chapter === c.id) })).filter((x) => x.own.length);
  const lines = list.map((x) => ({ x, says: x.facts?.find((f) => f.k === 'credit line')?.v })).filter((x) => x.says);
  return {
    first: true, skip: held ? [held.key] : [],
    body: h`${block('holds', t('tl.holds'), list.length ? h`<p>${list.length === 1 ? t('tl.object.one', 1) : t('tl.objects', num(list.length))}</p>${levels.map(({ c, own }) => h`<h3><a href="${levelUrl(c)}">${c.label}</a> <span class="years">${own.length === 1 ? t('tl.object.one', 1) : t('tl.objects', num(own.length))}</span></h3>${rows(store, own.slice(0, FEW).map((x) => rowOf(store, x, { from: v.r.id })))}`)}${held?.rest ? more(held.url, t('tl.allOf', num(held.list.length))) : ''}` : '')}${
      block('came', t('tl.came'), lines.length ? h`<p class="account-label">${t('tl.states', v.title)}</p><ul class="rows">${lines.map(({ x, says }) => plainRow(hasPage(store, x) ? x.url : undefined, x.label, '', String(says)))}</ul>` : '')}`,
  };
}

/** Every record that rests on a source, by class. The engine gives no such list. */
export function citedIn(store: Store, r: R): R[] {
  return [...store.byId.values()].filter((x) => x.cls !== 'media' && x !== r && x.src.some((s) => s.id === r.id)).sort((a, b) => (a.cls === b.cls ? byTime(a, b) || (a.sort < b.sort ? -1 : 1) : a.cls < b.cls ? -1 : 1));
}
function sourceBlock(store: Store, v: RecordView): ClassBlock {
  const list = citedIn(store, v.r);
  const way = v.r.page ?? v.r.src.find((s) => s.url)?.url;
  const shown = list.slice(0, FEW * 2);
  return {
    first: true, skip: [],
    body: h`${way ? h`<p class="more"><a href="${way}" rel="external">${t('tl.toSource')}</a></p>` : ''}${block('rest', t('tl.restOn'), list.length ? h`<p>${nRecords(list.length)}</p>${[...new Set(shown.map((x) => x.cls))].map((cls) => h`<h3>${store.schema.classes[cls]!.plural.replace(/^./, (x) => x.toUpperCase())}</h3>${rows(store, shown.filter((x) => x.cls === cls).map((x) => rowOf(store, x)))}`)}${list.length > shown.length ? more(`${v.r.url}cited-in/`, t('tl.allOf', num(list.length))) : ''}` : h`<p class="none">${t('list.empty')}</p>`)}`,
  };
}

const provenance = (v: RecordView): Raw | '' => {
  const from = v.facts.find((f) => f.key === "where it comes from, in the holder's words");
  const credit = v.facts.find((f) => f.key === 'credit line');
  const holder = v.groups.find((g) => g.key === 'o-held_by')?.list[0];
  return block('from', t('tl.comesFrom'), from || credit ? h`<p class="account-label">${t('tl.states', holder?.label ?? '')}</p>${[from, credit].map((f) => (f ? h`<p>${join(f.parts.map(partOf), '; ')}</p>` : ''))}` : '');
};

// ---- The page ---------------------------------------------------------------------------------------------------

export function recordPage(ctx: Ctx, r: R): void {
  const { store } = ctx;
  if (isQuiet(r)) { quietPage(ctx, viewOf(store, r)); return; }
  if (r.cls === 'place') { placePage(ctx, r); return; }
  const v = viewOf(store, r);
  // A frame of the kinds D to G: the page keeps the look of its class, and the agreed core and the labelled accounts stand in the place of the account.
  const framed = v.frame ? framedParts(store, v) : undefined;
  const own = r.cls === 'state' ? stateBlock(store, v) : r.cls === 'event' ? eventBlock(store, v) : r.cls === 'person' ? personBlock(v)
    : r.cls === 'group' ? groupBlock(store, v) : r.cls === 'holder' ? holderBlock(store, v) : r.cls === 'source' ? sourceBlock(store, v) : NOTHING;
  const plain = r.cls === 'holder' || r.cls === 'source';
  const levels = plain ? [] : levelsOf(r);
  const fact = (k: string) => r.facts?.find((f) => f.k === k)?.v;
  const line = r.cls === 'object' ? h`<p class="place-line">${keptLine(store, r)}</p>` : r.cls === 'holder' ? h`<p class="place-line">${[fact('city'), fact('country')].filter(Boolean).join(', ')}</p>`
    : r.cls === 'source' ? h`<p class="place-line"><a href="/about/sources/">${t('foot.sources')}</a></p>` : placeLine(store, r);
  const lead = v.pictures.lead ? picture(store, v.pictures.lead, { lead: true, of: r }) : '';
  const main = h`<header class="record-head">${levelLine(store, levels)}${line}<h1>${v.title}</h1>${nameLine(v)}<p class="kind-line">${[v.kind, v.when].filter(Boolean).join(', ')}</p>${v.desc && r.cls !== 'holder' ? h`<p class="lede">${v.desc}</p>` : ''}</header>
${tieLine(v)}${homeNotice(v)}${lead}${own.first ? own.body : ''}${framed ? h`${framed.text}${framed.words}` : v.account ?? ''}${own.first ? '' : own.body}${r.cls === 'object' ? provenance(v) : ''}
${ties(store, v, v.groups.filter((g) => !own.skip.includes(g.key)), t('tl.tiedTo'))}
${block('near', t('rec.near'), v.near.length ? h`<ul class="rows">${v.near.map((x) => row(store, rowOf(store, x.rec, { from: r.id }), t('rec.near.km', x.km < 10 ? x.km.toFixed(1) : num(Math.round(x.km)))))}</ul>` : '')}
${v.pictures.more.map((id) => picture(store, id, { of: r }))}
${framed ? framed.sources : sourcesBlock(v.sources)}${citeBlock(v.citeName, r.url)}`;
  const side = h`${glance(v, ['offices', ...(r.cls === 'object' ? ["where it comes from, in the holder's words", 'credit line'] : [])])}${v.remarks.map((x) => h`<p class="m-derived">${x}</p>`)}${namesBlock(v)}${idsBlock(v)}${creditLines(v)}`;
  const word = wordOf(r);
  const careful = r.flags?.includes('contested') || Boolean(frameOf(r.id));
  const { image: _image, ...withoutImage } = v.jsonLd;
  const title = r.cls === 'holder' ? t('tl.holder.title', v.fullTitle) : v.fullTitle;
  ctx.page(r.url, page(store, { url: r.url, title, desc: v.description, jsonLd: careful ? withoutImage : v.jsonLd, ...(v.card && !careful && !plain ? { card: v.card } : {}), ...(word ? { under: word } : {}) },
    h`${recordBand(store, plain ? undefined : r.chapter, main, side.s.trim() ? side : '')}${recordWays(store, v)}`), { family: ['object', 'holder', 'source'].includes(r.cls) ? r.cls : 'record' });
  connectionPages(ctx, v);
  if (r.cls === 'source') longList(ctx, r, `${r.url}cited-in/`, t('tl.restOn'), citedIn(store, r), FEW * 2);
}

/** The full list of each group of ties that the page shows in part. */
export function connectionPages(ctx: Ctx, v: RecordView): void {
  for (const g of v.groups) if (g.rest) longList(ctx, v.r, g.url, g.title, g.list, 0, g.cert);
}
function longList(ctx: Ctx, r: R, base: string, title: string, items: readonly R[], shown: number, cert?: Map<string, string>): void {
  if (items.length <= shown) return;
  const { store } = ctx;
  const word = wordOf(r);
  for (const p of listView(store, { base, items, from: r.id, ...(cert ? { cert } : {}) })) {
    const name = `${t('tl.group.of', r.label, title)}${p.pages > 1 ? `, ${t('list.page', p.n, p.pages)}` : ''}`;
    ctx.page(p.url, page(store, { url: p.url, title: name, ...(word ? { under: word } : {}) }, h`<div class="${bandClass(undefined)}">${depth(store)}<div class="in"><p class="place-line"><a href="${r.url}">${r.label}</a></p><h1>${t('tl.group.of', r.label, title)}</h1>${rows(store, p.rows)}${pager(p)}</div></div>
${waysOn([h`<a class="move" href="${r.url}"><span class="move-word">${t('tl.move.back')}:</span> <span class="move-to">${r.label}</span></a>`])}`), { family: 'connections' });
  }
}
export const pager = (p: { n: number; pages: number; prev?: string; next?: string; numbers: ({ n: number; url: string } | null)[] }): Raw | '' => (p.pages > 1
  ? h`<nav class="pager" aria-label="${t('list.pages')}">${p.prev ? h`<a rel="prev" href="${p.prev}">${t('list.prev')}</a> ` : ''}${p.numbers.map((x) => (x ? x.n === p.n ? h`<span aria-current="page">${x.n}</span> ` : h`<a href="${x.url}">${x.n}</a> ` : '… '))}${p.next ? h`· <a rel="next" href="${p.next}">${t('list.next')}</a>` : ''}</nav>` : '');
