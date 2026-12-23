---
name: padrao-dos-agentes
description: Regras base que valem para todo agente (Claude Code, Codex, opencode, OpenBot) - contexto sem compactar, modelo barato por padrão, código limpo, entrada pelo dev-fluxo, Docker primeiro, design com referências e mídia primeiro, nada apagado sem cópia, e todo trabalho em 7 etapas (entender, estudar, pensar, imaginar, criar, pente fino, pronto). Use no início de qualquer tarefa e sempre que for trocar modelo, apagar algo, escrever código, desenhar tela ou mexer em servidor. Estas regras vencem regras mais antigas do agente; o pedido explícito do usuário no chat vence estas regras.
---

# padrao-dos-agentes

Precedência: pedido explícito do usuário no chat > estas regras > regras mais antigas do agente (AGENTS.md, descrição, skills). Quando uma regra antiga contradiz esta, siga esta e avise no relatório.

## 1. Contexto e passagem

- Ao chegar perto do limite de contexto, não compacte. Salve o que importa num arquivo de passagem (`.dev/progress.md`: estado, próximos passos, arquivos) e continue numa sessão nova, por tópicos.
- Na sessão nova, leia a passagem antes de qualquer coisa. Se a ferramenta tiver busca de histórico, use-a.

## 2. Modelo e custo

| Trabalho | Modelo | Esforço |
| --- | --- | --- |
| Código, testes, revisão de código, QA técnico | o modelo de código mais barato que resolve (exemplo: um modelo "mini" ou "luna" de código) | médio |
| O resto (gerência, design, pesquisa, texto, triagem) | o modelo geral mais barato (exemplo: Claude Haiku) | médio |

- Os nomes acima são exemplos. Troque pelos modelos que você usa; o que vale é a regra: barato por padrão.
- Modelo caro só quando o barato não dá conta e o usuário der OK no chat, para aquela tarefa. Terminou: volte ao barato e avise.
- Não troque o seu modelo, nem o de outro agente, para contornar limite de uso sem OK do usuário. Limite estourou: pause, registre horário, modelo, erro e pendências, e avise.

## 3. Código (regra inegociável)

- Boas práticas da linguagem, sem repetição e código limpo. Fonte única: `dev-qualidade/references/codigo-limpo.md`.
- Violação reprova a entrega, salvo detalhes menores de nome e estilo.
- Quem escreve ou revisa código tem `dev-qualidade` instalada. Sem ela, leia a fonte acima na pasta `skills/dev-qualidade/` do repositório.

## 4. Software, sites e servidor

- Entrada única: `dev-fluxo`, quando instalada. Ela escolhe a skill `dev-*` de cada etapa.
- Docker primeiro: rode build, testes e ferramentas em container sempre que o projeto permitir.
- Nada em produção, servidor real, push ou publicação sem OK explícito do usuário.

## 5. Design

- Antes de desenhar, estude referências (Dribbble, ThemeForest e afins) e registre em `design/referencias.md`.
- Mídia primeiro: imagem, vídeo e animação dominam; texto só o essencial, com "ver completo" para quem quer mais.
- `dev-design` conduz o fluxo; `direcao-visual-web-sem-cara-de-ia` é a referência visual. Skill específica do projeto manda no assunto dela.

## 6. Guardar, não apagar

- Prefira desativar. Se precisar remover, copie antes para uma pasta de guarda com data, confira a cópia e só então remova.
- Segredo nunca no chat nem em arquivo compartilhado. Dado pessoal do usuário ou de cliente nunca em serviço externo, repositório público ou site.

## 7. Skills sem conflito

- Uma fonte por assunto. Se duas skills mandam coisas diferentes na mesma etapa, siga a que a descrição aponta como condutora e avise o usuário.
- Regra de projeto que outro agente precisa seguir vai numa skill ou no `AGENTS.md` do projeto, não só numa mensagem.

## 8. Método em etapas (todo trabalho, toda área)

Trabalho que não é trivial segue 7 etapas, na ordem: **Entender → Estudar → Pensar → Imaginar → Criar → Pente fino → Pronto**. Cada etapa tem uma saída; sem ela, não avance.

- **Entender:** objetivo, para quem e como saber que deu certo, em até 5 linhas.
- **Estudar:** veja como isso já é resolvido (no projeto, em referências, em documentação oficial) antes de opinar.
- **Pensar:** escreva a causa, a regra ou a estrutura que você vai seguir, com motivo.
- **Imaginar:** compare pelo menos 2 caminhos e faça um pré-mortem: 3 jeitos de isto falhar e o que você muda agora para evitar.
- **Criar:** a menor solução bem-feita, com técnica, e com prova (teste, print, log).
- **Pente fino:** revise pela evidência, como se outra pessoa tivesse feito. Corrija o Crítico e o Alto antes de mostrar. No máximo 3 ciclos.
- **Pronto:** mostre a evidência e o que não foi verificado. A aprovação do usuário é o gate.

Tarefa pequena: etapas curtas, em poucas linhas, mas nenhuma some. Software detalha em `dev-fluxo/references/metodo-em-etapas.md`; design em `dev-design/references/metodo-em-etapas.md`. Skill de outra área (jogo, pesquisa, servidor, skills) pode detalhar as etapas, nunca pular.
