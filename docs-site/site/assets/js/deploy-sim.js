// Simulador do deploy.sh: escolha um cenário e veja cada passo e o que o script decide.
import { DEPLOY_SCENARIOS, DEPLOY_STEPS } from './data.js';
import { planDeploy, STEP_STATUS } from './deploy-plan.js';
import { el, prefersReducedMotion, segmentedControl, wait } from './dom.js';

const STEP_DELAY_MS = 480;

const STATUS_TEXT = {
  [STEP_STATUS.OK]: 'feito',
  [STEP_STATUS.SKIPPED]: 'pulado',
  [STEP_STATUS.FAILED]: 'falhou',
  [STEP_STATUS.RECOVERY]: 'recuperação',
  pending: 'não rodou',
};

function stepItem(step) {
  return el('li', { class: 'deploy-step', dataset: { step: step.id } }, [
    el('span', { class: 'deploy-step__marker', 'aria-hidden': 'true' }),
    el('span', { class: 'deploy-step__label', text: step.label }),
    el('span', { class: 'deploy-step__status' }),
  ]);
}

function setStatus(item, status) {
  item.dataset.status = status;
  item.querySelector('.deploy-step__status').textContent = STATUS_TEXT[status];
}

function consoleLine(text, tone) {
  return el('li', { class: `console__line${tone ? ` console__line--${tone}` : ''}`, text });
}

export function renderDeploySimulator(container) {
  const state = { scenarioId: DEPLOY_SCENARIOS[0].id, runId: 0 };
  const stepsList = el('ol', { class: 'deploy-steps' });
  const consoleList = el('ol', { class: 'console__lines', 'aria-label': 'Saída do script' });
  const outcome = el('p', { class: 'deploy__outcome', 'aria-live': 'polite' });
  const run = el('button', { type: 'button', class: 'button', text: 'Rodar o deploy' });

  const scenario = () => DEPLOY_SCENARIOS.find((item) => item.id === state.scenarioId);

  function reset() {
    state.runId++;
    stepsList.replaceChildren(...DEPLOY_STEPS.map(stepItem));
    consoleList.replaceChildren(consoleLine(`$ ./deploy.sh ${scenario().tag}`, 'command'));
    outcome.textContent = '';
    delete outcome.dataset.tone;
  }

  async function play() {
    reset();
    const runId = state.runId;
    const plan = planDeploy(scenario());
    const delay = prefersReducedMotion() ? 0 : STEP_DELAY_MS;
    run.disabled = true;
    for (const step of plan.steps) {
      await wait(delay);
      if (runId !== state.runId) return;
      const item =
        stepsList.querySelector(`[data-step="${step.id}"]`) ??
        stepsList.appendChild(stepItem(step));
      setStatus(item, step.status);
      consoleList.append(consoleLine(step.log, step.status));
    }
    for (const item of stepsList.querySelectorAll('.deploy-step:not([data-status])'))
      setStatus(item, 'pending');
    outcome.dataset.tone = plan.outcome.tone;
    outcome.textContent = plan.outcome.text;
    run.disabled = false;
  }

  const scenarios = segmentedControl({
    label: 'Escolha um cenário',
    options: DEPLOY_SCENARIOS,
    selectedId: state.scenarioId,
    onSelect: (scenarioId) => {
      state.scenarioId = scenarioId;
      run.disabled = false;
      reset();
    },
  });
  run.addEventListener('click', play);

  container.replaceChildren(
    el('div', { class: 'deploy__toolbar' }, [scenarios.element, run]),
    el('div', { class: 'deploy__body' }, [
      stepsList,
      el('div', { class: 'console' }, [
        el('p', { class: 'console__title', text: 'Terminal simulado' }),
        consoleList,
      ]),
    ]),
    outcome,
  );
  reset();
}
