// Começar em 3 passos: o agente escolhido troca só o comando de instalação.
import { INSTALL_TARGETS, QUICKSTART_STEPS } from './data.js';
import { codeBlock, el, segmentedControl } from './dom.js';

function stepItem(step, index) {
  const code = codeBlock(step.code ?? '');
  const note = el('p', { class: 'step__note' });
  const item = el('li', { class: 'step' }, [
    el('span', {
      class: 'step__number',
      'aria-hidden': 'true',
      text: String(index + 1).padStart(2, '0'),
    }),
    el('div', { class: 'step__text' }, [
      el('h3', { class: 'step__title', text: step.title }),
      el('p', { text: step.text }),
      note,
    ]),
    code,
  ]);
  const setCode = (text, noteText = '') => {
    code.querySelector('code').textContent = text;
    note.textContent = noteText;
  };
  return { item, setCode };
}

export function renderQuickstart(container) {
  const steps = QUICKSTART_STEPS.map(stepItem);
  const installStep = steps[QUICKSTART_STEPS.findIndex((step) => step.dependsOnTarget)];

  const showTarget = (targetId) => {
    const target = INSTALL_TARGETS.find((item) => item.id === targetId);
    installStep.setCode(target.install, target.note);
  };

  const tabs = segmentedControl({
    label: 'Qual agente você usa',
    options: INSTALL_TARGETS,
    selectedId: INSTALL_TARGETS[0].id,
    onSelect: showTarget,
  });
  container.replaceChildren(
    tabs.element,
    el(
      'ol',
      { class: 'steps' },
      steps.map((step) => step.item),
    ),
  );
  showTarget(INSTALL_TARGETS[0].id);
}
