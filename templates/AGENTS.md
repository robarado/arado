# AGENTS.md (modelo)

Copie este arquivo para a raiz do seu projeto como `AGENTS.md` (Codex, opencode, OpenBot) ou `CLAUDE.md` (Claude Code) e troque o que está entre `< >`. Ele é curto de propósito: as regras longas moram nas skills.

## Projeto

- Nome: <nome do projeto>
- Stack: <ex.: Next.js + PostgreSQL>
- Como rodar: `<docker compose up -d>`
- Como testar: `<comando de teste>`
- Modo autônomo: desligado  <!-- ligado: o agente decide o que é técnico e reversível; veja dev-fluxo/references/modo-autonomo.md -->

## Regras base (valem para todo agente)

- Comece todo pedido de software, site, sistema ou marca pela skill `dev-fluxo`.
- Todo trabalho passa pelas 7 etapas: entender, estudar, pensar, imaginar, criar, pente fino, pronto (`padrao-dos-agentes`).
- Código segue as boas práticas da linguagem, sem repetição: `dev-qualidade/references/codigo-limpo.md`. Violação reprova a entrega.
- Docker primeiro: o projeto roda e testa em container.
- Design: estude referências antes de desenhar, mídia primeiro e um momento UAU por seção (`direcao-visual-web-sem-cara-de-ia`).
- Modelo barato por padrão; o caro só com OK do usuário.
- Nada é apagado sem cópia antes.
- Nada de commit, push, deploy ou comando em servidor real sem OK explícito do usuário.
- Segredos só em `.env` (fora do git) ou num cofre. Nunca no código, no chat ou em log.
- Contexto cheio: salve o estado em `.dev/progress.md` e continue numa sessão nova, em vez de compactar.

## Pontos de aprovação

| Ponto | Quando | Quem aprova |
| --- | --- | --- |
| G1 Spec | fim de `dev-ideia-e-spec` | usuário |
| G2 Protótipo | fim de `dev-design` | usuário |
| G3 Qualidade | fim de `dev-qualidade` | automático, com evidência |
| G4 Produção | antes de qualquer comando em servidor | usuário, de forma explícita |
