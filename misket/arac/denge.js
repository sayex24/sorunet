/* Zorluk ölçer: node arac/denge.js [deneme]. Oyuncu: birkaç açı düşünen, eli titreyen biri. */
const M=require('../mantik.js'),N=+process.argv[2]||80,H=640;
function sec(S,x,y,tip,fikir,titre,yon){let e=null;
 for(let i=0;i<fikir;i++){const h=S.m[Math.floor(Math.random()*S.m.length)],a=Math.atan2(h.y-y,h.x-x)+(Math.random()-.5)*.16,k=.45+Math.random()*.55,r=M.dene(S,x,y,a,M.hizi(k),tip);const p=r.c.length+Math.random()*.4;if(!e||p>e.p)e={p,a,k}}
 return[e.a+(Math.random()+Math.random()-1)*titre,M.hizi(Math.min(1,Math.max(.1,e.k+(Math.random()-.5)*titre*2)))]}
for(const[ad,fk,ti]of[['yeni',2,.07],['orta',5,.035],['usta',12,.015]]){
 console.log('--',ad);
 for(let n=0;n<12;n++){let w=0,c=0;const g=M.GUC0(),L=['bol','pat','mik'];for(let i=0;i<n;i++)g[L[i%3]]++;
  for(let t=0;t<N;t++){let S=M.kur(n,g,H,Math.random()*1e9|0),s=S.s,b=[0,0],q=L.flatMap(k=>Array(s.usta?Math.min(1,g[k]):g[k]).fill(k)),atis=s.usta?99:s.atis+g.atis,al=0;
   if(s.usta){let i=0;const uq=i=>M.USTA(0).sira[i>>1]||'duz';for(;i<60&&b[0]<7&&b[1]<7&&S.m.length;i++){const u=i%2,x=200,y=u?56:H-64,[a,v]=u?sec(S,x,y,uq(i),M.USTA(s.tur).fikir,M.USTA(s.tur).titre):sec(S,x,y,q[0]||'duz',fk,ti);const r=M.dene(S,x,y,a,v,u?uq(i):q.shift()||'duz');S=r.S;b[u]+=r.c.length}w+=b[0]>=7;c+=i}
   else{while(atis-->0&&al<s.al){const tip=q.shift()||'duz',[a,v]=sec(S,200,H-64,tip,fk,ti),r=M.dene(S,200,H-64,a,v,tip);S=r.S;al+=r.c.length;atis+=r.c.filter(o=>o.t=='alt').length}w+=al>=s.al;c+=al}}
  console.log(n+1,M.sokak(n).ad,'%'+Math.round(w/N*100),(c/N).toFixed(1))}}
// özel misketler tek atışta ne çıkarıyor
for(const tip of['duz','bol','pat','mik']){let c=0;for(let t=0;t<200;t++){const S=M.kur(t%5,M.GUC0(),H,t);const[a,v]=sec(S,200,H-64,tip,5,.035);c+=M.dene(S,200,H-64,a,v,tip).c.length}console.log(tip,(c/200).toFixed(2))}
