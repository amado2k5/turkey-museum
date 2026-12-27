// The look of the museum is said once, in site/design.json. These tests fail when a file that is made from it, or a word that
// repeats it, says something else.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { tokensCss } from '../tools/tokens.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFileSync(join(ROOT, file), 'utf8');
const design = JSON.parse(read('site/design.json'));
const strings = JSON.parse(read('site/strings/en.json'));
const sheets = readdirSync(join(ROOT, 'site/styles')).filter((f) => f.endsWith('.css') && !f.startsWith('.'));

test('tokens.css is made from site/design.json', () => {
  assert.equal(read('site/styles/tokens.css'), tokensCss(design));
});

test('only tokens.css types a colour', () => {
  for (const file of sheets.filter((f) => f !== 'tokens.css')) {
    const css = read(`site/styles/${file}`).replace(/\/\*[\s\S]*?\*\//g, '');
    assert.equal(/#[0-9a-f]{3,8}\b(?=[^{}]*[;}])|\b(rgba?|hsla?|oklch|oklab|color-mix)\(/i.test(css), false, `${file} types a colour`);
  }
});

test('header, moves, field and footer use the words of the design', () => {
  assert.deepEqual(['dig', 'levels', 'finds', 'people', 'scripts', 'stories'].map((k) => strings[`tl.word.${k}`]), design.header);
  assert.deepEqual(['down', 'up', 'across'].map((k) => strings[`tl.move.${k}`]), design.moves);
  assert.equal(strings['tl.field'], design.field);
  assert.deepEqual(['about', 'sources', 'data'].map((k) => strings[`tl.foot.${k}`]), design.words.footer);
});

test('the address, the shop and the ways to give are those of the family, and every page links to them', () => {
  const giving = JSON.parse(read('site/giving.json'));
  assert.equal(giving.email, 'turkey@islam.museum');
  assert.equal(giving.shop, 'https://shop.islam.museum/');
  assert.deepEqual(giving.ways.map((w) => new URL(w.url).hostname), ['www.paypal.com', 'www.gofundme.com', 'www.launchgood.com', 'buymeacoffee.com', 'www.patreon.com', 'github.com', 'build-islam-museum.raiselysite.com']);
  assert.deepEqual(['volunteer', 'shop', 'donate'].map((k) => strings[`tl.help.${k}`]), ['Volunteer', 'Shop', 'Donate']);
  const shell = read('site/theme/shell.ts');
  for (const part of ['function header', 'function footer']) assert.match(shell.slice(shell.indexOf(part), shell.indexOf('</' + part.slice(9), shell.indexOf(part))), /HELP\.map/, `${part} has no links to help`);
});

test('the browser tab shows the emblem', () => {
  assert.equal(read('site/static/favicon.svg'), read('site/static/emblem.svg'), 'run: node tools/static.mjs --drawn');
});

test('each face of the design has a file, and the sign has one of its own', () => {
  const fonts = JSON.parse(read('site/fonts/fonts.json'));
  for (const face of [design.faces.reading, design.faces.interface, ...design.faces.arabic]) assert.ok(fonts.some((f) => f.family === face), `${face} has no file`);
  const sign = fonts.filter((f) => f.family === design.faces.sign.family);
  assert.deepEqual(sign.map((f) => f.range), [design.faces.sign.unicodeRange]);
});

test('a stylesheet names a face only through the tokens', () => {
  for (const file of sheets.filter((f) => !['tokens.css', 'fonts.css', 'fallback.css'].includes(f))) {
    for (const [rule, value] of read(`site/styles/${file}`).matchAll(/font-family:\s*([^;}]+)/g)) assert.match(value, /^(var\(--face-|inherit)/, `${file}: ${rule}`);
  }
});
