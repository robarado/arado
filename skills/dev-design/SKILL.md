---
name: dev-design
description: Cria e redesenha sites, sistemas e marcas com olhar de designer sênior e sem cara de IA, indo de estudo de referências (Dribbble, ThemeForest e similares) e tokens até protótipo com mídia primeiro e texto em camadas de alta fidelidade em HTML/CSS. Tem três modos - NOVO (a partir de spec), REDESIGN (lê um site existente, extrai conteúdo, estrutura e problemas, e cria uma versão nova) e MARCA (logo e identidade). Use quando pedirem "redesenhe esse site", protótipo, tela, landing, logo, paleta, tipografia, ou dirão que está "com cara de IA/genérico". Não implementa o sistema final.
---

# dev-design

Se `direcao-visual-web-sem-cara-de-ia` estiver instalada (processo, rubrica, entrega em 6 blocos), leia-a junto; sem ela, este skill basta. Use este skill para o fluxo ponta a ponta e para os fundamentos em `references/`.

Regra de ouro: o briefing do cliente vence qualquer gosto seu. Sem dado inventado (depoimento, número, prêmio, endereço): use marcador `[dado real do cliente]`.

## Quem manda em quê (uma fonte por assunto)

| Assunto | Fonte | Reserva, se a fonte não existir |
| --- | --- | --- |
| Fluxo, modos e gates | este skill | — |
| Método sênior: intake, Ficha de Direção, 3 direções, elemento assinatura, proporção, rubrica de 12 critérios | `designer-senior` (`~/.claude/skills/designer-senior/`; leia `SKILL.md` e só a reference da etapa) | `references/principios.md` |
| Estudo de referências, mídia primeiro, sinais de cara de IA, entrega em 6 blocos | `direcao-visual-web-sem-cara-de-ia` | `references/principios.md` e `references/anti-ia.md` |

Precedência: briefing do cliente > decisão humana mais recente > as fontes acima. Artefatos seguem a convenção do Arado: a Ficha de Direção (o `DESIGN-BRIEF.md` da `designer-senior`) é `design/direcao.md`, num arquivo só.

## Em todo modo (regras fixas)

- **Intake de matéria-prima** antes do briefing: `assets/intake-checklist.md` da `designer-senior` (cada item Tenho / Consigo em X dias / Não terei). Prova social ou dado legal sem fonte real bloqueia a seção que depende dele.
- **Estudo de referências antes de desenhar**: §5 de `direcao-visual-web-sem-cara-de-ia`. Registre em `design/referencias.md`. Sem acesso: diga que o estudo ficou incompleto.
- **Mídia primeiro, texto em camadas**: `references/midia-primeiro.md` de `direcao-visual-web-sem-cara-de-ia`.
- **Larguras de teste**: 390, 768, 1024 e 1440 px.

## Modo REDESIGN (pedido: "redesenhe esse site...")

1. **Capturar** (fatos, sem opinião). Siga `references/redesign-captura.md`: abra a URL no navegador do OpenBot, mapeie páginas, copie textos reais, liste imagens/assets, meça tokens atuais (cores, fontes, espaçamentos) por script e tire screenshots por trecho nas larguras de teste.
2. **Diagnosticar**: escreva `.dev/site-brief.md` com: objetivo do site, público, o que funciona (preservar), o que falha (hierarquia, contraste, leitura, mobile, velocidade, conversão), conteúdo a manter. Marque FATO / INFERÊNCIA / DESCONHECIDO.
3. **Referências e direção**: faça o estudo de referências (acima) e a Ficha de Direção com **3 direções** distintas (conceito em 1 frase, paleta 4 a 6 hex, tipografia, layout em ASCII, elemento assinatura). Recomende uma. Nada de código antes da Ficha.
4. **Protótipo alta fidelidade** da direção escolhida: HTML/CSS estático com tokens em variáveis CSS, conteúdo real do site, imagens reais do projeto ou placeholder SVG rotulado. Home + 1 página interna + mobile. Visualize com `openbot.html_render` ou hospede com `openbot-site-hosting` só se o usuário pedir link. **Se você usa o Doop (`doop-prototyping`) em Docker, ele é o padrão**: antes, confira se o endereço local dele responde 200. Fora do ar: cheque `docker info`; se o Docker Desktop estiver parado, inicie-o e tente de novo; se falhar, avise o usuário e só então entregue HTML estático. No Doop, o renderizador do container não carrega imagem de `localhost` nem da pasta do projeto: desenhe em HTML/CSS/SVG inline ou suba a imagem com `upload_asset`. Siga o restante em `doop-prototyping`.
5. **Autocrítica visual** (obrigatória, 1 a 2 ciclos): screenshots nas larguras de teste, depois **uma** rubrica de nota: a de 12 critérios da `designer-senior` (entrega só com média ≥ 3,0, nenhum critério < 2 e zero bloqueante de cara de IA); sem ela, `references/anti-ia.md`. Some a verificação de mídia primeiro: um `FAIL` bloqueia. A rubrica de refinamento da `direcao-visual-web-sem-cara-de-ia` serve só para auditar tela existente, não para dar nota. Corrija antes de mostrar.
6. **Gate G2**: mostre antes/depois, decisões e o que foi preservado. Aprovado: entregue tokens + protótipo para construção.

Redesign de site de terceiros: use só como estudo ou com autorização do dono. Não copie marca, fotos ou textos protegidos para outro cliente.

## Modo NOVO (vem da spec)

Entradas: `.dev/changes/*/spec.md`, público, referências. Faça: intake → estudo de referências → Ficha de Direção com 3 direções → escolha → tokens → telas principais → estados (vazio, erro, carregando) → protótipo clicável em HTML → autocrítica visual (passo 5 do REDESIGN). Saída: `design/referencias.md`, `design/tokens.css`, `design/direcao.md`, protótipo.

## Modo MARCA (logo e identidade)

Ordem das skills de apoio, as que estiverem instaladas: `estudo-de-marca-antes-do-desenho` (referências reais) → `identidade-de-marca-primeiro` e `identidade-de-marca` (conceito → símbolo → paleta → tipografia → aplicações → manual curto) → `direcao-visual-web-sem-cara-de-ia` e Doop só depois da marca. Logo em SVG, testado em 16 px, 1 cor e fundo escuro. Entregue 3 conceitos, não 10.

## Fundamentos (carregue só o necessário)

- `references/principios.md`: hierarquia, grid, espaçamento, tipografia, cor, forma (ponto, linha, plano), Gestalt, movimento.
- `references/anti-ia.md`: reserva para quando `direcao-visual-web-sem-cara-de-ia` não estiver instalada (sinais, como evitar, rubrica).
- `references/redesign-captura.md`: roteiro técnico de captura.

## Piso de qualidade (não negociável)

Contraste AA (4,5:1 texto), foco visível, alvo de toque 44 px, mobile primeiro, `prefers-reduced-motion`, imagens com `alt`, uma fonte de verdade para tokens, nada de rolagem lateral.

## Saída

Entrega curta: conceito em 1 frase, referências estudadas, tokens, o que foi preservado e elevado, prints, rubrica com notas, o que não foi testado e o que falta decidir.
