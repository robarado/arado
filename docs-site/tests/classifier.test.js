import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { classifyRequest, normalize } from '../site/assets/js/classifier.js';
import { DEPLOY_TAIL, REQUEST_EXAMPLES } from '../site/assets/js/data.js';

const cases = [
  { text: 'Tenho uma ideia: sistema de agendamento para barbearia', mode: 'novo', size: 'grande' },
  { text: 'Corrige o bug do login no celular', mode: 'manutencao', size: 'pequeno' },
  { text: 'Redesenhe o site da clínica e já publique', mode: 'redesign', size: 'medio' },
  { text: 'Tá seguro pra publicar?', mode: 'qa', size: 'pequeno' },
  { text: 'Sobe pra VPS', mode: 'deploy', size: 'pequeno' },
  { text: 'Cria um logo para a padaria', mode: 'marca', size: 'pequeno' },
  { text: 'Quero uma página de contato nova', mode: 'novo', size: 'medio' },
];

describe('classifyRequest', () => {
  for (const { text, mode, size } of cases) {
    test(`"${text}" vira ${mode} (${size})`, () => {
      const result = classifyRequest(text);
      assert.equal(result.mode.id, mode);
      assert.equal(result.size, size);
    });
  }

  test('sem pista devolve null para o dev-fluxo perguntar', () => {
    assert.equal(classifyRequest('bom dia, tudo certo?'), null);
  });

  test('manutenção com pedido de publicar segue até a produção', () => {
    const result = classifyRequest('corrige o bug e sobe pra vps');
    assert.equal(result.mode.id, 'manutencao');
    assert.equal(result.chainedDeploy, true);
    assert.deepEqual(result.route.slice(-DEPLOY_TAIL.length), DEPLOY_TAIL);
  });

  test('trabalho com mais pistas de publicar continua na linha do trabalho', () => {
    const result = classifyRequest('redesenha meu site e publica na vps');
    assert.equal(result.mode.id, 'redesign');
    assert.deepEqual(result.route.slice(-DEPLOY_TAIL.length), DEPLOY_TAIL);
  });

  test('pergunta de QA sobre publicar não vira deploy encadeado', () => {
    assert.equal(classifyRequest('pode publicar?').chainedDeploy, false);
  });

  test('todos os exemplos da página são classificados', () => {
    for (const example of REQUEST_EXAMPLES)
      assert.notEqual(classifyRequest(example), null, example);
  });
});

describe('normalize', () => {
  test('tira acento, pontuação e caixa', () => {
    assert.equal(normalize('Tá Seguro?!'), ' ta seguro ');
  });
});
