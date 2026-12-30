// Pruébatelo / TryItOn. Todo corre en el navegador: esta página no envía datos a ningún servidor.
import * as T from 'three';
import { RoomEnvironment } from './lib/RoomEnvironment.js';
import { loadHumanPackage } from './lib/humanforge.js';
import { Me } from './avatar.js';
import { POINTS, bakeSkin, fitFace } from './face.js';
import { EXTRA, bodyTargets, narrow, underClothes } from './shape.js';
import * as store from './store.js';
import { WORDS } from './words.js';
import { CATS, FIRST, HAIR, HAIRC, SAMPLES, SHAPES, SKINS, ZONE } from './catalog.js';

const $ = (i) => document.getElementById(i);
const el = (tag, props = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(props)) { if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else if (k in n && !k.startsWith('aria')) n[k] = v; else if (v !== undefined && v !== null) n.setAttribute(k, v); } n.append(...kids.flat().filter((x) => x !== null && x !== undefined && x !== false)); return n; };
const icon = (d) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); const p = document.createElementNS(s.namespaceURI, 'path'); p.setAttribute('d', d); s.append(p); return s; };
const HEART = 'M12 20s-7.5-4.6-9.2-9C1.4 7.300 3.800 4.500 7 4.500c2.100 0 3.900 1.200 5 3 1.100-1.800 2.900-3 5-3 3.200 0 5.600 2.800 4.200 6.500C19.500 15.400 12 20 12 20z', BAG = 'M5 8h14l1 12H4L5 8zM9 8V6a3 3 0 0 1 6 0v2', PEN = 'M4 20h4L19 9l-4-4L4 16v4z';
let lang = /^en/i.test(navigator.language) ? 'en' : 'es', W = WORDS[lang];
const say = (k, v = {}) => (W[k] ?? k).replace(/\{(\w+)\}/g, (_, n) => v[n]);

// ------------------------------------------------------------------ estado
/** tools/preparar.sh pone "draft" en la página de pruebas. */
const DRAFT = document.querySelector('meta[name=version]')?.content === 'draft';
const DEF = { sex: 'm', age: 25, height: 172, weight: 70, muscle: 0.5, skin: 2, hair: 'short02', hairColor: '#17130f', v: 2, known: false };
// 172 cm y 70 kg son un ejemplo: `known` dice si la persona ya puso los suyos
const upgrade = (b) => { if (!b || b.v === 2) return b; const o = { ...b, v: 2, known: b.known ?? !(b.height === DEF.height && b.weight === DEF.weight && b.age === DEF.age) }; if (b.tone && (b.chest || b.waist || b.hips)) { o.seen = {}; for (const k of ['chest', 'waist', 'hips']) { if (b[k]) o.seen[k] = [b[k], 9]; o[k] = 0; } } return o; }; // medidas de la foto hechas antes, menos exactas
let body = { ...DEF }, face = null, list = [], worn = { ...FIRST }, cat = 'camisa', filter = 'all', pose = 'natural', page = 'mirror', types = [], me, faceMap = null;
const nameOf = (it) => it.names?.[lang] ?? it.name, catName = (c) => W[c] ?? c;
const cats = () => [...CATS, ...types];
const inCat = (c) => list.filter((i) => i.cat === c);
const save = () => store.set('state', { worn, cat, pose, lang, types }).catch(() => toast('saveFail'));
let toastT; function toast(k) { $('toast').textContent = W[k] ?? k; $('toast').classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('on'), 2600); }

// ------------------------------------------------------------------ escena
let R, scene, cam, floor, yaw = 0.35, yawTo = 0.35, zoom = 0, zoomTo = 0, dirty = true;
function setScene() {
  R = new T.WebGLRenderer({ canvas: $('gl'), antialias: true, alpha: true, powerPreference: 'high-performance' });
  R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.02; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.setClearColor(0, 0);
  scene = new T.Scene(); const pm = new T.PMREMGenerator(R); scene.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture; scene.environmentIntensity = 0.5;
  const key = new T.DirectionalLight('#fff4e8', 2.3); key.position.set(0.9, 4.2, 2.3); key.target.position.set(0, 0.9, 0); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -1.1, right: 1.1, top: 1.3, bottom: -1.2, near: 1, far: 8 }); key.shadow.normalBias = 0.012; key.shadow.bias = -0.0004; key.shadow.radius = 5;
  const rimL = new T.DirectionalLight('#dfe8ff', 1.3); rimL.position.set(-2.5, 2.2, -1.6); const fill = new T.DirectionalLight('#ffffff', 0.45); fill.position.set(-2, 1.2, 3);
  scene.add(key, key.target, rimL, fill);
  cam = new T.PerspectiveCamera(24, 1, 0.1, 30);
  const sh = new T.Mesh(new T.CircleGeometry(1.6, 48), new T.ShadowMaterial({ opacity: 0.28 })); sh.rotation.x = -Math.PI / 2; sh.receiveShadow = true; scene.add(sh);
  const c = document.createElement('canvas'); c.width = 64; c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#7d818c'; x.fillRect(28, 0, 8, 120);
  const tx = new T.CanvasTexture(c); tx.wrapT = T.RepeatWrapping; tx.repeat.set(1, 5); tx.anisotropy = 8;
  floor = new T.Group(); for (const s of [-1, 1]) { const m = new T.Mesh(new T.PlaneGeometry(0.16, 3.4), new T.MeshBasicMaterial({ map: tx, transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(s * 0.42, 0.001, 0); floor.add(m); } scene.add(floor);
  new ResizeObserver(size).observe($('stage')); size();
}
function size() { const b = $('stage').getBoundingClientRect(); if (!b.width || !b.height) return; R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.setSize(b.width, b.height, false); cam.aspect = b.width / b.height; cam.updateProjectionMatrix(); dirty = true; }
const ZOOMY = { head: 0.90, top: 0.70, bottom: 0.34, ankle: 0.12, feet: 0.08 }, zoneOf = (c) => ZONE[c] ?? 'top';
function aim() {
  const H = body.height / 100, seat = pose === 'sentado' ? 0.75 : 1, full = H * 1.2 * (0.9 + 0.1 * seat), hat = worn.gorra ? 0.16 : 0.05, near = { head: 0.6, top: 1.05, bottom: 1.15, ankle: 0.6, feet: 0.5 }[zoneOf(cat)];
  const span = full + (near - full) * zoom, y0 = H * 0.475 + (H * ZOOMY[zoneOf(cat)] - H * 0.475) * zoom, y = zoom && pose !== 'sentado' && ['head', 'top'].includes(zoneOf(cat)) ? Math.max(y0, y0 + (H + hat - span / 2 - y0) * zoom) : y0, wide = Math.max(span, (1.0 + (0.5 - 1.0) * zoom) / cam.aspect), d = wide / 2 / Math.tan(cam.fov * Math.PI / 360);
  if (page === 'outfit') { // la persona entera entre los botones de arriba y los de abajo
    const h = Math.max(1, $('stage').clientHeight), top = 64, low = ($('oBottom').offsetHeight || 130) + 14, m = H * (pose === 'saludo' ? 1.12 : 1.03) / Math.max(120, h - top - low), sp = Math.max(m * h, 0.8 / cam.aspect), u = sp / h, dd = sp / 2 / Math.tan(cam.fov * Math.PI / 360), cy = H * 0.5 + (top - low) / 2 * u;
    cam.position.set(0, cy, dd); cam.lookAt(0, cy, 0); return;
  }
  cam.position.set(0, y + 0.12 * (1 - zoom), d); cam.lookAt(0, y, 0);
}
let last = 0;
function tick(now) {
  requestAnimationFrame(tick); const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
  if (!me?.rest || document.hidden) return;
  yaw += (yawTo - yaw) * Math.min(1, dt * 10); zoom += (zoomTo - zoom) * Math.min(1, dt * 7);
  me.pose = pose; me.update(dt); me.root.rotation.y = yaw; floor.rotation.y = yaw;
  const walk = pose === 'caminar'; for (const m of floor.children) { m.material.opacity += ((walk ? 0.5 : 0) - m.material.opacity) * Math.min(1, dt * 5); if (walk) m.material.map.offset.y -= 0; }
  if (walk) floor.children[0].material.map.offset.y += dt * 1.25 * (body.height / 172) / 3.4 * 5;
  aim(); R.render(scene, cam); if (idleThumb && now - lastTouch > 700) nextThumb();
}

// ------------------------------------------------------------------ ropa puesta
/** Holgura real: contorno de la prenda menos contorno del cuerpo. */
function fitOf(it) {
  const s = SHAPES[it.shape]; if (!s?.shape) return null;
  const g = me?.girths(); if (!g || !it.m) return null; let worst = null;
  for (const k of s.meas) if (it.m[k]) { const n = it.m[k] - g[k]; if (!worst || n < worst.n) worst = { k, n }; }
  return worst;
}
function fitText(it) {
  const s = SHAPES[it.shape]; if (!s?.shape) return W.flatNote; if (!s.meas.length || it.origin === 'sample') return ''; const f = fitOf(it); if (!f) return W.fitNone;
  const top = f.k === 'chest', n = Math.round(Math.abs(f.n)), k = f.n < (top ? 0 : -1) ? 'fitTight' : f.n < (top ? 6 : 2) ? 'fitSnug' : f.n < (top ? 16 : 7) ? 'fitOk' : 'fitLoose';
  return say(k, { n, p: W['p_' + f.k] });
}
const texCache = new Map();
async function photoTex(it) {
  if (!it.tex || !it.usePhoto) return null; const k = it.id + it.rev;
  if (!texCache.has(k)) texCache.set(k, createImageBitmap(it.tex).then((b) => { const c = document.createElement('canvas'); c.width = b.width; c.height = b.height; c.getContext('2d').drawImage(b, 0, 0); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; if (it.tile) { t.wrapS = t.wrapT = T.MirroredRepeatWrapping; } return t; }));
  return texCache.get(k);
}
async function toWear(it) {
  const d = SHAPES[it.shape]; if (!d?.shape) return null; const s = { ...d.shape, color: it.color };
  if (it.asis) s.gray = 0; if (it.fabric) s.fabric = it.fabric; if (it.detail) s.detail = it.detail; if (it.color2) s.color2 = it.color2;
  if (it.len !== undefined && 'length' in s) s.length = it.len; if (it.slv !== undefined && s.sleeve > 0) s.sleeve = it.slv;
  if (s.tpl && it.fabric === d.shape.fabric) delete s.fabric; if (s.tpl && !it.usePhoto) delete s.fabric;
  const f = fitOf(it); if (f) { const e = (s.room ? f.n - s.room : f.n) / 100 / (2 * Math.PI); s.ease = s.tpl ? Math.max(-0.006, Math.min(0.06, e)) : Math.max(0.004, Math.min(0.08, e)); }
  if (!s.proxy) s.photo = await photoTex(it); if (it.torso) s.torso = 1; if (it.tile && s.photo) { s.tile = s.torso = 1; if (s.detail === 'botones') s.detail = 'ninguno'; }
  return { id: it.id, key: it.id + (it.rev ?? 0) + JSON.stringify([s.ease, s.length, s.color]), layer: d.layer, shape: s };
}
async function dress() {
  const on = Object.values(worn).map((id) => list.find((i) => i.id === id)).filter(Boolean), dressOn = on.some((i) => i.cat === 'vestido');
  const l = (await Promise.all(on.filter((i) => !(dressOn && (i.cat === 'camisa' || i.cat === 'pantalon'))).map(toWear))).filter(Boolean);
  // ropa interior neutra cuando falta una prenda
  const has = (b) => on.some((i) => SHAPES[i.shape]?.shape && (i.cat === 'vestido' || SHAPES[i.shape].cat === b)), under = (id, s) => l.push({ id, key: id, layer: 0, shape: { ...s, ease: 0.003, color: '#3a3d45', fabric: 'tecnica' } });
  if (!has('pantalon')) under('_boxer', { base: 'bottom', length: 0.06, leg: 0 }); if (body.sex === 'f' && !has('camisa') && !on.some((i) => i.cat === 'chaqueta' && SHAPES[i.shape]?.shape && !SHAPES[i.shape].shape.inner)) under('_top', { base: 'top', sleeve: 0, length: 0, neck: 'amplio' });
  await me.wear(l); dirty = true;
}
let lastTouch = 0;
function pick(id, quiet) {
  if (id && list.find((i) => i.id === id)?.cat === 'vestido') { /* el vestido oculta camisa y pantalón mientras está puesto */ } else if (id && (cat === 'camisa' || cat === 'pantalon')) delete worn.vestido;
  if (id) worn[cat] = id; else delete worn[cat]; lastTouch = performance.now();
  const it = list.find((i) => i.id === id); if (!quiet) { $('badge').textContent = it ? nameOf(it) : W.none; $('badge').classList.add('on'); clearTimeout(pick.t); pick.t = setTimeout(() => $('badge').classList.remove('on'), 1300); }
  drawRail(); if (page === 'outfit') drawOutfit(); save(); return dress().catch((e) => { console.error(e); toast('failed'); });
}
function step(d) {
  const l = inCat(cat); if (!l.length) return; const opts = [...(['camisa', 'pantalon'].includes(cat) ? [] : [null]), ...l.map((i) => i.id)], i = Math.max(0, opts.indexOf(worn[cat] ?? null));
  pick(opts[(i + d + opts.length) % opts.length]); $('hint').classList.add('off');
}

// ------------------------------------------------------------------ gestos
function gestures() {
  const s = $('stage'), P = new Map(); let g = null;
  const spot = (e) => { // qué zona del cuerpo se tocó
    const b = s.getBoundingClientRect(), H = me.lm.top * me.scale, pr = (x, y) => { const v = new T.Vector3(x, y, 0).project(cam); return [(v.x + 1) / 2 * b.width, (1 - v.y) / 2 * b.height]; };
    const [cx, yt] = pr(0, H), [ex] = pr(me.half * me.scale + 0.13, H * 0.6), [, yb] = pr(0, 0), t = 1 - (e.clientY - b.top - yt) / (yb - yt), dx = Math.abs(e.clientX - b.left - cx);
    if (dx > ex - cx || t > 1.06 || t < -0.05) return null; if (pose === 'sentado') return t > 0.6 ? 'top' : 'bottom';
    return t > 0.86 ? 'head' : t > 0.5 ? 'top' : t > 0.16 ? 'bottom' : t > 0.06 ? 'ankle' : 'feet';
  };
  s.addEventListener('pointerdown', (e) => { if (e.target.closest('button') || !me?.rest) return; s.setPointerCapture(e.pointerId); P.set(e.pointerId, e); g = { x: e.clientX, y: e.clientY, z: spot(e), yaw: yawTo, zoom: zoomTo, d: 0 }; if (P.size === 2) { const [a, b] = [...P.values()]; g.d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); } });
  s.addEventListener('pointermove', (e) => { if (!P.has(e.pointerId) || !g) return; P.set(e.pointerId, e); if (P.size === 2 && g.d) { const [a, b] = [...P.values()]; zoomTo = Math.min(1, Math.max(0, g.zoom + (Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / g.d - 1))); drawViews(); return; } if (page === 'outfit') { if (!g.d) dragOutfit(e.clientX - g.x); return; } if (!g.d && !g.z) yawTo = g.yaw + (e.clientX - g.x) * 0.011; });
  const up = (e) => {
    if (!P.delete(e.pointerId) || !g) return; const dx = e.clientX - g.x, dy = e.clientY - g.y; const was = g; if (P.size) return; g = null; if (page === 'outfit') return endOutfit(was.d || e.type === 'pointercancel' ? 0 : dx, dy, was.d ? null : was.z);
    if (was.d || !was.z || e.type === 'pointercancel') return drawViews();
    if (zoneOf(cat) !== was.z) { const c = cats().find((k) => ZONE[k] === was.z && (k !== 'chaqueta')); if (c) { cat = c; drawTabs(); } }
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.2) step(dx < 0 ? 1 : -1); else { drawTabs(); drawRail(); }
  };
  s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up);
  s.addEventListener('wheel', (e) => { e.preventDefault(); zoomTo = Math.min(1, Math.max(0, zoomTo - e.deltaY * 0.002)); drawViews(); }, { passive: false });
  $('prev').onclick = () => step(-1); $('next').onclick = () => step(1);
  $('oBack').onclick = back; $('oTurn').onclick = () => { yawTo += Math.PI / 2; };
  addEventListener('resize', () => page === 'outfit' && setTimeout(placeOutfit, 60)); addEventListener('keydown', (e) => { if (page === 'outfit' && !$('sheet').open) { if (e.key === 'ArrowLeft') stepOutfit(-1); if (e.key === 'ArrowRight') stepOutfit(1); if (e.key === 'Escape') go('mirror'); return; } if (page !== 'mirror' || $('sheet').open || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });
}

