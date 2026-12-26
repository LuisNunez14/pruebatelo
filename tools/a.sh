#!/bin/bash
# Abre la app en Chrome, corre una prueba y muestra errores y peticiones externas.
# Uso: tools/a.sh pruebas/t8.mjs [ancho alto]   (antes: npx http-server -p 8099 -a 127.0.0.1 -c-1 .)
cd "$(dirname "$0")/.." && mkdir -p -m 777 /tmp/shots && f=$(realpath "$1") && shift
exec timeout 115 node pruebas/app.mjs "$f" "$@"
