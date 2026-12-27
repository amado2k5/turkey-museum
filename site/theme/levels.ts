// The levels, and the band that shows one: its material, its hatching, its thickness, its place on the depth scale. A level is
// a record of the class `period`; the newest has the highest number and stands on top.
import type { Chapter } from '#engine/tools/ingest/lib/chronology.ts';
import { chapterYears } from '#engine/site/kit/views.ts';
import { h, raw, type Raw } from '#engine/site/lib/html.ts';
import { year } from '#engine/site/lib/dates.ts';
import { editionYear } from '#engine/site/lib/edition.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { byImportance, byTime, type R, type Store } from '#engine/site/lib/store.ts';
import { t } from '#engine/site/lib/strings.ts';

export const slugOf = (id: string): string => id.slice(id.indexOf('/') + 1);
/** The level that a level's page, a band and an anchor share: "ottoman". */
export const levelUrl = (c: Pick<Chapter, 'id'>): string => `/level/${slugOf(c.id)}/`;
export const newestFirst = (store: Store): Chapter[] => [...store.chapters].reverse();

/** The material of the time (docs/engineering/01-concept.md, section 7) and the hatching of the edge. A level without a line here has the edge of a plain rule. */
const MATERIAL: Readonly<Record<string, readonly [material: string, hatch: string]>> = {
  'period/republic': ['concrete', 'fill'],
  'period/ottoman': ['cobalt', 'ash'],
  'period/seljuks-and-beyliks': ['tile', 'brick'],
  'period/east-roman': ['porphyry', 'stone'],
};

/** The step of the thickness of a band, 1 to 12: the root of the length of time of its level, so that a level ten times as long is about three times as thick. */
export function thickness(c: Pick<Chapter, 'start' | 'end'>): number {
  return Math.max(1, Math.min(12, Math.round(Math.sqrt((c.end ?? editionYear()) - c.start) / 3)));
}

/** The classes of a band: its material, its hatching, and with `thick` its least thickness. */
export function bandClass(c: Pick<Chapter, 'id' | 'start' | 'end'> | undefined, thick = false): string {
  const m = c && MATERIAL[c.id];
  return `band${m ? ` mat-${m[0]} hatch-${m[1]}` : ' mat-none'}${thick && c ? ` thick-${thickness(c)}` : ''}`;
}

/** The left margin of a band of a section: the year in which its level begins, at the foot of the band, and today at the top of the newest. The heading says both in words, so a screen reader passes over it. */
export const tick = (c: Pick<Chapter, 'start' | 'end'>): Raw =>
  h`<div class="scale" aria-hidden="true">${c.end === null ? h`<span class="tick tick-top">${t('tl.today')}</span>` : ''}<span class="tick">${year(c.start)}</span></div><div class="edge" aria-hidden="true"></div>`;

/** The left margin of a page that stands at one level: the whole section, small, with that level marked. */
export function depth(store: Store, current?: string): Raw {
  return h`<div class="scale scale-whole" aria-hidden="true"><div class="depth">${newestFirst(store).map((c) => h`<span class="seg thick-${thickness(c)}${raw(c.id === current ? ' here' : '')}"><span class="tick">${year(c.start)}</span></span>`)}</div></div><div class="edge" aria-hidden="true"></div>`;
}

/** The level of a record, as the first line of its page: "Level: Ottoman, 1299 CE to 1922 CE". */
export function levelLine(store: Store, ids: readonly string[]): Raw | '' {
  const list = newestFirst(store).filter((c) => ids.includes(c.id));
  return list.length ? h`<p class="level-line"><span class="word">${t('tl.level')}</span> ${list.map((c, i) => h`${i ? ', ' : ''}<a href="${levelUrl(c)}">${c.label}</a> <span class="years">${chapterYears(c)}</span>`)}</p>` : '';
}
/** Every level that a record names itself, or the one that the build found for it. */
export function levelsOf(r: R): string[] {
  const own = (r.rel ?? []).filter((e) => e[0] === 'in_period').map((e) => e[1]);
  return own.length ? own : r.chapter ? [r.chapter] : [];
}

/** Up, Down and Across as links, each with the name of where it leads. */
export function moves(o: { up?: { href: string; label: string } | undefined; down?: { href: string; label: string } | undefined; across?: { href: string; label: string } | undefined }): Raw[] {
  const one = (key: 'up' | 'down' | 'across', to: { href: string; label: string } | undefined): Raw[] =>
    (to ? [h`<a class="move move-${key}" href="${to.href}"${raw(key === 'across' ? ' data-move="across"' : '')}><span class="move-word">${t(`tl.move.${key}`)}:</span> <span class="move-to">${to.label}</span></a>`] : []);
  return [...one('up', o.up), ...one('down', o.down), ...one('across', o.across)];
}

/** "Ways on", the last block of the main part of a page. */
export const waysOn = (links: readonly Raw[]): Raw | '' => (links.length
  ? h`<nav class="band mat-none ways" aria-labelledby="h-ways"><div class="scale" aria-hidden="true"></div><div class="edge" aria-hidden="true"></div><div class="in"><h2 id="h-ways">${t('tl.ways')}</h2><p class="move-row">${links}</p></div></nav>` : '');

// ---- The bands of a place ---------------------------------------------------------------------------------------

export type LevelName = { text: string; lang: string; latin?: string; s?: number };
export type Band = { level: Chapter; name?: LevelName; stood: R[]; finds: R[]; people: R[]; all: R[] };

const STOOD = ['monument', 'state', 'event', 'place', 'route'];
const PEOPLE = ['person', 'group', 'work', 'topic'];

/**
 * The section of a place: for every level, the newest first, the name that a source ties to it (`x.level_names`) and the records
 * that name the place. `loose` holds the records whose level no source gives.
 */
export function placeLevels(store: Store, r: R): { bands: Band[]; loose: R[] } {
  const ids = new Set<string>([...r.inb.map((e) => e[1]), ...(r.rel ?? []).map((e) => e[1])]);
  const near = [...new Set([...[...ids].map((id) => store.byId.get(id)), ...[...store.byId.values()].filter((x) => x.within?.includes(r.id))])]
    .filter((x): x is R => Boolean(x) && x !== r && [...STOOD, ...PEOPLE, 'object'].includes(x!.cls));
  const named = (r.x?.level_names ?? []) as { period: string; t: string; lang: string; latin?: string; s?: number }[];
  const take = (list: R[], classes: readonly string[]): R[] => list.filter((x) => classes.includes(x.cls)).sort((a, b) => classes.indexOf(a.cls) - classes.indexOf(b.cls) || byTime(a, b) || byImportance(a, b));
  const bands = newestFirst(store).map((level): Band => {
    const all = near.filter((x) => x.chapter === level.id);
    const n = named.find((x) => x.period === level.id);
    return { level, all, stood: take(all, STOOD), finds: take(all, ['object']), people: take(all, PEOPLE), ...(n ? { name: { text: n.t, lang: n.lang, ...(n.latin ? { latin: n.latin } : {}), ...(n.s === undefined ? {} : { s: n.s }) } } : {}) };
  });
  return { bands, loose: near.filter((x) => !x.chapter) };
}
export const seen = (store: Store, id: string | undefined): R | undefined => { const x = id ? store.byId.get(id) : undefined; return x && hasPage(store, x) ? x : undefined; };
