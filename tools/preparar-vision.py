# Prepara MediaPipe para servirlo desde la propia página, sin direcciones externas.
# uso: preparar-vision.py paquete-0.10.21 selfie_multiclass_256x256.tflite face_landmarker.task salida
# La versión 0.10.21 no trae el envío de métricas a Google que sí traen las recientes.
import sys, gzip, json, base64, pathlib, re
import numpy as np, tflite
pkg, seg, face, out = map(pathlib.Path, sys.argv[1:]); out.mkdir(parents=True, exist_ok=True)
js = (pkg / 'vision_bundle.mjs').read_text()
assert not re.search(r'https?://', js), 'el paquete trae direcciones externas'
(out / 'vision.js').write_text(re.sub(r'\n//# sourceMappingURL=.*', '', js))
(out / 'loader.js').write_text((pkg / 'wasm/vision_wasm_internal.js').read_text())
def pack(b, name): (out / (name + '.gz.json')).write_text(json.dumps(base64.b64encode(gzip.compress(b, 9, mtime=0)).decode()))
pack((pkg / 'wasm/vision_wasm_internal.wasm').read_bytes(), 'wasm')
raw = bytearray(seg.read_bytes()); m = tflite.Model.GetRootAsModel(raw, 0); a = np.frombuffer(raw, np.uint8); n = 0
for s in range(m.SubgraphsLength()):
    g = m.Subgraphs(s)
    for i in range(g.TensorsLength()):
        t = g.Tensors(i)
        if t.Type() != tflite.TensorType.FLOAT32: continue
        d = m.Buffers(t.Buffer()).DataAsNumpy()
        if isinstance(d, int) or len(d) < 4: continue
        # la mitad de los bits de cada peso no cambia el resultado y así se comprime mejor
        w = d.view(np.uint32) if d.flags.aligned else np.frombuffer(d.tobytes(), np.uint32); r = ((w.astype(np.uint64) + (1 << 12)) & ~np.uint64((1 << 13) - 1)).astype(np.uint32)
        o = d.__array_interface__['data'][0] - a.__array_interface__['data'][0]; raw[o:o + len(d)] = r.tobytes(); n += len(r)
pack(bytes(raw), 'seg'); pack(face.read_bytes(), 'face'); print(n, 'pesos')
