# designer-senior

Skill portátil (formato aberto **Agent Skills**) que faz uma IA projetar sites como uma designer
sênior humana: entende negócio e público, escolhe e justifica uma direção de arte, monta um
sistema de tokens, escreve copy real e **se autoavalia contra uma rubrica antes de entregar**.
Criada por Roberto Arado (aradob) para sites e sistemas com padrão de designer sênior.

Versão 0.3.0 — (07/12/2026): intake de matéria-prima (passo 0); `DESIGN-BRIEF.md` obrigatório
e versionado; loop visual com screenshot; gancho `/revisar-design` + `scripts/revisao.py`;
decisão de imagem (ensaio → banco com critério → ilustração) no fluxo principal.
Status: **rascunho para revisão**; não publicada.

## Estrutura
```
designer-senior/
├── SKILL.md                    # processo obrigatório (lido pela IA ao ativar)
├── INSTALL.md                  # onde instalar em Claude Code, Codex, Gemini CLI, Grok Build…
├── README.md
├── CREDITS.md                  # fontes lidas (URLs) e licenças
├── NOTICE.md                   # avisos de terceiros (Apache-2.0 / MIT)
├── LICENSE                     # MIT — PENDENTE de aprovação do Roberto
├── licenses/                   # textos das licenças de terceiros
├── references/                 # detalhes carregados sob demanda
│   ├── principios.md  processo.md  metodo-criativo.md (novo)  marca.md (novo)
│   ├── proporcao-e-geometria.md (novo)  gestalt-e-percepcao.md (novo)
│   ├── imagem-e-direcao-de-arte.md (novo)  movimento.md (novo)
│   ├── tipografia.md  cor.md  layout.md  componentes.md  copy.md
│   ├── acessibilidade.md  seo-performance.md  implementacao-responsiva.md
│   ├── anti-cara-de-ia.md (sintoma → causa → técnica → exemplo)  rubrica.md (12 critérios)
│   └── exemplos.md
├── assets/
│   ├── design-brief-template.md   # modelo de DESIGN-BRIEF.md (Ficha de Direção completa)
│   ├── tokens-base.css            # tokens de partida (todos marcados [DECIDIR])
│   └── tokens-aureos.css          # tokens √φ/φ + Fibonacci com clamp() (novo)
├── scripts/
│   ├── contraste.py            # razão de contraste WCAG (Python 3, sem dependências)
│   └── proporcao.py            # escalas, espaços, colunas, retângulos, foco, clamp() (novo)
├── research/                   # pesquisa com fontes
│   ├── designer-senior.md  sinais-cara-de-ia.md  benchmark.md          (rodada 1)
│   ├── proporcao-aurea.md  metodo-criativo.md  percepcao-cor-movimento.md (rodada 2)
└── validation/briefings.md     # 3 briefings de teste e o que se espera
```

## Scripts (Python 3, só biblioteca padrão)
```
python3 scripts/contraste.py "#1F2A2E" "#F7F4EE"
python3 scripts/proporcao.py teste                 # autotestes
python3 scripts/proporcao.py escala 16 raiz-phi    # escala modular
python3 scripts/proporcao.py fluido 16 18 1.2 raiz-phi -a 4   # tokens clamp()
python3 scripts/proporcao.py colunas 1200 --gutter 32         # 61,8 / 38,2
python3 scripts/proporcao.py espaco 4              # Fibonacci × 4
python3 scripts/proporcao.py foco 1440 800         # linhas áureas e terços
```

## Uso rápido
Instale conforme `INSTALL.md` e peça normalmente ("faça a landing page de…"). A skill exige
que a IA mostre a Ficha de Direção antes do código e a rubrica antes de entregar.

## Licença
Conteúdo próprio: MIT (proposta, **aguardando aprovação**). Partes adaptadas de terceiros
mantêm suas licenças (Apache-2.0 / MIT) — ver `NOTICE.md` e `CREDITS.md`.
