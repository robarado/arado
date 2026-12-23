---
name: java-stack
description: Regras de implementação em Java (versões 17+, Spring Boot ou Java puro) para serviços, injeção de dependência, tratamento de erro, testes e conversão de dados. Use ao criar ou alterar classes Java, endpoints, serviços ou testes em um projeto Java existente. Não use para regras de arquitetura de sistema (use arquitetura-stack), para banco de dados (use banco-de-dados-stack), para .NET, Python, nem para processo de entrega (use os skills de devflow).
---

# Java: regras de implementação

Leia `pom.xml` ou `build.gradle` antes de codar: versão do Java e do framework. Siga o padrão de pacotes e de injeção já usado.

## Regras
- Use injeção pelo construtor; evite campo com `@Autowired` em código novo.
- Prefira `record` para DTO e objetos de valor quando a versão do Java permitir.
- Não retorne `null` para coleção; retorne lista vazia. Use `Optional` só em retorno, não em campo ou parâmetro.
- Exceção de negócio tem tipo próprio; não engula exceção nem capture `Exception` genérica sem repasse.
- Logs sem dado pessoal, senha ou token.
- Imutabilidade por padrão: `final` em campo e variável quando couber.
- Conversão entre entidade e DTO em um lugar só (mapper ou método dedicado).
- Testes: unitário para regra, integração só onde há IO real; use o framework de teste já existente.
- Não altere a versão de dependência para resolver um erro isolado sem registrar o motivo.

## Passos
1. Ler a versão do Java, o framework e a estrutura de pacotes.
2. Implementar a menor mudança que atende ao pedido, seguindo o padrão local.
3. Rodar a compilação e os testes do projeto.
4. Relatar classes alteradas, testes e o que não foi verificado.
