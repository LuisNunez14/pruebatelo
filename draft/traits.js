// Rasgos de la persona en su foto: piel, pelo, barba, lentes y puntos de la cara. Todo ocurre en el dispositivo.
import { cut, lab } from './split.js';
import { KIND, faceMesh, regions } from './vision.js';
import { HAIRC } from './catalog.js';

const mid = (l, q = 0.5) => (l.length ? l.slice().sort((a, b) => a - b)[Math.min(l.length - 1, Math.floor(l.length * q))] : 0), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const data = (c) => c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, c.width, c.height).data;
const med3 = (l, q) => [0, 1, 2].map((k) => mid(l.map((p) => p[k]), q)), hex = (c) => '#' + c.map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
const parse = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

/** La luz del cuarto: las zonas claras y casi grises del fondo deberían verse blancas. Devuelve cuánto corregir cada color. */
export function lightOf(d, l, n) {
  const L = []; for (let i = 0; i < n; i += 5) if (l[KIND.bg].d[i] > 0.9) { const p = [d[i * 4], d[i * 4 + 1], d[i * 4 + 2]], q = lab(...p); if (q[0] > 62 && q[0] < 98 && Math.hypot(q[1], q[2]) < 24) L.push([...p, q[0]]); }
  if (L.length < n / 5 * 0.04) return [1, 1, 1]; const cut0 = mid(L.map((p) => p[3]), 0.5), w = med3(L.filter((p) => p[3] >= cut0)), y = w[0] * 0.3 + w[1] * 0.59 + w[2] * 0.11, up = clamp(222 / y, 0.95, 1.12);
  return w.map((v) => clamp((y / v) ** 0.6, 0.86, 1.2) * up);
}
export const fixLight = (c, g) => c.map((v, k) => clamp(v * g[k], 0, 255));

