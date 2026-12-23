---
name: banco-de-dados-stack
description: Regras para modelar, consultar, migrar e proteger dados em bancos relacionais (PostgreSQL, SQLite, MySQL) em qualquer linguagem. Use ao criar tabela, índice, consulta, migração de schema ou seed, ou ao revisar acesso a dados. Não use para lógica de negócio fora do banco (use a skill da linguagem), para decisões de arquitetura de sistema (use arquitetura-stack), para dados de produção sem autorização expressa, nem para processo de entrega (use os skills de devflow).
---

# Banco de dados: regras gerais

Dados reais não são tocados para teste. Antes de qualquer escrita, confirme qual banco é alvo (desenvolvimento, teste ou produção) e use apenas o de desenvolvimento ou um banco de teste descartável.

## Regras de modelagem
- Chave primária estável em toda tabela; chave natural só com garantia de unicidade.
- Chave estrangeira com `ON DELETE` explícito e índice na coluna referenciada.
- Tipo de dado conforme o domínio: valor monetário em inteiro de centavos ou `NUMERIC`, nunca `FLOAT`.
- Data e hora em UTC, com fuso tratado na apresentação.
- Restrição `NOT NULL` e `UNIQUE` no próprio banco, não só na aplicação.

## Regras de consulta e acesso
- Consulta com parâmetros; nunca concatene valor de usuário no SQL.
- Mostre o plano (`EXPLAIN`) antes de criar índice e registre o ganho.
- Evite `SELECT *` em código de produção.
- Transação curta; não mantenha transação aberta durante chamada externa.
- Permissão mínima: a aplicação não usa usuário administrador.

## Regras de migração
- Migração é versionada e reversível, ou tem plano de rollback escrito.
- Não apague coluna ou tabela na mesma entrega que para de usá-la.
- Antes e depois: contagem de linhas e amostra de conferência.
- Use a skill `migration` do devflow quando a mudança trocar contrato; esta skill cobre só as regras de banco.

## Passos
1. Identificar o banco alvo e confirmar que não é produção sem autorização.
2. Escrever a mudança com parâmetros, restrições e índices.
3. Rodar em banco de teste descartável e conferir contagens.
4. Relatar o que mudou, o alvo testado e o que não foi verificado.
