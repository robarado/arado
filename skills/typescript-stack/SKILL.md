---
name: typescript-stack
description: Regras de tipagem e configuração TypeScript compartilhadas por frontend e backend (strict mode, tipos de fronteira, validação de entrada, erros tipados). Use ao criar ou alterar código TypeScript, tsconfig, tipos de API ou validação de dados externos. Não use para regras específicas de framework (Angular ou React têm suas próprias skills), para CSS, para banco de dados, nem para tarefas que não envolvem TypeScript.
---

# TypeScript: regras compartilhadas

Estas regras valem para qualquer projeto TypeScript. Regras de framework ficam nas skills de Angular e React; não as repita aqui.

## Regras
- Mantenha `strict` ligado no tsconfig. Não desligue flags para fazer o build passar; corrija o tipo.
- Evite `any`. Use `unknown` para dado externo e estreite com validação.
- Dado que cruza fronteira (HTTP, arquivo, variável de ambiente, banco) é validado em tempo de execução com um esquema (por exemplo Zod, se o projeto já o usa). O tipo estático não prova o dado.
- Use tipos de união discriminada para estados (`loading | error | ok`) em vez de flags booleanas soltas.
- Não use `as` para forçar tipo, exceto com comentário que explica a garantia.
- Prefira `readonly` em dados que não mudam e `const` com `as const` para literais.
- Erros: lance erro com tipo próprio ou trate `unknown` na captura; não engula exceção.
- Não exponha tipos internos em contratos públicos sem necessidade.
- Imports com tipo explícito (`import type`) quando só o tipo for usado.

## Passos
1. Ler `tsconfig` e a versão do TypeScript do projeto.
2. Tipar a fronteira primeiro (entrada e saída), depois o interno.
3. Rodar o type check (`tsc --noEmit` ou o script do projeto) e os testes.
4. Relatar tipos novos, validações adicionadas e o que não foi verificado.
