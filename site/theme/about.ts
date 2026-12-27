// The pages about the museum (section 2.26): what it is, how it was made, from what, and on which terms. Their words stand in
// site/strings/en.json; every figure comes from the data.
import { existsSync, readFileSync } from 'node:fs';
import { join as path } from 'node:path';
import { config, family } from '#engine/tools/lib/config.mjs';
import { ROOT } from '#engine/tools/lib/paths.ts';
import { apiPage } from '#engine/site/kit/api-page.ts';
import type { Ctx } from '#engine/site/kit/museum.ts';
import { honorific } from '#engine/site/kit/parts.ts';
import { repositoryUrl } from '#engine/site/kit/views.ts';
import { editionDay } from '#engine/site/lib/edition.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { h, type Raw } from '#engine/site/lib/html.ts';
import { dataFiles, dataTermsLine, licenceOf, textLicence } from '#engine/site/lib/licence.ts';
import { origin } from '#engine/site/lib/meta.ts';
import { byImportance, byName, type R, type Store } from '#engine/site/lib/store.ts';
import { hasString, t } from '#engine/site/lib/strings.ts';
import { citedName } from '#engine/site/lib/titles.ts';
import { bandClass, depth, levelUrl, waysOn } from './levels.ts';
import { block, claim, cut, linked, of, plainRow, pluralOf, total } from './parts.ts';
import { emblem, GIVING, page } from './shell.ts';

const PAGES = ['', 'volunteer', 'donate', 'method', 'sources', 'licences', 'cite', 'accessibility', 'privacy', 'colophon', 'data', 'api'] as const;
const titleOf = (key: string): string => t(key ? `about.${key}.title` : 'about.title');
const urlOf = (key: string): string => (key ? `/about/${key}/` : '/about/');

/** The paragraphs `<key>.1`, `<key>.2` of the strings; `fill` puts figures and links into those that need them. */
function text(key: string, fill: Record<number, (x: string) => Raw> = {}): Raw {
  const out: Raw[] = [];
  for (let i = 1; hasString(`tl.about.${key}.${i}`); i++) { const x = t(`tl.about.${key}.${i}`); out.push(h`<p>${fill[i] ? fill[i]!(x) : x}</p>`); }
  return h`${out}`;
}
/** A part of a page: its title, then its paragraphs. */
const part = (key: string, more: Raw | '' = '', fill = {}): Raw | '' => block(key.replace(/\./g, '-'), t(`tl.about.${key}.title`), h`${text(key, fill)}${more}`);

/** The address of the museum as a link. */
const letter = (): Raw => h`<a href="mailto:${GIVING.email}">${GIVING.email}</a>`;
const outside = (href: string, words: string): Raw => h`<a href="${href}" rel="external">${words}</a>`;
/** The pages that show the emblem large. */
const LARGE = ['', 'volunteer', 'donate'];

/** What the section still lacks, read from the records: its deepest level, the regions without a record, the finds of one holder, the scripts. */
function lacks(store: Store): Raw {
  const deepest = [...store.chapters].sort((a, b) => a.start - b.start)[0];
  const regions = store.areas.filter((a) => !store.inArea.get(a.id)?.length);
  const finds = of(store, 'object');
  const kept = [...Map.groupBy(finds, (r) => r.rel?.find((e) => e[0] === 'held_by')?.[1] ?? '')].filter(([id]) => id).sort((a, b) => b[1].length - a[1].length)[0];
  const holder = kept && store.byId.get(kept[0]);
  const scripts = of(store, 'topic').filter((r) => r.kind === 'script');
  return h`<ul class="rows">${deepest ? plainRow(undefined, t('tl.about.volunteer.lacks.deep'), '', cut(t('tl.about.volunteer.lacks.deep.line'), h`<a href="${levelUrl(deepest)}">${deepest.label}</a>`)) : ''}${
    regions.length ? plainRow(undefined, t('tl.about.volunteer.lacks.regions'), '', cut(t('tl.about.volunteer.lacks.regions.line'), regions.map((a) => a.label).join(', '))) : ''}${
    kept && holder ? plainRow(undefined, t('tl.about.volunteer.lacks.finds'), '', cut(t('tl.about.volunteer.lacks.finds.line'), claim('records:object', finds.length), claim(`records:object:holder:${kept[0].slice(7)}`, kept[1].length), linked(store, holder))) : ''}${
    scripts.length ? '' : plainRow(undefined, t('tl.about.volunteer.lacks.scripts'), '', t('tl.about.volunteer.lacks.scripts.line'))}</ul>`;
}

