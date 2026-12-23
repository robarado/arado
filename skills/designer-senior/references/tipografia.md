# Tipografia

> Base: Bringhurst, *The Elements of Typographic Style* (v4.0, 2012); Lupton, *Thinking with Type*
> (3ª ed., 2024); Butterick's Practical Typography (regras-chave); Material 3 (type scale);
> Apple HIG (Typography); web.dev (fontes e Core Web Vitals). Regras de disciplina de tamanhos
> adaptadas da skill `gemini-frontend-design` (Google, Apache-2.0). Ver `CREDITS.md`.

## Escolha da fonte (a decisão mais visível)
1. **Parta do caráter do cliente**, não do hábito: tradição, precisão, calor, técnica, festa?
   Escreva o motivo na Ficha de Direção.
2. **No máximo 2 famílias.** Uma família versátil com vários pesos costuma bastar. Se forem duas,
   que contrastem de verdade (ex.: serifa de texto + grotesca), não duas sans parecidas.
3. **Português primeiro:** confira ã, õ, ç, é, ê, á, à, ú, "R$", travessão e aspas curvas em
   peso regular e negrito. Fonte sem acento bem desenhado está descartada.
4. **Sem padrões automáticos.** Inter, Roboto, Poppins, Montserrat ou "serifa de display +
   sans genérica" não são proibidos, mas só entram se você justificar por que servem *a este*
   cliente. Escolher o que você usaria em qualquer projeto é o sinal nº 1 de página gerada.
5. **Licença:** prefira fontes com licença clara para web (ex.: SIL OFL no Google Fonts) ou as
   que o cliente já licenciou. Registre a licença.
6. Sem terceira família monoespaçada só para números: use `font-variant-numeric: tabular-nums`
   (salvo produto técnico/código).

## Corpo de texto (onde se lê de verdade)
- Tamanho: 16–20 px no corpo para sites de conteúdo/serviço (Butterick: 15–25 px na web);
  nunca abaixo de 16 px em inputs no mobile (evita zoom automático no iOS).
- Entrelinha: 1,4–1,6 no corpo (Butterick: 120–145% do tamanho; serifas e linhas longas pedem
  mais). Títulos: 1,0–1,2.
- Medida: 45–75 caracteres por linha (`max-width: 65ch` é um bom padrão; Butterick aceita até 90).
- Alinhamento à esquerda. Centralizado só para trechos curtos (≤ 3 linhas). Justificado só com
  hifenização (`hyphens: auto` + `lang="pt-BR"`).
- Pesos: 400–500 para texto, 600–700 para ênfase. Evite pesos < 400 em tamanho pequeno
  (Refactoring UI; Apple HIG recomenda evitar Ultralight/Thin/Light).
- Negrito e itálico com parcimônia e nunca juntos. Sublinhado só em links.

## Escala
- Escolha uma razão e diga por quê: 1,125 (Material usa Major Second; denso, produto),
  1,2 (Minor Third; serviço sóbrio), 1,25 (Major Third; equilíbrio), 1,333 (Perfect Fourth;
  editorial/expressivo). Display do hero pode sair da escala com `clamp()`.
- **Corpo da página com no máximo 3 tamanhos** (ex.: título de seção, texto, pequeno);
  diferencie subtítulos, rótulos e botões por **peso, cor e família**, não inventando 18/20/22 px.
  O display do hero e a marca no menu não contam no limite (regra adaptada da skill do Google).
- Display grande: tracking levemente negativo (−0,01 a −0,04 em), entrelinha 0,95–1,1.
- Rótulos em sentence case. Caixa-alta só para trechos < 1 linha e com +5–12% de tracking
  (Butterick) — e mesmo assim, raramente: rótulo em CAIXA-ALTA espaçada acima de todo título é
  um dos tiques mais comuns de página gerada.

## Detalhes que denunciam amadorismo
- Aspas retas em vez de curvas (“ ” ‘ ’); hífen no lugar de travessão; três pontos em vez de "…".
- Viúvas e órfãs em títulos: use `text-wrap: balance` em títulos e `text-wrap: pretty` em parágrafos.
- Uma palavra do título destacada em outra cor/itálico "porque sim".
- Texto < 13 px acima da dobra; cinza claro sobre fundo colorido.
- Mais de um parágrafo "lead" grande seguido de texto pequeno.

## Carregamento (performance)
- `woff2`, subset latin + latin-ext (acentos), só os pesos usados (idealmente ≤ 3 arquivos).
- `font-display: swap` para display/marca; considere `optional` para corpo (web.dev).
- `preload` só da fonte crítica da primeira dobra; `size-adjust`/métricas de fallback para
  reduzir CLS. Declare `@font-face` no `<head>` (web.dev, *Best practices for fonts*).
- Fontes de sistema são opção legítima para produto/painel — com escolha consciente da pilha.

---
## Aprofundamento (v0.2.0)

### Anatomia que muda decisões
- **Altura-x** (x-height): alta = mais legível em tamanho pequeno e na tela, parece maior;
  baixa = mais elegante/clássica, pede corpo maior. Ao trocar de fonte, compare altura-x, não o
  número em px (`font-size-adjust` ajuda no fallback).
