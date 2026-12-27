// The lists from A to Z (sections 2.24 and 2.25): every record of the museum, by class, by first letter and by kind. They need no script.
import type { Ctx } from '#engine/site/kit/museum.ts';
import { azView, listView, type Row } from '#engine/site/kit/views.ts';
import { frameOf } from '#engine/site/lib/frames.ts';
import { h, type Raw } from '#engine/site/lib/html.ts';
import { capital } from '#engine/site/lib/labels.ts';
import { byName, type R } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';
import { bandClass, depth, waysOn } from './levels.ts';
import { block, claim, FEW, LISTED, of, plainRow, pluralOf, row, rows } from './parts.ts';
import { pager } from './record.ts';
import { page, WORDS, wordOf } from './shell.ts';

const plain = (store: Ctx['store'], body: Raw): Raw => h`<div class="${bandClass(undefined)}">${depth(store)}<div class="in">${body}</div></div>`;
const wayTo = (href: string, label: string, word = t('tl.move.list')): Raw => h`<a class="move" href="${href}"><span class="move-word">${word}:</span> <span class="move-to">${label}</span></a>`;

export function listPages(ctx: Ctx): void {
  const { store } = ctx;
  // A group without a page says so behind its name, so that its name is no dead end.
  const says = (x: Row): Raw | '' => (x.r.cls === 'group' && !x.url ? h`<p class="row-says">${t('page.unwritten')}</p>` : '');
  const listed = (list: readonly Row[]): Raw => (list.length ? h`<ul class="rows">${list.map((x) => row(store, x, says(x)))}</ul>` : rows(store, list));
  const classes = LISTED.filter((c) => store.schema.classes[c]);
  ctx.page('/list/', page(store, { url: '/list/', title: t('tl.lists'), desc: t('tl.lists.line') }, h`${plain(store, h`<header class="record-head"><h1>${t('tl.lists')}</h1><p class="lede">${t('tl.lists.line')}</p></header>
<ul class="rows">${classes.map((c) => plainRow(`/list/${c}/`, pluralOf(store, c), claim(`records:${c}`, of(store, c).length)))}${plainRow('/level/', pluralOf(store, 'period'), claim('records:period', of(store, 'period').length))}${plainRow('/place/', pluralOf(store, 'area'), claim('records:area', of(store, 'area').length))}${plainRow('/story/', pluralOf(store, 'story'), claim('stories', of(store, 'story').length))}</ul>`)}${waysOn([wayTo('/find/', t('tl.find'), t('tl.move.go'))])}`), { family: 'index' });

  for (const cls of classes) {
    const items = [...of(store, cls)].sort(byName);
    const base = `/list/${cls}/`;
    const plural = pluralOf(store, cls);
    const title = t('list.az', plural);
    const under = wordOf({ cls, kind: '' });
    const word = WORDS.find((w) => w.key === under);
    const back = word ? wayTo(word.href, t(`tl.word.${word.key}`), t('tl.move.go')) : wayTo('/list/', t('tl.lists'));
    const az = azView(store, { base, items, featured: items.filter((r) => r.imp === 1 && !frameOf(r.id)) });
    const kinds = new Map<string, R[]>();
    for (const r of items) kinds.set(r.kind, [...(kinds.get(r.kind) ?? []), r]);
    const kindName = (k: string): string => capital(store.schema.kinds[cls]?.[k]?.[1] ?? k.replace(/-/g, ' '));
    const letters = (now?: string): Raw => h`<nav class="letters" aria-label="${t('list.letters')}"><ul>${az.letters.map((l) => h`<li>${l.letter === now ? h`<a href="${l.url}" aria-current="page">${l.letter.toUpperCase()}</a>` : h`<a href="${l.url}">${l.letter.toUpperCase()}</a>`} <span class="count">${claim(`records:${cls}:letter:${l.letter}`, l.count)}</span></li>`)}</ul></nav>`;
    const above = h`<p class="place-line"><a href="/list/">${t('tl.lists')}</a></p>`;
    ctx.page(base, page(store, { url: base, title, desc: t('tl.list.desc', plural), ...(under ? { under } : {}) }, h`${plain(store, h`<header class="record-head">${above}<h1>${title}</h1><p class="kind-line">${claim(`records:${cls}`, items.length)}</p></header>
${az.letters.length ? h`${letters()}<p class="small">${t('tl.list.letters')}</p>` : h`<p class="none">${t('list.empty')}</p>`}
${az.featured.length ? block('start', t('list.start'), listed(az.featured.slice(0, FEW * 2))) : ''}
${kinds.size ? block('kinds', t('tl.finds.kind'), h`<ul class="rows">${[...kinds].sort((a, b) => (kindName(a[0]) < kindName(b[0]) ? -1 : 1)).map(([k, l]) => plainRow(`${base}kind/${k}/`, kindName(k), claim(`records:${cls}:kind:${k}`, l.length)))}</ul>`) : ''}`)}${waysOn([back])}`), { family: 'index' });
    const long = (pages: ReturnType<typeof listView>, name: string, letter?: string) => {
      for (const p of pages) {
        const full = `${plural}: ${name}${p.pages > 1 ? `, ${t('list.page', p.n, p.pages)}` : ''}`;
        ctx.page(p.url, page(store, { url: p.url, title: full, ...(under ? { under } : {}) }, h`${plain(store, h`<header class="record-head"><p class="place-line"><a href="${base}">${title}</a></p><h1>${plural}: ${name}</h1></header>${letters(letter)}${listed(p.rows)}${pager(p)}`)}${waysOn([...(p.next ? [wayTo(p.next, t('list.next'), t('tl.move.next'))] : []), wayTo(base, title)])}`), { family: 'list' });
      }
    };
    for (const l of az.letters) long(l.pages, l.letter.toUpperCase(), l.letter);
    for (const [k, list] of kinds) long(listView(store, { base: `${base}kind/${k}/`, items: list }), kindName(k));
  }
}
