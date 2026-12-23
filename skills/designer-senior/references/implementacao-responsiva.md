# Implementação HTML/CSS responsiva

> Base: web.dev, WCAG 2.2 (reflow, alvos), práticas consolidadas de CSS moderno. Algumas regras
> (dvh, `transition` explícito, `text-wrap`) também aparecem nas skills do Google e da taste-skill.

## Estrutura
- HTML semântico primeiro; CSS depois; JS só quando necessário (menu, acordeão, formulário).
- Em projeto existente, use o framework, os tokens e as convenções do projeto.
- Tokens em `:root` (ou `@theme` do Tailwind) — ver `assets/tokens-base.css`. Componentes usam
  tokens, nunca hex/px soltos.

## Checklist
- [ ] Mobile primeiro (`min-width` nas media queries); breakpoints definidos pelo conteúdo,
      testados em 390, 768, 1024, 1440 px.
- [ ] Layout com **CSS Grid** para estrutura de página e **Flexbox** para alinhamento em linha;
      `gap` em vez de margens acumuladas.
- [ ] Container queries (`@container`) para componentes que mudam conforme o espaço disponível.
- [ ] Tipografia e espaçamento fluidos com `clamp()` (ex.: `font-size: clamp(2.5rem, 6vw, 5rem)`).
- [ ] Unidades: `rem` para tipo/espaço, `ch` para medida de texto, `%`/`fr` para colunas,
      `dvh`/`svh` (não `100vh`) para alturas de tela cheia no mobile.
- [ ] Imagens: `max-width: 100%; height: auto;` + `aspect-ratio`/dimensões; `object-fit` em recortes;
      `<picture>` para direção de arte (recorte diferente no mobile).
- [ ] Zero rolagem horizontal (teste com conteúdo longo: palavras grandes, e-mails, URLs →
      `overflow-wrap: anywhere` onde precisar).
- [ ] Alvos de toque ≥ 44 px; espaçamento entre links do menu e do rodapé.
- [ ] `:focus-visible` estilizado com o token de foco; `scroll-padding-top` = altura do header fixo.
- [ ] `@media (prefers-reduced-motion: reduce)` e, se houver tema escuro, `prefers-color-scheme`.
- [ ] Transições com propriedades explícitas (`transition: transform .2s ease-out`), nunca `all`.
- [ ] Especificidade sob controle: classes de componente + utilitários, sem `!important` em cascata,
      sem seletores que se anulam (ex.: `.section` vs `.cta` brigando por `padding`).
- [ ] `text-wrap: balance` em títulos; `hyphens: auto` com `lang="pt-BR"` em colunas estreitas.
- [ ] Impressão/compartilhamento: `og:image`, favicon e `theme-color` definidos.

## Esqueleto mínimo
```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Serviço em Bairro, Cidade | Marca</title>
  <meta name="description" content="Resumo real e específico do que a página oferece.">
  <link rel="canonical" href="https://exemplo.com.br/">
  <link rel="preload" href="/fonts/display.woff2" as="font" type="font/woff2" crossorigin>
  <style>/* tokens + CSS crítico */</style>
</head>
<body>
  <a class="skip" href="#conteudo">Pular para o conteúdo</a>
  <header>…<nav aria-label="Principal">…</nav></header>
  <main id="conteudo">
    <section aria-labelledby="t-hero"><h1 id="t-hero">…</h1>…</section>
  </main>
  <footer>…</footer>
</body>
</html>
```
