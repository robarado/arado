# SEO técnico on-page, conversão e performance visual

> Base: Google Search Central (SEO Starter Guide; LocalBusiness structured data), web.dev
> (Web Vitals; fontes). Limiares de Core Web Vitals conferidos em web.dev/articles/vitals.

## Conversão (o design serve a uma ação)
- [ ] **Uma ação principal** clara por página, repetida no hero, no meio e no fim.
- [ ] Em 5 segundos a primeira dobra responde: o que é, para quem/onde, como agir.
- [ ] Prova de confiança perto da ação (avaliação real, registro profissional, fotos reais, endereço).
- [ ] Atrito mínimo: formulário curto, WhatsApp/telefone clicáveis (`tel:`, `https://wa.me/…`),
      horário de atendimento visível.
- [ ] Objeções respondidas na página (preço/faixa, prazo, o que está incluso, como funciona, FAQ).
- [ ] Sem distrações concorrentes (pop-up na entrada, carrossel, 4 CTAs do mesmo peso).
- [ ] Medição prevista: eventos de clique no CTA/WhatsApp e envio de formulário (com consentimento LGPD).

## SEO on-page
- [ ] `<title>` único e descritivo (serviço + lugar + marca), ~50–60 caracteres como referência
      prática (o Google não define limite fixo).
- [ ] `<meta name="description">` única, escrita para pessoas (resumo que convida ao clique).
- [ ] Um `<h1>` que diz o assunto; `h2`/`h3` em ordem lógica, descrevendo o conteúdo.
- [ ] URLs legíveis com palavras (`/clareamento-dental`), não IDs.
- [ ] Texto real e útil na página (o Google entende conteúdo, não imagens de texto).
- [ ] `alt` descritivo nas imagens relevantes; nomes de arquivo descritivos.
- [ ] Links internos com texto descritivo; navegação rastreável (links `<a href>` reais).
- [ ] `<link rel="canonical">`, `sitemap.xml`, `robots.txt` sem bloquear CSS/JS.
- [ ] `lang="pt-BR"`, `<meta name="viewport" content="width=device-width, initial-scale=1">`
      (sem `maximum-scale=1`/`user-scalable=no`).
- [ ] Open Graph (`og:title`, `og:description`, `og:image` 1200×630) para compartilhamento no WhatsApp.
- [ ] **Negócio local:** dados estruturados JSON-LD `LocalBusiness` (ou subtipo, como `Dentist`,
      `AccountingService`, `Store`) com nome, endereço, telefone, horário
      (`openingHoursSpecification`), URL e geo — só com dados reais; valide no Rich Results Test.
      Endereço/telefone iguais no site e no Perfil da Empresa no Google.
- [ ] Não existe número mágico de títulos nem truque de palavra-chave repetida; E-E-A-T não é
      fator de ranqueamento direto (Google SEO Starter Guide). Escreva para pessoas.

## Performance visual (Core Web Vitals, no percentil 75)
| Métrica | Bom | O que o design controla |
|---|---|---|
| **LCP** (maior elemento visível) | ≤ 2,5 s | imagem/título do hero leves, imagem com `fetchpriority="high"`, sem lazy-load acima da dobra, fonte crítica pré-carregada |
| **INP** (resposta à interação) | ≤ 200 ms | pouco JS, nada de bibliotecas de animação pesadas para efeitos simples |
| **CLS** (estabilidade) | ≤ 0,1 | `width`/`height` ou `aspect-ratio` em imagens/embeds, fallback de fonte com métricas ajustadas, banners que não empurram conteúdo |

- [ ] Imagens em AVIF/WebP, `srcset`/`sizes`, dimensionadas ao uso real; `loading="lazy"` abaixo da dobra.
- [ ] Fontes: `woff2`, subset, ≤ 3 arquivos, `font-display` consciente (ver `tipografia.md`).
- [ ] CSS crítico enxuto; sem framework inteiro para uma landing page.
- [ ] Vídeo de fundo: evite; se usar, `poster`, sem áudio, pausa, versão estática no mobile e
      em `prefers-reduced-motion`.
- [ ] Mapas/embeds de terceiros (Google Maps, Instagram) carregados sob demanda (fachada clicável).
- [ ] Meça com Lighthouse/PageSpeed Insights quando disponível; diga se não mediu.
