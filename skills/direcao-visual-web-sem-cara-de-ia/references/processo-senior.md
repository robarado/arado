# Processo sênior: criação, refinamento, crítica e handoff

## Precedência de decisão

1. decisão humana explícita mais recente;
2. design aprovado para o alvo exato (Figma, Doop, comp aprovado);
3. requisito e comportamento confirmado;
4. design system, componentes e tokens existentes;
5. referência externa;
6. inferência.

Uma melhoria que conflita com alvo aprovado vira proposta separada. Não mude silenciosamente o alvo de fidelidade.

## Modos

- Pedido de desenhar → crie proposta.
- Pedido de auditar → diagnostique, não redesenhe.
- Design existente → refine apenas a área solicitada.
- Código só com pedido correspondente. Editar arquivo de design de terceiro exige autorização para essa ação.

## As 8 etapas

Quando `dev-design` está instalada, a ordem geral é a dela (`references/metodo-em-etapas.md`: Entender → Estudar → Pensar → Imaginar → Criar → Pente fino → Pronto). As 8 etapas abaixo são o detalhe de refinamento usado nas etapas Criar e Pente fino.

1. **Inspecione** a tela ou o fluxo real, ou o nó exato do design aprovado, antes de propor refinamento específico. Registre fonte, estado, viewport e data. Sem imagem ou renderização, faça diagnóstico estrutural e marque a avaliação visual como `UNKNOWN`.
2. **Separe** observação, problema de quem usa e proposta. Defina a ação principal, a informação que sustenta a decisão e o conteúdo secundário. Descreva entrada, sucesso, erro, cancelamento e retorno do fluxo.
3. **Respeite a precedência** acima. Não invente funcionalidade a partir de imagem.
4. **Preserve** marca, componentes e tokens. Para direção nova e aberta, compare no máximo três alternativas materialmente diferentes e recomende uma com justificativa. Não produza alternativas para ajuste pequeno ou tela já aprovada.
5. **Refine** composição, alinhamento, escala tipográfica, ritmo de espaçamento, contraste, densidade, ícones, imagens e microcopy pela rubrica abaixo. Explique qual problema cada mudança resolve.
6. **Especifique estados** pertinentes com conteúdo realista.
7. **Defina responsividade** por necessidade de conteúdo.
8. **Passe crítico final:** resolva primeiro o que impede a tarefa, depois o acabamento. Reinspecione o que mudou e encerre nos critérios do escopo.

## Rubrica de refinamento

Use só as dimensões pertinentes ao objetivo da tela. Julgue por evidência e consequência para a tarefa, não por estética universal.

| Dimensão | Pergunta que muda a decisão | Evidência esperada |
| --- | --- | --- |
| Hierarquia | A pessoa entende o que é a tela, o que importa e a próxima ação? Destaques competem? | ordem visual, peso relativo, tarefa |
| Informação e confiança | Há informação suficiente antes de decidir? Custo, condição e consequência estão claros? | conteúdo real e contexto da decisão |
| Composição | Alinhamento, proximidade e espaço comunicam grupos e relações? | comparação visual e medidas |
| Tipografia | Título, corpo, rótulo e valor têm função consistente? A quebra preserva o sentido? | família, peso, tamanho, entrelinha; teste com texto longo |
| Cor e superfície | Contraste, cor semântica, borda e sombra sustentam a hierarquia? | tokens e contraste medido; sinal que não depende só de cor |
| Controles | A ação principal é encontrável? Ícone tem sentido e controle parece acionável? | estado, rótulo, alvo, foco, comportamento observado |
| Densidade | A tela permite ler e comparar com o volume real de dados? | dados representativos por dispositivo |
| Estados | A pessoa sabe o que ocorreu e como continuar? | loading, vazio, erro, sucesso, indisponível |
| Responsividade | Conteúdo e ação sobrevivem a largura reduzida, zoom e texto longo? | renderização nos dispositivos do escopo |
| Acessibilidade | Teclado, foco, nome e mensagem permitem concluir a tarefa? | interação real, semântica, verificação aplicável |
| Acabamento | Raio, ícone, espaçamento e microcopy mantêm coerência? | comparação com componentes e tokens aprovados |

## Estados com conteúdo realista

Especifique: loading, vazio, erro recuperável, sucesso, indisponível, selecionado, foco.

Teste cada um com: texto longo, nome muito curto, quantidade e valor grandes, tradução mais extensa, informação ausente, lista com um único item e lista com volume real. Prefira quebra de linha a truncamento; quando truncar, dê acesso ao valor completo.

## Responsividade por conteúdo

Defina o que reorganiza, quebra linha, recolhe ou ganha navegação própria. Preserve a informação essencial e **não esconda ação para o layout caber**. Não assuma mobile-first nem desktop-first nem breakpoint universal: derive do conteúdo e do dispositivo do escopo. Considere teclado, zoom e toque.

## Crítica e auditoria

Cada achado traz: tela ou elemento, evidência observada, efeito em quem usa, severidade, mudança proposta e condição de verificação. Severidade: `Crítica` (impede a tarefa), `Alta`, `Média`, `Baixa` (acabamento). Classifique a origem: `REQUIREMENT_GAP`, `DESIGN_DEFECT`, `IMPLEMENTATION_DEFECT`, `EVIDENCE_GAP`.

Resultado por item: `PASS`, `FAIL` ou `UNKNOWN`. Se uma validação obrigatória ficou `UNKNOWN`, o relatório é `INCOMPLETE`, não aprovado. Relatório com zero achados é resultado legítimo.

## Handoff

Entregue objetivo, diagnóstico priorizado, direção recomendada, delta entre atual e proposto, componentes e tokens reutilizados, estados, comportamento responsivo, microcopy e critérios de aceitação verificáveis. Diga como validar a tarefa de quem usa e a fidelidade da implementação.

Critério bom: *"Ao falhar o salvamento, o formulário preserva os dados, identifica o problema e permite tentar novamente sem duplicar o envio."* Critério ruim: *"experiência intuitiva e premium."*

Marque o dono do artefato e a revisão quando houver escrita em canvas ou arquivo de design compartilhado; durante a etapa, só o dono altera a proposta visual — crítica, frontend e QA devolvem achados.

## Fontes

Síntese própria a partir das skills `design`, `ux-ui-designer-senior` (+ `senior-rubric.md`) e `design-critic-senior` do plugin devflow-unified, e da skill `frontend-design` de [anthropics/skills](https://github.com/anthropics/skills).
