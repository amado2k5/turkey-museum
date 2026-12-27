// Writes the files that stand at the root of the site, from site/design.json, museum.json and schema/periods.json:
//
//   node tools/static.mjs            site/static/favicon.svg
//   node tools/static.mjs --drawn    also apple-touch-icon.png (180 by 180) and share.jpg (1200 by 630), drawn by the browser of the
//                                    engine's Playwright with the museum's own faces
//
// The mark is a section: bands one on another, each in the material of its time. The card is Marble ground with the name in Spectral and
// a depth scale with five ticks at the left edge (docs/engineering/04-design-system.md, section 9).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'site', 'static');
const json = (file) => JSON.parse(readFileSync(join(ROOT, file), 'utf8'));
const design = json('site/design.json');
const { title, tagline, lang } = json('museum.json');
const c = design.themes.light.tokens;

const BANDS = [[c.matConcrete, 10], [c.matCobalt, 15], [c.matTile, 13], [c.matPorphyry, 26]];
let y = 0;
const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${BANDS.map(([fill, height]) => { const r = `<rect y="${y}" width="64" height="${height}" fill="${fill}"/>`; y += height; return r; }).join('')}${[10, 25, 38].map((at) => `<rect y="${at - 1}" width="64" height="2" fill="${c.ground}"/>`).join('')}</svg>\n`;
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'favicon.svg'), mark);

if (process.argv.includes('--drawn')) {
  const { chromium } = createRequire(join(ROOT, '.engine', 'package.json'))('playwright');
  const files = json('site/fonts/fonts.json');
  const face = (family, weight) => files.filter((f) => f.family === family && f.weight === weight && f.style === 'normal').map((f) =>
    `@font-face { font-family: "${family}"; font-weight: ${weight}; unicode-range: ${f.range}; src: url(data:font/woff2;base64,${readFileSync(join(ROOT, 'site/fonts', f.file)).toString('base64')}) format("woff2"); }`).join('\n');
  const { reading, interface: words } = design.faces;
  const hatch = [`repeating-linear-gradient(45deg, ${c.matConcrete} 0 2px, transparent 2px 12px), repeating-linear-gradient(-45deg, ${c.matConcrete} 0 2px, transparent 2px 12px)`,
    `radial-gradient(circle, ${c.matCobalt} 0 3px, transparent 3.4px) 0 0 / 10px 12px`, `repeating-linear-gradient(0deg, ${c.matTile} 0 4px, transparent 4px 18px)`, `repeating-linear-gradient(45deg, ${c.matPorphyry} 0 4px, transparent 4px 14px)`];
  const card = `<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>
${face(reading, '600')}
${face(words, '400')}
body { margin: 0; width: 1200px; height: 630px; background: ${c.ground}; color: ${c.ink}; display: grid; grid-template-columns: 150px 1fr; }
.scale { display: grid; grid-template-rows: 1fr 1.5fr 1.3fr 2.6fr; border-right: 4px solid ${c.ink}; margin-block: 40px; }
.scale div { position: relative; }
.scale div::before { content: ""; position: absolute; inset: 6px 14px 6px 96px; background: var(--h); }
.scale div::after, .scale div:first-child i::after { content: ""; position: absolute; right: 0; width: 54px; border-top: 4px solid ${c.ink}; }
.scale div::after { bottom: -2px; }
.scale div:first-child i::after { top: -2px; }
.text { align-self: center; padding: 0 80px; }
h1 { font: 600 108px/1.1 "${reading}"; margin: 0; }
p { font: 400 36px/1.4 "${words}"; color: ${c.ink2}; margin: 28px 0 0; }
</style><div class="scale">${hatch.map((x, i) => `<div class="b${i}"><i></i></div><style>.b${i} { --h: ${x}; }</style>`).join('')}</div><div class="text"><h1>${title}</h1><p>${tagline}</p></div></html>`;
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await page.setContent(card);
    const ready = await page.evaluate(async (list) => { for (const f of list) await document.fonts.load(f, 'Turkey in Layers'); await document.fonts.ready; return list.every((f) => document.fonts.check(f)); }, [`600 108px "${reading}"`, `400 36px "${words}"`]);
    if (!ready) throw new Error('the faces of the museum did not load into the card');
    await page.screenshot({ path: join(OUT, 'share.jpg'), type: 'jpeg', quality: 88 });
    await page.setViewportSize({ width: 180, height: 180 });
    await page.setContent(`<!doctype html><style>body { margin: 0; } svg { display: block; width: 180px; height: 180px; }</style>${mark}`);
    await page.screenshot({ path: join(OUT, 'apple-touch-icon.png') });
  } finally { await browser.close(); }
}
console.log('site/static/ is written');
