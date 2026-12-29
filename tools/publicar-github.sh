#!/bin/bash
# Pone la versión de la rama oficial en gh-pages, de donde la toma GitHub Pages.
set -e
cd "$(dirname "$0")/.."
[ "$(git branch --show-current)" = oficial ] || { echo "Cambia primero a la rama oficial"; exit 1; }
[ -z "$(git status --porcelain)" ] || { echo "Hay cambios sin guardar"; exit 1; }
tools/preparar.sh oficial && touch dist/oficial/.nojekyll
t=$(mktemp -d); trap 'git worktree remove --force "$t/w"; rm -rf "$t"' EXIT
git fetch -q origin
if git show-ref -q refs/remotes/origin/gh-pages; then git worktree add -q -B gh-pages "$t/w" origin/gh-pages
else git worktree add -q --detach "$t/w" && git -C "$t/w" checkout -q --orphan gh-pages; fi
git -C "$t/w" rm -rfq . ; cp -r dist/oficial/. "$t/w/"; git -C "$t/w" add -A
git -C "$t/w" diff --cached --quiet || git -C "$t/w" commit -qm "Versión oficial $(git rev-parse --short HEAD)"
git push -u origin gh-pages
