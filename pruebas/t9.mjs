// Chaqueta sobre manga larga, el fallo que reportó Luis: chaqueta de campo, suéter mostaza y sombrero, en la app.
export default async p=>{const s=n=>p.screenshot({path:`/tmp/shots/${n}.png`});
const pick=async(t,g)=>{await p.click(`#tabs button:nth-child(${t})`);await p.click(`#rail button[aria-label="${g}"]`);await p.waitForTimeout(700)};
await pick(1,'Suéter mostaza');await pick(5,'Chaqueta de campo');await pick(6,'Sombrero');await p.waitForTimeout(1500);await s('j1');
await p.click('#poses button:nth-child(2)');await p.waitForTimeout(1500);await s('j2');await p.click('#poses button:nth-child(1)');await pick(1,'Camisa celeste');await pick(5,'Saco y corbata');await p.waitForTimeout(1500);await s('j3')}
