---
name: dev-ideia-e-spec
description: Transforma uma ideia ou pedido de cliente em briefing refinado, escolha de arquitetura e stack justificada, e uma especificação executável (proposta, requisitos com cenários, design técnico e tarefas pequenas). Use ao começar projeto ou feature média/grande, quando o usuário trouxer uma ideia, pedir "estruture isso", "qual stack usar", "arquitetura", "planeje" ou "quebre em tarefas". Não implementa código nem desenha telas.
---

# dev-ideia-e-spec

Da ideia solta a um plano que outro agente executa sem perguntar de novo. Inspirado em OpenSpec (uma pasta por mudança) e no harness longo da Anthropic (lista de itens que começam falhando).

## Etapas desta skill

Segue o método em 7 etapas do `dev-fluxo` (`references/metodo-em-etapas.md` dele). Aqui cada etapa é:

| Etapa | Nesta skill | Porta |
| --- | --- | --- |
| 1. Entender | Passo 1, briefing | problema, público e sucesso medível escritos |
| 2. Estudar | 2 ou 3 produtos parecidos (concorrentes, apps, planilhas que o cliente usa hoje): como resolvem as jornadas, o que fazem mal. Registre em `proposta.md`, seção "Referências" | pelo menos 2 referências com o que aprender de cada |
| 3. Pensar | Passo 2, MVP, jornadas e riscos | MVP em uma frase e jornadas listadas |
| 4. Imaginar | 2 ou 3 caminhos de MVP e de arquitetura (ex.: monólito simples × com fila × sem backend), com prós, contras e custo; pré-mortem: "o projeto falhou em 3 meses, por quê?" | escolha com motivo e alternativas descartadas no ADR |
| 5. Criar | Passos 3 e 4, stack e spec em arquivos | os 5 arquivos existem, sem "TBD" em decisão |
| 6. Pente fino | Passes abaixo, na ordem | nenhum achado Crítico ou Alto aberto |
| 7. Pronto | Passo 5, gate G1 | aprovação do usuário |

**Pente fino da spec**, nesta ordem:

1. **Testável:** cada requisito tem cenário DADO / QUANDO / ENTÃO que vira teste.
2. **Mínimo:** algum item do MVP não tem critério de sucesso ligado? Corte.
3. **Riscos viram tarefa:** segurança, LGPD, backup e deploy aparecem em `tasks.md`, não como nota.
4. **Tarefas executáveis:** verticais, pequenas, sem "decidir depois", com T1 em Docker.
5. **Leitura fria:** um subagente que não participou lê só os arquivos e lista o que não conseguiria fazer sem perguntar. Cada dúvida vira correção na spec ou item em "Perguntas abertas".

## Passo 1. Briefing (máx. 10 min de conversa)

Pergunte só o que muda a decisão e não dá para inferir. Máximo 5 perguntas numa mensagem, com sugestão de resposta padrão em cada. Cubra:

1. Problema e quem sofre com ele. 2. Quem usa e em que aparelho. 3. O que é sucesso (1 a 3 critérios medíveis). 4. Restrições: prazo, orçamento, integrações, dados sensíveis (LGPD). 5. O que fica FORA agora.

Não respondeu: assuma, escreva a suposição e siga.

## Passo 2. Refinar a ideia

- Reduza ao **MVP**: o menor conjunto que prova valor. Corte tudo que não tem um critério de sucesso ligado.
- Liste 3 a 7 **jornadas** do usuário (ex.: "cliente agenda horário").
- Marque riscos: técnico, legal/LGPD, dependência externa, pagamento.

## Passo 3. Arquitetura e stack

Use a skill da linguagem, se instalada, e as regras abaixo. Regras de decisão para dev solo:

- **Comece monólito.** Separe serviços só com razão medida.
- Escolha o que o usuário já domina (front forte: TypeScript/Angular/React) antes do que é "melhor no papel".
- Padrão sugerido, se nada o impedir: front em TypeScript, API em TypeScript (Node) ou Python (FastAPI) conforme o domínio, PostgreSQL (SQLite só para ferramenta local pequena), **Docker Compose desde o dia 1 (dev e prod)**, Caddy como proxy com HTTPS. Siga a seção "Docker-first" da skill `dev-fluxo` (modelos no `references/docker-first.md` dela).
- Cada escolha com 1 linha de motivo e 1 alternativa descartada. Registre como ADR curto em `design.md`.
- Dados pessoais: diga quais, onde ficam, retenção. Veja a checklist de segurança de `dev-qualidade`.

## Passo 4. Spec em arquivos

Crie `.dev/changes/<nome>/` (modelo em `references/modelos.md`):

- `proposta.md`: por quê, o que muda, o que fica fora, critérios de sucesso.
- `spec.md`: requisitos por comportamento, cada um com cenário **DADO / QUANDO / ENTÃO** testável.
- `design.md`: arquitetura, modelo de dados, contratos de API, ADRs, riscos.
- `tasks.md`: a **T1 é sempre "esqueleto em Docker"**: `Dockerfile`, `compose.yaml`, `.env.example`, `Makefile`, `/health` e um teste trivial passando via `make test`. Depois, tarefas **verticais** (tela + API + dado + teste), cada uma entregável sozinha, com critério de pronto e o teste que a prova.
- `.dev/features.json`: um item por cenário, todos `passes:false`.

Sem "TBD" no que é decisão. Pendência real vai numa lista "Perguntas abertas" no fim.

## Passo 5. Gate G1

Entregue ao usuário um resumo de 10 linhas: MVP, stack, 3 maiores riscos, nº de tarefas, e o que precisa decidir. Só avance após aprovação. Ajuste pedido: edite os arquivos, não refaça do zero.

## Qualidade da spec (confira no pente fino)

- Tarefa cabe numa sessão curta (um dia de trabalho humano ou menos).
- A T1 (Docker) existe e `design.md` diz como dev e prod diferem (override).
- O resumo do G1 mostra o diário de etapas e as alternativas descartadas.

Próximo: `dev-design` (se há interface) e depois construção tarefa a tarefa.
