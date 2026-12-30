export default async p=>{const s=n=>p.screenshot({path:`/tmp/shots/${n}.png`});
await p.click('#nav button:nth-child(4)');await p.setInputFiles('#face-file','/tmp/shots/face.png');await p.waitForSelector('#facebox',{timeout:45000});
const pts=[[168,307],[282,307],[226,376],[182,433],[273,433],[226,505],[107,340],[345,340]];
for(let i=0;i<8;i++){const b=await p.locator('#facebox').boundingBox(),q=await p.locator('#facebox button').nth(i).boundingBox();await p.mouse.move(q.x+22,q.y+22);await p.mouse.down();await p.mouse.move(b.x+b.width*pts[i][0]/450,b.y+b.height*pts[i][1]/650,{steps:3});await p.mouse.up()}
await s('d1');await p.click('#sheet .main');await p.waitForTimeout(4500);await s('d2');await p.mouse.move(30,400);await p.mouse.down();await p.mouse.move(80,400,{steps:3});await p.mouse.up();await p.waitForTimeout(1800);await s('d3');await p.click('#views button:nth-child(2)');await p.waitForTimeout(1800);await s('d4')}
