# Processo — do intake à crítica final

Cada passo tem **entrada → pergunta-chave → saída**. Passos com 📄 geram artefato
**sempre salvo** em `DESIGN-BRIEF.md` versionado no repositório do projeto; a rubrica é o
critério de aceite do brief. Quando o projeto já usa OpenSpec ou convenção própria de spec,
siga a convenção local em vez de criar formato paralelo. Modelo pronto:
`assets/design-brief-template.md`. Checklist de insumos: `assets/intake-checklist.md`.

## 0. Intake de matéria-prima 📄
- **Entrada:** o que o cliente já entregou (logo, fotos, textos, registro, contatos, preços).
- **Pergunta:** o que eu tenho de verdade, o que consigo em X dias e o que não terei?
- **Saída:** `assets/intake-checklist.md` preenchido (cópia no repo do projeto) com cada item
  **Tenho / Consigo em X dias / Não terei** e veredito **VERDE / AMARELO / VERMELHO**.
- **Veto:** prova social (depoimento, nº de clientes, prêmio) e dado legal (registro, CNPJ)
  sem fonte real **bloqueiam a seção** que depende deles — não viram marcador decorativo.
- Sem foto real: decisão no passo 4 (ensaio → banco com critério → ilustração); detalhes em
  `imagem-e-direcao-de-arte.md` §2 e §3.

## 1. Briefing
- **Entrada:** pedido, textos, logo, site atual, código, prints, concorrentes + intake.
- **Pergunta:** o que eu sei, o que eu suponho e o que falta?
- **Saída:** lista "Sei / Suponho / Falta". Se for possível conversar, faça até 3 perguntas que
  mudariam o design (ex.: "qual a ação nº 1: agendar, ligar ou pedir orçamento?"). Se não for,
  siga com premissas marcadas `PREMISSA:`.
- Em projeto existente: leia o código, os tokens e o design system **antes** de propor qualquer
  coisa. Refinar ≠ redesenhar.

## 2. Negócio e público 📄
Responda em 5 linhas:
1. **Oferta:** o que se vende, em palavras do cliente final.
2. **Público:** quem, em que momento, em qual aparelho, com qual medo ou pressa.
3. **Ação principal:** uma só (agendar, chamar no WhatsApp, pedir orçamento, comprar, ir à loja).
   Ações secundárias existem, mas não competem.
4. **Confiança:** o que faz esse público confiar (registro profissional, fotos reais da equipe e
   do lugar, endereço, avaliações reais, tempo de mercado, preço claro).
5. **Contexto competitivo:** como os 2–3 concorrentes se apresentam — e onde dá para se diferenciar.

Pesquisa: se não houver dados de usuários, diga. Uma sênior escolhe o método pelo tipo de
pergunta (NN/g, *When to Use Which UX Research Methods*): o que as pessoas **fazem**
(analytics, testes de usabilidade) vale mais do que o que dizem (pesquisas de opinião).
Sugira ao cliente o teste mais barato que responderia a maior dúvida.

## 3. Arquitetura de conteúdo
- Ordem que responde às dúvidas do visitante na sequência em que elas surgem. Para serviço
  local, costuma ser: o que é + onde + como agir → por que confiar → o que está incluso/preço →
  como funciona → dúvidas frequentes → ação de novo + contato/mapa.
- Escreva títulos de seção como frases que se sustentam sozinhas (o visitante lê em
  "bolo de camadas", NN/g). Se só os títulos forem lidos, a página ainda deve convencer.

## 4. Direção de arte 📄 (Ficha de Direção) — com método criativo
Siga as 9 etapas de `metodo-criativo.md`. A Ficha **precisa** registrar:
- **Atributos:** 3–5 adjetivos com o oposto que não queremos (`sóbrio × sisudo`) + tom nas
  4 dimensões da NN/g.
- **Referências fora do nicho** (6–10, no máx. 2 do setor), cada uma com o porquê.
- **Conceito** (1 frase) e **metáfora visual** do mundo do cliente → regras que ela gera.
- **3 direções distintas** (eixos diferentes: tipografia-cartaz × editorial × foto-protagonista
  etc.), cada uma com fonte, paleta, 1ª dobra ASCII, assinatura e risco.
- **Convergência:** notas por critério, **direção escolhida e justificativa**, descartadas e por quê.
- **Restrições deliberadas** (1–3) e o **elemento assinatura** com o sistema que ele gera.
- **Matéria-prima:** de onde vem a linguagem visual (o bairro, o material, o ofício, a foto real,
  a história do dono). Nunca "o que sites de dentista costumam fazer".
