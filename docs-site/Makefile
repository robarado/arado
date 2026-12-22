TOOLS = docker compose run --rm tools
BIOME = npx --yes @biomejs/biome@2.6.11
# Regras do detector de cópias em .jscpd.json. maxLines alto: o padrão (1000) pula arquivos grandes em silêncio.
JSCPD = npx --yes jscpd@4

.PHONY: up down logs test lint format smoke prod

up:     ; docker compose up -d --build site
down:   ; docker compose down
logs:   ; docker compose logs -f --tail=100 site
test:   ; $(TOOLS) node --test "tests/*.test.js"
lint:   ; $(TOOLS) sh -c '$(BIOME) ci . && $(JSCPD)'
format: ; $(TOOLS) $(BIOME) format --write .
smoke:  ; sh tests/smoke.sh
prod:   ; docker compose -f compose.yaml -f compose.prod.yaml up -d site
