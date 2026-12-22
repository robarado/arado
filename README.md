# Arado

**Do pedido à produção, sulco por sulco.**

Arado é um conjunto aberto de skills para agentes de IA que programam (Claude Code, Codex ou qualquer agente que leia o formato Agent Skills). Você pede do seu jeito, por exemplo "tenho uma ideia: agenda para barbearia", e o agente segue um caminho curto e testado: ideia, especificação, design, código, qualidade e servidor, parando nos pontos em que só você decide.

O nome vem do arado, a ferramenta que abre a terra antes do plantio. A ideia é a mesma: preparar o terreno para o software nascer certo.

- **Site com demonstração e mapa interativo:** `seudominio.com.br/arado` (em breve)
- **Código e skills:** https://github.com/robarado/arado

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

## As skills

| Skill | O que faz |
|---|---|
| `dev-fluxo` | Porta de entrada. Classifica o pedido e aponta a próxima skill. |
| `dev-ideia-e-spec` | Ideia vira briefing, escolha de stack e especificação com tarefas pequenas. |
| `dev-design` | Sites, sistemas e marcas com olhar de designer sênior, sem cara de IA. |
| `dev-manutencao` | Bug ou ajuste em projeto que já existe, gastando poucos tokens. |
| `dev-qualidade` | Testes, revisão de código, QA visual e checagem de segurança (OWASP). |
| `dev-deploy-vps` | VPS Linux segura e repetível: Docker, HTTPS, backup e rollback. |
| `equipe-engenharia-multiagente` | Monta uma equipe de agentes quando o trabalho cresce. |
| `criacao-de-agentes-openbot` | Cria e confere agentes no OpenBot. |

Junto vem `direcao-visual-web-sem-cara-de-ia`, a referência visual que a `dev-design` consulta. Cada skill funciona sozinha: instale só as que quiser.

## Instalar em 3 passos

Precisa só do Git. No Windows, use o Git Bash.

**1. Baixe**

```sh
git clone https://github.com/robarado/arado.git arado
```

**2. Copie para o seu agente**

```sh
# Claude Code (todos os projetos)
mkdir -p ~/.claude/skills && cp -r arado/skills/* ~/.claude/skills/

# Codex
mkdir -p ~/.agents/skills && cp -r arado/skills/* ~/.agents/skills/

# Outro agente compatível com Agent Skills
cp -r arado/skills/* <pasta-de-skills>/
```

Só para um projeto: copie para `.claude/skills/` (Claude Code) ou `.agents/skills/` (Codex) dentro dele. No OpenBot, peça ao agente: "Registre como skills locais as pastas de arado/skills e instale em mim."

**3. Peça**

```text
Tenho uma ideia: agenda para barbearia
```

O `dev-fluxo` entra sozinho, faz até 5 perguntas e para no primeiro ponto de aprovação.

## Integrações opcionais

Nada abaixo é obrigatório. Sem elas, cada skill segue um caminho reserva e avisa o que não usou.

| Integração | Para que serve | Sem ela |
|---|---|---|
| **Doop** (canvas de design, rodando em Docker) | A `dev-design` desenha o protótipo no canvas, tira print e revisa ali | O protótipo sai em HTML e CSS estáticos, na pasta do projeto |
| **OpenBot** | Navegador do agente, cofre de senhas, publicação e criação de agentes | Use o navegador e o cofre do seu agente. `criacao-de-agentes-openbot` só serve no OpenBot |
| **Skills de stack** (`react-stack`, `python-stack` e outras) | Regras finas da linguagem do projeto | A `dev-manutencao` imita o código vizinho e segue `dev-qualidade` |
| **Skills de design** (`designer-senior`, `identidade-de-marca` e outras) | Método e rubrica extras na `dev-design` | Ficam valendo `references/principios.md` e `references/anti-ia.md` |
| **Skills de QA e segurança** (`seguranca-stack` e outras) | Checagens próprias da sua stack | Fica valendo a checklist OWASP de `dev-qualidade` |

**Como ligar o Doop:**

1. Suba o Doop em Docker e anote o endereço local dele.
2. Conecte o Doop ao seu agente como servidor MCP (o jeito padrão de um agente usar uma ferramenta externa). Se você tiver a skill `doop-prototyping`, instale também; ela não faz parte deste repositório.
3. Peça um protótipo. A `dev-design` confere se o Doop responde. Se estiver fora do ar, ela tenta de novo e, se falhar, entrega em HTML.

No Doop, o renderizador não carrega imagens do seu computador: o agente desenha em HTML, CSS e SVG, ou envia a imagem pelo próprio Doop.

## Estrutura

```text
arado/
├─ skills/           uma pasta por skill, cada uma com SKILL.md e references/
├─ docs-site/        o site de documentação (HTML, CSS e JS puros, servido por Caddy em Docker)
└─ scripts/          checagens do repositório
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

Licença [MIT](LICENSE): use, adapte e compartilhe, mantendo o crédito.
