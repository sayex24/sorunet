/* değer katsayılarını kendi kendine oynatarak karşılaştır: node arac/ayar.js "eski=>yeni" ... her deneme ayrı süreç */
const fs=require('fs'),vm=require('vm'),kay=fs.readFileSync(__dirname+'/../mantik.js','utf8'),yuk=k=>{const m={module:{exports:{}},Date};vm.runInNewContext(k,m);return m.module.exports};
const[a,b,N,sa,sb]=[process.argv[2],process.argv[3],+process.argv[4],+process.argv[5]||4,+process.argv[6]||4];let y=kay;for(const d of a.split(';;').filter(Boolean)){const[e,f]=d.split('=>');if(!y.includes(e))throw e;y=y.replace(e,f)}const Y=yuk(y),E=yuk(kay);let k=0,t=+b||1;const r=()=>(t=t*16807%2147483647)/2147483647,z6=()=>1+Math.floor(r()*6);
const P=[(s,o,z)=>sa==4?en(Y,s,o,z):Y.bot(s,o,z,sa,r),(s,o,z)=>sb==4?en(E,s,o,z):E.bot(s,o,z,sb,r)],en=(T,s,o,z)=>{let B=null,v=-1e9;for(const x of T.oynayis(s,o,z)){const d=T.deger(x.s,o);if(d>v){v=d;B=x}}return B.yol};
for(let i=0;i<N;i++){let s=E.yeni(),o=i&1;while(E.bitti(s)<0){const c=z6(),d=z6();for(const h of P[o](s,o,c==d?[c,c,c,c]:[c,d]))E.uygula(s,o,h[0],h[1]);o=1-o}k+=E.bitti(s)==0}
console.log((100*k/N).toFixed(1)+'%',a.slice(0,90))
