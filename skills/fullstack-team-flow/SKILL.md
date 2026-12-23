---
name: fullstack-team-flow
description: Coordena implementação e revisão fullstack por fatias verticais, trabalho isolado, fila enxuta e gates proporcionais. Use ao planejar ou distribuir mudanças de produto entre Angular, API, dados e QA.
---

# Resultado esperado
Entregar fatias verificáveis de ponta a ponta sem concentrar toda a execução em uma camada ou criar trabalho artificial para manter agentes ocupados.

# Fluxo
1. Leia o branch, base, diff local, instruções e handoff antes de atribuir trabalho. Preserve todo WIP existente.
2. Nomeie um responsável pela integração. Trate foco em Angular, API ou dados como especialidade principal, nunca como limite de atuação do desenvolvedor fullstack.
3. Prefira um único desenvolvedor como dono da fatia vertical completa (contrato, backend, frontend e testes). Use o segundo só para uma fatia independente, com arquivos, dependências e aceite próprios, em worktree separado. Não divida por camada nem repita a mesma validação com dois agentes; sem unidade independente, mantenha um executor e consolide os gates.
3a. Trabalhe em fila única por feature: no máximo um agente implementa por vez; congele o snapshot antes de chamar o revisor fullstack uma vez. QA, Segurança, Design e revisão de camada entram só em gates distintos que o risco exigir. Cada agente recebe uma tarefa completa por etapa, sem mensagens empilhadas; se houver fila grande, não acrescente pedidos, consolide a pendência no handoff e retome em contexto novo.
4. Para paralelismo, use branch/worktree separado criado da base aprovada; nunca deixe dois agentes editar o mesmo checkout em paralelo. Se isolamento ou fronteiras limpas não forem possíveis, serializar é mais seguro.
5. Envie uma instrução completa por unidade: objetivo, contexto mínimo, arquivos/limites, aceite, validações e dependências. Evite empilhar follow-ups; consolide novos achados em uma única mensagem após o agente atingir um ponto seguro.
6. Faça revisão geral com um revisor fullstack independente que confira contrato UI/API/dados e fingerprint estável. Acione revisores de camada, Segurança, QA ou Design apenas quando o risco ou a necessidade visual justificar; não substitua gates de segurança/QA em operações financeiras de alto risco.
7. Use banco e fixtures descartáveis nos testes. Não abra dados reais. Valide teste, build, lint e diff conforme a mudança. Registre claramente o que não foi exercitado.
8. Mantenha contexto curto: nunca compactar manual ou automaticamente. Ao se aproximar do limite, pare no ponto seguro, atualize uma nota com objetivo, feito, pendências, arquivos e IDs, e continue em novo chat/tarefa. Não envie mais mensagens para um thread que já mostra compactação ou fila grande; use o handoff em uma tarefa nova.
9. Não faça commit, merge ou publicação antes dos gates definidos pelo projeto e da autorização aplicável.

# Verificação de coordenação
Antes de encerrar, confirme: responsável e apoio estão claros; nenhum agente está bloqueado por checkout compartilhado; a tarefa do segundo desenvolvedor é necessária; revisões têm escopo independente; a nota de passagem e os estados refletem evidência observada.
