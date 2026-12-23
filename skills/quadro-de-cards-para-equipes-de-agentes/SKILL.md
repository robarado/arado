---
name: Quadro de cards para equipes de agentes
description: Prepara um projeto para equipes de agentes trabalharem por cards (Kanban), com especificação por tela, faixas sem conflito, regras anti-loop e ativação em ondas. Use ao começar um projeto, organizar backlog em cards, avaliar quantas equipes rodar em paralelo ou preparar uma equipe nova.
example-prompt: Organize este projeto em cards no quadro, com uma tarefa bem especificada para cada tela, e diga quantas equipes podem trabalhar ao mesmo tempo.
---

# Quadro de cards para equipes de agentes

Resultado: cada tarefa vira um card que um agente executa sem perguntar, sem pisar no trabalho de outro e sem entrar em loop. Esta fase só planeja: não codar.

## Ordem de trabalho
1. **Inventário.** Liste todas as telas ou entregas (protótipo, rotas, pendências, trabalho aberto em branches). Cada uma recebe um identificador. No fim, 100% delas precisam estar em algum card.
2. **Faixas.** Agrupe por pasta de código. Faixa = conjunto de arquivos que só uma equipe edita por vez. Marque o que é compartilhado (componentes comuns, rotas, estilos, migrações): isso é uma faixa exclusiva, feita antes e sozinha.
3. **Base primeiro.** Se os testes são instáveis ou falta fundação visual, isso vira o primeiro card e os demais dependem dele.
4. **Especificação.** Um arquivo de dados por área (JSON) com os campos de [references/modelo-card.md](references/modelo-card.md). Leia o código antes de citar arquivos.
5. **Validação automática antes de publicar:** identificadores únicos, toda tela coberta uma única vez, dependências existentes, todo caminho de arquivo citado existe (ou está marcado como novo), descrição dentro do limite do quadro.
6. **Imagens.** Anexe ou cite uma imagem de referência por tela. Se for comparação lado a lado, diga qual lado é o alvo.
7. **Publicar** de forma repetível: um script que guarda o que já criou, para retomar sem duplicar. Respeite o limite de pedidos do servidor. No fim, conte os cards no quadro e procure duplicados.
8. **Preparar as equipes:** um guia comum (ambiente, armadilhas já descobertas, segurança), um protocolo do quadro, um arquivo de donos (faixas, portas, bancos, slots) e um ponteiro para eles nas instruções de cada agente. Copie as skills úteis da equipe mais experiente.
9. **Relatar** ao dono do produto: números por equipe, o que está liberado, quais decisões destravam mais cards e o que não foi conferido.

## Colunas
Decisão / Bloqueado, Backlog, Fila de Espera, Atuando, Review, QA, Merge, Concluído. Diga quem move para cada uma. Fila curta; no máximo 1 card em Atuando por equipe.

## Quantas equipes em paralelo
- Conte quantos cards ficam liberados por equipe **sem** nenhuma decisão pendente.
- Procure arquivos repetidos entre faixas; cada um precisa de dependência que o serialize.
- Ache o gargalo único (bateria de testes, merge, máquina, banco). Mais equipes que o gargalo aguenta só criam fila.
- Ative em ondas: uma equipe faz a base, depois entram algumas, depois o resto se a fila continuar curta. Defina o gatilho para reduzir (arquivo fora da faixa, colisão de porta ou banco, falhas novas por carga, loop).
- Cada equipe tem worktree, portas, banco descartável e faixa de numeração de migração próprios.

## Regras anti-loop (colocar em todo card)
- A mesma falha 2 vezes: parar, escrever a causa e mover para Bloqueado.
- Máximo de 3 passadas de QA por tela.
- Dúvida de produto: seguir a decisão padrão escrita no card e anotar.
- Pronto = evidência (commit, resultado dos testes, capturas). Sem evidência, não está pronto.
- Recursos únicos são reservados por script com fila, nunca por mensagens entre agentes.

## Cuidados
- Contas de agentes no quadro sem senha guardada e sem dado pessoal. Se todos usam a mesma chave, o comentário começa com `[Equipe · Papel]`.
- Nada de segredo ou dado real em card, imagem ou guia.
- Merge, push, publicação, envio, pagamento e exclusão continuam pedindo confirmação.
- Use o menor modelo que resolve: um card bem escrito permite modelo menor; design e arquitetura pedem o maior.
