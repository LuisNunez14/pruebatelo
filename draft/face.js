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

/** Medidas de la cara en el modelo, para ubicar barba, lentes y la foto. */
export function facePlan(me) {
  const { P } = me, s = xy(P), at = (v, k) => P[v * 3 + k], ey = (s[0][1] + s[1][1]) / 2, cy = s[5][1], H = ey - cy, W = (s[7][0] - s[6][0]) / 2;
  return { src: s, ey, cy, H, W, my: (s[3][1] + s[4][1]) / 2, mw: (s[4][0] - s[3][0]) / 2, ny: s[2][1], mz: at(3730, 2), nz: at(297, 2), zc: me.lm.head.z, E: Math.abs(at(1119, 0) - at(81, 0)) / 2 };
}
/** Dónde crece la barba (0..1) en un punto del modelo. `kind`: 1 completa, 2 candado, 3 bigote. Se usa en la piel y en el pelo 3D. */
export const BEARD = `
uniform vec4 bA,bB; uniform vec2 bC; // (ojos y, mentón y, alto, media cara) (boca y, media boca, nariz y, centro z) (tipo, fuerza)
float beardAt(vec3 q){ float H=bA.z,x=abs(q.x),a=atan(x,q.z-bB.w),y=q.y; float wob=.012*sin(q.x*900.)+.012*sin(q.y*700.+q.x*400.);
 float cheek=mix(bB.x+H*.02,bA.x-H*.16,smoothstep(.42,1.35,a+wob)); float m=(1.-smoothstep(cheek-H*.10,cheek+H*.05,y+wob*H))*(1.-smoothstep(1.42,1.62,a));
 float jaw=H*.42*smoothstep(.45,1.3,a); m*=smoothstep(bA.y-H*.30+jaw,bA.y-H*.08+jaw,y+wob*H)*(1.-smoothstep(bA.w*.985,bA.w*1.03,x)*smoothstep(bB.x-H*.1,bB.x+H*.05,y));
 float tache=(1.-smoothstep(bB.y*1.05,bB.y*1.4,x))*smoothstep(bB.x-H*.03,bB.x+H*.03,y)*(1.-smoothstep(bB.z-H*.17,bB.z-H*.07,y))*mix(.75,1.,smoothstep(.0,.006,x));
 if(bC.x>2.5)m=0.; else if(bC.x>1.5)m*=1.-smoothstep(bB.y*.95,bB.y*1.35,x);
 m=max(m,tache); vec2 l=vec2(x/(bB.y*1.02),(y-bB.x)/(H*(y>bB.x?.085:.125))); m*=smoothstep(.85,1.15,length(l)); return clamp(m,0.,1.); }`;
export const beardUniforms = (me, kind, power) => { const f = facePlan(me); return { bA: { value: new T.Vector4(f.ey, f.cy, f.H, f.W) }, bB: { value: new T.Vector4(f.my, f.mw, f.ny, f.zc) }, bC: { value: new T.Vector2(kind, power) } }; };
let strands = null;
/** Trazos finos de vello, repetibles. */
function strandTex() {
  if (strands) return strands; const c = document.createElement('canvas'), n = 512; c.width = c.height = n; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, n, n); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  x.lineCap = 'round'; for (let i = 0; i < 1500; i++) { const a = r() * n, b = r() * n, t = Math.PI / 2 + (r() - 0.5) * 1.3, l = 14 + r() * 26, dx = Math.cos(t) * l, dy = Math.sin(t) * l, w = (r() - 0.5) * 9; x.strokeStyle = `rgba(255,255,255,${0.35 + r() * 0.6})`; x.lineWidth = 0.8 + r() * 0.9; for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) { if (a + ox < -50 || a + ox > n + 50 || b + oy < -50 || b + oy > n + 50) continue; x.beginPath(); x.moveTo(a + ox, b + oy); x.quadraticCurveTo(a + ox + dx / 2 + w, b + oy + dy / 2, a + ox + dx, b + oy + dy); x.stroke(); } }
  strands = new T.CanvasTexture(c); strands.wrapS = strands.wrapT = T.RepeatWrapping; strands.anisotropy = 4; return strands;
}
const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4), sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const Y3 = (c) => c[0] * 0.2126 + c[1] * 0.7152 + c[2] * 0.0722;

