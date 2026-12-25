/* Bölüm zorluğunu ölçer ve her bölüm için uygun tohumu seçer.
   node arac/denge.js sec i/k > parça   |   node arac/denge.js olc i/k (BOLUM tablosunu ölçer) */
const M=require('../mantik.js');const [,,job,part]=process.argv,[pi,pk]=part.split('/').map(Number);
/* insana benzeyen oyuncu: uyan varsa onu alır, yoksa uyan renge giden en kısa yolu açar; arada dalgınlık yapar */
function bot(s0,R,slip){const s=M.clone(s0);let g=0;while(!M.won(s)&&g++<400){const o=M.open(s).filter(i=>M.can(s,i));if(!o.length||Object.values(s.ac||{}).some(q=>q<=0))return 0;const c=s.bus[s.bi],free=s.w.includes(-1);let a=o.filter(i=>s.col[s.g[i]]===c);const ac=a.filter(i=>s.ac&&s.g[i] in s.ac);if(ac.length)a=ac;
 if(!a.length||(free&&R()<slip)){if(!free)return 0;if(R()<slip)a=o;else{let best=99,B=[];for(const st of o){const d={[st]:1},q=[st];let f=99;while(q.length){const x=q.shift();if(d[x]>=best+1)break;if(s.col[s.g[x]]===c&&!s.hid[s.g[x]]&&s.g[x]>=0){f=d[x];break}for(const y of M.near(s,x))if(!(y in d)&&s.g[y]>=0){d[y]=d[x]+1;q.push(y)}}if(f<best){best=f;B=[st]}else if(f===best)B.push(st)}
  const nx=s.bus.slice(s.bi+1,s.bi+3).filter((_,j)=>!(s.kap&&s.kap[s.bi+1+j])),pre=B.filter(i=>nx.includes(s.col[s.g[i]]));a=pre.length?pre:B.length?B:o}}
 if(!M.oyna(s,a[R()*a.length|0]))return 0}return M.won(s)?1:0}
const rate=(s,n)=>{let w=0;for(let i=0;i<n;i++)w+=bot(s,M.rng(i*77+5),.06);return w/n};
/* oyuncunun bildiği: öndeki dolmuş ve örtülü değilse arkasındaki. Gerisinin sırasını tahmin eder */
function sanki(s,R){const t=M.clone(s);let a=t.bi+1;if(!(t.kap&&t.kap[a]))a++;for(let j=t.bus.length-1;j>a;j--){const q=a+(R()*(j-a+1)|0);[t.bus[j],t.bus[q]]=[t.bus[q],t.bus[j]]}return t}
const lvl=(n,B)=>{const s=M.level(n,B);if(process.env.ORTU==='0')s.kap=null;return s};
/* dikkatli oyuncu: her renk için birkaç devam oyunu dener, en iyi görünen hamleyi yapar */
function usta(s0,R){const s=M.clone(s0);let g=0;while(!M.won(s)&&g++<200){if(M.lost(s))return 0;const by={};for(const i of M.open(s)){const c=s.col[s.g[i]];(by[c]=by[c]||[]).push(i)}let best=-1,mv=-1;for(const c in by)for(const i of by[c].filter((i,q)=>q<2||s.g[i] in s.ac||s.g[i] in s.ag||s.g[i] in s.es)){const t=M.clone(s);if(!M.oyna(t,i))continue;let v=R()*.3+(+c===s.bus[s.bi]?.4:0);for(let k=0;k<4;k++)v+=bot(sanki(t,R),R,0);if(v>best){best=v;mv=i}}if(mv<0||!M.oyna(s,mv))return 0}return M.won(s)?1:0}
const want=n=>n<2?1:n<3?.9:n<6?.6:n%5===0&&n>=10?Math.max(.02,.12-n*.003):Math.max(.12,.45-n*.009);
/* sec: önce dalgın oyuncuya göre 5 aday, sonra dikkatli oyuncunun kazanma oranı hedefe en yakın olan */
const hedef=n=>n<3?1:n<6?.9:M.patron(n)?.3:n%5===0&&n>=10?.35:.7;
const out=[];if(job==='sec'){const SEC=process.env.SEC?process.env.SEC.split(',').map(Number):Array.from({length:109},(_,i)=>i+12);/* SEC=24,27 yalnız o bölümler */for(const [q,n] of SEC.entries()){if(q%pk!==pi%pk)continue;const A=[];for(let sd=1;sd<=30;sd++){const s=M.make(n,sd);if(s){const r=rate(s,40);A.push({s,sd,r,e:Math.abs(r-want(n))})}}A.sort((a,b)=>a.e-b.e);let b=null;for(const x of A.slice(0,5)){let w=0;for(let i=0;i<6;i++)w+=usta(x.s,M.rng(i*31+n));x.u=w/6;const e=Math.abs(x.u-hedef(n));if(!b||e<b.d-.01){x.d=e;b=x}if(e<.1)break}out.push([n,b.sd,b.r,+b.u.toFixed(2)])}}
else if(job==='olc'){const B=require('../bolumler.js');for(let n=1;n<=400;n++){if(n%pk!==pi%pk)continue;const s=M.level(n,B);if(s){if(!M.coz(M.clone(s)))throw Error('çözülmedi '+n)}out.push(s?[n,+rate(s,120).toFixed(2),s.col.length]:[n,'YOK'])}}
if(job==='usta'){out.length=0;const B=require('../bolumler.js');[12,13,14,15,16,18,20,24,25,30,33,40,44,50,58,65,80,90,97,110,115,120,130,250].forEach((n,q)=>{if(q%pk!==pi%pk)return;const s=lvl(n,B);let w=0;for(let i=0;i<10;i++)w+=usta(s,M.rng(i*57+n*3+1000));out.push([n,w/10])})}
console.log(JSON.stringify(out));
