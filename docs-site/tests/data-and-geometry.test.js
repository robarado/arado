import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, test } from 'node:test';
import { classifyRequest } from '../site/assets/js/classifier.js';
import {
  ACCEPTANCE_PASS_MARK,
  ACCEPTANCE_TESTS,
  GATES,
  INSTALL_TARGETS,
  JOURNEY,
  MODE_PRIORITY,
  MODES,
  QUICKSTART_STEPS,
  REQUEST_EXAMPLES,
  SECURITY,
  SKILLS,
  STATION_KIND,
  STATIONS,
} from '../site/assets/js/data.js';
import {
  connectorPoints,
  LAYOUTS,
  mapSize,
  project,
  roundedPath,
} from '../site/assets/js/geometry.js';

const stationsById = new Map(STATIONS.map((station) => [station.id, station]));
const station = (id) => stationsById.get(id);

describe('dados', () => {
  test('toda rota começa no pedido e só usa estações existentes', () => {
    for (const mode of MODES) {
      assert.equal(mode.route[0], 'pedido', mode.id);
      for (const id of mode.route) assert.ok(stationsById.has(id), `${mode.id}: ${id}`);
    }
  });

  test('cada modo está na ordem de desempate', () => {
    assert.deepEqual([...MODE_PRIORITY].sort(), MODES.map((mode) => mode.id).sort());
  });

  test('toda cancela do mapa tem descrição e vice-versa', () => {
    const gateStations = STATIONS.filter((item) => item.kind === STATION_KIND.GATE).map(
      (item) => item.id,
    );
    assert.deepEqual(
      gateStations,
      GATES.map((gate) => gate.id),
    );
  });

  test('cada skill do fluxo aponta para uma estação de skill', () => {
    for (const skill of SKILLS.filter((item) => item.station)) {
      assert.equal(station(skill.station).kind, STATION_KIND.SKILL, skill.id);
    }
  });

  test('o critério de aceite cabe no número de testes', () => {
    assert.ok(ACCEPTANCE_PASS_MARK <= ACCEPTANCE_TESTS.length);
  });

  test('só um passo do começo muda com o agente, e todo agente tem comando', () => {
    assert.equal(QUICKSTART_STEPS.filter((step) => step.dependsOnTarget).length, 1);
    for (const target of INSTALL_TARGETS) assert.ok(target.install.trim(), target.id);
    assert.match(QUICKSTART_STEPS[0].code, /^git clone /);
  });

  test('todo ponto de segurança tem resumo e itens', () => {
    for (const item of SECURITY) assert.ok(item.lead && item.points.length, item.id);
  });

  // A demonstração do início roda uma linha por exemplo: sem exemplo, a linha some da vitrine.
  test('cada linha tem um pedido de exemplo que cai nela', () => {
    const demoModes = REQUEST_EXAMPLES.map((request) => classifyRequest(request).mode.id);
    assert.deepEqual([...new Set(demoModes)].sort(), MODES.map((mode) => mode.id).sort());
  });

  test('os painéis da viagem cobrem a linha Novo inteira, na ordem', () => {
    const novo = MODES.find((mode) => mode.id === 'novo');
    assert.deepEqual(
      JOURNEY.flatMap((panel) => panel.stations),
      novo.route,
    );
  });
});

// O site vai para um repositório público: nada de nome interno, modelo ou caminho da máquina.
describe('conteúdo público', () => {
  // Nomes internos ficam em scripts/privacy-denylist.local.txt (fora do git).
  const PRIVATE_TERMS = /\bhaiku\b|\bopus\b|gpt-6|[a-z]:\\users|openbot[\\/]shared/i;
  const PUBLIC_FILES = ['../site/index.html', '../site/assets/js/data.js'];

  test('páginas e dados não citam nada interno', () => {
    for (const file of PUBLIC_FILES) {
      const text = readFileSync(new URL(file, import.meta.url), 'utf8');
      assert.doesNotMatch(text, PRIVATE_TERMS, file);
    }
  });
});

describe('geometria', () => {
  test('vizinhos no mesmo trilho ligam em linha reta', () => {
    assert.equal(connectorPoints(station('qualidade'), station('g3'), STATIONS).length, 2);
  });

  test('ligação que passaria por cima de estações desvia pelo trilho de baixo', () => {
    const points = connectorPoints(station('fluxo'), station('qualidade'), STATIONS);
    assert.equal(points.length, 6);
    assert.ok(points.some((point) => point.row > station('manutencao').row));
  });

  test('troca de trilho tem saída reta, diagonal e chegada', () => {
    const points = connectorPoints(station('fluxo'), station('spec'), STATIONS);
    assert.deepEqual(points.at(-1), { col: 2, row: 0 });
    assert.equal(points.length, 4);
  });

  test('layout vertical troca os eixos', () => {
    const point = { col: 2, row: 1 };
    const horizontal = project(point, LAYOUTS.horizontal);
    const vertical = project(point, LAYOUTS.vertical);
    assert.ok(horizontal.x > horizontal.y);
    assert.ok(vertical.y > vertical.x);
    assert.ok(
      mapSize(STATIONS, LAYOUTS.vertical).height > mapSize(STATIONS, LAYOUTS.vertical).width,
    );
  });

  test('caminho arredondado começa e termina nos pontos dados', () => {
    const path = roundedPath(
      [
        { x: 0, y: 0 },
        { x: 100, y: 0 },
        { x: 100, y: 100 },
      ],
      10,
    );
    assert.match(path, /^M 0 0 L 90 0 Q 100 0 100 10 L 100 100$/);
  });
});
