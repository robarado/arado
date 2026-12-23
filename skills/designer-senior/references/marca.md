# Marca — o básico que uma designer de sites precisa dominar

> Base: NN/g, *The Four Dimensions of Tone of Voice* (Moran, 2016, lida) para personalidade e
> anti-tom; Bierut ("o problema contém a solução", Design Observer, lido); Paul Rand ("Design and
> the Play Instinct", lido) para restrição; o resto é prática profissional. Método completo de
> criação: `metodo-criativo.md`.

## O que é a marca no site
Não é só o logo: é o **sistema** que faz o cliente ser reconhecido sem o logo.
1. **Personalidade:** 3–5 atributos com opostos (`sóbrio × sisudo`) e tom nas 4 dimensões da NN/g.
2. **Logo** (símbolo e/ou logotipo) e suas versões.
3. **Cor:** papéis (fundo, texto, acento) mais que "cores da marca".
4. **Tipografia:** voz visual (1–2 famílias).
5. **Imagem:** linguagem fotográfica/ilustração (`imagem-e-direcao-de-arte.md`).
6. **Elemento assinatura:** a forma, padrão ou gesto gráfico próprio.
7. **Voz:** como escreve (copy.md).
8. **Proporção e ritmo:** o sistema de medidas (`proporcao-e-geometria.md`) também é identidade.

## Cliente com marca existente
- **Respeite e estenda**, não redesenhe sem pedido. Levante: arquivos vetoriais, cores exatas
  (peça o manual ou meça no vetor, nunca em print comprimido), fontes licenciadas.
- Se a marca é fraca, proponha melhorias **no site** (tipografia, paleta de apoio, fotos) e
  registre como sugestão; redesign de logo é outro projeto.
- Logo ruim no hero: reduza o protagonismo (logo pequeno no menu) e deixe a assinatura visual e a
  foto carregarem a identidade.

## Cliente sem marca (marca mínima viável)
- Logotipo tipográfico: nome na fonte de display da Ficha, com ajuste de kerning à mão, um
  detalhe próprio (ligadura, corte, acento desenhado) e versão curta (monograma) para favicon.
- Paleta e tipografia da Ficha viram "manual de 1 página" (`DESIGN-BRIEF.md`).
- Diga ao cliente que é identidade provisória para o site, não um projeto de marca completo.

## Validação de um logo (aplique antes de usar)
- Legível a **16–24 px** (favicon, menu mobile) e a 1 cor (preto e branco).
- Funciona **invertido** (fundo escuro) e sobre foto (com área de proteção).
- Versões: horizontal, empilhada, símbolo isolado.
- **Área de proteção** = um módulo do próprio logo (ex.: altura da letra "x" do logotipo) em
  volta; tamanho mínimo definido em px.
- SVG otimizado, com `<title>` e `aria-label`/`alt` com o nome da empresa.
- Construção geométrica (grade, círculos em Fibonacci) ajuda a consistência de curvas, mas não
  substitui os testes acima (ver ceticismo em `proporcao-e-geometria.md`).

## Consistência e variação
- **Constantes:** logo, acento, fonte de título, assinatura, tratamento de foto, sistema de
  proporção.
- **Variáveis:** layout por seção, densidade, tamanho de imagem, fundo claro/escuro em faixas.
- Uma marca forte aguenta variar o layout; uma marca fraca precisa de layout repetitivo para ser
  reconhecida — e isso é o que vira "template".
