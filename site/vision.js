// MediaPipe (Apache 2.0) servido desde esta misma página: encuentra la cara, el pelo, la piel y la ropa. Todo ocurre en el dispositivo.
let kit = null;
const bytes = async (n) => {
  const r = await fetch(new URL(`./mp/${n}.gz.json`, import.meta.url)); if (!r.ok) throw new Error('visión ' + n);
  const s = atob(await r.json()), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
  return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
};
/** Carga los detectores la primera vez que hacen falta. */
export function eyes(onStep) {
  return kit ??= (async () => {
    onStep?.('vision'); const [m, wasm, seg, face] = await Promise.all([import('./mp/vision.js'), bytes('wasm'), bytes('seg'), bytes('face')]);
    const url = URL.createObjectURL(new Blob([wasm], { type: 'application/wasm' })), files = { wasmLoaderPath: new URL('./mp/loader.js', import.meta.url).href, wasmBinaryPath: url };
    // en el procesador: da lo mismo en todos los teléfonos y no compite con el 3D por la tarjeta gráfica
    const S = await m.ImageSegmenter.createFromOptions(files, { baseOptions: { modelAssetBuffer: seg, delegate: 'CPU' }, runningMode: 'IMAGE', outputCategoryMask: false, outputConfidenceMasks: true });
    const F = await m.FaceLandmarker.createFromOptions(files, { baseOptions: { modelAssetBuffer: face, delegate: 'CPU' }, runningMode: 'IMAGE', numFaces: 4, minFaceDetectionConfidence: 0.4, minFacePresenceConfidence: 0.4 });
    URL.revokeObjectURL(url); return { S, F };
  })().catch((e) => { kit = null; throw e; });
}
export const KIND = { bg: 0, hair: 1, body: 2, face: 3, cloth: 4, other: 5 };
/** Seis mapas de confianza (0..1) del tamaño del lienzo. */
export async function regions(c, onStep) {
  const { S } = await eyes(onStep), r = S.segment(c), l = r.confidenceMasks.map((m) => ({ w: m.width, h: m.height, d: m.getAsFloat32Array().slice() })); r.confidenceMasks.forEach((m) => m.close()); r.close?.(); return l;
}
/** Los 478 puntos de la cara más grande, en píxeles, o null. */
export async function faceMesh(c, onStep) {
  const { F } = await eyes(onStep), r = F.detect(c); let best = null, s = 0;
  for (const f of r.faceLandmarks ?? []) { const p = f.map((q) => [q.x * c.width, q.y * c.height, q.z * c.width]), d = Math.hypot(p[454][0] - p[234][0], p[454][1] - p[234][1]); if (d > s) { s = d; best = p; } } return best;
}
