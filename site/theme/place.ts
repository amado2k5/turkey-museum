// The section of a place: the main page of the museum. One band for each level, the newest on top, each with the name that the place had
// then, what stood there, what was found, who lived there, and the ways Down, Up and Across (section 2.8 and 2.9).
import type { Ctx } from '#engine/site/kit/museum.ts';
import { cites, name } from '#engine/site/kit/parts.ts';
import { chapterYears, rowOf, sourceRows, type RecordView } from '#engine/site/kit/views.ts';
import { h, num, type Raw } from '#engine/site/lib/html.ts';
import { langName } from '#engine/site/lib/labels.ts';
import { Notes } from '#engine/site/lib/prose.ts';
import type { R, Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { bandClass, depth, levelUrl, moves, placeLevels, slugOf, tick, waysOn, type Band } from './levels.ts';
import { block, citeBlock, creditLines, FEW, glance, homeNotice, idsBlock, keptLine, more, namesBlock, nameLine, nRecords, picture, placeLine, pluralOf, row, rows, rowsOf, sourcesBlock } from './parts.ts';
import { cardsOf, framedParts } from './quiet.ts';
import { connectionPages, viewOf } from './record.ts';
import { page } from './shell.ts';

/** The name of the place at one level: in its script, then in Latin letters. Without one, the name of today and the words that say so. */
function bandName(b: Band, r: R, v: RecordView | undefined): Raw {
  if (!b.name) return h`<span class="band-name">${r.label}</span> <span class="band-note">${t('tl.noName')}</span>`;
  const src = b.name.s === undefined ? undefined : r.src[b.name.s];
  const note = src && v?.sources.find((x) => x.id === src.id && (x.loc ?? '') === (src.loc ?? ''))?.n;
  return h`<span class="band-name">${name(b.name.text, b.name.lang)}${b.name.latin ? h` <span class="band-latin">${b.name.latin}</span>` : ''}</span>${cites(note || undefined)} <span class="band-note">${langName(b.name.lang)}</span>`;
}

const allUrl = (r: R, b: Band): string => `${r.url}${slugOf(b.level.id)}/`;
const isLong = (b: Band): boolean => [b.stood, b.finds, b.people].some((l) => l.length > FEW);

function band(store: Store, v: RecordView, all: readonly Band[], i: number): Raw {
  const { r } = v;
  const b = all[i]!;
  const id = slugOf(b.level.id);
  const to = (x: Band | undefined) => x && { href: `#${slugOf(x.level.id)}`, label: x.level.label };
  const ways = moves({ up: to(all[i - 1]), down: to(all[i + 1]) });
  const across = moves({ across: { href: `${levelUrl(b.level)}${r.area ? `#${slugOf(r.area)}` : ''}`, label: t('tl.across.level') } });
  const part = (key: string, list: Raw | ''): Raw | '' => (list ? h`<div class="part"><h3>${t(`tl.band.${key}`)}</h3>${list}</div>` : '');
  const finds = b.finds.slice(0, FEW).map((x) => row(store, { ...rowOf(store, x, { from: r.id }), where: '', desc: '' }, keptLine(store, x, r.id)));
  return h`<section class="${bandClass(b.level, true)}" id="${id}" aria-labelledby="h-${id}" data-level>${tick(b.level)}<div class="in">
<div class="band-head"><h2 id="h-${id}">${bandName(b, r, v)} <span class="band-level">${b.level.label}</span></h2><p class="band-facts"><span class="years">${chapterYears(b.level)}</span>${b.all.length ? h` <span class="count">${nRecords(b.all.length)}</span>` : ''}</p><p class="band-moves">${ways}</p></div>
${b.all.length ? h`<div class="band-body">${part(b.stood.every((x) => x.cls === 'event') ? 'happened' : b.stood.some((x) => x.cls === 'event') ? 'both' : 'stood', b.stood.length ? rowsOf(store, b.stood.slice(0, FEW), { from: r.id }) : '')}${part('finds', finds.length ? h`<ul class="rows finds">${finds}</ul>` : '')}${part('people', b.people.length ? rowsOf(store, b.people.slice(0, FEW), { from: r.id }) : '')}</div>${isLong(b) ? more(allUrl(r, b), t('tl.band.all', num(b.all.length))) : ''}` : h`<p class="none">${t('tl.band.empty')}</p>`}
<p class="move-row band-foot"><span class="foot-moves">${ways}</span>${across}</p></div></section>`;
}

export function placePage(ctx: Ctx, r: R): void {
  const { store } = ctx;
  const v = viewOf(store, r);
  // A frame of the kinds D to G: the agreed core and the labelled accounts stand in the place of the account.
  const framed = v.frame ? framedParts(store, v) : undefined;
  // A place without a frame can have a tension card too. Its sources are numbered behind those of the page.
  const notes = new Notes();
  for (const s of v.sources) notes.add({ id: s.id, ...(s.loc ? { loc: s.loc } : {}), ...(s.href ? { url: s.href } : {}) });
  const cards = framed ? '' : cardsOf(store, v, notes);
  const { bands, loose } = placeLevels(store, r);
  const top = bands[0];
  const map = h`<a href="/map/#${slugOf((bands.find((b) => b.all.length) ?? top)!.level.id)}">${t('tl.onMap')}</a>`;
  const main = h`<header class="record-head">${placeLine(store, r, map)}<h1>${v.title}</h1>${nameLine(v)}<p class="kind-line">${v.kind}</p>${v.desc ? h`<p class="lede">${v.desc}</p>` : ''}</header>
${homeNotice(v)}${v.pictures.lead ? picture(store, v.pictures.lead, { lead: true, of: r }) : ''}${framed ? h`${framed.text}${framed.words}` : h`${v.account ?? ''}${cards}`}`;
  const after = h`${block('loose', t('tl.looseLevel'), loose.length ? rowsOf(store, loose, { from: r.id }) : '')}
${block('near', t('rec.near'), v.near.length ? h`<ul class="rows">${v.near.map((x) => row(store, rowOf(store, x.rec, { from: r.id }), t('rec.near.km', x.km < 10 ? x.km.toFixed(1) : num(Math.round(x.km)))))}</ul>` : '')}
${framed ? framed.sources : sourcesBlock(cards ? sourceRows(store, notes) : v.sources)}${citeBlock(v.citeName, r.url)}`;
  const side = h`${namesBlock(v)}${glance(v)}${v.remarks.map((x) => h`<p class="m-derived">${x}</p>`)}${idsBlock(v)}${creditLines(v)}`;
  const last = bands.find((b) => b.all.length) ?? top;
  const near = v.near.find((x) => x.rec.cls === 'place')?.rec;
  const ways = waysOn([...moves({ across: last && { href: `${levelUrl(last.level)}${r.area ? `#${slugOf(r.area)}` : ''}`, label: last.level.label } }),
    ...(near ? [h`<a class="move" href="${near.url}"><span class="move-word">${t('tl.move.near')}:</span> <span class="move-to">${near.label}</span></a>`] : []),
    ...(v.area ? [h`<a class="move" href="${store.byId.get(v.area.id)?.url ?? '/place/'}"><span class="move-word">${t('tl.move.region')}:</span> <span class="move-to">${v.area.label}</span></a>`] : [])]);
  ctx.page(r.url, page(store, { url: r.url, title: r.id === 'place/colophon' ? `${v.fullTitle} (ancient city)` : v.fullTitle, desc: v.description, jsonLd: v.jsonLd, ...(v.card ? { card: v.card } : {}), under: 'dig', skip: { to: slugOf(top!.level.id), words: t('tl.skip.levels') }, scripts: ['/assets/section.js'] },
    h`<article><div class="${bandClass(undefined)}">${depth(store)}<div class="in">${main}</div></div>
<div class="section" role="group" aria-label="${t('tl.section.of', v.title)}">${bands.map((_b, i) => band(store, v, bands, i))}</div>
<div class="${bandClass(undefined)}"><div class="scale" aria-hidden="true"></div><div class="edge" aria-hidden="true"></div><div class="in two"><div class="col-main">${after}</div><div class="col-side">${side}</div></div></div></article>${ways}`), { family: 'place' });
  bandPages(ctx, r, bands);
  connectionPages(ctx, v);
}

/** One band in full, where the place shows only a part of it. */
function bandPages(ctx: Ctx, r: R, bands: readonly Band[]): void {
  const { store } = ctx;
  bands.forEach((b, i) => {
    if (!isLong(b)) return;
    const url = allUrl(r, b);
    const id = slugOf(b.level.id);
    const title = t('tl.group.of', r.label, b.level.label);
    const to = (x: Band | undefined) => x && { href: `${r.url}#${slugOf(x.level.id)}`, label: x.level.label };
    const classes = [...new Set([...b.stood, ...b.finds, ...b.people].map((x) => x.cls))];
    ctx.page(url, page(store, { url, title, desc: t('tl.bandPage.desc', r.label, b.level.label), under: 'dig' }, h`<article class="${bandClass(b.level)}">${depth(store, b.level.id)}<div class="in">
<header class="record-head"><p class="place-line"><span class="word">${t('tl.place')}</span> <a href="${r.url}#${id}">${r.label}</a></p><h1>${title}</h1>${b.name ? h`<p class="forms"><span class="form">${name(b.name.text, b.name.lang)}${b.name.latin ? ` ${b.name.latin}` : ''}</span></p>` : ''}<p class="kind-line">${chapterYears(b.level)}</p></header>
${classes.map((cls) => { const list = b.all.filter((x) => x.cls === cls); return block(cls, pluralOf(store, cls), rows(store, list.map((x) => rowOf(store, x, { from: r.id })))); })}</div></article>
${waysOn(moves({ up: to(bands[i - 1]), down: to(bands[i + 1]), across: { href: `${levelUrl(b.level)}${r.area ? `#${slugOf(r.area)}` : ''}`, label: b.level.label } }))}`), { family: 'place-level' });
  });
}
