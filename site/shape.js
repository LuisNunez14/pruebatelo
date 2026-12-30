// Forma del cuerpo: largo y grosor de cada parte, para que el modelo siga las medidas de una persona real y no las de un maniquí.
import { KEYS, PEOPLE } from './people.js';

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
/** Medidas que se pueden escribir a mano, además de pecho, cintura y cadera. */
export const EXTRA = ['shoulders', 'neck', 'biceps', 'forearm', 'thigh', 'calf', 'inseam'];

/** Los datos miden el brazo doblado y con fuerza; el modelo y la cinta, relajado. */
const FLEX = { biceps: 2.2, forearm: 1.3 };

/**
 * Medidas esperadas (cm) de una persona con ese sexo, altura, peso y edad. `known` = { medida: [valor, cuánto puede fallar] }:
 * lo que se sabe de la persona corrige también lo que no se sabe, según cómo van juntas esas medidas en gente real.
 */
export function expect({ sex, height, weight, age }, known = {}) {
  const mix = sex === 'x' ? ['m', 'f'] : [sex === 'f' ? 'f' : 'm'], x = [1, height - 170, Math.log(clamp(weight / (height / 100) ** 2, 14, 60) / 25), Math.min(age, 60) - 30], n = KEYS.length;
  const mu = KEYS.map((_, i) => mix.reduce((s, g) => s + PEOPLE[g].b[i].reduce((t, b, k) => t + b * x[k], 0), 0) / mix.length), C = KEYS.map((_, i) => KEYS.map((_, j) => mix.reduce((s, g) => s + PEOPLE[g].c[i][j], 0) / mix.length));
  // una medida a la vez: actualización exacta de una normal multivariada
  for (const [k, [v, sd]] of Object.entries(known)) {
    const j = KEYS.indexOf(k); if (j < 0 || !(v > 0)) continue; const s = C[j][j] + sd * sd, g = C.map((r) => r[j] / s), d = v - mu[j], row = C[j].slice();
    for (let i = 0; i < n; i++) { mu[i] += g[i] * d; for (let q = 0; q < n; q++) C[i][q] -= g[i] * row[q]; }
  }
  return Object.fromEntries(KEYS.map((k, i) => [k, mu[i]]));
}

/**
 * Lo que el modelo debe medir. Lo que la persona escribe manda; `m.seen` es lo que se vio en sus fotos, con menos certeza;
 * lo demás sale de personas parecidas.
 */
export function bodyTargets(m) {
  const f = m.sex === 'f' ? 1 : m.sex === 'x' ? 0.5 : 0, known = { ...m.seen }; for (const k of ['chest', 'hips', ...EXTRA]) if (m[k] > 0) known[k] = [m[k] + (FLEX[k] ?? 0), 0.4];
  if (m.waist > 0) known.waist = [m.waist + 1.5 + 5.5 * f, 1.5]; // la gente se mide en lo más angosto; estos datos, en el ombligo
  const t = expect(m, known); if (m.waist > 0) t.waist = m.waist; for (const k in FLEX) t[k] -= FLEX[k]; return t;
}

/** La ropa suelta agranda la silueta: se descuenta y se confía menos en ese contorno. */
export function underClothes(seen, loose, jacket) {
  const s = { ...seen }, off = (k, d, sd) => { if (s[k]) s[k] = [s[k][0] - d, Math.hypot(s[k][1], sd)]; };
  if (jacket) { off('chest', 7, 5); off('waist', 9, 7); off('forearm', 6, 5); off('shoulders', 1.5, 2); } else if (loose) { off('chest', 1, 2); off('waist', 3, 3); }
  return s;
}
/** Contorno en lo más angosto, que es donde la gente se mide la cintura. */
export const narrow = (waist, sex) => waist - 1.5 - (sex === 'f' ? 5.5 : sex === 'x' ? 2.75 : 0);

