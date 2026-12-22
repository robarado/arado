// Índices derivados dos dados, para nenhuma tela refazer a mesma busca.
import { GATES, MODES, SIZES, SKILLS, STATION_KIND, STATIONS } from './data.js';
import { el, segmentedControl } from './dom.js';

const indexById = (items) => new Map(items.map((item) => [item.id, item]));

export const stationsById = indexById(STATIONS);
export const gatesById = indexById(GATES);
export const modesById = indexById(MODES);
export const sizesById = indexById(SIZES);
export const skillsByStation = new Map(
  SKILLS.filter((skill) => skill.station).map((skill) => [skill.station, skill]),
);

export const modesStoppingAt = (stationId) =>
  MODES.filter((mode) => mode.route.includes(stationId));

// Pontos em que a rota para e espera você (a cancela automática não conta).
export const approvalsIn = (route) =>
  route.filter((stationId) => gatesById.get(stationId)?.isAutomatic === false).length;

export const lineColor = (modeId) => `var(--line-${modeId})`;

export function stationTitle(station) {
  const gate = gatesById.get(station.id);
  return gate ? `${station.label} ${gate.name}` : station.label;
}

export function paintLine(node, modeId) {
  node.style.setProperty('--line', lineColor(modeId));
  return node;
}

// Botões das linhas (início e mapa): cada um leva a cor da linha que escolhe.
export function lineSelector({ selectedId, onSelect }) {
  const control = segmentedControl({
    label: 'Escolha uma linha',
    options: MODES,
    selectedId,
    className: 'segments--lines',
    onSelect,
  });
  for (const button of control.element.children) paintLine(button, button.dataset.id);
  return control;
}

// Lista de paradas de uma rota; usada no mapa, no simulador e na trilha deste site.
export function renderStops(route, modeId) {
  const stops = route.map((stationId) => {
    const station = stationsById.get(stationId);
    const isGate = station.kind === STATION_KIND.GATE;
    return el('li', { class: `stop stop--${station.kind}`, dataset: { station: stationId } }, [
      el('span', { class: 'stop__marker', 'aria-hidden': 'true' }),
      el('span', { class: 'stop__label', text: stationTitle(station) }),
      isGate ? el('span', { class: 'stop__note', text: gatesById.get(stationId).approver }) : null,
    ]);
  });
  return paintLine(el('ol', { class: 'stops', 'aria-label': 'Paradas da rota' }, stops), modeId);
}
