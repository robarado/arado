# Benchmark — skills de design para IA

Rodada 1 — 07/12/2026 (Brasília). Repositórios clonados (somente leitura) em
uma pasta local de pesquisa; commit e data do último commit
(convertida para Brasília quando o git informou fuso).

## Qual é "a skill gratuita de design do Google"
**Identificada: `gemini-frontend-design`**, no repositório oficial **google-gemini/demolab**
("A library of creative, frontend, and experimental agent skills from the Gemini team").
- SKILL: https://github.com/google-gemini/demolab/blob/main/skills/gemini-frontend-design/SKILL.md
- Repo: https://github.com/google-gemini/demolab — licença **Apache-2.0** (LICENSE do repo e
  `license: Apache-2.0` no frontmatter). Commit lido: `6a5e364` (27/11/2026 10:47 BRT).
- Uma matéria de 28/11/2026 (news.sulat.com) trata o lançamento como "Google's frontend skill"
  e confirma repo e licença — **vista só em resultado de busca, não aberta**.
- O README do demolab afirma que, em avaliações do próprio Google, usuários preferiram páginas
  feitas com a skill em 67% das vezes contra nenhuma skill e 75% contra "skills de terceiros
  populares" — **alegação do autor, não verificada de forma independente**.
- **Outra iniciativa gratuita do Google**: *Stitch Skills* (google-labs-code/stitch-skills,
  Apache-2.0, commit `7a82e1b`, 05/12/2026), voltada ao Google Stitch (precisa do Stitch/MCP).
  Se o Roberto se referia a ela, a análise está abaixo também. **Pendente: confirmar com o
  Roberto qual das duas ele viu.**

## Tabela comparativa
| Skill | Licença | Formato | Ponto mais forte | O que falta (para a Fábrica) |
|---|---|---|---|---|
| Google `gemini-frontend-design` | Apache-2.0 | 1 SKILL.md (~245 linhas), sem scripts | Regras concretas e mensuráveis (≤ 2 famílias, ≤ 3 tamanhos no corpo, ≤ 25 palavras no hero, 140–240 ms, sem `transition: all`), "abertura pelo formato" (nem tudo tem hero), checklist pré-entrega + inspeção em 1440/390 | Não tem processo de negócio/público; nenhuma rubrica com nota; não trata SEO, conteúdo real, WCAG além de contraste/movimento; pensado para modelos Gemini |
| Google Stitch Skills (`taste-design`, `design-md`, etc.) | Apache-2.0 | vários SKILL.md + recursos | `DESIGN.md` como fonte da verdade do sistema; "dials" de densidade/variância/movimento; lista explícita de anti-padrões, inclusive dados inventados | Depende do Stitch/MCP; algumas regras dogmáticas (banir Inter, banir hero centralizado, movimento perpétuo) que conflitam com acessibilidade/performance |
| Anthropic `frontend-design` (anthropics/skills) | Apache-2.0 (LICENSE.txt na pasta da skill) | 1 SKILL.md (71 linhas) | **Melhor diagnóstico do "porquê"**: lista calibrada dos 5 clusters de estética gerada; processo em 2 passes (plano com tokens + ASCII → revisar contra o briefing → codar); "gaste a ousadia em um lugar"; ótima seção de escrita | Curta; sem checklists WCAG/SEO/responsivo; sem rubrica numérica; não fala de negócio local nem pt-BR |
| UI UX Pro Max (nextlevelbuilder/ui-ux-pro-max-skill) | MIT (© 2024 Next Level Builder) | SKILL + **base de dados CSV** + scripts Python (busca, design system, tokens DTCG/CSS) | Amplitude: 80 estilos, 194 paletas, 74 pares de fontes, 141 diretrizes de UX, 25 tipos de gráfico, 22 stacks (`skill.json` v2.15.0); prioridades de regras (a11y crítica → gráficos); proveniência de dados com fontes; padrão MASTER.md + overrides por página | Recomenda por categoria de produto, o que tende a "padrão do setor" — oposto de derivar do mundo do cliente; muito grande para colar em contexto; depende de Python para o melhor uso. Commit `ad81b31` (07/12/2026 10:04 BRT) |
| `impeccable` (pbakaus/impeccable) | Apache-2.0 | skill + 40+ referências + CLI/detector (62 regras determinísticas) | Vocabulário de comandos (critique, audit, polish, bolder, quieter…); **crítica pontuada pelas 10 heurísticas de Nielsen (0–4)**; detector automático de "slop"; "the brief wins"; "refinar preserva, redesenhar substitui" | Pesado (CLI, hooks, motor binário); instalação fora das pastas do projeto; mais forte em melhorar o que existe do que em criar do zero (o próprio README diz). Commit `d94baf8` |
| taste-skill (Leonxlnx/taste-skill, `design-taste-frontend`) | MIT (© 2026 Leonxlnx) | SKILL + kit (starter, CSS, layouts) + scripts Node + gate em navegador | Verificação real em navegador em 4 larguras com "gate" de aprovação; classifica o negócio (software, serviço, lugar…) e limita efeitos para comércio local; regras sobre fotos licenciadas e não inventar endereço/telefone | Muito opinativa (uma seção por tela, legendas proibidas, micro-animações obrigatórias); tende a uma estética própria e reconhecível; depende de Node/Chrome. Commit `952435f` |
| Listas: VoltAgent/awesome-agent-skills, podo/design-agent-skills, bergside/awesome-design-skills | várias | catálogos | Mapa do ecossistema (ex.: ehmo/platform-design-skills com regras de HIG/Material/WCAG, MIT) | Catálogos; qualidade varia; **não lidos a fundo** nesta rodada |

