// The one movement of the museum: Across slides the level sideways to the next region. A passage between two pages is Across when the
// new page is the same level in another place, or the next region. Every other passage has no movement.
addEventListener('pagereveal', (event) => {
  if (!event.viewTransition) return;
  const from = globalThis.navigation?.activation?.from?.url;
  const [, a, a1] = from ? new URL(from).pathname.split('/') : [];
  const [, b, b1] = location.pathname.split('/');
  const across = (b === 'area' && a === 'area') || (b === 'across' && a === 'across' && a1 === b1) || (b === 'level' && Boolean(b1) && (a === 'place' || a === 'across'));
  if (across && event.viewTransition.types) event.viewTransition.types.add('across');
  else event.viewTransition.skipTransition();
});
