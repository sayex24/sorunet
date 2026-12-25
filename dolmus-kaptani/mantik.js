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
function peel(s,R){const t={C:s.C,g:[...s.g]},o=[];for(;;){const a=open(t);if(!a.length)break;const i=a[R()*a.length|0];o.push(i);t.g[i]=-1}return o}
/* örtülü dolmuşlar: rengi ancak sırası gelince görünür. Ayrı rastgelelik kullanır, yolcu dizilişini değiştirmez */
const KAPBAS=12;
function ortulu(n,seed,m){const R=rng(seed*733+n*17),o=n<KAPBAS?0:Math.min(.45,.25+(n-KAPBAS)*.005)+(n%5===0?.1:0);return Array.from({length:m},(_,j)=>j&&(R()<o||(n===KAPBAS&&j===1))?1:0)}
function make(n,seed){const P=params(n);for(let tr=0;tr<60;tr++){const R=rng(seed*1009+tr*7+n*31),N=P.m*SEAT,rows=Math.ceil((N+P.walls)/P.C),g=Array(P.C*rows).fill(-1);
  const wall=new Set;while(wall.size<P.walls)wall.add(P.C+(R()*(P.C*(rows-1))|0));wall.forEach(i=>g[i]=-2);
  let id=0;for(let i=0;i<g.length&&id<N;i++)if(g[i]===-1)g[i]=id++;if(id<N)continue;
  const s={n,C:P.C,g,col:Array(N).fill(0),hid:Array(N).fill(0),bus:[],bi:0,seat:0,w:Array(CAP).fill(-1),hard:P.hard};
  const ord=peel(s,R);if(ord.length<N)continue;
  let last=-1;for(let j=0;j<P.m;j++){let c;do c=j<P.k?j:R()*P.k|0;while(c===last&&P.k>1);s.bus.push(c);last=c}for(let j=P.m-1;j>0;j--){const q=R()*(j+1)|0;[s.bus[j],s.bus[q]]=[s.bus[q],s.bus[j]]}
  /* renkleri, en çok D kişinin bekleyeceği gizli bir çözüme göre dağıt */
  const need=s.bus.map(()=>SEAT);let cur=0,wait=0;for(const i of ord){while(cur<P.m&&!need[cur]){cur++;if(cur<P.m)wait-=SEAT-need[cur]}let j=cur;if(wait<P.D&&R()<(n<3?.62:.78)){const f=[];for(let k=cur+1;k<Math.min(P.m,cur+5);k++)if(need[k])f.push(k);if(f.length){j=f[R()*f.length|0];wait++}}need[j]--;s.col[s.g[i]]=s.bus[j]}
  s.col.forEach((_,i)=>{if(R()<P.hid)s.hid[i]=1});reveal(s);s.sol=ord;s.kap=ortulu(n,seed,s.bus.length);
  const t=clone(s);if(ord.every(i=>tap(t,i))&&won(t))return s}
 return null}
/* n. bölüm. Tablodan sonrası son 100 bölümün aynalanmış ve renkleri değişmiş hali: zorluk düşmez, görüntü değişir */
function level(n,T){const L=T.length;if(n<=L)return make(n,T[n-1]);const b=L-99+(n-L-1)%100,s=make(b,T[b-1]),R=rng(n*97),k=[0,1,2,3,4,5,6,7];for(let j=7;j>0;j--){const q=R()*(j+1)|0;[k[j],k[q]]=[k[q],k[j]]}const ay=((n-L-1)/100|0)%2?i=>i:i=>i-i%s.C+s.C-1-i%s.C;s.n=n;s.g=s.g.map((_,i)=>s.g[ay(i)]);s.sol=s.sol.map(ay);s.col=s.col.map(x=>k[x]);s.bus=s.bus.map(x=>k[x]);return s}
const clone=s=>JSON.parse(JSON.stringify(s));
const reveal=s=>{if(s.hid.includes(1))for(const i of open(s))s.hid[s.g[i]]=0};
const won=s=>s.bi>=s.bus.length;
/* yolcuya dokunma. Olaylar: {id,p:yol,b,seat} dolmuşa, {id,p,k} durağa. Olmazsa null */
function tap(s,i){const id=s.g[i];if(id<0)return null;const p=path(s,i);if(!p)return null;const ev=[],c=s.col[id];
 if(c===s.bus[s.bi]){s.g[i]=-1;board(s,ev,id,p)}else{const k=s.w.indexOf(-1);if(k<0)return null;s.g[i]=-1;s.w[k]=id;ev.push({id,p,k})}reveal(s);return ev}
function board(s,ev,id,p){ev.push({id,p,b:s.bi,seat:s.seat});if(++s.seat===SEAT){s.bi++;s.seat=0;for(let k=0;k<s.w.length;k++)if(!won(s)&&s.w[k]>=0&&s.col[s.w[k]]===s.bus[s.bi]){const q=s.w[k];s.w[k]=-1;const b=s.bi;board(s,ev,q,null);if(s.bi!==b)break}}}
const lost=s=>!won(s)&&!s.w.includes(-1)&&!open(s).some(i=>s.col[s.g[i]]===s.bus[s.bi]);
/* kalan yolcuların renklerini, dolmuş sırasına uyan bir çıkış düzenine göre yeniden dağıtır: sonrası hep çözülebilir */
function shuffle(s,R=Math.random){const cnt={};s.w.forEach(q=>{if(q>=0)cnt[s.col[q]]=(cnt[s.col[q]]||0)+1});const st=[];for(let j=s.bi;j<s.bus.length;j++)for(let k=j===s.bi?s.seat:0;k<SEAT;k++){const c=s.bus[j];if(cnt[c])cnt[c]--;else st.push(c)}const o=peel(s,R);o.forEach((i,k)=>{s.col[s.g[i]]=st[k]});reveal(s)}
return{SEAT,CAP,MAXCAP,rng,near,path,open,params,make,level,clone,tap,lost,won,shuffle}
})();
if(typeof module!=='undefined')module.exports=Mantik;
