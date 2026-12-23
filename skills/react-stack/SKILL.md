---
name: react-stack
description: Regras de implementação em React (componentes funcionais, hooks,
  estado, efeitos, formulários, editores de rich text e acessibilidade) para
  alterar ou criar componentes em um projeto React existente. Use ao escrever ou
  revisar componentes, hooks, integração com API, estados de carregamento e erro
  ou editores como Tiptap. Não use para direção visual, tipos TypeScript puros,
  CSS utilitário, processo de entrega ou Angular.
---

# React: regras de implementação

Leia `package.json` antes de codar: versão do React, roteador, gerenciador de estado e de dados já usados. Siga o que o projeto usa; não troque biblioteca de estado ou de requisição sem pedido.

## Regras
- Componentes funcionais; hooks no topo do componente, nunca dentro de condição ou laço.
- Estado derivado não vai para `useState`; calcule durante a renderização ou com `useMemo` quando custar caro.
- `useEffect` só para sincronizar com sistema externo; limpe assinaturas e timers no retorno.
- Chave estável em listas (`key`), não índice quando a lista muda.
- Requisições com cancelamento (`AbortController`) ou com a biblioteca de dados do projeto; trate carregando, erro e vazio.
- Formulários: rótulo ligado ao campo, erro anunciado com `aria-describedby`, envio desabilitado durante a requisição.
- Props com tipo explícito; evite `any` e `as` para silenciar erro.
- `React.memo`, `useCallback` e `useMemo` só com medida que justifique.
- Não gere HTML a partir de texto do usuário com `dangerouslySetInnerHTML`.
- Editor de rich text: siga a seção "Editores de rich text" abaixo.

## Editores de rich text (Tiptap)
Aplique estes pontos ao carregar, editar e salvar o conteúdo.

1. Normalize o documento vazio ao carregar ou no `setContent`: troque `doc` sem filhos por um `doc` com um parágrafo vazio. Sem o parágrafo, o placeholder só aparece após o primeiro clique, porque o editor não tem onde desenhá-lo. Mantenha o mesmo padrão se o documento for salvo vazio.
2. Compare versões normalizadas para detectar alterações não salvas: trate `null` igual a vazio (`""`), ignore atributos nulos ou padrão (por exemplo, alinhamento nulo) e trate campo ausente igual a `null`. Sem isso, o editor parece sujo sem nenhuma edição, porque ele acrescenta atributos ao montar.
3. Compare a partir do documento que o editor montou, não do JSON cru da API, pelo mesmo motivo do passo 2.
4. Ignore a atualização emitida na montagem (`onUpdate`). Sem isso, o estado "não salvo" liga ao abrir o conteúdo e dispara o aviso de saída.
5. Só ligue o estado "sujo" após uma edição real do usuário, e só então grave rascunho local. Gravar antes disso cria cópias sem alteração.

## Passos
1. Ler versão e padrões de estado e de dados do projeto.
2. Implementar a menor mudança que atende ao pedido, com os três estados de carregamento, erro e vazio. Em editor de rich text, aplicar os passos de normalização e de estado sujo.
3. Rodar o build, o lint e os testes existentes.
4. Relatar arquivos alterados e o que não foi verificado.

## Como verificar
- Abra um conteúdo vazio e confira que o placeholder aparece sem clique.
- Abra alguns conteúdos publicados, saia sem editar e confirme que nenhum aviso de alterações não salvas aparece e que não há rascunho local novo.
- Confira que a edição real liga o estado "sujo" e que salvar o desliga.
- Se não for possível abrir a tela, diga isso no relatório em vez de declarar o comportamento verificado.
