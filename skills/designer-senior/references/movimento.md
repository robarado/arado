# Movimento — duração, curva e respeito

> Fontes (lidas): Page Laubheimer, *Executing UX Animations: Duration and Motion
> Characteristics* (NN/g, 2020); tokens de movimento do Material 3 em
> `material-components/material-web` (`tokens/versions/v0_192/_md-sys-motion.scss`, Apache-2.0 —
> valores reproduzidos com crédito, ver NOTICE.md); MDN, `prefers-reduced-motion`; WCAG 2.2
> (2.2.2 Pausar, parar, ocultar; 2.3.1 Três flashes; 2.3.3 Animação de interações, AAA).
> Nota: o Material 3 "Expressive" migrou componentes para um sistema de molas (*springs*); o
> sistema de easing/duração continua documentado para transições.

## Para que serve (se não serve a nada disso, não anime)
1. **Feedback:** confirmar que a ação foi recebida (toggle, adicionar ao carrinho, enviar).
2. **Continuidade:** mostrar de onde algo veio e para onde foi (abrir painel, expandir card).
3. **Orientação/atenção:** apontar uma mudança fora do foco (novo item, erro).
4. **Caráter da marca:** só depois dos três acima, e com moderação.
Quanto **mais frequente** a animação, mais curta e sutil (NN/g).

## Duração (NN/g + Material)
| Tipo | Duração | Token Material de referência |
|---|---|---|
| Microfeedback (checkbox, toggle, hover, foco) | ~100 ms (50–150) | short2 = 100 ms, short3 = 150 ms |
| Elemento pequeno muda de estado, tooltip | 150–200 ms | short3–short4 |
| Painel, modal, menu entrando | 200–300 ms | medium1 = 250 ms, medium2 = 300 ms |
| Saída (fechar) | ~20–30 % mais curta que a entrada | short4 = 200 ms |
| Movimento grande em tela grande | até 400 ms | medium4 = 400 ms |
| Acima de 500 ms | "começa a parecer arrastado" (NN/g) | long/extra-long só em transições de página raras |
NN/g: "procure a menor duração que não fique brusca; é muito mais comum animações longas
demais do que curtas demais". Diferenças de 50 ms se sentem.

## Curvas (easing)
- **Entrada / chegada:** *ease-out* (desacelera ao parar — o olho prevê onde vai parar).
- **Saída:** *ease-in* (acelera ao sair).
- **Movimento dentro da tela:** *ease-in-out*/standard.
- **Linear:** só para progresso contínuo e rotação de loading; movimento linear de objeto
  parece artificial.
- Valores Material 3 (Apache-2.0):
```css
:root {
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --ease-standard-decelerate: cubic-bezier(0, 0, 0, 1);      /* entrada */
  --ease-standard-accelerate: cubic-bezier(0.3, 0, 1, 1);    /* saída */
  --ease-emphasized-decelerate: cubic-bezier(0.05, 0.7, 0.1, 1); /* entrada expressiva */
  --ease-emphasized-accelerate: cubic-bezier(0.3, 0, 0.8, 0.15);
  --dur-micro: 100ms; --dur-curta: 200ms; --dur-media: 300ms; --dur-longa: 400ms;
}
```
- Trajetos em **arco** parecem mais naturais que diagonais retas (NN/g).

## O que animar (performance)
- Prefira `transform` e `opacity` (compostas pela GPU); evite animar `width`, `height`, `top`,
  `left`, `box-shadow` grandes e `filter: blur` em áreas grandes.
- Nada de animação que atrase a leitura do conteúdo principal ou o LCP (hero que "entra" depois).
- Animações de rolagem: poucas, curtas, sem *scroll-jacking*; parallax só com
  `prefers-reduced-motion: no-preference` e nunca no texto.

## Acessibilidade (obrigatório)
- Respeite `prefers-reduced-motion` (MDN; "Baseline", amplamente suportado desde 2020): reduza,
  remova ou substitua (deslocamento → *fade*; escala → nada).
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important; animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important; scroll-behavior: auto !important;
  }
}
```
- Movimento automático > 5 s (carrossel, vídeo de fundo, marquee) precisa de **pausar** (WCAG 2.2.2).
- Nada pisca mais de 3 vezes por segundo (2.3.1).
- Parallax, zoom e giro grandes são gatilhos vestibulares (NN/g, MDN).

## Coreografia
- Um elemento conduz; os outros seguem com atraso curto e **constante** (20–40 ms) — destino
  comum (Gestalt). Nada de atrasos aleatórios.
- Especifique para o desenvolvedor: gatilho, elemento, propriedade, de → para, duração, curva
  (em `cubic-bezier`) — NN/g recomenda linha do tempo, não só vídeo.

## Sinais de movimento "de IA"
Fade-and-slide-up em toda seção · cards que levantam no hover em toda a página · loops
infinitos decorativos · contadores de números animados com dado inventado · seta pulando ·
cursor customizado sem motivo. Técnica alternativa: anime **só** feedback e continuidade, e dê
ao elemento assinatura (se fizer sentido) a única animação de caráter.
