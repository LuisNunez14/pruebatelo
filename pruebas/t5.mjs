export default async (p,c)=>{const s=n=>p.screenshot({path:`/tmp/shots/${n}.png`});await p.emulateMedia({colorScheme:'dark'});
let i=1;for(const n of[4,5,6]){await p.click(`#poses button:nth-child(${n})`);await p.waitForTimeout(1900);await s('e'+i++)}
await p.click('#poses button:nth-child(7)');await p.click('#tabs button:nth-child(5)');await p.click('#rail button:nth-child(2)');await p.waitForTimeout(2200);await s('e4')
await p.click('#poses button:nth-child(1)');await p.click('#tabs button:nth-child(7)');await p.click('#rail button:nth-child(2)');await p.click('#tabs button:nth-child(5)');await p.click('#rail button:nth-child(1)');await p.waitForTimeout(2500);await s('e5');
// categoría nueva, sin foto
await p.click('#rail button:last-child');await p.fill('#name','Bufanda');await p.selectOption('#f-cat','+');await p.fill('#f-new','Bufandas');await p.selectOption('#f-shape','flat');await p.click('form button[type=submit]');await p.waitForTimeout(900);await s('e6');console.log(await p.textContent('#tabs'))}