- **Contraste de traço** (grosso/fino): alto (Didone) brilha em display e some em tamanho pequeno;
  baixo (monolinear) aguenta tela, interface e tamanhos pequenos.
- **Abertura** (quão abertos são "a", "e", "c", "s"): aberta = legível em pequeno e para baixa
  visão; fechada = compacta, mais "dura".
- **Eixo e modulação** (humanista inclinado × racional vertical), **terminais**, **serifas**
  (bracketed, slab, hairline), **ascendentes/descendentes** (longos = elegância, pedem mais
  entrelinha), **largura** (condensada = urgência/editorial; larga = estabilidade).

### Classificação → personalidade (ponto de partida, não regra)
| Classificação | Leitura usual | Bom para |
|---|---|---|
| Serifa humanista/Garalde | tradição, cultura, calor | editorial, advocacia, livraria |
| Serifa de transição | confiável, institucional | contabilidade, saúde, educação |
| Didone | luxo, moda, drama | display de marca premium (só grande) |
| Slab | robusto, honesto, mecânico | oficina, construção, food truck |
| Sem serifa humanista | próxima, clara | serviços locais, saúde, governo |
| Grotesca/neo-grotesca | neutra, objetiva | sistemas, produto, sinalização |
| Geométrica | moderna, limpa, ótima no display | marcas jovens, tech, arquitetura |
| Manuscrita/script | pessoal, artesanal | só assinatura, 1–3 palavras |
Lembre do contexto histórico ao combinar (Google Fonts Knowledge).

### Combinação (pairing)
- Primeiro pergunte **se precisa de segunda fonte** (Elliot Jay Stocks, Google Fonts Knowledge,
  lido): pesos, larguras, itálicos e tamanhos ópticos da primária podem bastar. Segunda fonte se
  justifica para: dados × texto editorial, ajustar personalidade, faltar peso/itálico, faltar
  caracteres.
- Equilíbrio **distinção × harmonia** (Jason Santa Maria, citado ali): diferentes o bastante para
  não competir, nunca quase iguais. Na dúvida, serifa + sem serifa.
- Parentesco (Jessica Hische, "Upping Your Type Game", citada ali): "irmãs" compartilham altura-x,
  contraste, largura e humor; "primas", 2–3 traços; "parentes distantes", 1. Escolha o grau pelo
  papel.
- Superfamílias (serifa + sans do mesmo desenho) são a combinação mais segura.
- Teste a dupla **com o texto real em pt-BR**, no título de 2 linhas e no parágrafo de 4 linhas.

### Fontes variáveis (web.dev, lido)
- Um arquivo com eixos contínuos. 5 eixos registrados: `wght` (peso), `wdth` (largura), `slnt`
  (inclinação), `ital` (itálico), `opsz` (tamanho óptico). CSS confiável: `font-weight` (wght)
  e `font-stretch` (wdth); demais via `font-variation-settings`.
- Ganhos: menos requisições, pesos intermediários (ex.: 450 no corpo em fundo escuro, 650 no
  título) e `opsz` automático (`font-optical-sizing: auto`) que afina detalhes no display.
- Declare a faixa: `font-weight: 100 900;` no `@font-face`; carregue só a faixa usada pela
  API do Google Fonts (`wght@300..700`).

### Tracking e kerning por tamanho
| Tamanho | `letter-spacing` |
|---|---|
| ≤ 13 px (legendas, rótulos) | +0,01 a +0,03 em |
| 14–20 px (corpo) | 0 (o desenho já está ajustado) |
| 24–40 px (títulos) | −0,005 a −0,015 em |
| ≥ 48 px (display) | −0,02 a −0,04 em (confira pares "Te", "Vo", "AV") |
| CAIXA-ALTA curta | +0,05 a +0,12 em |
- `font-kerning: normal` sempre; em display, ajuste pares problemáticos à mão (span com
  `letter-spacing` negativo localizado) — é refinamento esperado de sênior.
- Fontes com `opsz` já fazem parte desse ajuste; não dobre a correção.

### Microtipografia pt-BR
- Aspas: “curvas” e ‘simples’ dentro; travessão — com espaços em pt-BR editorial
  (“o serviço — que inclui…”); meia-risca – para intervalos (9h–18h, 2019–2026).
- Moeda: `R$&nbsp;90,00` (espaço inseparável); milhar com ponto, decimal com vírgula; datas
  `07/12/2026`; horas `9h`, `9h30`, `18h` (sem “:00h”).
- Ordinais: 1º, 2ª (º/ª reais, não “o” sublinhado). Abreviações: Dr., Dra., nº, tel.
- Espaço inseparável entre número e unidade (`5&nbsp;km`), em “Dra.&nbsp;Ana”, e antes da última
  palavra curta de títulos para evitar órfã.
- Hifenização: `lang="pt-BR"` + `hyphens: auto` só em texto corrido justificado ou colunas
  estreitas; nunca em títulos.
- Números: `tabular-nums` em tabelas e preços alinhados; `oldstyle-nums` em texto editorial com
  serifa quando a fonte tiver.
- Quebras de linha dos títulos **decididas à mão** em 390 e 1440 px (sentido antes de estética:
  não separar artigo do substantivo, número da unidade, nome de sobrenome).
