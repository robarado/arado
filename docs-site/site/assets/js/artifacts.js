// O que sai de cada estação, em miniatura: a mídia do início, da viagem e do quadro de skills.
// Cada peça é uma figura com rótulo próprio para leitor de tela; o desenho é só ilustração.
import { approvalsIn, paintLine, sizesById } from './catalog.js';
import { classifyRequest } from './classifier.js';
import { DEPLOY_SCENARIOS, REQUEST_EXAMPLES } from './data.js';
import { planDeploy } from './deploy-plan.js';
import { el } from './dom.js';

const SPEC_FILES = ['proposta.md', 'spec.md', 'design.md', 'tasks.md'];
const SCENARIO_KEYWORDS = ['DADO', 'QUANDO', 'ENTÃO'];
const QUALITY_CHECKS = ['Testes', 'Revisão', 'Segurança', 'QA visual'];
const TASKS_DONE = 2;
const TASK_COUNT = 4;
const BAR_SIZES = ['l', 'm', 'xl', 's'];
const MOCK_CARDS = 3;
const SWATCHES = 3;
const TEAM_AGENTS = 3;

// Barra cinza no lugar de texto: mostra a forma do conteúdo sem inventar o conteúdo.
const bar = (index) =>
  el('span', { class: 'bar', dataset: { size: BAR_SIZES[index % BAR_SIZES.length] } });

// Peças iguais e vazias (cartões, cores, nós): a forma vem toda do CSS.
const blanks = (count, className) =>
  Array.from({ length: count }, () => el('span', { class: className }));

const figure = (kind, label, children) =>
  el('figure', { class: `artifact artifact--${kind}`, role: 'img', 'aria-label': label }, children);

// Janela com 3 pontos e título: navegador, terminal e o próprio agente usam a mesma moldura.
export function windowFrame(title, children, modifier = '') {
  return el('div', { class: modifier ? `frame frame--${modifier}` : 'frame' }, [
    el('div', { class: 'frame__bar' }, [
      el('span', { class: 'frame__dots', 'aria-hidden': 'true' }),
      el('span', { class: 'frame__title', text: title }),
    ]),
    el('div', { class: 'frame__body' }, children),
  ]);
}

function requestBubble({ request = REQUEST_EXAMPLES[0] }) {
  return figure('pedido', `Pedido no chat: ${request}`, [
    el('p', { class: 'bubble bubble--user', text: request }),
  ]);
}

function routeTicket({ request = REQUEST_EXAMPLES[0] }) {
  const result = classifyRequest(request);
  const rows = [
    [
      'Linha',
      paintLine(el('span', { class: 'line-badge', text: result.mode.label }), result.mode.id),
    ],
    ['Tamanho', sizesById.get(result.size).label],
    ['Paradas', String(result.route.length)],
    ['Você aprova', String(approvalsIn(result.route))],
  ];
  return figure('fluxo', `Bilhete: linha ${result.mode.label}, ${result.route.length} paradas`, [
    el('p', { class: 'ticket__title', text: 'Bilhete do dev-fluxo' }),
    el(
      'dl',
      { class: 'ticket' },
      rows.flatMap(([term, value]) => [el('dt', { text: term }), el('dd', {}, [value])]),
    ),
  ]);
}

function specDocument() {
  return figure('spec', 'Spec em 4 arquivos, com cenários DADO, QUANDO e ENTÃO', [
    el(
      'ul',
      { class: 'tabs' },
      SPEC_FILES.map((file, index) =>
        el('li', { class: index === 1 ? 'tabs__tab is-active' : 'tabs__tab', text: file }),
      ),
    ),
    el(
      'ol',
      { class: 'scenario' },
      SCENARIO_KEYWORDS.map((keyword, index) =>
        el('li', {}, [el('b', { text: keyword }), bar(index)]),
      ),
    ),
  ]);
}

function designPreview() {
  return figure('design', 'Protótipo de alta fidelidade com a paleta escolhida', [
    windowFrame('protótipo', [
      el('span', { class: 'mock__hero' }, [bar(2), bar(0), el('span', { class: 'mock__cta' })]),
      el('span', { class: 'mock__cards' }, blanks(MOCK_CARDS, 'mock__card')),
    ]),
    el('span', { class: 'swatches', 'aria-hidden': 'true' }, blanks(SWATCHES, 'swatch')),
  ]);
}

function codeDiff() {
  return figure('manutencao', 'Mudança pequena no código, com teste que prova', [
    el('p', { class: 'diff__file', text: '.dev/map.md' }),
    el('ol', { class: 'diff' }, [
      el('li', { class: 'diff__line' }, [bar(0)]),
      el('li', { class: 'diff__line diff__line--del' }, [bar(1)]),
      el('li', { class: 'diff__line diff__line--add' }, [bar(2)]),
      el('li', { class: 'diff__line' }, [bar(3)]),
    ]),
    el('p', { class: 'pill pill--ok', text: 'teste novo ✓' }),
  ]);
}

function taskList() {
  const tasks = Array.from({ length: TASK_COUNT }, (_, index) =>
    el('li', { class: index < TASKS_DONE ? 'task is-done' : 'task' }, [
      el('span', { class: 'task__box', 'aria-hidden': 'true' }),
      bar(index),
    ]),
  );
  return figure('construir', `Tarefas pequenas: ${TASKS_DONE} de ${TASK_COUNT} feitas`, [
    el('p', { class: 'tasks__title', text: 'tasks.md' }),
    el('ol', { class: 'tasks' }, tasks),
  ]);
}

function qualityReport() {
  return figure('qualidade', `Relatório: ${QUALITY_CHECKS.join(', ')} aprovados`, [
    el(
      'ul',
      { class: 'report' },
      QUALITY_CHECKS.map((check) =>
        el('li', {}, [
          el('span', { text: check }),
          el('span', { class: 'pill pill--ok', text: 'ok' }),
        ]),
      ),
    ),
  ]);
}

function deployTerminal() {
  const { steps } = planDeploy(DEPLOY_SCENARIOS[0]);
  return figure('deploy', 'Terminal do deploy com cada passo aprovado', [
    windowFrame(
      'deploy.sh',
      [
        el(
          'ol',
          { class: 'terminal' },
          steps.map((step) => el('li', { text: step.log })),
        ),
      ],
      'dark',
    ),
  ]);
}

function liveSite() {
  return figure('producao', 'Site no ar com HTTPS', [
    windowFrame('https://', [
      el('span', { class: 'live' }, [
        el('span', { class: 'live__dot', 'aria-hidden': 'true' }),
        el('span', { class: 'live__text', text: 'No ar' }),
      ]),
      bar(0),
      bar(3),
    ]),
  ]);
}

function agentTeam() {
  return figure('agentes', `Organograma: um gerente e ${TEAM_AGENTS} agentes`, [
    el('span', { class: 'org', 'aria-hidden': 'true' }, [
      el('span', { class: 'org__node org__node--lead' }),
      el('span', { class: 'org__row' }, blanks(TEAM_AGENTS, 'org__node')),
    ]),
  ]);
}

const ARTIFACTS = {
  pedido: requestBubble,
  fluxo: routeTicket,
  spec: specDocument,
  design: designPreview,
  manutencao: codeDiff,
  construir: taskList,
  qualidade: qualityReport,
  deploy: deployTerminal,
  producao: liveSite,
  agentes: agentTeam,
};

export const hasArtifact = (kind) => Object.hasOwn(ARTIFACTS, kind);

// `context.request` é o texto do pedido: muda o balão e o bilhete; as outras peças são fixas.
export const renderArtifact = (kind, context = {}) => ARTIFACTS[kind](context);
