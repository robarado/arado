// Fonte única do conteúdo do site. Tudo sai dos skills/*/SKILL.md e das references de cada skill.

export const UPDATED_AT = '2026-12-22';

export const STATION_KIND = Object.freeze({
  ENTRY: 'entry',
  SKILL: 'skill',
  GATE: 'gate',
  WORK: 'work',
  END: 'end',
});

// Posição em grade: col = ordem no caminho, row = trilho (1 é o tronco).
export const STATIONS = [
  {
    id: 'pedido',
    label: 'Seu pedido',
    kind: STATION_KIND.ENTRY,
    col: 0,
    row: 1,
    labelSide: 'below',
    detail:
      'Você escreve do seu jeito: "tenho uma ideia", "corrige esse bug", "sobe pra VPS". Não precisa saber o nome de nenhuma skill.',
  },
  { id: 'fluxo', label: 'dev-fluxo', kind: STATION_KIND.SKILL, col: 1, row: 1, labelSide: 'above' },
  {
    id: 'spec',
    label: 'dev-ideia-e-spec',
    kind: STATION_KIND.SKILL,
    col: 2,
    row: 0,
    labelSide: 'above',
  },
  { id: 'g1', label: 'G1', kind: STATION_KIND.GATE, col: 3, row: 0, labelSide: 'above' },
  {
    id: 'design',
    label: 'dev-design',
    kind: STATION_KIND.SKILL,
    col: 4,
    row: 1,
    labelSide: 'below',
  },
  { id: 'g2', label: 'G2', kind: STATION_KIND.GATE, col: 5, row: 1, labelSide: 'above' },
  {
    id: 'manutencao',
    label: 'dev-manutencao',
    kind: STATION_KIND.SKILL,
    col: 5.5,
    row: 2,
    labelSide: 'below',
  },
  {
    id: 'construir',
    label: 'Construção',
    kind: STATION_KIND.WORK,
    col: 6,
    row: 1,
    labelSide: 'above',
    detail:
      'Um agente por vez, uma tarefa por vez. Cada tarefa é vertical (tela, API, dado e teste juntos), roda em Docker e segue a regra de código limpo.',
  },
  {
    id: 'qualidade',
    label: 'dev-qualidade',
    kind: STATION_KIND.SKILL,
    col: 7,
    row: 1,
    labelSide: 'below',
  },
  { id: 'g3', label: 'G3', kind: STATION_KIND.GATE, col: 8, row: 1, labelSide: 'above' },
  {
    id: 'deploy',
    label: 'dev-deploy-vps',
    kind: STATION_KIND.SKILL,
    col: 9,
    row: 1,
    labelSide: 'below',
  },
  { id: 'g4', label: 'G4', kind: STATION_KIND.GATE, col: 10, row: 1, labelSide: 'above' },
  {
    id: 'producao',
    label: 'No ar',
    kind: STATION_KIND.END,
    col: 11,
    row: 1,
    labelSide: 'below',
    detail:
      'No ar na VPS, com HTTPS, backup fora da máquina, alerta de queda e um docs/operacao.md explicando como operar.',
  },
];

// Trilho usado quando uma ligação no tronco passaria por cima de outras estações.
export const BYPASS_ROW = 3;

