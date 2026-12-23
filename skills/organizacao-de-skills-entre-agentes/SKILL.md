---
name: Organização de skills entre agentes
description: "Organiza skills de agentes sem conflito: desativa ou guarda com
  backup antes de remover, confere duplicidade de comandos e funções e define
  quem comanda cada etapa. Use ao revisar, publicar ou limpar skills de
  agentes."
---

## Objetivo
Deixar o conjunto de skills de cada agente coerente: sem duplicidade, sem comandos conflitantes e sem remoção direta.

## Procedimento

1. **Inventário.** Liste as skills de cada agente e de cada pasta global (ex.: pasta do Claude, pasta do Codex). Anote nome, versão e descrição. Motivo: conflitos só aparecem quando se compara o conjunto inteiro.
2. **Verifique dependências antes de tocar em qualquer skill.** Procure, dentro das skills dos agentes, referências ao nome da skill candidata (ex.: busca por texto no conteúdo). Motivo: uma skill chamada por outra, quando removida, quebra o fluxo sem aviso.
3. **Escolha a ação, nesta ordem de preferência:**
   - Desativar pela plataforma, se ela permitir.
   - Se não permitir: copie a skill para uma pasta de guarda com a data no nome, confirme que a cópia está íntegra (mesmos arquivos, mesmo tamanho) e só então remova a original. Motivo: o usuário não aceita remoção direta, e a cópia permite restaurar.
   - Nunca apague sem cópia prévia.
4. **Detecte conflitos entre skills.** Para cada par de skills com função parecida, verifique:
   - Se dão o mesmo comando ou mandam usar a mesma ferramenta. Motivo: duas ordens diferentes para a mesma etapa geram comportamento imprevisível.
   - Se disputam o papel de guia de uma etapa (ex.: estilo visual versus design). Defina uma como comandante e a outra como apoio.
   - Se mandam usar "o fluxo" de forma ambígua, quando existem duas versões. Aponte uma única entrada.
   - Se um papel exige ação que o agente não pode executar (ex.: gerente que mandaria rodar testes). Substitua por pedir a prova a quem executou e conferir o resultado.
5. **Corrija as descrições.** Cada descrição deve dizer quando usar a skill e qual skill comanda a etapa. Motivo: é a descrição que o agente lê para decidir, então é ali que a precedência precisa estar.
6. **Publique e atualize.** Após editar, publique a versão corrigida e atualize apenas nos agentes que já a tinham. Motivo: instalar em agentes que não a usavam cria dependências novas sem pedido.
7. **Ordem de carga.** Quando skills de uma mesma trilha (ex.: marca) devem ser lidas em sequência, deixe a ordem explícita na descrição da primeira.
8. **Documente.** Registre a lista final, a versão de cada skill e o que foi guardado, em um arquivo compartilhado de referência.

## Armadilhas
- Não reinstale uma skill que já existe com o mesmo nome no agente: a plataforma recusa e pede renomear ou remover a antiga. Motivo: o nome precisa ser único por agente.
- Não desative skills de linguagem ou de qualidade que outra skill chama. Motivo: a skill dependente passa a falhar.
- Não mexa em pastas globais usadas por outros projetos sem confirmar quem as lê. Motivo: a remoção afeta agentes que você não está revisando.
- Não aposte em comportamento de um agente em turno ativo. Mudanças valem a partir do próximo turno. Motivo: o contexto já carregado não muda.
- Ao mover skills em massa, confirme a cópia antes de remover. Motivo: uma cópia parcial é perda silenciosa.

## Como o usuário quer o resultado
- Nada apagado sem cópia de guarda; preferência por desativar.
- Estado final coerente: sem duplicidade, sem comando conflitante, com precedência explícita.
- Relatório curto: o que mudou, o que foi guardado (com caminho), o que ficou de fora e por quê.

## Verificação
- Conte as skills antes e depois; a diferença deve bater com o que foi guardado ou desativado.
- Confirme que cada cópia de guarda existe e tem o mesmo conteúdo da original.
- Confirme que nenhuma skill restante cita uma skill removida.
- Confirme que a descrição de cada skill em conflito indica qual comanda.
