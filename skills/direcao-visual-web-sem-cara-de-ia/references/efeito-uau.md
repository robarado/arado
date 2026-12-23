# Efeito UAU (regra base)

Vale para tudo que criarmos, da logo ao site e ao sistema. A meta: a pessoa pensa "que diferente, que lindo, quero ver o que vem depois" e continua navegando por vontade própria. Bonito e correto é o piso; inesquecível é a entrega.

O brief do cliente vence esta regra quando a contradiz. O piso de acessibilidade e desempenho vence sempre.

## 1. Cada seção é única

- Toda seção tem um **momento assinatura** próprio: uma interação, revelação ou composição que só ela tem. Duas seções com o mesmo truque é defeito.
- Antes de desenhar, escreva o **mapa de momentos**: uma linha por seção com o que ela prova e qual é o momento dela. Exemplo de formato:

  | Seção | Prova | Momento assinatura |
  | --- | --- | --- |
  | Herói | o que é | `[ex.: produto se monta com a rolagem]` |
  | Como funciona | facilidade | `[ex.: arrastar um controle e ver o resultado mudar]` |

- Um momento por seção, bem feito. Não empilhe três efeitos na mesma seção: isso volta a ser enfeite.
- O momento nasce do assunto (matéria, gesto, vocabulário do cliente), não de um catálogo de efeitos. Se servisse para outro cliente igual, troque.

## 2. Repertório (escolha pelo assunto, nunca repita na página)

| Tipo | Exemplos |
| --- | --- |
| Rolagem que conta | cena que se monta, seção fixa (sticky) com etapas que trocam, linha do tempo que avança, número ou mapa que se desenha |
| Mão na massa | arrastar, comparador antes/depois, simulador ou calculadora, configurador, quiz curto, filtro que reorganiza ao vivo |
| Resposta ao cursor e ao toque | luz, foco ou profundidade que segue o cursor, ímã em botão, cartão que vira, revelação sob a máscara do cursor |
| Mudança de cenário | troca de cor ou clima entre seções, transição entre páginas (View Transitions), texto que se compõe |
| Surpresa | detalhe escondido que recompensa quem explora, easter egg ligado à marca, estado vazio ou de erro com personalidade |
| Mídia viva | vídeo curto em loop, ilustração SVG animada, 3D ou WebGL leve quando o assunto pede |

## 3. Vontade de continuar (gancho honesto)

- **Isca do próximo**: o fim de cada seção deixa ver um pedaço da próxima (imagem que entra, título que começa, cor que muda), para a rolagem parecer recompensa.
- **Recompensa variada**: ritmo diferente a cada seção (uma calma, uma intensa, uma de brincar, uma de ler). Igualdade cansa.
- **Progresso visível** quando a página é longa: barra, índice que acende, capítulos.
- **Toda página interna tem o seu momento**, não só a home. Link para outra página promete algo novo e cumpre.
- **Fim que convida**: a última seção leva para outro conteúdo ou ação, nunca para um rodapé morto.
- Sem truque escuro: nada de urgência falsa, saída escondida, rolagem infinita que prende, som ou pop-up que interrompe. A pessoa fica porque gosta.

## 4. Da logo ao sistema

| Entrega | Onde mora o UAU |
| --- | --- |
| Logo e marca | um conceito com ideia escondida ou dupla leitura, versão animada (entrada de 1 a 2 s, em SVG ou Lottie), comportamento pensado para hover, carregamento e favicon |
| Site e landing | mapa de momentos completo, herói orquestrado, transição entre páginas |
| Sistema e app | onboarding, estados vazios, sucesso de tarefa, transições de tela e microinterações de 80 a 300 ms. Nunca atrapalhe a tarefa: em tela de trabalho (tabela, financeiro, formulário longo) o UAU é fluidez e resposta, não espetáculo |

## 5. Piso que não cede

- `prefers-reduced-motion: reduce`: o momento continua existindo como mudança de estado (opacidade, cor, corte), sem deslocamento nem paralaxe.
- Tudo funciona por teclado e toque. Hover nunca é o único caminho para conteúdo. No mobile, cada momento tem versão de toque ou rolagem.
- Movimento automático acima de 5 s tem pausa (WCAG 2.2.2). Nada pisca mais de 3 vezes por segundo.
- Desempenho: anime `transform` e `opacity`, carregue o pesado só quando a seção chega perto da tela, sem salto de layout. Página que trava perdeu o UAU.
- Texto continua legível e a ação principal continua óbvia em cima de qualquer efeito.

## 6. Verificação (antes de mostrar)

- **Mapa de momentos** entregue, com uma linha por seção e por página interna, sem momento repetido.
- **Teste do "e aí?"**: rolando só pelos screenshots ou gravação, cada seção tem algo que dá vontade de ver a próxima. Seção sem isso volta.
- **Teste do outro cliente**: algum momento caberia igual em outro brief? Se sim, refaça esse momento.
- **Gravação curta** (vídeo ou GIF) dos momentos interativos, porque screenshot não prova movimento.
- Piso da §5 com `PASS`, `FAIL` ou `UNKNOWN`, como no checklist de entrega. Um `FAIL` bloqueia.
