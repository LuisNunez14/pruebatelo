#!/bin/bash
# Deja en dist/<versión>/ los archivos listos para publicar. Uso: tools/preparar.sh draft|oficial
set -e
case "$1" in draft|oficial) ;; *) echo "Uso: $0 draft|oficial"; exit 1;; esac
cd "$(dirname "$0")/.." && mkdir -p dist && rm -rf "dist/$1" && cp -r site "dist/$1"
if [ "$1" = draft ]; then sed -i 's/name="version" content="oficial"/name="version" content="draft"/; s#<title>Pruébatelo</title>#<title>Pruébatelo DRAFT</title>#' "dist/$1/index.html"; fi
echo "dist/$1: $(find "dist/$1" -type f | wc -l) archivos"
