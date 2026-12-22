// Temas (regras, segurança): frase-guia, pontos e, quando houver, um trecho para copiar.
// Segurança vem em abas num trilho; as regras vêm numa pilha em que cada cartão cobre o anterior.
import { RULES, SECURITY } from './data.js';
import { codeBlock, el, moreDetails, segmentedControl, textList } from './dom.js';
import { ruleArt } from './rule-art.js';

const topicLead = (topic) => el('p', { class: 'rule__lead', text: topic.lead });

const topicPoints = (topic) => [
  textList(topic.points, 'ticks'),
  topic.code ? codeBlock(topic.code) : null,
];

export function renderSecurity(container) {
  const panel = el('div', { class: 'rules__panel', 'aria-live': 'polite' });
  const show = (topicId) => {
    const topic = SECURITY.find((item) => item.id === topicId);
    panel.replaceChildren(el('div', { class: 'rule' }, [topicLead(topic), ...topicPoints(topic)]));
  };
  const tabs = segmentedControl({
    label: 'Onde a segurança entra',
    options: SECURITY,
    selectedId: SECURITY[0].id,
    onSelect: show,
    className: 'segments--rail',
  });
  container.replaceChildren(tabs.element, panel);
  show(SECURITY[0].id);
}

// À vista: desenho, nome e frase-guia. Os pontos e o trecho ficam no "Ver completo".
function stackCard(topic, index) {
  const card = el('li', { class: 'rule rule--card stack__card pin' }, [
    el('div', { class: 'rule__art' }, [ruleArt(topic.id)]),
    el('div', { class: 'rule__text' }, [
      el('h3', { class: 'rule__title', text: topic.label }),
      topicLead(topic),
      moreDetails('Ver completo', topicPoints(topic), { topic: topic.label }),
    ]),
  ]);
  card.style.setProperty('--i', index);
  return card;
}

export function renderRules(container) {
  const stack = el('ol', { class: 'stack' }, RULES.map(stackCard));
  stack.style.setProperty('--n', RULES.length);
  container.replaceChildren(stack);
}
