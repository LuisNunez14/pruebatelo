#!/bin/bash
# Captura una página de laboratorio. Uso: tools/s.sh "pruebas/lab.html?m=clothes" nombre [ancho alto]
cd "$(dirname "$0")/.." && mkdir -p -m 777 /tmp/shots
timeout 115 node pruebas/shot.mjs "http://127.0.0.1:8099/$1" "/tmp/shots/$2.png" "${3:-1800}" "${4:-1300}"
