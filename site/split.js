// De una foto de una persona a prendas separadas. Todo ocurre en el navegador: la foto no se envía.
let net = null, tf = null;
const LONG = 512, IN = 449;
export async function ready(onStep) {
  if (net) return net;
  onStep?.('load');
  const m = await import('./lib/bodypix.js'); tf = m.tf;
  await tf.setBackend('webgl').catch(() => false); await tf.ready(); if (tf.getBackend() !== 'webgl') { await tf.setBackend('cpu'); await tf.ready(); }
  const io = { load: async () => {
    const get = async (n) => { const r = await fetch(new URL('./seg/' + n, import.meta.url)); if (!r.ok) throw new Error('modelo ' + n); return r.json(); };
    const [j, ...w] = await Promise.all([get('model.json'), get('w0.json'), get('w1.json'), get('w2.json')]), parts = w.map((s) => atob(s)), n = parts.reduce((a, s) => a + s.length, 0), u = new Uint8Array(n); let o = 0;
    for (const s of parts) for (let i = 0; i < s.length; i++) u[o++] = s.charCodeAt(i);
    return { modelTopology: j.modelTopology, weightSpecs: j.weightsManifest.flatMap((g) => g.weights), weightData: u.buffer, format: j.format };
  } };
  net = await m.load({ architecture: 'MobileNetV1', multiplier: 1, quantBytes: 2, outputStride: 16, modelUrl: io });
  return net;
}

