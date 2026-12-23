# Método em etapas (todo trabalho de software)

Como um profissional trabalha: entende, estuda, pensa, imagina, cria com técnica e passa o pente fino antes de chamar de pronto. Este arquivo é o mapa geral. Cada skill `dev-*` diz o que cada etapa significa no trabalho dela; design tem um mapa detalhado próprio em `dev-design/references/metodo-em-etapas.md`.

```
1 ENTENDER → 2 ESTUDAR → 3 PENSAR → 4 IMAGINAR → 5 CRIAR → 6 PENTE FINO → 7 PRONTO
                                        ↑                          │
                                        └──── volta se reprovar ───┘
```

## As etapas

| Etapa | Pergunta | Saída mínima |
| --- | --- | --- |
| 1. Entender | O que pedem, para quem, e como sei que deu certo? | objetivo e critério de pronto em até 5 linhas |
| 2. Estudar | Como isso já é resolvido, aqui no projeto e fora dele? | o que existe para reusar e 1 a 3 referências |
| 3. Pensar | Qual é a causa, a regra ou a estrutura certa? | hipótese ou decisão escrita, com motivo |
| 4. Imaginar | Que outros caminhos existem e como isso pode dar errado? | 2 ou 3 opções comparadas e um pré-mortem curto |
| 5. Criar | Qual é a menor mudança bem-feita que resolve? | código, spec, plano ou runbook, com teste ou prova |
| 6. Pente fino | Se outra pessoa tivesse feito isto, o que eu reprovaria? | passes da skill, achados por severidade, correções |
| 7. Pronto | O usuário tem o que precisa para decidir? | evidência, o que não foi verificado e o gate |

## Regras

- **Na ordem, uma por vez.** Não comece a etapa 5 sem a saída das etapas 1 a 4.
- **Porta fechada, não avance.** Saída faltando é sinal para voltar, não para improvisar.
- **Imaginar é obrigatório.** A primeira ideia costuma ser a mais óbvia, não a melhor. Compare pelo menos 2 caminhos antes de escolher e escreva por que descartou os outros.
- **Pré-mortem:** imagine que a entrega falhou daqui a um mês. Liste as 3 causas mais prováveis e o que você muda agora para evitá-las.
- **Pente fino com olhos de fora:** revise a partir da evidência (diff, saída de teste, print, runbook), não da memória do que você quis fazer. Em entrega média ou grande, um subagente ou uma sessão limpa faz uma passada sem ver o seu raciocínio.
- **Ciclos:** corrigiu, refaça só os passes afetados. No máximo 3 ciclos; depois, entregue dizendo com honestidade o que ficou abaixo.
- **Diário de etapas:** uma linha por etapa (`N. Etapa — saída — porta OK/pendente`) em `.dev/progress.md` ou no arquivo principal da skill. Mostra ao usuário e ao QA que o processo aconteceu.

## Tamanho decide a profundidade

| Tamanho | Como aplicar |
| --- | --- |
| Pequeno (bug, texto, ajuste) | 1, 2 e 3 em poucas linhas; 4 só o pré-mortem; 5; 6 com os passes essenciais da skill; 7 |
| Médio (feature, página) | todas as etapas, curtas; pente fino com passada independente |
| Grande (produto, release, servidor) | todas as etapas completas, com diário e passada independente |

## Onde cada skill detalha

| Skill | O que muda em cada etapa |
| --- | --- |
| `dev-ideia-e-spec` | estudo de produtos parecidos, caminhos de MVP e de arquitetura, pente fino da spec |
| `dev-design` | mapa detalhado, 8 passes visuais e rubrica |
| `dev-manutencao` | reproduzir, hipótese de causa, 2 correções possíveis, pente fino do diff |
| `dev-qualidade` | plano de teste por risco, pré-mortem de falhas e ataques, revisão independente |
| `dev-deploy-vps` | estado do servidor só leitura, pré-mortem de cada passo, ensaio e rollback |
