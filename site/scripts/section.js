// The section of a place: marks on the depth scale the level that is in view. The page is whole without it.
const bands = [...document.querySelectorAll('[data-level]')];
const inView = new Set();
const watch = new IntersectionObserver((entries) => {
  for (const e of entries) inView[e.isIntersecting ? 'add' : 'delete'](e.target);
  const here = bands.find((b) => inView.has(b));
  for (const b of bands) b.toggleAttribute('data-here', b === here);
}, { rootMargin: '-25% 0px -60% 0px' });
for (const b of bands) watch.observe(b);
