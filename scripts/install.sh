#!/bin/sh
# Instala as skills do Arado na pasta do seu agente.
# Uso:
#   sh scripts/install.sh                       # tudo, em ~/.claude/skills e ~/.agents/skills
#   sh scripts/install.sh --grupo nucleo        # só um grupo (nucleo, design, stack, equipe)
#   sh scripts/install.sh dev-fluxo dev-design  # só as skills citadas
#   sh scripts/install.sh --destino ./.claude/skills   # outra pasta (ex.: só um projeto)
# Skill que já existe no destino é copiada para <destino>/.backup-<data>/ antes de ser trocada.
set -eu
cd "$(dirname "$0")/.."

GRUPOS=scripts/grupos.txt

destinos=""
lista=""
while [ $# -gt 0 ]; do
  case "$1" in
    --destino) destinos="$destinos $2"; shift 2 ;;
    --grupo)
      skills_do_grupo=$(grep "^$2 " "$GRUPOS" | cut -d' ' -f2- || true)
      [ -n "$skills_do_grupo" ] || { echo "Grupo desconhecido: $2 (veja $GRUPOS)"; exit 1; }
      lista="$lista $skills_do_grupo"
      shift 2 ;;
    -h|--help) sed -n '2,9p' "$0"; exit 0 ;;
    *) lista="$lista $1"; shift ;;
  esac
done

[ -n "$destinos" ] || destinos="$HOME/.claude/skills $HOME/.agents/skills"
[ -n "$lista" ] || lista=$(ls skills)

carimbo=$(date +%Y%m%d-%H%M%S)
for destino in $destinos; do
  mkdir -p "$destino"
  for skill in $lista; do
    if [ ! -f "skills/$skill/SKILL.md" ]; then
      echo "Pulei $skill: não existe em skills/"
      continue
    fi
    if [ -d "$destino/$skill" ]; then
      mkdir -p "$destino/.backup-$carimbo"
      cp -r "$destino/$skill" "$destino/.backup-$carimbo/"
      rm -rf "$destino/$skill"
    fi
    cp -r "skills/$skill" "$destino/"
  done
  echo "Instalado em $destino: $(echo $lista | wc -w) skill(s)."
done
