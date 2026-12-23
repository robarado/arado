# Layout, grid, espaçamento e ritmo

> Base: Müller-Brockmann, *Grid Systems in Graphic Design* (Niggli, 1981); Material 3 (Grids &
> spacing); NN/g (agrupamento, F-pattern, layer-cake); Refactoring UI. Regras de primeira dobra
> adaptadas de `gemini-frontend-design` (Google) e `frontend-design` (Anthropic), Apache-2.0.

## Grid
- Defina: largura máxima do conteúdo (ex.: 1200–1320 px), colunas (12 no desktop, 4–6 no tablet,
  4 no mobile), gutter e margens laterais. Bordas esquerda e direita do conteúdo iguais.
- Alinhe tudo a ela. Quebrar a malha (imagem sangrando, título avançando a margem) é recurso —
  use uma ou duas vezes por página, com motivo.
- Texto corrido em coluna de leitura (≈ 65ch) mesmo dentro de grid largo.

## Espaçamento
- Escala base 4 px com passos de 8: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- **Proximidade comunica relação** (Gestalt; NN/g; Material): espaço entre título e seu texto
  < espaço entre blocos < espaço entre seções. Se tudo tem o mesmo espaço, nada se agrupa.
- Comece com espaço demais e retire (Refactoring UI). Seções: `clamp(4rem, 10vw, 8rem)`.
- Separe grupos com espaço ou tom de fundo antes de recorrer a bordas e caixas
  (Refactoring UI: use menos bordas). Nada de card dentro de card.

## Ritmo da página
- Alterne: largura total ↔ coluna estreita; imagem ↔ texto; denso ↔ respiro; claro ↔ escuro
  (com moderação). Escreva o ritmo planejado na Ficha: `hero amplo → prova curta → bloco
  editorial assimétrico → lista simples → FAQ → CTA + mapa`.
- Duas seções seguidas com a mesma estrutura é aceitável; três é padrão de template.
- Cada seção começa direto no título (h2) — sem "eyebrow" decorativo acima.

## Primeira dobra (hero) — escolha pelo propósito
- **Nem toda página precisa de hero.** Blog, notícia, painel, ferramenta, documentação, cardápio:
  abra direto no conteúdo.
- Para marca/serviço/loja, o hero responde em 5 s: o que é, para quem/onde, e a ação.
  Título ≤ ~10 palavras; apoio ≤ 25 palavras; **um** botão principal.
- Evite o molde 50/50 "título + parágrafo + 2 botões à esquerda, imagem à direita, faixa de 3–4
  números embaixo". Alternativas: foto real em sangria total com título num respiro da imagem;
  título monumental centralizado sobre um "palco" (produto, mapa, agenda); tipografia-cartaz;
  composição editorial com foto recortada. Escolha pela matéria-prima do cliente.
- Imagem do hero = provável LCP: dimensões definidas, `fetchpriority="high"`, sem lazy-load.

## Padrões de leitura
- As pessoas escaneiam (F-pattern, layer-cake — NN/g). Ponha a informação decisiva nas primeiras
  palavras de títulos e nos primeiros parágrafos; títulos de seção devem fazer sentido sozinhos.
- Destaque o que importa (negrito pontual, listas), corte o que não importa.

## Navegação
- Desktop: uma linha, marca com mais presença que os links, ≤ 6 itens, CTA principal à direita.
- Mobile: menu acessível (botão com `aria-expanded`), CTA principal visível sem abrir o menu
  (ex.: botão fixo "Agendar" ou "WhatsApp" no rodapé da tela, sem cobrir conteúdo focado —
  WCAG 2.4.11).
- Header fixo ganha fundo/sombra ao rolar para não colidir com o conteúdo.

## Responsivo (resumo; detalhe em `implementacao-responsiva.md`)
- Desenhe mobile e desktop juntos; não é "empilhar tudo".
- Reordene por prioridade no mobile (ação e contato antes de textos longos).
- Zero rolagem horizontal; alvos ≥ 24×24 px (WCAG 2.5.8), idealmente 44×44 px no toque.

## Aprofundamento (v0.2.0)
- **Sistema de proporção:** escolha a razão do layout junto com a da tipografia (colunas
  61,8/38,2, hero 1,618:1, espaço Fibonacci×4 ou 8-pt) — ver `proporcao-e-geometria.md` e
  `scripts/proporcao.py`.
- **Gestalt, peso visual, equilíbrio, espaço negativo e alinhamento óptico:** ver
  `gestalt-e-percepcao.md`.
- **Partitura da página:** antes do layout, escreva a sequência de seções com densidade e
  largura (ex.: `aberto-largo → denso-estreito → foto plena → lista → aberto → CTA`). Duas seções
  seguidas não repetem a mesma combinação.
- **Inspiração editorial (cânone de página):** margem inferior maior que a superior, bloco de
  texto deslocado do centro, legenda alinhada à coluna — dá aparência de "composto à mão".
