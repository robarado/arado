// Mapa de metrô interativo: linhas = modos, estações = skills, losangos = cancelas.
import {
  gatesById,
  lineSelector,
  paintLine,
  renderStops,
  stationsById,
  stationTitle,
} from './catalog.js';
import { BYPASS_ROW, MODES, STATION_KIND, STATIONS } from './data.js';
import { el, prefersReducedMotion, svg, wait, whenVisible } from './dom.js';
import { LAYOUTS, mapSize, project, roundedPath, routeConnectors } from './geometry.js';

const VERTICAL_QUERY = '(max-width: 1023px)';
const TRAIN_SPEED_PX_PER_MS = 0.32;
const GATE_PAUSE_MS = 750;
const DRAW_DURATION_MS = 480;
const DRAW_STAGGER_MS = 90;
const LABEL_OFFSET = { above: -22, below: 32 };
const VERTICAL_LABEL = { gap: 30, width: 200, baseline: 4, leaderGap: 8 };
const GATE_HALF_SIZE = 15;

const MARKERS = {
  [STATION_KIND.ENTRY]: () => svg('circle', { class: 'station__shape', r: 7 }),
  [STATION_KIND.SKILL]: () => svg('circle', { class: 'station__shape', r: 10 }),
  [STATION_KIND.WORK]: () =>
    svg('rect', { class: 'station__shape', x: -9, y: -9, width: 18, height: 18, rx: 4 }),
  [STATION_KIND.END]: () =>
    svg('g', {}, [
      svg('circle', { class: 'station__shape', r: 12 }),
      svg('circle', { class: 'station__core', r: 5 }),
    ]),
  [STATION_KIND.GATE]: (station) =>
    svg('g', {}, [
      svg('polygon', {
        class: 'station__shape',
        points: `0 ${-GATE_HALF_SIZE} ${GATE_HALF_SIZE} 0 0 ${GATE_HALF_SIZE} ${-GATE_HALF_SIZE} 0`,
      }),
      svg('text', { class: 'station__code', y: 4, text: station.label }),
    ]),
};

const currentLayout = () =>
  window.matchMedia(VERTICAL_QUERY).matches ? LAYOUTS.vertical : LAYOUTS.horizontal;

const labelColumnX = (layout) => layout.padding + BYPASS_ROW * layout.rowSize + VERTICAL_LABEL.gap;

// No mapa deitado o losango já mostra "G1"; o rótulo mostra só o nome da cancela.
function horizontalLabel(station) {
  const text = gatesById.get(station.id)?.name ?? station.label;
  return svg('text', { class: 'station__label', y: LABEL_OFFSET[station.labelSide], text });
}

// No mapa em pé os rótulos ficam numa coluna à direita, ligados por uma guia.
function verticalLabel(station, layout) {
  const offsetX = labelColumnX(layout) - project(station, layout).x;
  return svg('g', {}, [
    svg('line', {
      class: 'station__leader',
      x1: GATE_HALF_SIZE,
      y1: 0,
      x2: offsetX - VERTICAL_LABEL.leaderGap,
      y2: 0,
    }),
    svg('text', {
      class: 'station__label station__label--start',
      x: offsetX,
      y: VERTICAL_LABEL.baseline,
      text: stationTitle(station),
    }),
  ]);
}

function drawStation(station, layout, onOpen) {
  const { x, y } = project(station, layout);
  const open = () => onOpen(station.id);
  const label = layout.isVertical ? verticalLabel(station, layout) : horizontalLabel(station);
  return svg(
    'g',
    {
      class: `station station--${station.kind}`,
      transform: `translate(${x} ${y})`,
      tabindex: 0,
      role: 'button',
      'aria-label': `Abrir ficha: ${stationTitle(station)}`,
      dataset: { station: station.id },
      on: {
        click: open,
        keydown: (event) => {
          if (event.key !== 'Enter' && event.key !== ' ') return;
          event.preventDefault();
          open();
        },
      },
    },
    [MARKERS[station.kind](station), label],
  );
}

function drawLine(mode, layout) {
  const segments = routeConnectors(mode.route, stationsById, STATIONS).map(({ to, points }) =>
    svg('path', {
      class: 'line__segment',
      d: roundedPath(
        points.map((point) => project(point, layout)),
        layout.cornerRadius,
      ),
      dataset: { to: to.id },
    }),
  );
  return paintLine(svg('g', { class: 'line', dataset: { mode: mode.id } }, segments), mode.id);
}

function drawMap(layout, onOpen) {
  const size = mapSize(STATIONS, layout);
  const width = layout.isVertical ? labelColumnX(layout) + VERTICAL_LABEL.width : size.width;
  const train = svg('g', { class: 'train', 'aria-hidden': 'true' }, [
    svg('circle', { class: 'train__halo', r: 13 }),
    svg('circle', { class: 'train__body', r: 6 }),
  ]);
  const map = svg(
    'svg',
    {
      class: `metro__svg${layout.isVertical ? ' metro__svg--vertical' : ''}`,
      viewBox: `0 0 ${width} ${size.height}`,
      role: 'group',
      'aria-label': 'Mapa do Arado. Cada estação abre uma ficha.',
    },
    [
      svg(
        'g',
        { class: 'metro__lines' },
        MODES.map((mode) => drawLine(mode, layout)),
      ),
      svg(
        'g',
        { class: 'metro__stations' },
        STATIONS.map((station) => drawStation(station, layout, onOpen)),
      ),
      train,
    ],
  );
  return { map, train };
}

