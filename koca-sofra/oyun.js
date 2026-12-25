{
const $=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
/* ---------- kayıt ---------- */
const KEY='koca-sofra-1',NF=FOODS.length;
let P={best:0,coins:120,boost:{eat:2,shake:2,sweep:1},seen:[1,1,1],noads:0,starter:0,skin:'bakir',skins:{bakir:1},sound:1,day:'',streak:0,games:0,orders:0,known:0};
let G=null; // {b:[cisimler],score,cur,next,order,cont,over}
const today=(d=new Date())=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const snap=()=>({P,G:G&&!G.demo&&!G.done?{...G,b:G.b.map(({x,y,l,a})=>({x,y,l,a}))}:null});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(snap()))}catch(e){}};
/* ---------- ses: birleştikçe tizleşen saz sesi ---------- */
let AC;const wake=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){}};
function tone(at,f,d,v,ty='triangle',f2=f){const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+at;o.type=ty;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}
const HICAZ=[0,1,4,5,7,8,10,12,13,16,17,19,20,22,24];
const S={drop(){tone(0,330,.09,.12,'sine',190)},merge(l,c){const f=220*2**(HICAZ[Math.min(14,l+c)]/12);tone(0,f,.5,.22);tone(.004,f*2,.28,.09,'sawtooth');tone(.07,f*1.5,.35,.1);if(l>5)tone(0,90,.3,.35,'sine',50)},coin(){tone(0,990,.08,.12,'square');tone(.08,1320,.22,.12,'square')},lose(){[0,.18,.36].forEach((t,i)=>tone(t,300-i*60,.3,.2,'triangle',240-i*60))},win(){[0,4,7,12,16].forEach((n,i)=>tone(i*.09,330*2**(n/12),.5,.18))},eat(){tone(0,180,.07,.3,'square',90);tone(.09,150,.08,.3,'square',70)}};
const sfx=(k,...a)=>{if(P.sound&&AC)try{S[k](...a)}catch(e){}};
const buzz=n=>{if(P.sound)try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
/* ---------- ölçüler ve fizik ---------- */
const W=400,H=610,L=26,R=374,B=588,RIM=128,HOLD=70;
let id=0;const body=(l,x,y,o={})=>({id:++id,l,x,y,px:x,py:y,vx:0,vy:0,a:0,w:0,r:FOODS[l].r,g:1,age:0,over:0,sq:0,bl:Math.random()*5,...o});
function step(h){const b=G.b,n=b.length;
 for(const o of b){o.vy+=1500*h;o.vx*=.9995;o.px=o.x;o.py=o.y;o.x+=o.vx*h;o.y+=o.vy*h;o.a+=o.w*h;o.g=Math.min(1,o.g+h*6);o.r=FOODS[o.l].r*(.55+.45*o.g);o.age+=h;o.sq*=.985;o.bl-=h;if(o.bl<-.13)o.bl=2+Math.random()*4}
 const hits=[];
 for(let k=0;k<5;k++){for(let i=0;i<n;i++){const p=b[i];for(let j=i+1;j<n;j++){const q=b[j],dx=q.x-p.x,dy=q.y-p.y,s=p.r+q.r;if(dx>s||dx<-s||dy>s||dy<-s)continue;const d2=dx*dx+dy*dy;if(d2>=s*s)continue;const d=Math.sqrt(d2)||.01,nx=dx/d,ny=dy/d;
   if(!G.demo&&p.l===q.l&&!p.dead&&!q.dead&&p.age>.08&&q.age>.08){p.dead=q.dead=1;G.m.push([p,q])}
   const mp=1/(p.r*p.r),mq=1/(q.r*q.r),c=Math.min(s-d,6)*.8/(mp+mq);p.x-=nx*c*mp;p.y-=ny*c*mp;q.x+=nx*c*mq;q.y+=ny*c*mq;if(!k)hits.push(p,q,nx,ny)}}
  for(const p of b){if(p.x<L+p.r)p.x=L+p.r;if(p.x>R-p.r)p.x=R-p.r;if(p.y>B-p.r)p.y=B-p.r}}
 for(const o of b){const vy=o.vy;o.vx=(o.x-o.px)/h;o.vy=(o.y-o.py)/h;const v=Math.hypot(o.vx,o.vy);if(v>1500){o.vx*=1500/v;o.vy*=1500/v}if(o.vy<-620)o.vy=-620;if(o.y<40&&o.vy<0)o.vy*=.8;if(vy-o.vy>260&&o.sq<.05)o.sq=Math.min(.16,(vy-o.vy)/4200);
  if(o.y>B-o.r-.5){const t=o.vx-o.w*o.r;o.vx-=t*.12;o.w+=t*.24/o.r}
  if(o.x<L+o.r+.5||o.x>R-o.r-.5)o.vy*=.997;o.w*=.996}
 for(let i=0;i<hits.length;i+=4){const p=hits[i],q=hits[i+1],tx=-hits[i+3],ty=hits[i+2],t=(q.vx-p.vx)*tx+(q.vy-p.vy)*ty-(p.w*p.r+q.w*q.r),mp=1/(p.r*p.r),mq=1/(q.r*q.r),j=t*.12/(mp+mq);p.vx+=tx*j*mp;p.vy+=ty*j*mp;q.vx-=tx*j*mq;q.vy-=ty*j*mq;p.w+=j*mp/p.r;q.w+=j*mq/q.r}
}
/* ---------- oyun ---------- */
const FX=[];let combo=0,comboT=0,aim=200,held=0,ready=0,mode='',shakeT=0,last=0;
const pick=()=>{const w=[34,28,20,12,6];let r=Math.random()*100;for(let i=0;i<5;i++)if((r-=w[i])<0)return i;return 0};
function newOrder(){const t=Math.min(8,3+Math.floor(P.orders/4)+(Math.random()*3|0)),n=t<=4?2+(Math.random()*2|0):t<=6?1+(Math.random()*2|0):1;return{l:t,n,d:0,pay:Math.round((t*t+6)*n/5)*5}}
function fresh(){G={b:[],m:[],score:0,cur:pick(),next:pick(),order:newOrder(),cont:0,got:0};ready=.2;mode='';FX.length=0;ui();save()}
function demo(){G={b:[],m:[],score:0,cur:0,next:1,order:newOrder(),demo:1};[10,7,8,6,5,4,3,2,1,0,2,0,1].forEach((l,i)=>G.b.push(body(l,[150,320,120,300,210,330,250,60,340,200,150,280,90][i],440-i*95)))}
function spray(x,y,c,n,s){for(let i=0;i<n;i++){const a=Math.random()*7,v=s*(.4+Math.random());FX.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,c,t:.6+Math.random()*.3,r:3+Math.random()*5})}}
const COL=['#f1c877','#7d9b2c','#ee4a30','#c08345','#ffc42e','#ff9322','#cf2440','#e0913f','#b83c1e','#f0b040','#f08a1d'];
function merges(){for(const [p,q] of G.m){const x=(p.x*q.r+q.x*p.r)/(p.r+q.r),y=(p.y*q.r+q.y*p.r)/(p.r+q.r),l=p.l+1;G.b=G.b.filter(o=>o!==p&&o!==q);combo=comboT>0?combo+1:0;comboT=1.1;
  const pts=(l*(l+1)/2)*2*(1+Math.min(combo,8)*.5)|0;if(!G.demo){G.score+=pts;FX.push({txt:'+'+pts,x,y,vx:0,vy:-70,t:.9,r:18+l*2})}
  spray(x,y,COL[p.l],10+l*2,120+l*22);
  if(l<NF){const o=body(l,x,y,{vx:(p.vx+q.vx)/2,vy:(p.vy+q.vy)/2-60,g:0,sq:.2,age:.02,wow:.7});o.r*=.55;o.x=Math.max(L+o.r,Math.min(R-o.r,x));G.b.push(o);if(!G.demo){if(!P.seen[l]){P.seen[l]=1;chain();toast('Yeni yemek: '+FOODS[l].n);sfx('win')}if(G.order.l===l&&++G.order.d>=G.order.n)served()}}
  else if(!G.demo){spray(200,300,'#ffc93d',60,420);earn(200);toast('İki künefe! +200 altın');sfx('win')}
  if(!G.demo){sfx('merge',p.l,combo);buzz(8+l*3);if(l>6)shakeT=.25;if(combo===2)toast('Eline sağlık!');if(combo===4)toast('Usta işi!')}}
 if(G.m.length){G.m=[];ui()}}
