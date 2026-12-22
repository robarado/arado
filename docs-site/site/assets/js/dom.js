// Construção de DOM sem innerHTML (compatível com a CSP e sem risco de injeção).
const SVG_NS = 'http://www.w3.org/2000/svg';

function applyAttributes(node, attributes) {
  for (const [name, value] of Object.entries(attributes)) {
    if (value === false || value === null || value === undefined) continue;
    if (name === 'text') node.textContent = value;
    else if (name === 'on') {
      for (const [event, handler] of Object.entries(value)) node.addEventListener(event, handler);
    } else if (name === 'dataset') Object.assign(node.dataset, value);
    else node.setAttribute(name, value === true ? '' : value);
  }
}

function build(namespace, tag, attributes = {}, children = []) {
  const node = namespace ? document.createElementNS(namespace, tag) : document.createElement(tag);
  applyAttributes(node, attributes);
  node.append(
    ...children.filter((child) => child !== null && child !== false && child !== undefined),
  );
  return node;
}

export const el = (tag, attributes, children) => build(null, tag, attributes, children);
export const svg = (tag, attributes, children) => build(SVG_NS, tag, attributes, children);

export const textList = (items, className) =>
  el(
    'ul',
    { class: className },
    items.map((item) => el('li', { text: item })),
  );

// Camada "ler tudo": o essencial fica à vista e o resto abre sob demanda (e no Modo leitura).
// `topic` completa o nome do gatilho para o leitor de tela, deixando cada um único na página.
export const moreDetails = (summary, children, { modifier = '', topic = '' } = {}) =>
  el('details', { class: modifier ? `more more--${modifier}` : 'more' }, [
    el('summary', {}, [
      summary,
      topic ? el('span', { class: 'visually-hidden', text: `: ${topic}` }) : null,
    ]),
    el('div', { class: 'more__body' }, children),
  ]);

export function mount(name) {
  const target = document.querySelector(`[data-mount="${name}"]`);
  if (!target) throw new Error(`Ponto de montagem ausente: ${name}`);
  return target;
}

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

const COPY_FEEDBACK_MS = 1600;
const COPY_LABEL = { idle: 'Copiar', done: 'Copiado', failed: 'Selecione e copie' };
const COPY_ANNOUNCEMENT = {
  done: 'Copiado para a área de transferência',
  failed: 'Não deu para copiar. Selecione o texto e copie.',
};

// Botão de copiar com aviso para leitor de tela: a troca do rótulo sozinha não é anunciada.
function copyControls(getText) {
  const button = el('button', {
    type: 'button',
    class: 'button button--small button--quiet',
    text: COPY_LABEL.idle,
  });
  const status = el('span', { class: 'visually-hidden', role: 'status' });
  const show = (result) => {
    button.textContent = COPY_LABEL[result];
    status.textContent = COPY_ANNOUNCEMENT[result] ?? '';
  };
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(getText());
      show('done');
    } catch {
      show('failed');
    }
    await wait(COPY_FEEDBACK_MS);
    show('idle');
  });
  return [button, status];
}

// Trecho de código com botão de copiar. Copia o texto que está na tela na hora do clique.
export function codeBlock(text) {
  const code = el('code', { text });
  return el('div', { class: 'code' }, [
    el('pre', {}, [code]),
    ...copyControls(() => code.textContent),
  ]);
}

// Grupo de botões em que só um fica ativo (linhas do mapa, cenários, abas).
export function segmentedControl({ label, options, selectedId, onSelect, className = '' }) {
  const buttons = options.map((option) =>
    el('button', {
      type: 'button',
      class: 'segment',
      'aria-pressed': String(option.id === selectedId),
      dataset: { id: option.id },
      text: option.label,
      on: { click: () => select(option.id) },
    }),
  );

  function select(id) {
    for (const button of buttons)
      button.setAttribute('aria-pressed', String(button.dataset.id === id));
    onSelect(id);
  }

  return {
    element: el(
      'div',
      { class: `segments ${className}`, role: 'group', 'aria-label': label },
      buttons,
    ),
    select,
  };
}

// Aciona uma vez quando o elemento entra na tela.
export function whenVisible(element, callback, threshold = 0.25) {
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      callback();
    },
    { threshold },
  );
  observer.observe(element);
}
