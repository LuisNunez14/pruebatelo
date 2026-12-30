// Modelo desde una sola foto: piel, pelo, barba, lentes y ropa. FOTO=ruta (nunca en el repositorio)
export default async p=>{const F=process.env.FOTO||'/tmp/shots/luis2.png',N=process.env.N||'y',S=n=>p.screenshot({path:`/tmp/shots/${N}-${n}.png`});
await p.click('#nav button:nth-child(4)');await p.click('#fromPhotos');await p.fill('#p-height','172');await p.fill('#p-weight',process.env.KG||'82');await p.setInputFiles('#p-front',F);await p.waitForTimeout(500);
const t=Date.now();await p.click('#sheet .main');await p.waitForSelector('#q-chest',{timeout:70000});console.log('ms',Date.now()-t,await p.evaluate(()=>[...document.querySelectorAll('#sheet input,#sheet select')].map(e=>e.id+'='+(e.selectedOptions?.[0]?.text??e.value)).join(' | ')));await S('a');
await p.click('#sheet .main');await p.waitForFunction(()=>!document.querySelector('#sheet').open,null,{timeout:40000});await p.waitForTimeout(2500);await S('b');
await p.locator('#views button').last().click();await p.waitForTimeout(1500);await S('c');await p.locator('#tabs button').filter({hasText:/^(Gorra|Hat)/}).click();await p.waitForTimeout(1500);await S('d')}