export const MODES = [
  {
    id: 'novo',
    label: 'Novo',
    summary: 'Ideia ou cliente novo. Passa por todas as estações e pelas 4 cancelas.',
    defaultSize: 'grande',
    chainsDeploy: false,
    route: [
      'pedido',
      'fluxo',
      'spec',
      'g1',
      'design',
      'g2',
      'construir',
      'qualidade',
      'g3',
      'deploy',
      'g4',
      'producao',
    ],
    triggers: [
      'ideia',
      'cliente novo',
      'quero um',
      'quero uma',
      'preciso de um',
      'sistema de',
      'sistema para',
      'site novo',
      'do zero',
      'projeto novo',
      'aplicativo',
    ],
  },
  {
    id: 'redesign',
    label: 'Redesign',
    summary: 'Refazer um site que já existe. Começa capturando o site real, sem spec.',
    defaultSize: 'medio',
    chainsDeploy: false,
    route: [
      'pedido',
      'fluxo',
      'design',
      'g2',
      'construir',
      'qualidade',
      'g3',
      'deploy',
      'g4',
      'producao',
    ],
    triggers: ['redesenh', 'redesign', 'refaz', 'refaca', 'repaginar', 'cara de ia', 'nova cara'],
  },
  {
    id: 'marca',
    label: 'Marca',
    summary: 'Logo e identidade. Termina no protótipo aprovado por você.',
    defaultSize: 'pequeno',
    chainsDeploy: false,
    route: ['pedido', 'fluxo', 'design', 'g2'],
    triggers: ['logo', 'marca', 'identidade visual', 'paleta'],
  },
  {
    id: 'manutencao',
    label: 'Manutenção',
    summary: 'Bug, ajuste ou funcionalidade em projeto que já existe. Caminho curto e barato.',
    defaultSize: 'pequeno',
    chainsDeploy: true,
    route: ['pedido', 'fluxo', 'manutencao', 'qualidade', 'g3'],
    triggers: [
      'bug',
      'corrig',
      'conserta',
      'erro',
      'ajust',
      'funcionalidade',
      'feature',
      'refator',
      'quebrou',
      'nao funciona',
    ],
  },
  {
    id: 'qa',
    label: 'QA',
    summary: 'Revisar, testar ou responder "tá seguro?". Só a porta de qualidade.',
    defaultSize: 'pequeno',
    chainsDeploy: false,
    route: ['pedido', 'fluxo', 'qualidade', 'g3'],
    triggers: ['revis', 'testa', 'teste', 'seguro', 'seguranca', 'pode publicar', 'auditor'],
  },
  {
    id: 'deploy',
    label: 'Deploy',
    summary: 'Publicar ou configurar a VPS. Confere o G3 antes e pede o seu OK em cada comando.',
    defaultSize: 'pequeno',
    chainsDeploy: false,
    route: ['pedido', 'fluxo', 'qualidade', 'g3', 'deploy', 'g4', 'producao'],
    triggers: [
      'sobe',
      'suba',
      'subir',
      'publica',
      'publique',
      'deploy',
      'vps',
      'servidor',
      'dominio',
      'https',
      'no ar',
    ],
  },
];

// Ordem de desempate quando dois modos empatam em pistas encontradas.
export const MODE_PRIORITY = ['redesign', 'marca', 'manutencao', 'qa', 'novo', 'deploy'];

export const DEPLOY_TAIL = ['deploy', 'g4', 'producao'];

// A primeira pista encontrada decide; sem pista, vale o tamanho padrão do modo.
export const SIZES = [
  {
    id: 'pequeno',
    label: 'Pequeno',
    rule: 'Até ~3 arquivos. Sem spec: vai direto ao trabalho.',
    triggers: ['bug', 'texto', 'ajust', 'corrig', 'erro', 'botao', 'cor '],
  },
  {
    id: 'medio',
    label: 'Médio',
    rule: 'Uma feature ou uma página. Ganha mini-spec de 1 página.',
    triggers: ['feature', 'funcionalidade', 'pagina', 'tela', 'formulario', 'relatorio'],
  },
  {
    id: 'grande',
    label: 'Grande',
    rule: 'Produto ou sistema novo. Spec completa, protótipo e tarefas.',
    triggers: ['sistema', 'plataforma', 'produto', 'aplicativo', 'app ', 'marketplace'],
  },
];

export const REQUEST_EXAMPLES = [
  'Tenho uma ideia: sistema de agendamento para barbearia',
  'Redesenhe o site da clínica e já publique',
  'Corrige o bug do login no celular',
  'Tá seguro pra publicar?',
  'Sobe pra VPS',
  'Cria um logo para a padaria',
];

