// A story: one place or one question, told level by level. Each part is a band with its title, its level, its place, and Down and Up to
// the parts beside it (section 2.17).
import { existsSync, readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import { ROOT } from '#engine/tools/lib/paths.ts';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { chapterYears, rowOf, sourceRows } from '#engine/site/kit/views.ts';
import { cardOf } from '#engine/site/lib/cards.ts';
import { date } from '#engine/site/lib/dates.ts';
import { h, type Raw } from '#engine/site/lib/html.ts';
import { capital, kindLabel } from '#engine/site/lib/labels.ts';
import { leavesOf } from '#engine/site/lib/leaves.ts';
import { Notes, prose } from '#engine/site/lib/prose.ts';
import { frameOf } from '#engine/site/lib/frames.ts';
import type { R, Store } from '#engine/site/lib/store.ts';
import type { Story } from '#engine/site/lib/story.ts';
import { t } from '#engine/site/lib/strings.ts';
import { bandClass, depth, levelUrl, moves, seen, slugOf, waysOn } from './levels.ts';
import { citeBlock, of, picture, rows, sourcesBlock } from './parts.ts';
import { page } from './shell.ts';

/** The levels that a story goes through, in the order of its parts. */
export const levelsOfStory = (store: Store, s: Story): { level: Store['chapters'][number]; part: number }[] =>
  s.parts.flatMap((p, i) => { const level = store.chapters.find((c) => c.id === p.period); return level && s.parts.findIndex((x) => x.period === p.period) === i ? [{ level, part: p.n }] : []; });

export function storyPages(ctx: Ctx): void {
  for (const r of of(ctx.store, 'story')) { const s = ctx.store.stories.get(r.slug); if (s) storyPage(ctx, s, r); }
}

function storyPage(ctx: Ctx, story: Story, r: R): void {
  const { store } = ctx;
  const notes = new Notes();
  const file = path(ROOT, story.file.replace(/\.md$/, '.cites.json'));
  const leaves = leavesOf(existsSync(file) ? readFileSync(file, 'utf8') : null);
  const intro = prose(story.intro, notes, 1, leaves);
  const texts = [{ id: '', heading: '', html: intro.s }];
  const to = (p: Story['parts'][number] | undefined) => p && { href: `#s-${p.n}`, label: p.title };
  const parts = story.parts.map((p, i): Raw => {
    const views = p.views.map((x) => h`<section class="account"><h3>${x.label}</h3>${prose(x.text, notes, 2, leaves)}</section>`);
    const text = h`${prose(p.text, notes, 2, leaves)}${views}${p.after ? prose(p.after, notes, 2, leaves) : ''}`;
    texts.push({ id: `s-${p.n}`, heading: p.title, html: text.s });
    const level = store.chapters.find((c) => c.id === p.period);
    const place = seen(store, p.place);
    const next = p.see.map((id) => seen(store, id)).filter((x): x is R => Boolean(x));
    const ways = moves({ up: to(story.parts[i - 1]), down: to(story.parts[i + 1]) });
    return h`<section class="${bandClass(level)} story-part" id="s-${p.n}" aria-labelledby="h-s-${p.n}">${depth(store, level?.id)}<div class="in">
<div class="band-head"><h2 id="h-s-${p.n}">${p.title}</h2><p class="band-facts">${level ? h`<a href="${levelUrl(level)}">${level.label}</a> <span class="years">${chapterYears(level)}</span>` : ''}${place ? h` <a href="${place.url}${level ? `#${slugOf(level.id)}` : ''}">${place.label}</a>` : ''}</p><p class="band-moves">${ways}</p></div>
<div class="story-body">${p.picture ? picture(store, p.picture, { lead: i === 0 }) : ''}<div class="story-text">${text}</div></div>
${next.length ? h`<h3>${t('tl.story.next')}</h3>${rows(store, next.map((x) => rowOf(store, x)), { picture: false })}` : ''}
<p class="move-row band-foot"><span class="foot-moves">${ways}</span>${level ? moves({ across: { href: `${levelUrl(level)}${place?.area ? `#${slugOf(place.area)}` : ''}`, label: t('tl.across.level') } }) : ''}</p></div></section>`;
  });
  const levels = levelsOfStory(store, story);
  const quiet = story.parts.some((p) => [p.place, p.period, ...p.see].some((id) => id && frameOf(id)));
  const card = quiet ? undefined : cardOf(store, r);
  const last = story.parts.at(-1);
  const lastPlace = seen(store, last?.place);
  const lastLevel = store.chapters.find((c) => c.id === last?.period);
  const kind = capital(kindLabel(store, r));
  ctx.page(r.url, page(store, { url: r.url, title: story.title, desc: story.line, ...(card ? { card } : {}), under: 'stories' }, h`<article><div class="${bandClass(undefined)}">${depth(store)}<div class="in">
<header class="record-head"><p class="place-line"><a href="/story/">${t('tl.word.stories')}</a></p><h1>${story.title}</h1><p class="kind-line">${kind}</p><p class="lede">${story.line}</p>
${levels.length ? h`<p class="level-line"><span class="word">${t('tl.goesThrough')}</span> ${levels.map((x, i) => h`${i ? ', ' : ''}<a href="#s-${x.part}">${x.level.label}</a>`)}</p>` : ''}</header>${intro}</div></div>
${parts}
<div class="${bandClass(undefined)}"><div class="scale" aria-hidden="true"></div><div class="edge" aria-hidden="true"></div><div class="in"><p class="small">${t('story.written', story.front.by, date(story.front.written))}</p>${sourcesBlock(sourceRows(store, notes), t('story.sources.intro'))}${citeBlock(story.title, r.url)}</div></div></article>
${waysOn([...(lastPlace ? [h`<a class="move" href="${lastPlace.url}${lastLevel ? `#${slugOf(lastLevel.id)}` : ''}"><span class="move-word">${t('tl.place')}</span> <span class="move-to">${lastPlace.label}</span></a>`] : []), ...moves({ across: lastLevel && { href: levelUrl(lastLevel), label: lastLevel.label } }), h`<a class="move" href="/story/"><span class="move-word">${t('tl.move.list')}:</span> <span class="move-to">${t('tl.word.stories')}</span></a>`])}`),
  { family: 'story', text: { title: story.title, kind, parts: texts } });
}
