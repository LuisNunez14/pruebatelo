// Prendas paramétricas: se cortan sobre la malla del cuerpo ya ajustada a las medidas
// de la persona, se separan de la piel según la holgura real y se dejan caer.
import * as T from 'three';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const NECK = { alto: [0.066, 0.02, 0.068], camisa: [0.07, 0.035, 0.074], redondo: [0.08, 0.05, 0.085], v: [0.08, 0.05, 0.085], amplio: [0.112, 0.09, 0.112] };
const NB = 72;          // sectores alrededor del cuerpo
const DY = 0.01;        // alto de cada rebanada, en metros

/** Todo lo que no cambia con las medidas: triángulos, pesos y zona de cada vértice. */
const zoneKind = (z) => /Arm|Hand/.test(z) ? 'arm' : /Head|Eye/.test(z) ? 'head' : /Foot|Toe/.test(z) ? 'foot' : /Leg/.test(z) ? 'leg' : z ? 'torso' : '';
function skinNormals(P, t) {
  const n = new Float32Array(P.length);
  for (let i = 0; i < t.length; i += 3) { const a = t[i] * 3, b = t[i + 1] * 3, c = t[i + 2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; for (const q of [a, b, c]) { n[q] += x; n[q + 1] += y; n[q + 2] += z; } }
  for (let i = 0; i < n.length; i += 3) { const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1; n[i] /= l; n[i + 1] /= l; n[i + 2] /= l; }
  return n;
}
export class BodyMap {
  constructor(pkg, H) {
    this.pkg = pkg;
    const mh = this.mh = Uint16Array.from(pkg.body.attributes._MH.array);
    this.names = pkg.manifest.bones.map((b) => b.name.replace('mixamorig:', ''));
    const J = pkg.body.attributes.JOINTS_0.array, W = H.toFloat(pkg.body.attributes.WEIGHTS_0);
    const N = this.N = pkg.manifest.vertexCount;
    this.si = new Uint16Array(N * 4); this.sw = new Float32Array(N * 4);
    this.zone = new Array(N).fill('');
    this.isBody = new Uint8Array(N);
    for (let i = 0; i < mh.length; i++) {
      const v = mh[i]; if (this.isBody[v]) continue;
      this.isBody[v] = 1;
      let best = 0;
      for (let k = 0; k < 4; k++) {
        this.si[v * 4 + k] = J[i * 4 + k]; this.sw[v * 4 + k] = W[i * 4 + k];
        if (W[i * 4 + k] > W[i * 4 + best]) best = k;
      }
      this.zone[v] = this.names[J[i * 4 + best]];
    }
    this.tris = new Uint16Array(pkg.body.index.length);
    for (let i = 0; i < this.tris.length; i++) this.tris[i] = mh[pkg.body.index[i]];
    const nb = Array.from({ length: N }, () => new Set());
    for (let i = 0; i < this.tris.length; i += 3) {
      const [a, b, c] = [this.tris[i], this.tris[i + 1], this.tris[i + 2]];
      nb[a].add(b).add(c); nb[b].add(a).add(c); nb[c].add(a).add(b);
    }
    this.nb = nb.map((s) => [...s]);
    this.kind = this.zone.map(zoneKind);
    this.smoothWeight(pkg);
  }

  /** Peso por encima del rango del modelo: el mismo cambio, pero suavizado, para que el cuerpo crezca parejo y sin bultos. */
  smoothWeight(pkg) {
    const N = this.N, B = pkg.base, body = []; for (let v = 0; v < N; v++) if (this.isBody[v]) body.push(v);
    // los vértices auxiliares que guían la ropa copian a sus tres vecinos de la piel (buscados por altura)
    const up = body.slice().sort((a, b) => B[a * 3 + 1] - B[b * 3 + 1]), ys = Float32Array.from(up, (v) => B[v * 3 + 1]), near = [];
    for (let v = 0; v < N; v++) if (!this.isBody[v]) {
      const x = B[v * 3], y = B[v * 3 + 1], z = B[v * 3 + 2], best = [[9, 0], [9, 0], [9, 0]];
      let lo = 0, hi = ys.length; while (lo < hi) { const m = (lo + hi) >> 1; if (ys[m] < y) lo = m + 1; else hi = m; }
      const see = (i) => { const q = up[i], d = (B[q * 3] - x) ** 2 + (ys[i] - y) ** 2 + (B[q * 3 + 2] - z) ** 2; if (d < best[2][0]) { best[2] = [d, q]; best.sort((a, b) => a[0] - b[0]); } };
      for (let i = lo; i < up.length && (ys[i] - y) ** 2 < best[2][0]; i++) see(i);
      for (let i = lo - 1; i >= 0 && (ys[i] - y) ** 2 < best[2][0]; i--) see(i);
      near.push([v, best]);
    }
    this.near3 = near;
    const at = new Uint32Array(body.length + 1), list = []; body.forEach((v, i) => { list.push(...this.nb[v]); at[i + 1] = list.length; }); const nb = Uint16Array.from(list);
    let out; for (const g of 'FM') {
      const m = pkg.morphs.get('macro/weightUp' + g); if (!m) continue;
      let D = new Float32Array(N * 3); for (let i = 0; i < m.idx.length; i++) for (let k = 0; k < 3; k++) D[m.idx[i] * 3 + k] = m.d[i * 3 + k] * m.scale;
      // grosor parejo hacia afuera de la piel: el cuerpo engorda sin hundirse ni arrugarse
      const smooth = (F, it) => { let G = F.slice(); while (it--) { for (let i = 0; i < body.length; i++) { const v = body[i] * 3, n = 0.6 / (at[i + 1] - at[i]); let x = 0, y = 0, z = 0; for (let k = at[i]; k < at[i + 1]; k++) { const q = nb[k] * 3; x += F[q]; y += F[q + 1]; z += F[q + 2]; } G[v] = F[v] * 0.4 + x * n; G[v + 1] = F[v + 1] * 0.4 + y * n; G[v + 2] = F[v + 2] * 0.4 + z * n; } [F, G] = [G, F]; } return F; };
      out ??= smooth(skinNormals(B, this.tris), 30);
      const th = new Float32Array(N * 3); for (const v of body) { const l = Math.hypot(out[v * 3], out[v * 3 + 1], out[v * 3 + 2]) || 1; th[v * 3] = Math.max(0, (D[v * 3] * out[v * 3] + D[v * 3 + 1] * out[v * 3 + 1] + D[v * 3 + 2] * out[v * 3 + 2]) / l); }
      const t2 = smooth(th, 90); for (const v of body) { const l = Math.hypot(out[v * 3], out[v * 3 + 1], out[v * 3 + 2]) || 1; for (let k = 0; k < 3; k++) D[v * 3 + k] = out[v * 3 + k] / l * t2[v * 3] * (k === 1 ? 0.5 : 1); }
      for (const [v, l] of near) for (let k = 0; k < 3; k++) { let t = 0, w = 0; for (const [d, q] of l) { const x = 1 / (d + 1e-6); t += D[q * 3 + k] * x; w += x; } D[v * 3 + k] = t / w; }
      pkg.morphs.set('macro/weightExtra' + g, { idx: Uint16Array.from({ length: N }, (_, i) => i), d: D, scale: 1 });
    }
  }

  /** Para cada punto de una prenda del paquete, el vértice del cuerpo más cercano de la misma zona (brazo, pierna, torso). */
  nearest(pos, J, W, P) {
    const n = pos.length / 3, out = new Int32Array(n), by = {};
    for (let v = 0; v < this.N; v++) if (this.kind[v]) (by[this.kind[v]] ??= []).push(v);
    for (let i = 0; i < n; i++) {
      let b = 0; for (let k = 1; k < 4; k++) if (W[i * 4 + k] > W[i * 4 + b]) b = k;
      const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2]; let best = 9;
      for (const v of by[zoneKind(this.names[J[i * 4 + b]])]) { const o = v * 3, d = (P[o] - x) ** 2 + (P[o + 1] - y) ** 2 + (P[o + 2] - z) ** 2; if (d < best) { best = d; out[i] = v; } }
    }
    return out;
  }

  /** Referencias del cuerpo ya en pie sobre el suelo (P en metros). */
  measure(P) {
    const man = this.pkg.manifest, N = this.N;
    const joint = (n, end = 'head') => {
      const ids = man.bones[this.names.indexOf(n)][end], o = new T.Vector3();
      for (const i of ids) o.add(new T.Vector3(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]));
      return o.divideScalar(ids.length);
    };
    const nor = new Float32Array(N * 3), t = this.tris;
    const a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3();
    let top = 0;
    for (let i = 0; i < t.length; i += 3) {
      a.fromArray(P, t[i] * 3); b.fromArray(P, t[i + 1] * 3).sub(a); c.fromArray(P, t[i + 2] * 3).sub(a);
      b.cross(c);
      for (let k = 0; k < 3; k++) { const v = t[i + k] * 3; nor[v] += b.x; nor[v + 1] += b.y; nor[v + 2] += b.z; }
      top = Math.max(top, a.y);
    }
    for (let i = 0; i < N; i++) { a.fromArray(nor, i * 3).normalize().toArray(nor, i * 3); }
    const arms = {};
    for (const S of ['Left', 'Right']) {
      const s = joint(`${S}Arm`), e = joint(`${S}ForeArm`), w = joint(`${S}Hand`);
      arms[S] = { s, e, w, L1: s.distanceTo(e), L2: e.distanceTo(w) };
    }
    // posición a lo largo del brazo: 0 hombro, 1 muñeca
    const along = new Float32Array(N).fill(-1);
    for (let v = 0; v < N; v++) if (this.kind[v] === 'arm') {
      const A = arms[this.zone[v].startsWith('Left') ? 'Left' : 'Right'];
      a.fromArray(P, v * 3);
      const L = A.L1 + A.L2;
      const d1 = b.copy(A.e).sub(A.s), t1 = c.copy(a).sub(A.s).dot(d1) / (A.L1 * A.L1);
      const p1 = a.distanceTo(new T.Vector3().copy(A.s).addScaledVector(d1, Math.min(1, t1)));
      const d2 = new T.Vector3().copy(A.w).sub(A.e), t2 = new T.Vector3().copy(a).sub(A.e).dot(d2) / (A.L2 * A.L2);
      const p2 = a.distanceTo(new T.Vector3().copy(A.e).addScaledVector(d2, Math.max(0, t2)));
      along[v] = p1 < p2 ? (Math.min(1, t1) * A.L1) / L : (A.L1 + Math.max(0, t2) * A.L2) / L;
    }
    const hips = joint('Hips'), neck = joint('Neck'), head = joint('Head');
    const upL = joint('LeftUpLeg'), kneeL = joint('LeftLeg'), ankleL = joint('LeftFoot');
    // entrepierna: el punto más bajo del centro del cuerpo
    // se elige en el cuerpo base: en cuerpos grandes los muslos se tocan y engañan a la medida
    if (this.fork === undefined) { const B = this.pkg.base; let y = 9; for (let v = 0; v < N; v++) if (this.isBody[v] && this.kind[v] === 'torso' || this.kind[v] === 'leg') if (this.isBody[v] && Math.abs(B[v * 3]) < 0.004 && B[v * 3 + 1] < y) { y = B[v * 3 + 1]; this.fork = v; } }
    const crotch = Math.min(hips.y, P[this.fork * 3 + 1]);
    const waist = joint('Spine').y;
    const chest = joint('Spine2').y;
    const lm = { P, nor, along, arms, armLen: arms.Left.L1 + arms.Left.L2, hips, neck, head, top, crotch, waist, chest, hipJ: upL, knee: kneeL.y, ankle: ankleL.y, armpit: arms.Left.s.y - 0.07 };
    lm.torso = this.tubes(lm, (v) => this.kind[v] === 'torso' || (this.kind[v] === 'leg' && P[v * 3 + 1] > crotch - 0.02) || (this.kind[v] === 'arm' && along[v] < 0.06), 0);
    lm.both = this.tubes(lm, (v) => this.kind[v] === 'torso' || this.kind[v] === 'leg' || this.kind[v] === 'foot', 0);
    lm.legL = this.tubes(lm, (v) => (this.kind[v] === 'leg' || this.kind[v] === 'torso') && P[v * 3] > 0, 1);
    lm.legR = this.tubes(lm, (v) => (this.kind[v] === 'leg' || this.kind[v] === 'torso') && P[v * 3] < 0, -1);
    return lm;
  }

  /** Contorno convexo por rebanada: radio por sector alrededor de un centro. */
  tubes(lm, pick, side) {
    const { P } = lm, K = Math.ceil(lm.top / DY) + 1;
    const pts = Array.from({ length: K }, () => []);
    for (let i = 0; i < this.tris.length; i += 3) for (let e = 0; e < 3; e++) {
      const u = this.tris[i + e], v = this.tris[i + (e + 1) % 3];
      if (u > v || !pick(u) || !pick(v)) continue;
      const y0 = P[u * 3 + 1], y1 = P[v * 3 + 1], lo = Math.min(y0, y1), hi = Math.max(y0, y1);
      for (let k = Math.ceil(lo / DY); k <= hi / DY; k++) {
        if (k < 0 || k >= K) continue;
        const s = hi - lo < 1e-6 ? 0 : (k * DY - y0) / (y1 - y0);
        pts[k].push([P[u * 3] + (P[v * 3] - P[u * 3]) * s, P[u * 3 + 2] + (P[v * 3 + 2] - P[u * 3 + 2]) * s]);
      }
    }
    const R = new Float32Array(K * NB), C = new Float32Array(K * 2), girth = new Float32Array(K);
    for (let k = 0; k < K; k++) {
      const h = hull(pts[k]);
      if (h.length < 3) { girth[k] = 0; continue; }
      let x0 = 9, x1 = -9, z0 = 9, z1 = -9;
      for (const [x, z] of h) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
      const cx = side ? (x0 + x1) / 2 : 0, cz = (z0 + z1) / 2;
      C[k * 2] = cx; C[k * 2 + 1] = cz;
      for (let j = 0; j < h.length; j++) { const q = h[(j + 1) % h.length]; girth[k] += Math.hypot(q[0] - h[j][0], q[1] - h[j][1]); }
      for (let j = 0; j < NB; j++) R[k * NB + j] = ray(h, cx, cz, (j / NB) * 2 * Math.PI);
    }
    // rellena rebanadas vacías con la vecina
    for (let k = 1; k < K; k++) if (!girth[k] && girth[k - 1]) copyRow(R, C, girth, k - 1, k);
    for (let k = K - 2; k >= 0; k--) if (!girth[k] && girth[k + 1]) copyRow(R, C, girth, k + 1, k);
    return { R, C, girth, K };
  }
}
function copyRow(R, C, g, a, b) { R.copyWithin(b * NB, a * NB, a * NB + NB); C[b * 2] = C[a * 2]; C[b * 2 + 1] = C[a * 2 + 1]; g[b] = g[a]; }
function hull(p) {
  if (p.length < 3) return p;
  p = [...p].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const q of p) { while (lo.length > 1 && cr(lo.at(-2), lo.at(-1), q) <= 0) lo.pop(); lo.push(q); }
  for (const q of p.reverse()) { while (up.length > 1 && cr(up.at(-2), up.at(-1), q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
function ray(h, cx, cz, a) {
  const dx = Math.sin(a), dz = Math.cos(a);
  let r = 0;
  for (let i = 0; i < h.length; i++) {
    const p = h[i], q = h[(i + 1) % h.length], ex = q[0] - p[0], ez = q[1] - p[1], den = dx * ez - dz * ex;
    if (Math.abs(den) < 1e-9) continue;
    const t = ((p[0] - cx) * ez - (p[1] - cz) * ex) / den, s = ((p[0] - cx) * dz - (p[1] - cz) * dx) / den;
    if (t > 0 && s > -1e-4 && s < 1.0001) r = Math.max(r, t);
  }
  return r;
}
/** Contorno del cuerpo (m) en una altura. */
export const girthAt = (tube, y) => tube.girth[clamp(Math.round(y / DY), 0, tube.K - 1)];

/** Radios de la tela: la tela cae desde lo más ancho, y nunca entra en el cuerpo. */
function drape(tube, yTop, yBot, easeAt, fall, under) {
  const { K } = tube, out = Float32Array.from(tube.R);
  const kt = clamp(Math.round(yTop / DY), 0, K - 1), kb = clamp(Math.floor(yBot / DY), 0, K - 1);
  const B = Float32Array.from(tube.R);
  for (let it = 0; it < 7; it++) { const b = Float32Array.from(B); for (let k = Math.max(1, kb); k < Math.min(K - 1, kt + 2); k++) for (let j = 0; j < NB; j++) B[k * NB + j] = (b[k * NB + j] * 2 + b[(k - 1) * NB + j] + b[(k + 1) * NB + j] + b[k * NB + (j + 1) % NB] * 1.5 + b[k * NB + (j + NB - 1) % NB] * 1.5) / 7; }
  for (let k = kt; k >= kb; k--) {
    const e = easeAt(k * DY);
    for (let j = 0; j < NB; j++) {
      let r = Math.max(B[k * NB + j] + e, tube.R[k * NB + j] + Math.min(e, 0.0015)); if (under) r = Math.max(r, under[k * NB + j] + 0.004);
      if (k < kt) r = Math.max(r, r + (out[(k + 1) * NB + j] - r) * fall);
      out[k * NB + j] = r;
    }
  }
  return out;
}
const sample = (R, tube, y, a) => {
  const k = clamp(y / DY, 0, tube.K - 1.001), k0 = Math.floor(k), f = k - k0;
  let j = (a / (2 * Math.PI)) * NB; j = ((j % NB) + NB) % NB;
  const j0 = Math.floor(j), j1 = (j0 + 1) % NB, g = j - j0;
  const row = (q) => R[q * NB + j0] * (1 - g) + R[q * NB + j1] * g;
  return row(k0) * (1 - f) + row(k0 + 1) * f;
};
const centre = (tube, y) => { const k = clamp(Math.round(y / DY), 0, tube.K - 1); return [tube.C[k * 2], tube.C[k * 2 + 1]]; };

/** Ruido suave para pliegues. */
const wave = (x, y, z) => Math.sin(x * 23 + Math.sin(y * 9 + z * 17) * 1.7) * 0.5 + Math.sin(z * 31 - y * 6 + Math.sin(x * 19) * 1.3) * 0.5;

/**
 * Construye la geometría de una prenda.
 * s: { base, sleeve 0..1, length 0..1, neck, ease (m de radio), hem, min }
 */
export function buildGarment(map, lm, s) {
  const { P, nor, along } = lm, { N, kind } = map;
  const f = new Float32Array(N).fill(-1), neckD = new Float32Array(N).fill(9);
  const ease = Math.max(s.min ?? 0.006, s.ease ?? 0.012), min = s.min ?? 0.006;
  let yTop = lm.top, yBot = 0;
  const upper = s.base === 'top' || s.base === 'dress';

  if (upper) {
    const hem = s.base === 'dress' ? lm.waist - 0.04 : Math.max(T.MathUtils.lerp(lm.waist + 0.02, lm.crotch, s.length ?? 0.6), lm.crotch + ((s.length ?? 0.6) > 0.9 ? 0 : 0.06)); // el borde no baja entre las piernas
    yBot = hem; yTop = lm.neck.y;
    const c = lm.neck.clone(); c.y += 0.012; c.z += 0.012;
    const sl = (s.sleeve ?? 0.3);
    for (let v = 0; v < N; v++) {
      if (!map.isBody[v] || kind[v] === 'head' || kind[v] === 'foot') continue;
      const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2];
      // abertura del cuello: elipsoide alrededor de la base del cuello
      const [rx, ry, rz] = NECK[s.neck] ?? NECK.redondo, dy = Math.min(0, y - c.y);
      let nd = (Math.hypot(x / rx, dy / ry, (z - c.z) / rz) - 1) * Math.min(rx, rz);
      if (s.neck === 'v' && z > c.z) nd = Math.min(nd, (c.y - 0.15 + Math.abs(x) * 1.9 - y) * 0.46);
      if (sl <= 0) { const A = lm.arms[x > 0 ? 'Left' : 'Right'].s; nd = Math.min(nd, Math.hypot((x - A.x) * 1.15, y - A.y + 0.012, (z - A.z) * 0.8) - 0.078); }
      neckD[v] = nd;
      let d = Math.min(nd, y - hem);
      if (kind[v] === 'arm') d = Math.min(nd, sl > 0 ? (Math.min(sl, 0.985) - along[v]) * lm.armLen : along[v] * lm.armLen > 0.035 ? -1 : 9);
      f[v] = d;
    }
  } else if (s.base === 'bottom') {
    const w = T.MathUtils.lerp(lm.hips.y, lm.waist, 0.72), end = T.MathUtils.lerp(lm.crotch - 0.05, lm.ankle + 0.012, s.length ?? 1);
    yTop = w; yBot = end;
    for (let v = 0; v < N; v++) {
      if (!map.isBody[v] || kind[v] === 'arm' || kind[v] === 'head') continue;
      const y = P[v * 3 + 1];
      neckD[v] = w - y;
      f[v] = Math.min(w - y, y - end);
    }
  } else if (s.base === 'sock') {
    const up = T.MathUtils.lerp(lm.ankle + 0.01, lm.knee - 0.03, s.length ?? 0.4);
    yTop = up;
    for (let v = 0; v < N; v++) if (map.isBody[v] && (kind[v] === 'foot' || kind[v] === 'leg')) f[v] = up - P[v * 3 + 1];
  } else if (s.base === 'cap') {
    const y0 = lm.top - 0.105, n = new T.Vector3(0, 1, -0.16).normalize();
    for (let v = 0; v < N; v++) if (map.isBody[v] && kind[v] === 'head') f[v] = (P[v * 3 + 1] - y0) * n.y + (P[v * 3 + 2] - 0.02) * n.z;
  } else if (s.base === 'glove') {
    for (let v = 0; v < N; v++) if (map.isBody[v] && kind[v] === 'arm') f[v] = (along[v] - 0.96) * lm.armLen;
  }

  // 1. separa la tela del cuerpo
  const Q = Float32Array.from(P), used = [];
  for (let v = 0; v < N; v++) if (f[v] > -0.06 && map.isBody[v]) used.push(v);
  const fall = clamp((ease - 0.006) / 0.03, 0, 1);
  const legDrape = {};
  let bodyD = null;
  if (upper) bodyD = drape(lm.torso, lm.armpit, yBot - 0.03, (y) => ease + (s.base === 'top' ? 0.007 * smooth(lm.waist + 0.06, lm.waist - 0.02, y) : 0), 0.55 + 0.45 * fall, s.under);
  if (s.base === 'bottom') {
    const cuff = s.hem ?? 0;
    const e = (y) => ease + cuff * smooth(lm.knee + 0.12, yBot, y);
    legDrape.L = drape(lm.legL, lm.crotch, yBot - 0.03, e, s.leg ?? 0.8);
    legDrape.R = drape(lm.legR, lm.crotch, yBot - 0.03, e, s.leg ?? 0.8);
    legDrape.H = drape(lm.torso, yTop + 0.02, lm.crotch - 0.02, () => Math.min(ease, 0.007), 0.3);
  }
  for (const v of used) {
    const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2], o = v * 3;
    let e = ease;
    if (s.base === 'sock' || s.base === 'glove') e = min;
    if (s.base === 'cap') e = 0.019;
    if (upper) e = kind[v] === 'arm' ? Math.max(min, ease * (0.55 + 0.75 * clamp(along[v] / Math.max(0.2, s.sleeve || 0.2)))) : Math.max(min, Math.min(ease, 0.012));
    let q = [x + nor[o] * e, y + nor[o + 1] * e * 0.6, z + nor[o + 2] * e];
    if (upper && kind[v] !== 'arm') {
      const t = 1 - smooth(lm.armpit - 0.05, lm.armpit + 0.03, y);
      if (t > 0) {
        const [cx, cz] = centre(lm.torso, y), a = Math.atan2(x - cx, z - cz), r = sample(bodyD, lm.torso, y, a);
        q = [q[0] + (cx + Math.sin(a) * r - q[0]) * t, y, q[2] + (cz + Math.cos(a) * r - q[2]) * t];
      }
    }
    if (s.base === 'bottom') {
      const S = x >= 0 ? 'L' : 'R', tb = x >= 0 ? lm.legL : lm.legR;
      const t = 1 - smooth(lm.crotch - 0.07, lm.crotch - 0.005, y);
      const [cx, cz] = centre(tb, y), a = Math.atan2(x - cx, z - cz), r = sample(legDrape[S], tb, y, a);
      let lx = cx + Math.sin(a) * r; const lz = cz + Math.cos(a) * r;
      lx = x >= 0 ? Math.max(0.003, lx) : Math.min(-0.003, lx);
      const [hx, hz] = centre(lm.torso, y), b = Math.atan2(x - hx, z - hz), R = sample(legDrape.H, lm.torso, y, b);
      const up = smooth(lm.crotch + 0.0, lm.crotch + 0.09, y), hq = [hx + Math.sin(b) * R, hz + Math.cos(b) * R];
      const m = [q[0] + (hq[0] - q[0]) * up, q[2] + (hq[1] - q[2]) * up];
      q = [m[0] + (lx - m[0]) * t, y, m[1] + (lz - m[1]) * t];
    }
    Q[o] = q[0]; Q[o + 1] = q[1]; Q[o + 2] = q[2];
  }
  // 2. alisa (la tela no copia cada músculo) sin entrar en la piel
  const inUse = new Uint8Array(N); used.forEach((v) => { inUse[v] = 1; });
  const floor = min;
  const rounds = { sock: 1, glove: 0, cap: 14, bottom: 6 }[s.base] ?? 9;
  for (let it = 0; it < rounds; it++) {
    const Z = Float32Array.from(Q);
    for (const v of used) {
      let n = 0, ax = 0, ay = 0, az = 0;
      for (const w of map.nb[v]) if (inUse[w]) { ax += Z[w * 3]; ay += Z[w * 3 + 1]; az += Z[w * 3 + 2]; n++; }
      if (n < 4) continue;
      const o = v * 3, k = 0.5;
      Q[o] += (ax / n - Z[o]) * k; if (!(upper && P[o + 1] < lm.armpit && kind[v] !== 'arm') && s.base !== 'bottom') Q[o + 1] += (ay / n - Z[o + 1]) * k * 0.5; Q[o + 2] += (az / n - Z[o + 2]) * k;
      const d = (Q[o] - P[o]) * nor[o] + (Q[o + 1] - P[o + 1]) * nor[o + 1] + (Q[o + 2] - P[o + 2]) * nor[o + 2];
      const min = upper && kind[v] === 'torso' && ease > 0.011 && P[o + 1] < lm.armpit + 0.02 ? 0.002 : floor;
      if (d < min) { Q[o] += nor[o] * (min - d); Q[o + 1] += nor[o + 1] * (min - d); Q[o + 2] += nor[o + 2] * (min - d); }
      if (s.base === 'bottom' && P[o + 1] < lm.crotch - 0.01) Q[o] = P[o] >= 0 ? Math.max(0.002, Q[o]) : Math.min(-0.002, Q[o]);
    }
  }
  // 3. pliegues grandes de la tela suelta
  const amp = s.base === 'sock' || s.base === 'glove' || s.base === 'cap' ? 0 : clamp(ease * 0.16, 0.0012, 0.006);
  if (amp) for (const v of used) {
    const o = v * 3, h = wave(P[o] * 1.2, P[o + 1] * 1.6, P[o + 2] * 1.2) * amp;
    Q[o] += nor[o] * Math.max(h, -amp * 0.5); Q[o + 2] += nor[o + 2] * Math.max(h, -amp * 0.5);
  }

  if (upper && s.under) for (const v of used) if (kind[v] !== 'arm' && P[v * 3 + 1] < lm.waist + 0.08) { const o = v * 3;[Q[o], Q[o + 2]] = pushOut(lm, s.under, Q[o], Q[o + 1], Q[o + 2]); }

  // 4. corta limpio por la línea f = 0
  const g = new Mesh();
  const vid = new Map();
  const whole = (v) => {
    let id = vid.get(v);
    if (id === undefined) { id = g.add([Q[v * 3], Q[v * 3 + 1], Q[v * 3 + 2]], [P[v * 3], P[v * 3 + 1], P[v * 3 + 2]], weightsOf(map, v), f[v], neckD[v], v); vid.set(v, id); }
    return id;
  };
  const cut = (a, b) => { // a dentro, b fuera
    const key = a * 65536 + b;
    let id = vid.get('c' + key);
    if (id === undefined) {
      const t = f[a] / (f[a] - f[b]), mix = (A) => [0, 1, 2].map((k) => A[a * 3 + k] + (A[b * 3 + k] - A[a * 3 + k]) * t);
      id = g.add(mix(Q), mix(P), blend(weightsOf(map, a), weightsOf(map, b), t), 0, neckD[a] + (neckD[b] - neckD[a]) * t, a);
      vid.set('c' + key, id);
    }
    return id;
  };
  const t = map.tris;
  for (let i = 0; i < t.length; i += 3) {
    const v = [t[i], t[i + 1], t[i + 2]], ins = v.map((x) => f[x] > 0), n = ins.filter(Boolean).length;
    if (!n) continue;
    if (n === 3) g.tri(whole(v[0]), whole(v[1]), whole(v[2]));
    else if (n === 1) { const k = ins.indexOf(true), a = v[k], b = v[(k + 1) % 3], c = v[(k + 2) % 3]; g.tri(whole(a), cut(a, b), cut(a, c), true); g.edge(cut(a, b), cut(a, c)); }
    else { const k = ins.indexOf(false), c = v[k], a = v[(k + 1) % 3], b = v[(k + 2) % 3]; const ca = cut(a, c), cb = cut(b, c); g.tri(whole(a), whole(b), cb); g.tri(whole(a), cb, ca); g.edge(cb, ca); }
  }
  g.smoothEdges(upper ? 8 : 3);
  if (s.base === 'dress') skirt(g, map, lm, { from: yBot + 0.014, to: T.MathUtils.lerp(lm.crotch - 0.08, lm.ankle + 0.04, s.length ?? 0.4), ease, flare: s.hem ?? 0.05 });
  if (s.neck === 'camisa' || s.neck === 'alto') collar(g, lm, s.neck === 'alto' ? 0.035 : 0.034, s.neck === 'camisa');
  if (s.hood) hood(g, lm, map);
  if (s.base === 'cap' && s.brim !== false) brim(g, lm, map);
  g.thicken(s.base === 'sock' || s.base === 'glove' ? 0.0015 : 0.004);
  if (s.base === 'dress') g.edgeD = g.edgeD.map((d, i) => g.src[i] >= 0 && g.rest[i * 3 + 1] < lm.armpit && map.kind[g.src[i]] !== 'arm' ? 9 : d);
  const cover = new Float32Array(N); for (let v = 0; v < N; v++) cover[v] = f[v];
  if (s.base === 'dress') for (let v = 0; v < N; v++) if (map.isBody[v] && kind[v] === 'leg') cover[v] = 0;
  return { geo: g.geometry(), cover, sizes: { yTop, yBot } };
}

/** Falda suelta (sin pantalón debajo). */
export function buildSkirt(map, lm, s) {
  const g = new Mesh(), top = T.MathUtils.lerp(lm.hips.y, lm.waist, 0.85);
  skirt(g, map, lm, { from: top, to: T.MathUtils.lerp(lm.crotch - 0.08, lm.ankle + 0.04, s.length ?? 0.3), ease: Math.max(0.007, s.ease ?? 0.01), flare: s.hem ?? 0.06 });
  g.thicken(0.004);
  return { geo: g.geometry(), cover: new Float32Array(map.N).fill(-1), sizes: { yTop: top, yBot: 0 } };
}
function skirt(g, map, lm, { from, to, ease, flare }) {
  const M = 96, rows = Math.max(8, Math.round((from - to) / 0.018)), R = drape(lm.both, from + 0.01, to, () => ease, 0.94);
  const I = (n) => map.names.indexOf(n), ids = [];
  for (let k = 0; k <= rows; k++) {
    const t = k / rows, y = from + (to - from) * t, [cx, cz] = centre(lm.both, y), row = [];
    for (let j = 0; j < M; j++) {
      const a = (j / M) * 2 * Math.PI, folds = Math.cos(a * 11 + Math.sin(a * 3) * 0.9) * 0.14 * flare * t;
      const r = sample(R, lm.both, y, a) + flare * t * t * 0.7 + flare * t * 0.3 + Math.max(folds, -0.004);
      const x = cx * 0 + Math.sin(a) * r, z = cz + Math.cos(a) * r;
      const leg = 0.85 * smooth(0.05, 0.6, t), l = smooth(-0.09, 0.09, x), low = leg * 0.35 * smooth(lm.knee + 0.05, lm.knee - 0.15, y);
      const w = [[I('Hips'), 1 - leg], [I('LeftUpLeg'), (leg - low) * l], [I('RightUpLeg'), (leg - low) * (1 - l)], [l > 0.5 ? I('LeftLeg') : I('RightLeg'), low * Math.abs(l - 0.5) * 2]];
      const sum = w.reduce((q, p) => q + p[1], 0); w.forEach((p) => { p[1] /= sum; });
      row.push(g.add([x, y, z], [x, y, z], w, y - to, 9, -1));
    }
    ids.push(row);
  }
  for (let k = 0; k < rows; k++) for (let j = 0; j < M; j++) { const n = (j + 1) % M; g.tri(ids[k][j], ids[k + 1][j], ids[k + 1][n]); g.tri(ids[k][j], ids[k + 1][n], ids[k][n]); }
  for (let j = 0; j < M; j++) g.edge(ids[rows][j], ids[rows][(j + 1) % M]);
}
/** Vértices del borde del cuello, ordenados alrededor. */
function neckLoop(g, lm) {
  const ids = [...new Set(g.edges.flat())].filter((i) => Math.abs(g.neck[i]) < 1e-4 && Math.hypot(g.rest[i * 3], g.rest[i * 3 + 2] - lm.neck.z) < 0.17);
  const ang = (i) => Math.atan2(g.pos[i * 3], g.pos[i * 3 + 2] - lm.neck.z);
  return ids.map((i) => ({ i, a: ang(i) })).sort((a, b) => a.a - b.a);
}
function collar(g, lm, h, open) {
  const loop = neckLoop(g, lm); if (loop.length < 8) return;
  const rows = open ? [[0, 0], [-0.004, h * 0.8], [0.002, h * 0.88], [0.012, h * 0.55], [0.024, -h * 0.1], [0.036, -h * 0.5]] : [[0, 0], [-0.003, h * 0.5], [-0.003, h], [0.002, h]];
  const pts = open ? loop.filter((p) => Math.abs(p.a) > 0.10) : loop;
  const ids = rows.map(([out, up]) => pts.map(({ i, a }) => {
    const front = open ? smooth(0.9, 0.1, Math.abs(a)) : 0, u = up - (up < h * 0.1 && open ? 0 : 0);
    const X = [g.pos[i * 3] + Math.sin(a) * out, g.pos[i * 3 + 1] + u + (1 - Math.cos(a)) * 0.002, g.pos[i * 3 + 2] + Math.cos(a) * out];
    return g.add(X, X, g.w[i], 0.02, 9, -1);
  }));
  for (let k = 0; k + 1 < ids.length; k++) for (let j = 0; j < pts.length; j++) {
    const n = (j + 1) % pts.length; if (open && n === 0 ) { /* cierra por detrás */ }
    if (open && pts[j].a < 0 && pts[n].a > 0 && Math.abs(pts[j].a) < 1) continue;
    g.tri(ids[k][j], ids[k][n], ids[k + 1][n]); g.tri(ids[k][j], ids[k + 1][n], ids[k + 1][j]);
  }
}
function hood(g, lm) {
  const loop = neckLoop(g, lm); if (loop.length < 8) return;
  const S = 12, ids = loop.map(({ i, a }) => {
    const back = (1 - Math.cos(a)) / 2, r = 0.012 + 0.026 * back, c = [g.pos[i * 3] + Math.sin(a) * r * 0.7, g.pos[i * 3 + 1] + r * 0.35 - back * 0.012, g.pos[i * 3 + 2] + Math.cos(a) * r * (0.7 + back * 0.5)];
    return Array.from({ length: S }, (_, k) => {
      const t = (k / S) * 2 * Math.PI, X = [c[0] + Math.sin(a) * Math.cos(t) * r, c[1] + Math.sin(t) * r * (0.9 + back * 0.5), c[2] + Math.cos(a) * Math.cos(t) * r];
      return g.add(X, X, g.w[i], 0.05, 9, -1);
    });
  });
  for (let j = 0; j < ids.length; j++) for (let k = 0; k < S; k++) { const A = ids[j], B = ids[(j + 1) % ids.length], n = (k + 1) % S; g.tri(A[k], B[k], B[n]); g.tri(A[k], B[n], A[n]); }
}
function brim(g, lm, map) {
  const h = map.names.indexOf('Head'), zc = lm.head.z + 0.01;
  const rim = [...new Set(g.edges.flat())].map((i) => ({ a: Math.atan2(g.pos[i * 3], g.pos[i * 3 + 2] - zc), p: [g.pos[i * 3], g.pos[i * 3 + 1], g.pos[i * 3 + 2]] })).filter((q) => q.p[2] > zc).sort((p, q) => p.a - q.a);
  if (rim.length < 4) return;
  const at = (a) => { let k = rim.findIndex((q) => q.a >= a); if (k <= 0) k = k < 0 ? rim.length - 1 : 1; const A = rim[k - 1], B = rim[k], t = clamp((a - A.a) / (B.a - A.a || 1)); return A.p.map((v, q) => v + (B.p[q] - v) * t); };
  const R = 8, C = 29, ids = Array.from({ length: C }, (_, j) => {
    const u = (j / (C - 1)) * 2 - 1, p = at(u * 1.12);
    return Array.from({ length: R }, (_, k) => {
      const t = k / (R - 1), len = 0.072 * Math.sqrt(Math.max(0, 1 - u ** 4)) * t;
      const X = [p[0], p[1] + 0.003 - len * 0.3 - u * u * 0.012 * t, p[2] - 0.002 + len];
      return g.add(X, X, [[h, 1]], 0.05, 9, -1);
    });
  });
  for (let j = 0; j + 1 < C; j++) for (let k = 0; k + 1 < R; k++) { g.tri(ids[j][k], ids[j][k + 1], ids[j + 1][k + 1]); g.tri(ids[j][k], ids[j + 1][k + 1], ids[j + 1][k]); }
}

const weightsOf = (map, v) => [0, 1, 2, 3].map((k) => [map.si[v * 4 + k], map.sw[v * 4 + k]]);
function blend(a, b, t) {
  const m = new Map();
  for (const [i, w] of a) m.set(i, (m.get(i) ?? 0) + w * (1 - t));
  for (const [i, w] of b) m.set(i, (m.get(i) ?? 0) + w * t);
  const l = [...m].sort((p, q) => q[1] - p[1]).slice(0, 4), s = l.reduce((x, p) => x + p[1], 0);
  return l.map(([i, w]) => [i, w / s]);
}

class Mesh {
  pos = []; rest = []; w = []; edgeD = []; neck = []; src = []; idx = []; edges = [];
  add(p, r, w, d, n, src) { this.pos.push(...p); this.rest.push(...r); this.w.push(w); this.edgeD.push(d); this.neck.push(n); this.src.push(src); return this.w.length - 1; }
  tri(a, b, c) { if (a !== b && b !== c && a !== c) this.idx.push(a, b, c); }
  edge(a, b) { this.edges.push([a, b]); }
  /** Suaviza el contorno del corte para que cuello y bordes queden parejos. */
  smoothEdges(n) {
    const nb = new Map(); for (const [a, b] of this.edges) { (nb.get(a) ?? nb.set(a, []).get(a)).push(b); (nb.get(b) ?? nb.set(b, []).get(b)).push(a); }
    for (let it = 0; it < n; it++) { const q = this.pos.slice(); for (const [i, l] of nb) if (l.length === 2) for (let k = 0; k < 3; k++) this.pos[i * 3 + k] = q[i * 3 + k] * 0.5 + (q[l[0] * 3 + k] + q[l[1] * 3 + k]) * 0.25; }
  }
  /** Dobla los bordes hacia adentro para que la tela tenga grosor. */
  thicken(t) {
    const n = this.normals(), dup = new Map();
    const inner = (i) => {
      if (!dup.has(i)) {
        const o = i * 3;
        dup.set(i, this.add([this.pos[o] - n[o] * t, this.pos[o + 1] - n[o + 1] * t, this.pos[o + 2] - n[o + 2] * t], this.rest.slice(o, o + 3), this.w[i], this.edgeD[i], this.neck[i], this.src[i]));
      }
      return dup.get(i);
    };
    for (const [a, b] of [...this.edges]) { const A = inner(a), B = inner(b); this.tri(b, a, A); this.tri(b, A, B); }
  }
  normals() {
    const n = new Float32Array(this.pos.length), p = this.pos;
    for (let i = 0; i < this.idx.length; i += 3) {
      const [a, b, c] = [this.idx[i] * 3, this.idx[i + 1] * 3, this.idx[i + 2] * 3];
      const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2];
      const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
      for (const k of [a, b, c]) { n[k] += x; n[k + 1] += y; n[k + 2] += z; }
    }
    for (let i = 0; i < n.length; i += 3) { const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1; n[i] /= l; n[i + 1] /= l; n[i + 2] /= l; }
    return n;
  }
  geometry() {
    const g = new T.BufferGeometry(), n = this.w.length;
    const si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
    this.w.forEach((l, i) => l.forEach(([b, w], k) => { si[i * 4 + k] = b; sw[i * 4 + k] = w; }));
    g.setAttribute('position', new T.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new T.BufferAttribute(this.normals(), 3));
    g.setAttribute('aRest', new T.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('aEdge', new T.Float32BufferAttribute(this.edgeD.map((d, i) => [d, this.neck[i]]).flat(), 2));
    g.setAttribute('skinIndex', new T.BufferAttribute(si, 4));
    g.setAttribute('skinWeight', new T.BufferAttribute(sw, 4));
    g.setIndex(this.idx);
    g.userData.src = Int32Array.from(this.src);
    g.userData.full = Uint32Array.from(this.idx);
    // caja del frente, para proyectar la foto de la prenda
    let x = 0, y0 = 9, y1 = -9;
    for (let i = 0; i < this.pos.length; i += 3) { x = Math.max(x, Math.abs(this.pos[i])); y0 = Math.min(y0, this.pos[i + 1]); y1 = Math.max(y1, this.pos[i + 1]); }
    g.userData.box = [x, y0, y1];
    return g;
  }
}

/** Radio exterior del torso con lo que ya lleva puesto, para que la prenda de encima no lo atraviese. Las mangas no cuentan. */
export function outer(map, lm, geos, top = lm.waist + 0.08) {
  const { K } = lm.torso, U = new Float32Array(K * NB);
  for (const g of geos) {
    const p = g.attributes.aRest.array, { src, full } = g.userData;
    for (const q of new Set(full)) {
      if (src[q] >= 0 && map.kind[src[q]] === 'arm') continue;
      const i = q * 3;
      const y = p[i + 1]; if (y > top || y < lm.crotch - 0.03) continue;
      const [cx, cz] = centre(lm.torso, y), k = Math.round(y / DY), j = Math.round(Math.atan2(p[i] - cx, p[i + 2] - cz) / (2 * Math.PI) * NB) + NB, d = Math.hypot(p[i] - cx, p[i + 2] - cz);
      if (d > sample(lm.torso.R, lm.torso, y, j / NB * 2 * Math.PI) + 0.12) continue; // puños y bordes sin vértice de referencia
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const q = (k + a) * NB + (j + b) % NB; if (k + a >= 0 && k + a < K) U[q] = Math.max(U[q], d); }
    }
  }
  return U;
}
export function pushOut(lm, U, x, y, z) {
  const [cx, cz] = centre(lm.torso, y), a = Math.atan2(x - cx, z - cz), r = sample(U, lm.torso, y, a), d = Math.hypot(x - cx, z - cz);
  return d < r + 0.007 && d > 0.02 ? [(r + 0.007) / d * (x - cx) + cx, (r + 0.007) / d * (z - cz) + cz] : [x, z];
}

