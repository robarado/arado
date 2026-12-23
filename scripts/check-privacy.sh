#!/bin/sh
# Barra dados pessoais e segredos antes de publicar: e-mails, caminhos de usuário,
# IPs de rede local, IDs internos de agente e formatos comuns de token.
# Uso: sh scripts/check-privacy.sh
# Lista pessoal opcional: scripts/privacy-denylist.local.txt (um termo por linha,
# fica fora do git). Ponha ali nomes de clientes, projetos e pessoas que nunca
# podem aparecer no repositório.
set -eu
cd "$(dirname "$0")/.."

PATTERNS='[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+\.[A-Za-z]{2,}'
PATTERNS="$PATTERNS"'|[A-Za-z]:[\\/]Users[\\/]|/home/[a-z][a-z0-9_-]*/|/Users/[A-Za-z]'
PATTERNS="$PATTERNS"'|\b(192\.168|10\.[0-9]+|172\.(1[6-9]|2[0-9]|3[01]))\.[0-9]+\.[0-9]+\b'
PATTERNS="$PATTERNS"'|gh[pousr]_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9_-]{20,}|AKIA[0-9A-Z]{16}|xox[abp]-[A-Za-z0-9-]{10,}'
PATTERNS="$PATTERNS"'|-----BEGIN [A-Z ]*PRIVATE KEY-----'
PATTERNS="$PATTERNS"'|(agent|local-skill)-[0-9a-f]{8}-[0-9a-f]{4}-'

EXCLUDES='--exclude-dir=.git --exclude-dir=node_modules --exclude-dir=fonts --exclude=check-privacy.sh --exclude=privacy-denylist.local.txt'
falhou=0

# shellcheck disable=SC2086
grep -rInE "$PATTERNS" . $EXCLUDES && falhou=1

LOCAL=scripts/privacy-denylist.local.txt
if [ -f "$LOCAL" ]; then
  termos=$(mktemp)
  grep -v '^[[:space:]]*#' "$LOCAL" | sed '/^[[:space:]]*$/d' > "$termos"
  # shellcheck disable=SC2086
  [ -s "$termos" ] && grep -rIinF -f "$termos" . $EXCLUDES && falhou=1
  rm -f "$termos"
fi

if [ "$falhou" -eq 1 ]; then
  echo "FALHA: possível dado pessoal ou segredo nas linhas acima."
  exit 1
fi
echo "Privacidade ok: nenhum dado pessoal ou segredo encontrado."
