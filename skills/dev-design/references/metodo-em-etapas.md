# Método em etapas (a ordem de todo trabalho de design)

Como um profissional trabalha: estuda, pensa, imagina, cria com técnica e passa o pente fino antes de chamar de pronto. Este arquivo é **o mapa único**: diz a ordem, o que sai de cada etapa e a porta para avançar. A técnica de cada etapa fica nas fontes indicadas; não repita o conteúdo delas aqui.

```
1 ENTENDER → 2 ESTUDAR → 3 PENSAR → 4 IMAGINAR → 5 CRIAR → 6 PENTE FINO → 7 PRONTO
                                        ↑                          │
                                        └──── volta se reprovar ───┘
```

Regras do mapa:

- **Uma etapa por vez, na ordem.** Não abra o canvas antes da etapa 5.
- **Porta fechada, não avance.** Se a saída de uma etapa não existe, a próxima não começa.
- **Diário de etapas**: no topo de `design/direcao.md`, uma linha por etapa: `N. Etapa — saída — porta OK/pendente`. Ele mostra ao usuário e ao QA que o processo aconteceu.
- **Sem a `designer-senior`** (agente fora do Claude): a técnica vem de `references/principios.md` e `references/anti-ia.md` deste skill e de `references/processo-senior.md` da `direcao-visual-web-sem-cara-de-ia`; meça contraste com qualquer verificador WCAG.
- **Tarefa pequena** (ajuste de componente, correção visual em tela aprovada): pule 1 a 4, faça 5 e os passes 1, 6 e 7 do pente fino.

## 1. Entender

- **Objetivo:** saber o que se vende, para quem, a ação principal e o que existe de matéria-prima.
- **Faça:** intake (Tenho / Consigo / Não terei), briefing, negócio e público em 5 linhas. Em redesign, a captura de fatos do site atual.
- **Técnica:** `designer-senior` passos 0 a 2; `references/redesign-captura.md`.
- **Saída:** intake preenchido e as 5 linhas (em redesign, também `.dev/site-brief.md`).
- **Porta:** a ação principal cabe em uma frase e nenhuma seção depende de dado inventado.

## 2. Estudar

- **Objetivo:** ver como os melhores resolvem este problema antes de ter opinião.
- **Faça:** Dribbble e ThemeForest pelo tema, mais referências fora do nicho. Para cada uma: link, o que aprender, para qual atributo. Monte a matriz do que se repete (o óbvio do setor, que vamos evitar ou superar) e escolha até 3 guias.
- **Técnica:** §5 de `direcao-visual-web-sem-cara-de-ia` e `references/referencias-externas.md`; `designer-senior` método criativo §2.
- **Saída:** `design/referencias.md` com as 3 guias e o que cada uma faz melhor que nós.
- **Porta:** pelo menos uma referência fora do nicho. Sem acesso, o estudo fica declarado incompleto.

## 3. Pensar

- **Objetivo:** decidir o que a página precisa dizer, em que ordem, antes de qualquer forma.
- **Faça:** atributos da marca com opostos (`sóbrio × sisudo`), conceito em uma frase, metáfora do mundo do cliente, hierarquia de conteúdo e lista de seções com o que cada uma prova.
- **Técnica:** `designer-senior` passo 3 e método criativo §1 e §3; passo 1 de `direcao-visual-web-sem-cara-de-ia`.
- **Saída:** conceito, atributos e lista de seções no `design/direcao.md`.
- **Porta:** o conceito diz uma ideia, não um estilo, e não serviria para outro cliente do setor.

## 4. Imaginar

- **Objetivo:** gerar muitas ideias antes de escolher uma. A primeira ideia é a mais provável, e a mais provável é a genérica.
- **Faça, em duas rodadas:**
  1. **Divergir:** 3 direções que mudam a estrutura, não só cor ou fonte (layout em ASCII, paleta, tipo, elemento assinatura, risco). Para cada seção, **3 ideias de momento** pelo efeito UAU (`references/efeito-uau.md` de `direcao-visual-web-sem-cara-de-ia`), escritas em uma linha cada.
  2. **Convergir:** nota de 1 a 5 por critério (atributos, público, diferença da matriz do estudo, viabilidade com o material que o cliente tem, acessibilidade). Escolha uma direção e um momento por seção, e registre o que foi descartado e por quê.
