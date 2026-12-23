# Proporção e geometria — proporção áurea com critério

> Pesquisa e fontes: `research/proporcao-aurea.md`. Calculadora: `scripts/proporcao.py`.
> Tokens prontos: `assets/tokens-aureos.css`. Base: Tim Brown (*More Meaningful Typography*, ALA
> 2011), Owen Gregory (*Composing the New Canon*, 24 ways 2011), Bringhurst (cap. 8, ref.
> conferida), Tschichold (*The Form of the Book*, ref. conferida), Wikipedia (*Golden ratio*,
> *Canons of page construction*, *ISO 216*), Chris Pearson (GRT).

## O que uma sênior sabe sobre φ (e diz ao cliente)
- φ = 1,618…; 1/φ = 0,618; 1/φ² = 0,382; φ² = φ + 1. Fibonacci (2:3, 3:5, 5:8, 8:13) se aproxima.
- **Não é lei de beleza.** Os estudos cuidadosos não acham preferência robusta por φ (Höge 1997;
  Stieger & Swami 2015); Partenon, náutilo e "Mona Lisa áurea" são mitos (Markowsky 1992).
- **Funciona como sistema:** derivar tamanhos, espaços e áreas de **uma** razão dá coerência
  ("tudo conversa com tudo"). Isso vale para φ, para 1,25 ou para 2:3. O premium vem da
  **consistência + contraste bem dosado + execução fina**, não do número mágico.
- Nunca venda "é científico". Diga: "usamos uma proporção única em todo o site para que tamanhos,
  espaços e imagens tenham parentesco visível".

## Regra de decisão: qual razão usar
| Situação | Razão | Por quê |
|---|---|---|
| Interface densa, painel, formulário, mobile | 1,125–1,2 | Muitos níveis em pouco espaço; φ estouraria |
| Site de serviço sóbrio (contabilidade, saúde) | 1,2–1,25 (texto) + √φ nos títulos | Hierarquia clara sem drama |
| Editorial, marca de luxo, portfólio, gastronomia autoral | √φ (texto) + **φ** (display) | Saltos amplos e calmos; φ só em 1–2 títulos |
| Cartaz, landing com um título de impacto | φ ou 2 (oitava) no display | Contraste máximo em um ponto |
| Página que imita papel (cardápio, PDF, relatório) | √2 (ISO 216) ou 2:3 | Coerência com o objeto impresso |
| Fotografia | proporção da câmera (3:2, 4:5) ou 16:9 | Não force φ sobre a foto do cliente |
Teste: gere 2 escalas (`python3 scripts/proporcao.py escala 16 phi` e `... escala 16 1.25`) e
compare num título real de 2 linhas no celular. Fique com a que mantém hierarquia **sem**
quebrar o título em 4 linhas a 390 px.

## Aplicações calculadas (use o script; não estime)

### 1. Escala tipográfica
- φ puro a partir de 16 px: 9,9 · **16** · 25,9 · 41,9 · 67,8 · 109,7 px. Bom para 2–3 níveis
  apenas (corpo 16, título 42, display 68).
- **√φ** (1,272): 12,6 · **16** · 20,4 · 25,9 · 32,9 · 41,9 · 53,3 px — a cada 2 passos cai num
  valor áureo; tem passos suficientes para UI. É o padrão de `tokens-aureos.css`.
- **Fluida:** razão menor no celular, maior no desktop, com `clamp()`:
  `python3 scripts/proporcao.py fluido 16 18 1.2 raiz-phi -a 4` (texto) e
  `... fluido 16 18 1.25 phi -a 3 -b 0` (display).
- **Fita dupla** (Tim Brown): base do texto + uma medida importante do projeto (ex.: 16 e 24, ou a
  altura do logo) com a mesma razão preenche lacunas: `... dupla 16 24 phi`.
- Arredonde para px inteiros no final e **olhe**; ajuste óptico > casa decimal.

### 2. Entrelinha e medida (Golden Ratio Typography, Pearson)
- Ponto de referência verificado: entrelinha = f·φ é "ideal" numa largura de (f·φ)² px.
  16 px → 25,9 px de entrelinha a ~670 px de largura; 18 px → 29,1 px a ~848 px.
- Na prática: corpo com `line-height` ≈ 1,5–1,6 (1,6 ≈ φ arredondado) em medida de 60–75
  caracteres; coluna estreita (< 45ch) desce para 1,4–1,5; títulos 1,0–1,2.
- A fórmula de ajuste do GRT para outras larguras **não foi verificada**; a regra geral
  ("linha mais longa pede mais entrelinha") é a que vale.

### 3. Grid e colunas
- **61,8 / 38,2:** `grid-template-columns: 1.618fr 1fr` (ou `1fr 1.618fr`). Em 1200 px com
  gutter de 32 px: 721,9 + 446,1 px (`... colunas 1200 --gutter 32`).
- Usos bons: texto + barra lateral; foto + legenda longa; título + parágrafo de abertura em
  layout editorial; preço + detalhes. Em 12 colunas, **7+5** (1,4) e **8+4** (2) são as
  aproximações; 61,8/38,2 exato pede grid próprio.
