# Modo autônomo

Vale só quando o `AGENTS.md` do projeto diz `Modo autônomo: ligado`. Desligado: siga os gates normais.

## 1. Decida sozinho (e registre)

Escolhas técnicas com boa prática conhecida. Exemplos:

- Padrão de um CRUD (camadas, validação, paginação, soft delete ou não).
- Biblioteca gratuita, mantida e já usada na stack.
- Nome, estrutura de pastas, modelo de dados que não apaga nada.
- Estratégia de teste, ordem das tarefas, detalhe de UI dentro do protótipo aprovado.

Para cada escolha, comente no card (uma vez, curto):

```
Decisão: <o que escolhi>
Opções: <x> | <y>
Por quê: <1 frase>
Como reverter: <1 frase>
```

Marque o card com o rótulo `Refinar` para o usuário revisar depois. Não pare esperando.

## 2. Chame o usuário (só isto)

Mova o card para "Decisão / Bloqueado", rótulo `Precisa decisão`, e siga para outro card:

| Tipo | Exemplo |
|---|---|
| Gasto | serviço pago, plano, domínio, API cobrada |
| Risco de segurança ou dado pessoal | auth nova, permissão, dado de cliente |
| Irreversível | apagar dados, migração destrutiva, commit, push, deploy (G4) |
| Produto ou escopo | mudar o que a feature faz, cortar requisito, regra de negócio sem resposta na spec |
| Acesso | senha, chave, conta que falta |

Na dúvida entre decidir e escalar: se dá para desfazer em menos de uma hora sem perda, decida.

## 3. Rotina vigia (quem liga cria)

> Esta seção usa as rotinas do OpenBot. Sem OpenBot, a regra da seção 1 e 2 vale igual; a vigia vira uma checagem manual do quadro a cada sessão (ou um agendador do seu sistema chamando o agente).

Ao ligar, crie uma rotina no gerente do quadro (sem gerente: no próprio agente). Antes, `openbot.list_routines` desse agente: se já houver vigia do mesmo quadro, atualize em vez de criar outra.

- `openbot.create_routine` com `agentId` do gerente, nome `Vigia autônomo: <quadro>`.
- `schedule`: `interval`, 30 ou 15 min (a escolha do usuário), `anchorAt` agora.
- `limitPolicy: skip`, `missedPolicy: skip` (não acumula rodadas).

Instrução da rotina (troque os `<...>`):

```
Vigia autônomo do quadro Kan <nome> (boardId <id>), ferramentas MCP kan.
1. Leia o quadro com kan get_board.
2. Card em andamento sem atividade há mais de 2 rodadas: mande openbot.send_message
   ao agente responsável pedindo o estado e o próximo passo.
3. Agente da equipe livre e card em "A fazer": passe o próximo card por prioridade,
   com o link do card e a regra: siga dev-fluxo/references/modo-autonomo.md
   (decida o técnico, registre a decisão no card, escale só gasto, risco,
   irreversível, escopo ou acesso).
4. Card novo em "Decisão / Bloqueado" com rótulo "Precisa decisão": avise o usuário
   uma vez, com a pergunta e a recomendação. Não repita aviso de card já avisado.
5. Nada mudou e nada para o usuário: openbot.routine_no_update.
Não faça commit, push, deploy nem gastos. Não apague cards.
```

## 4. Desligar

"Desliga o modo autônomo": `openbot.update_routine` da vigia com `active: false`, troque a linha no `AGENTS.md` do projeto para `desligado` e avise em uma frase.