- **Puxe a imaginação** quando as ideias vierem parecidas: "e se fosse uma revista, um objeto do ofício, um jogo, uma vitrine de rua?", "o que este cliente tem que ninguém tem?", uma restrição deliberada (uma cor só, só tipografia na dobra).
- **Técnica:** `designer-senior` método criativo §4 a §7; teste do genérico (passo 5).
- **Saída:** Ficha de Direção completa e mapa de momentos.
- **Porta:** as 3 direções são diferentes na estrutura, nenhum momento se repete e a escolha tem motivo escrito.

## 5. Criar (com técnica)

- **Objetivo:** construir a direção escolhida com ofício.
- **Faça:** tokens antes dos componentes, massas antes de detalhe (teste de blur e de cinza), primeira dobra até ficar boa antes de seguir, depois seção a seção com o mesmo nível até o rodapé. Conteúdo real e mídia primeiro.
- **Técnica:** `designer-senior` passos 6 e 7 e as referências de tipografia, cor, layout, proporção e movimento; `references/principios.md`; mídia primeiro e efeito UAU de `direcao-visual-web-sem-cara-de-ia`; `doop-prototyping`.
- **Saída:** protótipo (Doop ou HTML) com `design/tokens.css`.
- **Porta:** toda seção do mapa existe com o seu momento funcionando, inclusive no mobile.

## 6. Pente fino

- **Objetivo:** olhar o próprio trabalho como um sênior exigente olharia o de outra pessoa, e corrigir antes de mostrar.
- **Antes:** tire screenshots em 390, 768, 1024 e 1440 px e uma gravação curta dos momentos. Revise **só pelas imagens**, como se outra pessoa tivesse feito.
- **Passes, nesta ordem** (do que impede a tarefa para o acabamento):

| Passe | Pergunta | Ferramenta |
| --- | --- | --- |
| 1. Tarefa | Em 5 s eu sei o que é, por que importa e o que fazer? Hierarquia resiste ao blur e ao cinza? | 3 lentes + 2 testes da rubrica `designer-senior` |
| 2. Composição | Grid, proporção, alinhamento óptico, equilíbrio e ritmo de seções variam com intenção? | proporção e Gestalt da `designer-senior`; §5 da auditoria de sinais |
| 3. Tipografia e copy | Escala, medida, quebras à mão, texto específico e sem clichê? | tipografia e copy da `designer-senior` |
| 4. Cor e contraste | Papéis de cor claros e contraste medido? | `scripts/contraste.py` da `designer-senior` |
| 5. Mídia e UAU | Mídia domina? Cada seção tem o seu momento e dá vontade de ver a próxima? | verificações de mídia primeiro e efeito UAU |
| 6. Cara de IA | Algum sinal acima do limite? | `scripts/contar-sinais-ia.js` e auditoria de sinais |
| 7. Robustez | Mobile, estados, teclado, foco, movimento reduzido, desempenho? | checklist de entrega |
| 8. Lado a lado | Diante das 3 referências guias, chegamos ao nível delas? O que elas ainda fazem melhor? | `design/referencias.md` |

- **Em cada passe** anote: o que tirar, o que exagerar, o que corrigir, com severidade (Crítica, Alta, Média, Baixa). Corrija primeiro o Crítico e o Alto.
- **Depois dos passes:** rubrica de 12 critérios com uma frase de evidência cada. Corte: média ≥ 3,0, nenhum critério < 2, zero bloqueante de cara de IA, nenhum `FAIL` em mídia primeiro e efeito UAU.
- **Ciclos:** corrigiu, refaça os passes que a correção afetou. No máximo 3 ciclos; depois, entregue dizendo com honestidade o que ficou abaixo e por quê.
- **Saída:** rubrica final, JSON do contador de sinais e lista do que foi corrigido em cada ciclo.
- **Porta:** corte atingido, com screenshot como evidência.

## 7. Pronto

- Mostre ao usuário: conceito, diário de etapas, referências, antes e depois (em redesign), prints, gravação dos momentos, rubrica e o que não foi testado.
- Aprovação humana é o gate. Parecer técnico ou nota alta não é aprovação.
- Pedido de ajuste do usuário volta para a etapa que ele atinge (cor → 5; estrutura → 4), nunca começa do zero sem motivo.
