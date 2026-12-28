// Writes site/styles/tokens.css from site/design.json, so that no colour, size, corner or time is typed twice.
//
//   node tools/tokens.mjs           writes the file
//   node tools/tokens.mjs --check   writes nothing; ends with 1 when the file is not what the design says
//
// The engine's check `contrast` reads the light colours in the first rule `:root`, then the dark ones by the device and by the switch.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const TARGET = join(ROOT, 'site', 'styles', 'tokens.css');
const short = (n) => String(Number(n.toFixed(4)));
const kebab = (key) => key.replace(/_/g, '-').replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

export function tokensCss({ themes, type, radius, layout, motion, faces }) {
  const rem = (px) => `${short(px / type.base)}rem`;
  const colours = (theme, pad) => Object.entries(themes[theme].tokens).map(([k, v]) => `${pad}--${kebab(k)}: ${v};`).join('\n');
  const line = (name, value) => `  --${name}: ${value};`;
  const html = [
    line('face-reading', `"${faces.reading}", "${faces.scripts.greek}", "${faces.reading} Fallback", "${faces.reading} Fallback 2", serif`),
    line('face-interface', `"${faces.interface}", "${faces.scripts.greek}", "${faces.interface} Fallback", sans-serif`),
    ...Object.entries(faces.scripts).filter(([name]) => name !== 'greek').map(([name, face]) => line('face-' + name, `"${face}"`)),
    line('face-arabic', `"${faces.arabic.join('", "')}", "${faces.sign.family}", "${faces.reading}", "${faces.arabic[0]} Fallback", sans-serif`),
    line('face-greek', `"${faces.scripts.greek}", "${faces.reading}", serif`),
    // Each step is rounded to half a pixel at the base size, as the table of the design system has them.
    ...[-1, 0, 1, 2, 3, 4, 5].map((n) => line(`step-${n < 0 ? 'less' : n}`, rem(Math.round(type.base * type.scale ** n * 2) / 2))),
    line('interface', rem(type.interfaceSize)),
    line('leading', type.leading),
    line('measure', `${type.measure}ch`),
    line('column', `${layout.column}rem`),
    line('heading', type.headingWeight),
    ...[4, 8, 12, 16, 24, 32, 48, 64, 96].map((px) => line(`space-${px}`, rem(px))),
    line('radius-control', `${radius.control}px`),
    line('radius-panel', `${radius.panel}px`),
    line('radius-figure', `${radius.figure}px`),
    line('across-time', `${motion.across.ms}ms`),
    line('across-curve', motion.across.easing),
    `  font-size: ${short((type.base / 16) * 100)}%;`,
  ];
  const root = (px) => `html { font-size: ${short((px / 16) * 100)}%; }`;
  return `/* Written by tools/tokens.mjs from site/design.json. Change the design and run the tool; do not change this file by hand. */
:root {
${colours('light', '  ')}
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
${colours('dark', '    ')}
  }
}
:root[data-theme="dark"] {
${colours('dark', '  ')}
}
html {
${html.join('\n')}
}
${Object.entries(type.steps).sort((a, b) => a[0] - b[0]).map(([from, px]) => `@media (min-width: ${from}px) { ${root(px)} }`).join('\n')}
/* A projector: the layout of a laptop with the type one step up. */
@media (width: 1280px) and (height: 720px) { ${root(type.steps['1600'])} }
`;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const css = tokensCss(JSON.parse(readFileSync(join(ROOT, 'site', 'design.json'), 'utf8')));
  if (!process.argv.includes('--check')) { writeFileSync(TARGET, css); console.log(`site/styles/tokens.css written, ${css.length} bytes`); }
  else if (readFileSync(TARGET, 'utf8') === css) console.log('site/styles/tokens.css is what site/design.json says');
  else { console.error('site/styles/tokens.css is not what site/design.json says: run `node tools/tokens.mjs`'); process.exit(1); }
}
