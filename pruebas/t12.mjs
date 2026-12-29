export default async (p)=>{const S=n=>p.screenshot({path:`/tmp/shots/f1-${n}.png`});
await p.click('#nav button:nth-child(3)');await p.click('#closet .main');
await p.setInputFiles('#f-photo','/tmp/shots/foto-persona.png');await p.waitForSelector('.piece',{timeout:45000});
await p.click('.acts .main');await p.waitForFunction(()=>!document.querySelector('#sheet').open);await p.waitForTimeout(2500);await S('review');
await p.click('#nav button:nth-child(2)');await p.waitForTimeout(3500);await S('outfit');
const names=async()=>console.log(await p.textContent('#oName'),'| izq',await p.isVisible('#oL'),'der',await p.isVisible('#oR'));await names();
const cdp=await p.context().newCDPSession(p);const T=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type=='touchEnd'?[]:[{x,y}]});
await T('touchStart',250,350);for(let x=250;x>=170;x-=20)await T('touchMove',x,350);await p.waitForTimeout(300);await S('worn');for(let x=150;x>=90;x-=20)await T('touchMove',x,350);await T('touchEnd');await p.waitForTimeout(2500);await names();
await p.click('#oFrom .own');await p.waitForTimeout(500);await names();
await p.click('#oFrom .web');await p.waitForTimeout(800);await S('out2');await names();
await p.click('#oFrom .all');await p.click('#oCats button:nth-child(1)');await names();
for(let i=0;i<9;i++){if(!await p.isVisible('#oR'))break;await p.click('#oR',{position:{x:20,y:80}});await p.waitForTimeout(250)}await names();
}
