/* Denge ölçer: makul bir oyuncu parkı kurar; ne zaman ne açılıyor yazar. node arac/denge.js [dakika] */
const M=require('../mantik.js'),dk=+process.argv[2]||150;let s=7;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647};
const S=M.yeni(+process.argv[3]||0);S.rnd=rnd;const yok={},kayit=[],say={};let son=0,dert={};
const yer=k=>{const a=M.ALAN[S.alan];let e=null;const kc=M.TIP[k].en*M.TIP[k].boy<2;for(let y=a.Y;y>=a.y;y--)for(let x=a.x;x<=a.X;x++)if(!M.engel(S,k,x,y)){const u=(Math.abs(x-7)+Math.abs(y-9))*(kc?-1:1);if(!e||u<e.u)e={x,y,u}}return e};
const yolUzat=()=>{const a=M.ALAN[S.alan];for(let y=9;y>=a.y;y-=3)for(let x=a.x;x<=a.X;x++)M.yolKoy(S,x,y);for(let y=a.y;y<=a.Y;y++)M.yolKoy(S,7,y)};
const ol=(a,b)=>{if(a=='bozul')b.tz=S.t+6;if(a=='dert')dert[arguments.length]=1};
const kur=k=>{let e=yer(k);if(!e&&S.para>60){yolUzat();e=yer(k)}if(!e){/* yer açmak için çiçekleri kaldır */for(const c of S.bina.filter(b=>b.k=='cicek'))M.sil(S,c);e=yer(k)}for(let i=0;!e&&i<4&&M.TIP[k].tur=='oyun';i++){/* hâlâ yer yoksa yeniden düzenle: küçükleri ve en eski oyuncağı kaldır */for(const c of S.bina.filter(b=>['yemek','wc'].includes(M.TIP[b.k].tur)))M.sil(S,c);const c=S.bina.filter(b=>M.TIP[b.k].tur=='oyun').sort((a,b)=>M.TIP[a.k].cek-M.TIP[b.k].cek)[0];if(i&&c&&M.TIP[c.k].cek<M.TIP[k].cek)M.sil(S,c);e=yer(k)}if(!e){yok[k]=1;return false}const b=M.koy(S,k,e.x,e.y);if(b){say[k]=(say[k]||0)+1;if(say[k]==1)kayit.push([S.t,'ilk '+k])}return!!b};
for(let i=0;i<dk*600;i++){M.adim(S,.1,ol);if(i%20)continue;for(const b of S.bina)if(b.boz&&S.t>b.tz)M.tamir(b,S);for(let i=0;i<3;i++){const o=M.gorevAl(S,i);if(o&&o.seviye){kayit.push([S.t,'SEVİYE '+o.seviye]);break}}
 const n=k=>M.adet(S,k),acik=Object.keys(M.TIP).filter(k=>M.TIP[k].lv<=S.lv),ol2=k=>acik.includes(k)&&S.para>=M.bedel(S,k);
 const g=M.gorevler(S.lv).find((g,i)=>g.t=='kur'&&!S.al[i]&&!M.bitti(S,i)),rides=S.bina.filter(b=>M.TIP[b.k].tur=='oyun').length;for(const e in M.EKIP)if(M.ekipAl(S,e))kayit.push([S.t,'ekip '+e]);if(S.para>M.gosteriBedel(S)*(M.gorevler(S.lv).some((g,i)=>g.t=='gosteri'&&!M.bitti(S,i))?1:6))M.gosteriYap(S);if(M.buyut(S)){kayit.push([S.t,'alan '+S.alan]);for(const k in yok)delete yok[k];yolUzat()}
 if(g&&g.t=='kur'&&ol2(g.k)&&n(g.k)<g.n&&!yok[g.k]&&kur(g.k))continue;
 if(g&&S.para<M.bedel(S,g.k)&&S.para>M.bedel(S,g.k)*.45&&rides>1)continue;
 if(!n('atli')){kur('atli');continue}if(!n('misir')&&ol2('misir')){kur('misir');continue}if(ol2('wc')&&n('wc')<1+S.m.length/28){kur('wc');continue}
 const ye=['burger','dondurma','misir'].find(ol2);if(ye&&S.bina.filter(b=>M.TIP[b.k].tur=='yemek').length<1+S.m.length/14){kur(ye);continue}
 const yeniOyun=acik.filter(k=>M.TIP[k].tur=='oyun'&&!n(k)&&!yok[k]).sort((a,b)=>M.TIP[a].mal-M.TIP[b].mal)[0];if(yeniOyun){if(ol2(yeniOyun)){kur(yeniOyun);continue}if(M.TIP[yeniOyun].mal<S.para*2.2)continue}
 const y=S.bina.filter(b=>M.yukBedel(b,S)&&M.yukBedel(b,S)<=S.para).sort((a,b)=>M.yukBedel(a,S)-M.yukBedel(b,S))[0];if(y){M.yukselt(S,y);continue}
 if(M.gorevler(S.lv).some((g,i)=>g.t=='sus'&&!M.bitti(S,i))&&ol2('cicek')){kur('cicek');continue}if(ol2('cicek')&&S.guz<rides*8)kur('cicek')}
const z=t=>(t/60|0)+':'+String(t%60|0).padStart(2,'0');console.log(kayit.map(([t,a])=>z(t)+' '+a).join(' | '));console.log('son: para',S.para|0,'seviye',S.lv,'toplam',S.top|0,'yıldız',M.yildiz(S),'memnun',S.mem|0,'kişi',S.m.length+'/'+M.enCok(S),'dakikalık',(S.top/dk).toFixed(0),'uzakta/dk',(M.hiz(S)*60*.12).toFixed(0),JSON.stringify(say));
console.log('açık görevler:',M.gorevler(S.lv).map((g,i)=>g.t+(g.k?' '+g.k:'')+' '+Math.floor(M.sayac(S,g))+'/'+M.hedefN(S,g)+(S.al[i]?' ✓':'')).join(', '),'| en yüksek',S.bina.filter(b=>M.TIP[b.k].tur=='oyun').map(b=>b.k+b.lv).join(' '),'yok',Object.keys(yok).join());