/** Cuánto hay que abrir una prenda del paquete, en cada dirección y altura, para que quepa lo de debajo. Mueve juntas todas sus capas (solapa, tela, bolsillo). */
export function makeRoom(lm, U, points) {
  const { K } = lm.torso, near = new Float32Array(K * NB).fill(9), need = new Float32Array(K * NB);
  const each = (k, j, r, f) => { for (let a = Math.max(0, k - r); a <= Math.min(K - 1, k + r); a++) for (let b = -r; b <= r; b++) f(a * NB + (j + b + NB) % NB); };
  for (const [x, y, z] of points) {
    const [cx, cz] = centre(lm.torso, y), d = Math.hypot(x - cx, z - cz); if (d < 0.02) continue;
    each(clamp(Math.round(y / DY), 0, K - 1), Math.round(Math.atan2(x - cx, z - cz) / (2 * Math.PI) * NB), 1, (q) => { near[q] = Math.min(near[q], d); });
  }
  for (let k = 0; k < K; k++) for (let j = 0; j < NB; j++) { const q = k * NB + j; if (near[q] < 9 && U[q]) { const v = U[q] + 0.005 - near[q]; if (v > 0) each(k, j, 1, (i) => { need[i] = Math.max(need[i], v); }); } }
  let R = need;
  for (let t = 0; t < 2; t++) { const S = new Float32Array(K * NB); for (let k = 0; k < K; k++) for (let j = 0; j < NB; j++) { let sum = 0, n = 0; each(k, j, 1, (i) => { sum += R[i]; n++; }); S[k * NB + j] = Math.max(R[k * NB + j] * 0.8, sum / n); } R = S; }
  return (x, y, z) => { const [cx, cz] = centre(lm.torso, y), d = Math.hypot(x - cx, z - cz) || 1, m = sample(R, lm.torso, y, Math.atan2(x - cx, z - cz)); return [(x - cx) / d * m, (z - cz) / d * m]; };
}
/** Quita los triángulos que otra prenda de encima ya tapa. */
export function cullUnder(geo, covers, margin = 0.05, hem = 9, seen = () => false) {
  const { src, full } = geo.userData, keep = [], y = geo.attributes.aRest.array;
  for (let i = 0; i < full.length; i += 3) {
    let hid = [0, 1, 2].every((k) => src[full[i + k]] < 0 && y[full[i + k] * 3 + 1] > hem + 0.03 && !seen(y[full[i + k] * 3], y[full[i + k] * 3 + 1], y[full[i + k] * 3 + 2]));
    for (const c of covers) { let all = true; for (let k = 0; k < 3; k++) { const v = src[full[i + k]]; if (v < 0 || !(c[v] > margin)) { all = false; break; } } if (all) { hid = true; break; } }
    if (!hid) keep.push(full[i], full[i + 1], full[i + 2]);
  }
  geo.setIndex(keep);
}