type Face = { family: string; licence: string };
export function aboutPages(ctx: Ctx): void {
  const { store } = ctx;
  const { title } = config();
  const { parent, sisters } = family();
  const write = (key: string, body: Raw, fam = 'about') => {
    const url = urlOf(key);
    ctx.page(url, page(store, { url, title: titleOf(key), desc: t(`tl.about.${key || 'home'}.line`) }, h`<article class="${bandClass(undefined)}">${depth(store)}<div class="in about">
<header class="record-head">${LARGE.includes(key) ? emblem(128, 'emblem-large') : ''}${key ? h`<p class="place-line"><a href="/about/">${titleOf('')}</a></p>` : ''}<h1>${titleOf(key)}</h1><p class="lede">${t(`tl.about.${key || 'home'}.line`)}</p></header>${body}</div></article>
${waysOn(PAGES.filter((k) => k !== key).map((k) => h`<a class="move" href="${urlOf(k)}"><span class="move-to">${titleOf(k)}</span></a>`))}`), { family: fam });
  };
  const licence = (l: { label: string; url?: string } | undefined): Raw | '' => (l ? l.url ? h`<a href="${l.url}" rel="external license">${l.label}</a>` : h`${l.label}` : '');
  const all = [...of(store, 'source')].sort(byName);
  const data = all.filter((s) => ['dataset', 'museum-collection'].includes(s.kind));
  const read = all.filter((s) => !data.includes(s) && s.id !== 'source/turkey-museum');
  const sourceRow = (s: R): Raw => plainRow(hasPage(store, s) ? s.url : undefined, s.label, licence(licenceOf(store, s)), s.desc ?? '');
  const parentLink = h`<a href="${parent.url}" rel="external">${parent.name}</a>`;

  write('', h`${text('home', { 2: (x) => cut(x, claim('records', total(store)), claim('records:object', of(store, 'object').length), claim('records:place', of(store, 'place').length)) })}
${block('letters', t('tl.about.letters'), h`<p>${cut(t('tl.about.letters.1'), letter())}</p><p>${cut(t('tl.about.letters.2'), h`<a href="/about/volunteer/">${titleOf('volunteer')}</a>`, h`<a href="/about/donate/">${titleOf('donate')}</a>`)}</p>`)}
${block('pages', t('tl.about.pages'), h`<ul class="rows">${PAGES.filter(Boolean).map((k) => plainRow(urlOf(k), titleOf(k), '', t(`tl.about.${k}.line`)))}</ul>`)}
${block('family', t('foot.family'), h`<p>${cut(t('tl.about.family'), parentLink)}</p><ul class="plain">${sisters.map((s) => h`<li><a href="${s.url}" rel="external">${s.name}</a></li>`)}</ul>`)}`);
  const tasks = ['read', 'names', 'collections', 'town', 'barriers'] as const;
  write('volunteer', h`${text('volunteer')}
${block('lacks', t('tl.about.volunteer.lacks'), lacks(store))}
${block('tasks', t('tl.about.volunteer.tasks'), h`<ul class="rows">${tasks.map((k) => plainRow(undefined, t(`tl.about.volunteer.${k}`), '', t(`tl.about.volunteer.${k}.line`)))}</ul>`)}
${part('volunteer.begin', '', { 1: (x: string) => cut(x, letter()), 3: (x: string) => cut(x, outside(GIVING.family_volunteers, parent.name)) })}`);
  write('donate', h`${text('donate', { 1: (x) => cut(x, parentLink), 2: (x) => cut(x, outside(GIVING.costs, t('tl.about.donate.costs'))) })}
${block('ways-to-give', t('tl.about.donate.ways'), h`<ul class="rows give">${GIVING.ways.map((w) => h`<li class="row"><div class="row-text"><a class="row-name" href="${w.url}" rel="external">${w.name}</a><div class="row-meta">${new URL(w.url).hostname.replace(/^www\./, '')}${w.rhythm ? ` · ${t(`tl.about.donate.${w.rhythm}`)}` : ''}</div></div></li>`)}</ul><p>${t('tl.about.donate.card')}</p>`)}
${part('donate.other', '', { 1: (x: string) => cut(x, h`<a href="/about/volunteer/">${titleOf('volunteer')}</a>`, outside(GIVING.shop, new URL(GIVING.shop).hostname)), 2: (x: string) => cut(x, letter()) })}`);
  write('method', h`${text('method')}${part('method.levels')}${part('method.records')}${part('method.accounts')}${part('method.groups')}${part('method.pictures', '', { 1: (x: string) => honorific(x) })}`, 'method');
  write('sources', h`${text('sources', { 2: (x) => cut(x, claim('data-sources', data.length)) })}${block('data', t('tl.about.sources.data'), h`<ul class="rows">${data.map(sourceRow)}</ul>`)}${block('read', t('tl.about.sources.read'), h`<ul class="rows">${read.map(sourceRow)}</ul>`)}`);
  const inUse = [...new Set([...store.byId.values()].flatMap((r) => (r.lic ? [r.lic] : [])))].sort();
  write('licences', h`<p>${cut(t('tl.about.licences.1'), textLicence())} ${dataTermsLine(store)}</p><p>${t('tl.about.licences.2')}</p>${block('used', t('tl.about.licences.used'), h`<ul class="plain">${inUse.map((c) => h`<li>${licence(store.schema.licences[c])}</li>`)}</ul>`)}${block('sources', titleOf('sources'), h`<ul class="rows">${data.map(sourceRow)}</ul>`)}`);
  const day = editionDay();
  const example = (cls: string): Raw | '' => { const r = [...of(store, cls)].filter((x) => hasPage(store, x)).sort(byImportance)[0]; return r ? h`<p class="cite-line">“${citedName(store, r)}.” <cite>${title}</cite>, ${day.words}. ${origin()}${r.url}</p>` : ''; };
  write('cite', h`<p>${t('tl.about.cite.1')}</p><p>${t('tl.about.cite.2', day.words)}</p>${block('page', t('tl.about.cite.page'), example('state') || example('place'))}${block('find', t('tl.about.cite.find'), example('object'))}${block('museum', t('tl.about.cite.museum'), h`<p class="cite-line"><cite>${title}</cite>, ${day.words}. ${origin()}/</p>`)}`);
  write('accessibility', h`${text('accessibility')}${part('accessibility.not')}<p><a href="${repositoryUrl()}/issues" rel="external">${t('tl.about.accessibility.report')}</a></p><p>${cut(t('tl.about.accessibility.write'), letter())}</p>`);
  write('privacy', text('privacy', { 4: (x) => cut(x, h`<code>/.webmcp/bridge.js</code>`), 5: (x) => cut(x, letter()) }));
  const file = path(ROOT, 'site', 'fonts', 'sources.json');
  const faces = existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as { faces: Face[] }).faces : [];
  const roles: Record<string, string> = JSON.parse(t('tl.about.colophon.faces.roles'));
  write('colophon', h`<p>${cut(t('tl.about.colophon.1'), parentLink)}</p><p>${t('tl.about.colophon.2')}</p><p>${t('tl.about.colophon.emblem')}</p>${block('faces', t('tl.about.colophon.faces'), h`<ul class="rows">${[...new Set(faces.map((f) => f.family))].map((f) => plainRow(undefined, f, t('tl.about.colophon.ofl'), roles[f] ?? ''))}</ul>`)}${part('colophon.map')}${block('code', t('foot.code'), h`<p><a href="${repositoryUrl()}" rel="external">${t('tl.about.colophon.code')}</a></p>`)}`);
  write('data', h`${text('data')}<p>${dataTermsLine(store)}</p><ul class="rows">${dataFiles(store).filter((f) => f.ids.size).map((f) => plainRow(`/data/${f.name}`, f.name, `${pluralOf(store, f.cls)}, ${f.licence}`))}</ul>`);
  // The engine writes the words of this page. Each heading keeps the id of the engine: the footer leads to #mcp.
  const api = apiPage(store);
  write('api', h`${api.intro}${api.sections.map((s) => h`<section class="block" aria-labelledby="${s.id}"><h2 id="${s.id}">${s.title}</h2>${s.body}</section>`)}`);
}