// ------------------------------------------------------------------ espejo
const TURN = 'M20 12a8 8 0 1 1-2.6-5.9M20 3v5h-5';
function drawViews() {
  $('views').replaceChildren(el('button', { type: 'button', onclick: () => { yawTo = (Math.round(yawTo / (Math.PI / 2)) + 1) * Math.PI / 2; } }, icon(TURN), W.turn), el('button', { type: 'button', 'aria-pressed': zoomTo > 0.5, onclick: () => { zoomTo = zoomTo > 0.5 ? 0 : 1; drawViews(); } }, icon(zoomTo > 0.5 ? 'M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12M15 15l6 6M7 10h6' : 'M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12M15 15l6 6M7 10h6M10 7v6'), zoomTo > 0.5 ? W.far : W.zoom));
}
const POSES = ['natural', 'caminar', 'bolsillos', 'cadera', 'cruzados', 'saludo', 'sentado'];
const drawPoses = () => $('poses').replaceChildren(...POSES.map((p) => el('button', { type: 'button', 'aria-pressed': p === pose, onclick: () => { pose = p; drawPoses(); save(); } }, W[p])));
const drawTabs = () => { $('tabs').replaceChildren(...cats().filter((c) => CATS.includes(c) || inCat(c).length).map((c) => el('button', { type: 'button', role: 'tab', 'aria-selected': c === cat, onclick: () => { cat = c; drawTabs(); drawRail(); save(); } }, catName(c)))); $('tabs').querySelector('[aria-selected=true]')?.scrollIntoView({ inline: 'center', block: 'nearest' }); };
const urls = new Map();
const urlOf = (it, real) => { const b = (it.split && !real && thumbs.get(it.id + (it.rev ?? 0))) || (it.pic ?? thumbs.get(it.id + (it.rev ?? 0))); if (!b) return null; if (typeof b === 'string') return b; const k = it.id + (it.rev ?? 0); if (!urls.has(k)) urls.set(k, URL.createObjectURL(b)); return urls.get(k); };
const picOf = (it) => { const u = urlOf(it); return u ? el('img', { src: u, alt: '' }) : el('i', { style: `background:${/^#[0-9a-f]{6}$/i.test(it.color) ? it.color : '#999'}` }); };
function drawRail() {
  const l = inCat(cat), on = list.find((i) => i.id === worn[cat]), left = $('rail').scrollLeft, same = $('rail').dataset.cat === cat; $('rail').dataset.cat = cat;
  $('rail').replaceChildren(el('button', { type: 'button', className: 'card' + (on ? '' : ' on'), 'aria-label': W.none, onclick: () => pick(null) }, icon('M5 5l14 14M19 5L5 19')), ...l.map((it) => el('button', { type: 'button', className: 'card' + (it === on ? ' on' : ''), 'aria-label': nameOf(it), title: nameOf(it), onclick: () => pick(it.id) }, picOf(it))), el('button', { type: 'button', className: 'card', 'aria-label': W.add, onclick: () => editor(null, cat) }, icon('M12 5v14M5 12h14')));
  if (same) $('rail').scrollLeft = left; $('rail').querySelector('.on')?.scrollIntoView({ inline: 'nearest', block: 'nearest' });
  const sub = on ? [on.origin === 'sample' ? W.sample : on.origin === 'web' ? W.web : W.own, on.price, fitText(on)].filter(Boolean).join(' · ') : catName(cat);
  $('info').replaceChildren(el('div', {}, el('b', {}, on ? nameOf(on) : W.none), el('span', {}, sub)), ...(on ? [flag(on, 'fav', HEART, 'fav'), flag(on, 'buy', BAG, 'buy'), el('button', { type: 'button', 'aria-label': W.edit, onclick: () => editor(on) }, icon(PEN))] : []));
}
const flag = (it, k, d, w) => el('button', { type: 'button', className: it[k] ? 'on' : '', 'aria-pressed': undefined, 'aria-label': W[w] + (it[k] ? ' ✓' : ''), title: W[w], onclick: async () => { it[k] = !it[k]; await keep(it); drawRail(); } }, icon(d));
async function keep(it) { try { await store.put(it); return true; } catch { toast('saveFail'); return false; } }

