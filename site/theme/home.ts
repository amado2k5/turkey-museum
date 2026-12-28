// The country's section, and the six pages that the header names: sections 2.1 to 2.7. And the page for a wrong address.
import { config } from '#engine/tools/lib/config.mjs';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { name, thumb } from '#engine/site/kit/parts.ts';
import { chapterYears, rowOf } from '#engine/site/kit/views.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { holdings } from '#engine/site/lib/holdings.ts';
import { h, join, type Raw } from '#engine/site/lib/html.ts';
import { capital } from '#engine/site/lib/labels.ts';
import { byImportance, byName, type R, type Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { drawing, isOnMap, points } from './drawing.ts';
import { findField } from './finding.ts';
import { bandClass, depth, levelUrl, newestFirst, placeLevels, slugOf, tick, waysOn } from './levels.ts';
import { block, claim, cut, FEW, linked, more, of, plainRow, row, rows, rowsOf, tally } from './parts.ts';
import { page, type Word } from './shell.ts';
import { levelsOfStory } from './story.ts';

const inLevel = (store: Store, id: string): R[] => store.inChapter.get(id) ?? [];

/** The rows of the stories: the title, the line, the levels, a small picture. */
const storyRows = (store: Store, list: readonly R[]): Raw => h`<ul class="rows stories">${list.map((r) => {
  const s = store.stories.get(r.slug);
  return row(store, { ...rowOf(store, r), desc: s?.line ?? '' }, s ? h`${t('tl.goesThrough')} ${levelsOfStory(store, s).map((x) => x.level.label).join(', ')}` : '');
})}</ul>`;

export function homePage(ctx: Ctx): void {
  const { store } = ctx;
  const { title } = config();
  const bands = newestFirst(store).map((c) => {
    const rec = store.byId.get(c.id);
    const pic = rec ? thumb(store, rec, 400) : '';
    const holds = tally(store, inLevel(store, c.id), `chapter:${slugOf(c.id)}`);
    return h`<li class="${bandClass(c, true)}">${tick(c)}<div class="in home-band"><div class="home-text"><h2><a href="${levelUrl(c)}">${c.label}</a></h2><p class="years">${chapterYears(c)}</p><p>${rec?.desc || c.long}</p><p class="count">${holds || t('tl.level.empty')}</p></div>${pic ? h`<div class="home-pic">${pic}</div>` : ''}</div></li>`;
  });
  const stories = [...of(store, 'story')].sort(byName).slice(0, FEW);
  const body = h`<div class="${bandClass(undefined)} home-top"><div class="scale" aria-hidden="true"></div><div class="edge" aria-hidden="true"></div><div class="in"><div class="home-title"><h1 class="museum-name">${title}</h1><p class="lede">${t('tl.home.line')}</p></div><div class="home-find">${findField('home')}${more('/list/place/', t('tl.allPlaces'))}</div></div></div>
<ol class="section" aria-label="${t('tl.home.section')}">${bands}</ol>
${stories.length ? h`<div class="${bandClass(undefined)}"><div class="scale" aria-hidden="true"></div><div class="edge" aria-hidden="true"></div><div class="in">${block('stories', t('tl.home.stories'), storyRows(store, stories))}</div></div>` : ''}`;
  ctx.page('/', page(store, { url: '/', title, field: true, scripts: ['/assets/find.js'] }, body), { family: 'home' });
}

export function landingPages(ctx: Ctx): void {
  const { store } = ctx;
  const landing = (key: Word, url: string, body: Raw, o: { field?: true; title?: string; line?: Raw | string; ways?: Raw[] } = {}) => {
    const line = o.line ?? t(`tl.${key}.line`);
    ctx.page(url, page(store, { url, title: o.title ?? t(`tl.word.${key}`), desc: t(`tl.${key}.line`), at: key, ...(o.field ? { field: true, scripts: ['/assets/find.js'] } : {}) },
      h`<div class="${bandClass(undefined)}">${depth(store)}<div class="in"><header class="record-head"><h1>${t(`tl.word.${key}`)}</h1><p class="lede">${line}</p></header>${body}</div></div>${waysOn(o.ways ?? [])}`), { family: key });
  };
  const to = (href: string, label: string, word = 'list'): Raw => h`<a class="move" href="${href}"><span class="move-word">${t(`tl.move.${word}`)}:</span> <span class="move-to">${label}</span></a>`;

  // Dig: the places. Without a list of provinces the map stands once, for all regions together.
  const places = of(store, 'place').filter((r) => isOnMap(r.geo)).sort(byName);
  const preview = places.slice().sort(byImportance).slice(0, 100).sort(byName);
  const marks = points(preview);
  const deep = of(store, 'place').map((r) => ({ r, n: placeLevels(store, r).bands.filter((b) => b.all.length || b.name).length })).filter((x) => x.n > 0).sort((a, b) => b.n - a.n || byImportance(a.r, b.r));
  landing('dig', '/place/', h`${findField('dig')}
<section class="block" aria-labelledby="h-regions"><h2 id="h-regions">${t('tl.byRegion')}</h2>${drawing(marks.points, t('tl.map.words.all'), true)}<ul class="map-names">${preview.map((r) => h`<li><span class="map-n">${marks.numberOf.get(r)}.</span> ${linked(store, r)}</li>`)}</ul>
<ul class="rows">${store.areas.map((a) => {
    const own = of(store, 'place').filter((r) => r.area === a.id).sort(byName);
    return plainRow(store.byId.get(a.id)?.url, a.label, own.length ? h`${claim(`records:place:area:${slugOf(a.id)}`, own.length)} ${store.schema.classes.place![own.length === 1 ? 'label' : 'plural']}` : '', own.length ? join(own.slice(0, FEW).map((r) => linked(store, r)), ', ') : t('list.empty'));
  })}</ul></section>
${block('deep', t('tl.dig.deep'), deep.length ? rowsOf(store, deep.slice(0, FEW).map((x) => x.r)) : '')}`, { field: true, title: t('tl.dig.title'), ways: [to('/list/place/', t('tl.allPlaces')), to('/map/', t('tl.map'), 'go')] });

  // Levels.
  landing('levels', '/level/', h`<ol class="rows levels">${newestFirst(store).map((c) => {
    const states = inLevel(store, c.id).filter((r) => r.cls === 'state' && hasPage(store, r)).sort(byImportance);
    const rec = store.byId.get(c.id);
    const holds = tally(store, inLevel(store, c.id), `chapter:${slugOf(c.id)}`);
    return h`<li class="row ${bandClass(c)}"><span class="edge" aria-hidden="true"></span><div class="row-text"><h2><a href="${levelUrl(c)}">${c.label}</a></h2><p class="years">${chapterYears(c)}</p><p>${rec?.desc || c.long}</p><p class="count">${holds || t('tl.level.empty')}</p>${states.length ? h`<p>${t('tl.levels.states')} ${join(states.map((r) => linked(store, r)), ', ')}</p>` : ''}</div></li>`;
  })}</ol>${block('dated', t('tl.levels.dated'), h`<p>${t('tl.levels.dated.text')}</p>${more('/about/method/', t('about.method.title'))}`)}`);

  // Finds.
  const held = holdings(store);
  const kinds = new Map<string, number>();
  for (const r of of(store, 'object')) kinds.set(r.kind, (kinds.get(r.kind) ?? 0) + 1);
  const kindName = (k: string): string => capital(store.schema.kinds.object?.[k]?.[1] ?? k);
  landing('finds', '/object/', h`${block('level', t('tl.finds.level'), h`${newestFirst(store).map((c) => {
    const own = inLevel(store, c.id).filter((r) => r.cls === 'object').sort(byImportance);
    return h`<h3><a href="${levelUrl(c)}">${c.label}</a> ${own.length ? h`<span class="years">${claim(`records:object:chapter:${slugOf(c.id)}`, own.length)} ${store.schema.classes.object![own.length === 1 ? 'label' : 'plural']}</span>` : ''}</h3>${own.length ? rowsOf(store, own.slice(0, FEW)) : h`<p class="none">${t('tl.finds.none')}</p>`}`;
  })}`)}
${block('kind', t('tl.finds.kind'), h`<ul class="rows">${[...kinds].sort((a, b) => (kindName(a[0]) < kindName(b[0]) ? -1 : 1)).map(([k, n]) => plainRow(`/list/object/kind/${k}/`, kindName(k), claim(`records:object:kind:${k}`, n)))}</ul>`)}
${block('holder', t('tl.finds.holder'), h`<ul class="rows">${held.keepers.map((x) => plainRow(hasPage(store, x.x) ? x.x.url : undefined, x.x.label, x.x.facts?.find((f) => f.k === 'city')?.v as string ?? ''))}</ul>`)}`,
  { line: cut(t('tl.finds.count'), claim('records:object', held.objects), claim('records:holder', of(store, 'holder').length)), ways: [to('/list/object/', t('tl.allFinds'))] });

  // People.
  const peoples = of(store, 'group').filter((r) => ['people', 'religious-community'].includes(r.kind)).sort(byName);
  landing('people', '/person/', h`${block('peoples', t('tl.people.peoples'), peoples.length ? rows(store, peoples.map((r) => rowOf(store, r)), { picture: false }) : h`<p class="none">${t('tl.people.none')}</p>`)}
${block('level', t('tl.people.level'), h`${newestFirst(store).map((c) => {
    const own = inLevel(store, c.id).filter((r) => r.cls === 'person').sort(byImportance);
    return h`<h3><a href="${levelUrl(c)}">${c.label}</a></h3>${own.length ? h`${rowsOf(store, own.slice(0, FEW))}` : h`<p class="none">${t('tl.people.noneHere')}</p>`}`;
  })}`)}`, { ways: [to('/list/person/', t('tl.allPeople')), to('/list/group/', t('tl.allGroups'))] });

  // Scripts: each at every level at which people wrote it.
  const scripts = of(store, 'topic').filter((r) => r.kind === 'script').sort(byName);
  landing('scripts', '/script/', h`${newestFirst(store).map((c) => {
    const own = scripts.filter((r) => (r.rel ?? []).some((e) => e[0] === 'in_period' && e[1] === c.id));
    return h`<section class="block"><h2><a href="${levelUrl(c)}">${c.label}</a></h2>${own.length ? h`<ul class="rows">${own.map((r) => plainRow(r.url, r.label, join((r.names ?? []).slice(0, 1).map((n) => name(n.t, n.lang)), ' ')))}</ul>` : h`<p class="none">${t('tl.scripts.none')}</p>`}</section>`;
  })}`, { ways: [to('/level/', t('tl.word.levels'), 'go')] });

  // Stories.
  const stories = [...of(store, 'story')].sort(byName);
  landing('stories', '/story/', stories.length ? storyRows(store, stories) : h`<p class="none">${t('tl.stories.none')} <a href="/level/">${t('tl.word.levels')}</a></p>`);
}

export function notFound(ctx: Ctx): void {
  const { store } = ctx;
  ctx.notFound(page(store, { url: '/404.html', title: t('notfound.title'), index: false, field: true, scripts: ['/assets/find.js'] }, h`<div class="${bandClass(undefined)}">${depth(store)}<div class="in"><header class="record-head"><h1>${t('notfound.title')}</h1><p class="lede">${t('notfound.text')}</p></header>${findField('404')}
<ul class="rows">${plainRow('/place/', t('tl.word.dig'))}${plainRow('/level/', t('tl.word.levels'))}${plainRow('/list/place/', t('tl.allPlaces'))}</ul></div></div>`));
}
