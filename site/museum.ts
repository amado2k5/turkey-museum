// Turkey in Layers, the museum of Turkey: what the engine asks of a museum. The pages are written by the modules in site/theme/;
// the design is in site/design.json and docs/engineering/, and every colour, size and time of the styles comes from it.
import type { Museum } from '#engine/site/kit/museum.ts';
import type { R } from '#engine/site/lib/store.ts';
import { aboutPages } from './theme/about.ts';
import { findPage, mapPage, tiesPage } from './theme/finding.ts';
import { homePage, landingPages, notFound } from './theme/home.ts';
import { levelPages, regionPages } from './theme/level.ts';
import { listPages } from './theme/lists.ts';
import { classIndex } from './theme/parts.ts';
import { recordPage } from './theme/record.ts';
import { LOOK } from './theme/shell.ts';
import { storyPages } from './theme/story.ts';

const slug = (r: R): string => r.id.slice(r.id.indexOf('/') + 1);

/** The classes whose records have a page under their class, in the order in which the pages are written. */
const RECORD_CLASSES = ['place', 'state', 'event', 'person', 'group', 'monument', 'object', 'work', 'route', 'topic', 'holder', 'source'] as const;

const museum: Museum = {
  styles: { sheet: ['tokens.css', 'fonts.css', 'fallback.css', 'base.css', 'shell.css', 'band.css', 'parts.css'] },
  firstFonts: LOOK.firstFonts,
  engineScripts: ['theme.js', 'search-keys.js', 'search-text.js'],
  themeColour: LOOK.themeColour,
  classIndex: classIndex(),
  // A level is a period; a script is a subject of the kind "script" (docs/engineering/03-information-architecture.md, section 1).
  standsFor: {
    period: (r) => `/level/${slug(r)}/`,
    topic: (r) => (r.kind === 'script' ? `/script/${slug(r)}/` : null),
  },
  pages(ctx) {
    homePage(ctx);
    landingPages(ctx);
    levelPages(ctx);
    regionPages(ctx);
    for (const cls of RECORD_CLASSES) for (const r of ctx.records(cls)) recordPage(ctx, r);
    storyPages(ctx);
    listPages(ctx);
    findPage(ctx);
    mapPage(ctx);
    tiesPage(ctx);
    aboutPages(ctx);
    notFound(ctx);
  },
};

export default museum;
