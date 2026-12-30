// De fotos reales de una persona a sus medidas y los puntos de su cara. Todo ocurre en el navegador: las fotos no se envían.
import { biggest, cut, lab, look, ready, refine } from './split.js';

/** Mira a la persona de cerca: silueta por filas, de la cabeza a los pies. */
async function figure(photo, onStep, side) {
  const n = await ready(onStep); onStep?.('body');
  const k0 = Math.min(1, 512 / Math.max(photo.width, photo.height)), a = cut(photo, 0, 0, photo.width, photo.height, Math.round(photo.width * k0), Math.round(photo.height * k0)), A = await look(n, a), p = biggest(A.part, a.width, a.height);
  if (!p || p.n < a.width * a.height * 0.02) return { error: 'noBody' };
  const mx = (p.x1 - p.x0) * 0.1 + 8, my = (p.y1 - p.y0) * 0.05 + 8, X = Math.max(0, (p.x0 - mx) / k0), Y = Math.max(0, (p.y0 - my) / k0), W = Math.min(photo.width - X, (p.x1 - p.x0 + 2 * mx) / k0), H = Math.min(photo.height - Y, (p.y1 - p.y0 + 2 * my) / k0), k = 640 / Math.max(W, H);
  const c = cut(photo, X, Y, W, H, Math.max(8, Math.round(W * k)), Math.max(8, Math.round(H * k))), B = await look(n, c, 577), w = c.width, h = c.height, m = biggest(B.part, w, h); if (!m) return { error: 'noBody' };
  const pose = B.poses.slice().sort((x, y) => y.score - x.score)[0], kp = {}; pose?.keypoints.forEach((q) => { if (q.score > 0.3) kp[q.part] = q.position; });
  let feet = 0, head = 0; for (let i = 0; i < w * h; i++) if (m.keep[i]) { const q = B.part[i]; if (q >= 22) feet++; else if (q >= 0 && q < 2) head++; }
  if (!head || !(feet > 8 || kp.leftKnee || kp.rightKnee)) return { error: 'cropped' };
  // la silueta del detector sale un poco grande: el borde se ajusta al color de la foto
  const lb = new Uint8Array(w * h), L = new Float32Array(w * h * 3), rgb = c.getContext('2d').getImageData(0, 0, w, h).data;
  for (let i = 0; i < w * h; i++) { L.set(lab(rgb[i * 4], rgb[i * 4 + 1], rgb[i * 4 + 2]), i * 3); const q = B.part[i]; if (m.keep[i] && q >= 0) lb[i] = q < 2 ? 1 : q < 12 ? 2 : q < 14 ? 3 : q < 22 ? 4 : 5; }
  refine(lb, L, w, h, 11, 21); refine(lb, L, w, h, 5, 15);
  const own = biggest(Int8Array.from(lb, (v) => v - 1), w, h) ?? m; m.y0 = own.y0; m.y1 = own.y1; m.keep = own.keep;
  // ancho del torso o de las piernas en cada fila, sin contar los brazos
  const row = new Float32Array(h); for (let y = m.y0; y <= m.y1; y++) { let l = -1, r = -1, a = -1, b = -1; for (let x = 0; x < w; x++) if (m.keep[y * w + x]) { const q = lb[y * w + x]; if (q === 3 || q === 4) { if (l < 0) l = x; r = x; } if (a < 0) a = x; b = x; }
    // de lado, el brazo tapa parte del torso: cuenta la silueta completa, sin dejar que la mano la agrande mucho
    if (l >= 0) row[y] = side ? Math.min(b - a + 1, (r - l + 1) * ((m.y1 - y) / (m.y1 - m.y0) > 0.6 ? 1.5 : 1.12)) : r - l + 1; }
  const tall = m.y1 - m.y0 + 1, at = (rel) => { const y = m.y1 - rel * tall, v = []; for (let d = -2; d <= 2; d++) { const q = row[Math.round(y + d)]; if (q > 0) v.push(q); } return v.length ? v.sort((s, t) => s - t)[v.length >> 1] / tall : 0; };
  // si la foto corta los pies, el borde de abajo no es el piso
  const base = (Y + m.y1 / k) / photo.height, whole = feet > 8 && base < 0.992;
  return { tall, at, kp, row, y0: m.y0, y1: m.y1, whole, crop: c, lb, keep: m.keep, shoulders: kp.leftShoulder && kp.rightShoulder ? Math.abs(kp.leftShoulder.x - kp.rightShoulder.x) / tall : 0 };
}
/** Cuántos píxeles son un centímetro y dónde está el piso, a partir de la cabeza y las articulaciones que se ven. `r`: alturas del modelo en cm. */
function ruler(f, r) {
  const mid = (n) => { const a = f.kp['left' + n], b = f.kp['right' + n]; return a && b ? (a.y + b.y) / 2 : (a ?? b)?.y; };
  // [píxel, cm desde el piso, confianza]
  const l = [[f.y0, r.stature + 1.5, 3], [mid('Shoulder'), r.acromion + LOOK.shoulder, 2], [mid('Hip'), r.hips0 + LOOK.hip, 1], [mid('Knee'), r.knee + LOOK.knee, 1], [mid('Ankle'), r.ankleY + LOOK.ankle, 1]].filter((p) => p[0] !== undefined); if (f.whole) l.push([f.y1, 0, 4]);
  const W = l.reduce((s, p) => s + p[2], 0), py = l.reduce((s, p) => s + p[0] * p[2], 0) / W, cy = l.reduce((s, p) => s + p[1] * p[2], 0) / W, k = l.reduce((s, p) => s + p[2] * (p[0] - py) * (p[1] - cy), 0) / l.reduce((s, p) => s + p[2] * (p[1] - cy) ** 2, 0);
  return { cm: -k, floor: py - k * cy, mid };
}
/** Diferencia entre lo que marca el detector y la articulación del modelo (cm), medida con cuerpos 3D conocidos. */
const LOOK = { shoulder: 0.8, hip: 0, knee: -2.5, ankle: 4.5, wide: 1.11, ears: 0.97 };
/** Ancho en cm a cierta altura: la cintura, algo menos que la mediana de su zona; pecho y cadera, algo más. */
function wide(f, u, y, q) { const v = []; for (let d = -4; d <= 4; d += 0.7) { const x = f.row[Math.round(u.floor - (y + d) * u.cm)]; if (x > 0) v.push(x / u.cm); } v.sort((a, b) => a - b); const w = v.filter((x) => x > v[v.length - 1] * 0.7); return w.length ? w[Math.floor((w.length - 1) * q)] : 0; }
/** Grosor del antebrazo, cerca del codo. */
function forearm(f, u) {
  const out = []; for (const s of ['left', 'right']) { const e = f.kp[s + 'Elbow'], h = f.kp[s + 'Wrist']; if (!e || !h) continue; const L = Math.hypot(h.x - e.x, h.y - e.y); if (L < 14 * u.cm) continue; const nx = -(h.y - e.y) / L, ny = (h.x - e.x) / L, w = f.crop.width, v = []; for (const t of [0.2, 0.28, 0.36]) { const x = e.x + (h.x - e.x) * t, y = e.y + (h.y - e.y) * t, on = (d) => { const i = Math.round(y + ny * d) * w + Math.round(x + nx * d); return f.keep[i] && f.lb[i] === 2; }; if (!on(0)) continue; let a = 0, b = 0; while (a < 60 && on(a + 0.5)) a += 0.5; while (b < 60 && on(-b - 0.5)) b += 0.5; v.push((a + b + 1) / u.cm); } if (v.length) out.push(v.sort((p, q) => p - q)[v.length >> 1]); }
  return out.length ? Math.min(...out) : 0;
}

