# Site de documentação do Arado

Página estática (HTML, CSS e JS puros) servida por Caddy em Docker. Documenta as skills de `../skills`.

## Comandos (sem `make` no Windows, rode o docker direto)
- Subir para ver: `docker compose up -d --build site` e abrir http://localhost:8080
- Testes: `docker compose run --rm tools node --test "tests/*.test.js"`
- Lint: `docker compose run --rm tools npx --yes @biomejs/biome@2.6.11 ci .`
- Cópias: `docker compose run --rm tools npx --yes jscpd@4` (regras em `.jscpd.json`, teto 0)
- Produção local: `docker build --target prod -t arado-docs:TAG .` e `APP_TAG=TAG docker compose -f compose.yaml -f compose.prod.yaml up -d site`
- Smoke: `sh tests/smoke.sh [URL]`
- No Git Bash, use `MSYS_NO_PATHCONV=1` antes do docker.

## Onde fica cada coisa
- Todo o texto: `site/assets/js/data.js`. Mude o conteúdo só ali.
- Um módulo por seção em `site/assets/js/`; `dom.js` cria elementos (sem innerHTML).
- Estilo: `tokens.css` (cores e espaços), `base.css` (estrutura), `components.css` (um bloco por seção).
- Publicar em subpasta da VPS: `DEPLOY.md`.

## Regras
- CSP estrita: nada de script ou style inline. Estilo dinâmico só via `style.setProperty`.
- Código limpo e sem repetição (`dev-qualidade/references/codigo-limpo.md`). jscpd e Biome reprovam.
- Nada de commit, push ou deploy sem OK explícito do mantenedor (G4).
