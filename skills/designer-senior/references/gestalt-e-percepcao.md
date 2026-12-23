# Gestalt, percepção e composição — como o olho lê a página

> Fontes (lidas): NN/g — *5 Principles of Visual Design in UX* (Gordon, 2020) e *Visual Design:
> Glossary* (Krause & Fessenden, 2024); Wikipedia *Principles of grouping* (Wertheimer; Palmer &
> Rock); Ian Moore, "Making Geometric Type Work" (Typographica, 2010); Monotype Foundry Support,
> "Lack of Overshoots"; Sajjacholapunt & Ball (2014), *Frontiers in Psychology* 5:166 (resumo).
> URLs em `research/percepcao-cor-movimento.md`.

## 1. Gestalt aplicada à interface
O olho organiza partes em **todos** (Prägnanz: a leitura mais simples e estável possível vence).
Cada princípio é uma ferramenta para **dizer o que pertence a quê sem desenhar caixas**.

| Princípio | O que o olho faz | Uso em UI | Erro típico |
|---|---|---|---|
| **Proximidade** | Perto = relacionado | Rótulo colado ao campo; espaço entre grupos ≈ φ × espaço interno | Rótulo equidistante de dois campos (NN/g cita formulário de imposto dos EUA) |
| **Semelhança** | Mesma cor/forma/tamanho = mesma função | Todos os links com o mesmo tratamento; mesmo estilo para itens do mesmo nível | Título e botão com o mesmo azul; item clicável igual a texto |
| **Continuidade** | O olho segue linhas e curvas | Alinhar a borda esquerda de título, texto e botão; carrossel cortado na borda sugere mais | Elementos quase alinhados (2–4 px fora) |
| **Fechamento** | Completa formas incompletas | Ícones com traço aberto; logo com forma sugerida; card cortado na dobra | Forma aberta demais vira ruído |
| **Figura-fundo** | Separa primeiro plano do fundo e foca no primeiro | Modal com fundo escurecido; botão primário com contraste máximo | Texto sobre foto movimentada; fundo e figura de valor parecido |
| **Região comum** | Dentro do mesmo limite = grupo | Um card ou faixa de fundo agrupa um conjunto | Caixa em tudo → nada se destaca |
| **Conectividade** | Ligado por linha = grupo (supera semelhança) | Passos ligados por linha; timeline; abas conectadas ao painel | Linhas decorativas que ligam coisas sem relação |
| **Destino comum** | Move junto = grupo | Itens que entram juntos pertencem ao mesmo conjunto | Animações com atrasos aleatórios |
| **Simetria e ordem** | Busca a forma estável | Layouts formais, institucionais | Simetria em tudo = estático |

**Ordem de força prática** (para agrupar com menos ruído): espaço → alinhamento → semelhança →
tom de fundo (região comum) → linha (conectividade) → borda/caixa. Use o mínimo necessário.

## 2. Peso visual e equilíbrio
- **Peso visual** cresce com: tamanho, contraste de valor, saturação, cor quente, densidade/textura,
  forma irregular, isolamento (um elemento sozinho no branco pesa mais), rosto humano e texto
  grande. Também conta a **posição**: longe do centro pesa mais (alavanca); muitos manuais dizem que
  o alto e a direita pesam mais — prática de ateliê, **não verificada** em estudo nesta pesquisa.
- **Equilíbrio** (NN/g): simétrico (estável, solene), assimétrico (dinâmico — massa grande de um
  lado contrabalançada por algo menor e mais intenso do outro) e radial (leva ao centro).
- Técnica: desenhe a página em blocos cinza; aperte os olhos; se um lado "afunda", mova, reduza,
  clareie ou contrabalance com espaço, não com mais elementos.
- **Escala:** use no máximo **3 tamanhos** que se percebam (NN/g); o maior para o mais importante.
  Contraste de escala forte (título 3–4× o corpo) parece intencional; diferenças de 10–20 %
  parecem erro.

## 3. Hierarquia e leitura
- A hierarquia é feita com **várias alavancas ao mesmo tempo**: tamanho, peso, valor (claro/
  escuro), cor, espaço ao redor, posição e agrupamento. Mude **duas** alavancas por nível.
- Padrões de varredura (NN/g, ver `layout.md`): F em texto denso, "bolo de camadas" quando os
  títulos são bons, Z/zigue-zague em páginas de pouca densidade. Escreva títulos que sustentam a
  página sozinhos.
