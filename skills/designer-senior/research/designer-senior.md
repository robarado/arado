# Pesquisa — o que uma designer sênior sabe, como pensa, decide e critica

Rodada 1 — 07/12/2026 (horário de Brasília). Fontes lidas nesta rodada estão marcadas **[lido]**
com URL. Livros estão citados por referência bibliográfica conferida em catálogo/editora
(**[ref. conferida]**); o conteúdo atribuído a eles é conhecimento consolidado de área e **não foi
relido nesta sessão** — onde a afirmação depende do livro, isso está dito.

## 1. O que diferencia a sênior (síntese)
| Dimensão | Júnior/pleno costuma… | Sênior… |
|---|---|---|
| Ponto de partida | abrir o editor e escolher um estilo | entender negócio, público, ação principal e conteúdo antes de qualquer pixel |
| Decisão | escolher pelo gosto ou pela tendência | escolher por critério ligado ao objetivo e saber explicar a alternativa descartada |
| Escopo | desenhar a tela pedida | desenhar o sistema (tokens, estados, casos-limite) e o fluxo |
| Restrições | ver acessibilidade/performance como obstáculo | tratar como parte do problema, desde a cor e a fonte |
| Conteúdo | aceitar lorem ipsum | exigir conteúdo real ou marcar o que falta; escrever microcopy |
| Ousadia | espalhar efeitos | gastar a ousadia num ponto e manter o resto disciplinado |
| Crítica | defender o próprio trabalho | avaliar contra objetivos combinados, pedir feedback específico, cortar |
| Honestidade | prometer | declarar premissas, riscos e o que não foi testado |

## 2. Fundamentos visuais
### Hierarquia
- Hierarquia visual = organizar elementos para o olho consumir na ordem de importância; criada por
  **cor/contraste, escala e agrupamento** (proximidade e região comum). Recomendações: ≤ 3 tamanhos
  (pequeno, médio, grande), ≤ 2 elementos grandes, ~2 cores primárias + 2 secundárias, ≤ 3 variações
  de contraste; não depender só de cor; **teste do olho semicerrado/desfoque**.
  — NN/g, Kelley Gordon, *Visual Hierarchy in UX: Definition* (2021) **[lido]**
  https://www.nngroup.com/articles/visual-hierarchy-ux-definition/
- Usar **cor e peso** (não só tamanho) para hierarquia; 2–3 cores de texto; pesos 400/500 e 600/700;
  nada de cinza sobre fundo colorido; sombras com deslocamento; menos bordas; não ampliar ícones
  pequenos; nem todo botão precisa de fundo (pirâmide primário/secundário/terciário).
  — Wathan & Schoger, *7 Practical Tips for Cheating at Design* (2018) **[lido]**
  https://medium.com/refactoring-ui/7-practical-tips-for-cheating-at-design-40c736799886
  — Livro *Refactoring UI* (Wathan & Schoger): página do produto **[lido]** https://www.refactoringui.com/
  (conteúdo pago do livro **não lido**; só o que está na página e no artigo acima foi usado).

### Tipografia
- Regras-chave de Butterick: as 4 decisões mais importantes do corpo são tamanho, entrelinha,
  medida e fonte; 15–25 px na web; entrelinha 120–145%; 45–90 caracteres por linha; negrito/itálico
  com parcimônia e nunca juntos; caixa-alta só < 1 linha com 5–12% de tracking; centralizado com
  moderação; aspas curvas; hífen ≠ travessão. — *Butterick's Practical Typography*, "Summary of key
  rules" **[lido]** https://practicaltypography.com/summary-of-key-rules.html
- Material 3: escala tipográfica como seleção de estilos; nenhum produto usa todos; Material usa
  razão **Major Second (1,125)** com base 14; evitar diferenças pequenas entre tamanhos; fonte de
  marca nos estilos grandes e fonte "plain" nos pequenos; alturas de linha variam por script.
  — https://m3.material.io/styles/typography/type-scale-tokens **[lido]**
- Apple HIG: tamanhos padrão/mínimos por plataforma (iOS 17/11 pt); evitar pesos Ultralight/Thin/Light;
  minimizar número de famílias; manter hierarquia quando o usuário aumenta o texto.
  — https://developer.apple.com/design/human-interface-guidelines/typography **[lido via JSON público da página]**
- Bringhurst, Robert. *The Elements of Typographic Style*, versão 4.0 (20º aniversário). Seattle /
  Point Roberts: Hartley & Marks, 2012. ISBN 978-0-88179-212-6. **[ref. conferida]** em
  https://search.worldcat.org/title/808199932 — usado como referência de escala tipográfica,
  medida de linha e ritmo vertical (a skill `frontend-design` da Anthropic também manda seguir as
  orientações dele para escala). Conteúdo **não relido** nesta sessão.
- Lupton, Ellen. *Thinking with Type: A Critical Guide for Designers, Writers, Editors, and
  Students*, 3ª ed. revista e ampliada. Nova York: Princeton Architectural Press, 2024.
  ISBN 978-1-7972-2682-8. **[ref. conferida]** https://papress.com/products/thinking-with-type-3-edition
  — referência para letra/texto/grid e hierarquia tipográfica. **Não relido**.
- Lupton, E. (2008). *Graphic Design: The New Basics*. Princeton Architectural Press — citado como
  referência pela NN/g no artigo de hierarquia visual **[ref. via NN/g]**.

