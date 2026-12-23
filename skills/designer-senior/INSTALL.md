# Instalação — onde colocar a skill em cada ferramenta

A skill segue o padrão aberto **Agent Skills** (https://agentskills.io/specification): uma pasta
chamada `designer-senior` com `SKILL.md` na raiz. O nome da pasta **tem de ser igual** ao campo
`name` do frontmatter (`designer-senior`).

O que copiar: a pasta inteira. Mínimo necessário para funcionar: `SKILL.md`, `references/`,
`assets/`, `scripts/`, `LICENSE`, `NOTICE.md`, `licenses/`. As pastas `research/` e `validation/`
são documentação para a equipe e podem ficar de fora em instalações enxutas.

Legenda: ✅ verificado na documentação oficial em 07/12/2026 (URL citada) · ⚠️ não verificado.

## Resumo
| Ferramenta | Pessoal (todos os projetos) | Por projeto (vai no repositório) | Fonte |
|---|---|---|---|
| Claude Code | `~/.claude/skills/designer-senior/` ✅ | `.claude/skills/designer-senior/` ✅ | https://code.claude.com/docs/en/skills |
| Codex (CLI, IDE, app ChatGPT desktop) | `~/.agents/skills/designer-senior/` ✅ | `.agents/skills/designer-senior/` (do diretório atual até a raiz do repo) ✅ | https://developers.openai.com/codex/skills |
| Gemini CLI | `~/.gemini/skills/` ou `~/.agents/skills/` ✅ | `.gemini/skills/` ou `.agents/skills/` ✅ | https://geminicli.com/docs/cli/skills/ e https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/skills.md |
| Grok Build — Agents Window | `~/.agents/skills/` ou `~/.cursor/skills/` ✅ | `.agents/skills/` ou `.cursor/skills/` ✅ | https://docs.grok.com/build/agents-window/skills |
| Grok Build — Terminal UI | `~/.grok/skills/` ou `~/.agents/skills/` ✅ | `./.grok/skills/` ✅ | mesma página (tabela "Where each surface looks for skills") |

**Caminho universal recomendado:** `~/.agents/skills/designer-senior/` é lido por Codex, Gemini CLI
e pelas duas superfícies do Grok Build ✅. O Claude Code **não** lista `~/.agents/skills` na sua
documentação, então ele precisa de `~/.claude/skills/designer-senior/` — que pode ser um **link
simbólico** para a mesma pasta (o Claude Code segue symlinks nas localizações pessoal/projeto ✅;
o Codex também segue symlinks ✅). O Grok Build também lê `.claude/skills/` e `~/.claude/skills/`
por compatibilidade ✅.

## Claude Code ✅
```bash
mkdir -p ~/.claude/skills
cp -r designer-senior ~/.claude/skills/          # pessoal
# ou, no repositório do site:
mkdir -p .claude/skills && cp -r /caminho/designer-senior .claude/skills/
```
- Claude usa a skill quando o pedido combina com a `description`, ou você chama com `/designer-senior` ✅.
- Não nomeie a pasta `synced` (reservado) ✅.

## Codex ✅
```bash
mkdir -p ~/.agents/skills && cp -r designer-senior ~/.agents/skills/     # pessoal
# ou no repositório: .agents/skills/designer-senior/
```
- Invocação explícita: `/skills` ou `$designer-senior`; implícita pela `description` ✅.
- Se não aparecer, reinicie o Codex ✅. Para desativar sem apagar: `[[skills.config]]` em
  `~/.codex/config.toml` ✅.
- Admin/máquina compartilhada: `/etc/codex/skills` ✅.

## Gemini CLI ✅
```bash
mkdir -p ~/.agents/skills && cp -r designer-senior ~/.agents/skills/
# ou instalar de um repositório git (quando a skill estiver num repo):
gemini skills install <url-do-repo>.git --path <subpasta-da-skill>
# ou vincular uma pasta local numa sessão:  /skills link <pasta> [--scope user|workspace]
```
- `/skills list` mostra as skills; `/skills reload` recarrega ✅.
- A ativação pede **consentimento** na interface antes de carregar a skill ✅.
- Em empate de nomes, `.agents/skills/` tem precedência sobre `.gemini/skills/` no mesmo nível ✅.

## Grok Build ✅
```bash
mkdir -p ~/.agents/skills && cp -r designer-senior ~/.agents/skills/   # vale para Agents Window e Terminal UI
```
- Invocação manual: digite `/` e o nome da skill ✅.
- Skills em `~/.agents/skills/` **não** são copiadas para Cloud Agents nem sessões SSH remotas ✅;
  para isso é preciso sincronizar/publicar pelo marketplace da equipe (não feito).
- Grok no app/web (grok.com) e outras superfícies do Grok: ⚠️ não verificado.

## Windows (aradob, PowerShell) ⚠️
Os caminhos acima com `~` correspondem a `$HOME` (`%USERPROFILE%` no Windows). **Não verificado** nas
documentações para Windows especificamente. Sugestão a validar:
```powershell
$src = "<pasta-do-clone>\skills\designer-senior"
New-Item -ItemType Directory -Force "$HOME\.agents\skills" | Out-Null
Copy-Item -Recurse -Force $src "$HOME\.agents\skills\"
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
Copy-Item -Recurse -Force $src "$HOME\.claude\skills\"
```
(Cópia em vez de symlink no Windows: symlink exige modo de desenvolvedor/admin; se os agentes
seguem *junctions* do Windows: ⚠️ não verificado.)

## Outras ferramentas ⚠️ (não verificadas nesta rodada)
- **Cursor:** a doc do Grok Build cita `.cursor/skills/` e `~/.cursor/skills/` como pastas
  compatíveis, mas a documentação do próprio Cursor **não** foi lida.
- **GitHub Copilot, Windsurf, OpenCode, Antigravity, Kiro etc.:** muitas anunciam suporte a
  Agent Skills; caminhos não verificados.
- **Instaladores de terceiros** (`npx skills add …`, Context7): existem (citados no README do
  demolab), mas instalar pacotes npm está fora das regras atuais — não usados.

## Ferramenta sem suporte a skills (plano B)
Coloque no arquivo de instruções do projeto (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`…):
```
Para qualquer trabalho de design/front-end, leia e siga skills/designer-senior/SKILL.md
e os arquivos de references/ que ele indicar, incluindo a rubrica antes de entregar.
```

## Verificar a instalação
Peça: "Liste suas skills" (ou `/skills`) e depois rode um briefing de `validation/briefings.md`.
A resposta deve começar pela lista Sei/Suponho/Falta e pela Ficha de Direção, não por código.
