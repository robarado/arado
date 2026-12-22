---
name: criacao-de-agentes-openbot
description: Cria, configura e confere agentes no OpenBot do jeito certo - evita duplicata, escolhe modelo barato por padrão, escreve descrição e mensagem inicial que se bastam, instala skills, agrupa em seção e verifica o resultado. Use quando o usuário pedir um agente novo, um time, ou para ajustar o perfil, modelo ou skills de um agente existente.
---

# criacao-de-agentes-openbot

Princípio: **poucos agentes capazes + skills especializadas** valem mais que muitos agentes. Antes de criar, prove que nenhum existente serve.

## 1. Antes de criar

1. `openbot.list_agents` e compare nome, título e descrição. Existe um que cobre o trabalho? Então reutilize (ajuste a skill ou o perfil) e diga isso ao usuário.
2. Precisa mesmo de um agente? Só se houver: trabalho recorrente com contexto próprio, ferramenta/conta própria, ou isolamento de segurança. Uma tarefa avulsa vai em subagente ou skill.
3. Equipe de engenharia: siga `equipe-engenharia-multiagente` (um gerente global, orquestrador por time, níveis de escalonamento). Não crie coordenador extra por nível.
4. Pedir criação de **vários** agentes, de nível superior, ou que gastam mais: confirme com o usuário antes. Um agente simples pedido explicitamente: crie.

## 2. Defina o agente (decida sozinho, anote as escolhas)

| Campo | Regra |
|---|---|
| `name` | Padrão `Time X - Papel` em times; nome curto e único fora deles |
| `title` | Função em poucas palavras |
| `description` | Até 2000 caracteres: missão, o que faz, **o que não faz**, onde trabalha (pasta do projeto), a quem reporta. É o que os outros agentes leem para escolher recipiente |
| `initialMessage` | Obrigatório. Deve se bastar: objetivo, contexto, regras do projeto, primeira tarefa, limites, e como entregar. O agente não vê este chat |
| `avatarHue` | Um de 0, 30, 55, 100, 150, 185, 215, 245, 280, 320; mesma cor para o mesmo time |
| `folders` | Caminhos absolutos que ele precisa; o usuário aprova num cartão |
| `provider`/`model`/`reasoningEffort` | Só se for diferente do padrão. Chame `openbot.list_models` antes e use apenas valores listados |

### Modelo e custo

- Padrão barato, esforço **médio**: o modelo pequeno e barato da sua assinatura para a maioria; um modelo barato focado em código para código, testes e revisão.
- O modelo mais caro e capaz **só** com OK do usuário no chat; OK dado no chat para aquela tarefa vale, mas não se estende a outras. Ao fim, devolva o agente ao modelo barato e avise.
- Sem `provider/model` o agente herda os meus; se os meus forem caros, defina o barato explicitamente.
- Nunca trocar modelo para contornar limite de uso sem OK do usuário.

## 3. Crie e configure

1. `openbot.create_agent` com `name`, `description`, `initialMessage` (+ campos acima). Guarde o `id` devolvido.
2. Regras do projeto vão numa **skill local instalada nele** (`openbot.list_local_skills` → `openbot.install_local_skill` com `agentId`, `skillId`, `revision`), não só na mensagem. Skill nova de verdade: `openbot.create_skill` com `sourcePath` **relativo** ao meu workspace (só aceita pasta do workspace de quem cria; copie para lá se a fonte estiver em outra pasta). Atenção: `create_skill` também instala a skill em quem a cria; depois confira com `openbot.read_agent` em si mesmo e diga ao usuário onde ela ficou ativa. Agente que escreve ou revisa código recebe sempre `dev-qualidade` e a skill da stack; instalar em outro agente pede OK do usuário.
3. Ajuste depois, se preciso: `openbot.update_profile` (modelo, esforço, conta, reserva; vale a partir do próximo turno) ou `openbot.update_agents` para vários. Antes, `openbot.read_agent`. Só o usuário amplia acesso ou liga Computer Use: diga quando a tarefa exigir.
4. Pastas extras: `openbot.add_agent_folders`. Login de cliente separado: `openbot.set_browser_profile`.
5. Seção: `openbot.list_sections`; reutilize a do time ou `openbot.create_section` (nome único) e `openbot.assign_agent_section`.
6. Trabalho agendado: `openbot.create_routine` você mesmo, com o id do novo agente.
7. Regra fixa de contexto (recomendada): chat cheio não compacta; salva memória e nota curta e abre chat novo. Inclua isso na `initialMessage` de agentes de longa duração.

## 4. Confira (obrigatório)

`openbot.read_agent` no novo agente e confirme: provider, model, esforço, skills instaladas (com versão), pastas, rotinas, seção. Corrija o que divergir. Diga o que **não** foi verificado (ex.: ele ainda não recebeu tarefa real). Em time novo, recomende rodar uma tarefa real em um agente antes de liberar os outros.

## 5. Mudar ou remover

- Mudar: `read_agent` primeiro, depois `update_profile`; só o que o usuário pediu.
- Remover: `openbot.delete_agent` é irreversível e o usuário aprova. Antes, mova o que deve ficar para outro agente. Pergunte antes.

## Erros comuns

- Criar agente que já existe com outro nome (esqueceu `list_agents`).
- `initialMessage` que diz "veja o chat": o agente não vê.
- Deixar o modelo herdado caro, ou pôr o modelo caro sem OK.
- Regra do projeto só em mensagem (some quando o chat enche).
- Caminho absoluto em `create_skill` (use relativo).
- Dizer "criado" sem `read_agent` depois.