/**
 * Textura final de la piel: tono de la persona, vello, sombra de barba y, si hay, su cara.
 * o: { photo, pts, skin (RGB de la piel en la foto), tone (RGB final), beard, power, hair (hex), body (vello 0..1), lens (usa lentes), sharp (0..1) }
 */
export async function bakeSkin(renderer, me, o, size = 2048) {
  const { pkg, map, lm, P } = me, base = await pkg.getTexture(`skins/${me.base.skin}`, '2k', 2048), pl = facePlan(me), { src, ey, H, W, E } = pl, f = o.photo ? spline(src, o.pts) : null;
  const mh = map.mh, n = mh.length, uv = me.av.body.geometry.attributes.uv.array, pos = new Float32Array(n * 3), ph = new Float32Array(n * 2), al = new Float32Array(n * 2), rest = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const m = mh[i], v = m * 3, x = P[v], y = P[v + 1], z = P[v + 2], kind = map.kind[m];
    pos[i * 3] = uv[i * 2] * 2 - 1; pos[i * 3 + 1] = uv[i * 2 + 1] * 2 - 1; rest[i * 3] = x; rest[i * 3 + 1] = y; rest[i * 3 + 2] = z;
    const near = f && kind === 'head' && z > lm.head.z - 0.01, q = near ? f(x, y) : [0, 0]; ph[i * 2] = q[0]; ph[i * 2 + 1] = 1 - q[1];
    if (near) { // los párpados del modelo se conservan para que la mirada quede limpia; con lentes, también cejas y ojeras
      const r = Math.hypot(x / (W * 0.96), (y - (ey - H * 0.22)) / (H * 0.98)), eye = Math.min(...[0, 1].map((k) => Math.hypot((x - src[k][0]) / E, (y - src[k][1]) / (E * 0.62))));
      const band = o.lens ? Math.max(1 - sm(0.36, 0.56, (ey - y) / H * (y < ey ? 1 : 0)) * 1, 0) * (y < ey ? 1 : 1 - sm(0.36, 0.56, (y - ey) / H)) : 0;
      al[i * 2] = sm(0.12, 0.5, lm.nor[v + 2]) * (1 - sm(0.74, 1.0, r)) * sm(1.0, 1.75, eye) * (1 - band);
    }
    // vello: antebrazos, piernas y pecho
    const a = lm.along[m]; al[i * 2 + 1] = kind === 'arm' ? sm(0.42, 0.62, a) * (1 - sm(0.94, 1.02, a)) * (0.35 + 0.65 * sm(-0.7, 0.4, -lm.nor[v + 2] + lm.nor[v + 1])) : kind === 'leg' ? 0.95 * (1 - sm(lm.crotch - 0.1, lm.crotch, y)) * sm(lm.ankle, lm.ankle + 0.06, y) * (0.5 + 0.5 * sm(lm.knee + 0.1, lm.knee - 0.02, y)) : kind === 'torso' && z > 0 ? 0.8 * Math.exp(-((x / 0.075) ** 2) - (((y - lm.chest - 0.03) / 0.06) ** 2)) + 0.5 * Math.exp(-((x / 0.014) ** 2)) * (1 - sm(lm.waist + 0.02, lm.waist + 0.1, y)) : 0;
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('ph', new T.BufferAttribute(ph, 2)); g.setAttribute('al', new T.BufferAttribute(al, 2)); g.setAttribute('buv', new T.BufferAttribute(uv, 2)); g.setAttribute('rest', new T.BufferAttribute(rest, 3));
  g.setIndex(new T.BufferAttribute(me.av.fullIndex, 1));
  // brillo medio de las mejillas en la piel del modelo
  const bc = document.createElement('canvas'); bc.width = bc.height = 512; const bx = bc.getContext('2d', { willReadFrequently: true }); bx.drawImage(base.image, 0, 0, 512, 512);
  const cheek = [[0, 3], [1, 4]].map(([e, m]) => [(src[e][0] + src[m][0]) * 0.62, src[e][1] * 0.5 + src[m][1] * 0.5]), S = [0, 0, 0]; let cn = 0;
  for (const [x, y] of cheek) { let b = 0, d = 9; for (let i = 0; i < n; i++) if (map.kind[mh[i]] === 'head' && lm.nor[mh[i] * 3 + 2] > 0.2) { const e = Math.hypot(P[mh[i] * 3] - x, P[mh[i] * 3 + 1] - y); if (e < d) { d = e; b = i; } } const px = bx.getImageData(Math.round(uv[b * 2] * 512) - 5, Math.round(uv[b * 2 + 1] * 512) - 5, 10, 10).data; for (let i = 0; i < px.length; i += 4) { for (let k = 0; k < 3; k++) S[k] += lin(px[i + k]); cn++; } }
  const skinB = S.map((v) => v / cn), shade = 0.82 - 0.16 * sm(0.22, 0.6, Y3(o.tone.map(lin))), tone = o.tone.map((v, k) => lin(v) * shade * [1, 0.98, 1.06][k]), skinP = (o.skin ?? o.tone).map(lin), gain = tone.map((v, k) => v / Math.max(0.004, skinP[k]));
  const tex = o.photo ? new T.CanvasTexture(o.photo) : base; if (o.photo) tex.colorSpace = T.SRGBColorSpace; const hair = new T.Color(o.hair ?? '#17130f');
  const m = new T.ShaderMaterial({
    side: T.DoubleSide, depthTest: false, uniforms: { a: { value: base }, b: { value: tex }, s: { value: strandTex() }, tone: { value: new T.Vector3(...tone) }, k: { value: new T.Vector3(...tone.map((v, i) => v / skinB[i])) }, gain: { value: new T.Vector3(...gain) }, n: { value: Y3(skinB) }, hair: { value: new T.Vector3(hair.r, hair.g, hair.b) }, body: { value: o.body ?? 0 }, slope: { value: (o.slope ?? 0) / W }, has: { value: o.photo ? 1 : 0 }, sharp: { value: o.sharp ?? 1 }, ...beardUniforms(me, o.beard || 0, o.power || 0) },
    vertexShader: 'attribute vec2 ph,buv,al; attribute vec3 rest; varying vec2 p,u,w; varying vec3 q; void main(){p=ph;u=buv;w=al;q=rest;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `uniform sampler2D a,b,s; uniform vec3 tone,k,gain,hair; uniform float n,body,slope,has,sharp; varying vec2 p,u,w; varying vec3 q; ${BEARD}
void main(){ vec3 t=texture2D(a,u).rgb; float d=dot(t,vec3(.2126,.7152,.0722))/n; // el detalle de la piel del modelo con el color de la persona
 vec3 c=mix(tone*clamp(d,0.,1.6),t*k,.45);
 float m=bC.x>.5?beardAt(q)*step(bA.y-bA.z*.4,q.y)*step(bB.w-.02,q.z):0.;
 if(has>.5){ vec3 f=texture2D(b,p).rgb*gain*exp(-slope*q.x); float al=smoothstep(0.,1.,w.x)*mix(1.,.45,m); c=mix(c,f,al*mix(.55,1.,sharp)); }
 float st=texture2D(s,u*26.).r; c=mix(c,mix(c*.55,hair,.55),clamp(w.y*body*st*.95,0.,.85)); c*=1.-.07*w.y*body;
 float bs=texture2D(s,vec2(atan(q.x,q.z-bB.w)*2.6,q.y*30.)).r; c=mix(c,mix(c*.3,hair,.6),m*bC.y*clamp(.42+bs*.6,0.,1.));
 vec3 o=clamp(c,1e-5,1.); gl_FragColor=vec4(mix(o*12.92,1.055*pow(o,vec3(1./2.4))-.055,step(.0031308,o)),1.); }`,
  });
  const rt = new T.WebGLRenderTarget(size, size, { colorSpace: T.NoColorSpace }), sc = new T.Scene(), mesh = new T.Mesh(g, m); mesh.frustumCulled = false; sc.add(mesh);
  const old = renderer.getRenderTarget(), cc = renderer.getClearColor(new T.Color()).clone(), ca = renderer.getClearAlpha(); renderer.setRenderTarget(rt); renderer.setClearColor(new T.Color(...tone.map((v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055))), 1); renderer.clear(); renderer.render(sc, new T.Camera());
  const px = new Uint8Array(size * size * 4); renderer.readRenderTargetPixels(rt, 0, 0, size, size, px); renderer.setRenderTarget(old); renderer.setClearColor(cc, ca);
  const out = document.createElement('canvas'); out.width = out.height = size; out.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(px.buffer), size, size), 0, 0);
  rt.dispose(); g.dispose(); m.dispose(); if (o.photo) tex.dispose();
  return out;
}
