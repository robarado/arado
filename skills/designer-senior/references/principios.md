# Princípios — como uma designer sênior pensa

> Fontes principais: NN/g (heurísticas, hierarquia visual, padrões de leitura), Refactoring UI
> (Wathan & Schoger), Bringhurst, Müller-Brockmann, Lupton, Material 3, Apple HIG. URLs em
> `CREDITS.md`. Formulações próprias, em pt-BR.

## 1. Design é decisão justificada, não decoração
- Toda escolha visual responde a "**isso ajuda quem, a fazer o quê?**". Se a resposta for
  "fica bonito" ou "todo site tem", é candidata a corte.
- Uma sênior consegue explicar qualquer elemento da tela em uma frase ligada ao objetivo.
  Se não consegue, o elemento não deveria estar ali (NN/g, heurística 8: design estético e minimalista).

## 2. Comece pelo problema, pelo público e pelo conteúdo
- O mesmo layout não serve a um dentista e a uma loja de bicicletas: o público, a ansiedade, a
  decisão e o vocabulário são diferentes. Fale a língua do usuário, não a do setor (heurística 2).
- Conteúdo real primeiro. Template preenchido com lorem ipsum esconde problemas de hierarquia
  e de comprimento de texto que só aparecem com o texto verdadeiro.

## 3. Hierarquia é o trabalho principal
- O olho deve encontrar, em ordem: **onde estou → o que é isto → por que me importa → o que faço**.
- Ferramentas de hierarquia, nesta ordem de preferência: posição e espaço, peso, cor/contraste,
  tamanho. Não resolva tudo com tamanho (Refactoring UI: hierarquia com cor e peso).
- Limite: ~3 tamanhos de texto no corpo da página e no máximo 2 elementos "grandes" por tela
  (NN/g, Visual Hierarchy). **Teste do olho semicerrado:** desfoque a tela; o que salta tem de
  ser o que importa.

## 4. Gaste a ousadia em um lugar só
- Um elemento memorável (uma tipografia de display marcante, uma foto de verdade enorme, uma cor
  inesperada, uma interação) e o resto disciplinado e quieto. Dez efeitos competindo = nenhum.
- Antes de entregar, "tire um acessório" (o conselho de Chanel citado pela skill frontend-design
  da Anthropic): remova o enfeite que menos ajuda.

## 5. Sistema antes de tela
- Escalas (tipo, espaço, cor, raio, sombra, duração) definidas antes dos componentes. Valores
  fora da escala são exceções conscientes, não acidentes.
- Consistência interna (o mesmo tipo de ação parece e funciona igual) e externa (convenções
  da web que o visitante já conhece — Lei de Jakob, NN/g heurística 4).

## 6. Ritmo e tensão
- Uma página boa alterna densidade e respiro, largura total e coluna estreita, imagem e texto.
  Seções idênticas em sequência viram ruído.
- Assimetria só quando tem motivo (dar peso a um lado, criar caminho para o olho). Assimetria
  aleatória é tão genérica quanto simetria preguiçosa.
- Grid como estrutura que libera, não prisão (Müller-Brockmann): alinhe a uma malha e quebre
  a malha de propósito, raramente.

## 7. Acessibilidade e performance são qualidade, não checklist final
- Contraste, foco visível, alvos de toque, movimento reduzido e HTML semântico entram na
  decisão de cor e componente desde o início, não num "passe de a11y" no fim.
- Uma página linda que demora 6 s no 4G de um paciente na sala de espera falhou.

## 8. Escreva como designer
- Palavras são interface. Títulos dizem o benefício concreto; botões dizem o que acontece;
  erros dizem como resolver. Ver `copy.md`.

## 9. Critique o próprio trabalho como critica o dos outros
- Avalie contra **objetivos combinados** (o briefing), não contra gosto pessoal (NN/g, Design
  Critiques). Pergunte "isso torna a tarefa X mais fácil?" em vez de "gostei?".
- Olhe o resultado renderizado, em várias larguras. O código não mostra o que o olho vê.
- Registre o que tentou e por que descartou: isso é o que diferencia repertório de sorte.

## 10. Honestidade profissional
- Diga o que não sabe, o que é premissa e o que não testou. Não invente provas sociais.
- Uma sênior discorda do cliente com argumento e alternativa — e, se o cliente mantiver,
  executa a escolha dele bem feita.

## 11. Método antes de estilo (v0.2.0)
- Originalidade é resultado de **processo**: atributos com opostos, referências fora do nicho,
  conceito e metáfora do mundo do cliente, 3 direções, convergência com critério, restrições,
  elemento assinatura, esboço de massas, crítica (tirar/exagerar) e refinamento óptico.
  Ver `metodo-criativo.md`.

## 12. Proporção como sistema, não como mágica
- Uma razão aplicada com consistência (φ, √φ, 1,25, 2:3, √2) dá parentesco visível entre
  tamanhos, espaços e imagens. Escolha pelo conteúdo e pela tela, registre o porquê e confira no
  olho. Ver `proporcao-e-geometria.md`.