function earn(n){P.coins+=n;G.got=(G.got||0)+n;save();ui()}
function served(){P.orders++;earn(G.order.pay);toast('Sipariş hazır! +'+G.order.pay+' altın');sfx('coin');G.order=newOrder()}
function drop(){if(!G||G.demo||G.over||ready>0||mode||busy())return;const r=FOODS[G.cur].r,x=Math.max(L+r,Math.min(R-r,aim));G.b.push(body(G.cur,x,HOLD,{vy:120,a:0}));G.cur=G.next;G.next=pick();ready=.48;sfx('drop');$('hint').hidden=true;P.known=1;ui();clearTimeout(drop.t);drop.t=setTimeout(save,900)}
function check(h){if(G.over||G.demo)return;let worst=0;for(const o of G.b){if(o.age>1.2&&o.y-o.r<RIM&&Math.abs(o.vy)<90)o.over+=h;else o.over=Math.max(0,o.over-h*2);worst=Math.max(worst,o.over)}G.danger=worst;if(worst>2.2)over()}
function over(){G.over=1;sfx('lose');buzz([80,60,160]);G.b.forEach(o=>o.sad=1);save();setTimeout(()=>G.cont<2?revive():finish(),1100)}
/* ---------- ekonomi. Reklam ve ödeme bu demoda denemedir; uygulamada AdMob, Google Play ve App Store bağlanır ---------- */
const BOOST={eat:{n:'Ye',d:'Dokunduğun yemeği tencereden al',c:60},shake:{n:'Salla',d:'Tencereyi sarsıp yemekleri yerinden oynat',c:40},sweep:{n:'Süz',d:'Bütün nohut ve zeytinleri topla',c:80}};
const SHOP=[{n:'Başlangıç sofrası',d:'600 altın ve her güçten 5 tane, bir kez alınır',p:'39,99 TL',star:1,ok:()=>!P.starter,f(){P.starter=1;P.coins+=600;for(const k in BOOST)P.boost[k]+=5}},{n:'Reklamsız oyna',d:'Oyun arası reklamlar kalkar, her gün 50 altın fazla',p:'99,99 TL',ok:()=>!P.noads,f(){P.noads=1}},{n:'500 altın',d:'Bir kese',p:'29,99 TL',f(){P.coins+=500}},{n:'1.800 altın',d:'Bir çömlek, %20 fazlası içinde',p:'89,99 TL',f(){P.coins+=1800}},{n:'5.000 altın',d:'Bir sandık, en uygun fiyat',p:'199,99 TL',f(){P.coins+=5000}}];
const SKIN={bakir:['Bakır tencere',0,'#c8683a','#8c3f1c','#f3a878','#5a2411'],cini:['Çini tencere',400,'#2f6fd0','#1b4392','#b9d6ff','#12295c'],gumus:['Gümüş tencere',900,'#b7c2ca','#7b8a95','#ffffff','#3c4850'],altin:['Altın tencere',2500,'#f2b632','#b97c10','#fff0ae','#6b4305']};
const busy=()=>!$('veil').hidden||!$('home').hidden;
const close_=()=>{$('veil').hidden=true};
function sheet(h,parts){const s=$('sheet');s.replaceChildren(el('h2','',h));for(const p of parts){if(!p)continue;if(p.nodeType){s.append(p);continue}const [t,x,f,c]=p;if(t==='p')s.append(el('p',f||'',x));else{const b=el('button','b '+(c||''),x);b.onclick=f;s.append(b)}}$('veil').hidden=false;s.scrollTop=0}
function row(n,d,price,f,star,coin){const b=el('button','b row'+(star?' star':'')),v=el('div'),e=el('em');v.append(el('b','',n),el('span','',d));if(coin)e.append(el('span','coin'));e.append(price);b.append(v,e);b.onclick=f;return b}
function pic(l){const c=el('canvas','pic');c.width=c.height=256;icon(c,l,1);return c}
/* ödüllü reklam: oyuncu isteyerek izler. Geçiş reklamı: oyunlar arasında, en sık 3 dakikada bir */
function ad(done){last=Date.now();let n=3;const show=()=>sheet('Reklam alanı',[['p','Uygulamada burada reklam oynar. '+n+' saniye sonra devam.']]);show();const t=setInterval(()=>{if(--n)return show();clearInterval(t);done()},1000)}
const inter=done=>P.noads||P.games<2||Date.now()-last<180e3?done():ad(done);
function revive(){const go=()=>{close_();G.over=0;G.cont++;const s=[...G.b].sort((a,b)=>a.y-b.y).slice(0,Math.max(4,Math.ceil(G.b.length*.4)));s.forEach(o=>spray(o.x,o.y,COL[o.l],8,160));G.b=G.b.filter(o=>!s.includes(o));G.b.forEach(o=>{o.sad=0;o.over=0});G.danger=0;ready=.4;sfx('win');save();ui()},cost=100*(G.cont+1);
 const near=P.best-G.score;sheet('Tencere taştı!',[['p',String(G.score),'big'],['p',near>0&&near<P.best*.35?'Rekoruna '+near+' puan kaldı.':G.order.n-G.order.d===1?'Siparişin bitmesine bir '+FOODS[G.order.l].n+' kaldı.':'Üstteki yemekleri alıp devam edebilirsin.'],G.cont===0?['b','Reklam izle, devam et',()=>ad(go),'main']:0,row('Altınla devam et','Üstten yer açılır',String(cost),()=>{if(P.coins<cost)return shop(()=>revive());P.coins-=cost;go()},0,1),['b','Oyunu bitir',finish]])}
