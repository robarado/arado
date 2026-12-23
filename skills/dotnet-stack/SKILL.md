---
name: dotnet-stack
description: Regras de implementação em .NET (C# com ASP.NET Core, injeção de dependência, async, tratamento de erro e testes) para alterar ou criar código em um projeto .NET existente. Use ao escrever ou revisar serviços, controllers, minimal APIs ou testes C#. Não use para regras de arquitetura de sistema (use arquitetura-stack), para banco de dados (use banco-de-dados-stack), para Java, Python ou frontend, nem para processo de entrega (use os skills de devflow).
---

# .NET: regras de implementação

Leia o `.csproj` e o `global.json` antes de codar: versão do .NET e do framework de testes. Siga o padrão de projeto já usado (controllers ou minimal APIs).

## Regras
- Injeção de dependência pelo construtor; registre o serviço com o tempo de vida certo (`Scoped`, `Transient` ou `Singleton`) e não capture serviço `Scoped` dentro de `Singleton`.
- Métodos de IO são `async` até o fim; não use `.Result` ou `.Wait()`.
- Propague `CancellationToken` em chamadas de IO.
- Nullable reference types ligados; não use `!` para silenciar aviso sem motivo escrito.
- Valide entrada na fronteira (DataAnnotations, FluentValidation ou validação manual já usada no projeto).
- Erros de negócio retornam resposta de problema (`ProblemDetails`) sem detalhe interno.
- Não logue dado pessoal, senha ou segredo; segredo vem de configuração segura, não do código.
- Testes com o framework do projeto (xUnit, NUnit ou MSTest); não use banco real em teste unitário.

## Passos
1. Ler `.csproj`, `global.json` e o padrão de API do projeto.
2. Implementar a menor mudança que atende ao pedido.
3. Rodar `dotnet build` e `dotnet test` do projeto.
4. Relatar arquivos alterados, testes e o que não foi verificado.
