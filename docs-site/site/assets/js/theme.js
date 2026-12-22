// Script clássico no <head>: aplica o tema antes da pintura para não piscar.
(() => {
  const root = document.documentElement;
  let stored = null;
  try {
    stored = localStorage.getItem('arado-docs:theme');
  } catch {
    // Sem armazenamento: segue o sistema.
  }
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = stored ?? (prefersDark ? 'dark' : 'light');
  root.classList.add('js');
})();