function finish(){const rec=G.score>P.best,win=Math.max(5,Math.round(G.score/60)),top=Math.max(0,...G.b.map(o=>o.l));P.games++;if(rec)P.best=G.score;P.coins+=win;G.done=1;const sc=G.score;G.b.forEach(o=>o.sad=0);const score=G.score;G.score=score;const again=()=>inter(()=>{close_();fresh()});ui();const g=G;G=null;save();G=g;
 const show=x2=>sheet(rec?'Yeni rekor!':'Afiyet olsun',[pic(top),['p',String(sc),'big'],['p',(rec?'':'Rekorun '+P.best+'. ')+(x2?win*3:win)+' altın kazandın.'],x2?0:['b','Reklam izle, altını 3 katına çıkar',()=>ad(()=>{P.coins+=win*2;sfx('coin');ui();save();show(1)}),'main'],['b','Yeniden oyna',again,x2?'main':''],['b','Mağaza',()=>shop(()=>show(x2))]]);if(rec)sfx('win');show(0)}
function shop(back=close_){const buy=x=>sheet(x.n,[['p',x.d+'.'],['p',x.p,'big'],['b','Denemeyi onayla',()=>{x.f();sfx('coin');save();ui();shop(back)},'main'],['b','Vazgeç',()=>shop(back)],['p','Deneme satın alma: para çekilmez, fiyat örnektir.','note']]);
 sheet('Mağaza',[['p',P.coins.toLocaleString('tr')+' altının var'],P.day!==today()?['b','Günlük hediyeni al',()=>daily(()=>shop(back)),'main']:0,row('Bedava 30 altın','Kısa bir reklam izle','İzle',()=>ad(()=>{P.coins+=30;sfx('coin');save();ui();shop(back)})),...SHOP.filter(x=>!x.ok||x.ok()).map(x=>row(x.n,x.d,x.p,()=>buy(x),x.star)),el('h2','','Tencereler'),...Object.entries(SKIN).map(([k,s])=>row(s[0],P.skin===k?'Kullanılıyor':P.skins[k]?'Senin':'Altınla alınır',P.skins[k]?(P.skin===k?'Seçili':'Seç'):s[1].toLocaleString('tr'),()=>{if(!P.skins[k]){if(P.coins<s[1])return toast((s[1]-P.coins)+' altın eksik');P.coins-=s[1];P.skins[k]=1;sfx('coin')}P.skin=k;save();ui();shop(back)},P.skin===k,!P.skins[k])),['b','Satın alımları geri yükle',()=>toast('Demoda geri yüklenecek alım yok')],['b','Kapat',back],['p','Demo: ödeme alınmaz, fiyatlar örnektir.','note']])}
