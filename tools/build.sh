#!/bin/bash
# Necesita humanforge clonado en ../abdulrehman043/humanforge
set -e; cd "$(dirname "$0")/.." && NODE_PATH=node_modules npx esbuild tools/entry.ts --bundle --format=esm --external:three --outfile=site/lib/humanforge.js --log-level=error
# amplía el rango de peso (el original termina cerca de IMC 25)
sed -i 's/  split(c.weight, "weightUp", "weightDown");/  if (c.weight > 1) { w["macro\/weightUpF"] = (2 * c.weight - 1) * (1 - g); w["macro\/weightUpM"] = (2 * c.weight - 1) * g; } else split(c.weight, "weightUp", "weightDown");/' site/lib/humanforge.js; grep -c 'c.weight > 1' site/lib/humanforge.js