- Não aplique φ a todo o grid. Um grid de 12 colunas iguais com **relações áureas entre
  blocos** é mais flexível que colunas de tamanhos áureos.
- No celular, a relação vira **ordem e altura** (ex.: foto ocupa 61,8 % da altura da primeira
  dobra, texto 38,2 %), não colunas.

### 4. Retângulos (hero, cards, imagens)
- Paisagem áurea `aspect-ratio: 1.618 / 1`: 1200 × 741,6 px (`... retangulo 1200 phi`).
- Card vertical áureo `1 / 1.618` para retrato de pessoa/produto em pé.
- Mistura com propósito: hero 1,618:1, cards 3:2, retratos 4:5. Três proporções no site, no
  máximo, repetidas sempre nos mesmos papéis.

### 5. Espaçamento
- **Fibonacci × 4:** 4, 8, 12, 20, 32, 52, 84, 136 px (`... espaco 4`). Começa quase linear
  (bom para componentes) e cresce ~φ (bom para separar seções).
- Relação de proximidade áurea: espaço **entre grupos** ≈ φ × espaço **dentro do grupo**
  (ex.: 12 → 20; 20 → 32; 32 → 52). Torna o agrupamento (Gestalt) inequívoco.
- Alternativa: base 8 com escala 8-pt. Escolha um sistema e não misture.

### 6. Ponto focal e composição
- Linhas áureas a 38,2 % e 61,8 % (`... foco 1440 800`) ou terços (33/66 %). São **guias de
  posição alternativas ao centro**, não fórmulas: a evidência para terços também é fraca
  (Amirshahi et al. 2014).
- Use para: posição do olhar/rosto na foto do hero, onde fica o título num hero de foto plena,
  o horizonte numa paisagem, o eixo de uma composição assimétrica.
- Centro absoluto = estático/solene (ok para logotipo, convite, manifesto). Linha áurea = tensão
  calma. Borda = tensão forte.
- Em CSS: `object-position` mantém um ponto da foto parado quando o recorte muda — combine com
  recortes diferentes por breakpoint (`<picture>`), ver `imagem-e-direcao-de-arte.md`.

### 7. Logos e marcas
- Construção com círculos de diâmetros em Fibonacci é técnica legítima para **consistência de
  curvas e espessuras**. Mas leia com ceticismo as "análises" que sobrepõem espirais a logos
  famosos depois de prontos: encaixar círculos em qualquer forma é sempre possível.
- Logo se valida em tamanho pequeno (16–24 px), em uma cor e invertido — não por espiral.

### 8. Raios, ícones e detalhes
- Raios em progressão (4 → 6 → 10 → 16) mantêm parentesco; raio interno = raio externo − padding
  (regra óptica de cantos aninhados), não o mesmo raio.

## Alternativas clássicas (saiba quando são melhores)
- **Cânone de Van de Graaf / Tschichold:** página 2:3, mancha 2:3, margens 1/9 e 2/9,
  interna:superior:externa:inferior = 2:3:4:6. Inspira layouts editoriais na web: margem
  inferior maior que a superior; bloco de texto deslocado do centro. O "cânone áureo" de
  Tschichold é 2:3, **não φ**.
- **ISO 216 (√2):** a única proporção que se mantém ao dobrar ao meio. Ótima para peças de
  "papel" e para sistemas onde metade de um bloco deve ter a mesma forma do todo.
- **Intervalos musicais** (Bringhurst, Gregory): 1,125 · 1,2 · 1,25 · 1,333 · 1,414 · 1,5 · 1,6 ·
  1,667 · 2 (`python3 scripts/proporcao.py razoes`). `line-height: 1.5` é uma quinta.
- **Regra dos terços:** mais simples e mais conhecida pelo cliente; mesma função de φ.
- **Modulor (Le Corbusier):** φ + Fibonacci + corpo humano. Lembra que proporção serve à escala
  humana: na web, ao dedo (alvo ≥ 24–44 px), ao olho (medida) e à tela.

## Como registrar na Ficha de Direção
```
Sistema de proporção: √φ no texto (1,2 no mobile), φ no display (1 título) ·
espaço Fibonacci×4 · hero 1,618:1 · cards 3:2 · bloco texto/lateral 61,8/38,2 ·
foco do hero na linha áurea direita.
Por quê: marca editorial e calma; saltos amplos sustentam poucos elementos grandes.
Descartei: 1,333 em tudo (saltos médios demais, sem um ponto de impacto claro).
```

## Erros comuns
- φ em todos os níveis → títulos gigantes no desktop e quebras feias no celular.
- Espiral desenhada por cima do layout como "prova".
- Medidas áureas com casas decimais no código, mas desalinhadas a olho (sem ajuste óptico).
- Proporção aplicada a tudo menos ao que se vê primeiro (foto do hero com recorte aleatório).
- Usar φ e depois um espaçamento aleatório (24, 30, 45…) que destrói o sistema.