function daily(back){const y=new Date();y.setDate(y.getDate()-1);P.streak=P.day===today(y)?P.streak%7+1:1;P.day=today();const g=20+P.streak*15+(P.noads?50:0),k=P.streak===7?'eat':P.streak%3===0?'shake':'';P.coins+=g;if(k)P.boost[k]++;sfx('coin');save();ui();sheet('Gün '+P.streak,[['p','+'+g,'big'],['p','altın'+(k?' ve 1 '+BOOST[k].n:'')+' kazandın. Yarın gelirsen hediyen büyür.'],['b','Tamam',back,'main']])}
function boost(k){if(!G||G.demo||G.over||busy())return;if(mode){mode='';return ui()}const x=BOOST[k];if(!P.boost[k])return sheet(x.n,[['p',x.d+'.'],['b','Reklam izle, 1 tane al',()=>ad(()=>{P.boost[k]++;save();ui();close_()}),'main'],row('1 tane al','Altınla',String(x.c),()=>{if(P.coins<x.c)return shop(()=>{close_()});P.coins-=x.c;P.boost[k]++;save();ui();close_()},0,1),['b','Vazgeç',close_]]);
 if(k==='eat'){if(!G.b.length)return;mode='eat';toast('Yemek istediğine dokun');return ui()}
 if(k==='sweep'&&!G.b.some(o=>o.l<2))return toast('Tencerede nohut ya da zeytin yok');if(!G.b.length)return;P.boost[k]--;
 if(k==='shake'){G.b.forEach(o=>{o.vx+=(Math.random()-.5)*900;o.vy-=250+Math.random()*450});shakeT=.5;buzz(200);sfx('merge',2,0)}else{G.b.filter(o=>o.l<2).forEach(o=>spray(o.x,o.y,COL[o.l],8,140));G.b=G.b.filter(o=>o.l>1);sfx('eat')}save();ui()}
