// What a page under an editorial frame says, and the quiet page (section 2.15). A frame of kind A, B or C is painful history and has the
// quiet page: the edge loses its hatching and its material, and there is no picture and no red. A page under a frame of the kinds D to G
// keeps the look of its class and takes the same blocks in the place of its account. On both, the accounts stand in the order of the frame,
// none of them folded, and the build makes the page only when a second reader has read it as it is.
import type { Ctx } from '#engine/site/kit/museum.ts';
import { cites } from '#engine/site/kit/parts.ts';
import { tensionView } from '#engine/site/kit/frames.ts';
import { rowOf, sourceRows, type RecordView } from '#engine/site/kit/views.ts';
import { date } from '#engine/site/lib/dates.ts';
import { frameOf, readPageReviews, tensions } from '#engine/site/lib/frames.ts';
import { h, join, raw, type Raw } from '#engine/site/lib/html.ts';
import { Notes, plain } from '#engine/site/lib/prose.ts';
import { t } from '#engine/site/lib/strings.ts';
import type { R, Store } from '#engine/site/lib/store.ts';
import { depth, levelLine, levelsOf, levelUrl, moves } from './levels.ts';
import { block, citeBlock, glance, namesBlock, rows, sourcesBlock } from './parts.ts';
import { page } from './shell.ts';

const notesIn = (html: string): number[] => [...new Set([...html.matchAll(/href="#src-(\d+)"/g)].map((m) => Number(m[1])))].sort((a, b) => a - b);

/** The kinds of frame whose pages are quiet: a painful event, a contested land or status, a war whose parties the hard block covers. */
const QUIET_KINDS: ReadonlySet<string> = new Set(['A', 'B', 'C']);
export const isQuiet = (r: Pick<R, 'id'>): boolean => QUIET_KINDS.has(frameOf(r.id)?.kind ?? '');

/** The blocks of a framed record: the agreed core, the labelled accounts, the cards, what is remembered, the words left to others; and the sources, numbered through all of them. */
export type Framed = { text: Raw; words: Raw | ''; sources: Raw | '' };
export function framedParts(store: Store, v: RecordView): Framed {
  const { r } = v;
  const frame = v.frame!;
  const quiet = v.quiet!;
  // The cards of the page are numbered with its sources.
  const notes = new Notes();
  for (const s of v.sources) notes.add({ id: s.id, ...(s.loc ? { loc: s.loc } : {}), ...(s.href ? { url: s.href } : {}) });
  const cards = [...tensions().keys()].filter((slug) => slug.startsWith(`${r.slug}-`)).flatMap((slug) => {
    // The engine gives a card as plain text. The text of this museum's cards has its citations in it, each with the page of its source, so they
    // are read here. A source of a reading that no citation names stands at the end of the text.
    const v = tensionView(slug, new Notes());
    if (!v) return [];
    const from = tensions().get(slug)!;
    return [{ ...v, agreed: { ...v.agreed, text: plain(v.agreed.text, notes) }, open: { ...v.open, text: plain(v.open.text, notes) },
      readings: { ...v.readings, list: v.readings.list.map((x, i) => {
        const says = plain(x.says, notes);
        const cited = notesIn(says.s).map((n) => notes.list[n - 1]!.id);
        const more = h`${cites(...from.readings[i]!.sources.filter((id) => !cited.includes(id)).map((id) => notes.add({ id })))}`;
        return { label: x.label, says: raw(says.s.replace(/<\/p>$/, `${more.s}</p>`)) };
      }) } }];
  });
  const numbered = sourceRows(store, notes);
  /** "Sources of this account": each source once, with a link to each of its rows at the end of the page. */
  const own = (list: readonly number[], words = t('tl.quiet.sources')): Raw | '' => {
    const cited = list.map((n) => numbered.find((x) => x.n === n)!);
    const line = (label: string): Raw => h`<li>${label}: ${join(cited.filter((x) => x.label === label).map((x) => h`<a href="#src-${x.n}">${x.n}${x.loc ? h` ${x.loc}` : ''}</a>`), ', ')}</li>`;
    return cited.length ? h`<div class="own-sources"><p class="word">${words}</p><ul>${[...new Set(cited.map((x) => x.label))].map(line)}</ul></div>` : '';
  };
  const accounts = frame.accounts.list.map((a, i) => h`<section class="account" id="account-${i + 1}" aria-labelledby="h-account-${i + 1}"><h3 id="h-account-${i + 1}">${a.label}</h3>${a.text}${own(a.notes)}</section>`);
  const cardBlocks = cards.map((c) => h`<section class="tension" id="${c.slug}" aria-labelledby="h-${c.slug}"><h3 id="h-${c.slug}">${c.question}</h3><dl class="tension-list"><div><dt>${c.agreed.title}</dt><dd>${c.agreed.text}</dd></div><div><dt>${c.open.title}</dt><dd>${c.open.text}</dd></div></dl>
<h4>${c.readings.title}</h4><dl class="tension-list">${c.readings.list.map((x) => h`<div><dt>${x.label}</dt><dd>${x.says}</dd></div>`)}</dl></section>`);
  const review = readPageReviews().entries.find((e) => e.id === r.id);
  const read = review ? h`<p class="small">${t('tl.quiet.read', review.second.reader, date({ y: Number(review.second.date.slice(0, 4)), m: Number(review.second.date.slice(5, 7)), d: Number(review.second.date.slice(8, 10)), p: 'day' }))}</p>` : '';
  const words = frameOf(r.id)?.left_to_others ?? [];
  return {
    text: h`<section class="block" aria-labelledby="h-core"><h2 id="h-core">${frame.core.title}</h2>${frame.core.text}${own(notesIn(frame.core.text.s), t('rec.sources'))}</section>
<section class="block" aria-labelledby="h-accounts"><h2 id="h-accounts">${frame.accounts.title}</h2><p>${quiet.order} ${quiet.verdict}</p>
<ol class="labels">${frame.accounts.list.map((a, i) => h`<li><a href="#account-${i + 1}">${a.label}</a></li>`)}</ol>${accounts}</section>
${cardBlocks.length ? block('tensions', t('tension.title'), h`${cardBlocks}`) : ''}
${frame.after ? h`<section class="block" aria-labelledby="h-after"><h2 id="h-after">${t('tl.quiet.after')}</h2>${frame.after}${own(notesIn(frame.after.s), t('rec.sources'))}</section>` : ''}`,
    words: words.length ? block('words', t('tl.quiet.words'), h`<p>${t('tl.quiet.words.text')}</p><ul class="plain">${words.map((w) => h`<li>“${w}”</li>`)}</ul>`) : '',
    sources: sourcesBlock(numbered, t('rec.sources.intro'), h`${read}${frame.written}`),
  };
}

