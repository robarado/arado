---
name: dev-manutencao
description: Trabalha em projeto de software que já existe gastando poucos tokens - cria uma vez um mapa curto do projeto (.dev/map.md) e depois vai direto ao código para corrigir bug, ajustar ou adicionar funcionalidade, sempre com teste que prova a mudança. Use quando o usuário pedir correção de bug, nova funcionalidade, ajuste, refatoração pequena ou "entenda esse projeto" em um repositório existente. Não use para projeto novo (dev-ideia-e-spec).
---

# dev-manutencao

Objetivo: entender o mínimo, mudar o mínimo, provar que funcionou.

## A. Primeira vez no projeto: gere o mapa (uma vez)

Se `.dev/map.md` não existe, crie (máx. 80 linhas, só fatos verificados no código):

1. Stack e versões (lido de `package.json`, `pyproject.toml`, `*.csproj`, etc.).
2. Como rodar, testar, buildar, lintar (comandos exatos; rode-os para confirmar).
3. Estrutura: pastas importantes e para que servem (1 linha cada).
4. Pontos de entrada: rotas, páginas, jobs, handlers.
5. Dados: banco, tabelas centrais, migrações.
6. Convenções reais (nomes, camadas, tratamento de erro) e armadilhas.
7. Segredos: onde ficam (nunca copie valores).

Como explorar sem gastar: `git ls-files | head`, busca por nome/símbolo, ler só arquivos de entrada. Delegue exploração larga a um subagente **somente leitura** que devolve resumo. Não leia o repositório inteiro.
Ao final, se faltar, crie ou atualize `AGENTS.md` com os comandos de build/teste (os do Docker, se existirem). Anote no mapa: serviços do compose, portas e como subir.

## B. Cada pedido

1. **Leia** `.dev/map.md` e `.dev/progress.md`. Rode `git status` e `git log -5 --oneline`. Preserve trabalho não commitado do usuário.
2. **Localize** pela busca (símbolo, rota, texto da tela), não por varredura. Leia só os arquivos envolvidos e seus testes.
3. **Bug**: reproduza primeiro. Escreva um teste que falha (ou passos exatos de reprodução), ache a causa raiz, corrija a causa e não o sintoma, veja o teste passar. Sem reproduzir, diga que não reproduziu e o que tentou.
4. **Funcionalidade**: se pequena, 3 a 5 linhas de plano com critério de pronto e vá. Se mexe em banco, autenticação, pagamento ou várias camadas, trate como médio e use dev-ideia-e-spec (modo curto).
5. **Implemente** a menor mudança coerente com o estilo existente. Antes, busque se a lógica já existe e reuse. Use a skill de stack do projeto, se instalada (`angular-stack`, `react-stack`, `python-stack`, ...); sem ela, imite as convenções do código vizinho, menos o que viola `dev-qualidade/references/codigo-limpo.md` (inclui o limite do que é "tocado"). Não refatore o resto sem pedido; anote como sugestão.
6. **Prove**: rode testes relevantes, depois a suíte completa e o lint/tipos. Se o projeto tem `compose.yaml`, rode **dentro do container** (`make test` ou `docker compose run --rm app ...`); se o Docker estiver parado, tente iniciar e diga se rodou fora dele. Leia a saída. Para UI, abra no navegador e confira (desktop e mobile).
7. **Registre**: atualize `.dev/map.md` só se mudou algo estrutural. Escreva 3 linhas em `.dev/progress.md`.
8. **Entregue** com `dev-qualidade` em modo rápido (diff, segredos, authz). Sem commit/push se não pediram.

## Etapas desta skill

Cada pedido segue o método em 7 etapas do `dev-fluxo` (`references/metodo-em-etapas.md` dele), curto em pedido pequeno:

| Etapa | Nos passos acima | Porta |
| --- | --- | --- |
| 1. Entender | B1 e o pedido: o que está errado ou o que é novo, e como provar que ficou certo | critério de pronto em 1 linha |
| 2. Estudar | B2, mais `git log` da área, testes que já existem e se a lógica já existe em outro lugar | arquivos envolvidos listados |
| 3. Pensar | B3: reproduza e escreva a hipótese de causa raiz antes de mexer | bug reproduzido (ou dito que não) e causa escrita |
| 4. Imaginar | 2 correções possíveis; escolha a menor e mais segura. Pergunte: "onde mais esse padrão aparece?" e "o que esta mudança pode quebrar?" | escolha com motivo |
| 5. Criar | B4 e B5: teste que falha, depois a correção | teste passa |
| 6. Pente fino | Releia o **diff**, não a memória, nos passes abaixo | nenhum achado aberto |
| 7. Pronto | B6 a B8 e a saída em 4 linhas | prova lida |

**Pente fino do diff**, nesta ordem: (1) corrige a causa, não o sintoma; (2) escopo mínimo, nada fora do pedido; (3) `dev-qualidade/references/codigo-limpo.md`, sem repetição; (4) efeito colateral nos outros usos do que foi tocado; (5) o teste falharia sem a correção (confira revertendo só a correção, se for barato).

## Regras

- Um assunto por vez. Pedido grande: quebre em tarefas e faça uma.
- Migração de banco: sempre reversível, testada em cópia, nunca em produção sem OK.
- Dependência nova: justifique, cheque manutenção e licença; prefira o que já existe.
- Não toque em dados reais nem segredos. Testes com fixtures descartáveis.
- Falhou duas vezes na mesma abordagem: pare, reavalie causa, mude a estratégia ou peça o dado que falta.

## Saída

Em 4 linhas: o que estava errado/novo, o que mudou (arquivos), como foi provado (comando e resultado), o que não foi verificado.