function drawIn(segments) {
  segments.forEach((segment, index) => {
    const length = segment.getTotalLength();
    segment.style.setProperty('stroke-dasharray', String(length));
    segment.animate([{ strokeDashoffset: length }, { strokeDashoffset: 0 }], {
      duration: DRAW_DURATION_MS,
      delay: index * DRAW_STAGGER_MS,
      easing: 'ease-out',
      fill: 'backwards',
    });
  });
}

function moveAlong(segment, train, isCancelled) {
  const length = segment.getTotalLength();
  const duration = length / TRAIN_SPEED_PX_PER_MS;
  return new Promise((resolve) => {
    const startedAt = performance.now();
    function frame(now) {
      if (isCancelled()) return resolve();
      const progress = Math.min((now - startedAt) / duration, 1);
      const point = segment.getPointAtLength(length * progress);
      train.setAttribute('transform', `translate(${point.x} ${point.y})`);
      if (progress < 1) requestAnimationFrame(frame);
      else resolve();
    }
    requestAnimationFrame(frame);
  });
}

export function renderMetroMap(container, { onOpenStation }) {
  const stage = el('div', { class: 'metro__stage' });
  const caption = el('p', { class: 'metro__caption', 'aria-live': 'polite' });
  const stopsSlot = el('div', { class: 'metro__stops' });
  const replay = el('button', {
    type: 'button',
    class: 'button button--quiet',
    text: 'Ver o trem de novo',
  });
  // `seen`: o trem só anda depois que o mapa apareceu na tela uma vez.
  const state = { modeId: MODES[0].id, runId: 0, drawing: null, seen: false };

  const control = lineSelector({
    selectedId: state.modeId,
    onSelect: (modeId) => showMode(modeId),
  });

  const activeMode = () => MODES.find((mode) => mode.id === state.modeId);
  const stationNode = (stationId) =>
    state.drawing.map.querySelector(`[data-station="${stationId}"]`);

  function highlight(mode) {
    const { map } = state.drawing;
    for (const line of map.querySelectorAll('.line')) {
      const isActive = line.dataset.mode === mode.id;
      line.classList.toggle('is-active', isActive);
      if (isActive) line.parentNode.append(line);
    }
    for (const station of map.querySelectorAll('.station')) {
      station.classList.toggle('is-off', !mode.route.includes(station.dataset.station));
      station.classList.remove('is-waiting', 'is-open');
    }
    paintLine(map, mode.id);
  }

  function markStop(stationId) {
    for (const stop of stopsSlot.querySelectorAll('.stop')) {
      stop.classList.toggle('is-current', stop.dataset.station === stationId);
    }
  }

  async function pauseAtGate(stationId) {
    const gate = stationNode(stationId);
    const approver = gatesById.get(stationId).approver.toLowerCase();
    gate.classList.add('is-waiting');
    caption.textContent = `Cancela ${stationTitle(stationsById.get(stationId))}: quem libera é ${approver}.`;
    await wait(GATE_PAUSE_MS);
    gate.classList.replace('is-waiting', 'is-open');
  }

  async function runTrain(mode) {
    const runId = state.runId;
    const isCancelled = () => runId !== state.runId;
    const { map, train } = state.drawing;
    const segments = [...map.querySelectorAll('.line.is-active .line__segment')];
    train.classList.add('is-running');
    markStop(mode.route[0]);
    for (const segment of segments) {
      await moveAlong(segment, train, isCancelled);
      if (isCancelled()) return;
      const stationId = segment.dataset.to;
      markStop(stationId);
      if (gatesById.has(stationId)) await pauseAtGate(stationId);
      if (isCancelled()) return;
    }
    caption.textContent = mode.summary;
    train.classList.remove('is-running');
  }

  function showMode(modeId, animate = state.seen) {
    state.modeId = modeId;
    state.runId++;
    const mode = activeMode();
    caption.textContent = mode.summary;
    stopsSlot.replaceChildren(renderStops(mode.route, mode.id));
    highlight(mode);
    state.drawing.train.classList.remove('is-running');
    if (!animate || prefersReducedMotion()) return;
    drawIn([...state.drawing.map.querySelectorAll('.line.is-active .line__segment')]);
    runTrain(mode);
  }

  function renderLayout(animate) {
    state.drawing = drawMap(currentLayout(), onOpenStation);
    stage.replaceChildren(state.drawing.map);
    showMode(state.modeId, animate);
  }

  replay.addEventListener('click', () => showMode(state.modeId));
  window.matchMedia(VERTICAL_QUERY).addEventListener('change', () => renderLayout(false));

  container.replaceChildren(
    el('div', { class: 'metro__toolbar' }, [control.element, replay]),
    el('div', { class: 'metro__body' }, [
      stage,
      el('div', { class: 'metro__aside' }, [caption, stopsSlot]),
    ]),
  );
  renderLayout(false);
  whenVisible(stage, () => {
    state.seen = true;
    showMode(state.modeId);
  });
  // O simulador escolhe a linha por aqui: o botão da linha acende junto.
  return { select: control.select };
}
