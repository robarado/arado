---
name: Auditoria de QA web responsivo
description: "Audita o QA de sites responsivos: rolagem lateral com elementos
  animados, contraste de texto (inclusive sobre foto), rótulos condicionais e
  verificação de correções em rodadas. Use ao revisar um site antes de liberar,
  sem alterar arquivos nem publicar."
---

# Auditoria de QA web responsivo

## Escopo
- Audite apenas o que foi autorizado. Não edite arquivos, não publique e não mexa em produção.
- Responda somente com texto. Liste as páginas e larguras que vai cobrir antes de medir.

## Procedimento

1. **Monte a matriz de cobertura.** Use larguras de celular (360 e 390 px), tablet (768 px), notebook (1024 e 1280 px) e tela larga (1920 px). Inclua as larguras de transição entre layouts, como 900 px. Cubra todas as páginas do site.
   - Meça também com a barra de rolagem clássica ativa, que ocupa cerca de 15 px. Ela muda o limite de largura em que o layout quebra.
   - Meça com e sem preferência de movimento reduzido.

2. **Meça rolagem lateral pela diferença de largura.** Compare a largura total do conteúdo com a largura da janela, em cada página e largura da matriz. Registre o excesso em px.
   - Trate uma medição isolada como insuficiente quando houver animação. Um elemento que gira, pulsa ou se move muda a largura ao longo do tempo e pode ficar de fora de uma amostra.
   - Faça amostras repetidas ao longo de um ciclo completo da animação, em intervalos curtos. Registre o pico e o instante em que ocorreu.
   - Antes de aceitar um resultado "zero", confirme que a medição-base não está errada. Um zero herdado de uma medição com erro não prova nada.

3. **Meça contraste de texto sobre cor sólida.** Calcule a cor computada do texto contra o fundo sólido real.
   - Mínimo de 4,5:1 para texto pequeno e 3:1 para texto grande, como títulos muito grandes.
   - Títulos em fonte de script também contam como texto. Eles costumam ficar abaixo do mínimo mesmo com cor escura.
   - Elementos decorativos, como números de passo ou selos, entram na checagem.

4. **Meça contraste de texto sobre foto ou gradiente.** Não use a cor média da área. Use o percentil 5% dos pixels da caixa do texto, que representa o pior trecho realista.
   - Meça em pelo menos duas larguras, porque o recorte da foto muda com o layout.
   - Um pixel pior pode vir de elemento vizinho. Registre o pior caso e a caixa medida, para que o responsável possa conferir.

5. **Confira rótulos condicionais.** Quando um botão ou texto depende da hora, da página de origem ou de outra regra, teste em horários diferentes ou simule a hora.
   - Não conclua que um rótulo não existe só pela leitura do código. Verifique o HTML renderizado nas páginas.
   - Quando uma regra exclui a própria página de destino, confirme se o comportamento é intencional antes de marcar como defeito.
   - Verifique cada página separadamente. Um rótulo pode aparecer só na página inicial.

6. **Confira acessibilidade do elemento oculto.** Se uma barra ou painel some em uma largura, confirme que está oculto com inert ou aria-hidden e que a opacidade muda quando há preferência de movimento reduzido.

7. **Verifique a presença de placeholders e direitos.** Liste imagens de placeholder, como "foto a enviar", e personagens ou marcas que possam ter direitos de uso. Relate para confirmação. Não decida direitos.

8. **Rode a regressão.** Após cada correção, repita a matriz completa. Procure erros de console e rolagem lateral estática.

## Decisões
- Classifique cada achado como Alta, Média ou Baixa, e marque como aberto, fechado ou não verificado.
- Uma correção só vira fechado depois de uma rodada nova de medição. Relatos de "corrigido" ou "não reproduzido" não bastam.
- Se a medição de um item não reproduz o defeito, mantenha o item aberto e peça medição com amostras no tempo.
- Quando o achado depende de preferência visual, como degradê, faixa ou pílula, separe o critério técnico, que é o contraste mínimo, da escolha de design. Confirme o critério e deixe a escolha de design para quem a definiu.

## Formato do relatório
- Lista de veredito por item: aberto, fechado ou não verificado, com a medição e o pior caso.
- Caminho ou identificador das evidências, como capturas, tabelas e scripts.
- Lista explícita do que não foi verificado: movimento real, navegadores não testados, dispositivos físicos, leitor de tela, direitos de imagem e rodadas pendentes.
- Veredito geral: aprovado somente se todos os itens de Alta e Média estiverem fechados.

## Verificação final
- Repita a matriz de cobertura inteira antes de dar aprovado.
- Confirme que nenhum arquivo foi alterado durante a auditoria.
