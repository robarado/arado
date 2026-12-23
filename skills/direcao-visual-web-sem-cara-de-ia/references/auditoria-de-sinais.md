# Auditoria de sinais: contar, não achar

Saber a lista de sinais não basta: na prática, a página sai com eles do mesmo jeito. Este passe mede antes de entregar. Rode em toda criação, redesign ou refino de tela web, depois do screenshot e antes de mostrar ao humano.

Nenhum sinal sozinho prova nada; o acúmulo é o que denuncia. O brief do cliente vence: se ele pediu um destes tratamentos, registre `PEDIDO DO BRIEF` e siga.

## 1. Rode o contador

`scripts/contar-sinais-ia.js` devolve um JSON com as contagens da página aberta, na largura de 1440 px.

- Navegador do agente: `evaluate` com o conteúdo do arquivo.
- Playwright: `page.evaluate(conteudo_do_arquivo)`.
- Doop: exporte o frame para HTML local e rode lá, ou faça a contagem à mão com a tabela abaixo.

Cole o JSON na entrega. Sem ele, a auditoria não foi feita.

## 2. Limites por página

| Medida do script | Limite | Por quê |
| --- | --- | --- |
| `rotulosEspacados` | até 3 na página toda | Rótulo pequeno e espaçado acima de todo título repete o título e compete com ele, em qualquer caixa |
| `rotulosMonoForaDeCodigo` | até 5 | Mono é para código e dado tabular, não para enfeitar rótulo |
| `pctPilula` | até 25%, ou 1 papel só com pílula | Ver §3: forma tem que dizer o papel |
| `bordaDeAcentoTopoOuEsquerda` | 0, ou só quando a cor indica status | É o sinal de IA mais citado nas auditorias públicas |
| `barrasEsqueletoFalsas` | 0 na entrega | Barra cinza no lugar de texto é ilustração que não mostra nada |
| `numeracao0X` | só numa sequência real, uma vez | 01, 02, 03 em seção que não é passo é enfeite; conta também selo feito por contador de CSS |
| `iconesEmCirculo` | 0 | Seta dentro de círculo ao lado de link ou resumo é cromo de template |
| `informacaoComCaraDeBotao` | 0 | Etiqueta com borda e altura de botão que não clica engana quem usa |
| `bordasTracejadas` | até 2, e só com sentido (rascunho, área de soltar) | Tracejado em todo cartão vira ruído |
| `raiosDistintos` | até 4 valores | Mais que isso é falta de sistema |
| `elementosComSombra` | só o que flutua (menu, gaveta, modal, barra fixa) | Sombra em todo cartão achata a hierarquia |
| `rotulosRepetidos4xOuMais` | nenhum rótulo genérico 4 vezes ou mais | "Ver completo" 17 vezes não diz o que abre |
| `prefixoGenericoRepetido4xOuMais` | nenhum começo genérico 4 vezes ou mais no texto visível | "Ver completo: Regras", "Ver completo: Teste" é o mesmo vício com sufixo |
| `travessoes` | até 2 | Travessão em excesso é marca de texto gerado |

Acima do limite, corrija ou escreva por que fica (uma linha por item). "Faz parte do estilo" não é motivo.

**O número é um sintoma, não a meta.** Trocar caixa alta por minúscula com o mesmo espaçamento, pílula por retângulo com a mesma borda, ou "Ver completo" por "Ver X" com o mesmo ícone em círculo baixa a contagem e deixa o problema. A correção só vale quando o papel muda: o rótulo sai porque o título já diz, a etiqueta perde a cara de botão porque não clica, o link vira texto. Depois de baixar os números, olhe o screenshot de novo e pergunte, item por item, se o papel mudou.

## 3. Botões, links e controles (sinais que o script só aponta)

A forma diz o papel. Ação, escolha e informação precisam de formas diferentes:

| Papel | Exemplo | Forma |
| --- | --- | --- |
| Ação | Instalar, Copiar, Rodar | Botão: preenchido (primário) ou contorno (secundário) |
| Escolha | abas, filtros, segmentos | Segmento ou aba, com estado selecionado claro (fundo, não só borda mais grossa) |
| Informação | tag, status, versão | Texto ou etiqueta pequena sem cara de botão, sem hover |
| Navegação no texto | leia mais, ver regra | Link de texto sublinhado, sem ícone em círculo |

Reprova:

- **Tudo em pílula**: botão, aba, filtro, tag e status com o mesmo raio cheio e a mesma borda escura. O olho não sabe o que clica.
- **Botão falso**: botão desenhado dentro de ilustração ou mockup ("Dar o OK" que não faz nada) com a mesma cara do botão real.
- **Peso igual**: mais de um primário por vista, ou todos os botões em contorno do mesmo peso.
- **Ícone em círculo após link de texto** (`Ver completo ⊙›`), setas de carrossel em círculo contornado, ponto colorido antes de toda etiqueta. Ponto de cor só quando a cor é legenda, como a cor de uma linha.
- **Rótulo genérico repetido**: use verbo e objeto ("Ler a regra", "Abrir a skill dev-design") ou torne o cartão inteiro clicável com um rótulo só. Pôr sufixo no rótulo genérico ("Ver completo: Regras") não resolve: diga o que abre ("Por que as regras valem em todas as linhas"). Prefixo repetido só no `aria-label` está ok.
- **Estado selecionado fraco**: só borda mais grossa ou só cor diferente. Use fundo cheio, peso e `aria-pressed` ou `aria-selected`.

## 4. Ilustração falsa e moldura repetida

- Janela com três bolinhas (●●●) e barra de título: no máximo uma por página, e só se mostra tela real.
- Ilustração feita de barras cinza, caixas vazias e bolinhas de cor não mostra o produto. Use print real, trecho real de texto ou código, ou um desenho que explique algo.
- Sombra dura deslocada e colorida (estilo neobrutalista) em mais de um elemento.
- Bloco "bilhete", "terminal" ou "cartão de app" repetido em várias seções com o mesmo conteúdo.

## 5. Ritmo de seções

Leia a página de cima a baixo só pelos screenshots e anote o esqueleto de cada seção (por exemplo: rótulo + título gigante à esquerda + frase à direita + link). Se o mesmo esqueleto aparece em mais de 3 seções seguidas, a página é um template. Varie: uma seção sem título gigante, uma com mídia de borda a borda, uma só de texto curto, uma densa.

Título gigante em toda seção também cansa. Reserve a escala máxima para o herói e no máximo mais um momento.

## 6. Registro na entrega

```
AUDITORIA DE SINAIS (1440 px)
JSON: { ...saída do script... }
Acima do limite: item, valor, correção feita ou motivo para ficar
Botões e controles: papéis encontrados e forma de cada um
Esqueleto das seções: lista curta; repetições
Resultado: APROVADO | CORRIGIR (lista)
```

## Fontes

Contagens e sinais compilados de auditorias públicas de 2026: [Build to Launch, 120 páginas](https://buildtolaunch.substack.com/p/fix-ai-slop-website-design), [Developers Digest, 16 padrões](https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it), [TeneX Studio, 8 sinais](https://tenex.studio/en/blog/ai-slop-8-signs/), [Innovatemap, 6 sinais](https://innovatemap.com/resource/signs-of-ai-generated-ui), [Codex Design](https://codexdesign.io/guides/ai-ui-design-tells). Os limites da tabela são regra da casa, calibrados na auditoria do site de documentação do Devflow (22/12/2026).