/** Largo y grosor de cada hueso, aplicados a todos los puntos del modelo (piel, guías de la ropa y articulaciones). */
export class Mold {
  constructor(map) {
    this.map = map; const { pkg, N, si, sw, near3 } = map, man = pkg.manifest;
    this.I = new Uint16Array(N * 4); this.W = new Float32Array(N * 4);
    this.I.set(si); this.W.set(sw);
    for (const [v, l] of near3) { // las guías copian a la piel más cercana
      const a = new Map(); for (const [d, q] of l) for (let k = 0; k < 4; k++) a.set(si[q * 4 + k], (a.get(si[q * 4 + k]) ?? 0) + sw[q * 4 + k] / (d + 1e-6));
      const t = [...a].sort((p, q) => q[1] - p[1]).slice(0, 4), s = t.reduce((u, p) => u + p[1], 0); t.forEach(([i, w], k) => { this.I[v * 4 + k] = i; this.W[v * 4 + k] = w / s; });
    }
    this.par = man.bones.map((b) => b.parent ?? -1);
    this.order = []; const go = (p) => this.par.forEach((q, i) => { if (q === p) { this.order.push(i); go(i); } }); go(-1);
    const B = pkg.base; let low = 9; for (let v = 0; v < N; v++) if (map.isBody[v] && Math.abs(B[v * 3]) < 0.006 && /Hips|UpLeg/.test(map.zone[v]) && B[v * 3 + 1] < low) { low = B[v * 3 + 1]; this.fork = v; }
    const kid = { UpLeg: 'Leg', Leg: 'Foot', Arm: 'ForeArm', ForeArm: 'Hand', Shoulder: 'Arm', Neck: 'Head' };
    this.spec = map.names.map((n) => { const m = /^(Left|Right)?(UpLeg|Leg|Arm|ForeArm|Shoulder|Neck|Hand|Head|Foot|Hips|Spine\d?)$/.exec(n); return m ? { part: m[2].replace(/\d/, ''), kid: kid[m[2]] ? map.names.indexOf((m[1] ?? '') + kid[m[2]]) : -1 } : null; });
  }
  joint(P, i) { const ids = this.map.pkg.manifest.bones[i].head, o = [0, 0, 0]; for (const v of ids) for (let k = 0; k < 3; k++) o[k] += P[v * 3 + k] / ids.length; return o; }
  /** m: { UpLeg: [largo, grosor], Head: [tamaño, tamaño], ... } */
  apply(P, m) {
    const n = this.par.length, A = [], t = [], J = Array.from({ length: n }, (_, i) => this.joint(P, i));
    for (const b of this.order) {
      const p = this.par[b], s = this.spec[b], v = s && m[s.part];
      if (v) { const [l, g] = v; let a = [0, 1, 0]; if (s.kid >= 0) { a = J[s.kid].map((x, k) => x - J[b][k]); const h = Math.hypot(...a); a = a.map((x) => x / h); } A[b] = [0, 1, 2].map((r) => [0, 1, 2].map((c) => (r === c ? g : 0) + (l - g) * a[r] * a[c])); }
      else A[b] = s || p < 0 ? [[1, 0, 0], [0, 1, 0], [0, 0, 1]] : A[p];
      const at = p < 0 ? J[b] : mul(A[p], J[b], t[p]); t[b] = at.map((x, r) => x - A[b][r][0] * J[b][0] - A[b][r][1] * J[b][1] - A[b][r][2] * J[b][2]);
    }
    const F = new Float32Array(n * 12); for (let b = 0; b < n; b++) for (let r = 0; r < 3; r++) { for (let c = 0; c < 3; c++) F[b * 12 + r * 4 + c] = A[b][r][c]; F[b * 12 + r * 4 + 3] = t[b][r]; }
    const { I, W } = this; for (let v = 0; v < this.map.N; v++) { const x = P[v * 3], y = P[v * 3 + 1], z = P[v * 3 + 2]; let a = 0, b = 0, c = 0, w = 0; for (let k = 0; k < 4; k++) { const q = W[v * 4 + k]; if (!q) continue; const f = I[v * 4 + k] * 12; w += q; a += q * (F[f] * x + F[f + 1] * y + F[f + 2] * z + F[f + 3]); b += q * (F[f + 4] * x + F[f + 5] * y + F[f + 6] * z + F[f + 7]); c += q * (F[f + 8] * x + F[f + 9] * y + F[f + 10] * z + F[f + 11]); } if (w) { P[v * 3] = a / w; P[v * 3 + 1] = b / w; P[v * 3 + 2] = c / w; } }
  }

