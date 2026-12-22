# Revisão de patch ou diff (somente leitura)
A revisão é somente leitura: não faça commit, add, stash, reset, push, merge ou deploy, e não altere arquivos de origem.
1. **Fixe o alvo.** Calcule o SHA-256 do patch e dos arquivos de origem antes de revisar, e registre os valores no relatório. Porque o veredito vale só para o conteúdo com esse hash.
2. **Exporte a base para cópia temporária.** Crie um diretório temporário vazio e rode `git archive <commit-base> | tar -x -C <tmp>`. Porque a árvore de trabalho continua intacta.
3. **Aplique só na cópia.** Dentro de `<tmp>`, rode `git apply --check <patch>` e depois `git apply <patch>`. Porque um patch que não aplica limpo invalida a revisão do conteúdo.
4. **Compare com a origem.** Use `diff -rq` ou `cmp` arquivo a arquivo. Quando houver CRLF, normalize com `tr -d '\r'` nos dois lados. Porque o fim de linha gera divergência falsa em todos os arquivos.
5. **Não copie dependências.** Não copie `node_modules` nem outras pastas de dependências para a cópia. Registre build, lint e testes que dependem delas como NOT_RUN. Porque a cópia fica pesada e a execução pode gravar cache em dependências compartilhadas.
6. **Teste só em isolamento.** Se rodar testes, use cópia temporária e portas próprias, nunca as de serviços em uso. Porque isso evita contaminar ou derrubar outras frentes. Nunca use como prova um teste que apaga ou altera dados reais (reset, importação, exclusão em massa): prove por leitura estática ou em banco descartável. Prova vetada vira NOT_RUN com o motivo e não é reexecutada.
7. **Confirme que uma correção está contida.** Para verificar que o patch final inclui uma correção, rode `git apply --check -R` do patch da correção sobre a versão final. Porque é a forma direta de provar a inclusão.
8. **Limpe.** Remova os temporários e grave apenas o relatório pedido. Porque a revisão não pode deixar arquivos no repositório.

A saída da revisão traz, para cada alvo: veredito (aprovado ou reprovado), achados P1/P2/P3 com arquivo:linha e evidência, SHA-256 revisado e lista de NOT_RUN. Use Status, Result e Evidence quando o pedido exigir esse formato.