// ------------------------------------------------------------------ color
const lin = Float32Array.from({ length: 256 }, (_, i) => { const v = i / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
const F = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
export function lab(r, g, b) { const R = lin[Math.round(r)], G = lin[Math.round(g)], B = lin[Math.round(b)], x = F((0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.95047), y = F(0.2126 * R + 0.7152 * G + 0.0722 * B), z = F((0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.08883); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; }
const dist = (a, b, k = 0.55) => Math.hypot((a[0] - b[0]) * k, a[1] - b[1], a[2] - b[2]);
const mid = (l, q = 0.5) => (l.length ? l.slice().sort((a, b) => a - b)[Math.min(l.length - 1, Math.floor(l.length * q))] : 0);
/** Nombre del color: [es masculino, es femenino, en]. */
const NAMES = {
  negro: ['negro', 'negra', 'black'], blanco: ['blanco', 'blanca', 'white'], gris: ['gris', 'gris', 'gray'], grisO: ['gris oscuro', 'gris oscuro', 'dark gray'], crema: ['crema', 'crema', 'cream'], beige: ['beige', 'beige', 'beige'], cafe: ['café', 'café', 'brown'],
  oliva: ['verde oliva', 'verde oliva', 'olive green'], verde: ['verde', 'verde', 'green'], verdeO: ['verde oscuro', 'verde oscuro', 'dark green'], azul: ['azul', 'azul', 'blue'], marino: ['azul marino', 'azul marino', 'navy blue'], celeste: ['celeste', 'celeste', 'light blue'], turquesa: ['turquesa', 'turquesa', 'teal'],
  morado: ['morado', 'morada', 'purple'], rosa: ['rosado', 'rosada', 'pink'], rojo: ['rojo', 'roja', 'red'], vino: ['vino', 'vino', 'burgundy'], naranja: ['naranja', 'naranja', 'orange'], amarillo: ['amarillo', 'amarilla', 'yellow'], mostaza: ['mostaza', 'mostaza', 'mustard'],
};
export function colorKey(L, a, b) {
  const c = Math.hypot(a, b), h = (Math.atan2(b, a) * 180 / Math.PI + 360) % 360;
  if (L < 17 && c < 11) return 'negro'; if (L < 24 && c < 5) return 'negro';
  if (c < 7 || (c < 10 && L > 30 && L < 80 && (h > 290 || h < 40)) || (L < 30 && c < 8)) return L > 82 ? 'blanco' : L > 38 ? 'gris' : 'grisO';
  if (L > 86 && c < 14) return h > 50 && h < 115 ? 'crema' : 'blanco';
  if (h >= 325 || h < 18) return L > 58 ? 'rosa' : L < 33 ? 'vino' : c < 22 ? 'rosa' : 'rojo';
  if (h < 45) return L < 27 ? 'vino' : c > 42 ? (h > 38 && L > 55 ? 'naranja' : 'rojo') : L > 66 ? 'rosa' : 'cafe';
  if (h < 72) return c > 50 && L > 50 ? 'naranja' : L > 62 ? 'beige' : 'cafe';
  if (h < 92) return c > 45 ? (L > 72 ? 'amarillo' : 'mostaza') : L > 60 ? 'beige' : h < 82 ? 'cafe' : 'oliva';
  if (h < 125) return c > 45 && L > 72 ? 'amarillo' : L > 72 && c < 20 ? 'crema' : 'oliva';
  if (h < 175) return L < 32 ? 'verdeO' : 'verde';
  if (h < 225) return 'turquesa';
  if (h < 300 || (h < 313 && c > 38)) return L < 27 ? 'marino' : L > 66 ? 'celeste' : 'azul';
  return c < 14 && L < 40 ? 'grisO' : L > 70 ? 'rosa' : 'morado';
}
/** Sustantivo en español, género (0 m, 1 f), plural, y sustantivo en inglés. */
const NOUN = { camp: ['Camisa manga corta', 1, 0, 'short-sleeve shirt'], tee: ['Camiseta', 1, 0, 'T-shirt'], long: ['Camiseta manga larga', 1, 0, 'long-sleeve T-shirt'], tank: ['Camiseta sin mangas', 1, 0, 'tank top'], shirt: ['Camisa', 1, 0, 'shirt'], polo: ['Polo', 0, 0, 'polo'], sweater: ['Suéter', 0, 0, 'sweater'], hoodie: ['Sudadera', 1, 0, 'hoodie'], jacket: ['Chaqueta', 1, 0, 'jacket'], zip: ['Chaqueta', 1, 0, 'zip jacket'], blazer: ['Saco', 0, 0, 'blazer'], jeans: ['Jeans', 0, 1, 'jeans'], slacks: ['Pantalón', 0, 0, 'pants'], jogger: ['Pantalón deportivo', 0, 0, 'sweatpants'], wide: ['Pantalón ancho', 0, 0, 'wide pants'], leggings: ['Leggings', 0, 1, 'leggings'], shorts: ['Pantalón corto', 0, 0, 'shorts'], skirt: ['Falda', 1, 0, 'skirt'], dress: ['Vestido', 0, 0, 'dress'], trainers: ['Tenis', 0, 1, 'sneakers'], sneakers: ['Tenis', 0, 1, 'sneakers'], shoes: ['Zapatos', 0, 1, 'shoes'], boots: ['Zapatos', 0, 1, 'shoes'], socks: ['Medias', 1, 1, 'socks'], cap: ['Gorra', 1, 0, 'cap'], coat: ['Abrigo', 0, 0, 'coat'], hat: ['Sombrero', 0, 0, 'hat'], gloves: ['Guantes', 0, 1, 'gloves'] };
const plural = (w) => { const [f, ...r] = w.split(' '); if (r.length) return w; return [/[aeiou]$/.test(f) && !/^(vino|crema|mostaza|turquesa|café)$/.test(f) ? f + 's' : f === 'gris' ? 'grises' : f === 'azul' ? 'azules' : f, ...r].join(' '); };
/** Descripción corta de una prenda, también sirve para buscarla en tiendas. */
export function describe(shape, hex, lang, pattern, noun) {
  const n = NOUN[noun ?? shape]; if (!n) return ''; const c = NAMES[colorKey(...lab(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))))];
  if (lang === 'en') { const s = `${c[2]} ${pattern ? 'patterned ' : ''}${n[3]}`; return s[0].toUpperCase() + s.slice(1); }
  const w = n[2] ? plural(c[n[1]]) : c[n[1]]; return `${n[0]} ${w}${pattern ? (n[2] ? ' estampados' : n[1] ? ' estampada' : ' estampado') : ''}`;
}

// ------------------------------------------------------------------ persona
export const cut = (c, x, y, w, h, W, H) => { const o = document.createElement('canvas'); o.width = W; o.height = H; const q = o.getContext('2d', { willReadFrequently: true }); q.imageSmoothingQuality = 'high'; q.drawImage(c, x, y, w, h, 0, 0, W, H); return o; };
export const look = async (n, c, size = IN) => {
  const o = { internalResolution: Math.min(2, size / Math.max(c.width, c.height)), segmentationThreshold: 0.5, maxDetections: 8, scoreThreshold: 0.25, nmsRadius: 20, refineSteps: 8, minKeypointScore: 0.3 }, all = await n.segmentMultiPersonParts(c, o);
  // en un grupo, la persona que ocupa más espacio
  const mine = all.map((r) => [r, r.data.reduce((s, v) => s + (v >= 0), 0)]).sort((a, b) => b[1] - a[1])[0]; if (mine && all.length > 1) return { part: mine[0].data, poses: [mine[0].pose] };
  const r = await n.segmentPersonParts(c, o); return { part: r.data, poses: r.allPoses ?? [] };
};
/** Deja solo la persona más grande. */
export function biggest(part, w, h) {
  const id = new Int32Array(w * h), box = []; let best = 0;
  for (let i = 0; i < w * h; i++) { if (part[i] < 0 || id[i]) continue; const k = box.length + 1, st = [i], b = { n: 0, x0: w, x1: 0, y0: h, y1: 0 }; id[i] = k; box.push(b);
    while (st.length) { const j = st.pop(), x = j % w, y = (j / w) | 0; b.n++; b.x0 = Math.min(b.x0, x); b.x1 = Math.max(b.x1, x); b.y0 = Math.min(b.y0, y); b.y1 = Math.max(b.y1, y); for (const [a, ok] of [[j - 1, x > 0], [j + 1, x < w - 1], [j - w, y > 0], [j + w, y < h - 1]]) if (ok && part[a] >= 0 && !id[a]) { id[a] = k; st.push(a); } } }
  box.forEach((b, i) => { if (!best || b.n > box[best - 1].n) best = i + 1; });
  if (!best) return null; const B = box[best - 1];
  // pedazos cercanos dentro de la misma columna (un pie separado por el pantalón) también son suyos
  const mine = new Set([best]); box.forEach((b, i) => { const m = (b.x0 + b.x1) / 2, g = Math.max(b.y0 - B.y1, B.y0 - b.y1); if (b.n > 20 && b.n < B.n * 0.3 && m > B.x0 - 4 && m < B.x1 + 4 && g < (B.y1 - B.y0) * 0.12) mine.add(i + 1); });
  const o = { x0: w, x1: 0, y0: h, y1: 0, n: 0, keep: new Uint8Array(w * h) };
  for (let i = 0; i < w * h; i++) if (mine.has(id[i])) { o.keep[i] = 1; o.n++; const x = i % w, y = (i / w) | 0; o.x0 = Math.min(o.x0, x); o.x1 = Math.max(o.x1, x); o.y0 = Math.min(o.y0, y); o.y1 = Math.max(o.y1, y); }
  return o;
}

// ------------------------------------------------------------------ prendas
const BG = 0, SKIN = 1, TOP = 2, JACKET = 3, PANTS = 4, SHOES = 5, NL = 6;
/** Devuelve null si no hay una persona vestida; si no, una lista de prendas. */
export async function split(photo, onStep) {
  const V = await import('./vision.js').catch(() => null);
  const n = await ready(onStep); onStep?.('look');
  const k0 = Math.min(1, LONG / Math.max(photo.width, photo.height)), first = cut(photo, 0, 0, photo.width, photo.height, Math.round(photo.width * k0), Math.round(photo.height * k0));
  const A = await look(n, first), p = biggest(A.part, first.width, first.height);
  if (!p || p.n < first.width * first.height * 0.025) return null;
  // segunda mirada, de cerca
  const mx = (p.x1 - p.x0) * 0.12 + 6, my = (p.y1 - p.y0) * 0.05 + 6, X = Math.max(0, (p.x0 - mx) / k0), Y = Math.max(0, (p.y0 - my) / k0), Wd = Math.min(photo.width - X, (p.x1 - p.x0 + 2 * mx) / k0), Ht = Math.min(photo.height - Y, (p.y1 - p.y0 + 2 * my) / k0), k = LONG / Math.max(Wd, Ht);
  const c = cut(photo, X, Y, Wd, Ht, Math.max(8, Math.round(Wd * k)), Math.max(8, Math.round(Ht * k))), B = await look(n, c), w = c.width, h = c.height, me = biggest(B.part, w, h); if (!me) return null;
  onStep?.('cut'); await new Promise((r) => setTimeout(r, 30));
  // MediaPipe dice con más precisión qué es ropa, piel, pelo o fondo; si no carga, se sigue solo con el detector del cuerpo
  const Z = V ? await V.regions(c, onStep).catch((e) => { console.warn('zonas', e.message); return null; }) : null, light = Z ? (await import('./traits.js')).lightOf(c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data, Z, w * h) : [1, 1, 1];
  const part = B.part, N = w * h, rgb = c.getContext('2d').getImageData(0, 0, w, h).data, L = new Float32Array(N * 3); for (let i = 0; i < N; i++) { const q = lab(rgb[i * 4], rgb[i * 4 + 1], rgb[i * 4 + 2]); L.set(q, i * 3); if (!me.keep[i]) part[i] = -1; }
  const at = (i) => [L[i * 3], L[i * 3 + 1], L[i * 3 + 2]], pose = B.poses.slice().sort((a, b) => b.score - a.score)[0], kp = {}; pose?.keypoints.forEach((q) => { if (q.score > 0.3) kp[q.part] = q.position; });
  if (Z) for (let i = 0; i < N; i++) if (part[i] >= 0 && part[i] < 22 && Z[0].d[i] > 0.6) part[i] = -1; else if (part[i] < 0 && Z[4].d[i] > 0.6 && me.keep[i] === 0) { // lo que el primer detector dejó fuera, pegado a la ropa
      const x = i % w; for (let d = 1; d < 9; d++) { const j = x >= d && part[i - d] >= 2 ? i - d : i >= d * w && part[i - d * w] >= 2 ? i - d * w : -1; if (j >= 0) { part[i] = part[j]; break; } } }
  const inside = (i) => { const x = i % w, y = (i / w) | 0; return x > 2 && x < w - 3 && y > 2 && y < h - 3 && part[i - 3] >= 0 && part[i + 3] >= 0 && part[i - 3 * w] >= 0 && part[i + 3 * w] >= 0; };
  const list = (f) => { const o = []; for (let i = 0; i < N; i++) if (part[i] >= 0 && f(part[i], i) && inside(i)) o.push(i); return o; }, med = (l) => [0, 1, 2].map((j) => mid(l.map((i) => L[i * 3 + j])));
  // tono de piel: entre los ojos y la boca
  const face = list((q) => q < 2), fy = face.length ? mid(face.map((i) => (i / w) | 0)) : 0, fc = kp.nose ? face.filter((i) => Math.hypot((i % w) - kp.nose.x, ((i / w) | 0) - kp.nose.y) < h * 0.022) : face.filter((i) => ((i / w) | 0) > fy), sk0 = fc.length > 12 ? med(fc) : null, hue = sk0 && Math.atan2(sk0[2], sk0[1]) * 180 / Math.PI, sk = sk0 && Math.hypot(sk0[1], sk0[2]) > 8 && hue > 20 && hue < 80 && sk0[0] > 18 ? sk0 : null;
  const zSkin = Z && ((i) => Z[2].d[i] + Z[3].d[i] > 0.5), skin0 = (q) => { if (sk) return Math.hypot(q[1] - sk[1], q[2] - sk[2]) < 11 && Math.abs(q[0] - sk[0]) < 32 && Math.hypot(q[1], q[2]) > 6; const ch = Math.hypot(q[1], q[2]), hu = Math.atan2(q[2], q[1]) * 180 / Math.PI; return ch > 12 && ch < 40 && hu > 28 && hu < 75 && q[0] > 20; };
  const skinAt = zSkin ?? ((i) => skin0(at(i))), share = (l) => (l.length ? l.filter(skinAt).length / l.length : 0);
  const upA = list((q) => q >= 2 && q <= 5), loA = list((q) => q >= 6 && q <= 9), torso = list((q) => q === 12 || q === 13), upL = list((q) => q >= 14 && q <= 17), loL = list((q) => q >= 18 && q <= 21), feet = list((q) => q >= 22), size = me.n;
  const sA = share(loA), sU = share(upA), sL = share(loL), sT = share(upL), out = [], lb = new Uint8Array(N);
  const hasTop = torso.length > size * 0.06, hasLegs = upL.length + loL.length > size * 0.06;
  // mangas
  const sleeve = loA.length > 40 && sA > 0.45 ? (sU > 0.75 ? 0 : 0.3) : upA.length > 30 && loA.length <= 40 && sU > 0.7 ? 0 : 1;
  // chaqueta abierta: el centro del torso no es del color de los brazos
  let at0 = () => 0, jacket = null, inner = null, topC = hasTop ? med(torso) : null;
  if (hasTop) {
    const rows = new Map(); for (const i of torso) { const y = (i / w) | 0, r = rows.get(y) ?? [w, 0]; r[0] = Math.min(r[0], i % w); r[1] = Math.max(r[1], i % w); rows.set(y, r); }
    const ys = [...rows.keys()].sort((a, b) => a - b), y0 = ys[0], y1 = ys[ys.length - 1], cx = kp.leftShoulder && kp.rightShoulder ? (kp.leftShoulder.x + kp.rightShoulder.x) / 2 : null;
    const pos = (i) => { const r = rows.get((i / w) | 0) ?? rows.get(y0), hw = (r[1] - r[0]) / 2 || 1; return ((i % w) - (cx !== null && cx > r[0] + hw * 0.5 && cx < r[1] - hw * 0.5 ? cx : r[0] + hw)) / hw; }, hi = (i) => (((i / w) | 0) - y0) / (y1 - y0 || 1);
    at0 = pos;
    const sl = [...upA, ...loA].filter((i) => !skinAt(i)), centre = torso.filter((i) => Math.abs(pos(i)) < 0.24 && hi(i) > 0.22 && hi(i) < 0.75 && !skinAt(i)), sides = torso.filter((i) => Math.abs(pos(i)) > 0.72 && !skinAt(i));
    if (sleeve === 1 && sl.length > 40 && centre.length > 30) { const S = med(sl), C = med(centre), D = sides.length ? med(sides) : S; const hS = Math.atan2(S[2], S[1]), hC = Math.atan2(C[2], C[1]), same = Math.hypot(S[1], S[2]) > 15 && Math.hypot(C[1], C[2]) > 15 && Math.abs(Math.atan2(Math.sin(hS - hC), Math.cos(hS - hC))) < 0.45; if (!same && dist(S, C) > 11 && dist(D, S) < dist(D, C)) { jacket = S; inner = C; } }
    const body = [...torso, ...(sleeve ? sl : [])].filter((i) => !skinAt(i)); if (!jacket && body.length) topC = med(body);
  }
  const legs = [...upL, ...loL].filter((i) => !skinAt(i)), short = sL > 0.45 && loL.length > 40, pantC = hasLegs && legs.length ? med(short ? upL.filter((i) => !skinAt(i)) : legs) : null;
  const torsoY = torso.map((i) => (i / w) | 0), ty0 = mid(torsoY, 0.01), ty1 = mid(torsoY, 0.99), hip = kp.leftHip || kp.rightHip ? ((kp.leftHip ?? kp.rightHip).y + (kp.rightHip ?? kp.leftHip).y) / 2 : ty1;
  // etiqueta de cada punto
  for (let i = 0; i < N; i++) { const q = part[i]; if (q < 0) continue; const y = (i / w) | 0, C = at(i), isSkin = skinAt(i);
    if (q < 2 || q === 10 || q === 11) lb[i] = SKIN;
    else if (q <= 9) lb[i] = !hasTop || (isSkin && sleeve < 1) || (sleeve === 0) || (sleeve < 1 && q >= 6) ? SKIN : jacket ? JACKET : TOP;
    else if (q <= 13) { if (isSkin && y < ty0 + (ty1 - ty0) * 0.22) lb[i] = SKIN; else { lb[i] = jacket ? (dist(C, inner) < dist(C, jacket) && Math.abs(at0(i)) < 0.55 ? TOP : JACKET) : TOP; if (pantC && y > hip - (ty1 - ty0) * 0.18 && dist(C, pantC) < Math.min(jacket ? dist(C, jacket) : dist(C, topC), inner ? dist(C, inner) : 99) * 0.8) lb[i] = PANTS; } }
    else if (q <= 21) { lb[i] = short && isSkin ? SKIN : PANTS; const T0 = jacket ?? topC; if (T0 && pantC && y < hip + (ty1 - ty0) * 0.3 && Math.min(dist(C, T0), inner ? dist(C, inner) : 99) < dist(C, pantC) * 0.6) lb[i] = jacket && dist(C, inner) >= dist(C, jacket) ? JACKET : TOP; if (short && q >= 18) lb[i] = SKIN; }
    else lb[i] = SHOES; }
  vote(lb, w, h, 3); vote(lb, w, h, 2);
  // el borde sigue el color de la foto, no los cuadros del modelo
  refine(lb, L, w, h); vote(lb, w, h, 2); islands(lb, w, h, jacket);
  if (Z) for (let i = 0; i < N; i++) if (lb[i]) { if (part[i] < 0 && lb[i] !== SHOES) lb[i] = 0; else if (Z[2].d[i] + Z[3].d[i] + Z[1].d[i] > 0.6 && lb[i] !== SHOES) lb[i] = SKIN; }
  // el borde de abajo de la camisa: la fila donde más cambian color y dibujo entre arriba y abajo
  if (Z && hasTop && hasLegs && !jacket) {
    const cx = mid(torso.map((i) => i % w)), hw = (mid(torso.map((i) => i % w), 0.95) - mid(torso.map((i) => i % w), 0.05)) * 0.36, len = ty1 - ty0, a = Math.round(hip - len * 0.35), b = Math.min(h - 1, Math.round(hip + len * 0.4)), rows = [];
    for (let y = a; y <= b; y++) { const l = []; for (let x = Math.round(cx - hw); x <= cx + hw; x++) { const i = y * w + x; if (lb[i] === TOP || lb[i] === PANTS) l.push(i); } let v = 0; for (const i of l) v += Math.abs(L[i * 3] - L[(i - 2) * 3]) + Math.abs(L[i * 3] - L[(i - 2 * w) * 3]); rows.push(l.length > hw * 0.6 ? [...med(l), v / l.length] : null); }
    const mean = (f, t) => { const l = rows.slice(Math.max(0, f), t).filter(Boolean); return l.length ? [0, 1, 2, 3].map((k) => mid(l.map((r) => r[k]))) : null; }, R = Math.max(6, Math.round(len * 0.09)); let by = -1, bd = 0;
    for (let k = R; k < rows.length - R; k++) { const u = mean(k - R, k), d = mean(k, k + R); if (!u || !d) continue; const e = Math.hypot((u[0] - d[0]) * 0.6, u[1] - d[1], u[2] - d[2], (u[3] - d[3]) * 1.6); if (e > bd) { bd = e; by = a + k; } }
    if (bd > 3.5) { let e2 = 0, y2 = by; for (let k = by - a - R; k <= by - a + R; k++) { const u = mean(k - 4, k), d = mean(k, k + 4); if (!u || !d) continue; const e = Math.hypot((u[0] - d[0]) * 0.6, u[1] - d[1], u[2] - d[2]) ; if (e > e2) { e2 = e; y2 = a + k; } } if (e2 > bd * 0.6) by = y2;
       const tol = Math.max(2, Math.round(len * 0.025)); for (let i = 0; i < N; i++) { const y = (i / w) | 0; if (y < by - tol && lb[i] === PANTS) lb[i] = TOP; else if (y > by - 1 && lb[i] === TOP && part[i] >= 10) lb[i] = PANTS; } vote(lb, w, h, 2); }
  }
  const count = new Int32Array(NL); lb.forEach((v) => count[v]++);
  const shoeC = feet.length > 25 && share(feet) < 0.6;
  let span = null, front = false; const add = (kind, label, shape, extra = {}) => { if (count[label] < size * 0.008) return; const g = garment(rgb, L, lb, label, w, h, photo, X, Y, k, label === TOP ? span : null, light); if (!g) return; const s = typeof shape === 'function' ? shape(g) : shape; if (typeof extra.noun === 'function') extra.noun = extra.noun(g); out.push({ kind, shape: s, color: g.color, pattern: g.pattern && (kind === 'camisa' || kind === 'vestido'), pic: g.pic, tex: g.tex, print: !!g.tex && (front || !!g.tile), tile: g.tile, ...extra }); };
  const tx = torso.map((i) => i % w); span = torso.length ? [mid(tx, 0.02) - 3, mid(tx, 0.98) + 3] : null;
  const sh = kp.leftShoulder && kp.rightShoulder ? (kp.leftShoulder.y + kp.rightShoulder.y) / 2 : (kp.leftShoulder ?? kp.rightShoulder)?.y, reachRaw = (label) => { if (sh === undefined || !(kp.leftHip || kp.rightHip) || hip - sh < 20) return NaN; const waist = sh + (hip - sh) * 0.72, crotch = hip + (hip - sh) * 0.16; return (reach(label) - waist) / (crotch - waist); };
  // el dibujo solo se copia si la persona está de frente y con el torso a la vista
  front = !!(kp.leftShoulder && kp.rightShoulder) && kp.leftShoulder.x - kp.rightShoulder.x > (hip - (sh ?? hip)) * 0.6 && !loA.some((i) => i % w > span[0] + (span[1] - span[0]) * 0.3 && i % w < span[1] - (span[1] - span[0]) * 0.3);
  const dress = hasTop && hasLegs && !jacket && short && sT < 0.5 && dist(topC, pantC) < 7 && Math.abs(topC[0] - pantC[0]) < 9;
  const reach = (label) => { let m = 0, c2 = 0; for (let y = h - 1; y >= 0; y--) { c2 = 0; for (let x = 0; x < w; x++) c2 += lb[y * w + x] === label; if (c2 > 6) { m = y; break; } } return m; };
  const knee = kp.leftKnee ?? kp.rightKnee, stands = knee && sh !== undefined && knee.y - hip > (hip - sh) * 0.5;
  const len = (label) => { const r = reachRaw(label); return Number.isNaN(r) ? undefined : Math.round(Math.max(0.35, Math.min(1, r)) * 50) / 50; };
  // cuello abierto en V: camisa de botones
  let open = false; if (Z && kp.leftShoulder && kp.rightShoulder) { const mx2 = (kp.leftShoulder.x + kp.rightShoulder.x) / 2, sw = Math.abs(kp.leftShoulder.x - kp.rightShoulder.x), W2 = []; for (let y = Math.max(0, Math.round(sh - sw * 0.6)); y < Math.min(h, sh + sw * 0.6); y++) { let n = 0; for (let x = Math.max(0, Math.round(mx2 - sw * 0.35)); x < mx2 + sw * 0.35; x++) n += Z[2].d[y * w + x] > 0.5; W2.push(n); }
    const top = Math.max(...W2), i0 = W2.lastIndexOf(top), a = W2.findIndex((v, i) => i > i0 && v < top * 0.8), b = W2.findIndex((v, i) => i > i0 && v < top * 0.12); open = top > sw * 0.15 && a > 0 && (b - a) / sw > 0.12; if (split.debug) console.log('cuello', top, a, b, sw, (b - a) / sw); }
  if (dress) { lb.forEach((v, i) => { if (v === PANTS) lb[i] = TOP; }); count[TOP] += count[PANTS]; add('vestido', TOP, 'dress'); }
  else {
    if (hasTop && jacket) add('chaqueta', JACKET, 'jacket');
    const long = stands && sleeve === 1 && !jacket && hasTop && reachRaw(TOP) > 1.25;
    if (long) add('chaqueta', TOP, 'zip', { noun: 'coat', len: 1, pattern: false, tex: null });
    else if (hasTop) add('camisa', TOP, sleeve === 0 ? 'tank' : jacket ? 'tee' : open ? (sleeve < 1 ? 'camp' : 'shirt') : sleeve < 1 ? 'tee' : 'long', jacket ? { pattern: false, tex: null } : { len: len(TOP) });
    if (hasLegs) add('pantalon', PANTS, (g) => (short ? 'shorts' : 'jeans'), { noun: (g) => (short || /^(azul|marino|celeste)$/.test(g.key) ? undefined : 'slacks') });
  }
  if (shoeC) add('zapatos', SHOES, (g) => (g.key === 'cafe' ? 'shoes' : 'trainers'));
  const person = face.length > 25 || part.some((q) => q === 10 || q === 11);
  return out.length > 1 || (out.length && person) ? { pieces: out } : null;
}
function vote(lb, w, h, r) {
  const src = lb.slice(), cnt = new Int32Array(NL);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (!src[i]) continue; cnt.fill(0); for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) { const X = x + a, Y = y + b; if (X >= 0 && Y >= 0 && X < w && Y < h) cnt[src[Y * w + X]]++; } let m = 0; for (let l = 1; l < NL; l++) if (cnt[l] > (m ? cnt[m] : 0)) m = l; if (m) lb[i] = m; }
}
/** Cada punto cerca de un borde toma la etiqueta cuyo color local se le parece más. */
export function refine(lb, L, w, h, R = 5, G = 13) {
  const W1 = w + 1, sure = new Uint8Array(w * h).fill(255), S = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = lb[y * w + x]; let ok = 1; for (let d = -R; d <= R && ok; d += 1) { const a = x + d, b = y + d; if ((a >= 0 && a < w && lb[y * w + a] !== v) || (b >= 0 && b < h && lb[b * w + x] !== v)) ok = 0; } if (ok) sure[y * w + x] = v; }
  for (let l = 0; l < NL; l++) { const t = new Float64Array(W1 * (h + 1) * 4); for (let y = 0; y < h; y++) { const s = [0, 0, 0, 0]; for (let x = 0; x < w; x++) { const i = y * w + x; if (sure[i] === l) { s[0]++; for (let j = 0; j < 3; j++) s[j + 1] += L[i * 3 + j]; } for (let j = 0; j < 4; j++) t[((y + 1) * W1 + x + 1) * 4 + j] = t[(y * W1 + x + 1) * 4 + j] + s[j]; } } S.push(t); }
  const src = lb.slice();
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (sure[i] !== 255) continue; const x0 = Math.max(0, x - G), x1 = Math.min(w, x + G + 1), y0 = Math.max(0, y - G), y1 = Math.min(h, y + G + 1); let best = src[i], bd = 1e9;
    for (let l = 0; l < NL; l++) { const t = S[l], q = (j) => t[(y1 * W1 + x1) * 4 + j] - t[(y0 * W1 + x1) * 4 + j] - t[(y1 * W1 + x0) * 4 + j] + t[(y0 * W1 + x0) * 4 + j], n = q(0); if (n < 12) continue; const d = Math.hypot((L[i * 3] - q(1) / n) * 0.7, L[i * 3 + 1] - q(2) / n, L[i * 3 + 2] - q(3) / n) + (l === src[i] ? 0 : 5); if (d < bd) { bd = d; best = l; } }
    lb[i] = best; }
}
/** Quita manchas sueltas de cada prenda. */
function islands(lb, w, h, jacket) {
  const seen = new Uint8Array(w * h), groups = [];
  for (let i = 0; i < w * h; i++) { if (seen[i] || !lb[i]) continue; const v = lb[i], st = [i], g = [i]; seen[i] = 1; while (st.length) { const j = st.pop(), x = j % w; for (const [a, ok] of [[j - 1, x > 0], [j + 1, x < w - 1], [j - w, j >= w], [j + w, j < w * (h - 1)]]) if (ok && !seen[a] && lb[a] === v) { seen[a] = 1; st.push(a); g.push(a); } } groups.push({ v, g }); }
  const max = new Int32Array(NL); groups.forEach(({ v, g }) => { max[v] = Math.max(max[v], g.length); });
  for (const { v, g } of groups) if (g.length < max[v] * (v === SHOES ? 0.25 : v === TOP && jacket ? 0.4 : 0.08)) { const cnt = new Int32Array(NL); for (const j of g) for (const a of [j - 1, j + 1, j - w, j + w]) if (a >= 0 && a < w * h && lb[a] !== v) cnt[lb[a]]++; const to = cnt.indexOf(Math.max(...cnt)); for (const j of g) lb[j] = to; }
}
/** Si el dibujo cubre toda la prenda por igual, devuelve el cuadro más limpio del torso para repetirlo. */
function repeat(L, lb, label, w, h, span, y0, y1) {
  const W = span[1] - span[0], C = 7, a = span[0] + W * 0.12, cw = W * 0.76 / C, R = Math.min(12, Math.floor((y1 - y0) * 0.9 / cw)), st = []; if (cw < 5 || R < 3) return null;
  for (let r = 0; r < R; r++) for (let q = 0; q < C; q++) { const l = []; let n = 0; for (let y = Math.round(y0 + (y1 - y0) * 0.05 + r * cw); y < y0 + (y1 - y0) * 0.05 + (r + 1) * cw; y++) for (let x = Math.round(a + q * cw); x < a + (q + 1) * cw; x++) { n++; const i = y * w + x; if (y < h && lb[i] === label) l.push(L[i * 3]); } st.push(l.length > n * 0.9 ? mid(l, 0.88) - mid(l, 0.12) : -1); }
  const ok = st.filter((v) => v >= 0); if (ok.length < 12 || mid(ok, 0.2) < 13 || mid(ok) < 17) return null;
  // sin la línea de botones del centro, si se puede
  for (const loose of [0, 1]) for (let m = 3; m > 1; m--) { let best = null; for (let r = 0; r + m <= R; r++) for (let q = 0; q + m <= C; q++) { let k = 0; for (let v = 0; v < m; v++) for (let u = 0; u < m; u++) k += st[(r + v) * C + q + u] >= 0; if (m > 3 || (m > 1 && q <= 3 && q + m > 3 && !loose)) continue; const off = -Math.abs(q + m / 2 - C / 2); if (k === m * m && (!best || off > best.off)) best = { off, x: a + q * cw, y: y0 + (y1 - y0) * 0.05 + r * cw, s: m * cw }; } if (best) return best; } return null;
}
/** Color, estampado, recorte para el armario y tela para el cuerpo 3D. */
function garment(rgb, L, lb, label, w, h, photo, X, Y, k, span, light) {
  const px = []; let x0 = w, x1 = 0, y0 = h, y1 = 0;
  for (let i = 0; i < w * h; i++) if (lb[i] === label) { const x = i % w, y = (i / w) | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); if (x > 1 && x < w - 2 && y > 1 && y < h - 2 && lb[i - 2] === label && lb[i + 2] === label && lb[i - 2 * w] === label && lb[i + 2 * w] === label) px.push(i); }
  if (px.length < 30) return null;
  // color principal: el grupo más común, sin las sombras más oscuras
  const bins = new Map(); for (const i of px) { const q = [L[i * 3] / 14, L[i * 3 + 1] / 9, L[i * 3 + 2] / 9].map(Math.round).join(); bins.set(q, (bins.get(q) ?? 0) + 1); }
  const top = [...bins].sort((a, b) => b[1] - a[1])[0][0].split(',').map((v, j) => v * [14, 9, 9][j]), near = px.filter((i) => dist([L[i * 3], L[i * 3 + 1], L[i * 3 + 2]], top) < 13), use = near.length > px.length * 0.25 ? near : px;
  const l0 = mid(use.map((i) => L[i * 3]), label === PANTS ? 0.62 : 0.45), lit = use.filter((i) => L[i * 3] >= l0), raw = [0, 1, 2].map((j) => mid(lit.map((i) => rgb[i * 4 + j]))), col = raw.map((v, j) => Math.min(255, v * light[j])), C = lab(...raw); let key = colorKey(...lab(...col));
  // mezclilla con poca luz: casi gris, pero azulada
  if (label === PANTS) { const q = lab(...col), hu = (Math.atan2(q[2], q[1]) * 180 / Math.PI + 360) % 360, ch = Math.hypot(q[1], q[2]); if (hu > 215 && hu < 300 && ch > 3 && ch < 16 && q[0] > 20 && q[0] < 60) { const m = (col[0] + col[1] + col[2]) / 3, u = Math.min(2.2, 13 / ch); for (let j = 0; j < 3; j++) col[j] = Math.max(0, Math.min(255, (m + (col[j] - m) * u) * 1.15)); key = 'azul'; } }
  const far = px.filter((i) => Math.hypot(L[i * 3 + 1] - C[1], L[i * 3 + 2] - C[2]) > 16 || Math.abs(L[i * 3] - C[0]) > 38).length / px.length, tile = span ? repeat(L, lb, label, w, h, span, y0, y1) : null, pattern = far > 0.14 || !!tile;
  const pad = 4, bx = Math.max(0, x0 - pad), by = Math.max(0, y0 - pad), bw = Math.min(w, x1 + pad) - bx, bh = Math.min(h, y1 + pad) - by, sc = Math.min(3, Math.max(1, 1 / k)) * Math.min(1, 700 / Math.max(bw, bh) / Math.min(3, Math.max(1, 1 / k))), W = Math.round(bw * sc), H = Math.round(bh * sc);
  const pic = cut(photo, X + bx / k, Y + by / k, bw / k, bh / k, W, H), m = document.createElement('canvas'); m.width = bw; m.height = bh; const mi = new ImageData(bw, bh); for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) mi.data[(y * bw + x) * 4 + 3] = lb[(y + by) * w + x + bx] === label ? 255 : 0; m.getContext('2d').putImageData(mi, 0, 0);
  const q = pic.getContext('2d'); q.globalCompositeOperation = 'destination-in'; q.filter = 'blur(0.8px)'; q.drawImage(m, 0, 0, W, H); q.filter = 'none'; q.globalCompositeOperation = 'source-over';
  const hex = '#' + col.map((v) => Math.round(v).toString(16).padStart(2, '0')).join(''); let tex = null;
  // el dibujo de la tela: solo el torso, porque las mangas van en otra posición
  if (pattern && span) { const a = Math.max(0, (span[0] - bx) * sc), b = Math.min(W, (span[1] - bx) * sc), e = pad * sc, tw = Math.max(8, Math.round(b - a)), th = Math.max(8, Math.round(H - 2 * e)), m2 = Math.round(tw * 0.04) + 1; tex = document.createElement('canvas'); tex.width = tw + 2 * m2; tex.height = th; const t = tex.getContext('2d'); t.fillStyle = hex; t.fillRect(0, 0, tex.width, th); t.drawImage(pic, a, e, b - a, H - 2 * e, m2, 0, tw, th); }
  let full = 0; if (tile) { // tela estampada pareja: el torso real, con los huecos rellenos con un pedazo limpio de la misma tela
    const sw = span[1] - span[0] - 6, ya = y0 + pad, yb = y1 - 1, z = Math.min(3, Math.max(1, 1 / k), 1100 / Math.max(sw, yb - ya)), n = Math.max(24, Math.round(tile.s * z)), tw = Math.round(sw * z), th = Math.round((yb - ya) * z), t = document.createElement('canvas'); t.width = tw; t.height = th; const q = t.getContext('2d', { willReadFrequently: true }), pt = cut(photo, X + tile.x / k, Y + tile.y / k, tile.s / k, tile.s / k, n, n), ox = ((tile.x - span[0] - 3) * z) % (2 * n), oy = ((tile.y - ya) * z) % (2 * n);
    for (let r = -2; r * n < th + n; r++) for (let u = -2; u * n < tw + n; u++) { q.save(); q.translate(ox + u * n + (u & 1 ? n : 0), oy + r * n + (r & 1 ? n : 0)); q.scale(u & 1 ? -1 : 1, r & 1 ? -1 : 1); q.drawImage(pt, 0, 0); q.restore(); }
    const er = document.createElement('canvas'), W2 = Math.round(sw), H2 = Math.round(yb - ya); er.width = W2; er.height = H2; const ei = new ImageData(W2, H2), sx = Math.round(span[0] + 3); for (let y = 0; y < H2; y++) for (let x = 0; x < W2; x++) { let ok = 1; for (let b = -3; b <= 3 && ok; b += 3) for (let a = -3; a <= 3; a += 3) { const u = x + sx + a, v = y + Math.round(ya) + b; if (u < 0 || v < 0 || u >= w || v >= h || lb[v * w + u] !== label) ok = 0; } ei.data[(y * W2 + x) * 4 + 3] = ok * 255; } er.getContext('2d').putImageData(ei, 0, 0);
    const fr = cut(photo, X + sx / k, Y + ya / k, W2 / k, H2 / k, tw, th), fq = fr.getContext('2d'); fq.globalCompositeOperation = 'destination-in'; fq.filter = 'blur(1.5px)'; fq.drawImage(er, 0, 0, tw, th); q.drawImage(fr, 0, 0);
    // quita las sombras grandes de la foto: la escena 3D pone las suyas
    const im = q.getImageData(0, 0, tw, th), d = im.data, G = 7, S = new Float64Array(G * G), T = new Float64Array(G * G); let all = 0;
    for (let i = 0; i < tw * th; i++) { const g = Math.floor(((i / tw) | 0) / th * G) * G + Math.floor((i % tw) / tw * G), v = d[i * 4] + d[i * 4 + 1] + d[i * 4 + 2]; S[g] += v; T[g]++; all += v; } all /= tw * th;
    for (let i = 0; i < tw * th; i++) { const gx = Math.min(G - 1.001, Math.max(0, (i % tw) / tw * G - 0.5)), gy = Math.min(G - 1.001, Math.max(0, ((i / tw) | 0) / th * G - 0.5)), a = gx | 0, b = gy | 0, u = gx - a, v = gy - b, m = (o) => S[o] / T[o], o = b * G + a, e = (m(o) * (1 - u) + m(o + 1) * u) * (1 - v) + (m(o + G) * (1 - u) + m(o + G + 1) * u) * v, r = (all / Math.max(20, e)) ** 0.75; for (let j = 0; j < 3; j++) d[i * 4 + j] = Math.min(255, d[i * 4 + j] * r * light[j]); }
    q.putImageData(im, 0, 0); tex = t; full = 1;
  }
  return { color: hex, key, pattern, pic, tex, tile: full };
}
