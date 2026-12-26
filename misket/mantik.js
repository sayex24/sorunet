/* Mahalle Misketi: kurallar ve fizik. Ekran bilmez, node'da da çalışır (arac/denge.js). Birim: 400 genişlikte sokak. */
const Mantik=(()=>{
const W=400,DUV=16,SURT=270,TAU=Math.PI*2;
const TIP={cam:{w:1,r:14},bil:{w:2.6,r:15},alt:{w:1,r:13}};
const rastgele=s=>()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* Beş sokak ve usta. al: kazanmak için çıkarılacak, atis: atış hakkı */
const SOKAK=[
 {ad:'Çıkmaz Sokak',n:7,al:3,atis:4,R:112,diz:'ucgen'},
 {ad:'Çeşme Önü',n:8,al:6,atis:4,R:118,diz:'halka',tas:2},
 {ad:'Fırın Arkası',n:9,al:7,atis:4,R:122,diz:'sira',bil:2,su:1},
 {ad:'Okul Yolu',n:10,al:7,atis:4,R:126,diz:'yigin',bil:2,kedi:1},
 {ad:'Pazar Yeri',n:12,al:9,atis:4,R:130,diz:'halka',bil:3,tas:2,su:1},
 {ad:'Kahvenin Önü',n:13,al:7,R:132,diz:'ucgen',bil:2,usta:1}];
const GUC0=()=>({bol:0,pat:0,mik:0,agir:0,atis:0,goz:0,cila:0,altin:0});
const sokak=n=>{const s=SOKAK[n%6],tur=Math.floor(n/6);return{...s,tur,no:n,al:s.usta?7:Math.min(s.n-1,s.al+Math.min(1,tur))}};
function yerlesim(diz,n,C,R,rnd){
 const p=[],a=30;
 if(diz=='ucgen'){for(let s=0;p.length<n;s++)for(let i=0;i<=s&&p.length<n;i++)p.push([(i-s/2)*a*1.12,(1.6-s)*a])}
 else if(diz=='sira'){const k=Math.ceil(n/2);for(let i=0;i<n;i++){const s=i<k?0:1,m=s?n-k:k;p.push([((i-s*k)-(m-1)/2)*(a+8),s?-26:22])}}
 else if(diz=='halka'){const ic=n>9?4:1;for(let i=0;i<ic;i++)p.push(ic==1?[0,0]:[Math.cos(i/ic*TAU+.6)*24,Math.sin(i/ic*TAU+.6)*24]);for(let i=0;i<n-ic;i++){const t=i/(n-ic)*TAU+.3;p.push([Math.cos(t)*R*.62,Math.sin(t)*R*.62])}}
 else for(let d=0;p.length<n&&d<4000;d++){const t=rnd()*TAU,u=Math.sqrt(rnd())*R*.72,q=[Math.cos(t)*u,Math.sin(t)*u];if(p.every(o=>Math.hypot(o[0]-q[0],o[1]-q[1])>32))p.push(q)}
 return p.map(([x,y])=>({x:C.x+x+(rnd()-.5)*2.4,y:C.y+y+(rnd()-.5)*2.4}))}
let kimlik=0;
function kur(n,guc,H,tohum){
 const s=sokak(n),rnd=rastgele(tohum),R=Math.min(150,s.R+s.tur*6),C={x:200,y:Math.round(H*(s.usta?.45:.4))};
 const yer=yerlesim(s.diz,s.n,C,R,rnd),S={H,C,R,m:[],tas:[],su:[],kedi:null,t:0,s,guc};
 const tur=yer.map(()=>'cam'),sec=()=>{let i;do i=Math.floor(rnd()*tur.length);while(tur[i]!='cam');return i};
 for(let i=0;i<Math.min(yer.length-4,(s.bil||0)+s.tur);i++)tur[sec()]='bil';
 if(!s.usta)for(let i=0;i<Math.min(3,(n>0?1:0)+guc.altin);i++)tur[sec()]='alt';
 yer.forEach((p,i)=>S.m.push({...p,vx:0,vy:0,t:tur[i],r:TIP[tur[i]].r,w:TIP[tur[i]].w,renk:Math.floor(rnd()*6),id:++kimlik}));
 for(let i=0;i<(s.tas||0);i++){const y=i%2?1:-1;S.tas.push({x:200+y*(R*.62+rnd()*16),y:C.y+R+26+rnd()*20,r:15})}
 if(s.su)S.su.push({x:200+(rnd()<.5?-1:1)*(50+rnd()*40),y:C.y+R*.75,r:40});
 if(s.kedi)S.kedi={x:60,y:C.y+R+44,v:58,r:20};
 return S}
/* atıcı misket */
const atici=(S,tip,x,y)=>({x,y,vx:0,vy:0,r:17,w:1.25*(1+.35*S.guc.agir),t:'at',tip,at:1,id:++kimlik,yas:0});
const kopya=S=>({...S,m:S.m.map(o=>({...o})),kedi:S.kedi&&{...S.kedi}});
function bol(S,o,ses){
 if(o.bitti)return;o.bitti=1;const a=Math.atan2(o.vy,o.vx),v=Math.hypot(o.vx,o.vy)*1.02;
 [-.36,0,.36].forEach((d,i)=>{const q=i==1?o:{...o,id:++kimlik};q.r=13;q.w=o.w0*.8;q.x=o.x0+Math.cos(a+d*2.2)*(i==1?0:20);q.y=o.y0+Math.sin(a+d*2.2)*(i==1?0:20);q.vx=Math.cos(a+d)*v;q.vy=Math.sin(a+d)*v;if(i!=1)S.m.push(q)});
 ses&&ses('bol',o)}
function pat(S,o,ses){
 if(o.bitti)return;o.bitti=1;const E=118;
 for(const q of S.m)if(q!==o){const dx=q.x-o.x,dy=q.y-o.y,d=Math.hypot(dx,dy)||1;if(d<E){const k=530*(1-d/E*.62)/Math.sqrt(q.w);q.vx+=dx/d*k;q.vy+=dy/d*k}}
 o.sil=1;ses&&ses('pat',o)}
/* oyuncu yuvarlanırken dokununca */
const tetik=(S,ses)=>{for(const o of S.m.slice())if(o.at&&!o.bitti&&Math.hypot(o.vx,o.vy)>5){if(o.tip=='bol'){o.w0=o.w;o.x0=o.x;o.y0=o.y;bol(S,o,ses);return 1}if(o.tip=='pat'){pat(S,o,ses);temiz(S);return 1}}return 0};
const temiz=S=>{if(S.m.some(o=>o.sil))S.m=S.m.filter(o=>!o.sil)};
const sabitCarp=(o,s,ses)=>{const dx=o.x-s.x,dy=o.y-s.y,d=Math.hypot(dx,dy)||1,k=o.r+s.r-d;if(k<=0)return;const nx=dx/d,ny=dy/d,v=o.vx*nx+o.vy*ny;o.x+=nx*k;o.y+=ny*k;if(v<0){o.vx-=1.75*v*nx;o.vy-=1.75*v*ny;ses&&ses('duvar',o,-v)}};
function adim(S,h,ses){
 S.t+=h;const L=S.m;let hareket=false;
 if(S.kedi){const k=S.kedi;k.x+=k.v*h;if(k.x<58&&k.v<0||k.x>W-58&&k.v>0)k.v=-k.v}
 for(let i=0;i<L.length;i++){const o=L[i];
  if(o.at){o.yas+=h;if(o.tip=='mik'&&!o.sonuk&&o.yas<2.6&&(o.vx||o.vy))for(const q of L)if(!q.at){const dx=o.x-q.x,dy=o.y-q.y,d=Math.hypot(dx,dy);if(d<105&&d>q.r+o.r){const k=1950*(1-d/130)*h/Math.sqrt(q.w);q.vx+=dx/d*k;q.vy+=dy/d*k}}}
  let v=Math.hypot(o.vx,o.vy);if(!v)continue;
  let f=(o.at?SURT*(1-.22*Math.min(3,S.guc.cila)):560);for(const s of S.su)if(Math.hypot(o.x-s.x,(o.y-s.y)*1.5)<s.r)f*=4.5;
  const y=Math.max(0,v-f*h);if(!y){o.vx=o.vy=0;continue}
  o.vx*=y/v;o.vy*=y/v;o.x+=o.vx*h;o.y+=o.vy*h;hareket=true;
  if(!o.at&&Math.hypot(o.x-S.C.x,o.y-S.C.y)>S.R+3){o.sil=1;ses&&ses('cikti',o);continue}
  const l=DUV+o.r,r=W-l,u=DUV+o.r,b=S.H-o.r-6;
  if(o.x<l&&o.vx<0||o.x>r&&o.vx>0){ses&&ses('duvar',o,Math.abs(o.vx));o.vx*=-.78;o.x=o.x<l?l:r}
  if(o.y<u&&o.vy<0||o.y>b&&o.vy>0){ses&&ses('duvar',o,Math.abs(o.vy));o.vy*=-.78;o.y=o.y<u?u:b}
  for(const s of S.tas)sabitCarp(o,s,ses);if(S.kedi)sabitCarp(o,S.kedi,(a,b,c)=>ses&&ses('kedi',b,c))}
 temiz(S);const M=S.m,N=M.length;let is=null;
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const a=M[i],b=M[j];if(!a.vx&&!a.vy&&!b.vx&&!b.vy)continue;
  const dx=b.x-a.x,dy=b.y-a.y,rr=a.r+b.r,d2=dx*dx+dy*dy;if(d2>=rr*rr)continue;
  const d=Math.sqrt(d2)||1,nx=dx/d,ny=dy/d,k=rr-d,T=a.w+b.w;a.x-=nx*k*b.w/T;a.y-=ny*k*b.w/T;b.x+=nx*k*a.w/T;b.y+=ny*k*a.w/T;
  const v=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(v<=0)continue;
  const A=a.at&&!b.at?a:b.at&&!a.at?b:null,mik=A&&A.tip=='mik'&&A.yas<2.6;
  if(A&&!A.bitti&&(A.tip=='bol'||A.tip=='pat')){A.w0=A.w;A.x0=A.x;A.y0=A.y;is=A;if(A.tip=='bol')bol(S,A,ses);else pat(S,A,ses);if(A.tip=='bol')break;continue}
  const q=v*(mik?1.05:1.72)/T;a.vx-=q*b.w*nx;a.vy-=q*b.w*ny;b.vx+=q*a.w*nx;b.vy+=q*a.w*ny;ses&&ses('carp',a,v,b)}
 temiz(S);return hareket}
/* bir atışı sonuna kadar dene; çıkanların listesi */
function dene(S0,x,y,aci,hiz,tip){
 const S=kopya(S0),o=atici(S,tip,x,y);o.vx=Math.cos(aci)*hiz;o.vy=Math.sin(aci)*hiz;S.m.push(o);const c=[];
 for(let i=0;i<1500&&adim(S,1/200,(a,m)=>{if(a=='cikti')c.push(m)});i++);
 S.m=S.m.filter(q=>!q.at);return{S,c}}
/* Usta: kaç atış düşünür, eli ne kadar titrer, hangi sırayla hangi misketi atar. Oyuncu da ona karşı her özel misketten bir tane atar. */
const USTA=t=>({fikir:9+t*5,titre:Math.max(.012,.03-t*.006),sira:['duz','bol','pat','bol']});
const hizi=k=>260+k*640;
return{USTA,W,DUV,SOKAK,TIP,GUC0,sokak,kur,atici,adim,tetik,dene,kopya,hizi,rastgele}})();
if(typeof module!='undefined')module.exports=Mantik;
