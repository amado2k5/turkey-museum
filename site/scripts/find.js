// The finder: the field in the main part of a page answers while the visitor types. The names and the texts are looked up in small files
// that the build wrote; nothing that is typed leaves the browser. Each part has its words for an answer, for none, and for files that
// did not load.
import { answer, askedIn, idKeys, idUrl, fileOf, norm, scriptOf } from './search-keys.js';
import { passageUrl, snippet, textLookup } from './search-text.js';

const root = document.documentElement;
const form = document.querySelector('form[data-here]');
const field = form.querySelector('input');
const names = document.getElementById('names');
const texts = document.getElementById('texts');
const W = { ...JSON.parse(names.dataset.words), ...(texts ? JSON.parse(texts.dataset.words) : {}) };
const MOST = 30;

const fill = (words, ...values) => words.replace(/\{(\d)\}/g, (_all, i) => String(values[i]));
function make(tag, attributes, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attributes ?? {})) if (value) node.setAttribute(key, value);
  node.append(...children);
  return node;
}
const line = (...children) => make('p', {}, ...children);
const row = (...children) => make('li', { class: 'row' }, make('span', { class: 'row-text' }, ...children));

const loaded = new Map();
/** A file of the index, or null when it did not load. A file is asked for once. */
function load(url) {
  if (!loaded.has(url)) loaded.set(url, fetch(url).then((r) => (r.ok ? r.json() : null), () => null));
  return loaded.get(url);
}

/** The level at which a place had the typed name: [address of the band, name, level]. */
async function oldNames(word) {
  const key = norm(word);
  const file = fileOf([...key].slice(0, 2).join(''));
  if (!(await load('/find/levels/index.json'))?.includes(file)) return [];
  return Object.entries((await load(`/find/levels/${file}.json`)) ?? {}).filter(([name]) => name.startsWith(key)).flatMap(([, list]) => list);
}

async function lookUpNames(word) {
  const index = await load('/search/index.json');
  if (!index) return null;
  const found = await answer(word, index, load, await load('/search/guides.json'));
  const hits = [];
  for (const key of idKeys(word)) for (const [url, label, hint] of (await load(idUrl(key)))?.[key] ?? []) hits.push({ url, label, name: label, hint });
  for (const hit of found.hits) if (!hits.some((x) => x.url === hit.url)) hits.push(hit);
  const isPlace = (x) => x.url.startsWith('/place/');
  return { places: hits.some(isPlace), hits: [...hits.filter(isPlace), ...hits.filter((x) => !isPlace(x))], loose: found.loose ?? [], levels: await oldNames(word) };
}

function nameRow(x, levels = []) {
  const script = x.name && x.name !== x.label ? scriptOf(x.name) : null;
  const old = levels.find(([url]) => url.startsWith(`${x.url}#`));
  return row(make('a', { class: 'row-name', href: old ? old[0] : x.url }, x.label), ' ',
    ...(script ? [make('bdi', { class: 'row-names', lang: script.lang, dir: script.dir }, x.name), ' '] : []),
    make('span', { class: 'row-meta' }, x.hint ?? ''),
    ...(old ? [make('span', { class: 'row-line' }, fill(W.level, old[1], old[2]))] : []));
}
const list = (rows) => make('ul', { class: 'rows' }, ...rows);

/** Writes the names and says whether there were any. */
function writeNames(word, found) {
  if (!found) { names.replaceChildren(line(W.away, ' ', make('a', { href: '/list/place/' }, W.awayLink), '.')); return false; }
  const { hits, loose, levels, places } = found;
  if (hits.length) {
    names.replaceChildren(line(hits.length === 1 ? fill(W.one, word) : fill(W.many, hits.length, word)), ...(places ? [] : [line(W.noPlace)]), list(hits.slice(0, MOST).map((x) => nameRow(x, levels))));
    return true;
  }
  if (loose.length) names.replaceChildren(line(W.similar), list(loose.slice(0, MOST).map((x) => nameRow(x))));
  else names.replaceChildren(line(W.none));
  return loose.length > 0;
}

/** Writes the passages of the texts that use the words, and says whether there were any. */
async function writeTexts(word, still) {
  const index = await load('/search/text/index.json');
  const found = index && await textLookup(word, index, load);
  const passages = found ? (await Promise.all(found.hits.slice(0, 8).map(async (n) => (await load(passageUrl(n, index.per)))?.p[n % index.per]))).filter(Boolean) : [];
  if (!still()) return false;
  const title = make('h2', {}, W['texts.title']);
  if (!found) texts.replaceChildren(title, line(W['texts.away']));
  else if (!passages.length) texts.replaceChildren(title, line(W['texts.none']));
  else {
    texts.replaceChildren(title, line(found.hits.length === 1 ? W['texts.one'] : fill(W['texts.some'], found.hits.length)), list(passages.map(([url, name, kind, heading, text]) => row(
      make('a', { class: 'row-name', href: url }, heading ? `${name}: ${heading}` : name), ' ', make('span', { class: 'row-meta' }, kind),
      make('span', { class: 'row-line' }, ...snippet(text, found.terms).map(([piece, hit]) => (hit ? make('mark', {}, piece) : piece)))))));
  }
  return passages.length > 0;
}

let turn = 0;
async function look(word) {
  const mine = ++turn;
  const still = () => mine === turn;
  root.removeAttribute('data-answered');
  if (word.length < 2) {
    names.replaceChildren(line(W.short));
    texts?.replaceChildren();
    root.removeAttribute('data-empty');
    return;
  }
  const found = await lookUpNames(word);
  if (!still()) return;
  const some = writeNames(word, found);
  const more = texts ? await writeTexts(word, still) : false;
  if (!still()) return;
  root.toggleAttribute('data-empty', !some && !more);
  root.setAttribute('data-answered', '');
}

const typed = () => field.value.trim();
/** The word stands in the address, so that a visitor who comes back finds the same answer. */
const keep = () => history.replaceState(null, '', typed() ? `#q=${encodeURIComponent(typed())}` : location.pathname);
let wait;
field.addEventListener('input', () => { clearTimeout(wait); wait = setTimeout(() => { keep(); look(typed()); }, 200); });
form.addEventListener('submit', (event) => { event.preventDefault(); clearTimeout(wait); keep(); look(typed()); });
function fromAddress() {
  const word = (askedIn(location.hash).get('q') ?? '').trim();
  if (word || field.value) { field.value = word || field.value; look(typed()); }
}
addEventListener('hashchange', fromAddress);
fromAddress();