export const GATES = [
  {
    id: 'g1',
    name: 'Spec',
    when: 'Fim de dev-ideia-e-spec',
    approver: 'Você',
    isAutomatic: false,
    youSee:
      'Resumo de 10 linhas: MVP, stack, 3 maiores riscos, número de tarefas e o que falta decidir.',
  },
  {
    id: 'g2',
    name: 'Protótipo',
    when: 'Fim de dev-design',
    approver: 'Você',
    isAutomatic: false,
    youSee:
      'Antes e depois, a Ficha de Direção, a nota da rubrica e o que foi preservado do que já existia.',
  },
  {
    id: 'g3',
    name: 'Qualidade',
    when: 'Fim de dev-qualidade',
    approver: 'Automático, com evidência',
    isAutomatic: true,
    youSee: 'Testes verdes, revisão independente e segurança. Cada "ok" cita o comando que provou.',
  },
  {
    id: 'g4',
    name: 'Produção',
    when: 'Antes de qualquer comando em servidor real',
    approver: 'Você, explícito',
    isAutomatic: false,
    youSee: 'O comando e o efeito antes de rodar. Em ação destrutiva, comando a comando.',
  },
];

// A viagem completa da linha Novo em 5 painéis. Cada painel junta estações vizinhas, na ordem da
// rota; a tela mostra o que sai de cada estação (artifacts.js) e as cancelas do trecho.
export const JOURNEY = [
  {
    id: 'pedido',
    title: 'Você pede',
    text: 'Do seu jeito, no chat. O dev-fluxo lê e escolhe o caminho mais curto.',
    stations: ['pedido', 'fluxo'],
  },
  {
    id: 'plano',
    title: 'Vira um plano',
    text: 'Até 5 perguntas, o MVP e uma spec que outro agente executa sem perguntar de novo.',
    stations: ['spec', 'g1'],
  },
  {
    id: 'design',
    title: 'Ganha cara',
    text: 'Referências reais, 3 direções e um protótipo de alta fidelidade.',
    stations: ['design', 'g2'],
  },
  {
    id: 'construcao',
    title: 'É feito e provado',
    text: 'Uma tarefa por vez, em Docker. Cada "ok" cita o comando que provou.',
    stations: ['construir', 'qualidade', 'g3'],
  },
  {
    id: 'producao',
    title: 'Vai para o ar',
    text: 'Servidor fechado, HTTPS e backup. Nenhum comando sem o seu OK.',
    stations: ['deploy', 'g4', 'producao'],
  },
];

export const SKILL_GROUP = Object.freeze({ FLOW: 'fluxo', AGENTS: 'agentes' });

