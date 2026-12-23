# Componentes

> Base: Refactoring UI (hierarquia de botões, bordas, sombras, ícones), NN/g (formulários,
> erros, heurísticas), WCAG 2.2, Material 3, UI UX Pro Max (prioridades de regras, MIT).

## Regras gerais
- Todo componente tem **estados**: padrão, hover, foco visível, ativo/pressionado, desabilitado,
  carregando, erro, vazio, sucesso. Projete os estados antes de dizer "pronto".
- Um raio por nível de hierarquia (ex.: 4 px inputs, 8 px cartões, 999 px só para pílulas
  interativas), não o mesmo raio em tudo.
- Sombra com deslocamento vertical e cor puxada do fundo, não `rgba(0,0,0,.1)` genérico em tudo
  (Refactoring UI: "offset your shadows").

## Botões e links
- Pirâmide de ação: **um primário** por seção; secundário em contorno/tom baixo; terciário como link.
- Rótulo = verbo + objeto do que acontece: "Agendar avaliação", "Pedir orçamento pelo WhatsApp".
  Nada de "Saiba mais", "Clique aqui", "Começar" sem objeto.
- Altura ≥ 44 px no toque; foco com contorno ≥ 2 px e contraste ≥ 3:1.
- Escolhas entre opções (planos, tamanhos, filtros) usam controle de seleção (tabs, radio,
  segmented), não um muro de botões.
- Link externo/WhatsApp: deixe claro para onde vai (ícone + texto, `rel="noopener"`).

## Cards
- Use card **só** quando o conteúdo é uma unidade clicável ou comparável (produto, post, plano).
  Para "nossos diferenciais", texto bem tipografado com espaço quase sempre é melhor.
- Grade de 3 cards idênticos com ícone em quadradinho + título + 2 linhas: evitar como padrão.
  Alternativas: lista editorial com números reais, zigue-zague imagem/texto, um destaque grande +
  dois menores, tabela comparativa, linha do tempo real.
- Cards de altura variável mantêm espaçamento horizontal consistente (Material, ritmo).

## Ícones e imagens
- **Nada de emoji como ícone.** Use um único conjunto de ícones SVG (traço e peso coerentes) ou
  nenhum. Ícone só quando acelera a leitura; ícone decorativo ao lado de texto leva
  `aria-hidden="true"`; botão só-ícone leva nome acessível.
- Não amplie ícones de 24 px para 96 px (Refactoring UI); se precisa de imagem grande, use
  ilustração/foto de verdade.
- Fotos reais do cliente > banco de imagens. Banco só como marcador declarado
  (`[foto real da recepção]`), nunca passado como sendo o lugar do cliente.
- `alt` descreve a função da imagem no contexto; decorativa leva `alt=""`.

## Formulários
- Rótulo visível acima do campo (placeholder não é rótulo). Peça só o necessário.
- `autocomplete` correto (`name`, `tel`, `email`, `postal-code`), `inputmode` para telefone/CEP,
  tamanho de fonte ≥ 16 px.
- Validação: não mostre erro antes de a pessoa digitar; erro perto do campo, em texto, dizendo
  como corrigir; resumo de erros no topo em formulários longos; foco no primeiro erro.
- Não peça a mesma informação duas vezes no mesmo fluxo (WCAG 3.3.7). Login sem teste cognitivo
  obrigatório: permita colar e gerenciador de senhas (WCAG 3.3.8).
- Consentimento LGPD: caixa não pré-marcada, texto curto com link para a política.
- Botão de envio diz o resultado ("Enviar pedido de orçamento") e mostra carregando/sucesso.

## Navegação, rodapé, FAQ
- Menu com estado atual marcado (`aria-current="page"`).
- Rodapé útil: endereço real, horários, telefone/WhatsApp, mapa ou link de rota, CNPJ quando
  aplicável, política de privacidade. Ajuda/contato na mesma posição em todas as páginas
  (WCAG 3.2.6).
- FAQ com `<details>/<summary>` ou acordeão acessível; perguntas reais que o cliente ouve.

## Movimento
- Movimento responde a ação (abrir, confirmar, mudar de estado) ou guia a atenção uma vez.
- Uma coreografia de entrada bem feita > fade-and-slide em cada seção.
- 150–250 ms, ease-out; anime `transform`/`opacity`; nunca `transition: all`.
- `@media (prefers-reduced-motion: reduce)` desliga o não essencial. Nada de loop infinito
  decorativo, cursor customizado, parallax pesado em mobile.
- Carrossel automático: evite. Se inevitável, com pausa, controles e sem auto-rotação no foco.
