/* 101 okey: taşlar, per bulma, açma, işleme, puan ve botlar.
Taş 0-105: 0-103 renk=(t/13|0)%4 sayı=t%13+1 (her taştan iki tane), 104-105 sahte okey. Renk 0 kırmızı 1 siyah 2 mavi 3 sarı.
Sıra 0 (ben) > 1 sağ > 2 karşı > 3 sol. Herkes solundakinin attığını alabilir. */
const Okey=(()=>{
const R=t=>t>103?-1:(t/13|0)%4,N=t=>t>103?0:t%13+1;
function yeni(basla,r=Math.random){const T=[...Array(106).keys()];for(let i=105;i>0;i--){const j=r()*(i+1)|0;[T[i],T[j]]=[T[j],T[i]]}
 let g=T.findIndex(t=>t<104);const gos=T.splice(g,1)[0],ok={c:R(gos),n:N(gos)%13+1},el=[0,1,2,3].map(o=>T.splice(0,o==basla?22:21));
 return{gos,ok,el,deste:T,at:[[],[],[],[]],mas:[],ac:['','','',''],acV:0,sira:basla,/* cek: taş çekilecek, oyna: açılır/işlenir/atılır */faz:'oyna',yan:null,yeniAc:-1,ceza:[0,0,0,0],bit:null,kat:0}}
/* okey joker, sahte okey ise okeyin asıl taşı */
const bak=(s,t)=>t>103?{c:s.ok.c,n:s.ok.n,j:0}:R(t)==s.ok.c&&N(t)==s.ok.n?{c:-1,n:0,j:1}:{c:R(t),n:N(t),j:0},
deger=(s,t)=>{const b=bak(s,t);return b.j?101:b.n};
/* taşlar geçerli bir per mi? {t:'grup'|'seri',k sıralı taşlar,b ilk sayı,c renk,v toplam} */
function per(s,L){const n=L.length;if(n<3)return null;const B=L.map(t=>({t,...bak(s,t)})),J=B.filter(x=>x.j),K=B.filter(x=>!x.j);if(!K.length)return null;let en=null;
 if(n<=4&&K.every(x=>x.n==K[0].n)&&new Set(K.map(x=>x.c)).size==K.length)en={t:'grup',k:[...K,...J].map(x=>x.t),b:K[0].n,c:-1,v:K[0].n*n};
 if(n<=13&&K.every(x=>x.c==K[0].c)&&new Set(K.map(x=>x.n)).size==K.length){/* okeyler konduğu yerde doğruysa yerinde kalsın */const i=B.findIndex(x=>!x.j),b=B[i].n-i;let k=null,bb=b;if(b>=1&&b+n-1<=13&&B.every((x,q)=>x.j||x.n==b+q))k=L.slice();else{const S=K.slice().sort((a,b)=>a.n-b.n),lo=S[0].n,hi=S[S.length-1].n;if(hi-lo<n){bb=Math.min(lo,14-n);if(bb>=1&&bb<=lo&&bb+n-1>=hi){const m=new Map(S.map(x=>[x.n,x.t])),q=J.map(x=>x.t);k=[];for(let z=bb;z<bb+n;z++)k.push(m.has(z)?m.get(z):q.pop())}}}
  if(k){const v=n*bb+n*(n-1)/2;if(!en||v>en.v)en={t:'seri',k,b:bb,c:K[0].c,v}}}return en}
const cift=(s,L)=>{if(L.length!=2)return null;const[a,b]=L.map(t=>bak(s,t));return a.j||b.j||(a.c==b.c&&a.n==b.n)?{t:'cift',k:L.slice(),v:0}:null};
/* taş masadaki pere işlenir mi: 'bas' | 'son' | null */
function isler(s,p,t){if(p.t=='cift')return null;const b=bak(s,t),n=p.k.length;if(p.t=='grup'){if(n>3)return null;return b.j||(b.n==p.b&&!p.k.some(x=>{const q=bak(s,x);return!q.j&&q.c==b.c}))?'son':null}
 if(b.j)return p.b+n<=13?'son':p.b>1?'bas':null;if(b.c!=p.c)return null;return b.n==p.b+n?'son':b.n==p.b-1?'bas':null}
const islek=(s,t)=>!bak(s,t).j&&s.mas.some(p=>isler(s,p,t));
function isle(s,p,t,yer){const y=yer&&isler(s,p,t)?yer:isler(s,p,t);if(y=='bas'){p.k.unshift(t);p.b--}else p.k.push(t)}
/* elden en yüksek toplamlı perleri bul. ağırlık: puan, eşitse çok taş */
function coz(s,L){const C=Array.from({length:52},()=>[]),J=[];for(const t of L){const b=bak(s,t);if(b.j)J.push(t);else C[b.c*13+b.n-1].push(t)}const n=C.map(x=>x.length),H=new Map();
 function git(i,j){while(i<52&&!n[i])i++;if(i==52)return{v:0,p:null};const a=n.slice(i).join('')+j+'/'+i;const h=H.get(a);if(h)return h;let en;{n[i]--;const x=git(i,j);n[i]++;en={v:x.v,p:x.p}}
  const c=i/13|0,m=i%13+1,dene=(v,al,jk)=>{for(const q of al)n[q]--;const x=git(i,j-jk);for(const q of al)n[q]++;const t=v+(al.length+jk)*.01+x.v;if(t>en.v+1e-9)en={v:t,p:[al,jk,x.p]}};
  /* seri: i en küçük gerçek taş; başa okey yalnız 13'e dayanınca */
  for(let bas=0;bas<=Math.min(j,m-1);bas++){(function uz(z,al,jk){const ln=z-(m-bas);if(ln>=3&&ln<=5&&(!bas||z==14))dene(ln*(m-bas)+ln*(ln-1)/2,al,jk);if(z>13||ln==5)return;const q=c*13+z-1;if(n[q]>(al.includes(q)?1:0))uz(z+1,[...al,q],jk);if(jk<j)uz(z+1,al,jk+1)})(m+1,[i],bas)}
  /* grup */const D=[];for(let r=c+1;r<4;r++)if(n[r*13+m-1])D.push(r*13+m-1);for(let k=0;k<1<<D.length;k++){const al=[i,...D.filter((_,q)=>k>>q&1)];for(let jk=0;jk<=j;jk++){const l=al.length+jk;if(l==3||l==4)dene(l*m,al,jk)}}
  H.set(a,en);return en}
 const x=git(0,J.length),P=[];let v=0;const kul=C.map(x=>x.slice()),jj=J.slice();for(let p=x.p;p;p=p[2]){const L_=p[0].map(q=>kul[q].pop());for(let k=0;k<p[1];k++)L_.push(jj.pop());const q=per(s,L_);P.push(q);v+=q.v}const S=new Set(P.flatMap(p=>p.k));return{v,per:P,kal:L.filter(t=>!S.has(t))}}
function ciftler(s,L){const M=new Map(),J=[],P=[];for(const t of L){const b=bak(s,t);if(b.j){J.push(t);continue}const a=b.c*13+b.n;if(M.has(a)){P.push([M.get(a),t]);M.delete(a)}else M.set(a,t)}const T=[...M.values()].sort((a,b)=>bak(s,b).n-bak(s,a).n);while(J.length&&T.length)P.push([T.shift(),J.pop()]);if(J.length==2)P.push(J.splice(0));return{per:P.map(k=>({t:'cift',k,v:0})),kal:[...T,...J]}}
/* ---- hamleler ---- her biri hata metni ya da '' döndürür */
const gerek=s=>s.kat&&s.acV?s.acV+1:101,onceki=o=>(o+3)%4,sonraki=o=>(o+1)%4,
cikar=(s,o,L)=>{s.el[o]=s.el[o].filter(t=>!L.includes(t))};
function cek(s,o){if(s.sira!=o||s.faz!='cek')return'sira';if(!s.deste.length){bitir(s,-1);return'bitti'}const t=s.deste.pop();s.el[o].push(t);s.faz='oyna';return''}
function yanAl(s,o){const y=s.at[onceki(o)];if(s.sira!=o||s.faz!='cek'||!y.length)return'sira';const t=y.pop();s.el[o].push(t);s.yan=t;s.faz='oyna';return''}
/* soldan alınan taş kullanılmadıysa geri verilir */
function geriVer(s,o){if(s.yan==null||s.sira!=o)return'sira';cikar(s,o,[s.yan]);s.at[onceki(o)].push(s.yan);s.yan=null;s.faz='cek';return''}
/* P: per dizileri; tur 's' seri/grup ya da 'c' çift */
function ac(s,o,P,tur){if(s.sira!=o||s.faz!='oyna')return'sira';const L=P.flat();if(!L.length||new Set(L).size!=L.length||L.some(t=>!s.el[o].includes(t)))return'per';if(L.length>=s.el[o].length)return'atilacak';const Q=P.map(x=>tur=='c'?cift(s,x):per(s,x));if(Q.some(x=>!x))return'per';
 if(!s.ac[o]){if(tur=='c'){if(Q.length<5)return'az5'}else{const v=Q.reduce((a,x)=>a+x.v,0);if(v<gerek(s))return'az';s.acV=Math.max(s.acV,v)}if(s.yan!=null&&!L.includes(s.yan))return'yan';s.ac[o]=tur;s.yeniAc=o}else if(s.ac[o]!=tur)return tur=='c'?'cifty':'seriy';
 for(const x of Q)s.mas.push({...x,o});cikar(s,o,L);if(L.includes(s.yan))s.yan=null;return''}
function isleT(s,o,i,t,yer){if(s.sira!=o||s.faz!='oyna')return'sira';if(!s.ac[o])return'acm';if(!s.el[o].includes(t))return'per';const p=s.mas[i];if(!p||!isler(s,p,t))return'islemez';if(s.el[o].length<2)return'atilacak';isle(s,p,t,yer);cikar(s,o,[t]);if(t==s.yan)s.yan=null;return''}
/* taş at: ceza varsa {ceza:'islek'|'okey'} */
function at(s,o,t){if(s.sira!=o||s.faz!='oyna'||!s.el[o].includes(t))return{h:'sira'};if(s.yan!=null)return{h:'yan'};const b=bak(s,t),son=s.el[o].length==1;let c='';if(!son){if(b.j)c='okey';else if(islek(s,t))c='islek'}cikar(s,o,[t]);s.at[o].push(t);if(c)s.ceza[o]+=101;if(son)bitir(s,o,b.j);else{s.sira=sonraki(o);s.faz='cek';if(s.yeniAc==o)s.yeniAc=-1;/* dördü de çift açtıysa el iptal */if(s.ac.every(x=>x=='c'))bitir(s,-2)}return{h:'',ceza:c}}
/* el sonu: bitiren -101, açmayan 202, açan elindeki toplam; okeyle, elden ya da çiftten bitince iki kat; çift açanın kalanı iki kat */
function bitir(s,k,okeyle){let c=1;const ned=[];if(k>=0){if(okeyle){c*=2;ned.push('okey')}if(s.yeniAc==k){c*=2;ned.push('elden')}if(s.ac[k]=='c'){c*=2;ned.push('cift')}}s.faz='bitti';s.bit={k,kat:c,ned,p:k==-2?[0,0,0,0]:s.el.map((L,o)=>o==k?-101*c:s.ac[o]?L.reduce((a,t)=>a+deger(s,t),0)*(s.ac[o]=='c'?2:1)*c:202*c),ceza:s.ceza.slice()}}
/* ---- bot ---- sv 1-3. Yalnız kendi elini, masayı ve atılanları bilir */
function yakin(s,L){let v=0;const B=L.map(t=>bak(s,t));for(let i=0;i<B.length;i++){const a=B[i];if(a.j){v+=26;continue}for(let k=i+1;k<B.length;k++){const b=B[k];if(b.j)continue;if(a.c==b.c){const d=Math.abs(a.n-b.n);if(d==1)v+=3+a.n*.16;else if(d==2)v+=1.6+a.n*.1}else if(a.n==b.n)v+=2.6+a.n*.2}}return v}
const ciftci=(s,o,L)=>{if(s.ac[o])return s.ac[o]=='c';const c=ciftler(s,L).per.length;return c>=5||(c>=4&&coz(s,L).v<72)};
function botCek(s,o,sv,r=Math.random){const y=s.at[onceki(o)],t=y[y.length-1];if(t==null||(sv==1&&r()<.45))return'deste';const L=[...s.el[o],t];if(!s.ac[o]){const c=ciftler(s,L);if(c.per.length>=5&&ciftler(s,s.el[o]).per.length<c.per.length)return'yan';const a=coz(s,L);return a.v>=gerek(s)&&a.per.some(p=>p.k.includes(t))?'yan':'deste'}
 if(s.mas.some(p=>isler(s,p,t))&&s.el[o].length>1)return'yan';if(s.ac[o]=='s'&&coz(s,L).per.some(p=>p.k.includes(t)))return'yan';if(s.ac[o]=='c'&&ciftler(s,L).per.some(p=>p.k.includes(t)))return'yan';return'deste'}
/* elden atılacak taş */
function atSec(s,o,sv,r=Math.random){const L=s.el[o];let en=null;const cf=ciftci(s,o,L),cl=cf?new Set(ciftler(s,L).per.flatMap(p=>p.k)):0;for(const t of L){const b=bak(s,t),K=L.filter(x=>x!=t);let v;if(L.length==1)return t;if(b.j)v=-1e4;else{v=s.ac[o]?deger(s,t)*2+yakin(s,K)*.25:cf?(cl.has(t)?-80:0)+b.n*.2:coz(s,K).v*1.1+yakin(s,K);if(islek(s,t))v-=5e3;v+=r()*(sv==1?34:sv==2?9:2)}if(!en||v>en[0])en=[v,t]}return en[1]}
/* çektikten sonra yapılacaklar: [['ac',perler,tür],['isle',per no,taş],['at',taş]] sırayla tek tek */
function botHamle(s,o,sv,r=Math.random){const L=s.el[o];if(L.length>1){const dene=(P,tur)=>{P=P.map(p=>p.k);/* atacak bir taş kalsın */while(P.flat().length>=L.length){const i=P.findIndex(k=>k.length>3&&tur=='s');if(i<0){P.pop();continue}const k=P[i];const q=per(s,k.slice(0,-1))?k.slice(0,-1):k.slice(1);P[i]=q}return P};
  if(!s.ac[o]){const c=ciftler(s,L),a=coz(s,L);const as=a.v>=gerek(s),cs=c.per.length>=5&&!as;let P=as?dene(a.per,'s'):cs?dene(c.per,'c'):null;if(P&&(as?P.reduce((t,k)=>t+per(s,k).v,0)>=gerek(s):P.length>=5)&&(s.yan==null||P.flat().includes(s.yan)))return['ac',P,as?'s':'c']}
  else{const P=dene(s.ac[o]=='c'?ciftler(s,L).per:coz(s,L).per,s.ac[o]);if(P.length)return['ac',P,s.ac[o]];for(const t of L.slice().sort((a,b)=>deger(s,b)-deger(s,a)))for(let i=0;i<s.mas.length;i++)if(isler(s,s.mas[i],t)&&(!bak(s,t).j||L.length<=2))return['isle',i,t]}}
 if(s.yan!=null)return['geri'];
 return['at',atSec(s,o,sv,r)]}
return{R,N,yeni,bak,deger,per,cift,isler,islek,coz,ciftler,gerek,onceki,sonraki,cek,yanAl,geriVer,ac,isleT,at,bitir,botCek,botHamle,atSec}})();
if(typeof module!='undefined')module.exports=Okey;
