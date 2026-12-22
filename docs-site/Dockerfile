# syntax=docker/dockerfile:1

# Testes das regras puras (classificador, geometria do mapa, integridade dos dados).
FROM node:22-alpine AS test
WORKDIR /app
COPY package.json ./
COPY site ./site
COPY tests ./tests
USER node
CMD ["node", "--test", "tests/*.test.js"]

# Produção: só o site estático servido pelo Caddy, sem ferramentas de build.
FROM caddy:2.11-alpine AS prod
# O binário vem com capacidade de porta baixa; sem ela roda como não-root com cap_drop ALL.
RUN setcap -r /usr/bin/caddy \
  && addgroup -S web \
  && adduser -S -G web -H web
ENV XDG_DATA_HOME=/tmp/caddy/data \
  XDG_CONFIG_HOME=/tmp/caddy/config
COPY Caddyfile /etc/caddy/Caddyfile
COPY --chown=web:web site /srv
USER web
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD wget -qO- http://127.0.0.1:8080/health || exit 1
CMD ["caddy", "run", "--config", "/etc/caddy/Caddyfile", "--adapter", "caddyfile"]
