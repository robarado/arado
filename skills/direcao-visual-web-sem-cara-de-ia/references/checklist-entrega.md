# Checklist de entrega

Passe antes de entregar especificação, protótipo ou crítica. Marque cada item como `PASS`, `FAIL` ou `UNKNOWN` e registre **só o que foi efetivamente verificado**. Checklist preenchido não é conformidade; scanner automático não é conformidade.

Use apenas as seções pertinentes ao escopo.

## 1. Acessibilidade — WCAG 2.2 AA aplicável

| Critério | Regra | Exceção que vale lembrar |
| --- | --- | --- |
| 1.4.3 Contraste (mínimo) | texto 4.5:1; texto grande (≥24 px, ou ≥18.66 px em negrito) 3:1 | texto decorativo, logotipo, texto desativado |
| 1.4.11 Contraste não textual | 3:1 para borda de controle, estado, ícone com significado e limite de componente | elemento puramente decorativo |
| 1.4.10 Reflow | sem rolagem em dois eixos em 320 px de largura equivalente | tabela, mapa e diagrama que precisam das duas dimensões |
| 2.1.1 Teclado | toda função alcançável e operável por teclado, sem armadilha de foco | — |
| 2.4.7 Foco visível | indicador de foco visível em tudo que recebe foco | — |
| 2.4.11 Foco não obscurecido | o item focado não fica escondido atrás de header fixo, barra ou cookie banner | — |
| 2.5.8 Tamanho do alvo | alvo mínimo 24×24 px CSS na web, ou espaçamento equivalente | alvo inline em texto, alvo controlado pelo agente de usuário, alternativa equivalente na mesma página |
| 2.5.7 Arrastar | toda ação de arrastar tem alternativa de clique simples | quando arrastar é essencial à função |
| 3.2.6 Ajuda consistente | ajuda, contato ou canal de suporte aparece na mesma ordem relativa em todas as páginas | — |
| 3.3.7 Entrada redundante | não pedir de novo informação que a pessoa já forneceu no mesmo fluxo | reinserção essencial, como confirmar senha |
| 3.3.8 Autenticação acessível | não exigir teste cognitivo (decorar, transcrever, resolver puzzle) para entrar | alternativa disponível, ou reconhecimento de objeto/mídia que a pessoa forneceu |

Referência: [WCAG 2.2 quickref](https://www.w3.org/WAI/WCAG22/quickref/).

Também: sinal nunca depende só de cor; ordem de foco segue a leitura; conteúdo novo (toast, dialog, erro) é anunciado; nome acessível de ícone-botão existe.

## 2. Formulários

- Erro preserva o que foi digitado. Nunca limpe o formulário.
- Botão de envio não começa desabilitado. Valide no envio, ou na saída do campo.
- Rótulo visível, não só placeholder.
- Erro: resumo no topo com link para cada campo, mensagem junto ao campo, e foco movido para o resumo.
- Permita colar, inclusive em senha e código.
- Aceite formato tolerante: telefone, cartão, CEP, data com e sem separador.
- Dialog: foco entra no dialog, fica preso enquanto aberto, `Esc` fecha e o foco volta ao gatilho.
- Diga o que é obrigatório antes de a pessoa tentar enviar.

## 3. Layout e responsividade

- Teste em 390, 768, 1024 e 1440 px, e nos dispositivos do escopo.
- Nunca desabilite zoom (`user-scalable=no`, `maximum-scale=1`) e sobreviva a 200% de zoom.
- Prefira `min-h-dvh` a `100vh` por causa da barra de endereço móvel.
- Hierarquia por tamanho, espaço e contraste — não por cor sozinha.
- Uma ação primária por tela. As demais são secundárias ou terciárias.
- Blur e transparência com propósito (profundidade, foco), não como enfeite; verifique contraste sobre o pior fundo possível.
- Nada de informação essencial escondida só para o layout caber.

## 4. Tipografia e cor

- Token semântico (`surface`, `text-muted`, `border`, `danger`), não hex solto no componente.
- Tema escuro é dessaturado e recomposto, não invertido. Verifique contraste nos dois temas — paridade de leitura, não de valor.
- Número em tabela e KPI com `font-variant-numeric: tabular-nums`, alinhado à direita para comparação.
- Prefira quebra de linha a truncamento; para palavra sem espaço use `overflow-wrap: anywhere`. Ao truncar, dê acesso ao valor completo.
- Linha de texto até ~80 caracteres.

## 5. Movimento

- Só `transform` e `opacity`.
- Saída em 60–70% da duração da entrada.
- Stagger de 30–50 ms. Interação em 80–150 ms.
- `prefers-reduced-motion: reduce` desliga deslocamento e paralaxe; mantenha a mudança de estado perceptível.
- Cada seção tem um momento assinatura próprio e nenhum se repete na página (ver [efeito UAU](efeito-uau.md)). A mesma animação em todas as seções é sinal de IA ([anti-cara-de-ia](anti-cara-de-ia.md), §4).

## 6. Dados e gráficos

- Alternativa em tabela ou texto para todo gráfico.
- Categoria distinguível sem cor: padrão, textura, forma, rótulo direto.
- Contraste: elemento de dado ≥3:1; rótulo e eixo ≥4.5:1.
- Tabela ordenável expõe `aria-sort` e o estado da ordenação é visível.
- Eixo não truncado sem aviso; unidade, período e moeda sempre explícitos.
- Zero, nulo e "sem dado" são estados distintos e distinguíveis.

## 7. Mapas

- Atribuição do provedor e da fonte dos dados visível.
- Popup e tooltip com `setDOMContent`/`setText`; nunca HTML interpolado com dado externo (risco de XSS).
- Coroplético usa taxa normalizada (por habitante, por área), não contagem absoluta.
- Escala perceptualmente uniforme e sequencial; não use arco-íris.
- Alternativa não espacial: lista ou tabela com os mesmos dados.

## 8. Honestidade da entrega

- Screenshot comprova aparência; não comprova interação, teclado, leitor de tela nem sucesso da tarefa.
- Build e teste passando não comprovam fidelidade visual.
- Validação obrigatória em `UNKNOWN` ⇒ relatório `INCOMPLETE`, não aprovado.
- Diga qual largura, tema, navegador, estado e data você verificou.

## Fontes

Síntese própria a partir de `references/quick-reference.md` de [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT) e do [WCAG 2.2 quickref](https://www.w3.org/WAI/WCAG22/quickref/).
