// La versión virtual: medidas -> cuerpo, ropa por capas, poses y caminar.
import * as T from 'three';
import { HumanAvatar, evaluateShape, readGlb, toFloat } from './lib/humanforge.js';
import { buildBeard, buildGlasses } from './extras.js';
import { EXTRA, Mold, bodyTargets } from './shape.js';
import { BodyMap, buildGarment, buildSkirt, cullUnder, fabricMaterial, makeRoom, outer } from './garments.js';

const X = new T.Vector3(1, 0, 0), Y = new T.Vector3(0, 1, 0), Z = new T.Vector3(0, 0, 1);
const rot = (axis, deg) => new T.Quaternion().setFromAxisAngle(axis, deg * Math.PI / 180);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

export class Me {
  constructor(pkg) {
    this.pkg = pkg;
    this.map = new BodyMap(pkg, { toFloat });
    this.mold = new Mold(this.map); pkg.mold = (P, m) => this.mold.apply(P, m);
    this.av = new HumanAvatar(pkg);
    this.root = new T.Group(); this.root.add(this.av.group);
    this.worn = new Map(); this.pose = 'natural'; this.t = 1; this.cur = null; this.scale = 1;
    this.fixed = {}; this.queue = Promise.resolve();
  }

  // ---------------------------------------------------------- medidas
  /** Volumen (l) y contornos (cm) del cuerpo para una configuración. */
  gauge(c, scale) {
    const P = evaluateShape(this.pkg, c, this.tmp ??= new Float32Array(this.pkg.base.length)), t = this.map.tris;
    let gy = 0; for (const i of this.pkg.manifest.groundVerts) gy += P[i * 3 + 1]; gy /= this.pkg.manifest.groundVerts.length;
    let v = 0, top = 0;
    for (let i = 0; i < t.length; i += 3) {
      const a = t[i] * 3, b = t[i + 1] * 3, d = t[i + 2] * 3;
      v += P[a] * (P[b + 1] * P[d + 2] - P[b + 2] * P[d + 1]) - P[a + 1] * (P[b] * P[d + 2] - P[b + 2] * P[d]) + P[a + 2] * (P[b] * P[d + 1] - P[b + 1] * P[d]);
      top = Math.max(top, P[a + 1]);
    }
    const J = (n) => { const ids = this.pkg.manifest.bones[this.map.names.indexOf(n)].head; return ids.reduce((s, i) => s + P[i * 3 + 1], 0) / ids.length; };
    const h = (top - gy), k = scale ?? 1;
    const E = this.edges ??= Uint16Array.from([...Array(t.length).keys()].flatMap((i) => { const a = t[i], b = t[i % 3 === 2 ? i - 2 : i + 1], K = this.map.kind; return a > b || !['torso', 'leg'].includes(K[a]) || !['torso', 'leg'].includes(K[b]) ? [] : [a, b]; }));
    const ring = (y) => {
      const pts = [];
      for (let i = 0; i < E.length; i += 2) {
        const a = E[i] * 3, b = E[i + 1] * 3, y0 = P[a + 1], y1 = P[b + 1]; if ((y0 - y) * (y1 - y) > 0 || y0 === y1) continue;
        const s = (y - y0) / (y1 - y0); pts.push([P[a] + (P[b] - P[a]) * s, P[a + 2] + (P[b + 2] - P[a + 2]) * s]);
      }
      ext = [0, 2].map((_, j) => { let a = 9, b = -9; for (const p of pts) { a = Math.min(a, p[j]); b = Math.max(b, p[j]); } return b - a; });
      return perimeterAt = perimeter(pts) * k * 100;
    };
    let ext, perimeterAt; const at = {}, see = (id, y) => { at[id] = { y: (y - gy) / h, w: ext[0] / h, d: ext[1] / h }; };
    const sp = J('Spine'), sp2 = J('Spine2'), hip = J('LeftUpLeg');
    let hips = 0; for (let y = hip - 0.08; y < hip + 0.06; y += 0.02) { const r = ring(y); if (r > hips) { hips = r; see('hips', y); } }
    let chest = 0; for (let y = sp2 - 0.02; y < sp2 + 0.10; y += 0.02) { const r = ring(y); if (r > chest) { chest = r; see('chest', y); } }
    let waist = 999; for (let y = sp; y < sp2; y += 0.02) { const r = ring(y); if (r < waist) { waist = r; see('waist', y); } }
    ring(gy + h * 0.6); see('navel', gy + h * 0.6); const navel = perimeterAt, depth = ext[1] * k * 100;
    return { height: h, navel, depth, litres: Math.abs(v) / 6 * k ** 3 * 1000, chest, waist, hips, at };
  }
  /** Busca el cuerpo que cumple altura, peso y contornos, con el largo y grosor de cada parte según gente real y lo que se sabe de la persona. */
  solve(m) {
    const { sex, height, weight, age, muscle, mix, chest, waist, hips, seen } = m, key = JSON.stringify([sex, height, weight, age, muscle, mix, chest, waist, hips, seen, EXTRA.map((k) => m[k])]), had = (this.solved ??= new Map()).get(key), s = had ?? this.search(m);
    if (!had) { if (this.solved.size > 5) this.solved.clear(); this.solved.set(key, s); } return { ...s, config: { ...s.config, detail: { ...s.config.detail } } };
  }
  search(m) {
    const c = {
      gender: m.sex === 'f' ? 0 : m.sex === 'x' ? 0.5 : 1, age: clamp((m.age - 18) / 72, 0, 1), muscle: m.muscle ?? 0.5, weight: 0.5, height: clamp((m.height - 145) / 55, 0.02, 0.98),
      proportions: 0.6, cupSize: m.sex === 'f' ? 0.5 : 0.4, firmness: 0.6, african: m.mix === 'african' ? 1 : 0, asian: m.mix === 'asian' ? 1 : 0, caucasian: m.mix === 'african' || m.mix === 'asian' ? 0 : 1, detail: {}, mold: {},
    };
    if (!m.mix || m.mix === 'mixed') c.african = c.asian = c.caucasian = 1 / 3;
    const goal = bodyTargets(m), H = () => m.height / 100 / this.gauge(c).height; let k = H();
    const bis = (lo, hi, set, get, want, n = 9) => { for (let i = 0; i < n; i++) { const x = (lo + hi) / 2; set(x); if (get(this.gauge(c, k)) < want) lo = x; else hi = x; } };
    const read = () => { this.gauge(c, k); return this.mold.read(this.tmp, perimeter); };
    for (let r = 0; r < 3; r++) {
      const near = (x, d, lo, hi) => (r ? [Math.max(lo, x - d[r - 1]), Math.min(hi, x + d[r - 1])] : [lo, hi]), n = r ? 5 : 7;
      bis(...near(c.weight, [0.6, 0.2], 0, 14), (x) => { c.weight = x; }, (g) => g.litres, m.weight / 1.01, r ? 6 : 10); k = H();
      for (const id of ['hips', 'waist', 'chest']) bis(...near(c.detail[id], [0.4, 0.15], -1, 1), (x) => { c.detail[id] = x; }, (g) => (id === 'waist' && !m.waist ? g.navel : g[id]), goal[id], n);
      bis(...near(c.detail.belly, [0.2, 0.1], -0.3, 0.42), (x) => { c.detail.belly = x; }, (g) => g.depth, goal.belly, n - 1);
      for (let q = 0; q < 2; q++) { this.mold.fit(c.mold, read(), goal, k * 100); k = H(); }
    }
    const result = this.gauge(c, k); return { config: c, scale: k, result, goal, sizes: this.mold.read(this.tmp, perimeter) };
  }

