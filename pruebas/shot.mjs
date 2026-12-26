import {createRequire} from 'node:module';const {chromium}=createRequire('/opt/node22/lib/node_modules/')('playwright');
const [,,url,out,w=1800,h=1300]=process.argv;
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',chromiumSandbox:true,args:['--use-gl=angle','--use-angle=swiftshader']});
const p=await b.newPage({viewport:{width:+w,height:+h}});p.on('console',m=>console.log(m.text().slice(0,400)));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(url);await p.waitForFunction(()=>document.title=='done',null,{timeout:100000}).catch(e=>console.log(e.message));await p.screenshot({path:out});await b.close();
