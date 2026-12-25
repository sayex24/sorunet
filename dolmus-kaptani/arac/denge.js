/* Bölüm zorluğunu ölçer ve her bölüm için uygun tohumu seçer.
   node arac/denge.js sec i/k > parça   |   node arac/denge.js olc i/k (BOLUM tablosunu ölçer) */
const M=require('../mantik.js');const [,,job,part]=process.argv,[pi,pk]=part.split('/').map(Number);
/* insana benzeyen oyuncu: uyan varsa onu alır, yoksa uyan renge giden en kısa yolu açar; arada dalgınlık yapar */
function bot(s0,R,slip){const s=M.clone(s0);let g=0;while(!M.won(s)&&g++<400){if(M.lost(s))return 0;const o=M.open(s),c=s.bus[s.bi],free=s.w.includes(-1);let a=o.filter(i=>s.col[s.g[i]]===c);
 if(!a.length||(free&&R()<slip)){if(!free)return 0;if(R()<slip)a=o;else{let best=99,B=[];for(const st of o){const d={[st]:1},q=[st];let f=99;while(q.length){const x=q.shift();if(d[x]>=best+1)break;if(s.col[s.g[x]]===c&&!s.hid[s.g[x]]&&s.g[x]>=0){f=d[x];break}for(const y of M.near(s,x))if(!(y in d)&&s.g[y]>=0){d[y]=d[x]+1;q.push(y)}}if(f<best){best=f;B=[st]}else if(f===best)B.push(st)}
  const nx=s.bus.slice(s.bi+1,s.bi+3),pre=B.filter(i=>nx.includes(s.col[s.g[i]]));a=pre.length?pre:B.length?B:o}}
 if(!M.tap(s,a[R()*a.length|0]))return 0}return M.won(s)?1:0}
const rate=(s,n)=>{let w=0;for(let i=0;i<n;i++)w+=bot(s,M.rng(i*77+5),.06);return w/n};
const want=n=>n<4?1:n<8?.95:n%5===0&&n>=10?Math.max(.22,.5-n*.005):Math.max(.5,.92-n*.008);
const out=[];if(job==='sec'){for(let n=1;n<=60;n++){if(n%pk!==pi%pk)continue;let b=null;for(let sd=1;sd<=40;sd++){const s=M.make(n,sd);if(!s)continue;const r=rate(s,60),e=Math.abs(r-want(n));if(!b||e<b.e)b={n,sd,e,r};if(e<.03)break}out.push([n,b.sd,+b.r.toFixed(2)])}}
else{const B=require('../bolumler.js');for(let n=1;n<=300;n++){if(n%pk!==pi%pk)continue;const s=M.make(n,B[n-1]||n);out.push(s?[n,n<=60?+rate(s,250).toFixed(2):rate(s,20),s.col.length]:[n,'YOK'])}}
console.log(JSON.stringify(out));
