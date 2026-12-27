// Ties: the shortest way between two records, asked of the museum's own service. Every record page is complete without it.
const root = document.documentElement;
const form = document.querySelector('.ties-form');
const answerBox = document.getElementById('ties');
const W = JSON.parse(form.dataset.words);
const PREDICATES = JSON.parse(form.dataset.ties);
const ends = ['from', 'to'].map((key) => ({ key, field: document.getElementById(`end-${key}`), box: document.getElementById(`ends-${key}`), id: '', label: '' }));

const fill = (words, ...values) => words.replace(/\{(\d)\}/g, (_all, i) => String(values[i]));
function make(tag, attributes, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attributes ?? {})) if (value) node.setAttribute(key, value);
  node.append(...children);
  return node;
}
const line = (words) => make('p', {}, words);
/** The answer of the service, or null when it is away. */
const ask = (question) => fetch(`/api/graph/${question}`, { headers: { accept: 'application/json' } }).then((r) => (r.ok ? r.json() : null), () => null);
const answered = () => root.setAttribute('data-answered', '');

function choose(end, id, label) { end.id = id; end.label = label; end.field.value = label; end.box.replaceChildren(); }

async function offer(end) {
  const word = end.field.value.trim();
  if (word.length < 2) { end.box.replaceChildren(); return; }
  const got = await ask(`search?q=${encodeURIComponent(word)}`);
  if (word !== end.field.value.trim()) return;
  if (!got) end.box.replaceChildren(line(W['ends.away']));
  else if (!got.results?.length) end.box.replaceChildren(line(W['ends.none']));
  else end.box.replaceChildren(line(W['ends.some']), ...got.results.slice(0, 8).map((x) => {
    const button = make('button', { type: 'button', class: 'choice' }, x.label);
    button.addEventListener('click', () => { choose(end, x.id, x.label); end.field.focus(); });
    return button;
  }));
  answered();
}

async function look(from, to) {
  root.removeAttribute('data-answered');
  const got = await ask(`path?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`);
  const path = got?.found ? got.paths?.[0] : undefined;
  if (got?.from?.label) choose(ends[0], got.from.id, got.from.label);
  if (got?.to?.label) choose(ends[1], got.to.id, got.to.label);
  if (!got) answerBox.replaceChildren(line(W['ties.away']));
  else if (!path) answerBox.replaceChildren(line(W['ties.none']));
  else {
    const [first, last, n] = [path.nodes[0].label, path.nodes.at(-1).label, path.steps.length];
    const steps = path.nodes.map((node, i) => {
      const step = path.steps[i - 1];
      const words = step && (PREDICATES[step.predicate]?.[step.forward ? 0 : 1] ?? step.predicate.replaceAll('_', ' '));
      return make('li', { class: 'row' }, make('span', { class: 'row-text' }, ...(words ? [make('span', { class: 'row-meta' }, words), ' '] : []), make('a', { class: 'row-name', href: `/${node.id}/` }, node.label)));
    });
    answerBox.replaceChildren(line(n === 1 ? fill(W['ties.one'], first, last) : fill(W['ties.many'], first, last, n)), make('ol', { class: 'rows' }, ...steps));
  }
  answered();
}

for (const end of ends) {
  let wait;
  end.field.addEventListener('input', () => { end.id = ''; clearTimeout(wait); wait = setTimeout(() => offer(end), 250); });
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const [a, b] = ends;
  if (!a.id || !b.id) { answerBox.replaceChildren(line(W['ties.choose'])); for (const end of ends) if (!end.id) offer(end); return; }
  if (a.id === b.id) { answerBox.replaceChildren(line(W['ties.same'])); return; }
  history.replaceState(null, '', `#from=${a.id}&to=${b.id}`);
  look(a.id, b.id);
});

/** An address can name both records, or one of them (`q`, from a record page), or letters typed in a field (`a`, `b`). */
function fromAddress() {
  const at = new URLSearchParams(location.hash.slice(1));
  const from = at.get('from') ?? at.get('q');
  if (from && at.get('name')) choose(ends[0], from, at.get('name'));
  if (from && at.get('to')) look(from, at.get('to'));
  for (const [letter, end] of [['a', ends[0]], ['b', ends[1]]]) if (at.get(letter)) { end.field.value = at.get(letter); offer(end); }
}
addEventListener('hashchange', fromAddress);
fromAddress();
