# Mídia primeiro, texto em camadas (regra base)

Vale para todo design que criarmos: site, sistema, doc, apresentação. Atenda dois públicos ao mesmo tempo, sem sacrificar nenhum:

- **quem bate o olho** (atenção curta): entende o essencial em segundos, pela imagem, pelo movimento e por pouquíssimo texto;
- **quem lê**: acha o conteúdo completo a um clique, sem sair do lugar.

O brief do cliente vence esta regra quando a contradiz (ex.: documento jurídico, relatório para impressão).

## As três camadas

| Camada | Tempo | O que mostra | Texto |
| --- | --- | --- | --- |
| 1. Bater o olho | ~5 s | mídia dominante: foto, vídeo curto, ilustração, diagrama animado | título curto (até ~8 palavras), 1 frase de apoio, 1 ação |
| 2. Explorar | ~30 s | interação que revela: abas, cards que expandem, hover/toque, linha do tempo, comparador, simulador | rótulos e legendas curtas |
| 3. Ler tudo | livre | "Ver completo": `<details>`, acordeão, gaveta, diálogo, página de detalhe ou modo leitura | o texto inteiro, bem tipografado |

- Cada seção abre na camada 1. A camada 3 existe para todo conteúdo resumido e fica a um clique, no mesmo contexto.
- Parágrafo com mais de 3 linhas na camada 1 é defeito: resuma e mande o resto para a camada 3.
- Informação essencial e ação nunca ficam só na camada 3. Camada 3 é aprofundamento, não esconderijo.
- Um botão "Modo leitura" ou "Ver tudo aberto" que expande todas as camadas 3 de uma vez atende quem prefere ler do começo ao fim.
- **No máximo 2 níveis de esconder**: resumo e completo. Nada de "ver completo" dentro de "ver completo"; com mais níveis a pessoa se perde (NN/g).
- **Gatilho claro**: o rótulo diz o que abre e é único na página ("Ver completo: Deploy", não nove "Ver mais" iguais); seta ou caret como ícone; título e ícone clicáveis.
- **Quem lê manda**: várias seções abertas ao mesmo tempo, nada fecha sozinho, e ao imprimir tudo abre (evento `beforeprint`).
- **Quando não esconder**: conteúdo que quase todo mundo precisa, leitura corrida (artigo, narrativa) ou pouco texto. Nesses casos mostre aberto; acordeão no desktop é exceção, não padrão.

## Mídia: de onde vem, em ordem

1. **Real do cliente ou do produto**: fotos, telas, gravações de tela. Vence qualquer outra.
2. **Gravação própria**: captura do próprio produto rodando (screenshot, vídeo curto da interação, GIF/WebM de um fluxo). Prova melhor do que ilustração.
3. **Ilustração e diagrama próprios** em SVG/CSS, animáveis, na paleta e na luz da direção.
4. **Imagem gerada**: Doop `generate_image` (no canvas) ou `openbot.generate_image` / `openbot.generate_video` (gastam créditos; o OpenBot pede OK acima do limite). Hugging Face: a chave fica no Vault (`HUGGINGFACE_API_KEY`), mas a geração de imagem lá exige crédito pago (resposta 402 sem cartão, verificado em 2026-12-22). Use só se o dono liberar.
5. **Banco de imagem com licença** (Doop `search_images`).

- Imagem gerada segue a direção: mesma paleta, luz e tratamento. Nada de pessoa inventada como cliente, depoimento ou equipe.
- Sem mídia possível: vaga em SVG rotulada como placeholder, nunca gradiente para tapar buraco.

## Vídeo e movimento elegantes

- Vídeo de fundo ou demonstração: curto (até ~10 s em loop), mudo, `autoplay muted loop playsinline`, com `poster` e `preload="metadata"`. Botão de pausa visível em todo movimento automático com mais de 5 s (WCAG 2.2.2).
- Nunca autoplay com som. Vídeo que explica algo fica abaixo de 1 minuto, começa pela pessoa (play), e tem legenda e transcrição na camada 3.
- Movimento com intenção: um momento orquestrado na entrada, revelação sutil na rolagem, e resposta a toda ação do usuário (150 a 300 ms). Ver os tokens de movimento em `anti-cara-de-ia.md` §4 e `checklist-entrega.md` §5.
- Animação disparada pela rolagem conta como automática: acima de 5 s precisa de pausa (WCAG 2.2.2). Paralaxe é movimento extra e tem de poder ser desligado (WCAG 2.3.3).
- `prefers-reduced-motion: reduce`: troque vídeo por `poster`, desligue deslocamento e paralaxe, e troque deslize por esmaecer (mudança de opacidade ou cor não conta como movimento), mantendo a mudança de estado visível.
- Desempenho: AVIF/WebP, `width`/`height` definidos (sem salto de layout), `loading="lazy"` fora da primeira dobra, a mídia principal sem lazy. Vídeo acima de ~3 MB pede revisão.

## Acessibilidade das camadas

- Disclosure acessível por teclado: `<details>/<summary>` nativo, ou botão com `aria-expanded` e `aria-controls`.
- Toda mídia que informa tem `alt` ou legenda; diagrama animado tem texto equivalente na camada 3.
- O foco vai para o conteúdo aberto em gaveta ou diálogo e volta ao gatilho ao fechar.
- Conteúdo fechado fica escondido também do leitor de tela e do teclado (o `<details>` nativo já faz isso).
- Borda de controle (campo, botão, gatilho) com contraste mínimo de 3:1 sobre o fundo (WCAG 1.4.11).

## Verificação (rode antes de entregar)

- **Teste dos 5 segundos**: só com a camada 1, a pessoa diz o que é, por que importa e o que fazer.
- **Teste do leitor**: todo conteúdo resumido tem versão completa alcançável por teclado e leitor de tela.
- **Proporção**: na primeira dobra de cada seção, a mídia ocupa mais área do que o texto.
- **Movimento**: com `prefers-reduced-motion` ligado nada se desloca; o vídeo automático tem pausa.
- **Camadas**: no máximo 2 níveis de esconder, rótulos de gatilho únicos e "Modo leitura" que abre tudo.
- Registre `PASS`, `FAIL` ou `UNKNOWN` para cada item, como no checklist de entrega.

## Fontes

- NN/g: [Progressive Disclosure](https://www.nngroup.com/articles/progressive-disclosure/), [Accordions on Desktop](https://www.nngroup.com/articles/accordions-on-desktop/), [Accordion Icons](https://www.nngroup.com/articles/accordion-icons/), [Video Usability](https://www.nngroup.com/articles/video-usability/).
- W3C: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [2.2.2 Pause, Stop, Hide](https://www.w3.org/WAI/WCAG21/Understanding/pause-stop-hide.html), [2.3.3 Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html), [técnica C39 (prefers-reduced-motion)](https://www.w3.org/WAI/WCAG22/Techniques/css/C39).
- Consultadas em 2026-12-22.