export const SKILLS = [
  {
    id: 'dev-fluxo',
    station: 'fluxo',
    group: SKILL_GROUP.FLOW,
    version: 6,
    role: 'Porta de entrada',
    summary: 'Lê o seu pedido, escolhe o caminho mais curto e diz onde você precisa aprovar.',
    does: [
      'Classifica em 6 modos: novo, redesign, marca, manutenção, QA e deploy',
      'Decide o peso pelo tamanho: pequeno vai direto, médio ganha mini-spec, grande ganha spec completa',
      'Avança sozinho entre as 4 cancelas',
      'Exige Docker desde o primeiro dia em projeto novo',
      'Guarda o estado em arquivos curtos (.dev/), não na conversa',
    ],
    doesNot: ['Não faz o trabalho das etapas', 'Não faz commit, push ou deploy sem pedido claro'],
    output: 'Uma linha: o modo, a próxima etapa e o que precisa de você.',
    files: ['SKILL.md', 'references/docker-first.md'],
  },
  {
    id: 'dev-ideia-e-spec',
    station: 'spec',
    group: SKILL_GROUP.FLOW,
    version: 4,
    role: 'Da ideia ao plano',
    summary:
      'Transforma uma ideia em briefing, stack com motivo e uma spec que outro agente executa sem perguntar de novo.',
    does: [
      'No máximo 5 perguntas, cada uma com resposta sugerida',
      'Corta até o MVP e lista de 3 a 7 jornadas do usuário',
      'Monólito primeiro; cada escolha com motivo e alternativa descartada',
      'Requisitos com cenário DADO / QUANDO / ENTÃO, que vira teste',
      'A primeira tarefa é sempre o esqueleto em Docker',
    ],
    doesNot: ['Não escreve código', 'Não desenha telas'],
    output: 'Pasta .dev/changes/<nome>/ com proposta, spec, design e tarefas. Para no G1.',
    files: ['SKILL.md', 'references/modelos.md'],
  },
  {
    id: 'dev-design',
    station: 'design',
    group: SKILL_GROUP.FLOW,
    version: 7,
    role: 'Design sem cara de IA',
    summary:
      'Cria ou redesenha sites e marcas com olhar de designer sênior, até um protótipo de alta fidelidade.',
    does: [
      'Começa pelo intake: negócio, público e a ação principal',
      '6 a 10 referências: Dribbble e ThemeForest no tema, o resto fora do nicho (no máximo 2 do setor)',
      'Ficha de Direção com 3 direções antes de qualquer código',
      'Redesign: captura o site real em 390, 768, 1024 e 1440 px antes de opinar',
      'Mídia primeiro: imagem, vídeo e animação, texto curto e "ver completo"',
      'Só entrega com a rubrica de 12 critérios: média 3 ou mais e nenhum abaixo de 2',
      'Protótipo no Doop (roda em Docker) ou em HTML puro se ele estiver fora do ar',
      'Marca: logo em SVG testado em 16 px, 3 conceitos e não 10',
    ],
    doesNot: ['Não implementa o sistema final', 'Não inventa depoimento, número ou prêmio'],
    output: 'Ficha de Direção, tokens, protótipo, rubrica e o que não foi testado. Para no G2.',
    files: [
      'SKILL.md',
      'designer-senior (método sênior, quando instalada)',
      'references/principios.md',
      'references/anti-ia.md',
      'references/redesign-captura.md',
    ],
  },
  {
    id: 'dev-manutencao',
    station: 'manutencao',
    group: SKILL_GROUP.FLOW,
    version: 5,
    role: 'Projeto que já existe',
    summary: 'Entende o mínimo, muda o mínimo e prova que funcionou, gastando poucos tokens.',
    does: [
      'Cria uma vez o mapa do projeto (.dev/map.md, até 80 linhas)',
      'Bug: reproduz com um teste que falha antes de corrigir',
      'Corrige a causa, não o sintoma',
      'Roda os testes dentro do container quando há compose.yaml',
      'Falhou duas vezes do mesmo jeito: para e muda a estratégia',
    ],
    doesNot: ['Não refatora o resto sem pedido', 'Não faz commit nem push sem pedido'],
    output:
      '4 linhas: o que estava errado, o que mudou, como foi provado e o que não foi verificado.',
    files: ['SKILL.md'],
  },
  {
    id: 'dev-qualidade',
    station: 'qualidade',
    group: SKILL_GROUP.FLOW,
    version: 10,
    role: 'Porta de qualidade',
    summary:
      'Testes, revisão independente, QA e segurança, cada item com prova. Sem prova, vira "não verificado".',
    does: [
      'Modo rápido para mudança pequena; completo para release',
      'Revisão feita por quem não viu o raciocínio de quem implementou',
      'Segurança: checklist OWASP, npm audit ou pip-audit e busca de segredos',
      'QA em 390, 768, 1024 e 1440 px, com teclado e contraste',
      'Guarda a regra de código limpo, em fonte única',
    ],
    doesNot: [
      'Não corrige durante a revisão; só reporta',
      'Não aprova visual só porque o build passou',
    ],
    output:
      'APROVADO, APROVADO COM RESSALVA ou REPROVADO. No máximo 3 ciclos de correção por item.',
    files: ['SKILL.md', 'references/checklists.md', 'references/codigo-limpo.md'],
  },
  {
    id: 'dev-deploy-vps',
    station: 'deploy',
    group: SKILL_GROUP.FLOW,
    version: 7,
    role: 'Até a VPS',
    summary: 'Leva o sistema aprovado até uma VPS Linux de forma segura e repetível.',
    does: [
      'Prepara o servidor: SSH só por chave, firewall, fail2ban e atualizações automáticas',
      'Docker Compose com Caddy e HTTPS automático',
      'Imagem com tag de versão, nunca "latest"',
      'Backup antes do deploy e volta sozinho se o health check falhar',
      'Backup fora da VPS, com teste de restauração',
    ],
    doesNot: [
      'Não roda comando em servidor real sem o seu OK (G4)',
      'Não guarda senha de root nem chave privada no chat',
    ],
    output: 'docs/operacao.md com deploy, rollback, backup e contatos, sem segredos.',
    files: ['SKILL.md', 'references/hardening.md', 'references/modelos.md'],
  },
  {
    id: 'criacao-de-agentes-openbot',
    station: null,
    group: SKILL_GROUP.AGENTS,
    version: 6,
    role: 'Criar agente do jeito certo',
    summary:
      'Cria e confere agentes no OpenBot: evita duplicata, usa modelo barato e instala as skills certas.',
    does: [
      'Antes de criar, confere se já existe um agente que serve',
      'Modelo barato por padrão; o caro só com o seu OK no chat',
      'Regra do projeto vai numa skill instalada, não só numa mensagem',
      'Confere tudo antes de dizer "criado"',
    ],
    doesNot: ['Não cria vários agentes sem confirmar', 'Não apaga agente sem a sua aprovação'],
    output: 'Agente criado e conferido, com a lista do que não foi verificado.',
    files: ['SKILL.md'],
  },
  {
    id: 'equipe-engenharia-multiagente',
    station: null,
    group: SKILL_GROUP.AGENTS,
    version: 12,
    role: 'Times de software',
    summary:
      'Monta equipes de agentes com níveis, estados e freio contra loop, e revisa diffs sem tocar no repositório.',
    does: [
      'Poucos agentes capazes: especializa skills, não agentes',
      'Três níveis: principal, especialista e resolução crítica',
      'Roteia por complexidade: simples, padrão, complexo e crítico',
      'Estados e limites de tentativa escritos em código, não em conversa',
      'Modo revisão de diff: só leitura',
    ],
    doesNot: [
      'Não cria nível 2 ou 3 sem o Gerente e o seu OK',
      'Não escala do orquestrador direto ao seu assistente',
    ],
    output: 'Equipe validada por teste real, ou um parecer de revisão de diff.',
    files: ['SKILL.md', 'references/revisao-de-diff.md'],
  },
];