- Teste de 5 segundos: o que é, para quem, o que fazer. Teste do blur e em escala de cinza
  (`metodo-criativo.md`, etapa 8).

## 4. Dimensões de contraste (não é só cor)
Tamanho (grande × pequeno) · valor (claro × escuro) · peso (fino × pesado) · forma (orgânica ×
geométrica) · direção (horizontal × vertical) · textura (lisa × granulada) · densidade (cheio ×
vazio) · temperatura (quente × fria) · movimento (parado × em movimento) · classificação
tipográfica (serifa × sem serifa).
- **Regra sênior:** escolha 1–2 dimensões de contraste fortes por composição; as outras ficam
  em harmonia. Contraste em tudo = ruído.
- Contraste de valor é o que sobrevive em escala de cinza e para daltônicos — teste-o primeiro.

## 5. Espaço negativo
- O branco **é** material: separa grupos (proximidade), dá peso ao que está isolado e define o
  ritmo. Em marcas premium, o espaço negativo é parte da mensagem (calma, confiança).
- Espaço ativo (forma intencional entre elementos, ex.: um corredor branco que conduz ao CTA) ×
  espaço passivo (sobras). Desenhe o ativo.
- Mais espaço ≠ melhor: espaço demais desconecta o que deveria estar junto.

## 6. Alinhamento matemático × óptico
O olho mede **massa e contorno**, não caixas. Ajustes que uma sênior faz:
- **Overshoot:** formas redondas e pontudas precisam passar levemente da linha para parecer do
  mesmo tamanho: "o círculo tem a mesma altura dos dois quadrados, mas parece significativamente
  menor" (Ian Moore, Typographica). Fontes fazem isso no "O" e no "A"; faça o mesmo com ícones,
  selos e avatares ao lado de quadrados (círculo ~ 2–5 % maior; ajuste no olho).
- **Play e setas:** triângulo centrado pela caixa parece deslocado para a esquerda; desloque
  ~5–10 % na direção da ponta até parecer centrado.
- **Ícone em círculo/quadrado:** centralize pelo **centro de massa** do desenho, não da caixa;
  ícones assimétricos (sino, balão) precisam de deslocamento.
- **Texto em botão:** caixa-alta e números sem descendentes parecem altos demais no meio
  matemático; compense 1 px para baixo. Ícone + texto: o ícone costuma precisar subir/descer 1 px.
  Use `padding` vertical ligeiramente menor que o horizontal × 2 (ex.: 12/20 px).
- **Margem óptica:** aspas, travessões e letras como "T", "V", "A" no início da linha parecem
  recuadas; em títulos grandes, puxe-as levemente para fora (recuo negativo) para alinhar a
  borda visual.
- **Linhas finas vs. grossas:** um fio de 1 px parece mais curto que um bloco; ícones de traço fino
  pedem um pouco mais de tamanho que os preenchidos.
- **Cantos aninhados:** raio interno = raio externo − espaço entre eles.
- **Centro óptico de uma área** (prática tradicional, não verificada em estudo): fica ligeiramente acima do centro geométrico; um bloco
  "centralizado" verticalmente costuma ficar melhor um pouco acima (margem inferior maior — o
  mesmo raciocínio das margens do cânone de página).

## 7. Direção do olhar e vetores
- Rostos atraem o olhar. Em banners com rosto olhando **para o texto/produto** (olhar desviado),
  a atenção ao texto e ao produto e a lembrança da marca aumentaram; com olhar **direto para o
  leitor**, a atenção ficou presa no rosto (Sajjacholapunt & Ball, 2014, eye tracking, resumo
  lido). Use: pessoa olhando para o título ou CTA; não para fora da página.
- Linhas na foto (rua, mesa, braço), setas implícitas e diagonais conduzem o olho: aponte-as
  para o conteúdo.
- Elementos cortados na borda sugerem continuidade e convidam à rolagem.

## 8. Checklist rápido de percepção
- [ ] Agrupamento lido sem bordas (proximidade + alinhamento)?
- [ ] 3 níveis de tamanho perceptíveis, não 7 parecidos?
- [ ] Peso equilibrado (blur), hierarquia mantida em cinza?
- [ ] Ícones e formas redondas com compensação óptica?
- [ ] Olhar das pessoas nas fotos apontando para o conteúdo?
- [ ] Contraste concentrado em 1–2 dimensões?
