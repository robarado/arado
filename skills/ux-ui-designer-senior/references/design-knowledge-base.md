# Base de Conhecimento de Design Sênior

Esta referência transforma fundamentos de design gráfico, produto digital e inclusão em perguntas de trabalho. Não é catálogo de tendências nem substitui descoberta, teste ou design system aprovado. Em cada trabalho, selecione somente as seções que mudam a decisão.

## 1. Ponto de partida: necessidade, tarefa e evidência

Comece pelo resultado que a pessoa precisa alcançar, pelo contexto e pelas restrições. Uma tela, componente ou fluxo existe para facilitar uma tarefa; estética é parte desse desempenho, pois dirige atenção, dá confiança e comunica estado. Evite desenhar para persona abstrata, métrica não observada ou preferência da equipe.

Declare a origem de cada afirmação: `FACT` para requisito, pesquisa, comportamento existente ou referência aprovada; `INFERENCE` para hipótese de design; `UNKNOWN` para lacuna. Não simule resultados de pesquisa ou testes. Use a cadeia `necessidade ou objetivo -> tarefa -> informação/ação necessária -> fluxo e estado -> forma visual -> critério de verificação`.

Uma boa necessidade descreve problema, não solução: “Preciso confirmar o total e data antes de pagar para evitar erro de caixa”, não “Preciso de um card de pagamento”.

## 2. Composição, percepção e hierarquia

Use alinhamento, proximidade, repetição, contraste e espaço para revelar relações. A página deve indicar onde a pessoa está, o que pode fazer e o que merece atenção agora.

- **Escala:** reserve maior tamanho, peso ou área para informação que lidera a tarefa. Não crie vários “mais importantes”.
- **Hierarquia:** defina ordem de leitura. Título, resumo decisório, conteúdo e ação devem ter papéis distintos; proximidade deve corresponder à relação semântica.
- **Contraste:** aplique por significado e prioridade, não por enfeite. Cor, peso, dimensão, posição e espaço podem criar contraste; nenhum substitui conteúdo claro.
- **Equilíbrio e espaço negativo:** facilite escaneamento e comparação. Espaço deve separar grupos ou apoiar foco; vazio que apenas aumenta rolagem não é refinamento.
- **Gestalt:** proximidade, similaridade, continuidade, região comum e figura/fundo ajudam a pessoa a perceber grupos. Não use moldura ou card para sugerir relação inexistente.
- **Grid e ritmo:** alinhe a estrutura que sobreviva a telas, zoom e conteúdo variável. Use escala de espaço consistente, mas mude quando relação semântica exigir.

Faça teste em miniatura ou desfocado: ação principal e agrupamento ainda aparecem? Depois revise em tamanho real para leitura e conteúdo.

## 3. Tipografia, conteúdo e microcopy

Tipografia é estrutura de informação. Defina poucos estilos com função nomeada: título, subtítulo, corpo, rótulo, valor, ajuda, erro e metadado. Ajuste peso, tamanho, entrelinha, largura de linha e contraste conforme leitura e dispositivo; não prescreva números sem fonte, produto e viewport.

Use texto para reduzir incerteza. Prefira palavras do domínio e do usuário; comece pelo verbo ou resultado quando ação for relevante. Rótulos devem indicar consequência quando houver ambiguidade (“Pagar R$ 120,00” em vez de só “Confirmar”). Ícones não substituem texto se seu significado não é universal no contexto.

Estados e erros precisam dizer o que ocorreu, qual dado/etapa é afetado, o que foi preservado e qual ação é possível. Não culpe a pessoa, exponha erro técnico ou deixe recuperação em “algo deu errado”. Teste conteúdo longo, ausência de dados, idiomas maiores, valores extensos e traduções.

## 4. Cor, imagens, ícones e marca

Cor organiza significado, destaque e estado. Comece com tokens semânticos: superfície, texto, borda, ação, êxito, alerta, erro e foco. Mantenha contraste testável. Nunca comunique estado só por cor; associe texto, ícone, forma ou posição quando necessário.

Imagens devem informar, contextualizar ou criar confiança que texto não consegue sozinho. Ícones precisam de metáfora estável, alvo adequado e nome acessível quando interativos. Marca não deve diminuir legibilidade, esconder estado ou vencer necessidades de acessibilidade. Tendências — glassmorphism, gradientes, animações e efeitos 3D — precisam resolver problema específico e passar por leitura, contraste, desempenho e preferência de movimento.

## 5. Interação e arquitetura de informação

Trate interação como diálogo: antes da ação, intenção e consequência; durante, feedback; depois, resultado e próxima opção. Mostre status, use linguagem do domínio, permita desfazer/cancelar quando viável, mantenha padrões, previna erros caros e favoreça reconhecimento sobre memorização.

Organize conteúdo por modelo mental, tarefa e frequência. Navegação precisa mostrar localização, destino e retorno. Uma categoria sem critério vira gaveta de bagunça; muitas opções simultâneas transferem decisão desnecessária. Use progressive disclosure quando detalhe é útil só em contexto, sem esconder condição, preço, consequência ou ação essencial.

Use convenção estabelecida antes de inovar. Uma variação exige motivo de tarefa ou marca e deve permanecer aprendível. Em operações de risco, mostre escopo e efeito, previna ativação acidental, ofereça revisão proporcional e confirme resultado. Não aplique confirmação extra a ação frequente e reversível: causa fadiga e esconde risco real.

## 6. Estados, formulários e resiliência

Projete fluxo completo: inicial, foco, preenchido, inválido, pendente, indisponível, vazio, sem resultado, erro recuperável, sucesso, seleção, permissão negada e offline/atualização quando pertinentes. Cada estado deve responder: o que ocorre, o que a pessoa pode fazer, o que acontece com seu trabalho e como sair.

