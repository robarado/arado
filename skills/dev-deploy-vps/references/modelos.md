# Modelos de deploy (adapte ao projeto)

## compose.yaml
```yaml
services:
  app:
    image: ghcr.io/USUARIO/app:${APP_TAG:?rode ./deploy.sh <tag>}
    restart: unless-stopped
    env_file: .env
    secrets: [db_password]   # a app lê a senha do arquivo, nunca da URL
    expose: ["3000"]
    depends_on:
      db: { condition: service_healthy }
    healthcheck:
      test: ["CMD", "wget", "-qO-", "http://localhost:3000/health"]
      interval: 10s
      timeout: 5s
      retries: 3
      start_period: 20s   # falhas no início não contam; app lento não é revertido à toa
    user: "10001:10001"
    read_only: true
    tmpfs: [/tmp]
    cap_drop: [ALL]
    security_opt: ["no-new-privileges:true"]
    networks: [internal, web]

  db:
    image: postgres:16
    restart: unless-stopped
    environment:
      POSTGRES_PASSWORD_FILE: /run/secrets/db_password
      POSTGRES_DB: app
    secrets: [db_password]
    volumes: [dbdata:/var/lib/postgresql/data]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      retries: 5
    networks: [internal]   # sem ports: banco nunca exposto

  caddy:
    image: caddy:2
    restart: unless-stopped
    ports: ["80:80", "443:443"]
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile:ro
      - caddy_data:/data
      - caddy_config:/config
    networks: [web]

networks:
  internal: { internal: true }
  web: {}
volumes: { dbdata: {}, caddy_data: {}, caddy_config: {} }
secrets:
  db_password: { file: ./secrets/db_password.txt }
```
Se `read_only` quebrar a app, afrouxe só o necessário. Healthcheck: use um binário que exista na imagem (wget, curl ou um script da própria app).

## Caddyfile
```
seudominio.com.br {
  encode zstd gzip
  reverse_proxy app:3000
  header {
    Strict-Transport-Security "max-age=31536000; includeSubDomains"
    X-Content-Type-Options nosniff
    Referrer-Policy strict-origin-when-cross-origin
    X-Frame-Options DENY
    -Server
  }
}
www.seudominio.com.br {
  redir https://seudominio.com.br{uri} permanent
}
```
Adicione CSP depois de testar em modo report-only.

## deploy.sh (no servidor)
```bash
#!/usr/bin/env bash
set -euo pipefail
TAG="${1:?uso: ./deploy.sh <tag>}"
[[ "$TAG" =~ ^[A-Za-z0-9._-]+$ ]] || { echo "Erro: tag inválida (use letras, números, . _ -)"; exit 1; }
IMG="ghcr.io/USUARIO/app"
grep -qE '^APP_TAG=' .env || { echo "Erro: .env sem a linha APP_TAG="; exit 1; }
PREV=$(cat .last_good_tag 2>/dev/null || true)   # última tag que passou no health check
if [ -z "$PREV" ]; then   # sem registro: usa a versão que está no ar agora, se houver
  CID=$(docker compose ps -q --status running app 2>/dev/null || true)
  [ -n "$CID" ] && PREV=$(docker inspect -f '{{.Config.Image}}' "$CID" | sed 's/.*://')
fi
[ -n "$PREV" ] && ! docker image inspect "$IMG:$PREV" >/dev/null 2>&1 && PREV=""   # sem imagem local = sem rollback
[ -z "$PREV" ] && echo "Aviso: primeiro deploy, sem versão anterior para rollback"
set_tag() { sed -i "s/^APP_TAG=.*/APP_TAG=$1/" .env; }
rollback() {
  trap - ERR; set +e
  if [ -n "$PREV" ]; then echo "Falhou, voltando para $PREV"; set_tag "$PREV"
    docker compose up -d app || echo "ATENÇÃO: rollback falhou, verifique manualmente"
  else docker compose stop app || echo "ATENÇÃO: não consegui parar o app, verifique manualmente"
    echo "Falhou no primeiro deploy: app parado (tag $TAG mantida no .env para ver os logs)"; fi
  exit 1
}
set_tag "$TAG"
trap rollback ERR   # qualquer erro daqui em diante restaura o .env e a versão anterior
docker compose up -d db
if [ -n "$PREV" ]; then echo "Backup antes do deploy"; ./backup.sh; fi
docker compose pull app
# docker compose run --rm app <comando-de-migração>   # se o projeto tem migração; troque pelo da stack
docker compose up -d app
for i in $(seq 1 30); do   # até 90 s esperando "healthy"
  if [ "$(docker inspect -f '{{.State.Health.Status}}' "$(docker compose ps -q app)" 2>/dev/null)" = "healthy" ]; then
    trap - ERR; echo "$TAG" > .last_good_tag; echo "OK $TAG"; exit 0
  fi; sleep 3
done
rollback
```

## backup.sh (Postgres + restic para fora da VPS)
```bash
#!/usr/bin/env bash
set -euo pipefail
mkdir -p backups
F="backups/db-$(date +%F-%H%M).dump"; docker compose exec -T db pg_dump -U postgres -Fc app > "$F.tmp" && mv "$F.tmp" "$F"
# se o app grava arquivos (uploads), declare um volume nomeado no compose e inclua o caminho aqui
restic -r "$RESTIC_REPOSITORY" backup backups   # RESTIC_* no ambiente, fora do git
restic -r "$RESTIC_REPOSITORY" forget --keep-daily 7 --keep-weekly 4 --prune
find backups -type f -mtime +3 -delete
```
Agende com `cron` (diário, madrugada), entrando na pasta do projeto antes (`cd /caminho/do/projeto && ./backup.sh`). **Teste a restauração**: `pg_restore` num banco temporário e conte linhas.

## .env.example
```
# APP_TAG é preenchida pelo deploy.sh; deixe a linha, não edite à mão
APP_TAG=
NODE_ENV=production
DB_HOST=db
DB_NAME=app
DB_USER=postgres
# a app monta a conexão lendo a senha deste arquivo
DB_PASSWORD_FILE=/run/secrets/db_password
SESSION_SECRET=troque-gerado-com-openssl-rand-hex-32
```

## CI (GitHub Actions, esboço)
Em push na `main`: instalar, `lint`, `test`, build da imagem com tag do commit, push para GHCR. O deploy no servidor continua manual (`./deploy.sh <tag>`) até o usuário confiar no processo. Segredos do CI só em *Secrets* do GitHub.