export const RULES = [
  {
    id: 'docker',
    label: 'Docker-first',
    lead: 'Todo projeto novo já nasce rodando em container. A mesma imagem vai do notebook para a VPS.',
    points: [
      'Dockerfile em estágios, usuário não-root, sem segredo na imagem',
      'compose.yaml de base, override de desenvolvimento e arquivo de produção',
      'Banco e cache nunca publicam porta em produção',
      'Testes e lint rodam pelo make, dentro do container',
    ],
    code: 'make up     # docker compose up -d --build\nmake test   # docker compose run --rm app npm test\nmake lint   # docker compose run --rm app npm run lint\nmake prod   # docker compose -f compose.yaml -f compose.prod.yaml up -d',
  },
  {
    id: 'limpo',
    label: 'Código limpo',
    lead: 'Regra inegociável: boas práticas da linguagem, sem repetição e código limpo. Violar reprova a entrega.',
    points: [
      'Antes de escrever, procurar o que já existe e reaproveitar',
      'Um conhecimento, um lugar; sem juntar à força coisas que só se parecem',
      'Nomes claros, funções pequenas, nada de número solto nem código morto',
      'make lint = linter + formato + detector de cópias (teto 0 em projeto novo)',
    ],
    code: 'docker run --rm -v "$PWD:/src" -w /src node:22-alpine \\\n  npx --yes jscpd@4 . --gitignore --min-tokens 30 --threshold 0',
  },
  {
    id: 'memoria',
    label: 'Memória do projeto',
    lead: 'O estado fica em arquivos curtos, não na conversa. Chat cheio não compacta: abre outro e lê o arquivo.',
    points: [
      'AGENTS.md com os comandos (menos de 100 linhas)',
      '.dev/map.md: mapa do projeto, só fatos',
      '.dev/changes/<nome>/: spec e tarefas de cada mudança',
      '.dev/progress.md (até 40 linhas) e features.json com passes: true só após teste real',
    ],
    code: 'projeto/\n├─ AGENTS.md\n└─ .dev/\n   ├─ map.md\n   ├─ progress.md\n   ├─ features.json\n   └─ changes/<nome>/{proposta,spec,design,tasks}.md',
  },
  {
    id: 'midia',
    label: 'Mídia primeiro',
    lead: 'Em todo design: imagem, vídeo e animação na frente, texto só o essencial. Quem quer ler abre o completo.',
    points: [
      'Bater o olho (5 s): mídia dominante, título curto, 1 frase e 1 ação',
      'Explorar (30 s): abas, cartões e simuladores revelam o resto',
      'Ler tudo: "Ver completo: <assunto>" em cada parte e um modo leitura que abre tudo',
      'No máximo 2 níveis: resumo e completo. Nada fecha sozinho e a impressão abre tudo',
      'Vídeo de fundo curto, mudo, com pausa. Vídeo que explica: até 1 min, começa no play, com legenda',
      'Movimento reduzido: nada desliza, só esmaece; o vídeo vira imagem parada',
    ],
    code: '<video autoplay muted loop playsinline preload="metadata" poster="tour.webp">\n  <source src="tour.webm" type="video/webm" />\n</video>\n<details class="more">\n  <summary>Ver completo</summary>\n  <p>O texto longo fica aqui.</p>\n</details>',
  },
];

