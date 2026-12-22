# Código limpo, sem repetição e idiomático (regra inegociável)

Vale para todo código escrito ou alterado, em qualquer etapa e por qualquer agente, inclusive testes, scripts e infraestrutura. Violação é **bloqueio** na revisão (G3 = REPROVADO), salvo nomes e estilo menores, que são **corrigir**. Exceção só com motivo escrito no código ou no `progress.md`.

## 1. Antes de escrever (pensar evita repetir)

1. Procure o que já existe: busque por nome, verbo do domínio e texto parecido (`git grep`, busca de símbolo). Reuse função, componente, hook, serviço, tipo ou util existente antes de criar outro.
2. Decida onde a lógica mora (camada, módulo, componente) antes de digitar. Regra de negócio fica fora de controller, template e componente visual.
3. Escreva o nome antes do corpo. Se não cabe em um nome claro, a função faz coisa demais.

## 2. Sem repetição (DRY do jeito certo)

- **Um conhecimento, um lugar**: regra de negócio, validação, constante, URL, mensagem, cálculo e mapeamento existem uma vez só. Na segunda ocorrência, extraia.
- Repetição de **texto parecido com motivos diferentes** não é duplicação: não junte coisas que mudam por razões diferentes só porque se parecem (abstração errada custa mais que cópia).
- Sem copiar-e-colar entre arquivos; sem `if` em cadeia repetindo o mesmo formato (use tabela/mapa, polimorfismo ou função).
- Estilos (CSS): tokens e classes utilitárias/componentes; nada de valor mágico repetido.
- Testes: fábricas/fixtures e helpers para montar dados; cada teste mostra só o que importa para ele.

## 3. Código limpo (o mínimo obrigatório)

| Tema | Regra |
|---|---|
| Nomes | Revelam intenção, no vocabulário do domínio; sem abreviação obscura, sem `data`, `tmp`, `x`, `aux`. Booleano soa como pergunta (`isActive`, `has_access`). |
| Funções | Uma responsabilidade, um nível de abstração, poucos parâmetros (3 ou mais: use objeto/dataclass). Retorno antecipado em vez de `if` aninhado. Alvo: cabe na tela (~30 linhas). |
| Classes/módulos | Uma razão para mudar; dependência injetada, não criada dentro; composição antes de herança. |
| Valores | Sem número/texto mágico: constante nomeada, enum ou config. |
| Erros | Tratados no nível certo, com mensagem útil; nunca engolir exceção vazia; não usar exceção para fluxo normal. |
| Comentários | Explicam o **porquê**; o código explica o quê. Sem código comentado, sem `TODO` sem dono. |
| Código morto | Sem import, variável, função, flag ou arquivo sem uso. |
| Simplicidade | KISS e YAGNI: nada "para o futuro" que a spec não pede. |
| Efeitos | Funções puras quando possível; efeito colateral explícito no nome (`saveUser`, não `checkUser`). |
| Tipos | Tipagem estrita onde a linguagem permite (`strict` no TS, type hints + checagem no Python); sem `any`/`object` genérico sem motivo. |

## 4. Boas práticas da linguagem

Siga o guia oficial e o idioma da linguagem, não o costume de outra. Use a skill de stack se instalada; senão, esta tabela. Formatação é da ferramenta, não do gosto.

| Stack | Guia | Lint + formato | Duplicação |
|---|---|---|---|
| TypeScript/JS | [Handbook do TS](https://www.typescriptlang.org/docs/handbook/intro.html), [configs do typescript-eslint](https://typescript-eslint.io/users/configs/) | ESLint + Prettier, `tsc --noEmit` com `strict` | `jscpd` |
| Angular | [Angular Style Guide](https://angular.dev/style-guide) | `angular-eslint` + Prettier | `jscpd` |
| React | [Rules of React](https://react.dev/reference/rules) | ESLint (`react-hooks`) + Prettier | `jscpd` |
| Python | [PEP 8](https://peps.python.org/pep-0008/), PEP 20 | `ruff check` + `ruff format`, `mypy` ou `pyright` | `jscpd` ou `pylint` (duplicate-code) |
| Java | [Google Java Style](https://google.github.io/styleguide/javaguide.html) ou o do projeto | Checkstyle/Spotless | PMD CPD |
| C#/.NET | [Convenções de C#](https://learn.microsoft.com/dotnet/csharp/fundamentals/coding-style/coding-conventions) | `dotnet format` + analisadores do SDK | `jscpd` |
| Go | [Effective Go](https://go.dev/doc/effective_go) | `gofmt` + `golangci-lint` | `golangci-lint` (`dupl`) |
| SQL | padrão do projeto | `sqlfluff` se houver | revisão |

- `make lint` roda **linter + checagem de formato + detector de duplicação** e falha em erro. Configure os três no primeiro dia do projeto (Docker-first).
- **Duplicação em qualquer stack**, sem instalar nada (testado: varre o projeto todo, respeita o `.gitignore` e sai com erro ao achar clone):
  ```sh
  docker run --rm -v "$PWD:/src" -w /src node:22-alpine npx --yes jscpd@4 . \
    --gitignore --ignore "**/dist/**,**/build/**,**/.git/**" --min-tokens 30 \
    --max-lines 10000 --max-size 1mb --threshold <TETO>
  ```
  - `--max-lines` e `--max-size` são obrigatórios: o padrão do jscpd pula em silêncio arquivo com mais de 1000 linhas (achado real: um CSS de 1400 linhas com 4 clones passava como 0%). Confira na tabela final se `Files analyzed` bate com o número de arquivos.
  - Projeto novo: `<TETO>` = `0`.
  - Projeto existente: rode uma vez sem `--threshold`. Na linha `Total:` do resumo, a coluna `Duplicated lines` mostra o percentual (ex.: `9 (45%)`). Grave esse número como `<TETO>` no `Makefile` e só diminua.
  - Cada `Clone found` lista os dois arquivos do clone. Compare com `git diff --name-only`: clone que envolve arquivo do diff é bloqueio.
- Aviso do linter não se desliga para passar; corrija ou justifique na linha.
- Projeto existente: siga o padrão dele, **menos** o que viola esta regra. "Tocado" = as linhas e funções que a tarefa altera. Exemplo: corrigir um `if` numa função de 80 linhas permite extrair o trecho corrigido para uma função nomeada, mas não reescrever as outras 70 linhas nem o arquivo; isso vira sugestão anotada.

## 5. Checklist da revisão (cada item com evidência)

- [ ] `make lint` (ou equivalente) verde, com saída lida
- [ ] Detector de duplicação dentro do teto e nenhum `Clone found` com arquivo de `git diff --name-only`
- [ ] Nenhuma lógica nova que já existia em outro lugar (busca feita)
- [ ] Nomes, tamanho de função e responsabilidade dentro da tabela da seção 3
- [ ] Sem número mágico, código morto, código comentado ou exceção engolida
- [ ] Idioma da linguagem respeitado (seção 4)
- [ ] Testes limpos e sem repetição

Severidade conforme a regra do topo deste arquivo.
