---
name: dev-qualidade
description: Porta de qualidade antes de entregar ou publicar - testes unitários e de integração, revisão de código independente, QA funcional e visual e checagem de segurança (OWASP, segredos, autorização, dependências) com evidência. Use ao terminar uma tarefa ou feature, quando pedirem "revisa", "testa", "tá seguro?", "pode publicar?", e antes de qualquer deploy. Tem modo rápido (mudança pequena) e completo (release).
---

# dev-qualidade

Qualidade com evidência: cada item "ok" cita o comando ou a tela que o provou. Sem prova, vira "não verificado".

## Modo rápido (bug, ajuste, mudança pequena)

1. `git diff`: só o que devia mudar? Nada de debug, segredo ou arquivo gerado.
2. Testes relacionados + suíte completa + lint + tipos, em container quando houver `compose.yaml` (`make test`, `make lint`). Leia as saídas.
3. Checklist de `references/codigo-limpo.md` no diff.
4. Autorização e validação de entrada nos pontos tocados.
5. Se UI: abra no navegador, desktop e mobile.

## Modo completo (feature grande, release, antes do deploy)

Rode na ordem e registre em `.dev/qualidade.md` (modelo em `references/checklists.md`):

1. **Testes**: unitários para regra de negócio (casos normais, limites, erro), integração para API e banco com dados descartáveis, e ao menos 1 teste ponta a ponta por jornada principal. Cobertura é pista, não meta. Cada cenário de `spec.md` deve ter teste; só então marque `passes:true` em `features.json`.
2. **Revisão de código independente**: um subagente (ou sessão limpa) revisa o diff contra a spec e a tarefa, sem ver o raciocínio de quem implementou. Pede: correção, escopo, regressão, a checklist de `references/codigo-limpo.md`, testes que realmente falhariam sem a correção. Severidade: bloqueia / corrigir / sugestão.
3. **Segurança**: use `seguranca-stack` se instalada; sem ela, a checklist OWASP de `references/checklists.md` basta. Rode scanners disponíveis e leia o resultado: `npm audit` ou `pip-audit`, `gitleaks` ou `git grep` por chaves, `semgrep` se instalado. Scanner sem leitura humana não conta.
4. **QA funcional e visual**: percorra cada jornada como usuário, inclusive erros e estados vazios. Larguras 390, 768, 1024 e 1440. Quando for site, use `verificacao-responsiva-de-sites-estaticos` e `auditoria-de-qa-web-responsivo` se instaladas; sem elas, a lista "QA funcional" de `references/checklists.md` basta. Acessibilidade: teclado, foco, contraste, `alt`, rótulos.
5. **Desempenho básico**: tamanho de imagens, bundle, consultas N+1, tempo de resposta das rotas principais.
6. **Prontidão para deploy**: `docker compose config -q`, build da imagem de prod, subir, `/health` 200, imagem sem segredo (`docker history`), usuário não-root, scan de imagem (`docker scout`/`trivy`) se existir; variáveis de ambiente documentadas, migrações testadas, health check, logs sem dado pessoal, backup e rollback definidos.

## Etapas desta skill

Esta skill é o pente fino do projeto inteiro, e ela mesma segue o método em 7 etapas do `dev-fluxo` (`references/metodo-em-etapas.md` dele):

| Etapa | Nesta skill | Porta |
| --- | --- | --- |
| 1. Entender | O que mudou (`git diff --stat`), qual o risco (dado, dinheiro, acesso, produção) e qual modo usar | modo escolhido com motivo |
| 2. Estudar | `spec.md`, critérios de aceite, `features.json` e testes que já existem | lista do que precisa de prova |
| 3. Pensar | Plano de teste por risco: onde dói mais se quebrar recebe mais teste | plano curto em `.dev/qualidade.md` |
| 4. Imaginar | Pré-mortem: "isto quebrou em produção, como?" e "como alguém abusaria disto?". Liste casos de borda, entradas hostis e estados esquecidos (vazio, erro, lento, sem permissão) | lista de casos que viram teste |
| 5. Criar | Os passos do modo rápido ou completo acima | cada item rodado, saída lida |
| 6. Pente fino | Revisão independente (passo 2 do modo completo) e uma última passada: cada "ok" tem comando ou print? Algo ficou "não verificado" sem estar escrito? | nenhum ok sem prova |
| 7. Pronto | Resultado G3 abaixo | resultado com evidência |

## Resultado (G3)

- **APROVADO**: tudo com prova, nenhum bloqueio aberto.
- **APROVADO COM RESSALVA**: lista do que não foi verificado e o risco.
- **REPROVADO**: bloqueios com arquivo, linha e correção sugerida. Volte à construção, depois repita só o que mudou.

Máximo 3 ciclos de correção por item; depois pare e informe o usuário.

## Regras

- Não corrija durante a revisão independente; reporte. Quem implementa corrige.
- Não afirme conformidade (WCAG, LGPD) por scanner ou checklist; diga o que foi testado.
- Dados reais nunca em teste. Segredo encontrado: avise, não repita o valor, oriente a rotacionar.
- Não aprove visual por build verde.
- Gerente ou orquestrador não roda a bateria: pede a evidência a quem implementou ou ao QA e confere contra esta lista.
