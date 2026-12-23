# Sinais de resultado genérico de IA

Lista de calibragem, não de proibição cega. **Onde o brief fixa a direção visual, o brief ganha**, inclusive quando pede um destes looks. A lista vale para os eixos que o brief deixou livres: não gaste liberdade em default.

## 1. Combinações já saturadas

1. Fundo creme quente (perto de `#F4F1EA`) + display serifado de alto contraste + acento terracota/argila (perto de `#D97757`). Esse acento é o da própria interação do Claude; em brief de cliente, ele denuncia a origem.
2. Fundo quase-preto com um único acento ácido — verde-limão ou vermelhão.
3. Diagramação de jornal: fios capilares, raio zero em tudo, colunas densas de texto.
4. Kit de cards SaaS: conteúdo picado em cards idênticos, um único raio para toda a hierarquia, a mesma sombra cinza mole (`rgba(0,0,0,.1)`) embaixo de cada um e lavagem de gradiente como decoração.
5. Cromo de template que aparece em qualquer assunto:
   - eyebrow em CAIXA ALTA espaçada acima de todo título;
   - meta unida por ponto médio — `A · B · C`;
   - rótulo no formato `PALAVRA — fragmento` com travessão espaçado;
   - quase-preto tingido (`#0B0B0B`, `#111`) no lugar de preto;
   - monoespaçada para todo rótulo pequeno de dado;
   - `→` colado no fim do texto de link e de botão.
6. Centralização em excesso, gradiente roxo, raio arredondado uniforme e Inter como fonte-padrão.
7. Segunda onda (o que a IA faz quando mandam evitar a primeira): pílula com borda escura em todo botão, aba e etiqueta; cartão com faixa de cor no topo ou à esquerda; janela de mentira com três bolinhas; barras cinza no lugar de conteúdo; sombra dura deslocada e colorida; borda tracejada em cartão comum; "Ver completo" com ícone em círculo repetido em toda seção.

Para medir em vez de achar, use a [auditoria de sinais](auditoria-de-sinais.md).

Preset de tema pronto e kit de componentes padrão (shadcn/ui e equivalentes) são camada de conveniência, não ponto de partida de direção visual: eles empurram para a mesma cara. Use como último recurso e só quando o projeto já os adota.

## 2. Tells tipográficos

- Acentuar uma única palavra do título em itálico, negrito ou outra cor.
- CAIXA ALTA para rótulos.
- Rótulo tipográfico desnecessário acima do conteúdo que já se explica.
- Marcadores `01 / 02 / 03` onde não existe sequência real. Antes de numerar, confirme que o conteúdo é mesmo uma sequência.
- Mais de duas famílias, ou duas famílias que não se distinguem de verdade.
- As famílias que você usaria em qualquer outro projeto, escolhidas por hábito.
- Linha de texto acima de ~80 caracteres. Serifada aceita linha pouco mais longa, com entrelinha maior.

Escala tipográfica com proporção deliberada (referência clássica: *The Elements of Typographic Style*), e tratamento tipográfico como parte ativa da composição, não como texto despejado numa grade.

## 3. Estrutura é informação

Contorno, borda, numeração, eyebrow, divisor e badge codificam informação. Quando não codificam nada, saem. Hierarquia se faz com tamanho, espaço e contraste — não com cor sozinha.

## 4. Movimento

- Entrada `fade-and-slide-up` igual em cada seção mais transição de hover igual em cada card é o default genérico e lê como IA. O problema é a repetição, não o movimento.
- Cada seção tem o seu momento assinatura, diferente dos outros, pela regra do [efeito UAU](efeito-uau.md). Um momento por seção, bem feito, vale mais que efeito espalhado.
- Movimento que responde a uma ação do usuário é bem-vindo: ele explica o que aconteceu.
- Use tokens de movimento compartilhados, anime só `transform` e `opacity`, saída em 60–70% da entrada, stagger de 30–50 ms, interação em 80–150 ms.
- Respeite `prefers-reduced-motion`.

## 5. Proibições de processo

Não imponha gradiente, glassmorphism, card, espaço excessivo, animação de catálogo (o momento de cada seção nasce do assunto, ver [efeito UAU](efeito-uau.md)), fonte da moda ou uma grade universal. Tendência precisa resolver um problema nomeado. Não transfira solução entre domínios sem explicar o problema que ela resolve.

Em sistema financeiro, preserve precisão, sinal, moeda, período, unidade e significado de totais; alinhe números para comparação e não esconda dado importante só para reduzir densidade. Em e-commerce, priorize condição real da compra e escolha de variantes.

## 6. Contenção

Gaste a ousadia em um momento por seção, cada um diferente (ver [efeito UAU](efeito-uau.md)), e nunca empilhe efeitos na mesma seção. Na dúvida, tire um acessório. O piso de qualidade — responsivo no mobile, foco de teclado visível, movimento reduzido respeitado, contraste suficiente, paleta harmônica — não se anuncia no texto da entrega: ele simplesmente existe.

Cuidado com CSS que se anula: regra de seção genérica contra regra de bloco específico, padding e margin disputando o mesmo espaço entre seções.

## 7. Conteúdo é design

- Palavra é conteúdo de design, não enfeite. Escreva da perspectiva de quem usa: a pessoa gerencia notificações, não configura webhook.
- Voz ativa. Frase em sentence case. Sem enchimento. Cada elemento faz exatamente um trabalho.
- CTA diz o que acontece: "Salvar alterações", não "Enviar". A ação mantém o mesmo nome ao longo do fluxo (Publicar → "Publicado").
- Falha e vazio são momentos de direção, não de humor: erro não se desculpa e nunca é vago sobre o que aconteceu; tela vazia é convite para agir.
- Sem emoji no lugar de ícone.

## 8. Testes de calibragem

- **Antes de produzir:** trabalhe mentalmente um brief parecido e veja se chega no mesmo lugar. Se chegar, a decisão é default — revise e diga o que mudou e por quê.
- **Depois de produzir:** olhe o screenshot e critique como crítico externo. Uma imagem vale mil tokens.
- **No refino:** se o instinto é acrescentar mais um elemento, pare e pergunte como deixar melhor o que já está lá.
- Guarde nota do que já foi tentado, para não repetir alternativa descartada.

## 9. Auditoria

Quando a tarefa é refinar, dar acabamento ou auditar, rode um passe explícito de hierarquia, clareza, tipografia, espaçamento, densidade, consistência de tokens e componentes **e sinais de resultado genérico de IA**. Só aplique quando houver ganho concreto; caso contrário registre `POLISH_PASS: NOT_NEEDED`. Um relatório pode ter zero achados — não invente defeito para parecer exigente.

## Fontes

Síntese própria a partir da skill `frontend-design` (clusters saturados, tells tipográficos, dois passes, contenção, escrita), `canvas-design` (refinar em vez de acrescentar) e `web-artifacts-builder` (centralização, gradiente roxo, raio uniforme, Inter) de [anthropics/skills](https://github.com/anthropics/skills); `ux-ui-designer-senior` e `design-critic-senior` do devflow-unified (proibições de processo, decisões contextuais, passe de polimento); regras de movimento e ícones de [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill).
