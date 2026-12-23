# "Cara de IA": sintoma → causa → técnica de designer → exemplo

> Sinais consolidados a partir de: `gemini-frontend-design` (Google, Apache-2.0),
> `frontend-design` (Anthropic, Apache-2.0), `impeccable` (Paul Bakaus, Apache-2.0),
> `taste-design` (Google Stitch Skills, Apache-2.0), UI UX Pro Max (MIT) e taste-skill (MIT).
> Redação própria em pt-BR; as técnicas vêm de `metodo-criativo.md` e das referências citadas.
> Pesquisa: `research/sinais-cara-de-ia.md` e `research/metodo-criativo.md`.

**Regra-mãe:** nenhum sinal é proibido em si — é **padrão automático** quando aparece sem motivo.
A cura não é "evitar X": é aplicar a **técnica** que gera uma alternativa própria. Se o briefing
pedir X, faça X bem feito. 🔴 = bloqueante (corrigir ou justificar por escrito). 🟡 = atenção.

**Causa-raiz de quase todos:** a IA responde com a média do setor. As técnicas abaixo forçam
três coisas que a designer faz: **partir do mundo do cliente**, **divergir antes de escolher**
e **refinar à mão**.

## Conteúdo e copy
**🔴 Dado inventado** (depoimento, "+500 clientes", prêmio, logo, "Maria S.")
- Causa: preencher a forma "landing" em vez do conteúdo real.
- Técnica: inventário de provas reais na etapa de briefing (o que o cliente **pode provar**:
  registro, anos, endereço, fotos, avaliações públicas); onde faltar, marcador `[ ]` e uma
  seção desenhada para funcionar mesmo vazia.
- Ex.: em vez de "+1.000 sorrisos", `[nº real de atendimentos — pedir ao cliente]` e, até lá,
  "Atendemos no Ipiranga desde 2009 · CRO-SP [nº]".

**🔴 Copy vaga** ("Soluções inovadoras", "Eleve sua experiência")
- Causa: falta de atributos e de oferta concreta.
- Técnica: fórmula *o que + para quem + onde/quando + como agir*; reescrever cada título para
  passar no teste "só este cliente diria isto?"; tom definido nas 4 dimensões da NN/g.
- Ex.: "Contabilidade para MEI e pequenas empresas do ABC, com resposta no mesmo dia".

**🔴 CTA vago** ("Saiba mais", "Começar")
- Causa: ação principal não definida.
- Técnica: verbo + objeto + (prazo/condição) derivado da ação nº 1 da Ficha.
- Ex.: "Agendar avaliação" · "Pedir orçamento pelo WhatsApp" · "Ver cardápio de hoje".

**🟡 Manifesto no hero / 🟡 "Por que nos escolher" com qualidade-compromisso-excelência**
- Causa: falta de diferencial real.
- Técnica: entrevista curta (ou premissa marcada) sobre "o que você faz que o concorrente não
  faz?"; transformar cada diferencial em **prova** (foto, número real, processo descrito).
- Ex.: "Explicamos o orçamento em consulta, item por item, antes de começar" + foto da ficha.

**🟡 Excesso de emojis, exclamações, "✨"**
- Técnica: tom "factual × entusiasmado" decidido; ênfase por tipografia e hierarquia, não por
  pontuação.

## Composição e layout
**🔴 Hero genérico** (título + 2 botões à esquerda, imagem à direita, faixa de números)
- Causa: primeira ideia provável, sem divergência.
- Técnica: **3 direções** com eixos diferentes (tipografia-cartaz × editorial ×
  foto-protagonista) e convergência com critério; **esboço de massas** antes do detalhe.
- Ex.: contabilidade → direção "índice": o hero é uma lista numerada dos 4 serviços em tipo
  grande, com preço inicial alinhado à direita como numa tabela.

**🔴 Grade de 3 cards idênticos em toda seção**
- Causa: falta de hierarquia entre itens; todos "valem igual".
- Técnica: perguntar qual item é o principal e **dar a ele outra escala** (1 grande + 2
  pequenos, lista com destaque, tabela comparativa, linha do tempo); variar a forma por tipo de
  conteúdo (processo = sequência; serviços = lista; provas = foto).
- Ex.: dentista → "Implante" em bloco 61,8 % com foto real; "Limpeza" e "Clareamento" em lista ao lado.

**🟡 Espaçamento sem ritmo / tudo com o mesmo espaço vertical**
- Técnica: sistema de proporção (Fibonacci×4 ou 8-pt) + **partitura da página** (denso → aberto →
  denso), escrita antes do layout. Espaço entre grupos ≈ φ × espaço dentro do grupo.

**🟡 Tudo centralizado** → Técnica: eixo de alinhamento definido (esquerda forte ou linha áurea)
e centro só para momentos solenes (CTA final, citação).

**🟡 Card dentro de card; borda + sombra + fundo juntos** → Técnica: separar por **um** recurso
(espaço, depois tom de fundo, por último linha); Gestalt de região comum com parcimônia.

**🟡 Assimetria aleatória / sobreposições sem função** → Técnica: assimetria **com eixo e
contrapeso** (equilíbrio assimétrico, NN/g); toda quebra de grid aponta para o conteúdo principal.