/**
 * Lo que se ve del cuerpo en una foto de frente y, si hay, una de lado. `body()` da el cuerpo 3D esperado para esa altura y peso;
 * se compara con la foto a la misma escala. Devuelve { medida: [cm, cuánto puede fallar] }.
 */
export async function measure({ front, side, body }, onStep) {
  const F = await figure(front, onStep); if (F.error) return F; if (F.shoulders && F.shoulders < 0.12) return { error: 'notFront' };
  const S = side ? await figure(side, onStep, true) : null; if (S?.error) return { error: S.error, side: true };
  onStep?.('fit'); await new Promise((r) => setTimeout(r, 30));
  const s = body(), k = s.scale * 100, r = Object.fromEntries(Object.entries(s.sizes).map(([n, v]) => [n, v * k])), g = s.result, H = r.stature, u = ruler(F, r), v = S && ruler(S, r), seen = {};
  for (const [n, q, sd] of [['chest', 0.8, 4], ['waist', 0.35, 4.5], ['hips', 0.5, 5]]) {
    const m = g.at[n === 'waist' ? 'navel' : n], a = wide(F, u, m.y * H, q), b = v && n !== 'hips' ? wide(S, v, m.y * H, q) - (n === 'waist' ? 5 : 0) : 0; if (!a) continue; // de lado, la ropa cuelga por delante y por detrás
    // de lado, la mano tapa la cadera: esa medida sale solo de la foto de frente
    const now = n === 'waist' ? g.navel : g[n], t = b ? (a + b) / ((m.w + m.d) * H) : a / (m.w * H); seen[n] = [now * Math.min(1.35, Math.max(0.75, t)), b ? sd * 0.75 : sd]; if (b && n === 'waist') seen.belly = [b, 3];
  }
  const { leftShoulder: a, rightShoulder: b } = F.kp; if (a && b) seen.shoulders = [r.shoulders + (Math.abs(a.x - b.x) / u.cm * LOOK.wide - 2 * r.shoulderX), 3];
  const { leftEar: c, rightEar: d } = F.kp; if (c && d) seen.headB = [Math.abs(c.x - d.x) / u.cm * LOOK.ears, 0.7];
  const fa = forearm(F, u); if (fa) seen.forearm = [fa * Math.PI * 1.08 + 1.3, 3];
  if (F.whole) { const y = (n) => { const q = u.mid(n); return q === undefined ? 0 : (u.floor - q) / u.cm; }, sh = y('Shoulder'), hp = y('Hip'), kn = y('Knee'); if (sh) seen.acromion = [sh - LOOK.shoulder + 4, 2.5]; if (hp) seen.inseam = [hp - LOOK.hip - 7.5, 3.5]; if (kn) seen.knee = [kn - LOOK.knee + 1.8, 2.5]; }
  return { side: !!S, whole: F.whole, skin: skinOf(F), seen, expected: { waist: g.navel, chest: g.chest }, scale: { u, kp: F.kp } };
}
/** Tono de la piel entre los ojos y la nariz, en RGB. */
function skinOf(f) {
  const { kp, crop: c } = f; if (!kp.nose || !kp.leftEye || !kp.rightEye) return null;
  const e = Math.max(3, Math.hypot(kp.leftEye.x - kp.rightEye.x, kp.leftEye.y - kp.rightEye.y)), x0 = Math.max(0, Math.round(kp.nose.x - e * 0.6)), y0 = Math.max(0, Math.round(kp.nose.y - e * 0.1)), s = Math.max(3, Math.round(e * 1.2)), d = c.getContext('2d').getImageData(x0, y0, s, Math.max(3, Math.round(e * 0.4))).data, l = [];
  for (let i = 0; i < d.length; i += 4) l.push([d[i], d[i + 1], d[i + 2]]); const m = [0, 1, 2].map((k) => l.map((p) => p[k]).sort((a, b) => a - b)[l.length >> 1]), q = lab(...m), hue = Math.atan2(q[2], q[1]) * 180 / Math.PI;
  return Math.hypot(q[1], q[2]) > 7 && hue > 15 && hue < 85 ? m : null;
}
/** Recorta la cara y propone dónde van sus puntos, en el orden de POINTS (ojoD, ojoI, nariz, bocaD, bocaI, menton, ladoD, ladoI). */
export async function findFace(photo, onStep) {
  const n = await ready(onStep); onStep?.('face');
  const eyes = async (c) => { const k = Math.min(1, 512 / Math.max(c.width, c.height)), s = cut(c, 0, 0, c.width, c.height, Math.round(c.width * k), Math.round(c.height * k)), r = await look(n, s); let best = null; for (const p of r.poses) { const q = {}; p.keypoints.forEach((t) => { if (t.score > 0.4) q[t.part] = { x: t.position.x / k, y: t.position.y / k }; }); if (q.leftEye && q.rightEye && q.nose) { const e = Math.hypot(q.leftEye.x - q.rightEye.x, q.leftEye.y - q.rightEye.y); if (!best || e > best.e) best = { ...q, e }; } } return best; };
  const a = await eyes(photo); if (!a || a.e < 14) return null;
  const crop = (q, half) => { const cx = (q.leftEye.x + q.rightEye.x) / 2, cy = (q.leftEye.y + q.rightEye.y) / 2 + q.e * 0.45, s = q.e * half, X = Math.max(0, cx - s), Y = Math.max(0, cy - s * 1.15), W = Math.min(photo.width, cx + s) - X, H = Math.min(photo.height, cy + s * 1.15) - Y, z = Math.min(1400 / Math.max(W, H), Math.max(1, 700 / Math.max(W, H))); return { X, Y, z, c: cut(photo, X, Y, W, H, Math.round(W * z), Math.round(H * z)) }; };
  // segunda mirada de cerca, con hombros a la vista para que el detector se ubique
  const wide = crop(a, 5), b = await eyes(wide.c); let q = a; if (b) { const back = (p) => ({ x: p.x / wide.z + wide.X, y: p.y / wide.z + wide.Y }), t = { leftEye: back(b.leftEye), rightEye: back(b.rightEye), nose: back(b.nose), e: b.e / wide.z }; if (Math.abs(t.e / a.e - 1) < 0.5 && Math.hypot(t.nose.x - a.nose.x, t.nose.y - a.nose.y) < a.e) q = t; }
  const { X, Y, z, c } = crop(q, 2.1), R = q.rightEye, L = q.leftEye, ux = (L.x - R.x) / q.e, uy = (L.y - R.y) / q.e, mx = (L.x + R.x) / 2, my = (L.y + R.y) / 2, turn = (q.nose.x - mx) * ux + (q.nose.y - my) * uy, off = Math.max(-0.35, Math.min(0.35, turn / q.e)) * q.e;
  const P = (s, d) => [mx + ux * s * q.e - uy * d * q.e, my + uy * s * q.e + ux * d * q.e], o = off / q.e;
  // la línea de los labios: la fila más roja y oscura debajo de la nariz
  const X2 = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, rows = []; for (let d = 0.8; d < 1.5; d += 0.02) { let t = 0, n2 = 0; for (let s = -0.3; s <= 0.301; s += 0.06) { const [x, y] = P(s + o * 0.6, d), i = (Math.round((y - Y) * z) * c.width + Math.round((x - X) * z)) * 4; if (i < 0 || i + 2 >= X2.length) continue; const l = lab(X2[i], X2[i + 1], X2[i + 2]); t += l[1] - 0.35 * l[0]; n2++; } rows.push(n2 ? t / n2 : -99); }
  const soft = rows.map((_, i) => (rows[Math.max(0, i - 1)] + rows[i] * 2 + rows[Math.min(rows.length - 1, i + 1)]) / 4), top = soft.indexOf(Math.max(...soft)), edge = top < 3 || top > rows.length - 4, lip = edge ? 1.08 : 0.8 + top * 0.02;
  const pts = [[R.x, R.y], [L.x, L.y], [q.nose.x, q.nose.y], P(-0.38 + o * 0.6, lip), P(0.38 + o * 0.6, lip), P(o * 0.5, lip + 0.62), P(-1.05 + o * 0.3, 0.2), P(1.05 + o * 0.3, 0.2)];
  return { photo: c, pts: pts.map(([x, y]) => [Math.min(0.99, Math.max(0.01, (x - X) * z / c.width)), Math.min(0.99, Math.max(0.01, (y - Y) * z / c.height))]), eye: q.e, frontal: Math.abs(o) < 0.22 };
}
