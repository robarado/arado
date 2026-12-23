# Exemplos bons × ruins

Exemplos ilustrativos criados para esta skill (clientes fictícios; dados entre `[ ]`).

## Hero — consultório odontológico
**Ruim**
```
[Ícone ✨] BEM-VINDO À ODONTO EXCELLENCE
Transformando sorrisos com inovação e excelência
Soluções completas para toda a família.
[Saiba mais] [Contato]            (ilustração 3D de dente à direita)
 +5.000 pacientes | 15 anos | 98% satisfação
```
Problemas: eyebrow, clichê, CTA vago, ilustração genérica, números inventados, molde 50/50.

**Bom**
```
(foto real, sangria total: a dentista atendendo, luz natural, área calma à esquerda)
Dentista no Cambuí, em Campinas, com horário aos sábados
Avaliação de 40 minutos, com raio-x incluso e orçamento por escrito antes de qualquer tratamento.
[Agendar avaliação pelo WhatsApp]      Rua [real], [bairro] · CRO-SP [número real]
```
Por quê: diz o quê/onde/diferencial concreto, reduz a ansiedade (orçamento antes), uma ação,
prova verificável perto do CTA.

## Seção de diferenciais
**Ruim:** 3 cards iguais "Qualidade / Compromisso / Excelência", ícone em quadrado roxo, 2 linhas cada.
**Bom:** lista editorial em duas colunas assimétricas: à esquerda, título "O que acontece na
primeira consulta"; à direita, 4 passos numerados (é sequência de verdade) com o tempo real de
cada um e uma foto da sala.

## Tipografia
**Ruim:** Inter em tudo, h1 48 px, h2 32 px, h3 24 px, texto 18 px, legenda 16 px, rótulo 14 px
(6 tamanhos parecidos), cinza #9CA3AF sobre branco (2,5:1).
**Bom:** Display serifado com personalidade (justificado: escritório de 30 anos, tradição) só nos
títulos; grotesca legível no corpo; 3 tamanhos no corpo (título de seção 2rem, texto 1.125rem,
pequeno 0.9375rem), hierarquia extra por peso e cor; texto suave #4B5563 (7,6:1).

## Copy de botão e erro
| Ruim | Bom |
|---|---|
| Enviar | Enviar pedido de orçamento |
| Saiba mais | Ver preços e o que está incluso |
| Erro: campo inválido | Informe o celular com DDD, ex.: (19) 9xxxx-xxxx |
| Ops! Algo deu errado 😢 | Não conseguimos enviar agora. Tente de novo ou chame no WhatsApp. |

## Cor
**Ruim:** gradiente #7C3AED→#3B82F6 no hero de uma loja de materiais de construção.
**Bom:** paleta tirada da loja real: cinza-cimento #E7E5E1 (fundo), grafite #22262A (texto),
amarelo-sinalização #F2B705 só no CTA e nas etiquetas de preço (texto grafite sobre amarelo
= 8,4:1), verde-oxidado #3E6B5A para estados de estoque.

## Justificativa de decisão
**Ruim:** "Usei azul porque transmite confiança."
**Bom:** "Azul-petróleo #134E5E porque é a cor da fachada e do uniforme do escritório (reconhecimento
na rua) e diferencia do azul-royal usado pelos 3 concorrentes da cidade; acento mostarda só no CTA."

---
## Método criativo — escritório de contabilidade (fictício) (v0.2.0)
**Ruim (sem método):** "Paleta azul de confiança, Inter, hero com foto de banco de pessoas
apertando as mãos, 3 cards: Contábil, Fiscal, Folha."

**Bom (Ficha resumida):**
```
Atributos: preciso × frio · sóbrio × sisudo · próximo × informal
Referências: placas do metrô de SP (hierarquia de sinalização → "preciso");
  livro-caixa antigo (linhas e colunas → metáfora); tipografia suíça de cartaz
  (grid rígido); cardápio de padaria de bairro (preço alinhado à direita → "próximo").
Conceito: "contas claras como uma planilha bem cuidada: tudo no lugar, nada escondido".
Metáfora: livro-caixa → regras: fio fino horizontal como divisor, números tabulares
  alinhados à direita, colunas "histórico | valor".
Direções: A cartaz (número gigante do prazo "até dia 20") · B editorial-livro-caixa ·
  C foto (a equipe real na mesa).  Notas: A 16 · B 22 · C 18 → B, com retrato da equipe de C.
Restrições: 1 cor (verde-tinta) + preto; grid de 6 colunas sem exceção; sem ícones.
Assinatura: a "linha de total" (fio duplo + valor em negrito) → usada em preços, CTA final,
  rodapé e estado de foco (sublinhado duplo).
Proporção: texto 1,2→√φ; display φ só no título do hero; espaço Fibonacci×4;
  serviços em lista 61,8/38,2 (descrição | preço).
```

## Proporção — mesma seção, dois sistemas
**Ruim:** título 34 px, subtítulo 22, texto 17, rótulo 15, espaços 24/30/45/60 (sem relação).
**Bom (√φ + Fibonacci×4):** título 42 (16·φ²), texto 16, legenda 12,6; espaço título→texto 20,
texto→botão 32, seção→seção 84. Decisão registrada: "√φ porque a marca é editorial e calma;
1,333 descartado porque não dava um ponto de impacto claro".

## Refinamento sênior (antes × depois)
- Título "Contabilidade para MEI e pequenas empresas do ABC" quebrava em "…do / ABC" →
  `do&nbsp;ABC` + `text-wrap: balance`.
- Ícone de play centralizado pela caixa → deslocado 6 % para a direita.
- Avatar redondo ao lado de logos quadrados parecia menor → +4 % de diâmetro.
- Foto do hero recortada no celular cortava o rosto → `<picture>` com recorte vertical e
  `object-position: 62% 30%`.
