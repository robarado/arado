---
name: angular-stack
description: Regras de implementação em Angular (versões 17+, com standalone components e signals) para componentes, estado assíncrono, formulários, acessibilidade e integração com API. Use ao criar ou alterar componentes, rotas, formulários reativos ou serviços Angular em um projeto existente. Não use para direção visual (use a skill de direção visual), para regras de tipo TypeScript puras (use typescript-stack), para CSS utilitário (use tailwind-css-stack), para processo de entrega (use os skills de devflow) nem para projetos que não sejam Angular.
---

# Angular: regras de implementação

Antes de escrever código, leia `package.json` e a versão do Angular do projeto. Siga o padrão que já existe (standalone ou NgModule, signals ou RxJS) e não misture os dois sem pedido.

## Regras
- Componentes standalone quando o projeto já os usa; `ChangeDetectionStrategy.OnPush` em componentes novos.
- Estado local com `signal` e `computed`; RxJS para fluxos assíncronos e chamadas HTTP.
- Assine observables com `async` pipe ou `toSignal`; não deixe assinatura aberta sem `takeUntilDestroyed`.
- Formulários reativos tipados (`FormGroup<...>`); validação visível, com mensagem ligada ao campo (`aria-describedby`).
- Toda tela com chamada de API trata três estados: carregando, erro e vazio.
- Controle de fluxo com `@if`, `@for` (com `track`), `@switch`, não com diretivas antigas, em projetos que já usam a sintaxe nova.
- Serviços com `providedIn: 'root'` só quando o estado é global de fato.
- Lazy loading em rotas de área pesada.
- Não use `innerHTML` com conteúdo vindo do usuário; use `DomSanitizer` apenas com justificativa escrita.

## Passos
1. Ler a versão e os padrões de componente e estado do projeto.
2. Escrever o componente mínimo que atende ao pedido, com os três estados de API.
3. Rodar o build e os testes existentes do projeto.
4. Relatar arquivos alterados e o que não foi verificado.
