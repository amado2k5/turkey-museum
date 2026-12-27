// The frame of every page of Turkey in Layers: the head, the header, the footer. The header and the footer are the same
// on every page; only `aria-current` moves. What a page does without (the field in the header of the pages that have one of their
// own) is a matter of the styles, by the class of the body (docs/engineering/03-information-architecture.md, section 3.1).
import { readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import { config, family } from '#engine/tools/lib/config.mjs';
import { ROOT } from '#engine/tools/lib/paths.ts';
import { head, type HeadOpts } from '#engine/site/kit/head.ts';
import { repositoryUrl } from '#engine/site/kit/views.ts';
import { h, raw, type Raw } from '#engine/site/lib/html.ts';
import { dataTermsLine, textLicence } from '#engine/site/lib/licence.ts';
import type { R, Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';

type Design = { faces: { reading: string; interface: string; arabic: string[] }; themes: Record<'light' | 'dark', { ground: string }> };
export const DESIGN = JSON.parse(readFileSync(path(ROOT, 'site', 'design.json'), 'utf8')) as Design;

/** What the engine asks of the look: the two faces that every page loads first, and the colour of the browser's frame. */
export const LOOK = {
  firstFonts: [DESIGN.faces.reading, DESIGN.faces.interface],
  themeColour: { dark: DESIGN.themes.dark.ground, light: DESIGN.themes.light.ground },
} as const;

/** The words of the header, in their order. */
export const WORDS = [
  { key: 'dig', href: '/place/' }, { key: 'levels', href: '/level/' }, { key: 'finds', href: '/object/' },
  { key: 'people', href: '/person/' }, { key: 'scripts', href: '/script/' }, { key: 'stories', href: '/story/' },
] as const;
export type Word = (typeof WORDS)[number]['key'];

type Giving = { email: string; shop: string; costs: string; family_volunteers: string; ways: { name: string; url: string; rhythm?: 'month' | 'both' }[] };
/** The address of the museum for letters, the shop of the family, and the ways to give (site/giving.json). */
export const GIVING = JSON.parse(readFileSync(path(ROOT, 'site', 'giving.json'), 'utf8')) as Giving;
/** The three links that stand beside the words of the header and in the footer of every page. The shop is another site. */
export const HELP = [
  { key: 'volunteer', href: '/about/volunteer/' }, { key: 'shop', href: GIVING.shop }, { key: 'donate', href: '/about/donate/' },
] as const;
/** The emblem of the museum. It is decoration wherever the name of the museum stands beside it, so it has no words of its own. */
export const emblem = (size: number, cls = 'emblem'): Raw => h`<img class="${cls}" src="/emblem.svg" width="${size}" height="${size}" alt="">`;
const outside = (href: string): Raw | '' => (href.startsWith('http') ? raw(' rel="external"') : '');

const WORD_OF: Readonly<Record<string, Word>> = {
  place: 'dig', area: 'dig', monument: 'dig', period: 'levels', state: 'levels', event: 'levels', object: 'finds', holder: 'finds',
  person: 'people', group: 'people', story: 'stories',
};
/** The word of the header under which a record stands. A route, a work, a subject and a source have none. */
export const wordOf = (r: Pick<R, 'cls' | 'kind'>): Word | undefined => (r.cls === 'topic' && r.kind === 'script' ? 'scripts' : WORD_OF[r.cls]);

export type PageOpts = HeadOpts & {
  /** The page of the header's word itself. */
  at?: Word;
  /** A page below that word: the page of a record, a list. */
  under?: Word;
  /** The page has a field of its own in its main part. */
  field?: true;
  /** A second skip link: the anchor and its words. */
  skip?: { to: string; words: string };
  scripts?: readonly string[];
};

function header(o: PageOpts): Raw {
  const { title } = config();
  const mark = (key: Word): Raw | '' => (key === o.at ? raw(' aria-current="page"') : '');
  return h`<header class="site-head">
<a class="home" href="/" aria-label="${t('site.home', title)}">${emblem(32)}${title}</a>
<a class="find-link" href="/find/">${t('tl.field')}</a>
<nav class="words" aria-label="${t('nav.label')}"><ul>${WORDS.map((w) => h`<li><a class="to-${w.key}" href="${w.href}"${mark(w.key)}>${t(`tl.word.${w.key}`)}</a></li>`)}</ul></nav>
<nav class="help" aria-label="${t('tl.foot.help')}"><ul>${HELP.map((x) => h`<li><a href="${x.href}"${x.href === o.url ? raw(' aria-current="page"') : outside(x.href)}>${t(`tl.help.${x.key}`)}</a></li>`)}</ul></nav>
<form class="find" action="/find/" role="search" data-find><label for="find-top">${t('tl.field')}</label><input id="find-top" type="search" autocomplete="off" spellcheck="false"><button type="submit">${t('tl.find')}</button></form>
</header>`;
}

function footer(store: Store): Raw {
  const { parent, sisters } = family();
  const group = (key: string, links: [string, string][]): Raw => h`<nav aria-labelledby="f-${key}"><h2 id="f-${key}">${t(`tl.foot.${key}`)}</h2><ul>${links.map(([href, words]) => h`<li><a href="${href}"${outside(href)}>${words}</a></li>`)}</ul></nav>`;
  return h`<footer class="site-foot"><p class="foot-name">${emblem(48)}${config().title}</p><div class="foot-groups">
${group('about', [['/about/', t('foot.about')], ['/about/method/', t('foot.method')], ['/about/cite/', t('foot.cite')], ['/about/accessibility/', t('foot.accessibility')], ['/about/privacy/', t('foot.privacy')], ['/about/colophon/', t('tl.foot.colophon')]])}
${group('sources', [['/about/sources/', t('foot.sources')], ['/about/licences/', t('foot.licences')], ['/list/source/', t('tl.foot.allSources')]])}
${group('data', [['/about/data/', t('foot.data')], [repositoryUrl(), t('foot.code')], ['/list/', t('tl.foot.lists')], ['/map/', t('tl.map')], ['/ties/', t('tl.ties')]])}
${group('help', [...HELP.map((x): [string, string] => [x.href, t(`tl.help.${x.key}`)]), [`mailto:${GIVING.email}`, GIVING.email]])}
</div>
<p class="foot-line">${t('foot.line', textLicence(), dataTermsLine(store))}</p>
<nav class="foot-family" aria-label="${t('foot.family')}"><span aria-hidden="true">${t('foot.family')}:</span> <a href="${parent.url}" rel="external">${parent.name}</a>${sisters.map((s) => h` <a href="${s.url}" rel="external">${s.name}</a>`)}</nav>
<button type="button" class="switch" data-switch="theme" data-dark="${t('switch.theme.dark')}" data-light="${t('switch.theme.light')}" hidden>${t('switch.theme.dark')}</button>
</footer>`;
}

/** A whole page around the content of `<main>`. */
export function page(store: Store, o: PageOpts, body: Raw | string): string {
  const { lang } = config();
  const { at: _at, under, field, skip, scripts = [], ...headOpts } = o;
  // The engine's check of the built header knows `aria-current="page"` and no other value, so the word above a record has its mark from a class
  // of the body. The place line and the level line of the page say the same in words.
  const classes = [...(field ? ['own-field'] : []), ...(under ? [`under-${under}`] : [])];
  return h`<!doctype html>
<html lang="${lang}" dir="ltr">
<head>
${head(LOOK, { early: ['/assets/theme.js', '/assets/move.js'], ...headOpts })}
</head>
<body${raw(classes.length ? ` class="${classes.join(' ')}"` : '')}>
<a class="skip" href="#main">${t('site.skip')}</a>${skip ? h`<a class="skip" href="#${skip.to}">${skip.words}</a>` : ''}
${header(o)}
<main id="main" tabindex="-1">
${body}
</main>
${footer(store)}
${['/assets/site.js', ...scripts].map((s) => h`<script type="module" src="${s}"></script>`)}
</body>
</html>
`.s;
}
