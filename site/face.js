// Cara desde una foto. Todo ocurre en este dispositivo: la foto nunca se envía.
import * as T from 'three';
import { evaluateShape } from './lib/humanforge.js';

// punto que la persona coloca -> vértices del modelo
export const POINTS = [
  { id: 'ojoD', v: [1119, 81], at: [0.36, 0.42] }, { id: 'ojoI', v: [6921, 7811], at: [0.64, 0.42] },
  { id: 'nariz', v: [297], at: [0.5, 0.57] }, { id: 'bocaD', v: [3730], at: [0.40, 0.70] }, { id: 'bocaI', v: [10398], at: [0.60, 0.70] },
  { id: 'menton', v: [5225], at: [0.5, 0.86] }, { id: 'ladoD', v: [5201], at: [0.24, 0.50] }, { id: 'ladoI', v: [11812], at: [0.76, 0.50] },
];
const SLIDERS = ['headWidth', 'headHeight', 'faceFat', 'jaw', 'chinHeight', 'noseLength', 'noseWidth', 'mouthWidth', 'mouthHeight', 'eyeSpacing', 'eyeHeight', 'foreheadHeight'];
const xy = (P) => POINTS.map(({ v }) => [0, 1].map((k) => v.reduce((s, i) => s + P[i * 3 + k], 0) / v.length));

/** Ajusta la forma de la cara a los puntos: devuelve controles -0.8..0.8. */
export function fitFace(pkg, config, pts) {
  const base = { ...config, detail: { ...config.detail } }; for (const s of SLIDERS) base.detail[s] = 0;
  const p0 = xy(evaluateShape(pkg, base)), col = SLIDERS.map((s) => [-1, 1].map((d) => xy(evaluateShape(pkg, { ...base, detail: { ...base.detail, [s]: d } })).map((p, i) => [p[0] - p0[i][0], p[1] - p0[i][1]])));
  const x = SLIDERS.map(() => 0), dst = pts.map(([a, b]) => [a, -b]);
  const cost = () => {
    const q = p0.map((p, i) => { let [a, b] = p; x.forEach((v, k) => { const c = col[k][v > 0 ? 1 : 0][i], w = Math.abs(v); a += c[0] * w; b += c[1] * w; }); return [a, b]; });
    const m = similarity(dst, q); let e = 0; // la foto se lleva al tamaño del modelo
    q.forEach((p, i) => { const [a, b] = m(dst[i]); e += (a - p[0]) ** 2 + (b - p[1]) ** 2; });
    return e * 1e4 + x.reduce((s, v) => s + v * v, 0) * 0.02;
  };
  let best = cost();
  for (let step = 0.3; step > 0.02; step *= 0.6) for (let r = 0; r < 4; r++) for (let k = 0; k < x.length; k++) for (const d of [step, -step]) {
    const o = x[k]; x[k] = Math.max(-0.8, Math.min(0.8, o + d)); const c = cost(); if (c < best) best = c; else x[k] = o;
  }
  return Object.fromEntries(SLIDERS.map((s, k) => [s, x[k]]));
}
function similarity(src, dst) {
  const n = src.length, m = (a, k) => a.reduce((s, p) => s + p[k], 0) / n, sx = m(src, 0), sy = m(src, 1), dx = m(dst, 0), dy = m(dst, 1);
  let a = 0, b = 0, v = 0; src.forEach((p, i) => { const x = p[0] - sx, y = p[1] - sy, u = dst[i][0] - dx, w = dst[i][1] - dy; a += x * u + y * w; b += x * w - y * u; v += x * x + y * y; });
  a /= v; b /= v; return ([x, y]) => [a * (x - sx) - b * (y - sy) + dx, b * (x - sx) + a * (y - sy) + dy];
}
/** Interpolación suave que pasa por los puntos (modelo -> foto). */
function spline(src, dst) {
  const n = src.length, U = (r2) => r2 < 1e-12 ? 0 : r2 * Math.log(r2), M = Array.from({ length: n + 3 }, () => new Float64Array(n + 5));
  for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) M[i][j] = U((src[i][0] - src[j][0]) ** 2 + (src[i][1] - src[j][1]) ** 2) + (i === j ? 2e-5 : 0); M[i][n] = M[n][i] = 1; M[i][n + 1] = M[n + 1][i] = src[i][0]; M[i][n + 2] = M[n + 2][i] = src[i][1]; M[i][n + 3] = dst[i][0]; M[i][n + 4] = dst[i][1]; }
  const N = n + 3;
  for (let c = 0; c < N; c++) { let p = c; for (let r = c; r < N; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r; [M[c], M[p]] = [M[p], M[c]]; for (let r = 0; r < N; r++) if (r !== c) { const f = M[r][c] / M[c][c]; if (f) for (let k = c; k < N + 2; k++) M[r][k] -= f * M[c][k]; } }
  return (x, y) => [0, 1].map((q) => { const w = (i) => M[i][N + q] / M[i][i]; let s = w(n) + w(n + 1) * x + w(n + 2) * y; for (let i = 0; i < n; i++) s += w(i) * U((x - src[i][0]) ** 2 + (y - src[i][1]) ** 2); return s; });
}