// ------------------------------------------------------------------ miniaturas
const thumbs = new Map(); let idleThumb = false, busyThumb = false, rt;
async function nextThumb() {
  if (busyThumb) return; const it = [...inCat(cat), ...(page === 'closet' ? list : [])].find((i) => (!i.pic || i.split) && SHAPES[i.shape]?.shape && !thumbs.has(i.id + (i.rev ?? 0))); if (!it) { return; }
  busyThumb = true; const k = it.id + (it.rev ?? 0);
  try {
    const w = await toWear(it), sc = new T.Scene(); sc.environment = scene.environment; sc.environmentIntensity = 0.35; const l = new T.DirectionalLight('#fff', 1.7); l.position.set(1, 2, 3); sc.add(l);
    let mesh;
    if (w.shape.proxy) { const meta = me.pkg.manifest.proxies.find((p) => p.id === w.shape.proxy), inst = await me.av.loadProxy(`clothes-${meta.id}`); inst.meta = meta; mesh = shoeStill(inst); } else { const m = await me.make(w, null); mesh = new T.Mesh(m.mesh.geometry, m.mesh.material); }
    sc.add(mesh); const b = new T.Box3(), pp = mesh.geometry.attributes.position, vv = new T.Vector3(); for (const i of mesh.geometry.index.array) b.expandByPoint(vv.fromBufferAttribute(pp, i)); const c = b.getCenter(new T.Vector3()), s = b.getSize(new T.Vector3()), shoe = !!w.shape.proxy && /shoes/.test(w.shape.proxy);
    const S = 288, q = new T.PerspectiveCamera(18, 0.86, 0.05, 20), h = Math.max(s.y, s.x / 0.86) * 1.12, d = h / 2 / Math.tan(9 * Math.PI / 180) + s.z / 2; q.position.set(c.x + (shoe ? d * 0.5 : d * 0.12), c.y + (shoe ? d * 0.5 : 0.02), c.z + d * (shoe ? 0.75 : 1)); q.lookAt(c);
    rt ??= new T.WebGLRenderTarget(Math.round(S * 0.86), S, { samples: 4 }); const p = R.getRenderTarget(); R.setRenderTarget(rt); R.clear(); R.render(sc, q);
    const px = new Uint8Array(rt.width * rt.height * 4); R.readRenderTargetPixels(rt, 0, 0, rt.width, rt.height, px); R.setRenderTarget(p);
    const cv = document.createElement('canvas'); cv.width = rt.width; cv.height = rt.height; const im = new ImageData(cv.width, cv.height), row = cv.width * 4;
    for (let y = 0; y < cv.height; y++) for (let x = 0; x < row; x += 4) { const a = (cv.height - 1 - y) * row + x, o = y * row + x, al = px[a + 3] / 255; for (let j = 0; j < 3; j++) { const v = Math.min(1, px[a + j] / 255 / (al || 1)); im.data[o + j] = 255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055); } im.data[o + 3] = px[a + 3]; }
    cv.getContext('2d').putImageData(im, 0, 0); thumbs.set(k, cv.toDataURL('image/png'));
    mesh.geometry.dispose(); mesh.material.dispose();
    for (const n of document.querySelectorAll('[data-t]')) if (n.dataset.t === it.id) n.replaceChildren(picOf(it)); if (it.cat === cat) drawRail(); if (page === 'outfit') drawOutfit();
  } catch (e) { console.warn('miniatura', e.message); thumbs.set(k, null); }
  busyThumb = false;
}
function shoeStill(inst) {
  const P = me.P, g = inst.mesh.geometry, p = g.attributes.position, s = inst.meta.scale.map(([a, b, d], k) => Math.abs(P[a * 3 + k] - P[b * 3 + k]) / d);
  for (let i = 0; i < p.count; i++) for (let k = 0; k < 3; k++) p.array[i * 3 + k] = [0, 1, 2].reduce((q, j) => q + inst.refw[i * 3 + j] * P[inst.refs[i * 3 + j] * 3 + k], 0) + inst.offs[i * 3 + k] * s[k];
  if (/shoes/.test(inst.meta.id)) me.shoeOnly(g); g.computeVertexNormals(); return new T.Mesh(g, inst.mesh.material);
}

// ------------------------------------------------------------------ outfit: la persona en toda la pantalla
let from = 'all'; const HANGER = 'M12 8a2 2 0 1 1 2-2M12 8v2L3 17h18l-9-7', ORDER = { own: 0, web: 1, sample: 2 };
/** Prendas del tipo elegido, primero las del closet, luego las de internet y al final los ejemplos. `null` es ir sin esa prenda. */
const outfitList = () => { const l = inCat(cat).filter((i) => from === 'all' || i.origin === from).sort((a, b) => ORDER[a.origin] - ORDER[b.origin]); return [...(['camisa', 'pantalon'].includes(cat) || !l.length ? [] : [null]), ...l]; };
const mark = (it) => el('span', { className: 'from ' + it.origin }, it.origin === 'sample' ? null : icon(it.origin === 'own' ? HANGER : HEART), it.origin === 'own' ? W.inCloset : it.origin === 'web' ? W.liked : W.exampleBody);
const outfitAt = () => { const l = outfitList(), i = l.findIndex((q) => (q?.id ?? null) === (worn[cat] ?? null)); return { l, i, prev: i < 0 ? undefined : l[i - 1], next: i < 0 ? l.find(Boolean) : l[i + 1] }; };
function drawOutfit() {
  const { l, i, prev, next } = outfitAt(), on = list.find((q) => q.id === worn[cat]);
  $('oFrom').replaceChildren(...[['all', W.all], ['own', W.mine], ['web', W.online]].map(([k, n]) => el('button', { type: 'button', className: k, 'aria-pressed': from === k, onclick: () => { from = k; drawOutfit(); } }, k !== 'all' && icon(k === 'own' ? HANGER : HEART), n)));
  for (const [id, it, d] of [['oL', prev, -1], ['oR', next, 1]]) { const b = $(id); b.hidden = it === undefined; if (b.hidden) continue; b.className = 'peek ' + (it?.origin ?? ''); b.style.setProperty('--dx', '0px'); b.setAttribute('aria-label', `${d < 0 ? W.prev : W.next}: ${it ? nameOf(it) : W.none}`); b.onclick = () => stepOutfit(d); b.replaceChildren(...[it ? el('span', { 'data-t': it.id, style: 'display:contents' }, picOf(it)) : el('span', { className: 'none' }, icon('M5 5l14 14M19 5L5 19')), it && it.origin !== 'sample' ? el('span', { className: 'tag' }, icon(it.origin === 'own' ? HANGER : HEART)) : null].filter(Boolean)); }
  $('oName').replaceChildren(...(l.length ? [el('b', {}, on ? nameOf(on) : W.none), el('span', {}, on ? mark(on) : null, i >= 0 ? say('count', { n: i + 1, t: l.length }) : null)] : [el('b', {}, W.emptyHere), el('button', { type: 'button', className: 'main', onclick: () => editor(null, cat) }, W.add)]));
  $('oCats').replaceChildren(...cats().filter((c) => CATS.includes(c) || inCat(c).length).map((c) => el('button', { type: 'button', className: 'chip', 'aria-pressed': c === cat, onclick: () => { cat = c; drawOutfit(); save(); } }, catName(c)))); $('oCats').querySelector('[aria-pressed=true]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  placeOutfit(); requestAnimationFrame(placeOutfit);
}
function placeOutfit() { if (!me?.lm || page !== 'outfit') return; aim(); cam.updateMatrixWorld(); const h = $('stage').clientHeight, v = new T.Vector3(0, body.height / 100 * ZOOMY[zoneOf(cat)], 0).project(cam); $('outfit').style.setProperty('--y', Math.max(150, Math.min(h - 210, (1 - v.y) / 2 * h)) + 'px'); }
function dragOutfit(dx) { const { prev, next } = outfitAt(), stop = (dx > 0 ? prev : next) === undefined, m = stop ? dx * 0.18 : dx; for (const id of ['oL', 'oR']) { $(id).classList.add('drag'); $(id).style.setProperty('--dx', m + 'px'); } }
function stepOutfit(d) { const { prev, next } = outfitAt(), it = d < 0 ? prev : next; if (it === undefined) return drawOutfit(); pick(it?.id ?? null, true); }
function endOutfit(dx, dy, z) {
  for (const id of ['oL', 'oR']) { $(id).classList.remove('drag'); $(id).style.setProperty('--dx', '0px'); }
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) return stepOutfit(dx < 0 ? 1 : -1);
  if (z && Math.abs(dx) < 10 && Math.abs(dy) < 10 && zoneOf(cat) !== z) { const c = cats().find((k) => ZONE[k] === z); if (c) { cat = c; drawOutfit(); save(); } }
}