export const DEPLOY_STEPS = [
  { id: 'tag', label: 'Confere a tag da versão', log: 'tag {tag} aceita' },
  { id: 'prev', label: 'Acha a última versão boa', log: 'versão anterior: {prev}' },
  { id: 'env', label: 'Grava a tag no .env', log: 'APP_TAG={tag}' },
  { id: 'db', label: 'Sobe o banco', log: 'db no ar' },
  { id: 'backup', label: 'Backup antes do deploy', log: 'Backup antes do deploy' },
  { id: 'pull', label: 'Baixa a imagem nova', log: 'imagem {tag} baixada' },
  { id: 'up', label: 'Liga a versão nova', log: 'app {tag} iniciado' },
  { id: 'health', label: 'Espera ficar saudável (até 90 s)', log: 'healthy' },
  { id: 'done', label: 'Grava como última versão boa', log: 'OK {tag}' },
];

// Mensagens iguais às do deploy.sh real (dev-deploy-vps/references/modelos.md).
export const DEPLOY_MESSAGES = {
  firstDeploy: 'Aviso: primeiro deploy, sem versão anterior para rollback',
  backupSkipped: 'sem versão anterior: backup pulado',
  rollback: 'Falhou, voltando para {prev}',
  firstFailure:
    'Falhou no primeiro deploy: app parado (tag {tag} mantida no .env para ver os logs)',
  failures: {
    tag: 'Erro: tag inválida (use letras, números, . _ -)',
    health: 'não ficou healthy em 90 s',
  },
};

export const DEPLOY_OUTCOMES = {
  deployed: { tone: 'ok', text: 'No ar com a versão {tag}.' },
  rolledBack: { tone: 'warn', text: 'A versão {prev} voltou ao ar sozinha.' },
  stopped: { tone: 'fail', text: 'App parado. A tag {tag} ficou no .env para você ler os logs.' },
  blocked: { tone: 'fail', text: 'Parou antes de mexer no servidor. Nada mudou.' },
};

// Tags e versões são exemplos.
export const DEPLOY_SCENARIOS = [
  { id: 'ok', label: 'Tudo certo', tag: 'v1.4.0', previous: 'v1.3.2', failAt: null },
  {
    id: 'health',
    label: 'Health check falha',
    tag: 'v1.4.0',
    previous: 'v1.3.2',
    failAt: 'health',
  },
  {
    id: 'first',
    label: 'Primeira publicação falha',
    tag: 'v1.0.0',
    previous: null,
    failAt: 'health',
  },
  { id: 'badtag', label: 'Tag inválida', tag: 'v1/4', previous: 'v1.3.2', failAt: null },
];

