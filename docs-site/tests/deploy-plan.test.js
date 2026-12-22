import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { DEPLOY_SCENARIOS, DEPLOY_STEPS } from '../site/assets/js/data.js';
import { fillTemplate, planDeploy, STEP_STATUS } from '../site/assets/js/deploy-plan.js';

const scenario = (id) => DEPLOY_SCENARIOS.find((candidate) => candidate.id === id);
const statuses = (plan) => plan.steps.map((step) => step.status);

describe('planDeploy', () => {
  test('caminho feliz passa por todos os passos e fica no ar', () => {
    const plan = planDeploy(scenario('ok'));
    assert.equal(plan.steps.length, DEPLOY_STEPS.length);
    assert.ok(statuses(plan).every((status) => status === STEP_STATUS.OK));
    assert.equal(plan.outcome.id, 'deployed');
  });

  test('health check falhando volta para a versão anterior', () => {
    const plan = planDeploy(scenario('health'));
    assert.deepEqual(statuses(plan).slice(-2), [STEP_STATUS.FAILED, STEP_STATUS.RECOVERY]);
    assert.match(plan.steps.at(-1).log, /voltando para v1\.3\.2/);
    assert.equal(plan.outcome.id, 'rolledBack');
  });

  test('primeira publicação pula o backup e para o app ao falhar', () => {
    const plan = planDeploy(scenario('first'));
    assert.equal(plan.steps.find((step) => step.id === 'backup').status, STEP_STATUS.SKIPPED);
    assert.match(plan.steps.at(-1).log, /app parado/);
    assert.equal(plan.outcome.id, 'stopped');
  });

  test('tag inválida para antes de mexer no servidor', () => {
    const plan = planDeploy(scenario('badtag'));
    assert.deepEqual(statuses(plan), [STEP_STATUS.FAILED]);
    assert.equal(plan.outcome.id, 'blocked');
  });
});

describe('fillTemplate', () => {
  test('troca chaves conhecidas e apaga as ausentes', () => {
    assert.equal(fillTemplate('{tag} e {nada}', { tag: 'v1' }), 'v1 e ');
  });
});
