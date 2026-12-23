# Imagem e direção de arte — foto, ilustração, ícones e recortes

> Fontes (lidas): Jakob Nielsen, *Photos as Web Content* (NN/g, 2010, revisado 2026) — eyetracking:
> fotos que carregam informação (produto, pessoas reais da empresa) são examinadas; fotos
> decorativas genéricas são ignoradas; MDN, *Using responsive images in HTML* (direção de arte com
> `<picture>`, troca de resolução com `srcset`/`sizes`); Sajjacholapunt & Ball (2014) sobre
> direção do olhar. O resto é prática profissional, marcada como tal. URLs em
> `research/percepcao-cor-movimento.md`.

## Princípio
**Imagem é conteúdo, não decoração.** Cada imagem precisa responder: *que informação ou prova
ela dá?* (o lugar, a equipe, o produto, o resultado, o processo). Nielsen: "pessoas reais = bom",
"detalhe de produto = bom", "foto ilustrativa de banco = ignorada". "Invista em boas sessões de
foto: um grande fotógrafo pode somar muito valor de negócio ao site."

## 1. Linguagem fotográfica da marca (decida 1 de cada e mantenha)
- **Enquadramento:** aberto (contexto, lugar) · médio (pessoa no ofício) · fechado (mãos,
  textura, produto). Defina a proporção entre eles no site (ex.: 1 aberto no hero, médios nas
  seções, fechados como detalhes).
- **Ângulo:** altura dos olhos (próximo, honesto) · de cima/flat lay (organizado, produto) ·
  de baixo (imponente — raro em serviço local).
- **Luz:** natural lateral de janela (calor, verdade) · difusa e alta (clínico, limpo) · dura e
  contrastada (moda, gastronomia autoral). Uma direção de luz para o site todo.
- **Composição:** sujeito em linha de terço ou áurea, com **espaço livre do lado do texto**;
  horizonte nivelado; linhas da cena apontando para o conteúdo; olhar da pessoa para o título.
- **Tratamento:** mesma temperatura de cor, mesmo contraste e mesma saturação em todas as fotos
  (um "preset" da marca). Opções: natural fiel · quente e suave · P&B com 1 cor de marca · duotone.
- **Gente:** pessoas reais do cliente, fazendo o trabalho real, em situação real; diversidade
  verdadeira do público. Proibido apresentar modelo de banco como equipe.

## 2. Briefing de foto para o cliente (modelo pronto)
```
Objetivo: mostrar <prova/emoção> para <público>.
Lista de cenas (prioridade):
 1. Fachada/entrada de manhã, de frente, porta aberta (hero, paisagem 1,618:1, espaço à esquerda p/ título)
 2. <Profissional> atendendo, médio, olhar para o cliente (seção "como atendemos", 4:5)
 3. Mãos + ferramenta do ofício, fechado (detalhes, 1:1)
 4. Equipe completa, informal, luz natural (sobre nós, 3:2)
 5. Produto/resultado real com legenda (prova, 3:2)
Luz: natural, sem flash direto; horário <manhã/fim de tarde>.
Tratamento: <quente suave>; sem filtros de app; arquivos ≥ 2400 px no lado maior.
Celular serve: modo retrato desligado, lente 1×, limpar a lente, segurar na horizontal p/ 1, 4, 5.
Autorização de uso de imagem de cada pessoa fotografada.
```

## 3. Banco de imagem sem "cara de banco"
Quando não há foto do cliente (e com aviso de que é provisório):
- Prefira **objetos, lugares e texturas** a pessoas posadas; pessoas só em situação plausível,
  sem olhar para a câmera sorrindo.
- Escolha uma série do **mesmo fotógrafo** (luz e tratamento coerentes).
- Recorte de forma autoral (fechado, assimétrico) e aplique o tratamento da marca.
- Nunca use para provar algo (equipe, resultado, local). Marque `[foto provisória — substituir]`.
- Verifique a licença (uso comercial, sem atribuição obrigatória ou com crédito) e registre.

## 4. Ilustração
- Use quando a foto não pode mostrar (conceito abstrato, processo, produto que ainda não existe)
  ou quando ela é a **assinatura** da marca. Não use para "preencher".
- Um estilo, um ilustrador (ou um sistema): mesma espessura de traço, paleta da marca, mesma
  lógica de luz e perspectiva. Nada de mistura de 3D genérico com flat.
- Diagrama > ilustração quando a mensagem é "como funciona".

## 5. Iconografia consistente
- **Um conjunto** com: mesma grade (ex.: 24 px com área viva de 20 px), mesmo traço (1,5 ou 2 px),
  mesmos cantos e terminais, mesmo estilo (traço **ou** preenchido, com o preenchido reservado ao
  estado ativo).
- Ícone só quando reconhecido sem legenda **ou** acompanhado de texto; nunca como enfeite de
  card. Ajuste óptico ao alinhar com texto (ver `gestalt-e-percepcao.md`).
- Tamanho pensado para o uso: 16–20 px em linha de texto, 24 px em navegação; ícone "de destaque"
  grande é outro desenho, não o de 24 px ampliado.
- Licença registrada (ex.: Lucide ISC, Phosphor MIT, Material Symbols Apache-2.0 — confira na
  fonte antes de usar).

## 6. Proporções e recortes
- Defina **no máximo 3 proporções** e papéis fixos: ex. hero 1,618:1 (ou 16:9), cards 3:2,
  retratos 4:5. Use `aspect-ratio` + `object-fit: cover` para nunca distorcer e para reservar
  espaço (evita CLS).
- **Direção de arte responsiva (MDN):** paisagem com a cena inteira no desktop, recorte vertical
  no sujeito no celular, com `<picture>` e `<source media>`; resolução com `srcset` + `sizes`.
```html
<picture>
  <source media="(min-width: 64rem)" srcset="fachada-1600.avif 1600w, fachada-2400.avif 2400w"
          sizes="100vw" type="image/avif">
  <source srcset="fachada-retrato-800.avif 800w, fachada-retrato-1200.avif 1200w"
          sizes="100vw" type="image/avif">
  <img src="fachada-1600.jpg" alt="Fachada azul da Padaria Estrela com a porta aberta, de manhã"
       width="1600" height="989" fetchpriority="high">
</picture>
```
- `object-position` mantém o ponto de interesse parado quando o recorte muda (ex.:
  `object-position: 62% 38%` se o rosto está na linha áurea). Confira em 390, 768, 1440 px.
- Recorte pelo **sentido**: não corte em articulações (pulso, joelho), não corte a testa
  pela metade em retratos médios, deixe "espaço de olhar" na direção do olhar.
- Texto sobre foto: só em área calma, medindo o contraste no pior ponto; prefira bloco sólido ou
  degradê localizado a véu escuro sobre a foto toda.

## 7. Texto alternativo e performance
- `alt` descreve **a informação** da imagem no contexto ("Dra. Ana examinando criança na cadeira
  azul"), não "imagem de dentista". Decorativa = `alt=""`.
- AVIF/WebP com fallback; hero com `fetchpriority="high"` e sem `loading="lazy"`; demais com
  `loading="lazy"`; sempre `width`/`height`.

## 8. Registro na Ficha de Direção
```
Imagem: fotos reais do cliente (briefing enviado) · luz natural lateral · tratamento quente suave ·
enquadramentos: aberto no hero, médio nas seções, fechado em detalhes · proporções 1,618:1 / 3:2 / 4:5 ·
ícones: Lucide 1,5 px só na navegação e no formulário · sem ilustração.
```
