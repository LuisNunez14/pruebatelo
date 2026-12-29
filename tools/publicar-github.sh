#!/bin/bash
# Pone una versión en gh-pages, de donde la toma GitHub Pages: oficial en la raíz, draft en draft/.
# Uso: tools/publicar-github.sh oficial|draft (desde la rama del mismo nombre). No toca la otra versión.
set -e
cd "$(dirname "$0")/.."; v="$1"
case "$v" in draft|oficial) ;; *) echo "Uso: $0 draft|oficial"; exit 1;; esac
[ "$(git branch --show-current)" = "$v" ] || { echo "Cambia primero a la rama $v"; exit 1; }
[ -z "$(git status --porcelain)" ] || { echo "Hay cambios sin guardar"; exit 1; }
tools/preparar.sh "$v"
t=$(mktemp -d); trap 'git worktree remove --force "$t/w"; rm -rf "$t"' EXIT
git fetch -q origin; git worktree add -q -B gh-pages "$t/w" origin/gh-pages
if [ "$v" = draft ]; then rm -rf "$t/w/draft"; mkdir "$t/w/draft"; cp -r dist/draft/. "$t/w/draft/"
else find "$t/w" -mindepth 1 -maxdepth 1 ! -name .git ! -name draft -exec rm -rf {} +; cp -r dist/oficial/. "$t/w/"; touch "$t/w/.nojekyll"; fi
git -C "$t/w" add -A
git -C "$t/w" diff --cached --quiet || git -C "$t/w" commit -qm "Versión $v $(git rev-parse --short HEAD)"
git push -u origin gh-pages