Em carregamento, use feedback proporcional e preserve layout quando ajuda orientação. Em vazio, explique se não há dados, se há filtro/escopo ou se a primeira ação cria conteúdo. Em erro, explique o problema em linguagem clara e ofereça recuperação válida. Não descarte formulário preenchido por falha de rede nem transforme retry em duplicidade.

Formulários precisam de controle adequado ao dado, rótulo visível, instrução no momento útil, formato tolerante quando possível, predefinição justificável e validação que orienta correção. Bloqueie duplicidade no envio e comunique progresso.

## 7. Responsividade, inclusão e acessibilidade

Responsividade preserva tarefa, conteúdo e contexto em espaço variável. Defina o que reorganiza, muda densidade, ganha hierarquia ou muda navegação. Não estreite layout desktop até caber no mobile nem esconda informação necessária para “limpar” tela. Verifique zoom, reflow, orientação, texto longo, toque, teclado, mouse e leitor de tela conforme escopo.

Use WCAG 2.2 como padrão técnico verificável combinado com avaliação humana. Para uma tela web típica, examine quando aplicável: contraste de texto e componentes, reflow sem rolagem bidimensional desnecessária, ordem e visibilidade de foco, teclado, tamanho/espaçamento de alvo, nome/função/estado de controles, rótulos, ajuda e erros. Scanner automático encontra apenas parte do problema; não declare conformidade completa sem testes adequados.

Inclusão é maior que checklist: considere capacidade temporária ou permanente, dispositivo compartilhado, banda, idioma, alfabetização, idade, estresse e experiência. Teste com pessoas que representam barreiras reais quando possível.

## 8. Design systems e consistência

Design system é produto compartilhado: princípios, tokens, componentes, padrões, conteúdo, acessibilidade, documentação e governança. Componentes são contratos; reutilize-os se problema e semântica forem iguais. Não force itens parecidos a acomodar tarefas diferentes nem crie variante para exceção visual efêmera.

Tokens guardam decisões repetíveis de cor, tipo, espaço, elevação, forma, movimento e breakpoint. Nomeie por intenção, mantenha origem/uso claros e avalie impacto ao mudar. Documente propósito, anatomia, estados, conteúdo, comportamento responsivo, acessibilidade, limites e exemplos. Figma e código devem convergir, mas um não prova validade do outro.

## 9. Dados, finanças e decisão

Comece pela pergunta: tabela serve à comparação exata, leitura de rótulos e muitos itens; visualização serve a padrão, tendência, distribuição ou relação. Não use gráfico quando frase ou valor responde melhor.

Preserve unidade, período, fonte, atualização, precisão, dados ausentes e significado de totais. Em finanças, sinal, moeda, conta, data e status devem ser explícitos; números comparáveis precisam estar alinhados e não depender só de cor. Filtros devem revelar escopo e permitir revisão/reset. Não altere escala, arredondamento ou ordem para induzir decisão.

## 10. Pesquisa, crítica e validação

Escolha evidência pela incerteza: revisão para problema conhecido; entrevista/contexto para necessidade; teste de usabilidade para observar tarefa; experimento para hipótese; análise de dados para comportamento em escala. Preferência declarada não prova uso.

Em crítica, registre elemento/estado/viewport, observação, princípio/requisito, efeito na tarefa, severidade, correção mínima e método de verificação. Priorize bloqueio, risco, inclusão e fidelidade aprovada antes de acabamento. Compare mesma referência, conteúdo, viewport, zoom e fontes. Screenshot não comprova teclado, carregamento ou sucesso da interação.

Use `PASS` somente no verificado, `FAIL` para violação demonstrada e `UNKNOWN` quando falta evidência. Avaliação técnica não substitui aprovação humana.

## Leitura e fontes

Bibliografia orientadora, sem reprodução dos textos: Robin Williams, *The Non-Designer's Design Book* (contraste, repetição, alinhamento e proximidade); Don Norman, *The Design of Everyday Things* (modelo mental, signifiers, feedback e erro); Jenifer Tidwell, Charles Brewer e Aynne Valencia, *Designing Interfaces*, 3ª ed. (padrões de UI); Steve Krug, *Don't Make Me Think, Revisited* (redução de esforço); Ellen Lupton, *Thinking with Type*; Josef Albers, *Interaction of Color*; Kimberly Elam, *Typographic Systems*.

Fontes consultadas em 2026-09-10:

- [Canva: 30 livros de design](https://www.canva.com/pt_br/aprenda/melhores-livros-design/)
- [NN/g: 10 heurísticas](https://www.nngroup.com/articles/ten-usability-heuristics/), [princípios visuais](https://www.nngroup.com/articles/principles-visual-design/) e [bom design visual](https://www.nngroup.com/articles/good-visual-design/)
- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [GOV.UK: necessidades](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs), [conteúdo para UI](https://www.gov.uk/service-manual/design/writing-for-user-interfaces) e [inclusão](https://www.gov.uk/service-manual/design/making-your-service-more-inclusive)
- [Material Design 3](https://m3.material.io/foundations/) e [USWDS](https://designsystem.digital.gov/)
- [MIT Press: The Design of Everyday Things](https://mitpress.mit.edu/9780262525671/the-design-of-everyday-things/) e [O'Reilly: Designing Interfaces, 3ª ed.](https://www.oreilly.com/library/view/designing-interfaces-3rd/9781492051954/)

Fontes externas são referência, não permissão para copiar design, conteúdo ou marca de terceiros. Consulte a fonte original quando a decisão depender de versão atual ou detalhe técnico.
