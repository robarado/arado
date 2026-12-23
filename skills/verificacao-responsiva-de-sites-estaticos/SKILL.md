---
name: Verificação responsiva de sites estáticos
description: "Verifica a responsividade de sites estáticos (HTML, CSS e JS) em
  várias larguras: rolagem lateral, erros de console, menu mobile, barras fixas,
  movimento reduzido e links. Use antes de entregar um site ou quando a
  verificação responsiva for pedida."
---

## Procedimento

1. Leia a especificação de responsividade e o estado de design do projeto, se existirem. Confirme a revisão do componente presente na cópia de trabalho (use um marcador de revisão ou um texto único da página), porque uma revisão pode mudar comportamento sem mudar o layout visível.
2. Trabalhe sempre numa cópia. Não meça nem edite a fonte.
3. Sirva a cópia com um servidor estático local em porta livre, ou abra por file:// se os caminhos forem relativos e nenhum script depender de fetch. Pare o servidor ao final.
4. Use playwright-core com o Edge instalado (channel 'msedge') ou outro Chromium já presente, em vez de baixar um navegador novo. Antes de chamar uma ferramenta, confirme o nome qualificado exato e o schema dela; respeite os limites dos parâmetros.
5. Para cada página e cada largura (360, 390, 768, 900, 1024, 1280 e 1920 px):
   - Defina o viewport.
   - Desative animações e transições antes de medir (CSS com animation e transition em none, ou emulação de prefers-reduced-motion: reduce). A automação não mostra movimento real, então a medição deve ser do estado final.
   - Meça document.documentElement.scrollWidth e document.documentElement.clientWidth. Há rolagem lateral se scrollWidth for maior que clientWidth.
   - Colete erros de console, avisos e exceções não tratadas de cada página.
   - Se houver vazamento, ache os elementos cujo getBoundingClientRect().right passa de clientWidth.
6. Verifique a interação:
   - Menu mobile: abre com o botão, Tab percorre os itens, Esc fecha e o foco volta ao botão. Teste em 390 e 768 px.
   - Cabeçalho fixo: confirme a partir do breakpoint definido.
   - Barras flutuantes: confirme que aparecem e somem nos pontos certos, e que não cobrem conteúdo importante.
   - Elementos ocultos: devem ter inert e aria-hidden, sem foco por teclado.
   - Links internos: confira se os alvos (ids e arquivos) existem.
   - Links externos: abrem em nova aba com rel='noopener'.
7. Salve prints por página e largura numa pasta de evidência, no mínimo em 390 e 1280 px, com nomes que identifiquem página e largura.

## Regras por passo

- Passo 1: remova da cópia atributos de ferramenta de protótipo, scripts de teste, botões de teste e placeholders de carregamento, porque vazam para a versão final e confundem a revisão.
- Passo 5, medição: não use window.innerWidth. No Windows com barra de rolagem clássica ele inclui cerca de 15 px da barra e acusa rolagem que não existe.
- Passo 5, medição: desative animações antes de medir, porque a automação não exibe movimento e o estado intermediário gera falsos resultados.
- Passo 5, layout: camadas decorativas com largura fixa (por exemplo 1152 px) cortam telas menores. Use largura fluida com max-width como teto e overflow hidden no contêiner da decoração.
- Passo 5, layout: SVGs e anéis decorativos maiores que a tela vazam. Limite com max-width: 100% e ajuste a posição.
- Passo 5, escala: scripts que escalam a página devem usar clientWidth, não innerWidth, para não sobrar rolagem com barra clássica.
- Passo 6, barras fixas: dispare a aparição por IntersectionObserver em elementos de referência da página, não por distâncias em pixels, porque o zoom muda essas distâncias entre breakpoints. Teste em toda a faixa do breakpoint.
- Passo 6, movimento: respeite prefers-reduced-motion e não deixe animação de entrada esconder o conteúdo, para que o texto continue legível sem JavaScript.
- Passo 6, acessibilidade: conteúdo oculto sem inert e aria-hidden ainda recebe foco por teclado, o que quebra a navegação.
- Passo 5, console: erros de console só são aceitáveis se forem registrados e justificados no relatório, porque podem indicar recursos faltando.
- Qualquer etapa: não invente preço, desconto, estoque, contato, prazo ou avaliação. Mostre placeholders visíveis e marcados, centralizados num arquivo de configuração, porque dado falso publicado é difícil de corrigir.
- Qualquer etapa: não troque framework nem adicione backend sem confirmar com quem pediu, porque isso muda o escopo da entrega.

## Como o resultado deve sair

- Zero erros de console e zero rolagem lateral em todas as larguras medidas, em todas as páginas.
- Relatório curto com: páginas verificadas, larguras, caminhos dos prints, placeholders abertos, desvios do protótipo e o que não foi possível verificar.
- Declare que animações foram desligadas na medição e que o movimento real não foi visto.
- Liste o que depende de hardware ou navegador não testado, como celular físico, Safari e iOS.
- Não publique nem hospede nada sem autorização explícita. Não altere arquivos fora da cópia de trabalho.