  async setBody(m, look) {
    const s = this.solve(m);
    this.scale = s.scale; this.result = s.result; this.goal = s.goal; this.root.scale.setScalar(s.scale);
    const age = m.age < 40 ? 'young' : m.age < 62 ? 'middleage' : 'old', sex = m.sex === 'f' ? 'female' : 'male';
    this.look = { ...look }; this.base = { ...s.config, skin: `${age}_${look.skin ?? 'caucasian'}_${sex}`, skinTint: look.tint ?? '#ffffff', eyes: look.eyes ?? 'brown', hair: look.hair || null, hairColor: look.hairColor ?? '#1a1412', eyebrows: look.face && !look.glasses ? null : (sex === 'female' ? 'eyebrow002' : 'eyebrow001'), eyebrowColor: look.hairColor ?? '#1a1412', eyelashes: look.face && !look.glasses ? null : (sex === 'female' ? 'eyelashes02' : 'eyelashes01') };
    await this.refresh(true);
    return s;
  }

  // ---------------------------------------------------------- ropa
  /** items: [{ slot, layer, shape, ... }] */
  wear(items) { this.items = items; return this.refresh(false); }
  refresh(body) { this.queue = this.queue.catch(() => {}).then(() => this._refresh(body)); return this.queue; }
  async _refresh(body) {
    const items = this.items ?? [];
    const proxies = items.filter((i) => i.shape.proxy).map((i) => i.shape.proxy);
    if (body || proxies.join() !== this.proxyKey) {
      this.root.remove(this.av.group);
      this.proxyKey = proxies.join();
      await this.av.setConfig({ ...this.base, clothes: proxies });
      this.P = this.av.positions; this.lm = this.map.measure(this.P);
      this.root.add(this.av.group); this.trim();
      if (this.faceMap) { this.av.skinMat.map = this.faceMap; }
      if (body) for (const id of [...this.worn.keys()]) this.drop(id);
    }
    const want = new Set(items.map((i) => i.id));
    const made = [];
    const low = [];
    for (const it of [...items].sort((a, b) => a.layer - b.layer)) if (!it.shape.proxy) {
      const key = it.key + (it.layer > 1 ? '|' + low.map((q) => q.key).join() : ''), old = this.worn.get(it.id);
      const m = old?.key === key ? old : await this.make(it, it.layer > 1 && low.length ? outer(this.map, this.lm, low.map((q) => q.geo), it.shape.inner ? this.lm.armpit + 0.05 : undefined) : null);
      if (m !== old) made.push([it, m, key]);
      if (it.layer > 0 && it.shape.base !== 'cap') low.push({ key: it.key, geo: m.mesh.geometry });
    }
    for (const [it, m, key] of made) { this.drop(it.id); m.key = key; m.layer = it.layer; this.worn.set(it.id, m); this.av.group.add(m.mesh); m.mesh.bind(this.av.skeleton, this.av.body.bindMatrix); }
    for (const id of [...this.worn.keys()]) if (!want.has(id)) this.drop(id);
    this.av.proxies.get('eyes')?.mesh.material.color.set('#9c7f70'); // café oscuro
    // zapatos y sombrero del paquete: color y sin sus medias
    for (const it of items) if (it.shape.proxy) {
      const p = this.av.proxies.get(`clothes:${it.shape.proxy}`); if (!p) continue;
      if (!p.trim && /^shoes/.test(it.shape.proxy)) { p.trim = 1; p.mesh.geometry.setIndex(component(p.mesh.geometry, (c) => c.hi < 0.13)); }
      tint(p.mesh.material, it.shape.color, it.shape.gray);
      p.mesh.castShadow = true;
    }
    if (body) { const h = this.av.proxies.get('hair'); if (h) h.mesh.geometry.userData.at = null; } // el pelo se acomodó al cuerpo nuevo
    this.hide(items);
    this.av.group.traverse((o) => { if (o.isSkinnedMesh) { o.castShadow = !o.userData.softPass; o.receiveShadow = true; o.frustumCulled = false; } });
    this.restPose();
  }
  /** Barba y lentes: siguen a la cabeza. */
  trim() {
    const { beard, glasses } = this.look ?? {}; const free = (o) => { o.removeFromParent(); o.traverse((q) => { q.geometry?.dispose(); q.material?.dispose(); }); };
    if (this.beard) free(this.beard); if (this.glasses) free(this.glasses); this.beard = this.glasses = null;
    if (beard?.length) { this.beard = buildBeard(this, beard); this.av.group.add(this.beard); this.beard.bind(this.av.skeleton, this.av.body.bindMatrix); }
    if (glasses) { const i = this.map.names.indexOf('Head'); this.glasses = buildGlasses(this, glasses); this.glasses.applyMatrix4(this.av.skeleton.boneInverses[i]); this.av.bones[i].add(this.glasses); }
  }
  drop(id) { const m = this.worn.get(id); if (!m) return; this.av.group.remove(m.mesh); m.mesh.geometry.dispose(); m.mesh.material.dispose(); this.worn.delete(id); }