function eatAt(x,y){const o=G.b.filter(o=>Math.hypot(o.x-x,o.y-y)<o.r+8).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];if(!o)return;G.b=G.b.filter(q=>q!==o);P.boost.eat--;mode='';spray(o.x,o.y,COL[o.l],24,220);sfx('eat');buzz(40);save();ui()}
function settings(){sheet('Ayarlar',[['b','Ses ve titreşim: '+(P.sound?'açık':'kapalı'),()=>{P.sound=P.sound?0:1;save();settings()}],G&&!G.demo&&!G.over?['b','Oyunu baştan başlat',()=>sheet('Baştan mı?',[['p','Bu oyundaki '+G.score+' puan silinir.'],['b','Baştan başlat',()=>{close_();fresh()},'main'],['b','Vazgeç',settings]])]:0,['b','Kapat',close_,'main']])}
/* ---------- arayüz ---------- */
const SPR=[];FOODS.forEach((f,i)=>{const c=document.createElement('canvas');c.width=c.height=Math.min(560,Math.ceil(f.r*2*2.6)+8);const g=c.getContext('2d'),k=(c.width-6)/2/106;g.translate(c.width/2,c.width/2);g.scale(k,k);f.d(g);f.s=c;f.k=106*c.width/(c.width-6)});
function food(c,l,x,y,r,a,o){const f=FOODS[l];c.save();c.translate(x,y);if(o.sq)c.scale(1+o.sq,1-o.sq);c.rotate(a);const q=r/100;c.scale(q,q);c.drawImage(f.s,-f.k,-f.k,f.k*2,f.k*2);if(!o.off)face(c,f,o);c.restore()}
function icon(cv,l,on){const c=cv.getContext('2d'),s=cv.width;c.clearRect(0,0,s,s);food(c,l,s/2,s/2,s*.45,0,{off:!on});if(!on){c.globalCompositeOperation='source-in';c.fillStyle='#07464f';c.fillRect(0,0,s,s);c.globalCompositeOperation='source-over'}}
function chain(){const b=$('chain');b.replaceChildren(...FOODS.map((f,i)=>{const c=el('canvas');c.width=c.height=80;icon(c,i,P.seen[i]);return c}))}
let ordL=-1;function ui(){$('cn').textContent=P.coins.toLocaleString('tr');$('score').firstChild.textContent=G?G.score:0;$('score').lastChild.textContent='Rekor '+Math.max(P.best,G?G.score:0);const o=G&&G.order;if(o){const q=$('order');if(ordL!==o.l){ordL=o.l;icon(q.querySelector('canvas'),o.l,1)}q.querySelector('b').textContent='Sipariş: '+o.n+' '+FOODS[o.l].n;q.querySelector('.bar i').style.width=o.d/o.n*100+'%';q.querySelector('.pay').lastChild.textContent=o.pay}
 document.querySelectorAll('#boost button').forEach(b=>{const k=b.dataset.b;b.querySelector('i').textContent=P.boost[k]||'+';b.classList.toggle('on',mode===k)})}
