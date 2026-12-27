// The script of every page of Turkey in Layers: the switch of the theme in the footer, and the fields that lead to Find.
// A page is whole without it.
const root = document.documentElement;
const isDark = () => (root.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';

// The switch has the words of the theme that it leads to. The choice stays on the device.
for (const button of document.querySelectorAll('[data-switch="theme"]')) {
  const write = () => { button.textContent = isDark() ? button.dataset.light : button.dataset.dark; };
  button.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch { /* A browser can refuse to store; the theme then holds for this page. */ }
    write();
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', write);
  write();
  button.hidden = false;
}

// A field of the header leads to Find. The typed word stands behind the sign "#", which a browser does not send.
for (const form of document.querySelectorAll('form[data-find]:not([data-here])')) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const word = form.querySelector('input').value.trim();
    location.assign(word ? `/find/#q=${encodeURIComponent(word)}` : '/find/');
  });
}
