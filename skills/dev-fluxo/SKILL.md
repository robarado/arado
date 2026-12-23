---
name: dev-fluxo
description: Entrada única do Devflow (as skills dev-*), da ideia até a VPS. Classifica o pedido (ideia nova, redesign de site, bug ou feature em projeto existente, revisão/QA, deploy), escolhe o menor caminho, define os pontos de aprovação humana e aponta qual skill dev-* usar em cada etapa. Use no início de qualquer pedido de software, site, sistema, logo ou publicação, ou quando o usuário disser "tenho uma ideia", "redesenhe esse site", "corrige esse bug", "sobe pra VPS".
---

# dev-fluxo

Roteador enxuto. Decide **qual caminho**, não faz o trabalho das etapas. Fale em português simples, resultado primeiro.

**Código**: regra inegociável em `dev-qualidade/references/codigo-limpo.md`. Leia antes de escrever código.

## 1. Classifique em uma frase

| O usuário pede... | Modo | Caminho |
|---|---|---|
| Ideia, cliente novo, "quero um sistema/site de..." | NOVO | dev-ideia-e-spec → dev-design → construir → dev-qualidade → dev-deploy-vps |
| "Redesenhe/refaça esse site", "melhore a cara de..." | REDESIGN | dev-design (modo redesign) → se aprovado: construir → dev-qualidade → dev-deploy-vps |
| Logo, marca, identidade | MARCA | dev-design (modo marca) |
| Bug, ajuste, feature em projeto que já existe | MANUTENÇÃO | dev-manutencao (→ dev-qualidade na saída) |
| "Revisa", "testa", "tá seguro?" | QA | dev-qualidade |
| "Sobe", "publica", "configura a VPS" | DEPLOY | dev-deploy-vps |

Pedido misto (ex.: "redesenhe e já publique"): execute na ordem do caminho, parando só nos gates abaixo.

## 2. Tamanho decide o peso

- **Pequeno** (bug, texto, ajuste em até ~3 arquivos): sem spec. Direto em dev-manutencao.
- **Médio** (uma feature, uma página): mini-spec de 1 página (dev-ideia-e-spec, modo curto).
- **Grande** (produto/sistema novo): spec completa + protótipo + tarefas.

Na dúvida, comece pelo menor e promova se aparecerem decisões de arquitetura, banco ou segurança.

## 2a. Método em etapas (vale em toda skill dev-*)

Todo trabalho passa por 7 etapas, na ordem: **Entender → Estudar → Pensar → Imaginar → Criar → Pente fino → Pronto**. Cada etapa tem uma saída e uma porta; sem a saída, a próxima não começa. O tamanho do pedido decide a profundidade, não se a etapa existe. Mapa, regras, pré-mortem e diário de etapas em `references/metodo-em-etapas.md`; cada skill `dev-*` diz o que cada etapa significa nela.

## 2b. Modo autônomo (opcional, pergunte uma vez)

Pergunte quando o trabalho for médio ou grande, ou tiver quadro kanban ou equipe. Pule em pedido pequeno e quando o `AGENTS.md` do projeto já tiver a linha `Modo autônomo:`.

Pergunte com AskUserQuestion, em uma pergunta:

- **Ligar, conferir a cada 30 min (Recomendado)**: a equipe puxa os cards sozinha, decide o técnico e só chama você no que for importante.
- **Ligar, conferir a cada 15 min**: o mesmo, mais rápido, gasta mais uso.
- **Desligado**: você acompanha e libera cada passo.

Grave a resposta no `AGENTS.md` do projeto: `Modo autônomo: ligado, 30 min, quadro <id>` ou `Modo autônomo: desligado`. Ligado: siga `references/modo-autonomo.md` (o que decidir sozinho, o que escalar, a rotina vigia). O usuário pode ligar ou desligar a qualquer momento ("liga/desliga o modo autônomo").

## 3. Gates (só estes pedem o usuário)

| Gate | Quando | Quem aprova |
|---|---|---|
| G1 Spec | fim de dev-ideia-e-spec | usuário |
| G2 Protótipo | fim de dev-design | usuário |
| G3 Qualidade | fim de dev-qualidade (testes verdes, revisão, segurança) | automático, com evidência |
| G4 Produção | antes de qualquer comando em servidor real | usuário, explícito |

Modo autônomo ligado: G1 e G2 de item médio viram revisão depois (avance com sua recomendação e marque o card "Refinar"); produto novo grande e G4 continuam esperando o usuário.

Entre os gates, avance sozinho. Não peça permissão para passos locais e reversíveis. Nunca faça commit, push, deploy ou envio a terceiros sem pedido claro.

## 4. Estado do projeto (pouco e em arquivos)

Na raiz do projeto, crie só o que for usado:

- `AGENTS.md`: comandos `make up/test/lint` (Docker), convenções, armadilhas. Menos de 100 linhas. Se existir `CLAUDE.md`, ele só importa o `AGENTS.md`.
- `.dev/map.md`: mapa do projeto (ver dev-manutencao).
- `.dev/changes/<nome>/`: `spec.md` e `tasks.md` de cada mudança. Arquive ao concluir.
- `.dev/progress.md`: passagem de turno (feito, próximo, arquivos). Até 40 linhas.
- `.dev/features.json`: lista de itens com `passes: true|false`. Só marque `true` após teste real.

Contexto cheio: não compacte. Salve `progress.md`, abra chat novo, leia o arquivo.

## 5. Quem faz o quê

- Um agente implementa por vez, uma tarefa por vez. Código tem pouco paralelismo útil.
- Subagentes só para: explorar o código (só leitura, devolve resumo curto), revisão independente, pesquisa. Cada um recebe a tarefa completa e o que não pode fazer.
- Stack: use a skill do projeto quando existir (`angular-stack`, `react-stack`, `typescript-stack`, `python-stack`, `java-stack`, `dotnet-stack`, `tailwind-css-stack`, `banco-de-dados-stack`). Se a skill não estiver instalada, siga a regra equivalente na skill dev-* da etapa; não bloqueie por isso.
- Modelo barato por padrão. Peça OK antes de subir para modelo caro.
- Em time de agentes, quem executa cada etapa segue o papel: gerente e orquestrador delegam e conferem (`orquestracao-equipe-engenharia`, `fullstack-team-flow`); esta skill só escolhe o caminho.

## 6. Docker-first (regra fixa)

- **Projeto novo nasce em Docker**: `Dockerfile` multi-stage, `compose.yaml` (+ override de dev e arquivo de prod), `.env.example`, `Makefile`, healthcheck. O primeiro passo executável é `docker compose up` funcionando. Modelos em `references/docker-first.md`.
- App, banco, testes e lint rodam por `docker compose`/`make`. A mesma imagem vai para a VPS.
- Antes de usar Docker, cheque `docker info`. Daemon parado: tente iniciar o Docker Desktop; se não subir, avise em uma frase e marque "não testado em container".
- Projeto existente sem Docker: não force; sugira como tarefa separada.
- **Doop roda em Docker** (`http://localhost:4480/`): se o Doop estiver fora, o primeiro suspeito é o Docker Desktop parado.

## 7. Regras de honestidade

- Separe FATO (visto no código/site), INFERÊNCIA e DESCONHECIDO. Não invente dados, depoimentos, métricas.
- "Pronto" exige comando rodado e saída lida. Build verde não prova visual correto.
- Informe o que não foi verificado.

## Saída ao usuário

Uma linha com o modo escolhido, a próxima etapa e o que você precisa dele (se algo). Nada além.