let tt;function toast(x){const t=$('toast');t.hidden=true;void t.offsetWidth;t.textContent=x;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,1700)}
/* ---------- çizim ---------- */
const cv=$('game'),c=cv.getContext('2d');let sc=1,ox=0,oy=0;
function size(){const d=Math.min(2.5,devicePixelRatio||1),r=cv.getBoundingClientRect();if(!r.width)return;cv.width=r.width*d;cv.height=r.height*d;sc=Math.min(cv.width/W,cv.height/(H+6));ox=(cv.width-W*sc)/2;oy=cv.height-(H+4)*sc;
 const t=$('tile'),q=t.getContext('2d'),a=$('app').getBoundingClientRect();t.width=a.width*d;t.height=a.height*d;q.scale(d,d);q.fillStyle='#0b6f78';q.fillRect(0,0,a.width,a.height);const s=76;for(let y=0;y<a.height+s;y+=s)for(let x=0;x<a.width+s;x+=s){q.save();q.translate(x,y);q.fillStyle='#0f7d86';for(let i=0;i<4;i++){q.rotate(Math.PI/2);q.beginPath();q.moveTo(0,-4);q.bezierCurveTo(16,-14,16,-28,0,-36);q.bezierCurveTo(-16,-28,-16,-14,0,-4);q.fill()}q.fillStyle='#e2412b55';q.beginPath();q.arc(0,0,5,0,7);q.fill();q.translate(s/2,s/2);q.rotate(Math.PI/4);q.strokeStyle='#0a626b';q.lineWidth=3;q.strokeRect(-11,-11,22,22);q.restore()}}
