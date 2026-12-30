// Barba con volumen y lentes en 3D, hechos a la medida de la cara.
import * as T from 'three';
import { BEARD, beardUniforms, facePlan } from './face.js';

let dots = null;
/** Puntos de pelo con distintos largos: el canal rojo dice hasta qué altura llega cada pelo. */
function dotTex() {
  if (dots) return dots; const n = 256, d = new Uint8Array(n * n * 4); let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, F = new Float32Array(n * n);
  for (let i = 0; i < 3400; i++) { const x = (r() * n) | 0, y = (r() * n) | 0, h = 0.45 + r() * 0.55; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { const k = ((y + b + n) % n) * n + ((x + a + n) % n), v = h * Math.max(0, 1 - Math.hypot(a, b) / 2.3); F[k] = Math.max(F[k], v); } }
  for (let i = 0; i < n * n; i++) { d[i * 4] = F[i] * 255; d[i * 4 + 1] = r() * 255; d[i * 4 + 3] = 255; }
  dots = new T.DataTexture(d, n, n); dots.wrapS = dots.wrapT = T.RepeatWrapping; dots.minFilter = T.LinearMipmapLinearFilter; dots.magFilter = T.LinearFilter; dots.generateMipmaps = true; dots.needsUpdate = true; return dots;
}
/** Capas finas sobre la piel que juntas se ven como pelo corto. kind: 1 completa, 2 candado, 3 bigote. length en metros. */
export function buildBeard(me, { kind, length, color }) {
  const { av, map, lm, P } = me, f = facePlan(me), full = av.fullIndex, mh = av.mh, G = av.body.geometry, A = G.attributes, N = 12, ok = (i) => { const v = mh[i] * 3; return map.kind[mh[i]] !== 'arm' && P[v + 2] > f.zc - 0.02 && P[v + 1] > f.cy - f.H * 0.42 && P[v + 1] < f.ey; };
  const id = new Map(), idx = []; for (let i = 0; i < full.length; i += 3) if (ok(full[i]) && ok(full[i + 1]) && ok(full[i + 2])) for (let k = 0; k < 3; k++) { const q = full[i + k]; if (!id.has(q)) id.set(q, id.size); idx.push(id.get(q)); }
  const ids = [...id.keys()], n = ids.length, g = new T.BufferGeometry(), pos = new Float32Array(n * N * 3), nor = new Float32Array(n * N * 3), rest = new Float32Array(n * N * 3), h = new Float32Array(n * N), si = new Uint16Array(n * N * 4), sw = new Float32Array(n * N * 4), ix = [];
  const names = Object.keys(av.body.morphTargetDictionary).filter((k) => /mouthSmile/i.test(k)), morph = names.map(() => new Float32Array(n * N * 3));
  for (let l = 0; l < N; l++) { const t = (l + 1) / N; for (let j = 0; j < n; j++) { const q = ids[j], v = mh[q] * 3, o = l * n + j, down = 0.55 * t; const chin = 1 + 0.5 * Math.max(0, Math.min(1, (f.my - P[v + 1]) / (f.my - f.cy))) * (kind === 3 ? 0 : 1);
    for (let k = 0; k < 3; k++) { rest[o * 3 + k] = P[v + k]; nor[o * 3 + k] = lm.nor[v + k]; pos[o * 3 + k] = P[v + k] + (lm.nor[v + k] - (k === 1 ? down : 0)) * length * chin * t; names.forEach((nm, m) => { const a = G.morphAttributes.position[av.body.morphTargetDictionary[nm]]; morph[m][o * 3 + k] = a.getComponent(q, k); }); }
    h[o] = t; for (let k = 0; k < 4; k++) { si[o * 4 + k] = A.skinIndex.getComponent(q, k); sw[o * 4 + k] = A.skinWeight.getComponent(q, k); } } for (const i of idx) ix.push(i + l * n); }
  g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 3)); g.setAttribute('aRest', new T.BufferAttribute(rest, 3)); g.setAttribute('aH', new T.BufferAttribute(h, 1)); g.setAttribute('skinIndex', new T.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new T.BufferAttribute(sw, 4)); g.setIndex(ix);
  g.morphAttributes.position = morph.map((a) => new T.BufferAttribute(a, 3)); g.morphTargetsRelative = true;
  const m = new T.MeshStandardMaterial({ color, roughness: 0.62, transparent: true, depthWrite: false }), u = { ...beardUniforms(me, kind, 1), uT: { value: dotTex() } };
  m.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aRest; attribute float aH; varying vec3 vR; varying float vH;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvR=aRest; vH=aH;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vR; varying float vH; uniform sampler2D uT; ${BEARD}`).replace('#include <map_fragment>', `
 float bm=beardAt(vR); vec2 q=vec2(atan(vR.x,vR.z-bB.w)*.085,vR.y+vH*.0016)*22.; vec2 d=texture2D(uT,q).rg; float top=mix(.0,1.,smoothstep(.15,.95,bm)); float a=smoothstep(vH*.78,vH*.78+.16,d.r*top)*smoothstep(.05,.4,bm);
 if(a<.02)discard; diffuseColor.a=a*mix(.95,.55,vH); diffuseColor.rgb*=mix(.45,1.35,vH)*mix(.8,1.25,d.g);`); };
  m.customProgramCacheKey = () => 'barba'; const mesh = new T.SkinnedMesh(g, m); mesh.name = 'barba'; mesh.userData.softPass = true; mesh.renderOrder = 3; mesh.userData.smile = names; mesh.morphTargetInfluences = names.map(() => 0); return mesh;
}

/** Forma de cada lente: medio ancho, medio alto y qué tan cuadrada es. */
export const FRAMES = { rect: { w: 0.0252, h: 0.0172, e: 4.2 }, square: { w: 0.0252, h: 0.0215, e: 3.6 }, round: { w: 0.0235, h: 0.0225, e: 2 }, aviator: { w: 0.0285, h: 0.024, e: 2.6 } };
/** Lentes sobre la nariz y las orejas. Devuelve un grupo en la posición de reposo del cuerpo. */
export function buildGlasses(me, { frame = 'rect', color = '#17161a', thin = 0 }) {
  const { P, map, lm } = me, f = facePlan(me), F = FRAMES[frame] ?? FRAMES.rect, k = Math.max(0.92, Math.min(1.12, f.W / 0.066)), w = F.w * k, h = F.h * k, r = thin ? 0.0009 : 0.0021, eyes = [f.src[0], f.src[1]], cx = Math.max(w + 0.0085, Math.abs(eyes[1][0] - eyes[0][0]) / 2 * 1.03), cy = f.ey - h * 0.12;
  // los lentes quedan justo delante de cejas y mejillas; la nariz pasa por el puente
  let z = -9, ear = -9; for (let v = 0; v < map.N; v++) if (map.kind[v] === 'head') { const x = Math.abs(P[v * 3]), y = P[v * 3 + 1], q = P[v * 3 + 2]; if (x > 0.017 && x < cx + w * 0.8 && Math.abs(y - cy) < h + 0.004) z = Math.max(z, q); if (Math.abs(y - f.ey) < 0.03 && x > f.W * 1.03 && q < f.zc + 0.03) ear = Math.max(ear, q); }
  z += 0.0035; const zEar = ear > -9 ? ear : f.zc, wrap = 0.10;
  let side = 0; for (let v = 0; v < map.N; v++) if (map.kind[v] === 'head' && Math.abs(P[v * 3 + 1] - cy - h * 0.55) < 0.008 && P[v * 3 + 2] > zEar && P[v * 3 + 2] < z - 0.012) side = Math.max(side, Math.abs(P[v * 3]));
  side = Math.min(side, f.W * 1.02);
  const G = new T.Group(); G.name = 'lentes';
  const mat = new T.MeshPhysicalMaterial({ color, roughness: thin ? 0.3 : 0.28, metalness: thin ? 0.85 : 0, clearcoat: thin ? 0 : 0.7, clearcoatRoughness: 0.2 }), glass = new T.MeshPhysicalMaterial({ color: '#eef4f6', transparent: true, opacity: 0.1, roughness: 0.04, metalness: 0, specularIntensity: 1, depthWrite: false, side: T.DoubleSide });
  const add = (g, m = mat) => { const q = new T.Mesh(g, m); if (m === mat) q.castShadow = true; G.add(q); return q; };
  const at = (s, a, o = 0) => { const c = Math.cos(a), d = Math.sin(a), e = 2 / F.e; let x = Math.sign(c) * Math.abs(c) ** e * (w + o), y = Math.sign(d) * Math.abs(d) ** e * (h + o); if (y < 0) x *= 1 - 0.10 * (-y / h); if (frame === 'aviator' && y < 0) x += w * 0.08 * (-y / h); return new T.Vector3(s * (cx + x), cy + y, z - (x + w * 0.4) * wrap * 0.5 - Math.max(0, x) ** 2 * 3); };
  for (const s of [-1, 1]) {
    const pts = Array.from({ length: 56 }, (_, i) => at(s, i / 56 * 2 * Math.PI)); add(ring(pts, r, thin ? 0.0009 : 0.0017));
    const lens = new T.BufferGeometry(), v = [new T.Vector3(s * cx, cy, z + 0.0012), ...pts]; lens.setFromPoints(v); lens.setIndex(pts.flatMap((_, i) => [0, i + 1, (i + 1) % 56 + 1])); lens.computeVertexNormals(); const L = add(lens, glass); L.renderOrder = 4;
    // patilla: de la bisagra hacia la oreja y hacia abajo por detrás
    const top = at(s, 0.42), x1 = Math.max(side + 0.0015, Math.abs(top.x) - 0.004), y1 = top.y, zz = zEar - 0.004;
    const c = new T.CatmullRomCurve3([new T.Vector3(top.x, y1, top.z), new T.Vector3(s * Math.max(x1, Math.abs(top.x) + 0.001), y1, top.z - 0.008), new T.Vector3(s * (x1 + 0.001), y1 + 0.001, (top.z + zz) / 2), new T.Vector3(s * x1, y1 - 0.001, zz + 0.008), new T.Vector3(s * (x1 - 0.002), y1 - 0.012, zz - 0.012), new T.Vector3(s * (x1 - 0.005), y1 - 0.032, zz - 0.02)], false, 'catmullrom', 0.4);
    add(band(c, thin ? 0.0008 : 0.0011, thin ? 0.0008 : 0.0026));
  }
  const b0 = at(-1, Math.PI - 0.45), b1 = at(1, Math.PI - 0.45); add(new T.TubeGeometry(new T.QuadraticBezierCurve3(b0, new T.Vector3(0, b0.y + 0.0055, Math.max(b0.z, z) + 0.0045), b1), 14, r * 0.95, 8));
  return G;
}
/** Aro cerrado de sección redondeada. */
function ring(p, rx, rz) { const n = p.length, m = 8, v = [], ix = [], c = p.reduce((s, q) => s.add(q), new T.Vector3()).divideScalar(n); for (let i = 0; i < n; i++) { const t = p[(i + 1) % n].clone().sub(p[(i - 1 + n) % n]).normalize(), z = new T.Vector3(0, 0, 1), o = new T.Vector3().crossVectors(t, z).normalize(); if (o.dot(p[i].clone().sub(c)) < 0) o.negate(); for (let j = 0; j < m; j++) { const a = j / m * 2 * Math.PI; v.push(p[i].clone().addScaledVector(o, Math.cos(a) * rx).addScaledVector(z, Math.sin(a) * rz)); ix.push(i * m + j, ((i + 1) % n) * m + j, i * m + (j + 1) % m, ((i + 1) % n) * m + j, ((i + 1) % n) * m + (j + 1) % m, i * m + (j + 1) % m); } } const g = new T.BufferGeometry().setFromPoints(v); g.setIndex(ix); g.computeVertexNormals(); return fixSide(g); }
/** Tira a lo largo de una curva, delgada hacia los lados y más alta. */
function band(c, a, b) { const n = 40, m = 8, v = [], ix = [], Y = new T.Vector3(0, 1, 0); for (let i = 0; i <= n; i++) { const p = c.getPoint(i / n), t = c.getTangent(i / n), s = new T.Vector3().crossVectors(t, Y).normalize(), u = new T.Vector3().crossVectors(s, t).normalize(), k = i > n - 3 ? 0.6 : 1; for (let j = 0; j < m; j++) { const q = j / m * 2 * Math.PI; v.push(p.clone().addScaledVector(s, Math.cos(q) * a * k).addScaledVector(u, Math.sin(q) * b * k)); if (i < n) ix.push(i * m + j, (i + 1) * m + j, i * m + (j + 1) % m, (i + 1) * m + j, (i + 1) * m + (j + 1) % m, i * m + (j + 1) % m); } } const g = new T.BufferGeometry().setFromPoints(v); g.setIndex(ix); g.computeVertexNormals(); return fixSide(g); }
/** Si las caras quedaron hacia adentro, las voltea. */
function fixSide(g) { const p = g.attributes.position, x = g.index.array; let v = 0; const a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), o = new T.Vector3().fromBufferAttribute(p, 0); for (let i = 0; i < x.length; i += 3) { a.fromBufferAttribute(p, x[i]).sub(o); b.fromBufferAttribute(p, x[i + 1]).sub(o); c.fromBufferAttribute(p, x[i + 2]).sub(o); v += a.dot(b.cross(c)); } if (v < 0) { for (let i = 0; i < x.length; i += 3) { const t = x[i]; x[i] = x[i + 1]; x[i + 1] = t; } g.computeVertexNormals(); } return g; }
