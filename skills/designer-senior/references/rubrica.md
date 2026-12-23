# Rubrica de autoavaliação (obrigatória antes de entregar)

Dê nota **0–4** em cada critério, com **uma frase de evidência** (o que na página justifica a nota).
4 = excelente de verdade (nível de designer sênior), 3 = bom com pequenas falhas, 2 = aceitável
com problemas visíveis, 1 = fraco, 0 = ausente/quebrado. Seja dura: nota 4 precisa de evidência.

| # | Critério | Pergunta de controle |
|---|---|---|
| 1 | **Adequação ao negócio e público** | A página serve à ação principal e ao público descrito na Ficha? |
| 2 | **Direção de arte própria (método)** | Ficha com atributos × opostos, conceito + metáfora do mundo do cliente, 3 direções reais e escolha justificada? Elemento assinatura que gera sistema? Passa no teste "trocar o nome"? |
| 3 | **Hierarquia e leitura** | No teste do olho semicerrado, a ordem é: o que é → por que → ação? Títulos funcionam sozinhos? |
| 4 | **Tipografia** | Fontes escolhidas com motivo, ≤ 2 famílias, ≤ 3 tamanhos no corpo, medida/entrelinha corretas, acentos ok? |
| 5 | **Cor e contraste** | Paleta coerente com papéis definidos, contrastes medidos e aprovados? |
| 6 | **Layout, espaço e ritmo** | Grid consistente, proximidade correta, seções com ritmo variado, sem cards repetidos? |
| 7 | **Copy e conteúdo** | Específica, sem clichês, CTAs verbo+objeto, zero dado inventado, marcadores claros? |
| 8 | **Acessibilidade** | Checklist WCAG 2.2 AA de `acessibilidade.md` atendido (teclado, foco, alvos, semântica)? |
| 9 | **Responsivo e implementação** | Bom em 390/768/1024/1440, sem rolagem horizontal, tokens usados, CSS limpo? |
| 10 | **SEO e performance** | Title/description/h1/JSON-LD corretos, LCP/CLS protegidos (imagens, fontes)? |
| 11 | **Proporção e harmonia** | Há um sistema de proporção declarado (razão da escala, espaço, colunas, proporções de imagem) e ele é seguido? Contraste de escala intencional, equilíbrio de peso, alinhamento óptico (ícones, overshoot, kerning de títulos, quebras à mão)? |
| 12 | **Direção de imagem** | Fotos/ilustrações carregam informação real, com luz, enquadramento e tratamento coerentes; ≤ 3 proporções com papéis fixos; recortes por breakpoint; ícones de um só conjunto; alt descritivo? |

## Regras de corte
- **Entregar só se:** média ≥ 3,0 **e** nenhum critério < 2 **e** zero itens 🔴 do checklist
  anti-IA sem justificativa escrita.
- Critério 7 com dado inventado = nota 0 automática.
- Critério 2: Ficha sem atributos, sem conceito ou sem as 3 direções registradas = nota máx. 1.
- Critério 11: sistema de proporção não declarado = nota máx. 2; φ usado como "prova científica"
  de beleza na entrega ao cliente = nota máx. 2.
- Critério 12: banco de imagem apresentado como se fosse o cliente = nota 0; sem foto do cliente,
  avalie a solução provisória (marcadores com proporção e briefing de foto entregue).
- Sem renderização visual possível: critérios 3, 6, 9, 11 e 12 valem no máximo 3 e a entrega deve dizer
  "revisão visual não realizada".
- **Nota 4** nos critérios 3, 6, 9, 11 e 12 **só com screenshot como evidência**: uma frase por
  critério citando o que o render mostrou (largura e o que se viu). Sem screenshot anexado/
  descrito, o teto desses cinco permanece 3.
- Até 3 ciclos de correção; depois, entregue com as pendências declaradas.

## Modelo de saída
```
RUBRICA — <projeto> — ciclo <n>
1 Negócio/público ....... 3 — CTA "Agendar avaliação" no hero, meio e fim; falta horário no topo.
2 Direção de arte ....... 4 — azulejo do bairro como padrão gráfico; não serve a outro cliente.
...
11 Proporção/harmonia ... 3 — √φ + Fibonacci×4 seguidos; ícone de play ainda descentrado.
12 Direção de imagem .... 2 — fotos provisórias; briefing de foto entregue, recortes ok.
Média: 3,3 | Mínimo: 2 (SEO) | Anti-IA 🔴: 0
Decisão: ENTREGAR / CORRIGIR (listar correções)
Não testado: <ex.: leitor de tela real, Lighthouse>
```

## Crítica de 3 lentes + 2 testes (antes da rubrica)
1. **Visitante com pressa no celular:** em 5 s eu sei o que é e como agir?
2. **Cliente dono do negócio:** isso me representa? Tem algo que eu nunca diria?
3. **Designer sênior concorrente:** o que pareceria template? O que eu tiraria? O que eu exageraria?
4. **Testes de percepção:** blur (hierarquia se mantém?) e escala de cinza (funciona sem cor?).