const ro=new ResizeObserver(size);ro.observe($('stage'));
function pot(front){const [,,m,dk,li,ins]=SKIN[P.skin];if(!front){for(const s of[-1,1]){c.save();c.translate(200,0);c.scale(s,1);c.strokeStyle=dk;c.lineWidth=15;c.lineCap='round';c.beginPath();c.moveTo(180,190);c.bezierCurveTo(204,188,204,262,180,260);c.stroke();c.strokeStyle=m;c.lineWidth=8;c.stroke();c.restore()}
  c.beginPath();c.moveTo(14,RIM);c.lineTo(386,RIM);c.lineTo(386,562);c.quadraticCurveTo(386,604,344,604);c.lineTo(56,604);c.quadraticCurveTo(14,604,14,562);c.closePath();const g=c.createLinearGradient(14,0,386,0);g.addColorStop(0,li);g.addColorStop(.1,m);g.addColorStop(1,dk);c.fillStyle=g;c.fill();
  c.beginPath();c.moveTo(L-2,RIM);c.lineTo(R+2,RIM);c.lineTo(R+2,566);c.quadraticCurveTo(R+2,592,R-24,592);c.lineTo(L+24,592);c.quadraticCurveTo(L-2,592,L-2,566);c.closePath();const k=c.createLinearGradient(0,RIM,0,592);k.addColorStop(0,ins);k.addColorStop(1,dk);c.fillStyle=k;c.fill();
  c.save();c.clip();c.globalAlpha=.16;c.fillStyle=li;for(let y=0;y<9;y++)for(let x=0;x<8;x++){c.beginPath();c.arc(44+x*46+(y%2)*23,168+y*48,8,0,7);c.fill()}c.restore();return}
 const hot=G&&G.danger>.25;c.beginPath();c.roundRect(6,RIM-7,388,14,7);c.fillStyle=hot&&Math.sin(performance.now()/70)>0?'#ff3b20':m;c.globalAlpha=.55;c.fill();c.globalAlpha=1;c.fillStyle=hot?'#ff3b20':li;for(const x of[6,370])c.beginPath(),c.roundRect(x,RIM-9,24,18,8),c.fill()}
function frame(){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);const s=shakeT>0?Math.sin(performance.now()/18)*shakeT*16:0;c.setTransform(sc,0,0,sc,ox+s*sc,oy);if(!G)return;pot(0);
 const live=!G.demo&&!G.over,r=FOODS[G.cur].r,hx=Math.max(L+r,Math.min(R-r,aim));
 if(live&&!mode&&ready<=0){c.setLineDash([7,9]);c.strokeStyle='#ffffff66';c.lineWidth=3;c.beginPath();c.moveTo(hx,HOLD+r);c.lineTo(hx,B);c.stroke();c.setLineDash([])}
 for(const o of G.b){const dx=hx-o.x,dy=HOLD-o.y,d=Math.hypot(dx,dy)||1,ca=Math.cos(-o.a),sa=Math.sin(-o.a),lx=dx/d,ly=dy/d;if(o.wow>0)o.wow-=1/60;food(c,o.l,o.x,o.y,o.r,o.a,{sq:o.sq,blink:o.bl<0,lx:lx*ca-ly*sa,ly:lx*sa+ly*ca,wow:o.wow>0||o.over>.5,sad:o.sad});if(mode==='eat'){c.strokeStyle='#ffc93d';c.lineWidth=3;c.beginPath();c.arc(o.x,o.y,o.r+1,0,7);c.stroke()}}
 pot(1);
 if(live){/* kepçe */const y=HOLD;c.strokeStyle='#d5dde1';c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(hx+r+9,y-6);c.lineTo(hx+r+20,-30);c.stroke();if(ready<=0)food(c,G.cur,hx,y,r,0,{blink:Math.sin(performance.now()/900)>.985});c.beginPath();c.arc(hx,y,r+8,-.05,Math.PI+.05);c.lineWidth=7;c.strokeStyle='#eef3f5';c.stroke();
  const n=FOODS[G.next].r,nx=hx>250?44:356;c.fillStyle='#07464f';c.beginPath();c.arc(nx,38,31,0,7);c.fill();food(c,G.next,nx,38,Math.min(23,n),0,{});c.font='700 14px "Baloo 2",sans-serif';c.textAlign='center';c.fillStyle='#fff3dc';c.fillText('Sonraki',nx,84)}
 for(const f of FX){c.globalAlpha=Math.min(1,f.t*2.5);if(f.txt){c.font='800 '+f.r+'px "Baloo 2",sans-serif';c.textAlign='center';c.lineWidth=5;c.strokeStyle='#3a1710';c.strokeText(f.txt,f.x,f.y);c.fillStyle='#fff';c.fillText(f.txt,f.x,f.y)}else{c.beginPath();c.arc(f.x,f.y,f.r*Math.min(1,f.t*2),0,7);c.fillStyle=f.c;c.fill()}}c.globalAlpha=1}
