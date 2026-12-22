// Reproduz a ordem e as decisões do deploy.sh da skill dev-deploy-vps, sem servidor.
import { DEPLOY_MESSAGES, DEPLOY_OUTCOMES, DEPLOY_STEPS } from './data.js';

export const STEP_STATUS = Object.freeze({
  OK: 'ok',
  SKIPPED: 'skipped',
  FAILED: 'failed',
  RECOVERY: 'recovery',
});

// Mesma regra do script: letras, números, ponto, sublinhado e hífen.
const VALID_TAG = /^[A-Za-z0-9._-]+$/;
// A partir deste passo o servidor já mudou e uma falha precisa de recuperação.
const FIRST_CHANGING_STEP = 'env';

export function fillTemplate(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '');
}

function resolveFailure(scenario) {
  return VALID_TAG.test(scenario.tag) ? scenario.failAt : 'tag';
}

function stepLog(step, scenario, values) {
  const hasPrevious = Boolean(scenario.previous);
  if (step.id === 'prev' && !hasPrevious) return DEPLOY_MESSAGES.firstDeploy;
  if (step.id === 'backup' && !hasPrevious) return DEPLOY_MESSAGES.backupSkipped;
  return fillTemplate(step.log, values);
}

function stepStatus(step, scenario) {
  return step.id === 'backup' && !scenario.previous ? STEP_STATUS.SKIPPED : STEP_STATUS.OK;
}

function recoveryStep(scenario, values) {
  const hasPrevious = Boolean(scenario.previous);
  return {
    id: 'recovery',
    label: hasPrevious ? 'Volta para a versão anterior' : 'Para o app',
    status: STEP_STATUS.RECOVERY,
    log: fillTemplate(
      hasPrevious ? DEPLOY_MESSAGES.rollback : DEPLOY_MESSAGES.firstFailure,
      values,
    ),
  };
}

function outcomeFor(outcomeId, values) {
  const outcome = DEPLOY_OUTCOMES[outcomeId];
  return { id: outcomeId, tone: outcome.tone, text: fillTemplate(outcome.text, values) };
}

function failedRun(steps, failedStep, scenario, values) {
  const failed = {
    ...failedStep,
    status: STEP_STATUS.FAILED,
    log: DEPLOY_MESSAGES.failures[failedStep.id],
  };
  const changedServer = steps.some((step) => step.id === FIRST_CHANGING_STEP);
  if (!changedServer) return { steps: [...steps, failed], outcome: outcomeFor('blocked', values) };

  const outcomeId = scenario.previous ? 'rolledBack' : 'stopped';
  return {
    steps: [...steps, failed, recoveryStep(scenario, values)],
    outcome: outcomeFor(outcomeId, values),
  };
}

export function planDeploy(scenario) {
  const values = { tag: scenario.tag, prev: scenario.previous ?? '' };
  const failAt = resolveFailure(scenario);
  const steps = [];

  for (const step of DEPLOY_STEPS) {
    if (step.id === failAt) return failedRun(steps, step, scenario, values);
    steps.push({
      ...step,
      status: stepStatus(step, scenario),
      log: stepLog(step, scenario, values),
    });
  }
  return { steps, outcome: outcomeFor('deployed', values) };
}
