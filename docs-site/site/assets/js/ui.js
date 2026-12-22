// Comportamento da página: tema, modo leitura, menu que acompanha a leitura, barra de progresso,
// blocos fixos ao rolar e a viagem que passa de lado.
import { prefersReducedMotion } from './dom.js';

// Mesma chave de theme.js, que roda antes dos módulos e não pode importar.
const THEME_KEY = 'arado-docs:theme';
const THEMES = { light: 'light', dark: 'dark' };
const DARK_QUERY = '(prefers-color-scheme: dark)';
const READING_BAND = '-45% 0px -50% 0px';

function readStoredTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

function storeTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Sem armazenamento: o tema vale só nesta visita.
  }
}

export function setupThemeToggle(button) {
  const root = document.documentElement;
  const sync = () =>
    button.setAttribute('aria-pressed', String(root.dataset.theme === THEMES.dark));
  button.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === THEMES.dark ? THEMES.light : THEMES.dark;
    storeTheme(root.dataset.theme);
    sync();
  });
  // Sem escolha salva, o tema acompanha o sistema mesmo com a página aberta.
  window.matchMedia(DARK_QUERY).addEventListener('change', (event) => {
    if (readStoredTheme()) return;
    root.dataset.theme = event.matches ? THEMES.dark : THEMES.light;
    sync();
  });
  sync();
}

// Tudo que abre sob demanda: os "Ver completo" das seções, da viagem e das cartas de skill.
const EXPANDABLE = 'details.more';
const morePanels = () => [...document.querySelectorAll(EXPANDABLE)];
const READING_FLAG = 'data-reading';
const SUMMARY_PREFIX = /^Ver completo:?\s*/;

// Modo leitura: abre (ou fecha) de uma vez tudo que abre sob demanda.
export function setupReadingMode(button) {
  button.addEventListener('click', () => {
    const isReading = button.getAttribute('aria-pressed') !== 'true';
    for (const panel of morePanels()) panel.open = isReading;
    button.setAttribute('aria-pressed', String(isReading));
    document.documentElement.toggleAttribute(READING_FLAG, isReading);
  });
}

// Fora do Modo leitura, "Ver completo" abre o texto na ficha lateral, com largura para ler,
// em vez de esticar uma carta estreita. O texto é emprestado e volta para o lugar ao fechar,
// então Modo leitura e impressão continuam abrindo tudo dentro da página.
export function setupMoreDrawer(open) {
  document.addEventListener('click', (event) => {
    const summary = event.target.closest(`${EXPANDABLE} > summary`);
    const details = summary?.parentElement;
    if (!details || details.open || document.documentElement.hasAttribute(READING_FLAG)) return;
    event.preventDefault();
    const source = details.querySelector('.more__body');
    const kicker = details.closest('section')?.querySelector('.kicker, .hero__kicker');
    open({
      kicker: kicker?.textContent ?? 'Ver completo',
      title: summary.textContent.replace(SUMMARY_PREFIX, ''),
      body: [...source.childNodes],
      onClose: (body) => source.append(...body.childNodes),
    });
  });
}

// Ao imprimir, tudo abre; depois, volta a fechar só o que estava fechado.
export function setupPrintExpansion() {
  let openedForPrint = [];
  window.addEventListener('beforeprint', () => {
    openedForPrint = morePanels().filter((panel) => !panel.open);
    for (const panel of openedForPrint) panel.open = true;
  });
  window.addEventListener('afterprint', () => {
    for (const panel of openedForPrint) panel.open = false;
    openedForPrint = [];
  });
}

// No celular o menu rola de lado: traz o link atual para dentro dele sem mexer na rolagem da página.
function keepInView(link) {
  const nav = link.parentElement;
  const { left, right, width } = link.getBoundingClientRect();
  const box = nav.getBoundingClientRect();
  if (left >= box.left && right <= box.right) return;
  const centered = nav.scrollLeft + (left - box.left) - (box.width - width) / 2;
  nav.scrollTo({ left: centered, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

// Menu cortado: marca os lados que ainda têm link escondido, e o CSS esmaece só esses lados.
export function setupNavOverflow(nav) {
  const sync = () => {
    const hidden = nav.scrollWidth - nav.clientWidth;
    nav.toggleAttribute('data-more-start', nav.scrollLeft > 1);
    nav.toggleAttribute('data-more-end', hidden - nav.scrollLeft > 1);
  };
  nav.addEventListener('scroll', sync, { passive: true });
  new ResizeObserver(sync).observe(nav);
  sync();
}

export function setupScrollSpy(links) {
  const linkFor = new Map(links.map((link) => [link.hash.slice(1), link]));
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const link of links) link.removeAttribute('aria-current');
        const current = linkFor.get(entry.target.id);
        if (!current) continue;
        current.setAttribute('aria-current', 'true');
        keepInView(current);
      }
    },
    { rootMargin: READING_BAND },
  );
  for (const id of linkFor.keys()) {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  }
}

export function setupProgress(bar) {
  let isScheduled = false;
  const update = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.setProperty('--progress', scrollable > 0 ? window.scrollY / scrollable : 0);
    isScheduled = false;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (isScheduled) return;
      isScheduled = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
  update();
}

// Publica a altura real de um elemento numa variável CSS e a mantém certa quando ele muda.
function exposeHeight(element, property, target = element) {
  const sync = () => target.style.setProperty(property, `${element.offsetHeight}px`);
  new ResizeObserver(sync).observe(element);
  sync();
}

// Blocos fixos ao rolar (.pin): param logo abaixo do topo e, se forem mais altos que a tela,
// só param quando o fim deles aparece. O CSS faz a conta com as duas alturas.
export function setupPins(topbar, pins) {
  exposeHeight(topbar, '--topbar-real', document.documentElement);
  for (const pin of pins) exposeHeight(pin, '--pin-height');
}

const clamp = (value, max) => Math.min(Math.max(value, 0), max);

// Viagem de lado: o CSS move a fila de painéis conforme a rolagem; aqui só se mede quanto ela anda.
// A seção ganha essa mesma distância de altura, então cada pixel rolado em pé anda um de lado.
export function setupRide(ride, topbar) {
  const viewport = ride.querySelector('.ride__window');
  const row = ride.querySelector('.ride__track');
  const travel = () => Math.max(0, row.offsetWidth - viewport.clientWidth);
  const sync = () => ride.style.setProperty('--ride-travel', `${travel()}px`);
  const observer = new ResizeObserver(sync);
  observer.observe(row);
  observer.observe(viewport);

  // Com o Tab, a página rola até o ponto em que o painel focado está no meio da janela.
  // O início e o fim da trilha são os mesmos do "contain" da linha do tempo no CSS.
  const followFocus = (panel) => {
    const distance = travel();
    if (!distance) return;
    const shift = clamp(
      panel.offsetLeft - (viewport.clientWidth - panel.offsetWidth) / 2,
      distance,
    );
    const offset = topbar.offsetHeight;
    const start = ride.getBoundingClientRect().top + window.scrollY - offset;
    const end = start + offset + ride.offsetHeight - window.innerHeight;
    window.scrollTo({ top: start + (end - start) * (shift / distance), behavior: 'instant' });
  };
  row.addEventListener('focusin', (event) => {
    const panel = event.target.closest('.ride__panel');
    // No quadro seguinte: a rolagem nativa do foco vem antes e não desfaz esta.
    if (panel) requestAnimationFrame(() => followFocus(panel));
  });
}