## O que foi aproveitado de cada uma (e como)
Política: **nenhum texto copiado literalmente**; regras foram reescritas em pt-BR, combinadas e
adaptadas. Como traduções/adaptações podem ser obra derivada, todas as fontes Apache-2.0/MIT
estão creditadas em `NOTICE.md` com as licenças em `licenses/`.

| Origem | Aproveitado (adaptado) | Onde |
|---|---|---|
| Google `gemini-frontend-design` | disciplina de 2 famílias e 3 tamanhos no corpo (hero isento); `tabular-nums` em vez de 3ª fonte; "nem toda página tem hero"; contra o hero 50/50 + faixa de KPIs; ≤ 25 palavras + 1 CTA no hero; durações 140–240 ms, sem `transition: all`; sem eyebrows/chips/numeração decorativa; sustentar a ambição até o rodapé; inspecionar desktop e 390×844 renderizados | `tipografia.md`, `layout.md`, `componentes.md`, `anti-cara-de-ia.md`, `rubrica.md` |
| Google Stitch `taste-design`/`design-md` | ideia de documento-fonte do sistema (→ nosso `DESIGN-BRIEF.md`); proibição de métricas inventadas; `min-height: 100dvh` em vez de `100vh` | `assets/design-brief-template.md`, `anti-cara-de-ia.md`, `implementacao-responsiva.md` |
| Anthropic `frontend-design` | clusters de estética gerada (creme+terracota, preto+acento ácido, kit de cards SaaS, cromo de template); plano com tokens + ASCII **antes** do código e revisão contra o briefing ("trabalhe um prompt parecido"); "gaste a ousadia num lugar"; tirar um acessório; escrita do ponto de vista do usuário, mesma ação = mesmo nome; especificidade de CSS | `processo.md` (passos 4–5), `principios.md`, `copy.md`, `anti-cara-de-ia.md`, `implementacao-responsiva.md` |
| UI UX Pro Max | ordem de prioridade das regras (acessibilidade e toque primeiro); "SVG, não emoji"; padrão Master + overrides (→ refinar respeita o sistema existente); exportar tokens como variáveis CSS | `componentes.md`, `SKILL.md` (tarefa pequena), `assets/tokens-base.css` |
| `impeccable` | rubrica 0–4 com evidência (inspirada na pontuação de heurísticas); "the brief wins"; "refinar preserva, redesenhar substitui"; sinais como espaçamento monótono e tudo centralizado | `rubrica.md`, `SKILL.md`, `anti-cara-de-ia.md` |
| taste-skill | verificação em 1440/1024/768/390; contenção de efeitos para negócio local; não inventar endereço/telefone; fotos de banco nunca passadas como do cliente | `processo.md`, `componentes.md`, `copy.md` |
| Só inspiração (não incorporado) | scripts/CLI/detectores (impeccable, taste-skill, UI UX Pro Max), bases CSV de estilos/paletas, kits de layout | Próximas rodadas podem avaliar um detector próprio leve |

## Diferencial da `designer-senior`
1. Processo **obrigatório** com artefatos (Ficha de Direção, justificativas, rubrica) — nenhuma
   das outras exige rubrica com nota de corte.
2. Começa pelo **negócio e público**, com foco em pequenos negócios brasileiros (WhatsApp, LGPD,
   conselhos profissionais, pt-BR, JSON-LD LocalBusiness).
3. Anti-IA como **verificação**, não como estética própria: nada banido por nome; exige
   justificativa.
4. Portátil e leve: só Markdown + 1 script Python opcional sem dependências.