  async make(it, under) {
    const s = it.shape, layer = it.layer, k = this.scale;
    const min = [0.0025, 0.005, 0.0095, 0.018][layer] ?? 0.006;
    let r, mat;
    if (s.tpl) {
      r = await this.template(s.tpl, s.part, Math.max(0, (s.ease ?? 0)) / k + (layer - 1) * 0.0015, under, s.inner);
      if (s.photo || s.fabric) { mat = fabricMaterial({ ...s, box: r.geo.userData.box }); mat.normalMap = r.normal; }
      else { mat = new T.MeshPhysicalMaterial({ map: r.map, normalMap: r.normal, roughness: 0.86, side: T.DoubleSide, sheen: 0.2, sheenRoughness: 0.7 }); tint(mat, s.color, s.gray); }
    } else {
      const o = { ...s, min, under, ease: (s.ease ?? 0.012) / k + (layer === 3 ? 0.008 : 0) };
      r = s.base === 'skirt' ? buildSkirt(this.map, this.lm, o) : buildGarment(this.map, this.lm, o);
      const [bx, b0, b1] = r.geo.userData.box; mat = fabricMaterial({ ...s, box: [s.torso ? Math.abs(this.lm.arms.Left.s.x) + 0.02 : bx, b0, b1] });
    }
    const mesh = new T.SkinnedMesh(r.geo, mat); mesh.name = it.id;
    return { mesh, cover: r.cover, hides: r.hides ?? r.cover, seen: r.seen, hem: s.base === 'top' ? r.sizes.yBot : s.tpl && s.part === 'top' ? r.geo.userData.box[1] : 9 };
  }
  /** Una pieza (camisa o pantalón) de un conjunto del paquete. */
  async template(id, part, ease, under, inner) {
    const pkg = this.pkg, meta = pkg.manifest.proxies.find((p) => p.kind === 'clothes' && p.id === id), key = `clothes-${id}`;
    if (!pkg.proxyCache.has(key)) pkg.proxyCache.set(key, pkg.fetchBinary(`${pkg.baseUrl}/${meta.file}`).then(readGlb));
    const g = await pkg.proxyCache.get(key), P = this.P;
    const tex = (f, n) => f ? pkg.getTexture(f.replace(/\.webp$/, ''), '2k', n) : null;
    const [map, normal] = await Promise.all([tex(meta.texture, meta.textureSize), tex(meta.normalTexture, 1024)]);
    const A = g.attributes, R = A._REFS.array, W = toFloat(A._REFW), O = toFloat(A._OFFS), n = R.length / 3;
    const s = meta.scale.map(([a, b, d], k) => Math.abs(P[a * 3 + k] - P[b * 3 + k]) / d), pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] = W[i * 3] * P[R[i * 3] * 3 + k] + W[i * 3 + 1] * P[R[i * 3 + 1] * 3 + k] + W[i * 3 + 2] * P[R[i * 3 + 2] * 3 + k] + O[i * 3 + k] * s[k];
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new T.BufferAttribute(toFloat(A.TEXCOORD_0), 2));
    geo.setAttribute('skinIndex', new T.BufferAttribute(Uint16Array.from(A._JOINTS.array), 4));
    geo.setAttribute('skinWeight', new T.BufferAttribute(toFloat(A._WEIGHTS), 4));
    geo.setIndex([...g.index]);
    const H = this.lm.top;
    const idx = component(geo, part === 'bottom' ? (c) => c.lo < 0.45 * H && c.hi < 0.7 * H : (c) => c.lo >= 0.42 * H && c.n > 60 && c.n !== inner);
    geo.setIndex(idx); weldNormals(geo);
    const near = (this.near ??= new Map()).get(id) ?? this.map.nearest(pos, A._JOINTS.array, geo.attributes.skinWeight.array, P); this.near.set(id, near);
    const used = new Set(idx), kind = this.map.kind, nor = geo.attributes.normal.array;
    let bx = 0, y0 = 9, y1 = -9, tb = part === 'bottom' ? 9 : 0;
    for (const i of used) {
      const y = pos[i * 3 + 1], e = ease * (part === 'bottom' ? T.MathUtils.smoothstep(-y, -this.lm.waist, -this.lm.crotch + 0.1) * 0.9 + 0.1 : T.MathUtils.smoothstep(-y, -this.lm.neck.y, -this.lm.armpit) * 0.85 + 0.15);
      pos[i * 3] += nor[i * 3] * e; pos[i * 3 + 2] += nor[i * 3 + 2] * e;
      { // en cuerpos grandes la piel crece más que la prenda: la tela siempre queda por fuera
        const v = near[i] * 3, q = this.lm.nor, d = (pos[i * 3] - P[v]) * q[v] + (y - P[v + 1]) * q[v + 1] + (pos[i * 3 + 2] - P[v + 2]) * q[v + 2], h = Math.hypot(q[v], q[v + 2]), need = 0.006 + 0.012 * T.MathUtils.smoothstep(y, this.lm.hips.y, this.lm.waist);
        if (part === 'bottom' && d < need && d > -0.09 && h > 0.35) { pos[i * 3] += (need - d) * q[v] / h; pos[i * 3 + 2] += (need - d) * q[v + 2] / h; }
      }
      bx = Math.max(bx, Math.abs(pos[i * 3])); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
    if (under) {
      const top = inner ? this.lm.armpit + 0.05 : this.lm.waist + 0.08, move = [...used].filter((i) => pos[i * 3 + 1] < top && kind[near[i]] !== 'arm');
      const room = makeRoom(this.lm, under, move.map((i) => [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]]));
      for (const i of move) { const [x, z] = room(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]), f = 1 - T.MathUtils.smoothstep(pos[i * 3 + 1], top - 0.05, top); pos[i * 3] += x * f; pos[i * 3 + 2] += z * f; bx = Math.max(bx, Math.abs(pos[i * 3])); }
    }
    geo.setAttribute('aRest', new T.BufferAttribute(pos.slice(), 3));
    geo.setAttribute('aEdge', new T.BufferAttribute(new Float32Array(n * 2).fill(1), 2));
    geo.userData = { box: [bx, y0, y1], full: Uint32Array.from(idx), src: near };
    // qué parte del cuerpo tapa
    const cover = new Float32Array(this.map.N).fill(-1), del = new Uint8Array(this.map.N);
    meta.deleteVerts?.forEach(([a, b]) => del.fill(1, a, b + 1));
    for (let v = 0; v < cover.length; v++) if (del[v]) { const y = P[v * 3 + 1], arm = this.map.kind[v] === 'arm'; cover[v] = part === 'bottom' ? (arm ? -1 : y1 - y) : arm ? 0.2 : y - y0; }
    // y qué parte de la ropa de debajo tapa: el torso hasta el borde y las mangas hasta el puño
    const { along, armLen, armpit } = this.lm, hides = cover.slice();
    if (part !== 'bottom') {
      let cuff = 0; for (const i of used) if (kind[near[i]] === 'arm') cuff = Math.max(cuff, along[near[i]]);
      for (let v = 0; v < hides.length; v++) { const y = P[v * 3 + 1]; if (kind[v] === 'arm') hides[v] = Math.max(hides[v], (cuff - along[v]) * armLen + 0.03); else if (kind[v] && y < armpit) hides[v] = Math.max(hides[v], y - y0); }
    }
    // chaqueta abierta: por la abertura del frente se ve lo que hay debajo
    let seen;
    if (inner) {
      const S = 0.02, gap = new Float32Array(Math.ceil(this.lm.top / S) + 1).fill(9);
      for (const i of used) if (kind[near[i]] !== 'arm' && pos[i * 3 + 2] > this.P[near[i] * 3 + 2] && nor[i * 3 + 2] > 0) { const q = Math.round(pos[i * 3 + 1] / S); gap[q] = Math.min(gap[q], Math.abs(pos[i * 3])); }
      seen = (x, y, z) => { const q = Math.round(y / S), w = Math.max(gap[q - 1] ?? 0, gap[q] ?? 9, gap[q + 1] ?? 0); return z > 0 && (w > 1 || Math.abs(x) < w + 0.025); };
      for (let v = 0; v < cover.length; v++) if (kind[v] !== 'arm' && this.lm.nor[v * 3 + 2] > 0 && seen(P[v * 3], P[v * 3 + 1], 1)) cover[v] = hides[v] = -1;
    }
    return { geo, map, normal, cover, hides, seen };
  }
  /** Oculta piel y capas internas que ya están tapadas. */
  hide(items) {
    const { av } = this, full = av.fullIndex, mh = av.mh, N = this.map.N, gone = new Uint8Array(N);
    const list = [...this.worn.values()].sort((a, b) => a.layer - b.layer);
    for (const m of list) for (let v = 0; v < N; v++) if (m.cover[v] > 0.022) gone[v] = 1;
    const shoe = new Float32Array(N).fill(-1);
    for (const it of items) if (it.shape.proxy) { const p = this.pkg.manifest.proxies.find((q) => q.id === it.shape.proxy); p.deleteVerts?.forEach(([a, b]) => { for (let v = a; v <= b; v++) if (!/^shoes/.test(p.id) || this.P[v * 3 + 1] < 0.085) { gone[v] = 1; shoe[v] = 1; } }); }
    const keep = [];
    for (let i = 0; i < full.length; i += 3) if (!(gone[mh[full[i]]] && gone[mh[full[i + 1]]] && gone[mh[full[i + 2]]])) keep.push(full[i], full[i + 1], full[i + 2]);
    av.body.geometry.setIndex(keep);
    for (const m of list) cullUnder(m.mesh.geometry, [...list.filter((q) => q.layer > m.layer).map((q) => q.hides), ...(m.layer ? [] : [shoe])], 0.035, Math.min(9, ...list.filter((q) => q.layer > m.layer).map((q) => q.hem)), list.find((q) => q.layer > m.layer && q.seen)?.seen);
    // el pelo no atraviesa la gorra
    const hair = av.proxies.get('hair'), cap = items.find((i) => i.shape.base === 'cap' || /fedora/.test(i.shape.proxy ?? ''));
    if (hair) {
      const g = hair.mesh.geometry; g.userData.full ??= g.index.array.slice();
      const f = g.userData.full, at = g.attributes.position, p0 = g.userData.at ??= at.array.slice(), p = p0, y = this.lm.top - 0.112, k = [];
      // lo que sobresale del borde baja hasta él, para que el corte quede parejo
      for (let i = 0; i < at.count; i++) { const t = p0[i * 3 + 1] - p0[i * 3 + 2] * 0.16; at.array[i * 3 + 1] = p0[i * 3 + 1] - (cap && t > y ? t - y : 0); } at.needsUpdate = true;
      for (let i = 0; i < f.length; i += 3) if (!cap || Math.min(p[f[i] * 3 + 1] - p[f[i] * 3 + 2] * 0.16, p[f[i + 1] * 3 + 1] - p[f[i + 1] * 3 + 2] * 0.16, p[f[i + 2] * 3 + 1] - p[f[i + 2] * 3 + 2] * 0.16) < y) k.push(f[i], f[i + 1], f[i + 2]);
      g.setIndex(k);
    }
  }
  /** Contornos del cuerpo real en cm, para comparar con la prenda. */
  girths() { return this.result; }
  /** Deja solo el zapato, sin la media que trae el modelo. */
  shoeOnly(g) { g.setIndex(component(g, (c) => c.hi < 0.13)); }

  // ---------------------------------------------------------- poses
  restPose() {
    this.rest = this.av.bones.map((b) => ({ q: b.quaternion.clone(), p: b.position.clone() }));
    this.idx = Object.fromEntries(this.map.names.map((n, i) => [n, i]));
    const inv = this.av.skeleton.boneInverses.map((m) => m.clone().invert());
    this.wq = inv.map((m) => new T.Quaternion().setFromRotationMatrix(m)); this.wp = inv.map((m) => new T.Vector3().setFromMatrixPosition(m));
    const dir = (a, b) => this.wp[this.idx[b]].clone().sub(this.wp[this.idx[a]]).normalize();
    this.arm = {};
    for (const [S, s] of [['Left', 1], ['Right', -1]]) {
      const u = dir(`${S}Arm`, `${S}ForeArm`), f = dir(`${S}ForeArm`, `${S}Hand`);
      this.arm[S] = { s, u, f, down: Math.atan2(Math.abs(u.x), -u.y) * 180 / Math.PI, L1: this.wp[this.idx[`${S}Arm`]].distanceTo(this.wp[this.idx[`${S}ForeArm`]]), L2: this.wp[this.idx[`${S}ForeArm`]].distanceTo(this.wp[this.idx[`${S}Hand`]]) };
    }
    const tb = this.lm.torso, row = (y) => { const k = Math.round(y / 0.01) * 72; return [Math.max(tb.R[k + 18], tb.R[k + 54]), tb.R[k] + tb.C[Math.round(y / 0.01) * 2 + 1]]; };
    this.half = Math.max(row(this.lm.crotch + 0.06)[0], row(this.lm.waist)[0]); this.waistHalf = row(this.lm.waist)[0]; this.front = row(this.lm.chest)[1];
  }
  /** Traduce una pose a giros por hueso, en ejes del mundo sobre la pose base. */
  frame(name, t) {
    const D = {}, put = (n, q) => { D[n] = q; }, out = { D, y: null, ry: 0 };
    const broad = clamp((this.half - 0.18) * 120, 0, 14), breath = Math.sin(t * 1.7), sway = Math.sin(t * 0.6);
    const hang = (S, o = {}) => {
      const A = this.arm[S], u = new T.Vector3(0, -1, 0).applyQuaternion(rot(Z, A.s * ((o.out ?? 8) + broad))).applyQuaternion(rot(X, -(o.fwd ?? 0) + 3));
      const f = new T.Vector3(0, -1, 0).applyQuaternion(rot(Z, A.s * ((o.fout ?? 3) + broad * 0.6))).applyQuaternion(rot(X, -(o.fwd ?? 0) - (o.bend ?? 14)));
      const c = rot(Z, -A.s * 7), q = new T.Quaternion().setFromUnitVectors(A.u, u);
      put(`${S}Shoulder`, c); put(`${S}Arm`, c.clone().invert().multiply(q));
      put(`${S}ForeArm`, new T.Quaternion().setFromUnitVectors(A.f, f.applyQuaternion(q.clone().invert())));
      this.fingers(S, o.curl ?? 16, D);
    };
    const reach = (S, target, hint, o = {}) => { // cinemática inversa de dos huesos
      const A = this.arm[S], from = this.wp[this.idx[`${S}Arm`]], d = target.clone().sub(from), L = Math.min(d.length(), (A.L1 + A.L2) * 0.995), n = d.normalize();
      const a = Math.acos(clamp((A.L1 ** 2 + L * L - A.L2 ** 2) / (2 * A.L1 * L), -1, 1)), pole = hint.clone().addScaledVector(n, -hint.dot(n)).normalize();
      const u = n.clone().multiplyScalar(Math.cos(a)).addScaledVector(pole, Math.sin(a)), e = u.clone().multiplyScalar(A.L1), f = n.clone().multiplyScalar(L).sub(e).normalize();
      const q = new T.Quaternion().setFromUnitVectors(A.u, u); put(`${S}Arm`, q);
      const q2 = new T.Quaternion().setFromUnitVectors(A.f, f.clone().applyQuaternion(q.clone().invert())); put(`${S}ForeArm`, q2);
      if (o.twist) D[`${S}ForeArm`] = q2.multiply(rot(A.f, o.twist * A.s));
      if (o.wrist) put(`${S}Hand`, rot(new T.Vector3(...(o.axis ?? [0, 0, 1])).normalize(), o.wrist * A.s));
      if (o.world) { const w = q.clone().multiply(D[`${S}ForeArm`]); put(`${S}Hand`, w.clone().invert().multiply(rot(new T.Vector3(...o.world[0]).normalize(), o.world[1])).multiply(w)); }
      this.fingers(S, o.curl ?? 18, D);
    };
    const legs = (l, r) => { for (const [S, s, o] of [['Left', 1, l], ['Right', -1, r]]) { const q = rot(Z, -s * (o.close ?? 6)).premultiply(rot(X, -(o.hip ?? 0))).multiply(rot(Y, s * (o.turn ?? 4))); put(`${S}UpLeg`, q); put(`${S}Leg`, rot(X, o.knee ?? 0)); put(`${S}Foot`, rot(X, -(o.foot ?? 0)).multiply(rot(Z, s * (o.flat ?? (o.close ?? 6))))); if (o.toe) put(`${S}ToeBase`, rot(X, -o.toe)); } };
    const lm = this.lm, hipW = this.waistHalf + 0.03, V = (x, y, z) => new T.Vector3(x, y, z);
    put('Spine2', rot(X, -0.7 * breath)); put('Head', rot(Y, sway * 3).multiply(rot(X, 1))); put('Spine', rot(Z, sway * 0.5));
    if (name === 'caminar') {
      const p = (t / 1.08) % 1, W = Math.sin(p * 2 * Math.PI), C = Math.cos(p * 2 * Math.PI);
      const leg = (q) => ({ hip: curve(HIP, q), knee: curve(KNEE, q), foot: curve(ANKLE, q), toe: 24 * bump(q, 0.56, 0.09), close: 7.5, turn: 2 });
      legs(leg(p), leg((p + 0.5) % 1));
      hang('Left', { fwd: -20 * C + 2, bend: 24 - 9 * C, out: 9, curl: 24 }); hang('Right', { fwd: 20 * C + 2, bend: 24 + 9 * C, out: 9, curl: 24 });
      out.hips = rot(Y, -4.5 * C).multiply(rot(Z, 2.6 * W)); out.x = 0.014 * W;
      put('Spine', rot(Y, 4 * C).multiply(rot(Z, -2.2 * W))); put('Spine1', rot(Y, 4 * C)); put('Spine2', rot(X, 1.5)); put('Head', rot(Y, -3.5 * C).multiply(rot(X, -1 + Math.cos(p * 4 * Math.PI))));
      return out;
    }
    legs({ hip: 1, knee: 2 }, { hip: 1, knee: 2 }); hang('Left'); hang('Right');
    if (name === 'cadera') {
      out.hips = rot(Z, 4); out.x = -0.025;
      legs({ hip: 9, knee: 15, close: 1, turn: 16, foot: 6, flat: 5 }, { hip: 0, knee: 0, close: 9.5, turn: 5 });
      put('Spine', rot(Z, -4)); put('Spine1', rot(Z, -3)); put('Head', rot(Y, 10 + sway * 3).multiply(rot(Z, 2)));
      reach('Left', V(hipW + 0.012, lm.waist - 0.015, 0.035), V(1, 0.05, -0.55), { twist: 50, wrist: -38, axis: [0.3, 0, 1], curl: 28 }); reach('Right', V(-hipW - 0.012, lm.waist - 0.015, 0.035), V(-1, 0.05, -0.55), { twist: 50, wrist: -38, axis: [0.3, 0, 1], curl: 28 });
    } else if (name === 'bolsillos') {
      legs({ hip: 5, knee: 9, close: 2, turn: 12, foot: 4 }, { hip: 0, knee: 1, close: 8, turn: 6 }); out.hips = rot(Z, 2.4); out.x = -0.015; put('Spine', rot(Z, -2.4));
      hang('Left', { out: 17, fwd: -9, bend: 27, curl: 8 }); hang('Right', { out: 17, fwd: -9, bend: 27, curl: 8 }); put('Head', rot(Y, -9 + sway * 3));
    } else if (name === 'cruzados') {
      const y = lm.chest - 0.035, z = this.front;
      reach('Left', V(-0.05, y - 0.035, z + 0.075), V(0.9, -0.42, -0.35), { curl: 22, world: [[0, 1, 0], -28] }); reach('Right', V(0.05, y - 0.075, z + 0.045), V(-0.9, -0.42, -0.35), { curl: 22, world: [[0, 1, 0], 28] });
      put('Head', rot(Y, 7 + sway * 2));
    } else if (name === 'saludo') {
      reach('Right', V(-0.36, lm.neck.y + 0.17, 0.12), V(-0.6, -0.9, 0.1), { curl: 4, wrist: Math.sin(t * 6) * 16, axis: [0, 0, 1], twist: -40 }); put('Head', rot(Z, -3)); legs({ hip: 1, knee: 2 }, { hip: 3, knee: 5, turn: 10 });
      this.smile = 1;
    } else if (name === 'sentado') {
      legs({ hip: 86, knee: 86, close: 1, turn: 6, foot: 0, flat: 2 }, { hip: 84, knee: 80, close: 1, turn: 6, foot: 4, flat: 2 });
      put('Spine', rot(X, 3)); reach('Left', V(0.115, lm.hips.y + 0.045, 0.37), V(1, -0.2, -0.5), { curl: 20, twist: 20 }); reach('Right', V(-0.115, lm.hips.y + 0.045, 0.37), V(-1, -0.2, -0.5), { curl: 20, twist: 20 });
    }
    return out;
  }
  fingers(S, deg, D) { const s = this.arm[S].s; for (const f of ['Index', 'Middle', 'Ring', 'Pinky']) for (let k = 1; k <= 3; k++) { const n = `${S}Hand${f}${k}`; if (n in this.idx) D[n] = rot(Z, -s * deg * (f === 'Index' ? 0.8 : 1) * (k === 1 ? 0.7 : 1)); } }

  update(dt) {
    if (!this.rest) return;
    this.t += dt * (this.rate ?? 1);
    const bones = this.av.bones, f = this.frame(this.pose, this.t), k = this.cur && !this.snap ? 1 - Math.exp(-dt * 7) : 1; this.snap = false;
    this.cur ??= bones.map(() => new T.Quaternion()); this.off ??= new T.Vector3();
    const steady = this.steady = this.pose === this.last ? Math.min(1, (this.steady ?? 0) + dt * 1.4) : 0; this.last = this.pose;
    const kk = Math.max(k, steady);
    const tmp = new T.Quaternion(), id = new T.Quaternion();
    bones.forEach((b, i) => {
      const d = i === 0 ? (f.hips ?? id) : (f.D[this.map.names[i]] ?? id);
      this.cur[i].slerp(d, kk);
      const pq = b.parent?.isBone ? this.wq[bones.indexOf(b.parent)] : id;
      b.quaternion.copy(tmp.copy(pq).invert().multiply(this.cur[i]).multiply(this.wq[i]));
      if (i) b.position.copy(this.rest[i].p);
    });
    this.off.x += ((f.x ?? 0) - this.off.x) * kk;
    bones[0].position.copy(this.rest[0].p); bones[0].position.x += this.off.x;
    this.root.updateMatrixWorld(true);
    // apoya el pie más bajo en el suelo
    let low = 9; const v = new T.Vector3();
    for (const S of ['Left', 'Right']) { const a = this.idx[`${S}Foot`], b = this.idx[`${S}ToeBase`]; for (const [bone, p] of [[a, V3(this.wp[a].x, 0, this.wp[a].z - 0.05)], [b, V3(this.wp[b].x, 0, this.wp[b].z)], [b, V3(this.wp[b].x, 0, this.wp[b].z + 0.055)]]) { v.copy(p).applyMatrix4(this.av.skeleton.boneInverses[bone]).applyMatrix4(bones[bone].matrixWorld); low = Math.min(low, v.y / this.scale); } }
    bones[0].position.y -= low; this.root.updateMatrixWorld(true);
    // parpadeo
    const bl = this.t % 4.3 < 0.16 ? Math.sin((this.t % 4.3) / 0.16 * Math.PI) : 0;
    this.av.setExpression('eyeBlinkLeft', this.look?.face ? 0 : bl); this.av.setExpression('eyeBlinkRight', this.look?.face ? 0 : bl); this.av.setExpression('mouthSmile', this.pose === 'saludo' ? 0.5 : 0.12); this.beard?.morphTargetInfluences.fill(this.pose === 'saludo' ? 0.5 : 0.12);
  }
}
const V3 = (x, y, z) => new T.Vector3(x, y, z);
const HIP = [24, 23, 17, 8, -2, -9, -7, 7, 21, 27, 25], KNEE = [4, 15, 17, 11, 5, 8, 32, 58, 48, 17, 3], ANKLE = [1, -4, 3, 7, 9, 5, -13, -9, 0, 2, 1];
function curve(a, p) { const x = p * 10, i = Math.floor(x), f = x - i, g = (k) => a[((k % 10) + 10) % 10], [p0, p1, p2, p3] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; return 0.5 * (2 * p1 + (p2 - p0) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (3 * p1 - p0 - 3 * p2 + p3) * f ** 3); }
const bump = (p, c, w) => Math.exp(-(((p - c) / w) ** 2));
function perimeter(p) {
  if (p.length < 3) return 0; p.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), half = (q) => { const h = []; for (const x of q) { while (h.length > 1 && cr(h.at(-2), h.at(-1), x) <= 0) h.pop(); h.push(x); } return h.slice(0, -1); };
  const h = [...half(p), ...half([...p].reverse())]; let s = 0; h.forEach((a, i) => { const b = h[(i + 1) % h.length]; s += Math.hypot(a[0] - b[0], a[1] - b[1]); }); return s;
}
/** Triángulos de las piezas sueltas que cumplen `pick`. */
function component(geo, pick) {
  const p = geo.attributes.position.array, idx = geo.index.array, n = p.length / 3, par = Int32Array.from({ length: n }, (_, i) => i);
  const f = (i) => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; }, key = new Map();
  for (let i = 0; i < n; i++) { const k = `${Math.round(p[i * 3] * 5e3)},${Math.round(p[i * 3 + 1] * 5e3)},${Math.round(p[i * 3 + 2] * 5e3)}`; if (key.has(k)) par[f(i)] = f(key.get(k)); else key.set(k, i); }
  for (let i = 0; i < idx.length; i += 3) { par[f(idx[i])] = f(idx[i + 1]); par[f(idx[i + 1])] = f(idx[i + 2]); }
  const c = {}; for (let i = 0; i < n; i++) { const q = c[f(i)] ??= { n: 0, lo: 9, hi: -9 }; q.n++; q.lo = Math.min(q.lo, p[i * 3 + 1]); q.hi = Math.max(q.hi, p[i * 3 + 1]); }
  const out = []; for (let i = 0; i < idx.length; i += 3) if (pick(c[f(idx[i])])) out.push(idx[i], idx[i + 1], idx[i + 2]);
  return out;
}
function weldNormals(g) {
  g.computeVertexNormals(); const p = g.attributes.position.array, n = g.attributes.normal.array, m = new Map();
  for (let i = 0; i < p.length; i += 3) { const k = `${Math.round(p[i] * 5e3)},${Math.round(p[i + 1] * 5e3)},${Math.round(p[i + 2] * 5e3)}`; const e = m.get(k) ?? [0, 0, 0, []]; e[0] += n[i]; e[1] += n[i + 1]; e[2] += n[i + 2]; e[3].push(i); m.set(k, e); }
  for (const [x, y, z, l] of m.values()) { const d = Math.hypot(x, y, z) || 1; for (const i of l) { n[i] = x / d; n[i + 1] = y / d; n[i + 2] = z / d; } }
}
/** Color sobre una textura: normal (multiplica) o repintada en gris. */
function tint(m, color, gray) {
  m.color.set(color ?? '#ffffff'); const g = gray ?? 0;
  if (m.userData.g) { m.userData.g.value = g; return; }
  const u = m.userData.g = { value: g };
  m.onBeforeCompile = (sh) => { sh.uniforms.uG = u; sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uG;').replace('#include <map_fragment>', `vec3 tc=diffuseColor.rgb; diffuseColor.rgb=vec3(1.);\n#include <map_fragment>\n float lu=dot(diffuseColor.rgb,vec3(.3,.59,.11)); diffuseColor.rgb=mix(diffuseColor.rgb*tc,tc*clamp(lu*uG,0.,1.6),step(.01,uG));`); };
  m.customProgramCacheKey = () => 'tinte'; m.needsUpdate = true;
}