let acc=0,lt=0;function tickT(dt){if(!G)return;if($('veil').hidden||G.over||G.demo){const h=1/240;acc+=Math.min(dt,.05);while(acc>=h){acc-=h;step(h);merges();check(h)}}if($('veil').hidden){ready-=dt;comboT-=dt}shakeT-=dt;for(let i=FX.length;i--;){const f=FX[i];f.t-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;if(!f.txt)f.vy+=700*dt;if(f.t<=0)FX.splice(i,1)}}
function loop(t){const dt=Math.min(.1,(t-lt)/1000);lt=t;tickT(dt);frame();requestAnimationFrame(loop)}
/* ---------- girdi ---------- */
const at=e=>{const r=cv.getBoundingClientRect(),d=cv.width/r.width;return[((e.clientX-r.left)*d-ox)/sc,((e.clientY-r.top)*d-oy)/sc]};
cv.onpointerdown=e=>{wake();if(busy())return;const [x,y]=at(e);if(mode==='eat')return eatAt(x,y);held=1;aim=x;try{cv.setPointerCapture(e.pointerId)}catch(q){}};
cv.onpointermove=e=>{if(held||e.pointerType==='mouse')aim=at(e)[0]};
cv.onpointerup=e=>{if(!held)return;held=0;aim=at(e)[0];drop()};cv.onpointercancel=()=>held=0;
addEventListener('keydown',e=>{if(busy())return;if(e.key==='ArrowLeft')aim=Math.max(L,aim-14);else if(e.key==='ArrowRight')aim=Math.min(R,aim+14);else if((e.key===' '||e.key==='ArrowDown')&&document.activeElement.tagName!=='BUTTON'){e.preventDefault();drop()}});
$('play').onclick=()=>{wake();$('home').hidden=true;if(!G||G.demo){const g=saved;saved=null;if(g){G={...g,m:[],b:g.b.map(o=>body(o.l,o.x,o.y,{a:o.a}))};G.over=0;ready=.3;ui()}else fresh()}if(!P.known)$('hint').hidden=false;if(P.known&&P.day!==today())daily(close_)};
$('shop').onclick=$('coins').onclick=()=>{wake();if(!G.over)shop()};$('set').onclick=()=>{if(!G.over)settings()};document.querySelectorAll('#boost button').forEach(b=>b.onclick=()=>{wake();boost(b.dataset.b)});
document.addEventListener('visibilitychange',()=>{if(document.hidden){save();AC&&AC.suspend()}else AC&&AC.resume()});
let saved=null;
function start(d){try{const x=d&&d.P?d:JSON.parse(localStorage.getItem(KEY)||'null');if(x){P={...P,...x.P,boost:{...P.boost,...x.P.boost}};if(x.G&&x.G.b)saved=x.G}}catch(e){}if(saved)$('play').textContent='Devam et';demo();chain();size();ui();requestAnimationFrame(t=>{lt=t;loop(t)})}
window.claude?.hot?.snapshot?.(()=>G&&G.demo&&saved?{P,G:saved}:snap());
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??null);
}
