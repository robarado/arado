# Arado

**Do pedido à produção, sulco por sulco.**

Arado é um conjunto aberto de skills para agentes de IA que programam (Claude Code, Codex, opencode, OpenBot ou qualquer agente que leia o formato Agent Skills). Você pede do seu jeito, por exemplo "tenho uma ideia: agenda para barbearia", e o agente segue um caminho curto e testado: ideia, especificação, design, código, qualidade e servidor, parando nos pontos em que só você decide.

O nome vem do arado, a ferramenta que abre a terra antes do plantio. A ideia é a mesma: preparar o terreno para o software nascer certo.

- **Código e skills:** https://github.com/robarado/arado
- **Site com demonstração e mapa interativo:** `seudominio.com.br/arado` (em breve)

## Começar em 3 minutos

Precisa só do [Git](https://git-scm.com/downloads). No Windows, use o Git Bash ou o PowerShell.

```sh
git clone https://github.com/robarado/arado.git
cd arado
sh scripts/install.sh            # Windows: powershell -File scripts/install.ps1
```

Depois, no seu agente:

```text
Tenho uma ideia: agenda para barbearia
```

O `dev-fluxo` entra sozinho, faz até 5 perguntas e para no primeiro ponto de aprovação.

## Como funciona

```mermaid
flowchart LR
  P[Pedido] --> F[dev-fluxo]
  F --> S[dev-ideia-e-spec]
  S -->|G1 você aprova a spec| D[dev-design]
  D -->|G2 você aprova o protótipo| C[código]
  F --> M[dev-manutencao]
  M --> Q
  C --> Q[dev-qualidade]
  Q -->|G3 testes, revisão e segurança| V[dev-deploy-vps]
  V -->|G4 você autoriza o servidor| PR[Produção]
```

O `dev-fluxo` lê o pedido e escolhe o menor caminho. Um bug não passa por design; um logo não passa por servidor.

| Ponto de aprovação | Quando | Quem aprova |
|---|---|---|
| G1 Spec | fim de `dev-ideia-e-spec` | você |
| G2 Protótipo | fim de `dev-design` | você |
| G3 Qualidade | fim de `dev-qualidade` | automático, com evidência |
| G4 Produção | antes de qualquer comando em servidor real | você, de forma explícita |

## O método em 7 etapas

Todo trabalho, de um logo a um deploy, passa pelas mesmas etapas que um profissional segue. Cada etapa tem uma porta: só se avança com a saída dela pronta.

```mermaid
flowchart LR
  E1[1 Entender] --> E2[2 Estudar referências] --> E3[3 Pensar] --> E4[4 Imaginar] --> E5[5 Criar com técnica] --> E6[6 Pente fino] --> E7[7 Pronto]
  E6 -.->|achou problema| E5
```

| Etapa | O que acontece |
|---|---|
| 1. Entender | Objetivo, público, limites e o que é sucesso |
| 2. Estudar | Referências reais (Dribbble, ThemeForest, código e docs oficiais) antes de criar |
| 3. Pensar | Opções, trocas e a escolha com motivo |
| 4. Imaginar | Conceito, pré-mortem ("como isto falha?") e o momento que surpreende |
| 5. Criar | Execução com a técnica da área |
| 6. Pente fino | Revisão contra rubrica e checklist, com prova (teste, print, medição) |
| 7. Pronto | Entrega com evidência e o que não foi verificado |

O mapa completo está em `skills/dev-fluxo/references/metodo-em-etapas.md` (geral) e `skills/dev-design/references/metodo-em-etapas.md` (design). Cada skill `dev-*` tem uma seção "Etapas desta skill".

## Regras base

Ficam em `skills/padrao-dos-agentes` e valem para todas as skills:

- **Código limpo:** boas práticas da linguagem e sem repetição (`dev-qualidade/references/codigo-limpo.md`). Violação reprova a entrega.
- **Design UAU:** estudar referências, mídia primeiro com texto em camadas, e um momento animado e interativo em cada seção (`direcao-visual-web-sem-cara-de-ia/references/efeito-uau.md`).
- **Docker primeiro:** o projeto roda e testa em container.
- **Modelo barato por padrão:** o modelo caro só com o seu OK.
- **Nada apagado sem cópia**, e nada de commit, push ou servidor sem o seu OK.
- **Contexto cheio:** o agente salva o estado em `.dev/progress.md` e continua numa sessão nova.

## As skills

Cada skill funciona sozinha. Instale todas ou só um grupo.

**Núcleo** (`--grupo nucleo`): o caminho do pedido à produção.

| Skill | O que faz |
|---|---|
| `padrao-dos-agentes` | Regras base e o método em 7 etapas |
| `dev-fluxo` | Porta de entrada. Classifica o pedido e aponta a próxima skill |
| `dev-ideia-e-spec` | Ideia vira briefing, escolha de stack e especificação com tarefas pequenas |
| `dev-design` | Sites, sistemas e marcas com olhar de designer sênior, sem cara de IA |
| `dev-manutencao` | Bug ou ajuste em projeto que já existe, gastando poucos tokens |
| `dev-qualidade` | Testes, revisão de código, QA visual e checagem de segurança (OWASP) |
| `dev-deploy-vps` | VPS Linux segura e repetível: Docker, HTTPS, backup e rollback |

**Design** (`--grupo design`): referência visual e método de designer.

| Skill | O que faz |
|---|---|
| `direcao-visual-web-sem-cara-de-ia` | Direção visual, tokens, mídia primeiro e efeito UAU |
| `designer-senior` | Processo, proporção, rubrica e loop visual com print |
| `ux-ui-designer-senior` | UX/UI de produto (fluxos, telas, estados), por chamada manual |
| `identidade-de-marca` | Marca completa: posicionamento, logo, paleta, tipografia e manual |
| `doop-prototyping` | Protótipo clicável no canvas Doop (opcional, precisa do Doop) |
| `verificacao-responsiva-de-sites-estaticos` | Confere o site em celular, tablet e desktop |
| `auditoria-de-qa-web-responsivo` | Audita o QA de sites responsivos |

**Stack** (`--grupo stack`): regras finas por linguagem.

`arquitetura-stack`, `typescript-stack`, `react-stack`, `angular-stack`, `tailwind-css-stack`, `python-stack`, `java-stack`, `dotnet-stack`, `banco-de-dados-stack`, `seguranca-stack`.

**Equipe** (`--grupo equipe`): quando o trabalho cresce e vira um time de agentes.

| Skill | O que faz |
|---|---|
| `equipe-engenharia-multiagente` | Monta e valida uma equipe de agentes de software |
| `orquestracao-equipe-engenharia` | Regras do orquestrador: delegar, acompanhar, consolidar |
| `fullstack-team-flow` | Trabalho por fatias verticais com revisão proporcional |
| `quadro-de-cards-para-equipes-de-agentes` | Projeto em cards (Kanban) sem conflito entre agentes |
| `organizacao-de-skills-entre-agentes` | Organiza skills sem duplicar comando nem apagar sem cópia |
| `criacao-de-agentes-openbot` | Cria e confere agentes (só no OpenBot) |

## Instalar

**Com o instalador** (copia para `~/.claude/skills` e `~/.agents/skills`; skill que já existe vai antes para uma pasta `.backup-<data>`):

```sh
sh scripts/install.sh                          # todas
sh scripts/install.sh --grupo nucleo           # um grupo
sh scripts/install.sh dev-fluxo dev-design     # só algumas
sh scripts/install.sh --destino ./.claude/skills   # só neste projeto
```

```powershell
powershell -File scripts/install.ps1
powershell -File scripts/install.ps1 -Grupo nucleo
powershell -File scripts/install.ps1 -Skills dev-fluxo,dev-design
powershell -File scripts/install.ps1 -Destino .\.claude\skills
```

**Na mão:** copie as pastas de `skills/` para a pasta de skills do seu agente.

| Agente | Todos os projetos | Só um projeto |
|---|---|---|
| Claude Code | `~/.claude/skills/` | `.claude/skills/` |
| Codex e opencode | `~/.agents/skills/` | `.agents/skills/` |
| OpenBot | peça ao agente: "Registre como skills locais as pastas de arado/skills e instale em mim" | idem |

**Regras do projeto:** copie `templates/AGENTS.md` para a raiz do seu projeto (como `AGENTS.md`, ou `CLAUDE.md` no Claude Code) e preencha as linhas do topo.

**Atualizar:** `git pull` e rode o instalador de novo.

## Ferramentas opcionais

As skills rodam só com o agente e o Git. Para trabalhar com o conjunto completo, instale também:

| Ferramenta | Para que serve | Sem ela |
|---|---|---|
| [Docker Desktop](https://www.docker.com/products/docker-desktop/) | Rodar e testar cada projeto em container; subir o Doop e o site de documentação | O agente roda direto na máquina e avisa o que não testou em container |
| Agente de código: [Claude Code](https://github.com/anthropics/claude-code), [Codex](https://github.com/openai/codex) ou [opencode](https://opencode.ai) | Quem lê as skills e trabalha | Obrigatório ter um |
| **OpenBot** | Vários agentes em equipe, navegador do agente, cofre de senhas, rotinas e quadro de cards | Um agente só, com as equivalências abaixo |
| **Doop** (canvas de design, em Docker) | A `dev-design` desenha e revisa o protótipo no canvas | O protótipo sai em HTML e CSS estáticos, na pasta do projeto |
| [Node.js 22](https://nodejs.org) | Testes e lint do site de documentação | Rode os mesmos testes pelo Docker |

**Como ligar o Doop:**

1. Suba o Doop em Docker. A skill `doop-prototyping` espera o endereço local `http://localhost:4480/`.
2. Conecte o Doop ao seu agente como servidor MCP (o jeito padrão de um agente usar uma ferramenta externa) e instale `doop-prototyping`.
3. Peça um protótipo. A `dev-design` confere se o Doop responde; se estiver fora do ar, ela entrega em HTML.

No Doop, o renderizador não carrega imagens do seu computador: o agente desenha em HTML, CSS e SVG, ou envia a imagem pelo próprio Doop.

**Sem OpenBot, use o equivalente:**

| Nas skills | Fora do OpenBot |
|---|---|
| Navegador do agente (`openbot_browser`) | Playwright ou Chrome headless |
| Cofre (`request_vault_item`) | Gerenciador de senhas ou `.env` fora do git |
| Rotinas (`openbot.create_routine`) | Checagem manual a cada sessão ou agendador do sistema |
| Mensagem entre agentes (`openbot.send_message`) | Outra sessão do agente com o pacote de tarefa colado |
| Geração de imagem (`openbot.generate_image`) | Doop `generate_image` ou foto real com licença |

## Privacidade e segurança

- `sh scripts/check-privacy.sh` barra e-mail, caminho de usuário, IP de rede local, ID interno de agente e token antes de publicar. A CI roda o mesmo script.
- Para nomes que só você sabe (clientes, projetos, pessoas), crie `scripts/privacy-denylist.local.txt`, um termo por linha. O arquivo fica fora do git e o script passa a barrar esses termos também.
- Segredos só em `.env`, que o `.gitignore` já ignora.

## Estrutura

```text
arado/
├─ skills/           uma pasta por skill, cada uma com SKILL.md e references/
├─ templates/        AGENTS.md modelo para o seu projeto
├─ scripts/          instaladores, grupos de skills e checagem de privacidade
└─ docs-site/        site de documentação (HTML, CSS e JS puros, servido por Caddy em Docker)
```

## Site de documentação

```sh
cd docs-site
docker compose up -d --build site   # abra http://localhost:8080
docker compose run --rm tools node --test "tests/*.test.js"
```

Para publicar numa VPS em `seudominio.com.br/arado`, veja [docs-site/DEPLOY.md](docs-site/DEPLOY.md).

## Contribuir e segurança

- Ideias e erros: [issues](https://github.com/robarado/arado/issues). Regras em [CONTRIBUTING.md](CONTRIBUTING.md).
- Falha de segurança: não abra issue pública. Use o [relato privado](https://github.com/robarado/arado/security/advisories/new). Detalhes em [SECURITY.md](SECURITY.md).

## Autor

Criado por **Roberto Arado** ([@robarado](https://github.com/robarado)), da marca **aradob**.

Licença [MIT](LICENSE): use, adapte e compartilhe, mantendo o crédito. Trechos de terceiros na `designer-senior` mantêm as licenças deles (veja `skills/designer-senior/NOTICE.md`).
