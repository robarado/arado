// Início: a demonstração que roda sozinha. Um pedido entra no chat e cada estação da linha entrega
// a sua peça, até o site no ar; depois passa para a próxima linha. Para com o botão, fora da tela
// e com movimento reduzido (nesse caso mostra o fim da viagem, parado).
import { hasArtifact, renderArtifact, windowFrame } from './artifacts.js';
import {
  gatesById,
  lineSelector,
  modesById,
  paintLine,
  renderStops,
  stationsById,
  stationTitle,
} from './catalog.js';
import { classifyRequest } from './classifier.js';
import { MODES, REQUEST_EXAMPLES } from './data.js';
import { el, prefersReducedMotion, wait } from './dom.js';
import { gatePill } from './gates.js';

const STEP_MS = 1500;
const GATE_WAIT_MS = 1100;
const NEXT_LINE_MS = 2600;
const FEED_LIMIT = 4;

// Um pedido de exemplo por linha; a linha e a rota vêm do próprio classificador.
const demos = new Map(
  REQUEST_EXAMPLES.map((request) => {
    const result = classifyRequest(request);
    return [result.mode.id, { request, route: result.route }];
  }),
);

const nextModeId = (modeId) => {
  const index = MODES.findIndex((mode) => mode.id === modeId);
  return MODES[(index + 1) % MODES.length].id;
};

// Relógio que pode ser segurado por mais de um motivo ao mesmo tempo (botão, fora da tela).
function createClock() {
  const holds = new Set();
  let resume = null;
  return {
    hold: (reason) => holds.add(reason),
    release(reason) {
      holds.delete(reason);
      if (holds.size > 0 || !resume) return;
      const next = resume;
      resume = null;
      next();
    },
    async wait(milliseconds) {
      await wait(milliseconds);
      while (holds.size > 0) {
        await new Promise((resolve) => {
          resume = resolve;
        });
      }
    },
  };
}

function stepMedia(stationId, request) {
  const gate = gatesById.get(stationId);
  if (gate) return gatePill(gate);
  const element = hasArtifact(stationId) ? renderArtifact(stationId, { request }) : null;
  return { element, open: () => {} };
}

export function renderHeroPlayer(container) {
  const feed = el('ol', { class: 'feed', 'aria-hidden': 'true' });
  const rail = el('div', { class: 'player__rail' });
  const status = el('p', { class: 'visually-hidden', 'aria-live': 'polite' });
  const toggle = el('button', {
    type: 'button',
    class: 'player__toggle',
    'aria-pressed': 'false',
    'aria-label': 'Pausar a demonstração',
    text: 'Pausar',
  });
  const clock = createClock();
  const state = { runId: 0 };
  const lines = lineSelector({ selectedId: MODES[0].id, onSelect: (modeId) => play(modeId) });

  function addStep(stationId, request, index) {
    const media = stepMedia(stationId, request);
    feed.append(
      el('li', { class: `feed__item feed__item--${stationId}` }, [
        el('p', { class: 'feed__label', text: stationTitle(stationsById.get(stationId)) }),
        media.element,
      ]),
    );
    while (feed.children.length > FEED_LIMIT) feed.firstElementChild.remove();
    [...rail.querySelectorAll('.stop')].forEach((stop, stopIndex) => {
      stop.classList.toggle('is-passed', stopIndex < index);
      stop.classList.toggle('is-current', stopIndex === index);
    });
    return media;
  }

  function showFinal({ request, route }) {
    route.forEach((stationId, index) => {
      addStep(stationId, request, index).open();
    });
  }

  async function play(modeId) {
    const runId = ++state.runId;
    const isCancelled = () => runId !== state.runId;
    const demo = demos.get(modeId);
    feed.replaceChildren();
    rail.replaceChildren(renderStops(demo.route, modeId));
    paintLine(container, modeId);
    status.textContent = `Demonstração da linha ${modesById.get(modeId).label}: ${demo.route.length} paradas.`;
    if (prefersReducedMotion()) return showFinal(demo);

    for (const [index, stationId] of demo.route.entries()) {
      const media = addStep(stationId, demo.request, index);
      if (gatesById.has(stationId)) {
        await clock.wait(GATE_WAIT_MS);
        if (isCancelled()) return;
        media.open();
      }
      await clock.wait(STEP_MS);
      if (isCancelled()) return;
    }
    await clock.wait(NEXT_LINE_MS);
    if (!isCancelled()) lines.select(nextModeId(modeId));
  }

  toggle.addEventListener('click', () => {
    const isPaused = toggle.getAttribute('aria-pressed') !== 'true';
    // Botão de alternar: o rótulo não muda; o estado "pausado" é o aria-pressed (e o visual pressionado).
    toggle.setAttribute('aria-pressed', String(isPaused));
    if (isPaused) clock.hold('button');
    else clock.release('button');
  });
  toggle.hidden = prefersReducedMotion();

  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) clock.release('offscreen');
    else clock.hold('offscreen');
  }).observe(container);

  container.replaceChildren(
    windowFrame('chat com o agente', [feed], 'agent'),
    rail,
    el('div', { class: 'player__controls' }, [lines.element, toggle]),
    status,
  );
  play(MODES[0].id);
}
