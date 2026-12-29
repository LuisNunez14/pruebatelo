// Guardado local (IndexedDB). Nada de esto sale del navegador.
// DRAFT y OFICIAL comparten dirección en GitHub: cada una usa su propia base para no tocar los datos de la otra.
const NAME = /\/draft\//.test(location.pathname) ? 'pruebatelo-draft' : 'pruebatelo';
let db = null; const mem = { kv: new Map(), items: new Map() };
export let persistent = false;
export async function open() {
  try {
    db = await new Promise((ok, no) => { const r = indexedDB.open(NAME, 1); r.onupgradeneeded = () => { r.result.createObjectStore('kv'); r.result.createObjectStore('items', { keyPath: 'id' }); }; r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); r.onblocked = () => no(new Error('bloqueada')); setTimeout(() => no(new Error('sin respuesta')), 4000); });
    persistent = true; navigator.storage?.persist?.().catch(() => {});
  } catch { db = null; }
}
const run = (s, mode, f) => new Promise((ok, no) => { const t = db.transaction(s, mode), r = f(t.objectStore(s)); t.oncomplete = () => ok(r?.result); t.onerror = t.onabort = () => no(t.error ?? new Error('No se pudo guardar')); });
export const get = (k) => (db ? run('kv', 'readonly', (s) => s.get(k)) : Promise.resolve(mem.kv.get(k)));
export const set = (k, v) => (db ? run('kv', 'readwrite', (s) => s.put(v, k)) : Promise.resolve(void mem.kv.set(k, v)));
export const items = () => (db ? run('items', 'readonly', (s) => s.getAll()) : Promise.resolve([...mem.items.values()]));
export const put = (it) => (db ? run('items', 'readwrite', (s) => s.put(it)) : Promise.resolve(void mem.items.set(it.id, it)));
export const del = (id) => (db ? run('items', 'readwrite', (s) => s.delete(id)) : Promise.resolve(void mem.items.delete(id)));
export async function wipe() { if (db) { await run('kv', 'readwrite', (s) => s.clear()); await run('items', 'readwrite', (s) => s.clear()); } mem.kv.clear(); mem.items.clear(); }
