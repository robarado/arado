---
name: tailwind-css-stack
description: Regras de implementação com Tailwind CSS (classes utilitárias, tokens do tema, responsividade e estados de foco e erro) em um projeto que já usa Tailwind. Use ao escrever ou revisar marcação e classes Tailwind, configurar tema (tailwind.config ou CSS de tema) ou corrigir quebra de layout por breakpoint. Não use para decidir cor, tipografia, estilo ou composição visual (use a skill de direção visual web), para projetos sem Tailwind, nem para regras de framework.
---

# Tailwind CSS: implementação

Tailwind é a forma de escrever o estilo, não a decisão de estilo. Se o pedido pedir "cor boa" ou "visual moderno", pare e use a skill de direção visual antes.

## Regras
- Use os tokens do tema do projeto (cores, espaçamento, fonte) em vez de valores arbitrários `[...]`. Valor arbitrário só quando não houver token, e registre o motivo.
- Mobile first: classes base e depois `sm:`, `md:`, `lg:`. Não escreva breakpoint que o projeto não usa.
- Estados: toda ação tem `focus-visible:` visível e `disabled:` coerente; não remova o contorno de foco sem substituto.
- Não concatene nomes de classe dinâmicos (`bg-${cor}`); o purge não os encontra. Use mapa completo.
- Use `@apply` com moderação; prefira componente que repete as mesmas classes.
- Ordem das classes e tokens duplicados: deixe o formatador do projeto (se houver) decidir.
- Contraste de texto precisa passar no critério do projeto; não invente cor para isso sem checar.
- Modo escuro, se existir no projeto, segue o mesmo mecanismo já configurado.

## Passos
1. Ler a configuração do tema e a versão do Tailwind.
2. Trocar valores arbitrários por tokens quando existirem.
3. Conferir a tela em pelo menos dois tamanhos (mobile e desktop) pelo build ou por captura.
4. Relatar classes e tokens novos e o que não foi verificado visualmente.
