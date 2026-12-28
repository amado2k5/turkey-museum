// The pages that ask something: Find, the map, Ties (sections 2.21 to 2.23). Each is whole without a script through the lists
// that stand on it, and every part that a script fills has its words for an answer, for no answer, and for a service that is away.
import { existsSync, readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import { ROOT } from '#engine/tools/lib/paths.ts';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { chapterYears } from '#engine/site/kit/views.ts';
import { h, num, type Raw } from '#engine/site/lib/html.ts';
import { byName, type R, type Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { fileOf, norm } from '#engine/site/scripts/search-keys.js';
import { drawing, isOnMap, points } from './drawing.ts';
import { bandClass, depth, levelUrl, moves, newestFirst, slugOf, tick, waysOn } from './levels.ts';
import { block, claim, LISTED, linked, of, plainRow, pluralOf, total } from './parts.ts';
import { page } from './shell.ts';

/** The words that a script writes, handed to it in the page: no script holds a word of its own. */
const words = (keys: readonly string[]): string => JSON.stringify(Object.fromEntries(keys.map((k) => [k, t(`tl.fill.${k}`)])));
const NAMES = ['short', 'one', 'many', 'noPlace', 'similar', 'none', 'away', 'awayLink', 'level'] as const;

/** "Dig for a place or a name" in the main part of a page: the field has no `name`, so without a script no typed word goes to the host. */
export const findField = (id: string): Raw => h`<form class="find find-main" action="/find/" role="search" data-find data-here><label for="q">${t('tl.field')}</label><input id="q" type="search" autocomplete="off" spellcheck="false" aria-describedby="names"><button type="submit">${t('tl.find')}</button></form>
<div class="fill" id="names" data-fills="names" data-at="${id}" role="status" data-words="${words(NAMES)}"><p>${t('tl.fill.short')}</p></div>`;

const listLinks = (store: Store): Raw => h`<ul class="rows short">${LISTED.filter((c) => store.schema.classes[c]).map((c) => plainRow(`/list/${c}/`, pluralOf(store, c)))}</ul>`;

export function findPage(ctx: Ctx): void {
  const { store } = ctx;
  const body = h`<div class="${bandClass(undefined)}">${depth(store)}<div class="in"><header class="record-head"><h1>${t('tl.find')}</h1><p class="lede">${t('tl.find.line')}</p></header>
<p class="to-lists small"><a href="#h-lists">${t('tl.find.lists')}</a></p>
<div class="find-page"><div class="answers">${findField('find')}
<noscript><p class="notice">${t('tl.find.noscript')}</p></noscript>
<div class="fill" id="texts" data-fills="texts" role="status" data-words="${words(['texts.title', 'texts.some', 'texts.one', 'texts.none', 'texts.away'])}"></div></div>
${block('lists', t('tl.find.lists'), listLinks(store))}</div></div></div>`;
  ctx.page('/find/', page(store, { url: '/find/', title: t('tl.find'), desc: t('tl.find.line'), field: true, scripts: ['/assets/find.js'] }, body), { family: 'find' });

  // The level of an old name: "Ikonion: its name at the level East Roman". One small file for each two first letters.
  const files = new Map<string, Record<string, [string, string, string][]>>();
  for (const r of of(store, 'place')) for (const n of (r.x?.level_names ?? []) as { period: string; t: string; latin?: string }[]) {
    const level = store.chapters.find((c) => c.id === n.period);
    if (!level) continue;
    for (const text of [n.t, n.latin]) {
      const key = text ? norm(text) : '';
      if (key.length < 2 || key === norm(r.label)) continue;
      const name = fileOf([...key].slice(0, 2).join(''));
      const file = files.get(name) ?? files.set(name, {}).get(name)!;
      (file[key] ??= []).push([`${r.url}#${slugOf(level.id)}`, text!, level.label]);
    }
  }
  for (const [name, file] of files) ctx.out.write(`find/levels/${name}.json`, JSON.stringify(file));
  ctx.out.write('find/levels/index.json', JSON.stringify([...files.keys()].sort()));
}

/** The map: one still drawing for each level, the newest first, with Down and Up and the places of each region as a list. */
export function mapPage(ctx: Ctx): void {
  const { store } = ctx;
  const levels = newestFirst(store);
  const to = (c: (typeof levels)[number] | undefined) => c && { href: `#${slugOf(c.id)}`, label: c.label };
  // A place stands on the map of each level at which a record says something of it; a monument on that of its own.
  const at = (id: string): R[] => {
    const here = new Set<R>();
    for (const r of store.inChapter.get(id) ?? []) {
      if (['place', 'monument'].includes(r.cls)) here.add(r);
      for (const e of r.rel ?? []) { const p = store.byId.get(e[1]); if (p?.cls === 'place') here.add(p); }
    }
    for (const r of of(store, 'place')) {
      if (((r.x?.level_names ?? []) as { period: string }[]).some((n) => n.period === id)) here.add(r);
      if ((r.rel ?? []).some((e) => store.byId.get(e[1])?.chapter === id)) here.add(r);
    }
    return [...here].filter((r) => isOnMap(r.geo)).sort((a, b) => Number(b.cls === 'place') - Number(a.cls === 'place') || byName(a, b));
  };
  let first = true;
  const sections = levels.map((c, i) => {
    const id = slugOf(c.id);
    const shown = at(c.id);
    const marks = points(shown);
    const map = shown.length ? drawing(marks.points, t('tl.map.words', c.label), first) : '';
    if (map) first = false;
    const regions = store.areas.flatMap((a) => {
      const own = shown.filter((r) => r.area === a.id);
      return own.length ? [h`<div class="region"><h3><a href="${store.byId.get(a.id)?.url ?? '/place/'}">${a.label}</a></h3><ul class="map-names">${own.map((r) => h`<li><span class="map-n">${marks.numberOf.get(r)}.</span> ${linked(store, r)}</li>`)}</ul></div>`] : [];
    });
    const ways = moves({ up: to(levels[i - 1]), down: to(levels[i + 1]) });
    return h`<section class="${bandClass(c)}" id="${id}" aria-labelledby="h-${id}">${tick(c)}<div class="in"><div class="band-head"><h2 id="h-${id}"><a href="${levelUrl(c)}">${c.label}</a></h2><p class="band-facts"><span class="years">${chapterYears(c)}</span></p><p class="band-moves">${ways}</p></div>
${shown.length ? h`${map}<div class="regions">${regions}</div>` : h`<p class="none">${t('tl.map.none')}</p>`}<p class="move-row band-foot"><span class="foot-moves">${ways}</span></p></div></section>`;
  });
  ctx.page('/map/', page(store, { url: '/map/', title: t('tl.map'), desc: t('tl.map.line') }, h`<div class="${bandClass(undefined)}"><div class="scale" aria-hidden="true"></div><div class="edge" aria-hidden="true"></div><div class="in"><header class="record-head"><h1>${t('tl.map')}</h1><p class="lede">${t('tl.map.line')}</p></header><p class="small">${t('tl.map.still')}</p></div></div>
<div class="section" role="group" aria-label="${t('tl.map')}">${sections}</div>${waysOn([h`<a class="move" href="/place/"><span class="move-word">${t('tl.move.go')}:</span> <span class="move-to">${t('tl.word.dig')}</span></a>`])}`), { family: 'map' });
}

export function tiesPage(ctx: Ctx): void {
  const { store } = ctx;
  const file = path(ROOT, 'derived', 'graph-plan.json');
  const nodes = existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as { nodes?: number }).nodes : undefined;
  const end = (key: 'from' | 'to'): Raw => h`<div class="end"><label for="end-${key}">${t(`tl.ties.${key}.label`)}</label><input id="end-${key}" type="search" autocomplete="off" spellcheck="false"><div class="fill" id="ends-${key}" data-fills="tie-ends" role="status"></div></div>`;
  const predicates = Object.fromEntries(Object.entries(store.schema.predicates).map(([k, p]) => [k, [p.out, p.in]]));
  const body = h`<div class="${bandClass(undefined)}">${depth(store)}<div class="in"><header class="record-head"><h1>${t('tl.ties')}</h1><p class="lede">${t('tl.ties.line')}</p></header>
<noscript><p class="notice">${t('tl.ties.noscript')}</p></noscript>
<form class="ties-form" data-ties="${JSON.stringify(predicates)}" data-words="${words(['ends.some', 'ends.none', 'ends.away', 'ties.one', 'ties.many', 'ties.none', 'ties.away', 'ties.same', 'ties.choose'])}">${end('from')}${end('to')}<button type="submit">${t('tl.ties.look')}</button></form>
<div class="fill" id="ties" data-fills="ties" role="status"></div>
<p class="small">${nodes === undefined ? '' : h`${t('tl.ties.covers.a')} ${num(nodes)} ${t('tl.ties.covers.b')} ${claim('records', total(store))} ${t('tl.ties.covers.c')} `}${t('tl.ties.sent')}</p>
<ul class="rows short">${(['dig', 'people', 'finds'] as const).map((k) => plainRow(k === 'dig' ? '/place/' : k === 'people' ? '/person/' : '/object/', t(`tl.word.${k}`)))}</ul></div></div>`;
  ctx.page('/ties/', page(store, { url: '/ties/', title: t('tl.ties'), desc: t('tl.ties.line'), scripts: ['/assets/ties.js'] }, body), { family: 'ties' });
}
