/* Oyun kuralları ve bölüm üretici. Çizimden bağımsızdır; arac/denge.js de bunu kullanır.
   Durum: g[hücre] = yolcu no, -1 boş, -2 engel. col[no] = renk. w[] = duraktaki yerler (yolcu no ya da -1). */
const Mantik=(()=>{
const SEAT=3,CAP=5,MAXCAP=8;
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const near=(s,i)=>{const x=i%s.C,r=[];if(i>=s.C)r.push(i-s.C);if(x>0)r.push(i-1);if(x<s.C-1)r.push(i+1);if(i+s.C<s.g.length)r.push(i+s.C);return r};
/* çıkışa (en üst sıra) giden en kısa yol; yoksa null */
function path(s,i){const from={[i]:-1},q=[i];while(q.length){const a=q.shift();if(a<s.C){const p=[];for(let k=a;k!==-1;k=from[k])p.unshift(k);return p}for(const b of near(s,a))if(!(b in from)&&s.g[b]===-1){from[b]=a;q.push(b)}}return null}
/* çıkışa ulaşabilen bütün yolcu hücreleri, tek taramada */
function open(s){const seen=new Set,q=[],out=[];const add=i=>{if(seen.has(i)||s.g[i]===-2)return;seen.add(i);s.g[i]===-1?q.push(i):out.push(i)};for(let i=0;i<s.C;i++)add(i);while(q.length)near(s,q.pop()).forEach(add);return out}
const params=n=>{const hard=n>=10&&n%5===0,m=n<2?3:n<3?5:Math.min(16,6+Math.floor(n*.75)+(hard?1:0));return{hard,m,k:n<2?2:n<3?4:Math.min(8,5+Math.floor((n-3)/2)),C:n<8?5:7,walls:n<4?0:Math.min(6,2+Math.floor(n/8)),hid:n<6?0:Math.min(.5,.22+n*.007),D:n<2?1:n<3?3:5}};
function peel(s,R){const t={C:s.C,g:[...s.g]},o=[];for(;;){const a=open(t);if(!a.length)break;const i=a[R()*a.length|0],e=(s.es||{})[t.g[i]];o.push(i);t.g[i]=-1;if(e!=null){const j=t.g.indexOf(e);o.push(j);t.g[j]=-1}}return o}
/* Yeni zorluklar: ilk bölümünde tek başına gelir, sonra karışır. kap: örtülü dolmuş, es: iki arkadaş, ag: pazar arabası (durakta 2 yer), ac: aceleci (hamle sayar), yag: yağmur (durakta 4 yer) */
const YENI={12:'kap',22:'es',32:'ag',42:'ac',52:'yag'};
const patron=n=>n>=60&&n%20===0;
function ozel(n){const f={};if(YENI[n]){f[YENI[n]]=1;return f}const R=rng(n*613+5),L=[];for(const b in YENI)if(+b<n){const k=YENI[b];if(patron(n)||n-b<5)f[k]=1;else L.push(k)}let say=Object.keys(f).length;for(let j=L.length-1;j>0;j--){const q=R()*(j+1)|0;[L[j],L[q]]=[L[q],L[j]]}for(const k of L)if(!say||(say<3&&R()<.5)){f[k]=1;say++}return f}
/* örtü ayrı rastgelelik kullanır, yolcu dizilişini değiştirmez */
function ortulu(n,seed,m){const R=rng(seed*733+n*17),o=Math.min(.45,.25+(n-12)*.005)+(n%5===0?.1:0);return Array.from({length:m},(_,j)=>j&&(R()<o||(n===12&&j===1))?1:0)}
function make(n,seed){const P=params(n),F=ozel(n),pat=patron(n);if(F.yag)P.D=Math.min(P.D,4);for(let tr=0;tr<60;tr++){const R=rng(seed*1009+tr*7+n*31),N=P.m*SEAT,rows=Math.ceil((N+P.walls)/P.C),g=Array(P.C*rows).fill(-1);
  const wall=new Set;while(wall.size<P.walls)wall.add(P.C+(R()*(P.C*(rows-1))|0));wall.forEach(i=>g[i]=-2);
  let id=0;for(let i=0;i<g.length&&id<N;i++)if(g[i]===-1)g[i]=id++;if(id<N)continue;
  const s={n,C:P.C,g,col:Array(N).fill(0),hid:Array(N).fill(0),bus:[],bi:0,seat:0,w:Array(CAP-(F.yag?1:0)).fill(-1),hard:P.hard,patron:pat?1:0,yag:F.yag||0,es:{},ag:{},ac:{}};
  if(F.es){let k=pat?3:2+(R()*2|0);for(let d=0;d<200&&k;d++){const i=R()*g.length|0;if(i%P.C===P.C-1||i+1>=g.length)continue;const a=g[i],b=g[i+1];if(a<0||b<0||a in s.es||b in s.es)continue;s.es[a]=b;s.es[b]=a;k--}}
  if(F.ag){let k=pat?4:3+(R()*2|0);for(let d=0;d<200&&k;d++){const a=R()*N|0;if(a in s.es||a in s.ag)continue;s.ag[a]=1;k--}}
  const ord=peel(s,R);if(ord.length<N)continue;
  let last=-1;for(let j=0;j<P.m;j++){let c;do c=j<P.k?j:R()*P.k|0;while(c===last&&P.k>1);s.bus.push(c);last=c}for(let j=P.m-1;j>0;j--){const q=R()*(j+1)|0;[s.bus[j],s.bus[q]]=[s.bus[q],s.bus[j]]}
  /* renkleri, en çok D kişinin bekleyeceği gizli bir çözüme göre dağıt */
  const need=s.bus.map(()=>SEAT),erken=s.bus.map(()=>0);let cur=0,wait=0;for(const i of ord){while(cur<P.m&&!need[cur]){cur++;if(cur<P.m)wait-=erken[cur]}let j=cur;const yer=s.ag[s.g[i]]?2:1;if(wait+yer<=P.D&&R()<(n<3?.62:.78)){const f=[];for(let k=cur+1;k<Math.min(P.m,cur+5);k++)if(need[k])f.push(k);if(f.length){j=f[R()*f.length|0];wait+=yer;erken[j]+=yer}}need[j]--;s.col[s.g[i]]=s.bus[j]}
  s.col.forEach((_,i)=>{if(R()<P.hid&&!(i in s.es)&&!(i in s.ag))s.hid[i]=1});reveal(s);s.sol=ord;s.kap=F.kap?ortulu(n,seed,s.bus.length):null;
  /* çözümü oyna; aceleciler çözümdeki bekleme süresinden 2 hamle fazla süre alır */
  const t=clone(s),ilk={},son={};let h=0;const oldu=ord.every(i=>{if(t.g[i]<0)return true;for(const k of open(t)){const q=t.g[k];if(!(q in ilk))ilk[q]=h}const ev=oyna(t,i);if(!ev)return false;for(const e of ev)if('b'in e)son[e.id]=h;h++;return true});if(!oldu||!won(t))continue;
  if(F.ac){const A=[];for(let q=0;q<N;q++){const d=son[q]-ilk[q];if(d>=2&&d<=8&&!(q in s.es)&&!(q in s.ag))A.push([q,Math.max(5,d+2)])}if(!A.length)continue;for(let k=pat?3:1+(R()*2|0);k&&A.length;k--){const [q,d]=A.splice(R()*A.length|0,1)[0];s.ac[q]=d;s.hid[q]=0}const u=clone(s);if(!coz(u))continue}
  return s}
 return null}
/* n. bölüm. Tablodan sonrası son 100 bölümün aynalanmış ve renkleri değişmiş hali: zorluk düşmez, görüntü değişir */
function level(n,T){const L=T.length;if(n<=L)return make(n,T[n-1]);const b=L-99+(n-L-1)%100,s=make(b,T[b-1]),R=rng(n*97),k=[0,1,2,3,4,5,6,7];for(let j=7;j>0;j--){const q=R()*(j+1)|0;[k[j],k[q]]=[k[q],k[j]]}const ay=((n-L-1)/100|0)%2?i=>i:i=>i-i%s.C+s.C-1-i%s.C;s.n=n;s.g=s.g.map((_,i)=>s.g[ay(i)]);s.sol=s.sol.map(ay);s.col=s.col.map(x=>k[x]);s.bus=s.bus.map(x=>k[x]);return s}
const clone=s=>JSON.parse(JSON.stringify(s));
const reveal=s=>{if(s.hid.includes(1))for(const i of open(s))s.hid[s.g[i]]=0};
const won=s=>s.bi>=s.bus.length;
/* s.sol çözümünü oynar; arkadaşı zaten gidenler atlanır */
const coz=s=>s.sol.every(i=>s.g[i]<0||oyna(s,i)&&lost(s)!==2)&&won(s);
/* Dolan dolmuş, yenisi yanaşıp ilerle() çağrılana kadar öndedir; o arada dokunulan herkes durağa gider. oyna(): dokunur ve yenisini bekler (üretici, robotlar) */
const uyar=(s,id)=>s.seat<SEAT&&s.col[id]===s.bus[s.bi],bekliyor=s=>s.seat>=SEAT;
const bos=s=>s.w.filter(q=>q===-1).length,var_=(s,k)=>s[k]||(s[k]={});
/* dokunulabilir mi: rengi uyar ya da durakta yeterli yer vardır */
function can(s,i){const id=s.g[i];return var_(s,'es')[id]!=null?!!ikisi(clone(s),i):uyar(s,id)||bos(s)>=(var_(s,'ag')[id]?2:1)}
function biri(s,i,ev){const id=s.g[i],p=path(s,i);if(!p||won(s))return false;if(uyar(s,id)){s.g[i]=-1;board(s,ev,id,p);return true}const ag=s.ag[id];if(bos(s)<(ag?2:1))return false;s.g[i]=-1;const k=s.w.indexOf(-1);s.w[k]=id;ev.push({id,p,k});/* arabanın yeri: -(yolcu no)-10 */if(ag)s.w[s.w.indexOf(-1)]=-id-10;return true}
function ikisi(s,i){const ev=[],e=s.es[s.g[i]];return biri(s,i,ev)&&biri(s,s.g.indexOf(e),ev)?ev:null}
/* yolcuya dokunma. Olaylar: {id,p:yol,b,seat} dolmuşa, {id,p,k} durağa. Olmazsa null */
function tap(s,i){const id=s.g[i];if(id<0||!path(s,i))return null;let ev=[];const es=var_(s,'es'),ac=var_(s,'ac');var_(s,'ag');const A=Object.keys(ac),o=A.length?open(s).map(k=>s.g[k]):0,say=A.filter(q=>o.includes(+q)||s.w.includes(+q));
 if(es[id]!=null){const t=clone(s);ev=ikisi(t,i);if(!ev)return null;Object.assign(s,t)}else if(!biri(s,i,ev))return null;
 for(const q of say)if(q in s.ac)s.ac[q]--;reveal(s);return ev}
function board(s,ev,id,p){delete s.ac[id];ev.push({id,p,b:s.bi,seat:s.seat});s.seat++}
function gec(s,ev){s.bi++;s.seat=0;for(let k=0;k<s.w.length;k++)if(!won(s)&&s.w[k]>=0&&s.col[s.w[k]]===s.bus[s.bi]){const q=s.w[k],r=s.w.indexOf(-q-10);s.w[k]=-1;if(r>=0)s.w[r]=-1;const b=s.bi;board(s,ev,q,null);if(s.bi!==b||bekliyor(s))break}}
/* yeni dolmuş yanaştı: duraktakiler biner */
const ilerle=s=>{const ev=[];if(bekliyor(s))gec(s,ev);reveal(s);return ev};
const oyna=(s,i)=>{const ev=tap(s,i);return ev&&ev.concat(ilerle(s),ilerle(s),ilerle(s))};
/* 0 sürüyor, 1 durak doldu, 2 aceleci yolcunun süresi bitti */
const lost=s=>won(s)?0:Object.values(var_(s,'ac')).some(q=>q<=0)?2:bekliyor(s)?0:open(s).some(i=>can(s,i))?0:1;
/* kalan yolcuların renklerini, dolmuş sırasına uyan bir çıkış düzenine göre yeniden dağıtır: sonrası hep çözülebilir */
function shuffle(s,R=Math.random){const cnt={};s.w.forEach(q=>{if(q>=0)cnt[s.col[q]]=(cnt[s.col[q]]||0)+1});const st=[];for(let j=s.bi;j<s.bus.length;j++)for(let k=j===s.bi?s.seat:0;k<SEAT;k++){const c=s.bus[j];if(cnt[c])cnt[c]--;else st.push(c)}const o=peel(s,R);o.forEach((i,k)=>{s.col[s.g[i]]=st[k]});s.ac={};reveal(s)}
return{SEAT,CAP,MAXCAP,rng,near,path,open,params,make,level,clone,tap,can,coz,bekliyor,ilerle,oyna,lost,won,shuffle,YENI,ozel,patron}
})();
if(typeof module!=='undefined')module.exports=Mantik;
