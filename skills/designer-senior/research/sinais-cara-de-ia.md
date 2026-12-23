# Sinais de "site com cara de IA" e como evitá-los

Rodada 1 — 07/12/2026. Consolidação dos sinais descritos por 6 skills públicas lidas nesta rodada
(repositórios clonados localmente; commits em `benchmark.md`) + fundamentos de NN/g e Refactoring UI.
Coluna "Quem aponta": G = Google `gemini-frontend-design`; A = Anthropic `frontend-design`;
I = `impeccable`; S = Google Stitch `taste-design`; U = UI UX Pro Max; T = taste-skill.

## Por que acontece
Modelos tendem à média do que viram: quando o briefing deixa um eixo livre (cor, fonte, layout),
preenchem com o padrão mais frequente. A skill da Anthropic descreve isso como "defaults rather
than choices" — os traços aparecem *independentemente do assunto*. O antídoto não é uma lista de
proibições, e sim **derivar cada escolha do mundo do cliente e justificar** — e só então usar a
lista como verificação.

## Catálogo
| Sinal | Quem aponta | Por que denuncia | Como evitar |
|---|---|---|---|
| Hero genérico 50/50 (título + parágrafo + 2 botões à esquerda, mídia à direita, faixa de números) | G, A, S | É o molde de todo template; prende o h1 em meia coluna | Escolher a abertura pelo propósito: conteúdo direto, foto real em sangria, título monumental, cartaz tipográfico |
| "Big number + small label + gradient accent" no hero | A | Tratamento padrão | Abrir com a coisa mais característica do mundo do cliente |
| Gradiente roxo→azul, neon sobre escuro, glow | G, I, S | Paleta mais repetida em gerações | Paleta tirada de materiais/lugar/marca reais, com papéis e contraste |
| Creme + serifa display + terracota para qualquer assunto | G, A | Novo padrão "artesanal" dos modelos | Explorar outros espectros (A e G sugerem tons profundos, pedra, pastéis solares, cor em blocos) quando o briefing não pede bege |
| Inter/Roboto em tudo; fonte única sem intenção | I, S, U(*) | Escolha automática | Escolher pelo caráter, ≤ 2 famílias, justificar; checar acentos pt-BR |
| Cards idênticos em grade de 3 com ícone em quadrado | A, I, S | "SaaS card kit"; corta conteúdo em caixas iguais | Lista editorial, zigue-zague, destaque + secundários, tabela, linha do tempo |
| Card dentro de card; mesma sombra e raio em tudo | A, G, I | Falta de hierarquia de superfície | Agrupar por espaço/tom; raio e sombra por nível |
| Eyebrow em CAIXA-ALTA acima de cada título; chips/badges decorativos | A, G | Cromo de template | Começar a seção pelo h2; metadados por tipografia |
| Numeração 01/02/03 em conteúdo que não é sequência | A, G | Decoração disfarçada de estrutura | Numerar só passos reais |
| Destacar uma palavra do título em cor/itálico | A, G | Tique de geração | Título inteiro forte; ênfase pelo conteúdo |
| Meta com "·", "→" em todo botão, mono para rótulos, quase-preto #0B0B0B | A | Cromo genérico | Usar só com motivo |
| Fade-and-slide em toda seção; hover em todo card; loops | A, G, I | Movimento sem função | Uma coreografia; movimento responde a ação; reduced-motion |
| "Scroll to explore", seta pulando, "LIVE", texto girando | G, S | Telemetria falsa | Conteúdo que puxa por si |
| Emoji como ícone; ícones aleatórios ou ampliados | U, S; Refactoring UI | Ícone sem sistema | Um conjunto SVG coerente, só onde acelera a leitura |
| Copy vaga: "eleve", "transforme", "seamless", "next-gen"; manifestos | G, S, T, A | Clichês de geração | O que é + para quem + onde + ação; específico > esperto (NN/g) |
| Números/depoimentos/logos inventados | S, T | Fabricação; quebra de confiança e risco legal | Marcadores `[ ]`; só dado real |
| Espaçamento sem ritmo (tudo igual) | I ("monotonous spacing") | Sem agrupamento nem tensão | Escala de espaço + proximidade + ritmo planejado |
| Tudo centralizado | I | Sem eixo de leitura | Alinhamento à esquerda como padrão; centralizar trecho curto |
| Cinza sobre fundo colorido; contraste baixo | I; Refactoring UI | Legibilidade e WCAG | Medir contraste; tom do próprio fundo |
| Ambição só na primeira dobra | G | Depois vira template | Manter a direção até o rodapé, variando ritmo |

(*) UI UX Pro Max não "proíbe" Inter; recomenda pares tipográficos por produto. O banimento
explícito de Inter aparece em `taste-design` (Stitch) e o alerta de "overused fonts (Inter,
Roboto)" no detector do `impeccable`.

## Divergências entre as fontes (e a posição desta skill)
- **Centralizar o hero:** `taste-design` proíbe hero centralizado em alta variância; o Google
  sugere títulos monumentais centralizados como uma das opções. → Aqui: depende do conteúdo;
  nenhuma composição é proibida, o molde automático é.
- **Movimento:** `taste-design` pede micro-interações perpétuas; Anthropic e Google pedem
  contenção. → Aqui: contenção (sites de pequenos negócios, performance e acessibilidade).
- **Serifas genéricas:** `taste-design` bane Georgia/Garamond; Bringhurst e Butterick tratam
  Garamond como clássicos de texto. → Aqui: nada banido por nome; exige-se justificativa e
  qualidade da versão (ex.: EB Garamond bem carregada ≠ Times de sistema).
- **Eyebrows/caixa-alta:** Butterick aceita caixa-alta curta com tracking. → Aqui: permitido
  pontualmente, nunca como cromo de toda seção.

## Teste rápido
1. Trocando o nome do cliente pelo de um concorrente, a página ainda faria sentido?
2. Que elemento só existe por causa deste cliente?
3. Há algo inventado?
