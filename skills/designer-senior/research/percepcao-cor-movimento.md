# Pesquisa — percepção, Gestalt, cor, tipografia, imagem e movimento (rodada 2)

> Data: 07/12/2026 (America/Sao_Paulo). *Lida* = URL aberta e lida nesta rodada; *resumo* =
> só resumo/abstract; *trecho* = só trecho de resultado de busca.

## Percepção e composição
- NN/g — Kelley Gordon, *5 Principles of Visual Design in UX* (2020, revisado 2026) — lida —
  https://www.nngroup.com/articles/principles-visual-design/ — escala (≤ 3 tamanhos),
  hierarquia (2–3 tamanhos de tipo), equilíbrio simétrico/assimétrico/radial, contraste (cuidado
  com reduzir contraste de texto), Gestalt (proximidade "especialmente importante").
- NN/g — Krause & Fessenden, *Visual Design: Glossary* (2024) — lida —
  https://www.nngroup.com/articles/visual-design-cheat-sheet/ — definições de fechamento,
  destino comum, região comum, conectividade ("forte o bastante para superar pequenas diferenças"),
  continuidade, figura/fundo, semelhança, peso visual, squint test, espaço em branco.
- NN/g — *Similarity Principle* (2020) e *Principle of Closure* (2021) — trechos —
  https://www.nngroup.com/articles/gestalt-similarity/ · https://www.nngroup.com/articles/principle-closure/
- Wikipedia — *Principles of grouping* — lida (texto bruto) —
  https://en.wikipedia.org/wiki/Principles_of_grouping — Prägnanz; Rock & Palmer ampliaram os
  princípios de Wertheimer.
- Ian Moore, "Making Geometric Type Work", Typographica (08/02/2010) — lida —
  https://typographica.org/on-typography/making-geometric-type-work/ — overshoot, contadores
  iguais que parecem diferentes, equilíbrio óptico.
- Monotype Foundry Support, "Lack of Overshoots" — trecho —
  https://foundrysupport.monotype.com/hc/en-us/articles/360029597112-Lack-of-Overshoots
- S. Sajjacholapunt & L. J. Ball (2014), "The influence of banner advertisements on attention
  and memory: human faces with averted gaze can enhance advertising effectiveness", *Frontiers in
  Psychology* 5:166 — resumo lido — https://pmc.ncbi.nlm.nih.gov/articles/PMC3941030/
- Não verificado: "alto/direita pesa mais", "centro óptico acima do centro geométrico" (prática
  tradicional de ateliê; marcado no texto).

## Cor
- Björn Ottosson, "A perceptual color space for image processing" (2020; introdução de 2025) —
  lida — https://bottosson.github.io/posts/oklab/ — Oklab/OKLCH; HSV tem grandes diferenças de
  luminosidade entre matizes; hoje em CSS Color 4/5, Photoshop, Unity, Godot.
- Andrey Sitnik & Travis Turner, "OKLCH in CSS: why we moved from RGB and HSL", Evil Martians
  (2025-09-17) — lida — https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl —
  vantagens (paletas por fórmula, P3, legibilidade), cuidado com gamut, "use APCA/medição para
  contraste; OKLCH sozinho não basta".
- A. J. Elliot & M. A. Maier (2014), "Color psychology: effects of perceiving color on
  psychological functioning in humans", *Annual Review of Psychology* 65:95–120 — resumo lido —
  https://pubmed.ncbi.nlm.nih.gov/23808916/
- D. Jonauskaite et al. (2020), "Universal patterns in color-emotion associations are further
  shaped by linguistic and geographic proximity", *Psychological Science* 31(10) — trechos —
  https://journals.sagepub.com/doi/10.1177/0956797620948810 (página não carregou; não lido).

## Tipografia
- Elliot Jay Stocks, "Pairing typefaces", Google Fonts Knowledge — lida —
  https://fonts.google.com/knowledge/choosing_type/pairing_typefaces — precisa de segunda fonte?;
  distinção × harmonia (Jason Santa Maria); parentesco "irmãs/primas" (Jessica Hische,
  "Upping Your Type Game").
- Dave Crossland et al., "Introduction to variable fonts on the web", web.dev — lida —
  https://web.dev/articles/variable-fonts — 5 eixos registrados (wght, wdth, slnt, opsz, ital);
  `font-weight`/`font-stretch` mapeiam wght/wdth.

## Imagem
- Jakob Nielsen, *Photos as Web Content* (NN/g, 2010, revisado 2026) — lida —
  https://www.nngroup.com/articles/photos-as-web-content/
- MDN, *Using responsive images in HTML* — lida —
  https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images — "art direction
  problem" (`<picture>`) × "resolution switching" (`srcset`/`sizes`).

## Movimento
- Page Laubheimer, *Executing UX Animations: Duration and Motion Characteristics* (NN/g, 2020) —
  lida — https://www.nngroup.com/articles/animation-duration/ — 100–500 ms; ~100 ms feedback;
  200–300 ms modal; 500 ms "arrastado"; entrada mais longa que saída; ease-out na entrada.
- Material 3 tokens — `_md-sys-motion.scss` (Apache-2.0, Google) — lido —
  https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-sys-motion.scss
  — durações short1–extra-long4 (50–1000 ms) e curvas cubic-bezier.
- Material 3, *Easing and duration* — trecho — https://m3.material.io/styles/motion/easing-and-duration/tokens-specs
  — nota de migração para molas no "Expressive".
- MDN, `prefers-reduced-motion` — lida —
  https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion — Baseline desde
  jan/2020; reduzir, remover ou substituir.
