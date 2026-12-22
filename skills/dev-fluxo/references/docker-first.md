# Docker-first: todo projeto novo nasce rodando em container

Regra: o primeiro commit do projeto já sobe com `docker compose up`. App, banco, testes e lint rodam em container. A mesma imagem vai do notebook para a VPS.

## Pré-requisito (checar antes de tudo)

```bash
docker info --format '{{.ServerVersion}}'
```
Se der erro de pipe/daemon: o Docker Desktop está parado. Tente iniciar (`Start-Process "C:\Program Files\Docker\Docker\Docker Desktop.exe"` no Windows) e espere até `docker info` responder (até ~90 s). Se não subir, avise o usuário em uma frase e **não** finja que testou em container.

## Arquivos mínimos do projeto

| Arquivo | Para quê |
|---|---|
| `Dockerfile` | multi-stage: `deps` → `dev` → `build` → `prod`; usuário não-root; sem segredo |
| `compose.yaml` | base comum (serviços, rede interna, healthchecks, volumes nomeados) |
| `compose.override.yaml` | dev: bind mount do código, hot reload, portas em `127.0.0.1` (carrega sozinho) |
| `compose.prod.yaml` | prod: imagem pronta, `restart: unless-stopped`, sem bind mount, sem portas do banco |
| `.dockerignore` | `.git`, `node_modules`, `.env`, `.dev`, logs |
| `.env.example` | todas as variáveis, sem valor real; `.env` fica no `.gitignore` |
| `Makefile` | atalhos únicos para qualquer agente ou pessoa |

## Makefile padrão

```make
up:      ; docker compose up -d --build
down:    ; docker compose down
logs:    ; docker compose logs -f --tail=100
test:    ; docker compose run --rm app <comando-de-teste>
lint:    ; docker compose run --rm app <comando-de-lint>
shell:   ; docker compose exec app sh
prod:    ; docker compose -f compose.yaml -f compose.prod.yaml up -d --build
```
Troque `<comando-...>` pelo da stack (ex.: `npm test`, `pytest -q`). `lint` = linter + formato + duplicação (ver `dev-qualidade/references/codigo-limpo.md`). Esses alvos vão para o `AGENTS.md`, para o agente nunca adivinhar.

## Esqueleto do Dockerfile (Node; adapte à stack)

```dockerfile
FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM deps AS dev
COPY . .
CMD ["npm","run","dev"]

FROM deps AS build
COPY . .
RUN npm run build

FROM node:22-alpine AS prod
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/dist ./dist
COPY --from=deps /app/node_modules ./node_modules
USER node
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:3000/health || exit 1
CMD ["node","dist/server.js"]
```
Fixe versões de imagem (nunca `latest`). Python: `python:3.12-slim`, `USER app`, `uvicorn`. Site estático: build em Node, servir com `caddy:2-alpine` ou `nginx:alpine`.

## Esqueleto do compose.yaml

```yaml
services:
  app:
    build: { context: ., target: prod }
    env_file: .env
    depends_on: { db: { condition: service_healthy } }
    networks: [interna, web]
  db:
    image: postgres:16-alpine
    env_file: .env
    volumes: [dados:/var/lib/postgresql/data]
    healthcheck:
      test: ["CMD-SHELL","pg_isready -U $${POSTGRES_USER}"]
      interval: 10s
    networks: [interna]
networks:
  interna: { internal: true }
  web: {}
volumes: { dados: {} }
```
No `compose.override.yaml`: `build.target: dev`, `volumes: [".:/app"]`, `ports: ["127.0.0.1:3000:3000"]`.

## Regras

- Banco e cache nunca publicam porta no prod; no dev só em `127.0.0.1`.
- Teste de verdade roda em container: `make test`, com banco descartável (volume efêmero).
- Validar os arquivos: `docker compose config -q` (sintaxe) e `docker compose build` + `docker compose up -d` + `curl /health` (funciona).
- Imagem final: sem ferramentas de build, sem `.git`, sem segredos (`docker history` limpo), scan com `docker scout quickview` ou `trivy image` se instalado.
- Projeto existente sem Docker: não force. Sugira como tarefa separada e só faça se o usuário pedir.
- Windows: monte código em caminho do WSL ou do disco local; em bind mount lento, use volume nomeado para `node_modules`.
