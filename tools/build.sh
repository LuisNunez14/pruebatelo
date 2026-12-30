#!/bin/bash
# Necesita humanforge clonado en ../abdulrehman043/humanforge
set -e; cd "$(dirname "$0")/.." && NODE_PATH=node_modules npx esbuild tools/entry.ts --bundle --format=esm --external:three --outfile=site/lib/humanforge.js --log-level=error
# amplía el rango de peso (el original termina cerca de IMC 25); weightExtra es la versión suavizada que crea garments.js
sed -i 's/  split(c.weight, "weightUp", "weightDown");/  if (c.weight > 1) for (const [k, amt] of [["F", 1 - g], ["M", g]]) { w["macro\/weightUp" + k] = amt; w["macro\/weightExtra" + k] = (2 * c.weight - 2) * amt; } else split(c.weight, "weightUp", "weightDown");/' site/lib/humanforge.js; grep -c 'c.weight > 1' site/lib/humanforge.js
# largo y grosor de cada parte del cuerpo (site/shape.js)
python3 - <<'P'
p='site/lib/humanforge.js';s=open(p).read();i=s.index('function evaluateShape(');j=s.index('  return out;\n}',i);open(p,'w').write(s[:j]+'  if (c.mold) pkg.mold?.(out, c.mold);\n'+s[j:])
P
