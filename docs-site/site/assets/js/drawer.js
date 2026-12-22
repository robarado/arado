// Ficha lateral: um painel que entra pela direita, com espaço para ler.
// Uma só na página, usada pelas estações do mapa e por todos os "Ver completo".
import { el } from './dom.js';

const TITLE_ID = 'drawer-title';

function buildDrawer() {
  const kicker = el('p', { class: 'drawer__kicker' });
  const title = el('h3', { class: 'drawer__title', id: TITLE_ID });
  const body = el('div', { class: 'drawer__body' });
  const close = el('button', {
    type: 'button',
    class: 'drawer__close',
    'aria-label': 'Fechar ficha',
    text: '✕',
  });
  const dialog = el('dialog', { class: 'drawer', 'aria-labelledby': TITLE_ID }, [
    el('div', { class: 'drawer__panel' }, [close, kicker, title, body]),
  ]);
  let onClose = null;

  close.addEventListener('click', () => dialog.close());
  // Clique fora do painel (no fundo escurecido) fecha a ficha.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    onClose?.(body);
    onClose = null;
  });
  document.body.append(dialog);

  // `onClose` recebe o corpo da ficha: quem emprestou conteúdo pega de volta ali.
  return function open(content) {
    kicker.textContent = content.kicker;
    title.textContent = content.title;
    body.replaceChildren(...content.body);
    onClose = content.onClose ?? null;
    dialog.showModal();
  };
}

let openDrawer = null;

export function drawer() {
  openDrawer ??= buildDrawer();
  return openDrawer;
}