// ------------------------------------------------------------------ una foto, varias prendas
/** Busca a la persona en la foto y muestra cada prenda por separado. Devuelve false si no hay varias que mostrar. */
async function pieces(photo, back, origin = 'own', old, alive) {
  let r; try { const { split, describe } = await import('./split.js'); r = await split(photo, (k) => { const s = $('f-wait'); if (s) s.textContent = W['wait_' + k]; }); if (!r) return false; if (alive && !alive()) return true; review(r.pieces, describe, photo, back, origin, old); return true; } catch (e) { console.warn('separar', e.message); return false; }
}
/** Guarda una prenda separada de una foto. `old`: la que reemplaza. */
async function keepPiece(p, name, origin, old) {
  const d = { id: old?.id ?? 'p-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), cat: SHAPES[p.shape].cat, shape: p.shape, name, color: p.color, origin, split: 1, pic: await blob(p.pic, 'image/png'), m: old?.m ?? {}, rev: (old?.rev ?? -1) + 1, usePhoto: !!p.tex && !!p.print };
  if (p.tex) { d.tex = await blob(p.tex, 'image/jpeg', 0.9); d.torso = 1; } if (p.tile) { d.tile = p.tile; delete d.torso; } if (p.len !== undefined) d.len = p.len; await store.put(d); return d;
}
function wearMade(made) { if (made.some((d) => ['camisa', 'pantalon', 'chaqueta'].includes(d.cat))) { delete worn.vestido; if (made.some((d) => d.cat === 'camisa')) delete worn.chaqueta; } for (const d of made) worn[d.cat] = d.id; }
function review(ps, describe, photo, back, origin, old) {
  const rows = ps.map((p, n) => {
    const auto = () => describe(p.shape, p.color, lang, p.pattern, p.noun), name = el('input', { id: 'r-n' + n, value: auto(), maxLength: 80, 'aria-label': W.name, oninput: () => { p.own = 1; } }), use = el('input', { id: 'r-u' + n, type: 'checkbox', checked: true, 'aria-label': W.keepIt, onchange: () => { row.classList.toggle('no', !use.checked); count(); } });
    const re = () => { if (!p.own) name.value = auto(); }, shape = el('select', { id: 'r-s' + n, 'aria-label': W.shape, onchange: () => { p.shape = shape.value; delete p.noun; delete p.len; re(); } }, ...SHAPE_KEYS.filter((k) => k !== 'flat').map((k) => el('option', { value: k }, W[k]))); shape.value = p.shape;
    const color = el('input', { id: 'r-c' + n, type: 'color', value: p.color, 'aria-label': W.color, oninput: () => { p.color = color.value; re(); } }), row = el('div', { className: 'piece' }, el('label', { className: 'pic', htmlFor: 'r-u' + n }, p.pic, use), el('div', {}, name, el('div', { className: 'mini' }, shape, color), p.tex && el('label', { className: 'check', htmlFor: 'r-p' + n }, el('input', { id: 'r-p' + n, type: 'checkbox', checked: !!p.print, onchange: (e) => { p.print = e.target.checked; } }), W.print)));
    return { p, name, use, row };
  });
  const go1 = el('button', { type: 'button', className: 'main', onclick: async () => {
    const l = rows.filter((q) => q.use.checked); if (!l.length) return; go1.disabled = true; const o = document.querySelector('[name=r-origin]:checked').value, made = [];
    try { for (const { p, name } of l) { made.push(await keepPiece(p, name.value.trim() || describe(p.shape, p.color, lang), o)); } } catch { await Promise.all(made.map((d) => store.del(d.id).catch(() => {}))); go1.disabled = false; return toast('saveFail'); }
    list.push(...made); if (old && $('r-old')?.checked) { await store.del(old.id).catch(() => {}); list = list.filter((q) => q.id !== old.id); if (worn[old.cat] === old.id) delete worn[old.cat]; }
    wearMade(made);
    cat = made[0].cat; shut(); go('mirror'); $('toast').textContent = ''; toast(say('savedN', { n: made.length })); save(); await dress(); dirty = true;
  } });
  const count = () => { const n = rows.filter((q) => q.use.checked).length; go1.textContent = say(n === 1 ? 'keep1' : 'keepN', { n }); go1.disabled = !n; }; count();
  sheet(el('h2', {}, say(ps.length === 1 ? 'found1' : 'foundN', { n: ps.length })), el('p', { className: 'soft' }, W.foundTip), el('div', { className: 'pieces' }, rows.map((q) => q.row)),
    el('fieldset', {}, el('legend', {}, W.origin), el('div', { className: 'seg' }, ['own', 'web'].map((o) => el('label', { className: 'check' }, el('input', { type: 'radio', name: 'r-origin', value: o, checked: o === origin }), o === 'own' ? W.inCloset : W.liked)))), old && el('label', { className: 'check', htmlFor: 'r-old' }, el('input', { id: 'r-old', type: 'checkbox', checked: false }), say('dropOld', { n: nameOf(old) })),
    el('div', { className: 'acts', style: 'margin-top:12px' }, go1, back && el('button', { type: 'button', className: 'second', onclick: back }, W.single), el('button', { type: 'button', className: 'second', onclick: shut }, W.cancel)));
}
/** Buscar una prenda parecida: solo sale el texto, y solo al tocar el botón. */
async function finder(it) {
  const { describe } = await import('./split.js'), who = body.sex === 'f' ? W.forWoman : W.forMan, base = it.names || it.split ? nameOf(it) : describe(it.shape, it.color, lang) || nameOf(it), shoe = it.cat === 'zapatos';
  const q = el('input', { id: 'q-text', value: `${base} ${who}`, maxLength: 120, oninput: () => set() }), a = (t, c) => el('a', { className: 'btn ' + c, target: '_blank', rel: 'noopener noreferrer' }, t), shop = a(W.findShop, 'main'), near = a(W.findNear, 'second');
  const set = () => { const t = encodeURIComponent(q.value.trim().slice(0, 120)); shop.href = `https://www.google.com/search?udm=28&q=${t}`; near.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shoe ? W.shoeStore : W.clothStore)}`; }; set();
  up = () => detail(it); sheet(el('h2', {}, W.find), el('label', { htmlFor: 'q-text' }, W.findText, q), el('p', { className: 'soft', style: 'margin-top:8px' }, W.findTip), el('div', { className: 'acts' }, shop, near));
}

// ------------------------------------------------------------------ armario
function drawCloset() {
  const F = [['all', W.all], ['own', W.owns], ['web', W.web], ['fav', W.favs], ['buy', W.buys], ['sample', W.samples], ...[...new Set(list.flatMap((i) => i.tags ?? []))].map((t) => ['#' + t, t])];
  const ok = (i) => filter === 'all' || (filter[0] === '#' ? i.tags?.includes(filter.slice(1)) : ['fav', 'buy'].includes(filter) ? i[filter] : i.origin === filter), l = list.filter(ok);
  $('closet').replaceChildren(el('h2', {}, W.closet), el('button', { type: 'button', className: 'main', onclick: () => editor(null, cat) }, W.add), el('div', { className: 'bar' }, F.map(([k, n]) => el('button', { type: 'button', className: 'chip', 'aria-pressed': filter === k, onclick: () => { filter = k; drawCloset(); } }, n))),
    ...(l.length ? cats().filter((c) => l.some((i) => i.cat === c)).flatMap((c) => [el('h3', {}, catName(c)), el('div', { className: 'grid' }, l.filter((i) => i.cat === c).map((it) => el('button', { type: 'button', className: 'item', onclick: () => detail(it) }, el('div', { className: 'pic' }, el('span', { 'data-t': it.id, style: 'display:contents' }, picOf(it)), it.fav && icon(HEART)), el('b', {}, nameOf(it)), el('span', {}, [worn[c] === it.id ? W.wearing : null, it.origin === 'sample' ? W.sample : it.origin === 'web' ? W.web : W.own, it.buy ? W.buy : null, it.price].filter(Boolean).join(' · ')))))]) : [el('p', { className: 'soft', style: 'margin-top:16px' }, W.empty)]));
}
/** `up`: a qué pantalla vuelve el botón Atrás de la próxima hoja; si no se indica, la cierra. */
let up = null, sheetBack = null;
const sheet = (...k) => { const d = $('sheet'); sheetBack = up; up = null; d.replaceChildren(el('div', {}, el('button', { type: 'button', className: 'goback', onclick: back }, icon(LEFT), W.back2), ...k)); if (!d.open) d.showModal(); d.scrollTop = 0; deep(); }, shut = () => $('sheet').close();
function detail(it) {
  const on = worn[it.cat] === it.id, row = (k, v) => v ? el('p', {}, el('b', {}, W[k] + ': '), v) : null, u = urlOf(it, true), link = /^https:\/\//i.test(it.link ?? '') ? it.link : null;
  sheet(el('h2', {}, nameOf(it)), u && el('img', { className: 'shot', src: u, alt: '' }), el('p', { className: 'soft', style: 'margin-top:10px' }, [it.origin === 'sample' ? W.sample : it.origin === 'web' ? W.web : W.own, it.fav && W.fav, it.buy && W.buy].filter(Boolean).join(' · ')), row('shop', it.shop), row('price', it.price), row('size', it.size), row('notes', it.notes), el('p', {}, fitText(it)), link && el('p', {}, el('a', { href: link, target: '_blank', rel: 'noopener noreferrer' }, W.open)),
    el('div', { className: 'acts' }, el('button', { type: 'button', className: 'main', onclick: () => { cat = it.cat; shut(); go('mirror'); pick(on ? null : it.id); drawTabs(); } }, on ? W.takeoff : W.wear), it.shape !== 'flat' && el('button', { type: 'button', className: 'second', onclick: () => finder(it) }, W.find), el('button', { type: 'button', className: 'second', onclick: () => { up = () => detail(it); editor(it); } }, W.edit), it.pic && !it.split && el('button', { type: 'button', className: 'second', id: 'f-wait', onclick: async (e) => { const b = e.currentTarget; b.disabled = true; try { if (await pieces(await readPhoto(it.pic, 1400), null, it.origin === 'web' ? 'web' : 'own', it, () => b.isConnected && $('sheet').open)) return; } catch { /* foto dañada */ } b.disabled = false; b.textContent = W.splitIt; toast('noPerson'); } }, W.splitIt), el('button', { type: 'button', className: 'second', onclick: shut }, W.close)));
}

// ------------------------------------------------------------------ foto de la prenda
async function readPhoto(file, max) { const b = await createImageBitmap(file, { imageOrientation: 'from-image' }).catch(() => null); if (!b) throw new Error('foto'); const k = Math.min(1, max / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(b.width * k)); c.height = Math.max(1, Math.round(b.height * k)); const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(b, 0, 0, c.width, c.height); return c; }
const blob = (c, t = 'image/jpeg', q = 0.88) => new Promise((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error('foto'))), t, q));
/** Separa la prenda del fondo liso y rellena los lados con su propio color. */
function cutout(c) {
  const w = c.width, h = c.height, x = c.getContext('2d'), im = x.getImageData(0, 0, w, h), d = im.data, bg = new Uint8Array(w * h), q = [], at = (i) => [d[i * 4], d[i * 4 + 1], d[i * 4 + 2]];
  for (let i = 0; i < w; i++) q.push(i, (h - 1) * w + i); for (let j = 0; j < h; j++) q.push(j * w, j * w + w - 1);
  const edge = q.map(at), med = [0, 1, 2].map((k) => edge.map((p) => p[k]).sort((a, b) => a - b)[edge.length >> 1]), far = (i, p, t) => Math.abs(d[i * 4] - p[0]) + Math.abs(d[i * 4 + 1] - p[1]) + Math.abs(d[i * 4 + 2] - p[2]) > t;
  const st = q.filter((i) => !far(i, med, 60)); st.forEach((i) => { bg[i] = 1; });
  while (st.length) { const i = st.pop(), p = at(i), X = i % w; for (const n of [X ? i - 1 : -1, X < w - 1 ? i + 1 : -1, i - w, i + w]) if (n >= 0 && n < w * h && !bg[n] && !far(n, med, 78) && !far(n, p, 30)) { bg[n] = 1; st.push(n); } }
  let x0 = w, x1 = 0, y0 = h, y1 = 0, n = 0; const minRow = w * 0.03;
  for (let j = 0; j < h; j++) { let a = 0; for (let i = 0; i < w; i++) a += !bg[j * w + i]; if (a > minRow) { y0 = Math.min(y0, j); y1 = j; } }
  for (let i = 0; i < w; i++) { let a = 0; for (let j = 0; j < h; j++) a += !bg[j * w + i]; if (a > h * 0.02) { x0 = Math.min(x0, i); x1 = i; } }
  if (x1 - x0 < w * 0.1 || y1 - y0 < h * 0.1) { x0 = 0; y0 = 0; x1 = w - 1; y1 = h - 1; bg.fill(0); }
  const S = [0, 0, 0], hist = new Map(); for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) { const k = j * w + i; if (bg[k]) continue; n++; const p = at(k), b = p.map((v) => v >> 5).join(); const e = hist.get(b) ?? [0, 0, 0, 0]; e[0]++; e[1] += p[0]; e[2] += p[1]; e[3] += p[2]; hist.set(b, e); }
  const top = [...hist.values()].sort((a, b) => b[0] - a[0])[0] ?? [1, 128, 128, 128], main = [1, 2, 3].map((k) => Math.round(top[k] / top[0])); void S; void n;
  for (let j = y0; j <= y1; j++) { // fuera de la prenda: color del borde de esa fila
    let a = -1, b = -1; for (let i = x0; i <= x1; i++) if (!bg[j * w + i]) { if (a < 0) a = i; b = i; }
    const inset = 3, L = a < 0 ? main : at(j * w + Math.min(b, a + inset)), Q = a < 0 ? main : at(j * w + Math.max(a, b - inset)); let prev = L;
    for (let i = x0; i <= x1; i++) { const k = j * w + i, p = a < 0 || i < a + inset ? L : i > b - inset ? Q : bg[k] ? prev : at(k); if (!bg[k]) prev = p; d.set([p[0], p[1], p[2], 255], k * 4); }
  }
  x.putImageData(im, 0, 0); const o = document.createElement('canvas'), k = 768 / Math.max(x1 - x0 + 1, y1 - y0 + 1); o.width = Math.max(8, Math.round((x1 - x0 + 1) * Math.min(1, k))); o.height = Math.max(8, Math.round((y1 - y0 + 1) * Math.min(1, k)));
  o.getContext('2d').drawImage(c, x0, y0, x1 - x0 + 1, y1 - y0 + 1, 0, 0, o.width, o.height); return { canvas: o, color: '#' + main.map((v) => v.toString(16).padStart(2, '0')).join('') };
}

// ------------------------------------------------------------------ agregar o editar
const SHAPE_KEYS = Object.keys(SHAPES), FABRICS = ['algodon', 'punto', 'mezclilla', 'cuero', 'tecnica'];
function editor(it, forCat, single) {
  const isNew = !it, d = it ? { ...it, m: { ...it.m } } : { id: 'p-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), cat: forCat ?? 'camisa', shape: SHAPE_KEYS.find((k) => SHAPES[k].cat === forCat) ?? 'tee', origin: 'own', color: '#3b4a63', usePhoto: true, m: {}, rev: 0 };
  const inp = (id, label, props = {}, tip) => el('label', { htmlFor: id }, W[label], el('input', { id, value: d[id] ?? '', ...props }), tip && el('small', {}, W[tip]));
  const typeSel = el('select', { id: 'f-cat', onchange: () => { if (typeSel.value === '+') newT.hidden = false; else { newT.hidden = true; const k = SHAPE_KEYS.find((s) => SHAPES[s].cat === typeSel.value); if (k) shapeSel.value = k; drawExtra(); } } }, ...cats().map((c) => el('option', { value: c }, catName(c))), el('option', { value: '+' }, W.newtype)); typeSel.value = d.cat;
  const newT = el('label', { htmlFor: 'f-new', hidden: true }, W.typename, el('input', { id: 'f-new', maxLength: 40 }));
  const shapeSel = el('select', { id: 'f-shape', onchange: () => drawExtra() }, ...SHAPE_KEYS.map((k) => el('option', { value: k }, W[k]))); shapeSel.value = d.shape;
  const fab = el('select', { id: 'f-fabric' }, ...FABRICS.map((f) => el('option', { value: f }, W[f]))), color = el('input', { id: 'f-color', type: 'color', value: d.color, oninput: () => { d.asis = 0; } });
  const extra = el('div', { style: 'display:grid;gap:14px' }), img = el('img', { className: 'shot', alt: '', hidden: !d.pic, src: d.pic ? urlOf(d) : '' }), use = el('input', { id: 'f-use', type: 'checkbox', checked: d.usePhoto !== false }), useRow = el('label', { className: 'check', htmlFor: 'f-use', hidden: !d.tex }, use, W.usephoto);
  const file = el('input', { id: 'f-photo', type: 'file', accept: 'image/*', hidden: true, onchange: async () => { const f = single instanceof File ? single : file.files[0]; if (!f) return; const send = form.querySelector('[type=submit]'); pickB.disabled = send.disabled = true; wait.hidden = false; try { if (!single && isNew) { const big = await readPhoto(f, 1400); if (await pieces(big, () => { editor(null, forCat, f); }, d.origin, null, () => file.isConnected && $('sheet').open)) return; } } catch { /* sigue como una sola prenda */ } pickB.disabled = send.disabled = false; wait.hidden = true; try { const full = await readPhoto(f, 900); d.pic = await blob(full); delete d.split; delete d.torso; delete d.tile; const c = cutout(full); d.tex = await blob(c.canvas, 'image/jpeg', 0.9); color.value = d.color = c.color; d.asis = 0; img.src = URL.createObjectURL(d.pic); img.hidden = false; useRow.hidden = false; pickB.textContent = W.change; } catch { toast('badPhoto'); } } });
  const wait = el('p', { id: 'f-wait', className: 'soft', role: 'status', hidden: true }, W.wait_load);
  const pickB = el('button', { type: 'button', className: 'second', onclick: () => file.click() }, d.pic ? W.change : W.choose), origins = isNew || d.origin !== 'sample' ? ['own', 'web'] : ['sample', 'own', 'web'];
  function drawExtra() {
    const s = SHAPES[shapeSel.value], sh = s.shape; fab.value = d.fabric ?? sh?.fabric ?? 'algodon'; extra.replaceChildren();
    if (sh && 'length' in sh) extra.append(el('label', { htmlFor: 'f-len' }, W.length, el('input', { id: 'f-len', type: 'range', min: 0, max: 1, step: 0.02, value: shapeSel.value === d.shape && d.len !== undefined ? d.len : sh.length })));
    if (sh?.sleeve > 0) extra.append(el('label', { htmlFor: 'f-slv' }, W.sleeve, el('input', { id: 'f-slv', type: 'range', min: 0.12, max: 1, step: 0.02, value: shapeSel.value === d.shape && d.slv !== undefined ? d.slv : sh.sleeve })));
    if (s.meas.length) extra.append(el('fieldset', {}, el('legend', {}, W.sizes), el('p', { className: 'tip' }, W.sizesTip), el('div', { className: 'two' }, s.meas.map((k) => el('label', { htmlFor: 'f-m-' + k }, W['g' + k], el('input', { id: 'f-m-' + k, type: 'number', inputMode: 'decimal', min: 20, max: 250, step: 0.5, value: d.m?.[k] ?? '' }))))));
  }
  drawExtra(); let confirm = false;
  const form = el('form', { onsubmit: async (e) => {
    e.preventDefault(); const v = (i) => $(i)?.value?.trim() ?? ''; if (!v('name')) { toast('needName'); $('name').focus(); return; }
    const isSample = d.names && v('name') === nameOf(d); if (!isSample) { d.name = v('name'); delete d.names; }
    let c = typeSel.value; if (c === '+') { c = v('f-new'); if (!c) { toast('typename'); $('f-new').focus(); return; } const has = cats().find((k) => catName(k).toLowerCase() === c.toLowerCase()); if (has) c = has; else types.push(c); }
    const old = it?.cat; Object.assign(d, { cat: c, shape: shapeSel.value, color: color.value, fabric: fab.value, usePhoto: use.checked, origin: form.querySelector('[name=origin]:checked').value, fav: $('f-fav').checked, buy: $('f-buy').checked, shop: v('shop'), link: v('link'), price: v('price'), size: v('size'), notes: v('notes'), tags: v('tags').split(',').map((t) => t.trim()).filter(Boolean), rev: (d.rev ?? 0) + 1 });
    if (it && it.shape !== d.shape) { delete d.torso; delete d.detail; delete d.color2; } delete d.len; delete d.slv; if ($('f-len')) d.len = +$('f-len').value; if ($('f-slv')) d.slv = +$('f-slv').value;
    d.m = {}; for (const k of SHAPES[d.shape].meas) { const n = parseFloat(v('f-m-' + k)); if (n > 0) d.m[k] = n; }
    if (!(await keep(d))) return; const i = list.findIndex((q) => q.id === d.id); if (i < 0) list.push(d); else list[i] = d;
    if (old && old !== d.cat && worn[old] === d.id) delete worn[old]; cat = d.cat; shut(); go('mirror'); drawTabs(); toast('saved'); pick(d.id, true);
  } }, el('div', {}, el('b', {}, W.photo), el('p', { className: 'tip' }, isNew ? W.photoTip2 : W.photoTip), wait, img, el('div', { className: 'acts', style: 'margin-top:8px' }, pickB, file), useRow), inp('name', 'name', { value: it ? nameOf(it) : '', placeholder: W.nameEx, maxLength: 80 }),
    el('div', { className: 'two' }, el('label', { htmlFor: 'f-cat' }, W.type, typeSel), el('label', { htmlFor: 'f-shape' }, W.shape, shapeSel)), newT, el('div', { className: 'two' }, el('label', { htmlFor: 'f-color' }, W.color, color), el('label', { htmlFor: 'f-fabric' }, W.fabric, fab)), extra,
    el('fieldset', {}, el('legend', {}, W.origin), origins.map((o) => el('label', { className: 'check' }, el('input', { type: 'radio', name: 'origin', value: o, checked: d.origin === o }), W[o])), el('label', { className: 'check', htmlFor: 'f-fav' }, el('input', { id: 'f-fav', type: 'checkbox', checked: !!d.fav }), W.fav), el('label', { className: 'check', htmlFor: 'f-buy' }, el('input', { id: 'f-buy', type: 'checkbox', checked: !!d.buy }), W.buy)),
    el('div', { className: 'two' }, inp('shop', 'shop', { maxLength: 80 }), inp('size', 'size', { maxLength: 20 }), inp('price', 'price', { maxLength: 30 }), inp('link', 'link', { type: 'url', placeholder: 'https://' })), inp('tags', 'tags', { value: (d.tags ?? []).join(', ') }), el('label', { htmlFor: 'notes' }, W.notes, el('textarea', { id: 'notes', rows: 2, value: d.notes ?? '' })),
    el('div', { className: 'acts' }, el('button', { type: 'submit', className: 'main' }, W.save), el('button', { type: 'button', className: 'second', onclick: shut }, W.cancel), it && el('button', { type: 'button', className: 'danger', onclick: async (e) => { if (!confirm) { confirm = true; e.target.textContent = W.yes; return; } await store.del(it.id).catch(() => toast('saveFail')); if (it.id.startsWith('ej-')) { const g = (await store.get('gone')) ?? []; await store.set('gone', [...g, it.id]); } list = list.filter((q) => q.id !== it.id); if (worn[it.cat] === it.id) delete worn[it.cat]; shut(); drawAll(); save(); dress(); } }, W.remove)));
  sheet(el('h2', {}, isNew ? W.addTitle : W.editTitle), form); if (single) file.dispatchEvent(new Event('change'));
}

// ------------------------------------------------------------------ yo
const skinHex = (i) => { const [b, t] = SKINS[i], [r, g, l] = { caucasian: [231, 196, 170], asian: [226, 190, 160], african: [122, 84, 64] }[b]; return '#' + new T.Color().setRGB(r / 255, g / 255, l / 255, T.SRGBColorSpace).multiply(new T.Color(t)).getHexString(); };
function drawMe(msg) {
  const f = { ...body }, num = (k, lab, opt) => el('label', { htmlFor: 'b-' + k }, W[lab], el('input', { id: 'b-' + k, type: 'number', inputMode: 'decimal', step: 'any', value: f[k] || '', placeholder: opt ? guess(k) : '', oninput: (e) => { f[k] = parseFloat(e.target.value) || 0; if (!opt) f.known = true; } })), guess = guesser(f);
  const seg = (k, opts, draw) => { const box = el('div', { className: 'seg' }), re = () => box.replaceChildren(...opts.map((o) => draw(o, f[k] === o, () => { f[k] = o; re(); }))); re(); return box; }, sw = (c) => (o, on, set) => el('button', { type: 'button', className: 'sw', style: `background:${c(o)}`, 'aria-label': c(o), 'aria-pressed': on, onclick: set });
  // el tono de la foto aparece como una opción más
  const skinCol = SKINS.map((_, i) => skinHex(i)), mineTone = f.tone && !skinCol.includes(f.tone) ? f.tone : face?.skin && !f.tone ? hexOf(face.skin) : null, toneSeg = () => { const box = el('div', { className: 'seg' }), now = () => f.tone ?? (face ? mineTone : skinCol[f.skin ?? 2]), re = () => box.replaceChildren(...[...(mineTone ? [mineTone] : []), ...skinCol].map((h) => el('button', { type: 'button', className: 'sw', style: `background:${h}`, 'aria-label': h === mineTone ? W.toneMine : h, 'aria-pressed': now() === h, onclick: () => { f.tone = h; re(); } }))); re(); return box; };
  const note = el('p', { className: 'soft', role: 'status' }, msg ?? (me?.result ? say('result', { c: Math.round(me.result.chest), w: Math.round(me.result.waist), h: Math.round(me.result.hips) }) : ''));
  const form = el('form', { onsubmit: async (e) => { e.preventDefault(); if (!(f.height >= 120 && f.height <= 220 && f.weight >= 30 && f.weight <= 200 && f.age >= 18 && f.age <= 90)) { note.textContent = W.badNumbers; return; } note.textContent = W.applying; await new Promise((r) => setTimeout(r, 40)); body = f; await store.set('body', body).catch(() => toast('saveFail')); await reshape(); const kg = me.result.litres * 1.01; toast('saved'); drawMe(Math.abs(kg - body.weight) > 3.5 ? say('offWeight', { k: Math.round(kg), g: body.weight }) : undefined); } },
    el('fieldset', {}, el('legend', {}, W.sex), seg('sex', ['m', 'f'], (o, on, set) => el('button', { type: 'button', className: 'chip', 'aria-pressed': on, onclick: set }, o === 'm' ? W.male : W.female))), el('div', { className: 'two' }, num('height', 'height'), num('weight', 'weight'), num('age', 'age'), num('chest', 'chest', 1), num('waist', 'waist', 1), num('hips', 'hips', 1)), more(f, 'b-', guess),
    el('label', { htmlFor: 'b-muscle' }, W.muscle, el('input', { id: 'b-muscle', type: 'range', min: 0.2, max: 1, step: 0.05, value: f.muscle, oninput: (e) => { f.muscle = +e.target.value; } })), el('fieldset', {}, el('legend', {}, W.skin), toneSeg()),
    el('fieldset', {}, el('legend', {}, W.hair), el('label', { htmlFor: 'b-hair', 'aria-label': W.hair }, el('select', { id: 'b-hair', value: f.hair ?? '', onchange: (e) => { f.hair = e.target.value || null; } }, el('option', { value: '' }, W.bald), ...HAIR.map((h, i) => el('option', { value: h, selected: h === f.hair }, say('hairN', { n: i + 1 })))))), el('fieldset', {}, el('legend', {}, W.haircolor), seg('hairColor', HAIRC.includes(f.hairColor) ? HAIRC : [f.hairColor, ...HAIRC], sw((c) => c))), el('div', { className: 'two' }, ...lookFields('b-', f)), el('div', { className: 'acts' }, el('button', { type: 'submit', className: 'main' }, W.apply)), note);
  form.querySelector('#b-hair').value = f.hair ?? '';
  const file = el('input', { id: 'face-file', type: 'file', accept: 'image/*', hidden: true, onchange: async () => { if (!file.files[0]) return; try { const c = await readPhoto(file.files[0], 3000); toast('wait_vision'); const f = await seeMe(c); if (f) faceEditor(f.photo, f.pts, f); else faceEditor(await readPhoto(file.files[0], 1400)); } catch { toast('badPhoto'); } } }); let sure = false;
  const bk = el('input', { id: 'bk-file', type: 'file', accept: '.json,application/json', hidden: true, onchange: () => bk.files[0] && restore(bk.files[0]) });
  $('me').replaceChildren(el('h2', {}, W.meTitle), el('p', { className: 'soft' }, store.persistent ? W.meIntro : W.noSave), !body.known && el('p', { className: 'call' }, W.exampleBody), el('div', { className: 'call' }, el('div', {}, el('b', {}, W.photoMe), el('p', {}, W.photoMeTip)), el('button', { type: 'button', id: 'fromPhotos', className: 'main', onclick: () => photoMe() }, W.photoMeGo)), el('h3', {}, W.byHand), form, el('h3', {}, W.face), el('p', { className: 'soft' }, W.faceTip), el('div', { className: 'acts' }, el('button', { type: 'button', className: face ? 'second' : 'main', onclick: () => file.click() }, W.facePick), face && el('button', { type: 'button', className: 'danger', onclick: async () => { face = null; faceMap = null; await store.set('face', null).catch(() => {}); await reshape(); drawMe(); } }, W.faceOff), file),
    el('h3', {}, W.privacy), el('p', { className: 'soft' }, W.privacyText), el('div', { className: 'acts' }, el('button', { type: 'button', className: 'second', onclick: backup }, W.backup), el('button', { type: 'button', className: 'second', onclick: () => bk.click() }, W.restore), bk, el('button', { type: 'button', className: 'danger', onclick: async (e) => { if (!sure) { sure = true; e.target.textContent = W.wipeYes; e.target.before(el('p', { style: 'flex-basis:100%;margin:0' }, W.wipeSure)); return; } await store.wipe().catch(() => toast('saveFail')); body = { ...DEF }; face = null; faceMap = null; list = SAMPLES.map((s) => ({ ...s })); worn = { ...FIRST }; types = []; cat = 'camisa'; texCache.clear(); urls.forEach((u) => URL.revokeObjectURL(u)); urls.clear(); await reshape(); drawAll(); } }, W.wipe)), el('p', { className: 'soft', style: 'margin-top:20px' }, W.credits));
}
/** Rasgos que se eligen o salen de la foto. */
const BEARDS = [null, { kind: 1, power: 0.45, length: 0 }, { kind: 1, power: 0.65, length: 0.005 }, { kind: 1, power: 0.8, length: 0.013 }, { kind: 2, power: 0.7, length: 0.005 }, { kind: 3, power: 0.65, length: 0.005 }], FUZZ = [0, 0.45, 1];
const beardN = (b) => (!b ? 0 : b.kind === 2 ? 4 : b.kind === 3 ? 5 : !b.length ? 1 : b.length < 0.0095 ? 2 : 3), fuzzN = (v) => (!v ? 0 : v < 0.7 ? 1 : 2), GL = ['rect', 'square', 'round', 'aviator'];
const rgbOf = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), hexOf = (c) => '#' + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
/** Caras guardadas antes de medir la piel: se toma el color de las mejillas. */
function cheekTone(c, pts) { const x = c.getContext('2d', { willReadFrequently: true }), l = []; for (const [e, m] of [[0, 3], [1, 4]]) { const d = x.getImageData(Math.round((pts[e][0] * 0.6 + pts[m][0] * 0.4) * c.width) - 4, Math.round((pts[e][1] * 0.42 + pts[m][1] * 0.58) * c.height) - 4, 8, 8).data; for (let i = 0; i < d.length; i += 4) l.push([d[i], d[i + 1], d[i + 2]]); } return [0, 1, 2].map((k) => l.map((p) => p[k]).sort((p, q) => p - q)[l.length >> 1]); }
async function reshape() {
  me.faceMap = null; let photo = null, skin0 = face?.skin; if (face) { const b = await createImageBitmap(face.photo); photo = document.createElement('canvas'); photo.width = b.width; photo.height = b.height; photo.getContext('2d', { willReadFrequently: true }).drawImage(b, 0, 0); skin0 ??= cheekTone(photo, face.pts); }
  const tone = body.tone ? rgbOf(body.tone) : face ? skin0 : rgbOf(skinHex(body.skin ?? 2)), dark = tone[0] * 0.21 + tone[1] * 0.72 + tone[2] * 0.07 < 92, beard = body.beard ?? null;
  const solve = me.solve.bind(me); me.solve = (m) => { const s = solve(m); if (face?.shape) Object.assign(s.config.detail, face.shape); return s; };
  await me.setBody({ ...body, mix: 'mixed' }, { skin: dark ? 'african' : 'caucasian', hair: body.hair, hairColor: body.hairColor, eyes: 'brownlight', face: !!face, beard: beard && { ...beard, color: body.hairColor }, glasses: body.glasses ?? null }); me.solve = solve;
  faceMap?.dispose(); faceMap = new T.CanvasTexture(await bakeSkin(R, me, { photo, pts: face?.pts, skin: skin0, slope: face?.slope, sharp: face?.sharp, tone, beard: beard?.kind, power: beard?.power, hair: body.hairColor, body: body.fuzz ?? 0, lens: !!face?.lens }));
  faceMap.flipY = false; faceMap.colorSpace = T.SRGBColorSpace; faceMap.anisotropy = 4; me.faceMap = faceMap; me.av.skinMat.map = faceMap; me.av.skinMat.color.set('#ffffff'); me.av.skinMat.needsUpdate = true;
  await dress(); drawRail();
}
/** Guarda solo el recorte de la cara y su forma. `t`: lo que se vio en la foto. */
async function makeFace(photo, pts, t = {}) {
  const xs = pts.map((p) => p[0] * photo.width), ys = pts.map((p) => p[1] * photo.height), w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys), x0 = Math.max(0, Math.min(...xs) - w * 0.25), y0 = Math.max(0, Math.min(...ys) - h * 0.8), x1 = Math.min(photo.width, Math.max(...xs) + w * 0.25), y1 = Math.min(photo.height, Math.max(...ys) + h * 0.25), c = document.createElement('canvas'), k = Math.min(1, 1024 / Math.max(x1 - x0, y1 - y0)); c.width = Math.round((x1 - x0) * k); c.height = Math.round((y1 - y0) * k); c.getContext('2d').drawImage(photo, x0, y0, x1 - x0, y1 - y0, 0, 0, c.width, c.height);
  const px = xs.map((x, i) => [(x - x0) * k, (ys[i] - y0) * k]); return { photo: await blob(c, 'image/jpeg', 0.94), pts: px.map(([x, y]) => [x / c.width, y / c.height]), shape: fitFace(me.pkg, me.av.config, px), skin: t.skin, slope: t.slope, sharp: t.sharp, lens: !!t.glasses };
}
// ------------------------------------------------------------------ mi modelo desde mis fotos
/** Piel, pelo, barba, lentes y cara. Si el detector nuevo no carga, al menos ubica la cara. */
const seeMe = async (c, onStep) => { try { const t = await (await import('./traits.js')).traits(c, onStep); if (t) return t; } catch (e) { console.warn('rasgos', e.message); } return seeFace(c); };
const seeFace = async (c) => { try { return await (await import('./scan.js')).findFace(c); } catch (e) { console.warn('cara', e.message); return null; } };
const small = (c, m = 360) => { const k = Math.min(1, m / Math.max(c.width, c.height)), o = document.createElement('canvas'); o.width = Math.max(1, Math.round(c.width * k)); o.height = Math.max(1, Math.round(c.height * k)); o.getContext('2d').drawImage(c, 0, 0, o.width, o.height); return o; };
function photoMe(keep) {
  const f = keep ?? { sex: body.sex, ...(body.known ? { height: body.height, weight: body.weight, age: body.age } : {}), pics: {} }, note = el('p', { id: 'p-note', className: 'soft', role: 'status' }), num = (k) => el('label', { htmlFor: 'p-' + k }, W[k], el('input', { id: 'p-' + k, type: 'number', inputMode: 'decimal', step: 'any', value: f[k] || '', oninput: (e) => { f[k] = parseFloat(e.target.value) || 0; } }));
  const slot = (k, art) => { const img = el('div', { className: 'shotbox' }), put = () => img.replaceChildren(f.pics[k] ? small(f.pics[k]) : icon(art)), file = el('input', { id: 'p-' + k, type: 'file', accept: 'image/*', hidden: true, onchange: async () => { if (!file.files[0]) return; try { f.pics[k] = await readPhoto(file.files[0], k === 'side' ? 1600 : 3000); put(); b.textContent = W.change; note.textContent = ''; } catch { toast('badPhoto'); } } }), b = el('button', { type: 'button', className: 'second', onclick: () => file.click() }, f.pics[k] ? W.change : W.choose); put(); return el('div', { className: 'slot' }, img, el('b', {}, W['pic_' + k]), el('small', {}, W['tip_' + k]), b, file); };
  const sexes = el('div', { className: 'seg' }), re = () => sexes.replaceChildren(...['m', 'f'].map((o) => el('button', { type: 'button', className: 'chip', 'aria-pressed': f.sex === o, onclick: () => { f.sex = o; re(); } }, o === 'm' ? W.male : W.female))); re();
  const run = el('button', { type: 'button', className: 'main', onclick: async () => {
    if (!(f.height >= 120 && f.height <= 220 && f.weight >= 30 && f.weight <= 200 && f.age >= 18 && f.age <= 90)) { note.textContent = f.height && f.weight && f.age ? W.badNumbers : W.needYours; note.scrollIntoView({ block: 'center' }); return; } if (!f.pics.front) { note.textContent = W.needFront; return; }
    run.disabled = true; const alive = () => run.isConnected && $('sheet').open, step = (k) => { note.textContent = W['wait_' + k]; }; step('load'); await new Promise((r) => setTimeout(r, 40));
    try {
      const { measure } = await import('./scan.js'), base = { ...body, sex: f.sex, height: f.height, weight: f.weight, age: f.age, chest: 0, waist: 0, hips: 0, seen: null, mix: 'mixed' }; for (const k of EXTRA) base[k] = 0; const m = await measure({ front: f.pics.front, side: f.pics.side, body: () => me.solve(base) }, step);
      if (!alive()) return; if (m.error) { note.textContent = (m.side ? W.pic_side + ': ' : '') + W['err_' + m.error]; run.disabled = false; return; }
      const close = f.pics.face ? await seeMe(f.pics.face, step) : null, whole = close?.tone && close.hair ? null : await seeMe(f.pics.front, step), t = close ?? whole; if (!alive()) return;
      step('cut'); let ps = []; try { ps = (await (await import('./split.js')).split(f.pics.front, step))?.pieces ?? []; } catch (e) { console.warn('ropa', e.message); }
      if (alive()) measured(f, m, t ?? (f.pics.face ? { photo: f.pics.face } : null), ps, (await import('./split.js')).describe);
    } catch (e) { console.error(e); note.textContent = W.failScan; run.disabled = false; }
  } }, W.photoMeRun);
  sheet(el('h2', {}, W.photoMe), el('p', { className: 'soft' }, W.photoMePrivate), el('div', { className: 'slots' }, slot('front', 'M12 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4M8 21l1-7-2-1V9h10v4l-2 1 1 7M12 15v6'), slot('side', 'M12 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4M10 9h4v5l-1 7h-2l-1-7z'), slot('face', 'M12 3c-4 0-6 3-6 7 0 5 3 11 6 11s6-6 6-11c0-4-2-7-6-7M9.500 11h.01M14.500 11h.01M10 16h4')), el('div', { className: 'two', style: 'margin:14px 0' }, num('height'), num('weight'), num('age')), sexes, note, el('div', { className: 'acts', style: 'margin-top:12px' }, run));
}
/** Lista para elegir un rasgo. */
const choose = (id, label, opts, value, set) => { const q = el('select', { id, onchange: () => set(q.value) }, opts.map(([v, t]) => el('option', { value: v }, t))); q.value = value; return el('label', { htmlFor: id }, label, q); };
const beardOpts = () => BEARDS.map((_, i) => [i, W['beard' + i]]), fuzzOpts = () => FUZZ.map((_, i) => [i, W['fuzz' + i]]), glOpts = () => [['', W.glasses0], ...GL.map((g) => [g, W['gl_' + g]])], hairOpts = () => [['', W.bald], ...HAIR.map((h, i) => [h, say('hairN', { n: i + 1 })])];
/** Controles de barba, lentes y vello sobre `v` (campos de body). */
function lookFields(p, v) {
  const col = el('input', { id: p + 'glc', type: 'color', value: v.glasses?.color ?? '#17161a', oninput: () => { v.glasses = { ...v.glasses, color: col.value }; } }), colL = el('label', { htmlFor: p + 'glc', hidden: !v.glasses }, W.glColor, col);
  return [choose(p + 'beard', W.beard, beardOpts(), beardN(v.beard), (n) => { v.beard = BEARDS[n]; }), choose(p + 'gl', W.glasses, glOpts(), v.glasses?.frame ?? '', (g) => { v.glasses = g ? { color: col.value, thin: 0, ...v.glasses, frame: g } : null; colL.hidden = !g; }), colL, choose(p + 'fuzz', W.fuzz, fuzzOpts(), fuzzN(v.fuzz), (n) => { v.fuzz = FUZZ[n]; })];
}
/** Lo que la app calcula para una medida que la persona no escribió. */
const guesser = (f) => { const c = { ...f }; for (const k of ['chest', 'waist', 'hips', ...EXTRA]) c[k] = 0; let t; return (k) => { if (!(f.height > 0 && f.weight > 0 && f.age > 0)) return W.optional; t ??= bodyTargets(c); return '≈ ' + Math.round(k === 'waist' ? narrow(t.waist, f.sex) : t[k]); }; };
/** Medidas de más, para quien quiera un cuerpo más exacto. */
const more = (v, p, guess) => el('details', { className: 'more' }, el('summary', {}, W.more), el('p', { className: 'soft' }, W.moreTip), el('div', { className: 'two' }, EXTRA.map((k) => el('label', { htmlFor: p + k }, W['m_' + k], el('input', { id: p + k, type: 'number', inputMode: 'decimal', step: 'any', value: v[k] || '', placeholder: guess(k), oninput: (e) => { v[k] = parseFloat(e.target.value) || 0; } })))));
function measured(f, m, found, ps, describe) {
  // la ropa suelta agranda la silueta: con la altura y el peso se acerca al cuerpo de verdad
  const tops = ps.filter((p) => ['camisa', 'chaqueta'].includes(p.kind)), seen = underClothes(m.seen, tops.some((p) => p.shape !== 'tank'), tops.some((p) => p.kind === 'chaqueta')), who = { sex: f.sex, height: f.height, weight: f.weight, age: f.age, seen }, v = Object.fromEntries(['chest', 'waist', 'hips', ...EXTRA].map((k) => [k, 0])), guess = guesser(who), tr = found?.tone, tone = tr ?? m.skin;
  const num = (k) => el('label', { htmlFor: 'q-' + k }, W[k], el('input', { id: 'q-' + k, type: 'number', inputMode: 'decimal', step: 'any', placeholder: guess(k), oninput: (e) => { v[k] = parseFloat(e.target.value) || 0; } })), off = seen.waist ? seen.waist[0] - m.expected.waist : 0;
  const l = { tone: tone ? hexOf(tone) : body.tone, hair: tr ? found.hair : body.hair, hairColor: tr ? found.hairColor : body.hairColor, beard: tr ? found.beard : body.beard ?? null, glasses: tr ? found.glasses && { frame: found.glasses.frame, color: found.glasses.color, thin: found.glasses.thin } : body.glasses ?? null, fuzz: tr ? (f.sex === 'm' && found.beard?.kind === 1 ? 0.45 : 0) : body.fuzz ?? 0 };
  const toneIn = el('input', { id: 'q-tone', type: 'color', value: l.tone ?? '#dfbfa4', oninput: () => { l.tone = toneIn.value; } }), hc = el('input', { id: 'q-hc', type: 'color', value: l.hairColor, oninput: () => { l.hairColor = hc.value; } });
  const rows = ps.map((p, n) => { const name = el('input', { id: 'q-n' + n, value: describe(p.shape, p.color, lang, p.pattern, p.noun), maxLength: 80, 'aria-label': W.name }), use = el('input', { id: 'q-u' + n, type: 'checkbox', checked: true, 'aria-label': W.keepIt }); return { p, name, use, row: el('div', { className: 'piece' }, el('label', { className: 'pic', htmlFor: 'q-u' + n }, p.pic, use), el('div', {}, name)) }; });
  const use = el('button', { type: 'button', className: 'main', onclick: async () => {
    use.disabled = true; use.textContent = W.making; await new Promise((r) => setTimeout(r, 40));
    try {
      const auto = found?.pts && tr; body = { ...body, sex: f.sex, height: f.height, weight: f.weight, age: f.age, known: true, v: 2, seen, ...v, ...l }; if (auto) face = null; await reshape();
      if (auto) { face = await makeFace(found.photo, found.pts, found); if (!l.glasses) face.lens = !!found.glasses; await store.set('face', face).catch(() => toast('saveFail')); }
      await store.set('body', body).catch(() => toast('saveFail')); const made = [];
      try { for (const q of rows.filter((r) => r.use.checked)) { const name = q.name.value.trim() || describe(q.p.shape, q.p.color, lang), old = list.find((i) => i.split && i.origin === 'own' && i.shape === q.p.shape && nameOf(i) === name), d = await keepPiece(q.p, name, 'own', old); if (old) list = list.map((i) => (i.id === d.id ? d : i)); else list.push(d); made.push(d); } } catch { toast('saveFail'); }
      wearMade(made); if (made[0]) cat = made[0].cat; delete worn.gorra; await reshape(); save();
      if (found && !auto) { up = () => { shut(); drawAll(); }; faceEditor(found.photo, found.pts); } else { shut(); yawTo = 0; zoomTo = 0; go('mirror'); drawAll(); toast('ready'); }
    } catch (e) { console.error(e); toast('failScan'); shut(); drawAll(); }
  } }, W.useModel);
  up = () => photoMe(f); sheet(el('h2', {}, W.sawYou), el('p', { className: 'soft' }, W.sawTip), !found && el('p', { className: 'soft' }, W.noFace), tr && found.sharp < 0.35 && el('p', { className: 'soft' }, W.weakFace),
    el('div', { className: 'two' }, el('label', { htmlFor: 'q-tone' }, W.tone, toneIn), choose('q-hair', W.hair, hairOpts(), l.hair ?? '', (h) => { l.hair = h || null; }), el('label', { htmlFor: 'q-hc' }, W.haircolor, hc), ...lookFields('q-', l)),
    el('h3', {}, W.sawClothes), rows.length ? el('div', { className: 'pieces' }, rows.map((q) => q.row)) : el('p', { className: 'soft' }, W.sawNone),
    el('h3', {}, W.measured), el('p', { className: 'soft' }, W.measuredTip + (m.side ? '' : ' ' + W.addSide)), !m.whole && el('p', { className: 'soft' }, W.noFeet), Math.abs(off) > 12 && el('p', { className: 'call' }, say(off > 0 ? 'wider' : 'slimmer', { k: f.weight, h: f.height })), el('div', { className: 'two' }, num('chest'), num('waist'), num('hips')), more(v, 'q-', guess), el('div', { className: 'acts', style: 'margin-top:14px' }, use));
}
function faceEditor(photo, found, t) {
  const pts = found ? found.map((p) => [...p]) : POINTS.map((p) => [...p.at]), box = el('div', { id: 'facebox' }, photo), lab = el('p', { className: 'tip', role: 'status', style: 'min-height:1.5em' });
  // empieza con una cara centrada, según la forma de la foto
  const a = photo.width / photo.height; if (!found) pts.forEach((p) => { if (a > 0.8) p[0] = 0.5 + (p[0] - 0.5) * 0.8 / a; });
  POINTS.forEach((p, i) => { const b = el('button', { type: 'button', 'aria-label': W[p.id] }), put = () => { b.style.left = pts[i][0] * 100 + '%'; b.style.top = pts[i][1] * 100 + '%'; }; put();
    const mv = (x, y) => { pts[i] = [Math.min(1, Math.max(0, x)), Math.min(1, Math.max(0, y))]; put(); }; let off = null;
    b.addEventListener('pointerdown', (e) => { b.setPointerCapture(e.pointerId); const r = box.getBoundingClientRect(); off = [pts[i][0] - (e.clientX - r.left) / r.width, pts[i][1] - (e.clientY - r.top) / r.height]; lab.textContent = W[p.id]; }); b.addEventListener('pointermove', (e) => { if (!off) return; const r = box.getBoundingClientRect(); mv((e.clientX - r.left) / r.width + off[0], (e.clientY - r.top) / r.height + off[1]); }); for (const k of ['pointerup', 'pointercancel']) b.addEventListener(k, () => { off = null; });
    b.addEventListener('focus', () => { lab.textContent = W[p.id]; }); b.addEventListener('keydown', (e) => { const s = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (s) { e.preventDefault(); mv(pts[i][0] + s[0] * 0.005, pts[i][1] + s[1] * 0.005); } }); box.append(b); });
  const useB = el('button', { type: 'button', className: 'main', onclick: async () => {
    useB.disabled = true; useB.textContent = W.faceBusy; await new Promise((r) => setTimeout(r, 40));
    try {
      face = await makeFace(photo, pts, t); if (t?.tone) { body = { ...body, tone: hexOf(t.tone), beard: t.beard, glasses: t.glasses && { frame: t.glasses.frame, color: t.glasses.color, thin: t.glasses.thin } }; await store.set('body', body).catch(() => {}); }
      await store.set('face', face).catch(() => toast('saveFail')); await reshape(); cat = 'gorra'; delete worn.gorra; await dress(); shut(); zoomTo = 1; yawTo = 0; go('mirror'); drawAll(); toast('saved');
    } catch (e) { console.error(e); toast('badPhoto'); shut(); }
  } }, W.faceUse);
  sheet(el('h2', {}, W.face), el('p', {}, found ? W.faceCheck : W.facePlace), box, lab, el('div', { className: 'acts' }, useB, el('button', { type: 'button', className: 'second', onclick: shut }, W.cancel)));
}

// ------------------------------------------------------------------ copia de seguridad
const b64 = (b) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(b); });
const unb64 = (s) => { const m = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(s ?? ''); if (!m) return null; const b = atob(m[2]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new Blob([u], { type: m[1] }); };
async function backup() {
  const d = await window.claude?.use?.('downloads').catch(() => null); const data = JSON.stringify({ app: 'pruebatelo', v: 1, body, types, worn, face: face && { ...face, photo: await b64(face.photo) }, items: await Promise.all(list.map(async (i) => ({ ...i, pic: i.pic && await b64(i.pic), tex: i.tex && await b64(i.tex) }))) });
  if (!d) {
    if (window.claude) return toast('noDownload');
    const a = el('a', { href: URL.createObjectURL(new Blob([data], { type: 'application/json' })), download: 'pruebatelo-copia.json' });
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); return;
  }
  try { await d.save({ filename: 'pruebatelo-copia.json', data: new Blob([data], { type: 'application/json' }) }); } catch { /* la persona canceló */ }
}
async function restore(f) {
  try {
    const d = JSON.parse(await f.text()); if (d.app !== 'pruebatelo' || !Array.isArray(d.items)) throw 0;
    const its = d.items.filter((i) => typeof i.id === 'string' && SHAPES[i.shape]).map((i) => ({ ...i, color: /^#[0-9a-f]{6}$/i.test(i.color) ? i.color : '#888888', pic: unb64(i.pic) ?? undefined, tex: unb64(i.tex) ?? undefined })), ph = d.face && unb64(d.face.photo);
    await store.wipe(); body = { ...DEF, ...upgrade(d.body) }; types = (d.types ?? []).map(String); worn = { ...d.worn }; face = ph ? { ...d.face, photo: ph } : null; list = its; await Promise.all([store.set('body', body), store.set('face', face), store.set('gone', SAMPLES.map((s) => s.id).filter((id) => !its.some((i) => i.id === id))), save(), ...its.map((i) => store.put(i))]); await reshape(); drawAll(); toast('restored');
  } catch { toast('badBackup'); }
}

// ------------------------------------------------------------------ navegación e inicio
const LEFT = 'M15 5l-7 7 7 7'; let trail = [], sentinel = false;
/** Atrás: primero la hoja abierta, luego la pantalla anterior. También responde al gesto o botón de atrás del teléfono. */
function back() { if ($('sheet').open) { const b = sheetBack; sheetBack = null; if (b) b(); else shut(); return; } if (page !== 'mirror') { const p = trail.pop() ?? 'mirror'; go(p, true); } }
const isDeep = () => $('sheet').open || page !== 'mirror';
function deep() { if (sentinel || !isDeep()) return; try { history.pushState({ atras: 1 }, ''); sentinel = true; } catch { /* sin historial */ } }
addEventListener('popstate', () => { sentinel = false; if (isDeep()) { back(); deep(); } });
function go(p, returning) { if (p !== page && !returning) { if (p === 'mirror') trail = []; else trail.push(page); } page = p; deep(); $('app').dataset.page = p; for (const k of ['mirror', 'closet', 'me']) $(k).hidden = k !== p; $('outfit').hidden = p !== 'outfit'; if (p === 'outfit') { yawTo = 0; zoomTo = 0; drawOutfit(); } if (p === 'closet') drawCloset(); if (p === 'me') drawMe(); if (p === 'mirror') { drawTabs(); drawRail(); } $('nav').replaceChildren(...['mirror', 'outfit', 'closet', 'me'].map((k) => el('button', { type: 'button', 'aria-current': k === p ? 'page' : undefined, onclick: () => go(k) }, W[k]))); }
function drawAll() { document.documentElement.lang = lang; document.title = W.app; $('brand').textContent = W.app; $('back').replaceChildren(icon(LEFT), W.back2); $('back').onclick = back; if (DRAFT) { document.title += ' DRAFT'; $('brand').append(el('small', {}, 'DRAFT')); } $('bootName').textContent = W.app; $('lang').textContent = W.lang; $('hint').textContent = W.hint; $('prev').setAttribute('aria-label', W.prev); $('next').setAttribute('aria-label', W.next); $('oBack').setAttribute('aria-label', W.back2); $('oTurn').setAttribute('aria-label', W.turn); drawViews(); drawPoses(); go(page); }
/** Los datos 3D viajan como texto; aquí vuelven a ser bytes. */
let got = 0; const files = async (u) => { if (u.endsWith('.gz')) { const r = await fetch(u + '.json'); if (!r.ok) throw new Error(u); const s = atob(await r.json()), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); got++; $('bar').value = Math.min(0.9, 0.1 + got * 0.09); return b.buffer; } const r = await fetch(u); if (!r.ok) throw new Error(u); return r.arrayBuffer(); };
async function start() {
  await store.open(); const s = await store.get('state').catch(() => null); if (s) { ({ worn, cat, pose, types } = { worn, cat, pose, types, ...s }); if (s.lang) lang = s.lang; W = WORDS[lang]; }
  $('bootText').textContent = W.loading; body = { ...DEF, ...upgrade(await store.get('body').catch(() => null)) }; face = await store.get('face').catch(() => null) ?? null;
  const mine = await store.items().catch(() => []), gone = await store.get('gone').catch(() => null) ?? []; list = [...SAMPLES.filter((q) => !gone.includes(q.id)).map((q) => mine.find((m) => m.id === q.id) ?? { ...q }), ...mine.filter((m) => !SAMPLES.some((q) => q.id === m.id))];
  $('lang').onclick = () => { lang = lang === 'es' ? 'en' : 'es'; W = WORDS[lang]; drawAll(); save(); }; drawAll();
  try { setScene(); } catch { $('bootText').textContent = W.nogl; $('bar').hidden = true; return; }
  try { const pkg = await loadHumanPackage(new URL('human', location.href.split(/[?#]/)[0]).href, { fetch: files }); me = new Me(pkg); scene.add(me.root); await reshape(); } catch (e) { console.error(e); $('bootText').textContent = W.failed; $('bar').hidden = true; return; }
  $('boot').hidden = true; gestures(); drawRail(); idleThumb = true; requestAnimationFrame(tick); if (!store.persistent) toast('noSave'); setTimeout(() => $('hint').classList.add('off'), 9000); window.__ready = 1;
}
start();
