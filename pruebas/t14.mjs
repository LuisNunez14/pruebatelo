// Modelo desde fotos. Usa fotos de prueba en /tmp/shots: yo-f.png (frente) y yo-l.png (lado).
export default async p=>{const S=n=>p.screenshot({path:`/tmp/shots/ph-${n}.png`});
await p.click('#nav button:nth-child(4)');await p.click('#fromPhotos');await p.click('#sheet .main');console.log(await p.textContent('#p-note'));
await p.fill('#p-height','175');await p.fill('#p-weight','95');await p.fill('#p-age','30');await p.setInputFiles('#p-front','/tmp/shots/yo-f.png');await p.setInputFiles('#p-side','/tmp/shots/yo-l.png');await p.waitForTimeout(500);await S('a');await p.click('#sheet .main');await p.waitForSelector('#q-chest',{timeout:70000});console.log('medidas',await p.getAttribute('#q-chest','placeholder'),await p.getAttribute('#q-waist','placeholder'),await p.getAttribute('#q-hips','placeholder'));await S('b');
await p.click('#sheet .main');await p.waitForFunction(()=>!document.querySelector('#sheet').open,null,{timeout:40000});await p.waitForTimeout(3000);await S('d');}