  /** Acerca largos y grosores a las medidas buscadas (cm). `r`: medidas del modelo; `cm`: cuántos cm es una unidad. */
  fit(m, r, goal, cm) {
    const get = (p) => (m[p] ??= [1, 1]), by = (p, i, want, have, lo, hi) => { const v = get(p); v[i] = clamp(v[i] * clamp(want / (have * cm), 0.7, 1.4), lo, hi); };
    const h = r.stature * cm, sh = goal.acromion - 4, hip = goal.inseam + 7.5, knee = goal.knee - 1.8;
    const head = get('Head')[0] * clamp((goal.headB / (r.headB * cm) + goal.headL / (r.headL * cm)) / 2, 0.8, 1.25); m.Head = [clamp(head, 0.85, 1.25), clamp(head, 0.85, 1.25)];
    by('UpLeg', 0, hip - knee, r.hips0 - r.knee, 0.8, 1.25); by('Leg', 0, knee - goal.foot * 0.26, r.knee - r.ankleY, 0.8, 1.25);
    const tr = goal.trunk ?? sh - hip; by('Spine', 0, tr, r.acromion - r.hips0, 0.85, 1.18); m.Neck = [clamp(get('Neck')[0] * clamp(1 + (h - sh - (r.stature - r.acromion) * cm) / 25, 0.8, 1.2), 0.6, 1.5), get('Neck')[1]];
    by('Neck', 1, goal.neck, r.neck, 0.75, 1.5); by('UpLeg', 1, goal.thigh, r.thigh, 0.75, 1.4); by('Leg', 1, goal.calf, r.calf, 0.75, 1.4);
    by('Arm', 0, goal.upper - 7, r.upper, 0.8, 1.3); by('ForeArm', 0, goal.lower - 0.4, r.lower, 0.8, 1.3); by('Arm', 1, goal.biceps, r.biceps, 0.7, 1.4); by('ForeArm', 1, goal.forearm, r.forearm, 0.75, 1.4);
    by('Shoulder', 0, goal.shoulders / 2 - 6 - (r.shoulders / 2 - r.shoulderX) * cm, r.shoulderX - 6 / cm, 0.5, 1.6); get('Hand').fill(clamp(goal.hand / (r.hand * cm) * get('Hand')[0], 0.8, 1.25)); get('Foot').fill(clamp(goal.foot / (r.foot * cm) * get('Foot')[0], 0.85, 1.2));
  }