export function quietPage(ctx: Ctx, v: RecordView): void {
  const { store } = ctx;
  const { r } = v;
  const frame = v.frame!;
  const quiet = v.quiet!;
  const parts = framedParts(store, v);
  const beside = [...new Set(v.groups.flatMap((g) => g.list))];
  const c = store.chapters.find((x) => x.id === r.chapter);
  const { image: _image, ...ld } = v.jsonLd;
  const first = /^(.*?[.!?])(?:\s|$)/.exec(frame.core.text.s.replace(/<sup[\s\S]*?<\/sup>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())?.[1];
  const body = h`<article class="band mat-none quiet" data-tone="${quiet.tone}">${depth(store)}<div class="in">
<header class="record-head">${levelLine(store, levelsOf(r))}<p class="place-line"><span class="word">${t('tl.place')}</span> <a href="${quiet.wayOut.href}">${quiet.wayOut.label}</a></p><h1>${v.title}</h1>${v.when ? h`<p class="kind-line">${v.when}</p>` : ''}${v.desc ? h`<p class="lede">${v.desc}</p>` : ''}</header>
<p class="quiet-notice">${t('tl.quiet.notice')}</p>
${parts.text}
${parts.words}
${glance(v)}${namesBlock(v)}
${block('beside', t('tl.quiet.beside'), beside.length ? rows(store, beside.map((x) => rowOf(store, x, { from: r.id })), { picture: false }) : '')}
${parts.sources}${citeBlock(v.citeName, r.url)}
<p class="way-out">${quiet.wayOut.text} <a href="${quiet.wayOut.href}">${t('tl.quiet.wayOut', quiet.wayOut.label)}</a></p>${c ? h`<p class="move-row">${moves({ across: { href: levelUrl(c), label: c.label } })}</p>` : ''}</div></article>`;
  ctx.page(r.url, page(store, { url: r.url, title: v.fullTitle, desc: v.desc || first || v.description, jsonLd: ld, under: 'levels' }, body), { family: 'quiet' });
}