**🟡 Hero 100vh onde o conteúdo deveria abrir** → Técnica: escolher o topo pelo propósito
(cardápio abre no cardápio, blog no texto).

**🟡 Ambição só na 1ª dobra** → Técnica: **elemento assinatura** que gera o sistema (divisores,
marcadores, estados) e reaparece até o rodapé; revisão "seção por seção" com o teste do blur.

## Tipografia
**🔴 Fonte padrão sem justificativa** (Inter/Roboto/Poppins/Montserrat em tudo)
- Causa: escolha por hábito.
- Técnica: derivar da **classificação** que combina com os atributos (humanista = próximo;
  grotesca = neutro/técnico; geométrica = moderno/limpo; serifa de transição = confiável;
  slab = robusto) + teste de 3 candidatas no título real em pt-BR (acentos, "R$", números).
- Ex.: escritório de 30 anos → serifa de texto com bons números old-style no corpo, grotesca
  só em rótulos.

**🟡 Eyebrow em CAIXA-ALTA espaçada acima de todo título** → Técnica: hierarquia por
**tamanho e peso** primeiro; rótulo só quando informa (categoria real, data), em sentence case.

**🟡 Palavra do título em outra cor/itálico/gradiente** → Técnica: ênfase vem da escrita (a
palavra certa no começo) e da quebra de linha feita à mão; destaque só se for a ideia do conceito.

**🟡 Numeração decorativa 01/02/03** → Técnica: números só para sequência real; para itens
paralelos, use o próprio nome em peso maior.

**🟡 Monoespaçada "para dar ar técnico"** → Técnica: `font-variant-numeric: tabular-nums` na
fonte de texto; mono só para código.

**🟡 Escala sem hierarquia (16/18/20/22/24)** → Técnica: escala por razão (`scripts/proporcao.py`)
e **no máximo 3 tamanhos** no corpo; diferenciar por peso, cor e espaço.

## Cor e superfície
**🔴 Gradiente roxo→azul sem o cliente ter roxo**
- Causa: paleta da "estética de tecnologia" média.
- Técnica: **paleta extraída do mundo do cliente** (foto da fachada, material, uniforme, produto)
  com conta-gotas e ajuste em OKLCH; restrição "1 cor + preto" como ponto de partida.
- Ex.: padaria → farinha (fundo), casca do pão (acento), carvão do forno (texto).

**🟡 Fundo quase preto + neon com glow / 🟡 creme + serifa + terracota para qualquer assunto**
- Técnica: escolher **valor** (claro/escuro) pelo uso (lido de dia? à noite? por idosos?) e
  só depois matiz; checar se a paleta passa no "trocar o nome do cliente".

**🟡 Glassmorphism, blobs, grão decorativo** → Técnica: textura só se vier do material da marca
(papel, tecido, azulejo) e for usada em um lugar.

**🟡 Mesma sombra e mesmo raio em tudo** → Técnica: profundidade por **níveis** (0, 1, 2) com
significado (fixo, flutuante, modal) e raios em progressão.

**🔴 Contraste abaixo de 4,5:1 no corpo** → Técnica: medir com `scripts/contraste.py`; ajustar a
**luminosidade L em OKLCH** mantendo matiz.

## Ícones, imagens, movimento
**🔴 Emoji como ícone** / **🔴 Ícones aleatórios ou misturados**
- Técnica: **um** conjunto (mesmo traço, grade, cantos), ícone só quando acelera o
  reconhecimento; tamanho do desenho na grade óptica do conjunto (não ampliar 24 → 96 px).
- Ex.: lista de serviços sem ícones, com o nome do serviço em peso 600 — mais forte que 6 ícones genéricos.

**🟡 Ilustração 3D genérica / banco de imagem fingindo ser o cliente**
- Técnica: **briefing de foto** (ver `imagem-e-direcao-de-arte.md`): lista de cenas reais,
  luz, enquadramento e tratamento únicos; sem foto, composição tipográfica e marcador `[foto]`.

**🟡 Fade-and-slide em cada seção, cards que levantam, loops**
- Técnica: movimento com **função** (feedback, continuidade, orientação), 100–300 ms, ease-out
  na entrada, respeito a `prefers-reduced-motion` (ver `movimento.md`).

**🟡 "Role para baixo", setinha pulando, pontinho LIVE** → Técnica: a própria composição convida
a rolar (conteúdo cortado na dobra, ritmo).

**🔴 URLs de imagem chutadas / caminhos locais** → Técnica: só arquivos reais do projeto ou
marcador com dimensões e proporção (`[foto 1600×989, 1,618:1, fachada de manhã]`).

## Teste rápido final (3 perguntas + 2 testes)
1. Trocando o nome do cliente por um concorrente, a página continua fazendo sentido? (Sim = genérica:
   volte às etapas 1–3 do método.)
2. Existe um elemento que só faz sentido para este cliente? (Não = falta a assinatura.)
3. Tem algo inventado? (Sim = bloqueante.)
4. **Blur:** desfocada, a hierarquia se mantém?
5. **Cinza:** sem cor, a hierarquia se mantém?
