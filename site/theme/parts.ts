// What many pages of Turkey in Layers share: a row of a list, the names, "At a glance", the pictures, the sources, and the
// place line that says where a record is.
import { cites, figureParts, name, sourceLine, thumb } from '#engine/site/kit/parts.ts';
import { rowOf, type Group, type Part, type RecordView, type Row, type RowOpts, type SourceRow } from '#engine/site/kit/views.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { h, join, num, raw, type Raw } from '#engine/site/lib/html.ts';
import { capital } from '#engine/site/lib/labels.ts';
import { origin } from '#engine/site/lib/meta.ts';
import type { R, Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { config, country } from '#engine/tools/lib/config.mjs';
import { seen, slugOf } from './levels.ts';

/** "A few rows": so many records of one group stand on a page itself. The rest are in a list of their own. */
export const FEW = 4;

/** The classes with a list from A to Z, in the order of the page /list/. */
export const LISTED = ['place', 'object', 'monument', 'state', 'event', 'person', 'group', 'work', 'route', 'topic', 'holder', 'source'] as const;
/** The address of the list of each class: also `classIndex` of the museum. */
export const classIndex = (): Record<string, string> => ({ ...Object.fromEntries(LISTED.map((c) => [c, `/list/${c}/`])), period: '/level/', area: '/place/', story: '/story/' });

export const pluralOf = (store: Store, cls: string): string => capital(store.schema.classes[cls]?.plural ?? cls);
export const of = (store: Store, cls: string): R[] => store.byClass.get(cls) ?? [];
export const linked = (store: Store, r: R): Raw => (hasPage(store, r) ? h`<a href="${r.url}">${r.label}</a>` : h`${r.label}`);

/** A figure of the museum about itself, as the data gives it. */
export const claim = (key: string, n: number): Raw => h`<span data-claim="${key}">${num(n)}</span>`;
/** A string that holds an element: the string is cut at its places. */
export const cut = (text: string, ...parts: (Raw | string)[]): Raw => h`${text.split(/\{(\d)\}/).map((x, i) => (i % 2 ? parts[Number(x)] ?? '' : x))}`;
/** Every record of the museum but its pictures. */
export const total = (store: Store): number => [...store.byClass].filter(([c]) => c !== 'media').reduce((n, [, l]) => n + l.length, 0);

/**
 * What the museum holds at one level or in one region, class by class: "3 places, 2 states, 5 finds". The engine's check
 * `claims` counts a class at a level, and has no name for all classes together, so a page that is no page of a record gives these.
 */
export function tally(store: Store, list: readonly R[], scope: string): Raw | '' {
  const parts = LISTED.flatMap((cls) => {
    const n = list.filter((r) => r.cls === cls).length;
    const c = store.schema.classes[cls];
    return n && c ? [h`${claim(`records:${cls}:${scope}`, n)} ${n === 1 ? c.label : c.plural}`] : [];
  });
  return parts.length ? join(parts, ', ') : '';
}
export const nRecords = (n: number): string => (n === 1 ? t('tl.record.one', n) : t('list.count', num(n)));

export const block = (id: string, title: string, body: Raw | '' | undefined): Raw | '' => (body ? h`<section class="block" aria-labelledby="h-${id}"><h2 id="h-${id}">${title}</h2>${body}</section>` : '');

// ---- Rows -------------------------------------------------------------------------------------------------------

/** One record as a row: a small picture, its name, its name in its script, its kind, place and years, one line. No row has a frame. */
export function row(store: Store, x: Row, extra: Raw | string = '', o: { picture?: false } = {}): Raw {
  const meta = join([x.kind ? capital(x.kind) : '', x.where, x.when, x.doubt].filter(Boolean), ' · ');
  const pic = x.thumb && o.picture !== false ? thumb(store, x.r, 400) : '';
  return h`<li class="row${raw(pic ? ' has-pic' : '')}">${pic ? h`<span class="row-pic">${pic}</span>` : ''}<div class="row-text">${x.url ? h`<a class="row-name" href="${x.url}">${x.label}</a>` : h`<span class="row-name">${x.label}</span>`}${
    x.names.length ? h` <span class="row-names">${join(x.names.slice(0, 2).map((n) => name(n.text, n.lang)), ' · ')}</span>` : ''}${meta.s ? h`<div class="row-meta">${meta}</div>` : ''}${x.desc ? h`<div class="row-line">${x.desc}</div>` : ''}${extra ? h`<div class="row-line">${extra}</div>` : ''}</div></li>`;
}
export const rows = (store: Store, list: readonly Row[], o: { picture?: false } = {}): Raw => (list.length ? h`<ul class="rows">${list.map((x) => row(store, x, '', o))}</ul>` : h`<p class="none">${t('list.empty')}</p>`);
export const rowsOf = (store: Store, list: readonly R[], o: RowOpts = {}): Raw => rows(store, list.map((r) => rowOf(store, r, o)));
/** A row of the museum's own that is no record: a list, a kind, a level. */
export const plainRow = (href: string | undefined, label: string, meta: Raw | string = '', line: Raw | string = ''): Raw =>
  h`<li class="row"><div class="row-text">${href ? h`<a class="row-name" href="${href}">${label}</a>` : h`<span class="row-name">${label}</span>`}${meta ? h`<div class="row-meta">${meta}</div>` : ''}${line ? h`<div class="row-line">${line}</div>` : ''}</div></li>`;
export const more = (href: string, words: Raw | string): Raw => h`<p class="more"><a href="${href}">${words}</a></p>`;

// ---- An object: where it was found and where it is ----------------------------------------------------------------

const rel = (r: R, pred: string): string | undefined => r.rel?.find((e) => e[0] === pred)?.[1];
/** "Found here. Now in <holder>, <city>." `here` is the place on whose page the line stands; elsewhere the find-spot is named and linked. */
export function keptLine(store: Store, r: R, here?: string): Raw {
  const holder = rel(r, 'held_by') ? store.byId.get(rel(r, 'held_by')!) : undefined;
  const city = holder?.facts?.find((f) => f.k === 'city')?.v;
  const now = holder ? h` ${t('tl.nowIn')} ${here ? holder.label : linked(store, holder)}${city ? `, ${city}` : ''}.` : '';
  for (const [pred, key] of [['found_at', 'found'], ['minted_at', 'struck'], ['made_in', 'made']] as const) {
    const at = store.byId.get(rel(r, pred) ?? '');
    if (!at) continue;
    if (at.id === here) return h`${t(`tl.${key}.here`)}${now}`;
    const link = hasPage(store, at) ? h`<a href="${at.url}${r.chapter && at.cls === 'place' ? `#${slugOf(r.chapter)}` : ''}">${at.label}</a>` : h`${at.label}`;
    // Where it was struck or made is no find-spot, and the line says so.
    return h`${cut(t(`tl.${key}.at`), link)}${pred === 'found_at' ? '' : h` ${t('tl.found.none')}`}${now}`;
  }
  return h`${t('tl.found.none')}${now}`;
}

/** Where a record is: its place, the regions that hold it, each a link. */
export function placeLine(store: Store, r: R, more: Raw | '' = ''): Raw | '' {
  const at = ['located_in', 'occurred_at', 'found_at'].map((p) => seen(store, rel(r, p))).find(Boolean);
  const within = [...(r.within ?? [])].reverse().map((id) => seen(store, id));
  const area = seen(store, r.area);
  const list = [...new Set([at, ...within, area])].filter((x): x is R => Boolean(x) && x !== r);
  const chapter = r.chapter ? `#${slugOf(r.chapter)}` : '';
  return list.length || more ? h`<p class="place-line">${list.length ? h`<span class="word">${t('tl.place')}</span> ${list.map((x, i) => h`${i ? ', ' : ''}<a href="${x.url}${x.cls === 'place' && r.cls !== 'place' ? chapter : ''}">${x.label}</a>`)}` : ''}${more ? h`${list.length ? ' · ' : ''}${more}` : ''}</p>` : '';
}

// ---- The parts of a record's page ---------------------------------------------------------------------------------

/** The names under the title, each in its own script: those of the peoples of the land first. */
export function nameLine(v: RecordView): Raw | '' {
  const seenAlready = new Set<string>([v.title]);
  const list = v.names.filter((n) => !['variant', 'old', 'romanised'].includes(n.type ?? '') && !seenAlready.has(n.text) && seenAlready.add(n.text));
  return list.length ? h`<p class="forms">${join(list.map((n) => h`<span class="form">${name(n.text, n.lang)} <span class="forms-lang">${n.langName}</span></span>`), raw(' '))}</p>` : '';
}

export const partOf = (p: Part): Raw => h`${p.href ? h`<a href="${p.href}"${raw(p.external ? ' rel="external"' : '')}>${p.text}</a>` : p.text}${cites(p.note)}`;

/** The numbers of a place in open lists of places: they stand with the identifiers. */
const NUMBERS = ['Pleiades', 'GeoNames'];

/** "At a glance": dates with the Hijri year beside them, facts, position. `skip` leaves out what the page says elsewhere. */
export function glance(v: RecordView, skip: readonly string[] = []): Raw | '' {
  const line = (label: string, value: Raw | string) => h`<div><dt>${label}</dt><dd>${value}</dd></div>`;
  const list = [
    ...v.dates.map((d) => line(d.label, h`${d.text}${d.hijri ? h` <span class="m-derived">${t('rec.hijri', d.hijri)}</span>` : ''}${d.calendar ? h` <span class="m-derived">${d.calendar}</span>` : ''}${d.remark ? h` <span class="m-derived">${d.remark}</span>` : ''}${cites(d.note)}`)),
    ...v.facts.filter((f) => !skip.includes(f.key) && !NUMBERS.includes(f.key)).map((f) => line(f.label, join(f.parts.map(partOf), '; '))),
    ...(v.position ? [line(t('rec.coords'), h`${v.position.text}${v.position.doubt ? h` <span class="m-derived">${v.position.doubt}</span>` : ''}${cites(v.position.note)}`)] : []),
  ];
  return block('glance', t('rec.atAGlance'), list.length ? h`<dl class="facts">${list}</dl>` : '');
}

/** "Its names": every form, its language, who used it, its source. */
export const namesBlock = (v: RecordView): Raw | '' => block('names', t('tl.names'), v.names.length ? h`<ul class="names">${v.names.map((n) =>
  h`<li>${name(n.text, n.lang)}${n.latin ? h` ${name(n.latin, n.latinLang)}` : ''}${cites(n.note)} <span class="names-of">${[n.langName, n.typeName ?? '', n.by ? t('tl.names.by', n.by) : ''].filter(Boolean).join(', ')}</span></li>`)}</ul>` : '');

/** One picture, with its caption, its credit and its licence. */
export function picture(store: Store, id: string, o: { lead?: boolean; of?: R; sizes?: string } = {}): Raw | '' {
  const p = figureParts(store, id, { sizes: '(min-width: 48rem) 40rem, 92vw', ...o });
  if (!p) return '';
  if (p.state === 'withheld') return p.notice;
  const caption = h`<figcaption><span class="m-cap">${p.caption}</span> ${p.creditLine}</figcaption>`;
  if (p.state === 'veiled') return h`<figure class="m-fig m-veil">${p.veil}${caption}</figure>`;
  return h`<figure class="m-fig${raw(o.lead ? ' m-lead' : '')}">${p.image ? h`<a href="${p.full!}">${p.image}</a>` : ''}${p.player ?? ''}${caption}</figure>`;
}

/** The groups of ties. A group longer than a few rows leads to its own list. */
export function ties(store: Store, v: RecordView, groups: readonly Group[], title: string): Raw | '' {
  return block('ties', title, groups.length ? h`${groups.map((g) => h`<h3>${g.title}</h3>${rows(store, g.shown.map((x) => rowOf(store, x, { from: v.r.id, cert: g.cert })))}${g.rest ? more(g.url, t('tl.allOf', num(g.list.length))) : ''}`)}
${more(`/ties/#q=${v.r.id}&name=${encodeURIComponent(v.r.label)}`, t('tl.ties.from', v.r.label))}` : '');
}

export const idsBlock = (v: RecordView): Raw | '' => {
  const numbers = v.facts.filter((f) => NUMBERS.includes(f.key));
  return block('ids', t('rec.ids'), v.ids.length || numbers.length ? h`<ul class="ids">${v.ids.map((x) => h`<li>${x.label}: <a href="${x.href}" rel="external">${x.text}</a></li>`)}${numbers.map((f) => h`<li>${f.label}: ${join(f.parts.map(partOf), '; ')}</li>`)}</ul>` : '');
};
export const creditLines = (v: RecordView): Raw[] => v.credits.map((c) => h`<p class="small">${c.text}${c.source ? h` <a href="${c.source.url}">${c.source.label}</a>` : ''}</p>`);

export const citeBlock = (citeName: string, url: string): Raw => h`<section class="block" aria-labelledby="h-cite"><h2 id="h-cite">${t('rec.cite')}</h2><p class="cite-line">“${citeName}${/[.!?]$/.test(citeName) ? '' : '.'}” <cite>${config().title}</cite>. ${origin()}${url}</p><p class="small"><a href="/about/cite/">${t('rec.cite.how')}</a></p></section>`;
export const sourcesBlock = (list: readonly SourceRow[], intro = t('rec.sources.intro'), extra: Raw | '' = ''): Raw | '' => block('sources', t('rec.sources'), list.length ? h`<p class="small">${intro}</p><ol class="sources">${list.map(sourceLine)}</ol>${extra}` : '');

/** The notice of a record that a sister museum or islam.museum keeps. */
export const homeNotice = (v: RecordView): Raw | '' => (v.home ? h`<p class="home-notice">${t('rec.home', v.home.name)}${v.home.url ? h` <a href="${v.home.url}" rel="external">${t('rec.home.link', v.home.name)}</a>` : ''}</p>` : '');
export const tieLine = (v: RecordView): Raw | '' => (v.tie ? h`<p class="tie">${t('rec.tie', country().name)} ${v.tie}</p>` : '');