  /** Mide el modelo como se mide a una persona. Resultado en las unidades de P. */
  read(P, perimeter) {
    const { map } = this, t = map.tris, id = (n) => map.names.indexOf(n), J = (n) => this.joint(P, id(n)), g = map.pkg.manifest.groundVerts, gy = g.reduce((s, i) => s + P[i * 3 + 1], 0) / g.length;
    const cutBy = (o, d, ok) => { // corte perpendicular a d que pasa por o
      const h = Math.hypot(...d), u = d.map((x) => x / h), e = Math.abs(u[1]) > 0.9 ? [1, 0, 0] : [0, 0, 1], a = cross(u, e), l = Math.hypot(...a), p = a.map((x) => x / l), q = cross(u, p), S = (v) => (P[v * 3] - o[0]) * u[0] + (P[v * 3 + 1] - o[1]) * u[1] + (P[v * 3 + 2] - o[2]) * u[2], pts = [];
      for (let i = 0; i < t.length; i += 3) { if (!ok(t[i]) || !ok(t[i + 1]) || !ok(t[i + 2])) continue; for (let c = 0; c < 3; c++) { const v = t[i + c], w = t[i + (c + 1) % 3]; if (v > w) continue; const s = S(v), r = S(w); if (s * r > 0 || s === r) continue; const f = s / (s - r), x = [0, 1, 2].map((k) => P[v * 3 + k] + (P[w * 3 + k] - P[v * 3 + k]) * f - o[k]); pts.push([x[0] * p[0] + x[1] * p[1] + x[2] * p[2], x[0] * q[0] + x[1] * q[1] + x[2] * q[2]]); } }
      return pts;
    };
    const on = (a, b, f) => a.map((x, k) => x + (b[k] - x) * f), sub = (a, b) => a.map((x, k) => x - b[k]), zone = (re) => { const m = map.zone; return (v) => re.test(m[v]); };
    const arm = zone(/^Left(Shoulder|Arm|ForeArm|Hand)/), leg = (v) => P[v * 3] > 0 && /UpLeg|LeftLeg|LeftFoot|Hips/.test(map.zone[v]), neck = zone(/Neck|Spine2|Head/);
    const S = J('LeftArm'), E = J('LeftForeArm'), H = J('LeftHand'), U = J('LeftUpLeg'), K = J('LeftLeg'), F = J('LeftFoot'), N = J('Neck'), HD = J('Head');
    const ring = (o, d, ok) => perimeter(cutBy(o, d, ok)), best = (fs, f, fn = Math.max) => fn(...fs.map(f).filter((x) => x > 0));
    let crotch, top = -9, ax = 0, bx = 0; const Y = (v) => P[v * 3 + 1];
    for (let v = 0; v < map.N; v++) if (map.isBody[v]) { if (Y(v) > top) top = Y(v); } crotch = Math.max(Y(this.fork), U[1] - 0.14 * (top - gy) / 1.75);
    for (let v = 0; v < map.N; v++) if (map.isBody[v] && map.kind[v] === 'head' && Y(v) > top - (top - HD[1]) * 0.42) { ax = Math.max(ax, P[v * 3]); bx = Math.max(bx, P[v * 3 + 2]); }
    let bz = 9; for (let v = 0; v < map.N; v++) if (map.isBody[v] && map.kind[v] === 'head' && Y(v) > top - (top - HD[1]) * 0.42) bz = Math.min(bz, P[v * 3 + 2]);
    // hombro a hombro con los brazos abajo: la articulación más el grosor del deltoides
    const ua = sub(E, S), ul = Math.hypot(...ua), side = [-ua[1] / ul, ua[0] / ul]; let del = 0;
    for (let v = 0; v < map.N; v++) if (arm(v) && map.isBody[v]) { const x = P[v * 3] - S[0], y = Y(v) - S[1], f = (x * ua[0] + y * ua[1]) / ul / ul; if (f > 0.05 && f < 0.4) del = Math.max(del, x * side[0] + y * side[1]); }
    const far = (o, re) => { let b = 0; for (let v = 0; v < map.N; v++) if (map.isBody[v] && re.test(map.zone[v])) b = Math.max(b, Math.hypot(P[v * 3] - o[0], P[v * 3 + 1] - o[1], P[v * 3 + 2] - o[2])); return b; }, long = (re) => { let a = 9, b = -9; for (let v = 0; v < map.N; v++) if (map.isBody[v] && re.test(map.zone[v]) && Y(v) < F[1]) { a = Math.min(a, P[v * 3 + 2]); b = Math.max(b, P[v * 3 + 2]); } return b - a; };
    const h = top - gy, navel = gy + h * 0.6, waist = cutBy([0, navel, 0], [0, 1, 0], (v) => map.kind[v] !== 'arm');
    return {
      stature: h, waist: perimeter(waist), belly: Math.max(...waist.map((p) => p[0])) - Math.min(...waist.map((p) => p[0])),
      neck: best([0.2, 0.5, 0.8, 1.1, 1.4], (f) => ring(on(N, HD, f), [0, 1, 0.35], neck), Math.min),
      thigh: ring([0, crotch - 0.02, 0], [0, 1, 0], leg), calf: best([0.2, 0.28, 0.36, 0.44], (f) => ring(on(K, F, f), [0, 1, 0], leg)), ankle: best([0.8, 0.86, 0.92], (f) => ring(on(K, F, f), [0, 1, 0], leg), Math.min),
      biceps: best([0.4, 0.5, 0.6, 0.7], (f) => ring(on(S, E, f), ua, arm)), forearm: best([0.12, 0.2, 0.28, 0.36], (f) => ring(on(E, H, f), sub(H, E), arm)), wrist: best([0.84, 0.92], (f) => ring(on(E, H, f), sub(H, E), arm), Math.min),
      shoulders: 2 * (S[0] + del), shoulderX: S[0], ankleY: F[1] - gy, hand: far(H, /^LeftHand/), foot: long(/^Left(Foot|Toe)/), headB: ax * 2, headL: bx - bz, acromion: S[1] - gy, inseam: crotch - gy, knee: K[1] - gy, upper: ul, lower: Math.hypot(...sub(H, E)), hips0: U[1] - gy, neckY: N[1] - gy, headY: HD[1] - gy,
    };
  }
}
const mul = (A, p, t) => A.map((r, i) => r[0] * p[0] + r[1] * p[1] + r[2] * p[2] + t[i]), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
