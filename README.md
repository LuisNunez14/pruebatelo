# Pruébatelo / TryItOn

Probador virtual: un cuerpo 3D con tus medidas y tu cara, al que le cambias la ropa deslizando.
Las fotos y medidas se guardan solo en el navegador (IndexedDB). La app no envía nada a otros sitios.

## Versiones

| Rama | Para qué |
| --- | --- |
| `oficial` | La versión estable. Solo cambia cuando Luis aprueba lo que hay en `draft`. |
| `draft` | Los cambios nuevos se prueban aquí primero. La página muestra la etiqueta DRAFT. |

La rama `gh-pages` contiene la versión oficial lista para GitHub Pages: https://luisnunez14.github.io/pruebatelo/
La carpeta `draft/` de esa rama es la versión DRAFT: https://luisnunez14.github.io/pruebatelo/draft/
Se actualiza con `tools/publicar-github.sh oficial|draft`, cada una sin tocar la otra.

Cada página guarda sus propios datos en el navegador. Para pasar datos de una a otra: **Yo**, descargar copia, y abrirla en la otra.

## Carpetas

- `site/`: la app completa, sin paso de compilación.
- `tools/preparar.sh draft|oficial`: deja en `dist/` los archivos para publicar.
- `tools/build.sh`: regenera `site/lib/humanforge.js`.
- `pruebas/`: pruebas en Chrome (se corren con `tools/a.sh`, necesitan Playwright). Las páginas de laboratorio usan los modelos originales de humanforge en `human/`.

Nunca subas aquí fotos de personas, medidas ni copias descargadas de la app.
Licencias de terceros: `site/notices.txt`.
