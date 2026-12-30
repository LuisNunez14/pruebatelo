// Formas 3D disponibles y prendas de ejemplo.
const S = (cat, layer, shape, meas = []) => ({ cat, layer, shape, meas });
/** `meas`: medida del cuerpo con la que se compara; `room`: cm de holgura que ya trae la forma. */
export const SHAPES = {
  tee: S('camisa', 2, { base: 'top', sleeve: 0.3, length: 0.68, neck: 'redondo', ease: 0.017 }, ['chest']),
  long: S('camisa', 2, { base: 'top', sleeve: 1, length: 0.68, neck: 'redondo', ease: 0.016 }, ['chest']),
  shirt: S('camisa', 2, { base: 'top', sleeve: 1, length: 0.78, neck: 'camisa', ease: 0.018, detail: 'botones' }, ['chest']),
  camp: S('camisa', 2, { base: 'top', sleeve: 0.34, length: 0.76, neck: 'camisa', ease: 0.02, detail: 'botones' }, ['chest']),
  polo: S('camisa', 2, { base: 'top', sleeve: 0.32, length: 0.7, neck: 'camisa', ease: 0.016, detail: 'polo' }, ['chest']),
  tank: S('camisa', 2, { base: 'top', sleeve: 0, length: 0.66, neck: 'amplio', ease: 0.012 }, ['chest']),
  sweater: S('camisa', 2, { base: 'top', sleeve: 1, length: 0.66, neck: 'redondo', ease: 0.024, fabric: 'punto' }, ['chest']),
  hoodie: S('camisa', 2, { base: 'top', sleeve: 1, length: 0.74, neck: 'redondo', ease: 0.032, fabric: 'punto', hood: 1, detail: 'canguro' }, ['chest']),
  jeans: S('pantalon', 1, { tpl: 'male_casualsuit02', part: 'bottom', room: 6, gray: 1.9 }, ['waist', 'hips']),
  slacks: S('pantalon', 1, { tpl: 'male_elegantsuit01', part: 'bottom', room: 6, gray: 3.2 }, ['waist', 'hips']),
  jogger: S('pantalon', 1, { base: 'bottom', length: 1, ease: 0.018, leg: 0.75, fabric: 'punto' }, ['waist', 'hips']),
  wide: S('pantalon', 1, { base: 'bottom', length: 1, ease: 0.024, hem: 0.03, leg: 0.98 }, ['waist', 'hips']),
  shorts: S('pantalon', 1, { base: 'bottom', length: 0.34, ease: 0.02, hem: 0.018, leg: 0.95 }, ['waist', 'hips']),
  leggings: S('pantalon', 1, { base: 'bottom', length: 0.98, ease: 0.0055, leg: 0, fabric: 'tecnica' }, ['waist', 'hips']),
  skirt: S('pantalon', 1, { base: 'skirt', length: 0.3, hem: 0.07 }, ['waist', 'hips']),
  dress: S('vestido', 2, { base: 'dress', sleeve: 0.18, length: 0.35, neck: 'v', ease: 0.01, hem: 0.08 }, ['chest', 'waist']),
  jacket: S('chaqueta', 3, { tpl: 'male_casualsuit05', part: 'top', inner: 410, room: 14, gray: 7 }, ['chest']),
  blazer: S('chaqueta', 3, { tpl: 'male_elegantsuit01', part: 'top', room: 10 }, ['chest']),
  zip: S('chaqueta', 3, { base: 'top', sleeve: 1, length: 0.7, neck: 'alto', ease: 0.026, fabric: 'tecnica', detail: 'cierre' }, ['chest']),
  socks: S('medias', 0, { base: 'sock', length: 0.45, fabric: 'punto' }),
  sneakers: S('zapatos', 2, { proxy: 'shoes06' }), trainers: S('zapatos', 2, { proxy: 'shoes05' }), shoes: S('zapatos', 2, { proxy: 'shoes01' }), boots: S('zapatos', 2, { proxy: 'shoes03' }),
  cap: S('gorra', 2, { base: 'cap' }), hat: S('gorra', 2, { proxy: 'fedora01' }), gloves: S('otro', 0, { base: 'glove', fabric: 'punto' }),
  flat: S('otro', 0, null),
};
export const CATS = ['camisa', 'pantalon', 'medias', 'zapatos', 'chaqueta', 'gorra', 'vestido'];
/** Zona del cuerpo donde vive cada tipo. */
export const ZONE = { camisa: 'top', chaqueta: 'top', vestido: 'top', pantalon: 'bottom', medias: 'ankle', zapatos: 'feet', gorra: 'head' };
const E = (id, shape, es, en, color, extra = {}) => ({ id: 'ej-' + id, shape, names: { es, en }, color, origin: 'sample', cat: SHAPES[shape].cat, ...extra });
export const SAMPLES = [
  E('camiseta-blanca', 'tee', 'Camiseta blanca', 'White T-shirt', '#f3f3f0'), E('camisa-azul', 'shirt', 'Camisa celeste', 'Light blue shirt', '#a9c5e6'), E('sudadera', 'hoodie', 'Sudadera gris', 'Gray hoodie', '#6d7580'), E('polo', 'polo', 'Polo verde', 'Green polo', '#1f5a46'),
  E('rayas', 'long', 'Camiseta de rayas', 'Striped T-shirt', '#f1efe8', { color2: '#23304f', detail: 'rayas' }), E('sueter', 'sweater', 'Suéter mostaza', 'Mustard sweater', '#c58a2b'), E('tirantes', 'tank', 'Sin mangas negra', 'Black tank top', '#1d1e22'),
  E('jeans', 'jeans', 'Jeans azules', 'Blue jeans', '#ffffff', { asis: 1 }), E('jeans-negros', 'jeans', 'Jeans negros', 'Black jeans', '#2b2d33'), E('vestir', 'slacks', 'Pantalón de vestir', 'Dress pants', '#ffffff', { asis: 1 }), E('corto', 'shorts', 'Pantalón corto beige', 'Beige shorts', '#b09c78'), E('ancho', 'wide', 'Pantalón ancho', 'Wide pants', '#54584a'), E('falda', 'skirt', 'Falda azul', 'Blue skirt', '#34406a'),
  E('medias-b', 'socks', 'Medias blancas', 'White socks', '#f4f4f4'), E('medias-n', 'socks', 'Medias negras', 'Black socks', '#1c1d20'), E('medias-r', 'socks', 'Medias rojas', 'Red socks', '#b3261e'),
  E('tenis', 'trainers', 'Tenis blancos', 'White sneakers', '#ffffff'), E('tenis-a', 'sneakers', 'Tenis azules', 'Blue sneakers', '#ffffff'), E('cafe', 'shoes', 'Zapatos café', 'Brown shoes', '#ffffff'), E('negros', 'boots', 'Zapatos negros', 'Black shoes', '#ffffff'),
  E('campo', 'jacket', 'Chaqueta de campo', 'Field jacket', '#ffffff', { asis: 1 }), E('cierre', 'zip', 'Chaqueta con cierre', 'Zip jacket', '#1f3358'), E('saco', 'blazer', 'Saco y corbata', 'Suit jacket and tie', '#ffffff', { asis: 1 }),
  E('gorra', 'cap', 'Gorra azul', 'Blue cap', '#1d2f55'), E('sombrero', 'hat', 'Sombrero', 'Fedora', '#ffffff'), E('vestido', 'dress', 'Vestido rojo', 'Red dress', '#a32638'),
];
export const FIRST = { camisa: 'ej-camiseta-blanca', pantalon: 'ej-jeans', medias: 'ej-medias-b', zapatos: 'ej-tenis' };
export const HAIR = ['short02', 'short04', 'short01', 'short03', 'culturalibre_hair_02', 'afro01', 'bob02', 'long01', 'ponytail01'];
export const HAIRC = ['#17130f', '#35241a', '#5c3b22', '#8a5a2e', '#c49a5a', '#a34a22', '#9a9a9a'];
/** [textura base, tinte] de claro a oscuro. */
export const SKINS = [['caucasian', '#ffffff'], ['caucasian', '#f2dccb'], ['caucasian', '#dfbfa4'], ['asian', '#d0a27c'], ['caucasian', '#b88863'], ['african', '#ffffff'], ['african', '#c0a89a'], ['african', '#8c7468']];
