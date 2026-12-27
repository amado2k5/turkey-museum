// A level, the same level in one region ("across"), and a region: sections 2.10, 2.11 and 2.12.
import type { Chapter } from '#engine/tools/ingest/lib/chronology.ts';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { sourceLine } from '#engine/site/kit/parts.ts';
import { areaView, chapterView, chapterYears, crossingView, rowOf, type ClassGroup } from '#engine/site/kit/views.ts';
import { h, type Raw } from '#engine/site/lib/html.ts';
import { byImportance, byName, type Area, type R, type Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { bandClass, depth, levelUrl, moves, newestFirst, slugOf, waysOn } from './levels.ts';
import { block, citeBlock, classIndex, FEW, more, nRecords, picture, plainRow, pluralOf, rows, rowsOf, sourcesBlock } from './parts.ts';
import { GROUP_ORDER } from './record.ts';
import { page } from './shell.ts';

const OPTIONS = { classIndex: classIndex(), groupOrder: GROUP_ORDER, groupCap: FEW } as const;
const crossingUrl = (c: Chapter, a: Area): string => `/across/${slugOf(c.id)}/${slugOf(a.id)}/`;
const inCrossing = (store: Store, c: Chapter, a: Area): R[] => store.inCrossing.get(`${a.id}|${c.id}`) ?? [];
/** A region has a page of its own at a level when the level's page shows only a part of its records. */
export const isLongCrossing = (store: Store, c: Chapter, a: Area): boolean => inCrossing(store, c, a).length > FEW;
const RANK = ['place', 'monument', 'state', 'event', 'person', 'object', 'work', 'group'];
const inOrder = (list: readonly R[]): R[] => [...list].sort((a, b) => RANK.indexOf(a.cls) - RANK.indexOf(b.cls) || byImportance(a, b));

/** The sources of the first and the last year of a level, as schema/periods.json names them. */
function yearSources(c: Chapter): Raw | '' {
  const list = (['start', 'end'] as const).flatMap((k) => { const s = c.src[k]; return s ? [h`<li>${t(`tl.year.${k}`)} ${s.note ?? s.label}</li>`] : []; });
  return list.length ? h`<h3>${t('tl.year.sources')}</h3><ul class="plain">${list}</ul>` : '';
}

export function levelPages(ctx: Ctx): void {
  const { store } = ctx;
  for (const c of store.chapters) {
    const v = chapterView(store, c, OPTIONS);
    const url = levelUrl(c);
    const rec = v.record;
    const group = (cls: string): ClassGroup | undefined => v.groups.find((g) => g.cls === cls);
    const few = (cls: string, title = pluralOf(store, cls)): Raw | '' => {
      const g = group(cls);
      return g ? block(cls, title, h`${rowsOf(store, [...g.list].sort(byImportance).slice(0, FEW))}${g.list.length > FEW ? more('#regions', t('tl.level.more')) : ''}`) : '';
    };
    const to = (x: Chapter | undefined) => x && { href: levelUrl(x), label: x.label };
    const ways = moves({ up: to(v.later), down: to(v.earlier) });
    const scripts = (store.byClass.get('topic') ?? []).filter((r) => r.kind === 'script' && (r.rel ?? []).some((e) => e[0] === 'in_period' && e[1] === c.id)).sort(byName);
    const regions = store.areas.map((a) => {
      const list = inOrder(inCrossing(store, c, a));
      return h`<section class="region" id="${slugOf(a.id)}" aria-labelledby="h-${slugOf(a.id)}"><h3 id="h-${slugOf(a.id)}"><a href="${store.byId.get(a.id)?.url ?? '/place/'}">${a.label}</a>${list.length ? h` <span class="count">${nRecords(list.length)}</span>` : ''}</h3>${
        list.length ? h`${rows(store, list.slice(0, FEW).map((r) => rowOf(store, r)), { picture: false })}${isLongCrossing(store, c, a) ? more(crossingUrl(c, a), t('tl.region.all', a.label)) : ''}` : h`<p class="none">${t('tl.region.empty')}</p>`}</section>`;
    });
    const lead = rec?.pictures.lead ? picture(store, rec.pictures.lead, { lead: true, ...(rec ? { of: rec.r } : {}) }) : '';
    const main = h`<div class="band-head"><h1>${c.label}</h1><p class="band-facts"><span class="years">${v.years}</span> <span class="count">${nRecords(v.total)}</span></p><p class="band-moves">${ways}</p></div>
<p class="lede">${rec?.desc || c.long}</p>${lead}${rec?.account ?? ''}
${few('state')}${few('group')}${block('scripts', t('tl.written'), scripts.length ? rowsOf(store, scripts) : '')}
<section class="block" id="regions" aria-labelledby="h-regions"><h2 id="h-regions">${t('tl.byRegion')}</h2><div class="regions">${regions}</div></section>
${few('event')}${few('person')}${few('monument')}${few('object')}${few('work')}
${rec?.sources.length ? sourcesBlock(rec.sources, t('rec.sources.intro'), yearSources(c)) : block('sources', t('rec.sources'), yearSources(c))}${citeBlock(rec?.citeName ?? c.label, url)}`;
    const { image: _image, ...ld } = rec?.jsonLd ?? {};
    ctx.page(url, page(store, { url, title: t('tl.level.title', c.label, v.years), desc: rec?.description ?? c.long, ...(rec ? { jsonLd: ld } : {}), under: 'levels' },
      h`<article class="${bandClass(c)} level-page">${depth(store, c.id)}<div class="in">${main}</div></article>
${waysOn(moves({ up: to(v.later), down: to(v.earlier), across: { href: '#regions', label: t('tl.byRegion') } }))}`), { family: 'level' });
    for (const a of store.areas) if (isLongCrossing(store, c, a)) crossingPage(ctx, c, a);
  }
}

function crossingPage(ctx: Ctx, c: Chapter, a: Area): void {
  const { store } = ctx;
  const url = crossingUrl(c, a);
  const title = t('tl.group.of', a.label, c.label);
  const v = crossingView(store, a, c, { groupOrder: GROUP_ORDER, most: 100 });
  const at = (level: Chapter | undefined, area: Area) => level && { href: isLongCrossing(store, level, area) ? crossingUrl(level, area) : `${levelUrl(level)}#${slugOf(area.id)}`, label: `${area.label}: ${level.label}` };
  const i = store.chapters.indexOf(c);
  const next = store.areas[(store.areas.indexOf(a) + 1) % store.areas.length]!;
  const others = store.areas.filter((x) => x !== a);
  ctx.page(url, page(store, { url, title, desc: t('tl.across.desc', a.label, c.label), under: 'levels' }, h`<article class="${bandClass(c)}">${depth(store, c.id)}<div class="in">
<header class="record-head"><p class="level-line"><span class="word">${t('tl.level')}</span> <a href="${levelUrl(c)}">${c.label}</a> <span class="years">${v.years}</span></p><p class="place-line"><span class="word">${t('tl.region')}</span> <a href="${store.byId.get(a.id)?.url ?? '/place/'}">${a.label}</a></p><h1>${title}</h1></header>
${v.groups.map((g) => block(g.cls, g.label, rows(store, g.rows)))}
${block('others', t('tl.across.others'), h`<ul class="rows">${others.map((x) => plainRow(at(c, x)!.href, x.label, '', inCrossing(store, c, x).length ? '' : t('tl.region.empty')))}</ul>`)}</div></article>
${waysOn(moves({ up: at(store.chapters[i + 1], a), down: at(store.chapters[i - 1], a), across: at(c, next) }))}`), { family: 'across' });
}

export function regionPages(ctx: Ctx): void {
  const { store } = ctx;
  for (const a of store.areas) {
    const v = areaView(store, a, OPTIONS);
    const rec = v.record;
    const url = rec?.r.url ?? `/area/${slugOf(a.id)}/`;
    const places = [...(store.inArea.get(a.id) ?? [])].filter((r) => r.cls === 'place').sort(byImportance);
    const levels = newestFirst(store).map((c) => { const n = inCrossing(store, c, a).length; return plainRow(`${levelUrl(c)}#${slugOf(a.id)}`, c.label, chapterYears(c), n ? nRecords(n) : t('tl.region.empty')); });
    const across = (x: Area | undefined): Raw[] => (x ? [h`<a class="move" href="${store.byId.get(x.id)?.url ?? '/place/'}" data-move="across"><span class="move-word">${t('tl.move.across')}:</span> <span class="move-to">${x.label}</span></a>`] : []);
    const { image: _image, ...ld } = rec?.jsonLd ?? {};
    ctx.page(url, page(store, { url, title: a.label, desc: String(a.note ?? rec?.description ?? ''), ...(rec ? { jsonLd: ld } : {}), under: 'dig' }, h`<article class="${bandClass(undefined)}">${depth(store)}<div class="in">
<header class="record-head"><p class="place-line"><a href="/place/">${t('tl.word.dig')}</a></p><h1>${a.label}</h1><p class="kind-line">${rec?.kind ?? ''}</p><p class="lede">${String(a.note ?? '')}</p></header>${rec?.account ?? ''}
${block('levels', t('tl.itsLevels'), h`<ul class="rows">${levels}</ul>`)}
${v.units.length ? block('units', t('tl.provinces'), rows(store, v.units)) : ''}
${block('stand', t('tl.placesToStand'), places.length ? rowsOf(store, places.slice(0, FEW * 2)) : h`<p class="none">${t('list.empty')}</p>`)}
${rec?.sources.length ? h`${block('sources', t('rec.sources'), h`<p class="small">${t('tl.region.division')}</p><ol class="sources">${rec.sources.map(sourceLine)}</ol>`)}` : ''}${citeBlock(a.label, url)}</div></article>
${waysOn([...across(v.before), ...across(v.after)])}`), { family: 'area' });
  }
}