/** Corrige la luz sin volver la piel rosada: se detiene cuando el tono deja de parecer piel. */
function natural(c, g) { for (let t = 1; t >= 0; t -= 0.1) { const r = fixLight(c, g.map((v) => v ** t)), q = lab(...r); if (t < 0.05 || Math.atan2(q[2], q[1]) * 180 / Math.PI > 52) return r; } return c; }
/** Devuelve null si no hay una cara con suficiente detalle. */
export async function traits(photo, onStep) {
  const k0 = Math.min(1, 1024 / Math.max(photo.width, photo.height)), a = cut(photo, 0, 0, photo.width, photo.height, Math.round(photo.width * k0), Math.round(photo.height * k0)), A = await regions(a, onStep), w0 = a.width, h0 = a.height, da = data(a); onStep?.('face');
  const light = lightOf(da, A, w0 * h0);
  // la cara más grande entre las zonas de piel de cara
  const seen = new Uint8Array(w0 * h0); let B = null; for (let i = 0; i < seen.length; i++) { if (seen[i] || A[KIND.face].d[i] < 0.5) continue; const st = [i], b = { n: 0, x0: w0, x1: 0, y0: h0, y1: 0 }; seen[i] = 1; while (st.length) { const j = st.pop(), x = j % w0, y = (j / w0) | 0; b.n++; b.x0 = Math.min(b.x0, x); b.x1 = Math.max(b.x1, x); b.y0 = Math.min(b.y0, y); b.y1 = Math.max(b.y1, y); for (const [q, ok] of [[j - 1, x > 0], [j + 1, x < w0 - 1], [j - w0, y > 0], [j + w0, y < h0 - 1]]) if (ok && !seen[q] && A[KIND.face].d[q] >= 0.5) { seen[q] = 1; st.push(q); } } if (!B || b.n > B.n) B = b; }
  if (!B || B.n < 40) return null;
  const s = Math.max(B.y1 - B.y0, B.x1 - B.x0) * 3 / k0, cx = (B.x0 + B.x1) / 2 / k0, cy = (B.y0 + B.y1) / 2 / k0, X = cx - s / 2, Y = cy - s * 0.46, N = 768, c = cut(photo, X, Y, s, s, N, N);
  const near = cut(photo, cx - s * 0.36, cy - s * 0.38, s * 0.72, s * 0.72, N, N), m1 = await faceMesh(near, onStep); if (!m1) return null;
  const p = m1.map(([x, y]) => [(x / N * 0.72 + 0.14) * N, (y / N * 0.72 + 0.08) * N]), l = await regions(c), d = data(c), at = (i) => [d[i * 4], d[i * 4 + 1], d[i * 4 + 2]];
  const avg = (ids) => ids.reduce((q, i) => [q[0] + p[i][0] / ids.length, q[1] + p[i][1] / ids.length], [0, 0]), R = avg([33, 133, 159, 145]), L = avg([263, 362, 386, 374]), top = p[10], chin = p[152], fh = Math.hypot(top[0] - chin[0], top[1] - chin[1]), fw = Math.hypot(p[454][0] - p[234][0], p[454][1] - p[234][1]), e = Math.hypot(L[0] - R[0], L[1] - R[1]);
  const patch = (ids, r = fh * 0.035) => { const o = []; for (const i of ids) for (let y = -r; y <= r; y += 1.5) for (let x = -r; x <= r; x += 1.5) { const j = Math.round(p[i][1] + y) * N + Math.round(p[i][0] + x); if (j >= 0 && j < N * N && l[KIND.face].d[j] > 0.5) o.push(at(j)); } return o; }, bright = (ids) => lab(...med3(patch(ids)))[0];
  // piel: mejillas y nariz
  const cr = patch([50, 101, 205, 117]), cl = patch([280, 330, 425, 346]), skin = med3([...cr, ...cl, ...patch([4, 5, 195])], 0.55), Y1 = (q) => { const v = q.map((t) => (t / 255) ** 2.2); return v[0] * 0.21 + v[1] * 0.72 + v[2] * 0.07; }, slope = clamp(Math.log((Y1(med3(cl)) + 0.01) / (Y1(med3(cr)) + 0.01)) / 1.1, -0.6, 0.6), arms = []; for (let i = 0; i < w0 * h0; i += 3) if (A[KIND.body].d[i] > 0.9) arms.push([da[i * 4], da[i * 4 + 1], da[i * 4 + 2]]);
  const ar = arms.length > 60 ? med3(arms, 0.6) : skin, mix = skin.map((v, k) => v * 0.75 + ar[k] * 0.25), t0 = natural(mix, light), tone = t0.map((v) => v * Math.min(1, 235 / Math.max(...t0)));
  // pelo
  const hy = [], hx = [], hc = []; let hn = 0, fn = 0, fringe = 0; for (let y = 0; y < N; y += 2) for (let x = 0; x < N; x += 2) { const i = y * N + x; if (l[KIND.face].d[i] > 0.5) fn++; if (l[KIND.hair].d[i] > 0.5 && Math.abs(x - cx2()) < fw * 1.6) { hn++; hy.push(y); if (y < R[1]) hx.push(x); if (l[KIND.hair].d[i] > 0.9) hc.push(at(i)); if (Math.abs(x - top[0]) < fw * 0.25 && y > top[1] + fh * 0.06 && y < R[1]) fringe++; } }
  function cx2() { return (p[234][0] + p[454][0]) / 2; }
  const H = { share: hn / Math.max(1, fn), tall: (top[1] - mid(hy, 0.01)) / fh, wide: hx.length ? (mid(hx, 0.98) - mid(hx, 0.02)) / fw : 0, low: hy.length ? (mid(hy, 0.95) - chin[1]) / fh : -1, fringe: fringe * 4 / (fw * 0.5 * fh * 0.2) };
  const hair = H.share < 0.07 ? null : H.low > 0.3 ? 'long01' : H.low > -0.12 ? 'bob02' : H.wide > 1.4 && H.tall > 0.4 ? (hc.length && lab(...med3(hc))[0] < 28 ? 'afro01' : 'short02') : H.fringe > 0.45 ? 'short02' : H.tall > 0.17 ? 'short01' : 'short04';
  let hairColor = HAIRC[0]; if (hc.length > 20) { const q = lab(...fixLight(med3(hc, 0.45), light)); q[0] *= 0.8; let b = 1e9; for (const h of HAIRC) { const t = lab(...parse(h)), v = Math.hypot(t[0] - q[0], (t[1] - q[1]) * 0.8, (t[2] - q[2]) * 0.8); if (v < b) { b = v; hairColor = h; } } }
  // barba: cuánto más oscura es cada zona que las mejillas
  const ref = lab(...skin)[0], D = { chin: ref - bright([200, 199, 175]), jaw: ref - (bright([136, 150, 172]) + bright([365, 379, 397])) / 2, side: ref - (bright([58, 132, 215]) + bright([288, 361, 435])) / 2, lip: ref - bright([165, 167, 391, 393]) };
  let bottom = 0; for (let y = Math.round(chin[1]); y < N; y++) if (l[KIND.face].d[y * N + Math.round(chin[0])] > 0.5) bottom = y; else break; const past = Math.max(0, bottom - chin[1]) / fh, need = Math.max(6, ref * 0.15);
  const beard = D.chin > need && D.jaw > need * 0.9 ? 1 : D.chin > need && D.lip > need * 0.6 ? 2 : D.lip > need * 1.2 && D.chin < need * 0.6 ? 3 : 0, dark = beard === 3 ? D.lip : beard === 1 ? (D.chin + D.jaw) / 2 : D.chin, power = beard ? clamp(0.35 + (dark - need) / (ref * 0.35) * 0.6, 0.35, 0.95) : 0, long = beard && power > 0.45 ? clamp(0.003 + past * 0.045, 0.003, 0.014) : 0;
  // lentes: accesorio alrededor de los ojos
  let g = 0; const gc = [], band = [], low = { r: [], l: [] }; for (let y = Math.round(R[1] - e * 0.55); y < R[1] + e * 0.6; y++) for (let x = Math.round(R[0] - e * 0.6); x < L[0] + e * 0.6; x++) { const i = y * N + x; if (i < 0 || i >= N * N) continue; const v = l[KIND.other].d[i]; if (v > 0.35) { g++; band.push(y); gc.push(at(i)); } }
  const gs = g / (e * e), glasses = gs > 0.09 ? frameOf() : null;
  function frameOf() {
    // debajo de cada ojo, el aro es la línea más oscura: su altura dice qué tan alto es el lente
    const line = (q, s) => { const o = []; for (let k = -0.18; k <= 0.18; k += 0.03) { let b = 0, v0 = 0; for (let t = 0.22; t < 0.62; t += 0.015) { const f = (u) => { const i = Math.round(q[1] + u * e) * N + Math.round(q[0] + k * e); return lab(...at(i))[0]; }, v = (f(t - 0.09) + f(t + 0.09)) / 2 - f(t); if (v > v0) { v0 = v; b = t; } } if (v0 > ref * 0.05) o.push(b); } return o.length > 5 ? mid(o) : 0; }, h = Math.max(line(R), line(L)), dk = gc.sort((u, v) => u[0] + u[1] + u[2] - v[0] - v[1] - v[2]).slice(0, Math.max(6, gc.length * 0.3 | 0)), col = fixLight(med3(dk), light), q = lab(...col);
    return { frame: h > 0.47 ? 'round' : h > 0.39 ? 'square' : 'rect', color: q[0] < 46 && Math.hypot(q[1], q[2]) < 19 ? '#17161a' : hex(col.map((v) => v * 0.75)), thin: q[0] > 55 ? 1 : 0, h };
  }
  const u = (q) => [clamp(q[0] / N, 0.01, 0.99), clamp(q[1] / N, 0.01, 0.99)], z = cut(photo, X, Y, s, s, ...(() => { const t = Math.round(clamp(s, 700, 1800)); return [t, t]; })());
  return { photo: z, pts: [R, L, p[4], p[61], p[291], chin, p[234], p[454]].map(u), tone: tone.map(Math.round), skin: skin.map(Math.round), slope, sharp: sm(35, 130, e / N * s), light, hair, hairColor, beard: beard ? { kind: beard, power, length: long } : null, glasses, debug: { H, D, need, ref, past, gs, e: e / N * s } };
}
