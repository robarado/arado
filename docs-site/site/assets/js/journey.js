// Como funciona: a viagem da linha Novo em painéis que passam de lado (ou se cobrem, no celular).
// Cada painel mostra o que as estações do trecho entregam e as cancelas que você pode abrir.
import { hasArtifact, renderArtifact } from './artifacts.js';
import { gatesById, renderStops, stationsById, stationTitle } from './catalog.js';
import { JOURNEY, MODES } from './data.js';
import { el, moreDetails } from './dom.js';
import { gateControl } from './gates.js';
import { stationContent } from './station-dialog.js';

const LINE = MODES[0].id;
const NUMBER_DIGITS = 2;

function stationMedia(stationId) {
  const gate = gatesById.get(stationId);
  if (gate) return gateControl(gate);
  return hasArtifact(stationId) ? renderArtifact(stationId) : null;
}

function stationNote(stationId) {
  const station = stationsById.get(stationId);
  const { kicker, body } = stationContent(station);
  return el('div', { class: 'panel__note' }, [
    el('h4', {}, [stationTitle(station), el('span', { class: 'panel__kicker', text: kicker })]),
    body,
  ]);
}

function journeyPanel(step, index) {
  const titleId = `panel-${step.id}`;
  const panel = el('li', { class: 'ride__panel pin', 'aria-labelledby': titleId }, [
    el('div', { class: 'panel__text' }, [
      el('span', {
        class: 'panel__number',
        'aria-hidden': 'true',
        text: String(index + 1).padStart(NUMBER_DIGITS, '0'),
      }),
      el('h3', { class: 'panel__title', id: titleId, text: step.title }),
      el('p', { class: 'panel__lead', text: step.text }),
      renderStops(step.stations, LINE),
      moreDetails('Ver completo', step.stations.map(stationNote), { topic: step.title }),
    ]),
    el('div', { class: 'panel__media' }, step.stations.map(stationMedia)),
  ]);
  panel.style.setProperty('--i', index);
  return panel;
}

export function renderJourney(container) {
  // A janela do trem: o trem fica parado e a fila de painéis passa por ele (ver setupRide).
  container.replaceChildren(
    el('div', { class: 'ride__window' }, [
      el('span', { class: 'ride__train', 'aria-hidden': 'true' }),
      el('ol', { class: 'ride__track' }, JOURNEY.map(journeyPanel)),
    ]),
  );
}
