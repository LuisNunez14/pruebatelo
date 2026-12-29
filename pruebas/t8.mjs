import {writeFileSync} from 'node:fs';
const st=p=>p.evaluate(()=>new Promise(r=>{const q=indexedDB.open('pruebatelo');q.onsuccess=()=>{const d=q.result,t=d.transaction(['items','kv']);const a=t.objectStore('items').getAll(),b=t.objectStore('kv').getAll();t.oncomplete=()=>{d.close();r({items:a.result.map(i=>[i.name??i.names?.es,i.origin,i.buy,!!i.photo]).filter(i=>i[3]||/RD/.test(i[0])),n:a.result.length,kv:JSON.stringify(b.result).slice(0,300)})}}}));
export default async p=>{
await p.evaluate(()=>{window.claude={use:async()=>({save:async({data})=>{window.__bk=await data.text()}})}});
await p.click('#nav button:nth-child(3)');await p.click('#closet .main');await p.setInputFiles('#f-photo','/tmp/shots/tee.png');await p.waitForSelector('img.shot:not([hidden])',{timeout:45000});await p.fill('#name','Camiseta RD');await p.check('input[name=origin][value=web]');await p.click('form button[type=submit]');await p.waitForTimeout(2000);console.log('alta',JSON.stringify(await st(p)));
await p.locator('#mirror button:has(svg), button[aria-label]').evaluateAll(b=>console.log(b.map(x=>x.id+':'+x.getAttribute('aria-label')).join('|')));
await p.locator('button[aria-label^="Editar"]').first().click();await p.fill('#name','Camiseta RD 2');await p.click('form button[type=submit]');await p.waitForTimeout(1500);console.log('edita',JSON.stringify(await st(p)));
await p.click('#nav button:nth-child(4)');await p.locator('#me .acts .second').filter({hasText:/copia/i}).first().click();await p.waitForTimeout(1500);const bk=await p.evaluate(()=>window.__bk);console.log('copia',bk?.length);writeFileSync('/tmp/shots/bk.json',bk??'');
await p.locator('#me .danger').last().click();await p.locator('#me .danger').last().click();await p.waitForTimeout(2000);console.log('borra',JSON.stringify(await st(p)));
await p.click('#nav button:nth-child(4)');await p.setInputFiles('#bk-file','/tmp/shots/bk.json');await p.waitForTimeout(3500);console.log('restaura',JSON.stringify(await st(p)));
await p.click('#nav button:nth-child(1)');await p.waitForTimeout(1000);await p.screenshot({path:'/tmp/shots/h1.png'});
await p.locator('button[aria-label^="Editar"]').first().click();const d=p.locator('form .danger');await d.click();if(await d.count())await d.click().catch(()=>{});await p.waitForTimeout(1500);console.log('elimina',JSON.stringify(await st(p)));}
