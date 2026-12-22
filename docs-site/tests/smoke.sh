#!/bin/sh
# Smoke test do container no ar: saúde, página, cabeçalhos de segurança e 404.
# Uso: sh tests/smoke.sh [URL]   (padrão http://localhost:8080)
set -eu

BASE_URL="${1:-http://localhost:8080}"
failures=0

check() {
  label="$1"
  shift
  if "$@" >/dev/null 2>&1; then
    echo "ok    $label"
  else
    echo "FALHA $label"
    failures=$((failures + 1))
  fi
}

status_of() { curl -s -o /dev/null -w '%{http_code}' "$BASE_URL$1"; }
headers_of() { curl -fsI "$BASE_URL/"; }

check "/health responde ok" sh -c "curl -fs '$BASE_URL/health' | grep -qx ok"
check "/ responde 200" test "$(status_of /)" = 200
check "página traz o título" sh -c "curl -fs '$BASE_URL/' | grep -q '<title>Arado'"
check "rota inexistente responde 404" test "$(status_of /nao-existe)" = 404

HEADERS="$(headers_of)"
for header in \
  "content-security-policy: default-src 'self'" \
  "x-content-type-options: nosniff" \
  "x-frame-options: DENY" \
  "referrer-policy:" \
  "permissions-policy:" \
  "cross-origin-opener-policy:"; do
  check "cabeçalho $header" sh -c "printf '%s' \"\$1\" | grep -qi \"\$2\"" _ "$HEADERS" "$header"
done
check "sem cabeçalho Server" sh -c "! printf '%s' \"\$1\" | grep -qi '^server:'" _ "$HEADERS"
check "CSP sem unsafe-inline" sh -c "! printf '%s' \"\$1\" | grep -qi 'unsafe-inline'" _ "$HEADERS"

if [ "$failures" -gt 0 ]; then
  echo "$failures checagem(ns) falharam"
  exit 1
fi
echo "Todas as checagens passaram"
