import * as H from '../site/lib/humanforge.js';import {readFileSync} from 'node:fs';
const root='/home/user/abdulrehman043/humanforge/assets/human';
const pkg=await H.loadHumanPackage(root,{fetch:async u=>{const b=readFileSync(u);return b.buffer.slice(b.byteOffset,b.byteOffset+b.length)},loadTexture:async()=>null});
const P=H.evaluateShape(pkg,{...H.DEFAULT_HUMAN,gender:1});
for(const m of pkg.manifest.proxies.filter(p=>p.kind=='clothes'&&/^(male|female|shoes)/.test(p.id))){
 const g=H.readGlb(await pkg.fetchBinary(root+'/'+m.file));const r=g.attributes._REFS.array,w=H.toFloat(g.attributes._REFW),n=r.length/3,o=H.toFloat(g.attributes._OFFS);
 const y=[...Array(n)].map((_,i)=>[0,1,2].map(k=>w[i*3]*P[r[i*3]*3+k]+w[i*3+1]*P[r[i*3+1]*3+k]+w[i*3+2]*P[r[i*3+2]*3+k]+o[i*3+k]));
 const par=[...Array(n).keys()];const f=i=>{while(par[i]!=i)i=par[i]=par[par[i]];return i};const key=new Map();
 y.forEach((p,i)=>{const k=p.map(v=>v.toFixed(4)).join();if(key.has(k))par[f(i)]=f(key.get(k));else key.set(k,i)});
 for(let i=0;i<g.index.length;i+=3){par[f(g.index[i])]=f(g.index[i+1]);par[f(g.index[i+1])]=f(g.index[i+2])}
 const c={};y.forEach((p,i)=>{const q=c[f(i)]??={n:0,lo:9,hi:-9,x:0};q.n++;q.lo=Math.min(q.lo,p[1]);q.hi=Math.max(q.hi,p[1]);q.x=Math.max(q.x,Math.abs(p[0]))});
 console.log(m.id,m.texture,Object.values(c).filter(q=>q.n>60).map(q=>`${q.n}[${q.lo.toFixed(2)},${q.hi.toFixed(2)} x${q.x.toFixed(2)}]`).join(' '),'comps',Object.keys(c).length)}
