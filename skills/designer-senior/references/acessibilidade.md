# Acessibilidade — checklist WCAG 2.2 AA (aplicado a sites)

> Fonte normativa: W3C WCAG 2.2 (Recomendação de 5/out/2023) e documentos *Understanding*.
> Os números abaixo foram conferidos nas páginas da W3C listadas em `CREDITS.md`.
> Isto é um checklist de projeto, não auditoria de conformidade formal.

## Percepção
- [ ] Contraste de texto ≥ 4,5:1; texto grande (≥ 24 px ou ≥ 18,5 px negrito) ≥ 3:1 — **1.4.3**
- [ ] Contraste de componentes de interface e gráficos informativos ≥ 3:1 — **1.4.11**
- [ ] Informação não depende só de cor — **1.4.1**
- [ ] Imagens com `alt` adequado; decorativas com `alt=""` — **1.1.1**
- [ ] Texto redimensionável a 200% sem perda; layout reflui em 320 px de largura sem rolagem
      horizontal — **1.4.4 / 1.4.10**
- [ ] Espaçamento de texto ajustável (entrelinha 1,5, etc.) sem quebrar — **1.4.12**
- [ ] Vídeo com legendas; áudio automático não toca sozinho — **1.2.x / 1.4.2**

## Operação
- [ ] Tudo funciona por teclado, em ordem lógica, sem armadilha — **2.1.1 / 2.1.2 / 2.4.3**
- [ ] Foco sempre visível — **2.4.7**; recomendado: indicador ≥ 2 px com contraste ≥ 3:1
      (2.4.13, AAA, usar como meta)
- [ ] Foco **não fica escondido** atrás de header fixo, banner de cookies ou botão flutuante
      — **2.4.11 (novo na 2.2, AA)**; use `scroll-padding-top`
- [ ] Alvos de clique/toque ≥ **24×24 px CSS** ou com espaçamento equivalente — **2.5.8 (novo, AA)**;
      meta de design: 44×44 px
- [ ] Toda ação de arrastar tem alternativa de clique simples — **2.5.7 (novo, AA)**
- [ ] Link "Pular para o conteúdo"; títulos de página únicos; links com texto que diz o destino
      — **2.4.1 / 2.4.2 / 2.4.4**
- [ ] Movimento: nada pisca > 3×/s — **2.3.1**; animação que dura > 5 s pode ser pausada —
      **2.2.2**; respeite `prefers-reduced-motion` (boa prática; 2.3.3 é AAA)

## Compreensão
- [ ] `lang="pt-BR"` no documento — **3.1.1**
- [ ] Navegação e identificação consistentes entre páginas — **3.2.3 / 3.2.4**
- [ ] Ajuda/contato no mesmo lugar relativo em todas as páginas — **3.2.6 (novo, A)**
- [ ] Rótulos e instruções visíveis; erros identificados em texto com sugestão — **3.3.1 / 3.3.2 / 3.3.3**
- [ ] Não pedir de novo dado já informado no mesmo processo — **3.3.7 (novo, A)**
- [ ] Autenticação sem teste cognitivo obrigatório (permitir colar/gerenciador de senha)
      — **3.3.8 (novo, AA)**

## Robustez
- [ ] HTML semântico: `header`, `nav`, `main`, `footer`, um `h1`, títulos sem pular nível,
      `button` para ação e `a` para navegação
- [ ] Componentes customizados com nome, papel e estado (`aria-expanded`, `aria-current`,
      `aria-invalid`, `aria-describedby`) — **4.1.2**
- [ ] Mensagens de status anunciadas (`role="status"` / `aria-live`) — **4.1.3**
- Observação: o critério 4.1.1 (Parsing) foi removido na WCAG 2.2.

## Como testar sem ferramenta especial
1. Navegue a página inteira só com Tab/Shift+Tab/Enter/Espaço/Esc.
2. Zoom 200% e largura 320 px.
3. Calcule os contrastes dos pares de cor da paleta (registre os valores).
4. Desligue CSS mentalmente: a ordem do HTML faz sentido?
5. Se houver ferramenta automática (axe, Lighthouse), rode — mas ela pega só parte dos problemas.