### Grid, espaçamento e ritmo
- Müller-Brockmann, Josef. *Grid Systems in Graphic Design / Rastersysteme für die visuelle
  Gestaltung*. Verlag Arthur Niggli, 1981 (edição bilíngue alemão/inglês).
  ISBN 978-3-7212-0145-1. **[ref. conferida]** https://niggli.ch/en/products/rastersysteme-fur-die-visuelle-gestaltung
  e https://www.slanted.de/product/grid-systems-in-graphic-design-rastersysteme-fur-die-visuelle-gestaltung/
  — grid como ferramenta de ordem e clareza (de 8 a 32 campos, segundo a Typotheque). **Não relido**.
- Material 3, *Grids & spacing*: espaço agrupa conteúdo (implícito por proximidade, explícito por
  contornos/divisores), dirige atenção (ritmo, proximidade, continuidade) e é expressão (pontos
  focais, espaço negativo); layout denso = sério/focado, espaçoso = calmo/aberto.
  **[lido]** https://m3.material.io/foundations/layout/understanding-layout/spacing

## 3. Pesquisa e UX
- 10 heurísticas de Nielsen (visibilidade do status, correspondência com o mundo real, controle e
  liberdade, consistência e padrões, prevenção de erros, reconhecimento em vez de memorização,
  flexibilidade, estética e minimalismo, recuperação de erros, ajuda). Podem ser usadas com crédito
  a Jakob Nielsen e link. **[lido]** https://www.nngroup.com/articles/ten-usability-heuristics/
- Escolha de método por 3 eixos: atitudinal × comportamental ("o que dizem" × "o que fazem"),
  qualitativo × quantitativo, contexto de uso; preferir comportamento para usabilidade.
  **[lido]** https://www.nngroup.com/articles/which-ux-research-methods/
- Leitura na web: F-pattern acontece quando falta formatação; outros padrões (layer-cake, spotted,
  marking, bypassing, commitment). Antídotos: pontos importantes nos 2 primeiros parágrafos,
  títulos informativos que começam pelas palavras-chave, agrupar, negrito pontual, links
  descritivos, listas, cortar. **[lido]** https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/

## 4. Acessibilidade
- WCAG 2.2 (Recomendação W3C de 05/10/2023): 9 critérios novos — 2.4.11 Foco não obscurecido (AA),
  2.4.12 (AAA), 2.4.13 Aparência do foco (AAA), 2.5.7 Movimentos de arrastar (AA), 2.5.8 Tamanho do
  alvo mínimo 24×24 px CSS (AA), 3.2.6 Ajuda consistente (A), 3.3.7 Entrada redundante (A),
  3.3.8 Autenticação acessível (AA), 3.3.9 (AAA); 4.1.1 Parsing removido.
  **[lido]** https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
- 1.4.3 Contraste mínimo: 4,5:1; texto grande 3:1; 18 pt ≈ 24 px e 14 pt negrito ≈ 18,5 px.
  **[lido]** https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html

## 5. Conversão, SEO e performance
- Google SEO Starter Guide: SEO é ajudar buscadores a entender o conteúdo e pessoas a decidir
  clicar; URLs descritivas; reduzir conteúdo duplicado (canonical); meta description curta e única;
  alt text descritivo; não há número mágico de títulos; E-E-A-T não é fator de ranqueamento.
  **[lido]** https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Dados estruturados LocalBusiness: horário (`openingHoursSpecification`), validação no Rich
  Results Test, sitemap. **[lido]** https://developers.google.com/search/docs/appearance/structured-data/local-business
- Core Web Vitals: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 no percentil 75. **[lido]** https://web.dev/articles/vitals
- Fontes e CWV: fontes atrasam FCP/LCP e trocas causam CLS; declarar `@font-face` inline no head;
  `font-display` (swap para marca, optional para corpo); trocar icon fonts por SVG; `size-adjust`.
  **[lido]** https://web.dev/articles/font-best-practices

## 6. UX writing
- NN/g UX Writing Study Guide: UX writing usa palavras como o design usa pixels; linguagem simples
  serve inclusive especialistas; tom tem 4 dimensões (humor, formalidade, respeito, entusiasmo);
  links e CTAs específicos (artigos listados: *"Learn More" Links: You Can Do Better*,
  *"Get Started" Stops Users*, *Error-Message Guidelines*). **[lido o guia; artigos citados listados
  no guia, não abertos individualmente]** https://www.nngroup.com/articles/ux-writing-study-guide/

## 7. Crítica
- Crítica de design = analisar se o design cumpre seus objetivos, não julgar gosto. Três bases:
  escopo claro, objetivos acordados (personas/necessidades), conversa em vez de comando.
  Reformular feedback opinativo ("muito vermelho!") em feedback ligado ao objetivo.
  Armadilhas: sem objetivos acordados, levar para o pessoal, resolver no calor, só falar do negativo.
  **[lido]** https://www.nngroup.com/articles/design-critiques/ (referência: Connor & Irizarry,
  *Discussing Design*, O'Reilly, 2015 — **não lido**).

## 8. Como isso virou regra na skill
| Achado | Onde entrou |
|---|---|
| Começar por negócio/público/conteúdo | `SKILL.md` passos 1–3, `processo.md` |
| Decisão justificada com alternativa descartada | `processo.md` (formato de justificativa), rubrica |
| Hierarquia: ≤ 3 tamanhos, cor+peso, teste do desfoque | `tipografia.md`, `principios.md`, rubrica #3 |
| Contrastes e critérios novos WCAG 2.2 | `acessibilidade.md`, `cor.md`, `scripts/contraste.py` |
| Leitura escaneável | `layout.md`, `copy.md` |
| CWV e fontes | `seo-performance.md`, `tipografia.md` |
| Crítica contra objetivos | `rubrica.md` (evidência por critério, 3 lentes) |