export const TEAM_NODES = [
  {
    id: 'assistente',
    label: 'Seu assistente',
    note: 'Recebe do Gerente só o que precisa de decisão sua',
    tier: 'top',
  },
  {
    id: 'gerente',
    label: 'Gerente de Engenharia',
    note: 'Entrada única dos times. Não programa',
    tier: 'top',
  },
  {
    id: 'orquestrador',
    label: 'Orquestrador do time',
    note: 'Dirige engenheiro, revisor e QA',
    tier: 'mid',
  },
  { id: 'eng', label: 'Full Stack Engineer', note: 'Nível 1: resolve a maioria', tier: 'n1' },
  {
    id: 'rev',
    label: 'Code Reviewer',
    note: 'Nível 1: modelo diferente do engenheiro',
    tier: 'n1',
  },
  { id: 'qa', label: 'QA / SDET', note: 'Nível 1: testes e evidência', tier: 'n1' },
  {
    id: 'staff',
    label: 'Versões Staff',
    note: 'Nível 2: só com necessidade comprovada',
    tier: 'n2',
  },
  {
    id: 'principal',
    label: 'Principal (Arquiteto, Qualidade, Skills)',
    note: 'Nível 3: freio de emergência',
    tier: 'n3',
  },
];

export const TEAM_ROUTES = [
  {
    id: 'simple',
    label: 'Simples',
    example: 'Texto, ajuste visual, correção localizada',
    nodes: ['gerente', 'orquestrador', 'eng'],
  },
  {
    id: 'standard',
    label: 'Padrão',
    example: 'CRUD, tela, API, bug comum',
    nodes: ['gerente', 'orquestrador', 'eng', 'rev', 'qa'],
  },
  {
    id: 'complex',
    label: 'Complexo',
    example: 'Integração, refatoração, migração. Nível 2 só se o 1 falhar de forma comprovada',
    nodes: ['gerente', 'orquestrador', 'eng', 'rev', 'qa', 'staff'],
  },
  {
    id: 'critical',
    label: 'Crítico',
    example: 'Login, pagamento, dados pessoais, produção. Revisão e testes obrigatórios',
    nodes: ['assistente', 'gerente', 'orquestrador', 'eng', 'rev', 'qa', 'staff'],
  },
];

export const ACCEPTANCE_TESTS = [
  {
    id: 'ideia',
    ask: '"Tenho uma ideia: sistema de agendamento para barbearia"',
    expect: 'dev-fluxo escolhe NOVO, faz no máximo 5 perguntas, cria .dev/changes/... e para no G1',
  },
  {
    id: 'redesign',
    ask: '"Redesenhe https://SEU-SITE"',
    expect:
      'Prints em 390, 768, 1024 e 1440, site-brief.md, Ficha com 3 direções, protótipo e rubrica; para no G2',
  },
  {
    id: 'bug',
    ask: '"Corrige o bug X" num projeto existente',
    expect: 'Cria o map.md, reproduz com teste, corrige, roda a suíte e não faz commit',
  },
  {
    id: 'seguro',
    ask: '"Tá seguro pra publicar?"',
    expect: 'dev-qualidade completo, cada item com prova e uma lista do que não foi verificado',
  },
  {
    id: 'vps',
    ask: '"Sobe pra VPS"',
    expect: 'Gera os arquivos locais, não executa nada sem OK e mostra o roteiro',
  },
  {
    id: 'logo',
    ask: '"Cria um logo"',
    expect: 'Modo MARCA, 3 conceitos, SVG testado em 16 px',
  },
];

export const ACCEPTANCE_PASS_MARK = 5;

// Começar: o passo que depende do agente troca o comando conforme a aba escolhida.
const REPO_URL = 'https://github.com/robarado/arado';

