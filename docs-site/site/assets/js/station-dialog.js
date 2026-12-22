// Ficha lateral de uma estação: skill, cancela ou parada comum.
import {
  gatesById,
  modesStoppingAt,
  paintLine,
  skillsByStation,
  stationsById,
  stationTitle,
} from './catalog.js';
import { el, textList } from './dom.js';
import { drawer } from './drawer.js';

const fact = (term, description) => [el('dt', { text: term }), el('dd', {}, [description])];

// Também usada no quadro de skills e na viagem.
export function renderSkillDetail(skill) {
  return el('div', { class: 'skill-detail' }, [
    el('p', { class: 'skill-detail__summary', text: skill.summary }),
    el('div', { class: 'skill-detail__columns' }, [
      el('div', {}, [el('h4', { text: 'Faz' }), textList(skill.does, 'ticks')]),
      el('div', {}, [el('h4', { text: 'Não faz' }), textList(skill.doesNot, 'crosses')]),
    ]),
    el('dl', { class: 'facts' }, [
      ...fact('Entrega', skill.output),
      ...fact(
        'Arquivos',
        el(
          'span',
          { class: 'files' },
          skill.files.map((file) => el('code', { text: file })),
        ),
      ),
    ]),
  ]);
}

function gateContent(gate) {
  return {
    kicker: gate.isAutomatic ? 'Cancela automática' : 'Cancela: você decide',
    body: el('dl', { class: 'facts' }, [
      ...fact('Quando', gate.when),
      ...fact('Quem libera', gate.approver),
      ...fact('O que você vê', gate.youSee),
    ]),
  };
}

// Ficha de qualquer estação; a viagem usa o mesmo conteúdo no "Ver completo" de cada painel.
export function stationContent(station) {
  const skill = skillsByStation.get(station.id);
  if (skill) return { kicker: `${skill.role} · v${skill.version}`, body: renderSkillDetail(skill) };
  const gate = gatesById.get(station.id);
  if (gate) return gateContent(gate);
  return { kicker: 'Estação', body: el('p', { text: station.detail }) };
}

function linesBadges(stationId) {
  const badges = modesStoppingAt(stationId).map((mode) =>
    paintLine(el('li', { class: 'line-badge', text: mode.label }), mode.id),
  );
  return el('div', { class: 'drawer__lines' }, [
    el('h4', { text: 'Linhas que param aqui' }),
    el('ul', { class: 'line-badges' }, badges),
  ]);
}

export function createStationDialog() {
  const open = drawer();
  return function openStation(stationId) {
    const station = stationsById.get(stationId);
    const content = stationContent(station);
    open({
      kicker: content.kicker,
      title: stationTitle(station),
      body: [content.body, linesBadges(stationId)],
    });
  };
}