/** Pinta la foto sobre la piel y devuelve un lienzo 2048 con la textura final. */
export async function bakeFace(renderer, me, photo, pts, size = 2048) {
  const { pkg, map, lm, P } = me, base = me.av.pkg.getTexture ? await pkg.getTexture(`skins/${me.base.skin}`, '2k', 2048) : null;
  const src = xy(P), f = spline(src, pts), eyeY = (src[0][1] + src[1][1]) / 2, chinY = src[5][1], H = eyeY - chinY, W = (src[7][0] - src[6][0]) / 2;
  const E = Math.abs(P[POINTS[0].v[0] * 3] - P[POINTS[0].v[1] * 3]) / 2, mh = map.mh, n = mh.length, uv = me.av.body.geometry.attributes.uv.array, pos = new Float32Array(n * 3), ph = new Float32Array(n * 2), al = new Float32Array(n);
  const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  for (let i = 0; i < n; i++) {
    const v = mh[i] * 3, x = P[v], y = P[v + 1];
    pos[i * 3] = uv[i * 2] * 2 - 1; pos[i * 3 + 1] = uv[i * 2 + 1] * 2 - 1;
    const near = map.kind[mh[i]] === 'head' && P[v + 2] > lm.head.z - 0.01;
    const q = near ? f(x, y) : [0, 0]; ph[i * 2] = q[0]; ph[i * 2 + 1] = 1 - q[1];
    const r = Math.hypot(x / (W * 0.96), (y - (eyeY - H * 0.22)) / (H * 0.98));
    // los párpados del modelo se conservan para que la mirada quede limpia
    const eye = Math.min(...[0, 1].map((k) => Math.hypot((x - src[k][0]) / E, (y - src[k][1]) / (E * 0.62))));
    al[i] = near ? sm(0.12, 0.5, lm.nor[v + 2]) * (1 - sm(0.74, 1.0, r)) * sm(1.0, 1.75, eye) : 0;
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('ph', new T.BufferAttribute(ph, 2)); g.setAttribute('al', new T.BufferAttribute(al, 1)); g.setAttribute('buv', new T.BufferAttribute(uv, 2));
  g.setIndex(new T.BufferAttribute(me.av.fullIndex, 1));
  const tex = new T.CanvasTexture(photo); tex.colorSpace = T.SRGBColorSpace;
  // tono medio de mejillas en la foto y en la piel del modelo
  const ctx = photo.getContext('2d', { willReadFrequently: true }), cheek = [[0, 3], [1, 4]].map(([e, m]) => [(src[e][0] * 0.62 + src[m][0] * 0.62), (src[e][1] * 0.42 + src[m][1] * 0.58)]);
  const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4), avg = (data) => { const s = [0, 0, 0]; for (let i = 0; i < data.length; i += 4) for (let k = 0; k < 3; k++) s[k] += lin(data[i + k]); return s.map((v) => v / (data.length / 4)); };
  const grab = (c, w, h, x, y, r) => avg(c.getImageData(Math.max(0, Math.min(w - r, x * w - r / 2)), Math.max(0, Math.min(h - r, y * h - r / 2)), r, r).data);
  const mean = (a) => [0, 1, 2].map((k) => (a[0][k] + a[1][k]) / 2), rr = Math.max(4, Math.round(photo.width * 0.04));
  const skinP = mean(cheek.map(([x, y]) => { const q = f(x, y); return grab(ctx, photo.width, photo.height, q[0], q[1], rr); }));
  const bc = document.createElement('canvas'); bc.width = bc.height = 512; const bx = bc.getContext('2d', { willReadFrequently: true }); bx.drawImage(base.image, 0, 0, 512, 512);
  const skinB = mean(cheek.map(([x, y]) => { let b = 0, d = 9; for (let i = 0; i < n; i++) if (al[i] > 0.3) { const e = Math.hypot(P[mh[i] * 3] - x, P[mh[i] * 3 + 1] - y); if (e < d) { d = e; b = i; } } return grab(bx, 512, 512, uv[b * 2], uv[b * 2 + 1], 8); }));
  const ratio = skinP.map((v, k) => Math.min(1.7, Math.max(0.12, v / skinB[k])));
  const m = new T.ShaderMaterial({
    side: T.DoubleSide, depthTest: false, uniforms: { a: { value: base }, b: { value: tex }, k: { value: new T.Vector3(...ratio) }, m: { value: new T.Vector3(...skinP) }, g: { value: 1 + 0.3 * sm(0.12, 0.5, skinP[0] * 0.21 + skinP[1] * 0.72 + skinP[2] * 0.07) }, n: { value: skinB[0] * 0.21 + skinB[1] * 0.72 + skinB[2] * 0.07 } },
    vertexShader: 'attribute vec2 ph,buv; attribute float al; varying vec2 p,u; varying float w; void main(){p=ph;u=buv;w=al;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: 'uniform sampler2D a,b; uniform vec3 k,m; uniform float n,g; varying vec2 p,u; varying float w; void main(){vec3 t=texture2D(a,u).rgb; vec3 c=min(mix(m*clamp(dot(t,vec3(.21,.72,.07))/n,0.,1.5),t*k,.2),1.); /* el detalle de la piel del modelo con el color de la persona */ vec3 f=texture2D(b,p).rgb; vec3 o=mix(c,f,smoothstep(0.,1.,w)); o=pow(max(o,1e-5),vec3(g)); /* la foto ya trae su luz: se compensa la de la escena */ gl_FragColor=vec4(mix(o*12.92,1.055*pow(max(o,1e-5),vec3(1./2.4))-.055,step(.0031308,o)),1.);}',
  });
  const rt = new T.WebGLRenderTarget(size, size, { colorSpace: T.NoColorSpace }), sc = new T.Scene(), mesh = new T.Mesh(g, m); mesh.frustumCulled = false; sc.add(mesh);
  const old = renderer.getRenderTarget(), cc = renderer.getClearColor(new T.Color()).clone(), ca = renderer.getClearAlpha(); renderer.setRenderTarget(rt); renderer.setClearColor(new T.Color(...skinP), 1); renderer.clear(); renderer.render(sc, new T.Camera());
  const px = new Uint8Array(size * size * 4); renderer.readRenderTargetPixels(rt, 0, 0, size, size, px); renderer.setRenderTarget(old); renderer.setClearColor(cc, ca);
  const out = document.createElement('canvas'); out.width = out.height = size; const o = out.getContext('2d');
  o.putImageData(new ImageData(new Uint8ClampedArray(px.buffer), size, size), 0, 0);
  rt.dispose(); g.dispose(); m.dispose(); tex.dispose();
  return out;
}
