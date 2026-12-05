// Headless balance sim: runs the game's own script with a stubbed DOM and fires each weapon many times.
const fs=require('fs'),vm=require('vm');
const html=fs.readFileSync(process.argv[2],'utf8');
let src=html.slice(html.indexOf('<script>')+8,html.lastIndexOf('</script>'));
src=src.replace(/newGame\(\);ui\(\);showMenu\(\);requestAnimationFrame\(loop\);/,'');
const stub=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='tagName'?'X':stub,apply:()=>stub,construct:()=>stub,set:()=>true});
const ctx={document:stub,window:{devicePixelRatio:1},addEventListener(){},requestAnimationFrame(){},performance:{now:()=>0},Math,console,setTimeout(){},localStorage:stub,navigator:stub,innerWidth:1000,innerHeight:600,matchMedia:()=>({matches:false})};
ctx.window=Object.assign(ctx.window,ctx);
vm.createContext(ctx);
const harness=`
cfg.mode='pvp';
globalThis.run=(N,NB)=>{const ws=WEAP.map((w,i)=>i).filter(i=>!WEAP[i].util),L=[['perfect',0,0],['good',2,2],['ok',5,5]];
 const acc={},bst={};for(const i of ws){acc[i]=L.map(()=>({s:0,self:0,hit:0,t:0}));bst[i]=0}
 const shoot=(wi,a,pw,g0,xs,W0)=>{ground.set(g0);P.forEach((t,j)=>{t.x=xs[j];t.y=groundAt(t.x);delete t.tx});wind=W0;turn=0;const p=P[0];p.ang=a;p.pow=pw;p.ammo[wi]=1;sel=wi;state='aim';turnPts=[0,0];shots=[];fire();let f=0;while(state==='fly'&&f<1200){update(1/60);f++}return turnPts[0]-turnPts[1]};
 const gn=()=>(Math.random()+Math.random()+Math.random()-1.5)/1.5;
 for(let n=0;n<N;n++){newGame();const g0=ground.slice(),xs=P.map(t=>t.x);wind=Math.round(rnd(-45,45));const W0=wind;
  const p=P[0],e=P[1];let best={d:1e9,a:45,pw:60};
  for(let a=15;a<=80;a+=2.5)for(let pw=30;pw<=100;pw+=2.5){const d=Math.abs(sim(p,a,pw)-e.x);if(d<best.d)best={d,a,pw}}
  const c=best;for(let a=c.a-2.5;a<=c.a+2.5;a+=.5)for(let pw=c.pw-2.5;pw<=c.pw+2.5;pw+=.5){const d=Math.abs(sim(p,a,pw)-e.x);if(d<best.d)best={d,a,pw}}
  for(const wi of ws)L.forEach(([lab,ea,ep],li)=>{
   ground.set(g0);P.forEach((t,j)=>{t.x=xs[j];t.y=groundAt(t.x);delete t.tx});wind=W0;turn=0;
   let a=best.a,pw=best.pw;if(WEAP[wi].beam){a=Math.atan2(p.y-16-(e.y-10),e.x-p.x)*180/Math.PI}
   p.ang=a+gn()*ea;p.pow=Math.max(10,Math.min(100,pw+gn()*ep));
   p.ammo[wi]=1;sel=wi;state='aim';turnPts=[0,0];shots=[];fire();let f=0;while(state==='fly'&&f<1200){update(1/60);f++}
   const r=acc[wi][li];r.s+=turnPts[0];r.self+=turnPts[1];r.hit+=turnPts[0]>0;r.t+=f/60});
  if(n<NB)for(const wi of ws){let m=0;for(let a=10;a<=85;a+=5)for(let pw=20;pw<=100;pw+=5)m=Math.max(m,shoot(wi,a,pw,g0,xs,W0));bst[wi]+=m}}
 const out=ws.map(wi=>{const row={name:WEAP[wi].name,best:(bst[wi]/NB).toFixed(1)};L.forEach(([lab],li)=>{const r=acc[wi][li];row[lab]=(r.s/N).toFixed(1)+' ('+Math.round(r.hit/N*100)+'%)';if(lab==='ok'){row.selfOk=(r.self/N).toFixed(1);row.secs=(r.t/N).toFixed(1)}});return row});
 console.table(out)};
`;
src=src.slice(0,src.lastIndexOf('}'))+harness+'}';vm.runInContext(src,ctx);
ctx.run(+process.argv[3]||60,+process.argv[4]||10);
