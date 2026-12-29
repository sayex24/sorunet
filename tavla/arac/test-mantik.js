/* kural denemeleri + botlar arası turnuva: node arac/test-mantik.js [maç] */
const T=require('../mantik.js');let n=0;const ok=(a,v)=>{if(!v)n++;console.log(v?'ok':'SORUN',a)},B=(o,k={},t={})=>{const b=Array(24).fill(0);for(const i in o)b[i]=o[i];return{b,kir:[k[0]||0,k[1]||0],top:[t[0]||0,t[1]||0]}},zz=(a,b)=>a==b?[a,a,a,a]:[a,b];
const duz=s=>JSON.stringify([s.b,s.kir,s.top,s.don.slice().sort()]);
/* bağımsız, kaba kuvvet: bütün sıraları dene, en uzunları tut */
function kaba(s,o,zar){let en=0,R=new Map();const git=(s,z,d,ilk)=>{let var_=0;z.forEach((q,j)=>{const src=s.kir[o]?['K']:[...Array(24).keys()];for(const i of src){const h=T.tek(s,o,q,i);if(h===null)continue;var_=1;const y=T.kopya(s);T.uygula(y,o,i,h);git(y,z.filter((_,k)=>k!=j),d+1,ilk||q)}});if(!var_){if(d>en){en=d;R=new Map()}if(d==en)R.set(duz(s),ilk)}};s=T.kopya(s);s.don=[];git(s,zar,0,0);let L=[...R];if(en==1&&zar.length==2&&zar[0]!=zar[1]){const b=Math.max(...zar);if(L.some(x=>x[1]==b))L=L.filter(x=>x[1]==b)}return L.map(x=>x[0]).sort()}
const r=(s=>()=>(s=s*16807%2147483647)/2147483647)(7),z6=()=>1+Math.floor(r()*6);
let ay=1,say=0;for(let m=0;m<12;m++){let s=T.yeni(),o=m&1;for(let k=0;k<400&&T.bitti(s)<0;k++){const z=zz(z6(),z6());const L=T.oynayis(s,o,z);if(z.length==2||k%6==0){const a=[...new Set(L.map(x=>duz(x.s)))].sort(),b=kaba(s,o,z);say++;if(a.join()!=b.join()){ay=0;console.log('fark',JSON.stringify(s),o,z,a.length,b.length);break}}s=L[Math.floor(r()*L.length)].s;const t=[0,1].map(p=>s.kir[p]+s.top[p]+s.b.reduce((t,x)=>t+(p?Math.max(0,-x):Math.max(0,x)),0));if(t[0]!=15||t[1]!=15){ay=0;console.log('pul sayısı',t);break}o=1-o}}
ok('kurallar kaba kuvvetle aynı ('+say+' konum)',ay);
ok('kırık pul varken başka pul oynamaz',T.hamleler(B({5:3,10:2},{0:1}),0,[3,2]).every(h=>h[0]=='K'));ok('kapalı kapıya giremez',T.hamleler(B({22:-2,19:-2,5:3},{0:1}),0,[2,5]).length==0);
const H=(s,o,z)=>JSON.stringify(T.hamleler(s,o,z).map(h=>h.join('-')).sort());
ok('diziliş ve 167 yol',T.yol(T.yeni(),0)==167&&T.yol(T.yeni(),1)==167&&[23,12,7,5].map(i=>T.yeni().b[i]).join()=='2,5,3,5'&&[0,11,16,18].map(i=>T.yeni().b[i]).join()=='-2,-5,-3,-5');
ok('ikisi ayrı ayrı oynanıyor, birlikte olmuyorsa büyük zar',H(B({12:1,1:-2}),0,[6,5])=='["12-6-6"]'&&H(B({12:1,1:-2}),0,[5,6])=='["12-6-6"]');
ok('yalnız küçük oynanıyorsa küçük',H(B({12:1,6:-2,1:-2}),0,[6,5])=='["12-7-5"]');
ok('iki zarı da kullandıran sıra zorunlu',H(B({12:1,6:-2}),0,[6,5])=='["12-7-5"]');
ok('çift zar dört kez',T.derin(B({20:2,15:2}),0,[2,2,2,2])==4);
ok('iki pullu haneye girilmez, tek pul kırılır',!T.hamleler(B({10:1,7:-2}),0,[3]).length&&(()=>{const s=B({10:1,7:-1});T.uygula(s,0,10,7);return s.kir[1]==1&&s.b[7]==1})());
ok('kırık pul rakibin evinden girer',H(B({5:3},[1,0]),0,[4])=='["K-20-4"]'&&H(B({18:-3},[0,1]),1,[4])=='["K-3-4"]');
ok('iki kırık varken biri girerse diğeri de girmeden oynanmaz',(()=>{const s=B({22:-2,5:3},[2,0]);return H(s,0,[2,5])=='["K-19-5"]'})());
ok('dışarıda pul varken toplanmaz',!T.hamleler(B({3:2,6:1}),0,[4]).some(h=>h[1]=='T'));
ok('kırık pul varken toplanmaz',T.hamleler(B({3:2},[1,0]),0,[4]).every(h=>h[0]=='K'));
ok('tam zarla toplama ya da evde oynama serbest',H(B({5:1,3:1}),0,[4])=='["3-T-4","5-1-4"]');
ok('toplarken kırılan pul önce girer',(()=>{const s=B({3:1,1:-1},[0,0],[10,0]);T.uygula(s,1,1,3);return s.kir[0]==1&&T.hamleler(s,0,[2]).every(h=>h[0]=='K')})());
/* vur-kaç */ok('evinde kıran pul aynı elde kaçamaz',(()=>{const s=B({8:1,4:-1,20:2});T.uygula(s,0,8,4);return!T.hamleler(s,0,[2]).some(h=>h[0]==4)})());
ok('ev dışında kıran pul devam edebilir',(()=>{const s=B({12:1,8:-1,20:2});T.uygula(s,0,12,8);return T.hamleler(s,0,[2]).some(h=>h[0]==8)})());
ok('üstüne gelen ikinci pul oynayabilir',(()=>{const s=B({8:2,4:-1});T.uygula(s,0,8,4);T.uygula(s,0,8,4);return T.hamleler(s,0,[2]).some(h=>h[0]==4)})());
ok('iki oyuncu için aynı',(()=>{const s=B({15:-1,19:1,3:-2});T.uygula(s,1,15,19);return!T.hamleler(s,1,[2]).some(h=>h[0]==19)})());
ok('vur-kaç kapatılabilir',(()=>{T.ayar.vk=false;const s=B({8:1,4:-1,20:2});T.uygula(s,0,8,4);const v=T.hamleler(s,0,[2]).some(h=>h[0]==4);T.ayar.vk=true;return v})());
ok('mars yalnız rakip hiç toplamadıysa',T.mars(B({0:0,20:-3},[0,0],[15,0]),0)&&!T.mars(B({20:-3},[0,0],[15,1]),0)&&T.bitti(B({},[0,0],[15,3]))==0);
ok('evde toplama, büyük zar en arkadan',JSON.stringify(T.hamleler(B({3:2,1:2}),0,[6,6,6,6]))=='[[3,"T",6]]');ok('arkada pul varken büyük zar toplamaz',T.hamleler(B({4:1,1:1}),0,[3,3,3,3]).every(h=>h[1]!='T'));
const N=+(process.argv[2]||60),mac=(a,b,t)=>{let s=T.yeni(),o=t&1;const sv=[a,b];while(T.bitti(s)<0){const z=zz(z6(),z6());for(const h of T.bot(s,o,z,sv[o],r))T.uygula(s,o,h[0],h[1]);o=1-o}return T.bitti(s)};
for(const[a,b]of[[2,1],[3,2],[3,1]]){let k=0;const t0=Date.now(),M=a==3?N/2|0:N;for(let i=0;i<M;i++)k+=mac(a,b,i)==0;console.log(`seviye ${a} - ${b}: %${(100*k/M).toFixed(0)} (${((Date.now()-t0)/M).toFixed(0)} ms/oyun)`)}
{let s=T.yeni(),en=0;for(let i=0;i<8;i++){const t=Date.now(),o=i&1,z=zz(z6(),z6());for(const h of T.bot(s,o,z,3,r))T.uygula(s,o,h[0],h[1]);en=Math.max(en,Date.now()-t)}console.log('zor bot en uzun düşünme',en,'ms')}
console.log(n?'SORUN '+n:'TEMİZ')