- **Paleta:** 4–6 cores com nome, valor (hex ou OKLCH) e papel; contraste medido.
- **Tipografia:** família(s), classificação, papéis, motivo, acentos pt-BR, licença.
- **Sistema de proporção** (ver `proporcao-e-geometria.md`): razão da escala de texto e do
  display, sistema de espaço, proporções de imagem (máx. 3), relação de colunas, regra de foco —
  com o porquê e a alternativa descartada. Gere os números com `scripts/proporcao.py`.
- **Imagem (decisão no fluxo):** ensaio real (único caminho que libera o critério 12 a 4) →
  banco de imagens com critério (só objetos/lugares/texturas, mesma série do mesmo autor,
  marcador `[foto provisória — substituir]`, licença registrada) → ilustração. **Proibido**
  banco apresentado como se fosse o cliente (critério 12 = 0). Detalhes em
  `imagem-e-direcao-de-arte.md` §2 (briefing de foto) e §3 — sem duplicar o conteúdo de lá.
  Registre também fonte das fotos, luz, enquadramentos, tratamento, ícones, ilustração (ou "nenhuma").
- **Layout:** partitura da página e wireframe ASCII da 1ª dobra (desktop e mobile) como
  **massas** (etapa 8 do método).
- **Movimento** (ver `movimento.md`): o que se move, quando, duração e curva — ou "só feedback".

## 5. Teste do genérico
- Escreva mentalmente o mesmo pedido para outro cliente do mesmo setor. Se você chegaria na
  mesma Ficha, ela é padrão, não escolha. Volte às etapas 1–4 do método e **registre**:
  "troquei X por Y porque Z".
- Rode a Ficha contra `anti-cara-de-ia.md` (cada sinal tem a técnica que gera a alternativa).
  Item 🔴 = revisar antes de seguir.

## 6. Sistema (tokens)
- Escala tipográfica (razão escolhida e justificada), espaçamento (Fibonacci×4 ou 8-pt), cores
  semânticas (OKLCH recomendado), raios por nível, sombras, durações e curvas. Partida:
  `assets/tokens-base.css` (8-pt, razão livre) ou `assets/tokens-aureos.css` (√φ/φ, Fibonacci).
- Em projeto existente, use os tokens que já existem; crie novos só com justificativa.

## 7. Layout, componentes e copy
- Comece por massas (blocos cinza) e teste blur + escala de cinza antes dos detalhes.
- Construa a primeira dobra até ficar boa **antes** de seguir; ela define o padrão de qualidade.
- Faça ao menos 2 ciclos de crítica "o que tirar / o que exagerar" e o refinamento óptico
  (ícones, overshoot, kerning de títulos, quebras de linha à mão, recortes por breakpoint).
- Sustente a mesma ambição até o rodapé: varie o ritmo das seções em vez de cair em
  grade de cards depois da primeira tela.
- Cada componente com estados: padrão, hover, foco, ativo, desabilitado, carregando, erro, vazio.
- Copy real ou marcadores explícitos. Nada de "Lorem ipsum" no entregável.

## 8. Verificação técnica
- `acessibilidade.md` + `seo-performance.md` + `implementacao-responsiva.md`.
- Contrastes com `python3 scripts/contraste.py`.
- **Loop visual obrigatório:** render → screenshot em **1440, 1024, 768 e 390** → olhar →
  nota → corrigir (**1 a 2 ciclos** dentro do teto de 3 ciclos da skill).
  Chrome headless (testado nesta máquina, sem instalar nada):
  `& 'C:\Program Files\Google\Chrome\Application\chrome.exe' --headless --disable-gpu --hide-scrollbars --screenshot="<saida.png>" --window-size=<largura>,<altura> "file:///<caminho/da/pagina.html>"`
  Em agente com Doop: `create_frame` + `set_frame_html` + `get_frame_screenshot`.
- Sem ferramenta de render, diga explicitamente que a revisão visual não foi feita
  (critérios 3, 6, 9, 11 e 12 valem no máximo 3).

## 9. Crítica final 📄
- Rubrica de `rubrica.md`, com evidência por critério.
- O comando `/revisar-design` pré-preenche a parte determinística (`scripts/revisao.py` +
  `scripts/contraste.py`); complete o julgamento visual e o veredito.
- Corte de entrega: média ≥ 3,0; nenhum critério < 2; zero bloqueantes anti-IA.
- Até 3 ciclos de correção. Depois disso, entregue com transparência sobre o que ficou abaixo.

## Justificativa de decisões (como escrever)
Formato curto, uma linha por decisão:
`Decisão → Motivo ligado ao público/objetivo → Alternativa descartada e por quê.`
Ex.: `Serifa humanista no título → passa cuidado e tradição para um escritório de 30 anos →
descartei geométrica sem serifa porque deixava com cara de fintech.`
