// Organograma da equipe multiagente: o tipo de tarefa acende só quem trabalha nela.
import { TEAM_NODES, TEAM_ROUTES } from './data.js';
import { el, segmentedControl } from './dom.js';

const TIERS = [
  { id: 'top', label: 'Coordenação' },
  { id: 'mid', label: 'Time' },
  { id: 'n1', label: 'Nível 1' },
  { id: 'n2', label: 'Nível 2' },
  { id: 'n3', label: 'Nível 3' },
];

function nodeCard(node) {
  return el('li', { class: 'team__node', dataset: { node: node.id } }, [
    el('span', { class: 'team__name', text: node.label }),
    el('span', { class: 'team__note', text: node.note }),
  ]);
}

function tierRow(tier) {
  const nodes = TEAM_NODES.filter((node) => node.tier === tier.id);
  return el('li', { class: 'team__tier' }, [
    el('span', { class: 'team__tier-label', text: tier.label }),
    el('ul', { class: 'team__nodes' }, nodes.map(nodeCard)),
  ]);
}

export function renderTeam(container) {
  const chart = el('ol', { class: 'team' }, TIERS.map(tierRow));
  const example = el('p', { class: 'team__example', 'aria-live': 'polite' });

  function showRoute(routeId) {
    const route = TEAM_ROUTES.find((item) => item.id === routeId);
    example.textContent = `${route.example}. Trabalham ${route.nodes.length} papéis.`;
    for (const node of chart.querySelectorAll('.team__node')) {
      node.classList.toggle('is-on', route.nodes.includes(node.dataset.node));
    }
  }

  const routes = segmentedControl({
    label: 'Tipo de tarefa',
    options: TEAM_ROUTES,
    selectedId: TEAM_ROUTES[1].id,
    onSelect: showRoute,
  });
  container.replaceChildren(routes.element, example, chart);
  showRoute(TEAM_ROUTES[1].id);
}
