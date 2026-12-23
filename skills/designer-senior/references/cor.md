# Cor

> Base: WCAG 2.2 (1.4.3, 1.4.11, 1.4.1), NN/g (hierarquia por cor e contraste), Refactoring UI,
> Material 3. Sinais de paleta "de IA" combinados de `gemini-frontend-design` (Google),
> `frontend-design` (Anthropic) e `impeccable` (Apache-2.0). Ver `CREDITS.md`.

## Como escolher
1. **Comece pelo mundo do cliente:** cores do lugar, do material, do produto, das fotos reais,
   da marca existente. Escreva de onde veio cada cor.
2. **Estrutura mínima** (tokens semânticos, nunca hex solto no componente):
   - `--color-bg` (fundo), `--color-surface` (superfície secundária), `--color-text`,
     `--color-text-muted` (≥ 4,5:1 sobre o fundo), `--color-accent` (um acento deliberado),
     `--color-accent-contrast` (texto sobre o acento), estados (`--color-danger`, `--color-success`,
     `--color-focus`) só quando houver uso real.
3. **Poucos protagonistas:** NN/g sugere limitar a ~2 cores primárias e 2 secundárias em
   interfaces simples. Um acento forte usado com disciplina > cinco cores "alegres".
4. **Neutros com temperatura coerente:** escolha cinzas levemente quentes ou frios de acordo
   com a paleta e mantenha a mesma família em todo o site.
5. **Cor não carrega significado sozinha** (WCAG 1.4.1): erro tem ícone + texto; link no corpo
   tem sublinhado.

## Contraste (verifique, não estime)
- Texto normal ≥ **4,5:1**; texto grande (≥ 24 px, ou ≥ 18,5 px em negrito) ≥ **3:1** (WCAG 1.4.3).
- Componentes e gráficos (bordas de input, ícones informativos, indicador de foco) ≥ **3:1**
  contra o entorno (WCAG 1.4.11).
- Texto sobre foto: garanta contraste com área calma na composição ou um plano sólido —
  evite "véu escuro" sobre a foto inteira. Meça no pior ponto da imagem.
- Ferramenta: `python3 scripts/contraste.py "#texto" "#fundo"` (fórmula da WCAG, só biblioteca
  padrão). Inclua o valor na
  Ficha de Direção, ex.: `texto #1F2A2E sobre #F7F4EE = 13,4:1`.

## Hierarquia por cor
- Texto secundário: reduza contraste com cor, não com opacidade sobre fundos coloridos; em fundo
  colorido, use um tom do próprio fundo (Refactoring UI: nada de cinza sobre cor).
- Botão primário = maior contraste da tela. Secundário = contorno ou tom mais baixo.
  Terciário = link. Vermelho só para ação destrutiva quando ela for a principal.

## Modo escuro (se pedido)
- Não é inverter: superfícies elevadas ficam *mais claras*; reduza saturação dos acentos;
  evite preto puro com branco puro em textos longos; reteste todos os contrastes.

## Sinais de paleta genérica (evitar quando o briefing deixa livre)
- Gradiente roxo→azul / violeta→rosa como fundo de hero ou texto.
- Fundo quase preto com um único acento neon (verde ácido, ciano, roxo) e "brilho".
- Creme/bege (#F4F1EA e vizinhos) + serifa de display + terracota, aplicado a qualquer assunto.
- Gradiente decorativo em todo card, sombra cinza idêntica em tudo.
- Acento saturado demais (> ~80% de saturação) em grandes áreas.
Todos podem ser certos **se o briefing pedir ou o mundo do cliente justificar** — por escrito.

---
## Aprofundamento (v0.2.0)

### OKLCH — trabalhar com cor como o olho vê
- `oklch(L C H / a)`: **L** luminosidade percebida (0–1), **C** croma (0 = cinza), **H** matiz
  (0–360°). Baseado no Oklab (Björn Ottosson, 2020, lido), que prevê luminosidade, croma e matiz
  melhor que HSL/HSV: em HSL o amarelo e o ciano "de mesma luminosidade" parecem bem mais claros
  que o azul; em OKLCH, L igual ≈ claridade igual.
- Suporte: em todos os navegadores atuais (Evil Martians, *OKLCH in CSS*, atualizado em 2025, lido;
  cita MDN). Use hex como fallback só se o projeto exigir navegadores antigos.
- Cuidado com **gamut**: nem toda combinação L/C/H existe em sRGB; o navegador aproxima. Croma alto
  pode sair do sRGB (P3) — teste em tela comum. Contraste: OKLCH não substitui a medição WCAG
  (`scripts/contraste.py`).

### Escala tonal perceptual (para estados, superfícies e modo escuro)
- Fixe **H** (matiz da marca) e um **C** moderado; varie **L** em passos regulares:
  `L = 0,97 · 0,93 · 0,87 · 0,78 · 0,68 · 0,58 · 0,48 · 0,39 · 0,30 · 0,22`.
- Reduza C nas pontas (muito claro ou muito escuro com croma alto fica artificial/fora do gamut).
- Desloque o matiz alguns graus nas pontas se ficar "sujo" (amarelos escurecidos tendem a
  oliva; puxe H para laranja).
- Neutros: mesma H da marca com C 0,005–0,02 → cinzas com a temperatura da paleta.
- Cor relativa (CSS Color 5; suportada nos navegadores atuais segundo a Evil Martians, 2024): `oklch(from var(--acento) calc(l - 0.1) c h)` para hover/ativo.
```css
:root {
  --acento: oklch(0.55 0.13 250);
  --acento-hover: oklch(from var(--acento) calc(l - 0.07) c h);
  --neutro-50: oklch(0.97 0.006 250);
  --neutro-900: oklch(0.22 0.012 250);
}
```

### Harmonias (geradores de hipótese, não de paleta final)
- **Monocromática** (um H, vários L/C): sóbria, fácil, premium se o contraste de valor for forte.
- **Análoga** (H ±30°): calma, natural.
- **Complementar** (H +180°): contraste máximo — use um lado como acento pequeno.
- **Complementar dividida** (H +150°/+210°) e **triádica** (+120°): vivas, difíceis; reduza croma.
- Regra de proporção: ~60 % dominante (neutros/fundo), ~30 % secundária, ~10 % acento — regra de
  mercado (decoração), **não verificada em estudo**; trate como ponto de partida.
- A paleta final vem do **mundo do cliente** (foto, material, lugar), ajustada em OKLCH para
  contraste e consistência; a harmonia ajuda a escolher o acento.

### Psicologia da cor — o que a evidência permite dizer
- Elliot & Maier (2014), *Annual Review of Psychology* 65:95–120 (resumo lido no PubMed): a cor
  **pode** afetar afeto, cognição e comportamento, mas a literatura está "em estágio nascente";
  falta trabalho sobre condições de contorno e generalização "antes que recomendações fortes de
  aplicação se justifiquem".
- Jonauskaite et al. (2020), *Psychological Science* 31(10) — 30 países: há padrões
  **universais** nas associações cor-emoção, **moldados** por proximidade linguística e
  geográfica; diferenças locais existem (título e trechos do resumo via busca; artigo não lido por completo).
- Consequência prática: **não** justifique cor com "azul transmite confiança" como fato. Justifique
  pela origem (mundo do cliente), pela função (contraste, estados), pelo contexto cultural do
  público brasileiro e pelas convenções do setor (que você pode seguir ou quebrar de propósito).
- Convenções úteis no Brasil (observação de mercado, não estudo): verde ligado a WhatsApp/
  "pode seguir"; vermelho a promoção/erro/urgência; preto + dourado a "luxo" desgastado pelo uso.