const FABRIC = { algodon: 0, punto: 1, mezclilla: 2, cuero: 3, tecnica: 4 };
const DETAIL = { ninguno: 0, botones: 1, cierre: 2, jean: 3, canguro: 4, polo: 5, rayas: 6 };
/** Tela con trama, arrugas, costuras y, si hay, la foto real proyectada al frente. */
export function fabricMaterial({ color = '#ffffff', color2 = '#ffffff', fabric = 'algodon', detail = 'ninguno', photo = null, tile = 0, box = [0.5, 0, 1] }) {
  const f = FABRIC[fabric] ?? 0;
  const m = new T.MeshPhysicalMaterial({ color: photo ? '#ffffff' : color, roughness: [0.88, 0.95, 0.85, 0.42, 0.55][f], metalness: 0, side: T.DoubleSide, sheen: f === 3 ? 0 : 0.25, sheenRoughness: 0.7, sheenColor: new T.Color(color).lerp(new T.Color('#fff'), 0.4) });
  const u = { uF: { value: f }, uD: { value: DETAIL[detail] ?? 0 }, uC2: { value: new T.Color(color2) }, uPhoto: { value: photo }, uHas: { value: photo && !tile ? 1 : 0 }, uTile: { value: photo && tile ? tile : 0 }, uBox: { value: new T.Vector3(...box) }, uBase: { value: new T.Color(color) } };
  m.userData.u = u;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aRest; attribute vec2 aEdge; varying vec3 vR; varying vec2 vE; varying vec3 vRN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvR=aRest; vE=aEdge; vRN=normal;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vR; varying vec2 vE; varying vec3 vRN; uniform float uF,uD,uHas,uTile; uniform vec3 uC2,uBox,uBase; uniform sampler2D uPhoto;
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float ln(float d,float w){float a=fwidth(d);return 1.-smoothstep(w,w+a*1.5,abs(d));}
float folds(vec3 p){vec3 q=vec3(p.x*15.,p.y*8.+vn(p*7.)*3.,p.z*15.);float a=vn(q)+.5*vn(q*2.1+7.);a=abs(a-.75);return a;}
float weave(vec3 p){float s=uF==1.?420.:uF==2.?900.:1100.;if(uF==3.)return vn(p*420.)*.6+vn(p*190.)*.5;
 float w=abs(vRN.x)>.7?p.z:p.x; if(uF==2.)return sin((w+p.y)*s*1.4)*.5+.5; return uF==1.?abs(sin(w*s))*abs(sin(p.y*s*.8+sin(w*s)*1.2)):(sin(w*s*2.)*sin(p.y*s*2.))*.5+.5;}`)
      .replace('#include <map_fragment>', `
 vec3 base=diffuseColor.rgb; bool front=vRN.z>-.15; float dist=length(vViewPosition);
 if(uHas>.5){ vec2 q=vec2(.5+vR.x/(2.*uBox.x),(vR.y-uBox.y)/(uBox.z-uBox.y)); vec3 ph=texture2D(uPhoto,q).rgb; vec3 bk=texture2D(uPhoto,vec2(q.x<.5?.02:.98,q.y)).rgb; base=mix(bk,ph,smoothstep(-.25,.05,vRN.z)); }
 if(uTile>0.){ float k=smoothstep(.6,.85,abs(vRN.x)),W=2.*uBox.x,v=(vR.y-uBox.y)/(uBox.z-uBox.y); vec2 f0=vec2(.5+vR.x/W,v),f1=vec2(.5+sign(vR.x)*(.5+(.06-vR.z)/W),v); base=mix(texture2D(uPhoto,f0).rgb,texture2D(uPhoto,f1).rgb,k); base=pow(base,vec3(1.12))*.72; }
 float fade=clamp(1.6/dist-.25,0.,1.);
 if(uF==2.){ float n=vn(vec3(vR.x*900.,vR.y*60.,vR.z*900.)); base*=mix(1.,.82+.36*n,fade*.8); float wash=vn(vR*6.)*.5+vn(vR*14.)*.3; base=mix(base,base*1.45+.04,smoothstep(.42,.75,wash)*.35); }
 if(uF==1.) base*=.93+.1*vn(vR*260.);
 float st=0.; float hem=vE.x;
 if(uHas<.5){
  if(uF!=3.) st+=ln(hem-.022,.0009)*.35+ln(vE.y-.018,.0009)*.35;
  if(uD==1.&&front){ st+=ln(abs(vR.x)-.016,.0007)*.35; float b=length(vec2(vR.x,mod(vR.y,.085)-.0425)); base=mix(base,mix(uC2,vec3(.93),.5),1.-smoothstep(.0048,.0056,b)); base*=1.-.5*ln(b-.0056,.0006); }
  if(uD==5.&&front&&vE.y<.17){ st+=ln(abs(vR.x)-.014,.0007)*.4; float b=length(vec2(vR.x,mod(vR.y,.05)-.025)); base=mix(base,vec3(.93),1.-smoothstep(.0042,.005,b)); }
  if(uD==2.&&front){ float z=1.-smoothstep(.005,.0062,abs(vR.x)); base=mix(base,mix(vec3(.55),vec3(.2),step(.5,fract(vR.y*220.))),z); st+=ln(abs(vR.x)-.017,.0007)*.35; }
  if(uD==4.&&front){ vec2 p=vec2(abs(vR.x),vR.y-uBox.y-.06); float side=p.x-(.15-.055*smoothstep(.05,.17,p.y)); float inb=step(p.y,.17)*step(.0,p.y); st+=ln(side,.0011)*inb*.5+ln(p.y-.17,.0011)*step(p.x,.095)*.5; }
  if(uD==3.){ float top=uBox.z-vR.y; float sg=ln(top-.038,.0008); if(front){ sg+=ln(vR.x-.0+0.,.0008)*step(.03,top)*step(top,.2)*.6; float r=length(vec2(abs(vR.x)-.175,(top-.03)*1.1)); sg+=ln(r-.085,.0009)*step(.036,top); } else { vec2 p=vec2(abs(abs(vR.x)-.085),top-.10); float bx=max(p.x-.062,abs(p.y-.065)-.07); sg+=ln(bx,.0009); }
   sg+=ln(hem-.02,.0008)*step(.3,top); base=mix(base,vec3(.72,.47,.2),clamp(sg,0.,1.)*.75); st+=ln(front?1.:vR.x,.0007)*.4; }
  if(uD==6.) base=mix(base,uC2,smoothstep(.48,.5,abs(fract(vR.y*28.)-.5)*2.-.02));
  if(uF==1.&&uD!=6.) { float rib=step(hem,.045)+step(vE.y,.02); base*=1.-.22*clamp(rib,0.,1.)*(.5+.5*sin((abs(vRN.x)>.7?vR.z:vR.x)*1500.))*fade; }
 }
 base*=1.-clamp(st,0.,.6);
 if(!gl_FrontFacing) base*=.45;
 diffuseColor.rgb=base;`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
 { float fa=uF==3.?.0022:uF==4.?.0034:uF==1.?.0016:.0028; float H=-folds(vR)*fa; float hf=weave(vR)*(uF==1.?.00045:.00016)*clamp(1.2/length(vViewPosition)-.3,0.,1.); H+=hf; if(uHas<.5){H-=(ln(vE.x-.022,.0014)+ln(vE.y-.018,.0014))*.0007;}
 vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition); vec3 R1=cross(sy,normal),R2=cross(normal,sx); float det=dot(sx,R1); vec3 gr=sign(det)*(dFdx(H)*R1+dFdy(H)*R2); normal=normalize(abs(det)*normal-gr*faceDirection); }`);
  };
  m.customProgramCacheKey = () => 'tela-3';
  return m;
}