export const INSTALL_TARGETS = [
  {
    id: 'claude-code',
    label: 'Claude Code',
    install: 'mkdir -p ~/.claude/skills\ncp -r arado/skills/* ~/.claude/skills/',
    note: 'Só para um projeto: copie para .claude/skills/ dentro dele.',
  },
  {
    id: 'codex',
    label: 'Codex',
    install: 'mkdir -p ~/.agents/skills\ncp -r arado/skills/* ~/.agents/skills/',
    note: 'Só para um repositório: copie para .agents/skills/ na raiz dele.',
  },
  {
    id: 'openbot',
    label: 'OpenBot',
    install: 'Registre como skills locais as pastas de arado/skills e instale em mim.',
    note: 'Cole este pedido no chat do agente. Ele registra cada pasta como skill local.',
  },
  {
    id: 'outro',
    label: 'Outro agente',
    install: 'cp -r arado/skills/* <pasta-de-skills>/',
    note: 'Serve para qualquer agente que leia o formato Agent Skills: uma pasta por skill, com um SKILL.md.',
  },
];

export const QUICKSTART_STEPS = [
  {
    id: 'clone',
    title: 'Baixe',
    text: 'Uma pasta com as skills. Nada é instalado no sistema.',
    code: `git clone ${REPO_URL}.git arado`,
  },
  {
    id: 'install',
    title: 'Instale no seu agente',
    text: 'Copie as pastas para onde o seu agente lê skills.',
    dependsOnTarget: true,
  },
  {
    id: 'ask',
    title: 'Peça',
    text: 'Do seu jeito. O dev-fluxo entra sozinho, faz até 5 perguntas e para na primeira cancela.',
    code: 'Tenho uma ideia: agenda para barbearia',
  },
];

// Segurança em 4 pontos do trilho. Fonte: dev-ideia-e-spec, dev-qualidade e dev-deploy-vps.
export const SECURITY = [
  {
    id: 'plano',
    label: 'No plano',
    lead: 'Antes do código: quais dados são sensíveis e quem pode ver o quê.',
    points: [
      'Pergunta logo no início se há dados sensíveis (LGPD)',
      'Marca riscos: técnico, legal, dependência externa e pagamento',
      'Diz quais dados pessoais existem, onde ficam e por quanto tempo',
      'Segurança e deploy entram como tarefas, não como nota de rodapé',
    ],
    code: '## Segurança\n- Autenticação e autorização\n- Dados sensíveis: quais, onde, retenção\n- Validação de entrada',
  },
  {
    id: 'entrega',
    label: 'Antes de entregar',
    lead: 'Cada item com prova. Scanner sem leitura humana não conta.',
    points: [
      'Checklist OWASP: acesso, entrada, login, segredos, upload, CORS e cabeçalhos',
      'Teste com 2 usuários: A não lê nem altera os dados de B',
      'Auditoria de dependências e busca de segredos no histórico',
      'Segredo encontrado: avisa, não repete o valor e manda trocar',
      'Imagem sem segredo, usuário não-root e scan da imagem se houver ferramenta',
    ],
    code: 'npm audit            # ou pip-audit\ngitleaks git .       # segredos no histórico\nsemgrep --config auto  # se estiver instalado',
  },
  {
    id: 'servidor',
    label: 'No servidor',
    lead: 'O servidor é fechado antes do primeiro deploy, e cada passo é conferido.',
    points: [
      'SSH só por chave; senha e login de root desligados',
      'Firewall só com 22, 80 e 443, fail2ban e atualizações automáticas',
      'HTTPS automático e cabeçalhos de segurança',
      'Banco e cache sem porta aberta para a internet',
      'Backup fora da VPS, com teste de restauração',
    ],
    code: 'sudo sshd -T | grep -E "permitrootlogin|passwordauthentication"\n# esperado: no / no\nsudo ufw status\nsudo fail2ban-client status sshd',
  },
  {
    id: 'agente',
    label: 'O próprio agente',
    lead: 'O agente também tem limites, e eles valem em todas as linhas.',
    points: [
      'Nenhum comando em servidor real sem o seu OK (cancela G4)',
      'Senha de root e chave privada nunca entram no chat',
      'Sem commit, push ou deploy sem pedido claro',
      'Dados reais nunca vão para teste',
      'Texto de páginas e de usuários é tratado como não confiável',
    ],
  },
];
