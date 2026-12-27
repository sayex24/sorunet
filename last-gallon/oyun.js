{
const $=i=>document.getElementById(i),M=Mantik,C=Cizim,TAU=Math.PI*2,sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(t,c,y)=>{const e=document.createElement(t);if(c)e.className=c;if(y!=null)e.textContent=y;return e};
/* ---------- yazılar ---------- */
const DIL={en:{slogan:'Crush the dead. Outrun the empty tank.',play:'Play',go:'Continue',gas:'Gas',brake:'Brake',boost:'Boost',fuel:'Fuel',day:'Day',drive:'Drive',max:'Maxed',motor:'Engine',tek:'Tires',depo:'Fuel tank',bicak:'Plow',silah:'Gun',roket:'Rocket',
 h1:'Hold Gas to drive',h2:'In the air, Gas tips the nose up and Brake tips it down',h3:'Hold Boost for a rocket push',yakit:'Out of fuel',sikis:'Swarmed!',ters:'Wrecked!',birak:'Back to base',dist:'Distance',kill:'Zombies',extra:'Kills and stunts',road:'Road pay',total:'Earned',garage:'Garage',
 rekor:'New best!',v1:'You made it!',v1p:g=>`Out of the desert in ${g} days. A van with half a tank is waiting. Next: the city.`,next:'Take the van',v2:'You reached the harbor!',v2p:g=>`The city took ${g} days. That is the end of this demo.`,again:'Start over',citya:'Drive the city again',pause:'Paused',resume:'Resume',quit:'End the run',flip:n=>n>1?n+'x flip':'Flip',air:'Big air',ammo:'Ammo',sound:'Sound on or off'},
tr:{slogan:'Zombileri ez. Benzin bitmeden kaç.',play:'Oyna',go:'Devam et',gas:'Gaz',brake:'Fren',boost:'Turbo',fuel:'Benzin',day:'Gün',drive:'Yola çık',max:'Son seviye',motor:'Motor',tek:'Lastik',depo:'Depo',bicak:'Bıçak',silah:'Silah',roket:'Roket',
 h1:'Gaza basılı tut',h2:'Havadayken gaz burnu kaldırır, fren indirir',h3:'Roket için Turbo’ya basılı tut',yakit:'Benzin bitti',sikis:'Etrafını sardılar!',ters:'Takla attın!',birak:'Üsse dönüş',dist:'Mesafe',kill:'Zombi',extra:'Ezme ve hareket',road:'Yol parası',total:'Kazanç',garage:'Garaj',
 rekor:'Yeni rekor!',v1:'Başardın!',v1p:g=>`Çölü ${g} günde geçtin. Yarım depolu bir minibüs seni bekliyor. Sırada şehir var.`,next:'Minibüsü al',v2:'Limana ulaştın!',v2p:g=>`Şehir ${g} gün sürdü. Deneme burada bitiyor.`,again:'Baştan başla',citya:'Şehri yeniden sür',pause:'Durdu',resume:'Devam et',quit:'Sürüşü bitir',flip:n=>n>1?n+' takla':'Takla',air:'Uzun uçuş',ammo:'Mermi',sound:'Sesi aç ya da kapat'}};
/* ---------- kayıt: yalnız bu cihazda ---------- */
const KEY='last-gallon-1',YENI=()=>({bolum:0,gun:1,para:0,sev:M.SEV0(),en:0});let P={dil:/^tr/.test(navigator.language||'')?'tr':'en',ses:1,ogren:0,...YENI()};
try{const k=JSON.parse(localStorage.getItem(KEY)||'{}');P={...P,...k,sev:{...M.SEV0(),...k.sev}}}catch(e){}
const yaz=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
let t=DIL[P.dil],S=null,hal='ev',R={},parca=[],yazi=[],leke=[],patlak=[],iz=[],sars=0,yavas=0,zaman=0,bitT=0,kap=null,nisanA=0,ates=0,uyari='';
const g=$('oyun'),x=g.getContext('2d');let en=0,boy=0,dpr=1,cam={x:0,y:0,s:1,ox:.3,oy:.55};
/* ---------- ekran ---------- */
function olc(){const r=$('app').getBoundingClientRect();en=r.width;boy=r.height;if(!en)return;dpr=Math.min(2,devicePixelRatio||1);if(en*boy*dpr*dpr>2.6e6)dpr=Math.max(1,Math.sqrt(2.6e6/en/boy));g.width=en*dpr|0;g.height=boy*dpr|0;C.gok($('gok'),en*dpr|0,boy*dpr|0,P.bolum);kamera(1)}
function hedefCam(){const yatay=en>boy,dar=boy<=620;if(hal=='garaj'){if(yatay&&dar)return{s:Math.min(en*.4/(R.n?380:330),1.1),ox:.2,oy:.62};const h=$('garaj').offsetHeight;return{s:Math.min(1.5,en/(R.n?380:310),(boy-h)/210),ox:.48,oy:(boy-h)*.66/boy}}
 const s=Math.min(1.35,Math.min(en/600,boy/470));if(hal=='ev')return{s:s*1.15,ox:yatay?.24:.38,oy:.66};return{s,ox:yatay?.27:.26,oy:yatay?.56:.55}}
function kamera(k){const h=hedefCam();if(hal=='surus'&&S)h.s*=1-Math.min(.16,Math.max(0,S.vx-250)/3200);for(const a of['s','ox','oy'])cam[a]+=(h[a]-cam[a])*k;if(S){cam.x=S.x;const y=S.y*.65+M.yuk(S.Y,S.x+120)*.35-25;cam.y+=(y-cam.y)*Math.min(1,k*2.4)}}
function hazirla(){const B=M.BOLUM[P.bolum];S=M.basla(P.bolum,{...P.sev},P.gun+P.bolum*100);R={n:B.arac};giydir();parca=[];yazi=[];leke=[];patlak=[];iz=[];sars=0;yavas=0;bitT=0;ates=0;for(let i=0;i<120;i++)M.adim(S,1/240);S.t=0;kap=C.kapi(P.bolum)}
function giydir(){R.a=C.arac(R.n,P.sev);R.t=C.teker(R.n,P.sev.tek);R.s=P.sev.silah?C.silah(P.sev.silah):null}
/* ---------- olaylar ---------- */
const uc=(r,X,Y,vx,vy,o={})=>{if(parca.length<110)parca.push({r,x:X,y:Y,vx,vy,a:Math.random()*6,w:(Math.random()-.5)*22,t:2.6,...o})};
const nok=(X,Y,vx,vy,f,b,s=.6,o={})=>{if(iz.length<170)iz.push({x:X,y:Y,vx,vy,f,b,t:s,T:s,g:1,...o})};
const rn=(a,b)=>a+Math.random()*(b-a);
function olay(ad,a,b,c,d,p){
 if(ad=='oldu'){const z=a,k=M.TUR[z.t],X=z.x,Y=z.y-z.h*.5;if(z.t=='kasa'){Ses.cal('kir');for(let i=0;i<5;i++)uc(C.parcaR('tahta',0),X+rn(-16,16),Y+rn(-16,16),b*.6+rn(-90,130),c*.7+rn(-190,40),{yer:1});}
  else if(z.t!='varil'){Ses.cal('ez',z.t=='dev');Ses.titre(z.t=='dev'?30:9);const s=z.t=='dev'?1.4:1;uc(C.parcaR('kafa',z.ren),X,Y-16*s,b*.8+rn(-60,120),c*1.3+rn(-190,-30),{s});uc(C.parcaR('govde',z.ren),X,Y,b*.7+rn(-60,60),c+rn(-90,40),{s});for(let i=0;i<2;i++){uc(C.parcaR('kol',z.ren),X,Y-8,b*.7+rn(-140,160),c+rn(-190,60),{s});if(z.t!='surun')uc(C.parcaR('bacak',z.ren),X,Y+14,b*.6+rn(-90,130),c*.6+rn(-140,40),{s})}
   for(let i=0;i<(z.t=='dev'?20:11);i++)nok(X,Y,b*.6+rn(-190,190),c*.6+rn(-230,90),i%3?'#6fc62e':'#b4f25a',rn(2.5,6.5),rn(.4,.8));leke.push({x:X+rn(-10,40),i:Math.random()*3|0,s:rn(.8,1.4)*s});if(leke.length>60)leke.shift();if(d=='ez'&&hal=='surus')bulas(z);if(z.t=='dev'&&!sakin){sars=Math.max(sars,9);yavas=.05}else if(!sakin)sars=Math.max(sars,3)}
  if(p>=6)yazi.push({x:X,y:Y-40,m:'+$'+p,t:.8,k:p>12?32:22})}
 else if(ad=='patla'){Ses.cal('pat');Ses.titre([40,20,60]);patlak.push({x:a,y:b,t:0});if(!sakin){sars=18;yavas=.06}for(let i=0;i<16;i++)nok(a,b,rn(-420,420),rn(-520,60),['#ffe14a','#ff8a1f','#4a3340'][i%3],rn(3,7),rn(.5,.9));for(let i=0;i<3;i++)uc(C.parcaR('sac',0),a,b,rn(-300,300),rn(-520,-200))}
 else if(ad=='ates'){Ses.cal('ates');ates=.05;R.hx=a.x;R.hy=a.y-a.h*.6;nok(a.x,a.y-a.h*.6,rn(20,120),rn(-90,20),'#b4f25a',4,.3)}
 else if(ad=='in'){Ses.cal('in',a);if(a>430){if(!sakin)sars=Math.max(sars,a/90);Ses.titre(14);for(const q of S.tek)for(let i=0;i<4;i++)toz(q.x,q.y+S.r)}}
 else if(ad=='govde'){Ses.cal('govde',a);for(let i=0;i<4;i++)nok(b,c-3,S.vx*.5+rn(-120,120),rn(-160,-20),'#ffe14a',2,.35)}
 else if(ad=='takla'||ad=='hava'){Ses.cal('para');yazi.push({x:S.x,y:S.y-90,m:(ad=='takla'?t.flip(a):t.air)+' +$'+b,t:1.5,k:34,f:'#ffe14a'})}}
/* balçık araca yapışır */
function bulas(z){const c=Math.cos(S.a),s=Math.sin(S.a),X=z.x-S.x,Y=z.y-z.h*rn(.3,.8)-S.y,lx=Math.min(S.A.on,c*X+s*Y),ly=-s*X+c*Y,q=R.a.getContext('2d');R.leke=(R.leke||0)+1;if(R.leke>34)return;q.save();q.globalCompositeOperation='source-atop';C.bas(q,C.leke[Math.random()*3|0],lx-rn(0,26),Math.max(-60,Math.min(14,ly)),rn(0,6),rn(.5,1.05));q.restore()}
const toz=(X,Y)=>nok(X,Y,rn(-110,20),rn(-60,-10),C.DUNYA[P.bolum].cizgi,rn(5,11),rn(.35,.7),{g:0,buyu:1});
/* ---------- çizim ---------- */
function serit(r,oran,Y,k){const w=C.KG;let X=-((cam.x*oran)%w);if(X>0)X-=w;const sol=-en*cam.ox/cam.s,sag=en*(1-cam.ox)/cam.s;X+=sol;while(X<sag){x.drawImage(r,X,Y-r.ay,w+1,r.h);X+=w}}
function ciz(){const s=cam.s*dpr,b=P.bolum,D=C.DUNYA[b],Y=S.Y,sx=sars>.4?rn(-sars,sars)*.5:0,sy=sars>.4?rn(-sars,sars)*.5:0;
 x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,g.width,g.height);const OX=en*cam.ox*dpr,OY=boy*cam.oy*dpr;
 /* uzak katmanlar */const k=en*dpr>1500?1.5:1.2,ufuk=70+(b?20:0),dy=-cam.y*.12;x.setTransform(s,0,0,s,OX,OY);
 serit(C.katmanR(b,0,k),.08,ufuk+dy*.3,0);serit(C.katmanR(b,1,k),.22,ufuk+30+dy*.7);x.fillStyle=D.orta;x.fillRect(-OX/s,ufuk+27+dy*.7,g.width/s,1200);serit(C.katmanR(b,2,k),.45,ufuk+50+dy*1.3);
 x.fillStyle=D.yakin;x.fillRect(-OX/s,ufuk+45+dy*1.3,g.width/s,1200);
 x.setTransform(s,0,0,s,OX+(sx-cam.x)*s,OY+(sy-cam.y)*s);const sol=cam.x-OX/s-30,sag=cam.x+(g.width-OX)/s+30,alt=cam.y+(g.height-OY)/s+30;
 /* süsler */const SU=C.SUS[b],a0=Math.floor(sol/330)-1;for(let i=a0;i*330<sag+150;i++){const h=((i*7919)%97+97)%97,X=i*330+h*2;if(h%5==4||X>-190&&X<230||X>Y.uz-200)continue;C.bas(x,SU[h%SU.length],X,M.yuk(Y,X)+5)}
 C.bas(x,kap,Y.uz,M.yuk(Y,Y.uz)+4);
 /* yol */const i0=Math.floor(sol/20)*20;x.beginPath();x.moveTo(i0,alt);for(let X=i0;X<=sag+20;X+=20)x.lineTo(X,M.yuk(Y,X));x.lineTo(sag+20,alt);x.closePath();const gr=x.createLinearGradient(0,cam.y,0,cam.y+420);gr.addColorStop(0,D.toprak[0]);gr.addColorStop(1,D.toprak[1]);x.fillStyle=gr;x.fill();
 x.fillStyle=D.tas;for(let i=Math.floor(sol/90);i*90<sag;i++){const h=((i*7331)%89+89)%89,X=i*90+h;x.beginPath();x.ellipse(X,M.yuk(Y,X)+38+h*2.6,9+h%13,6+h%6,h,0,TAU);x.fill()}
 x.lineJoin='round';x.lineCap='butt';const cizgi=(d,w,f)=>{x.beginPath();for(let X=i0;X<=sag+20;X+=20)x[X==i0?'moveTo':'lineTo'](X,M.yuk(Y,X)+d);x.strokeStyle=f;x.lineWidth=w;x.stroke()};cizgi(10,20,'#1d1020');cizgi(8,17,D.yol);cizgi(1.5,4,D.cizgi);
 for(const l of leke)if(l.x>sol&&l.x<sag)C.bas(x,C.leke[l.i],l.x,M.yuk(Y,l.x)+5,Math.atan(M.egim(Y,l.x)),l.s,l.s*.3);
 /* zombiler */for(let i=S.ilk;i<S.z.length;i++){const z=S.z[i];if(z.x>sag+40)break;if(z.oldu||z.x<sol-40)continue;const Yz=z.y||M.yuk(Y,z.x)-(z.kat?44:0);if(z.t=='kasa')C.bas(x,C.kasa,z.x,Yz+2,z.sik?Math.sin(zaman*40)*.04:0);else if(z.t=='varil')C.bas(x,C.varil,z.x,Yz+2);else{const h=M.TUR[z.t].hiz;C.bas(x,C.zombiR(z.t,z.ren,(z.ad||0)*(.6+h/70)*(z.sik?2.5:1)+z.s),z.x,Yz+3,0,z.yon,1)}}
 for(const p of parca)if(p.yer)parcaCiz(p);
 /* araç */const c=Math.cos(S.a),q=Math.sin(S.a);
 if(S.nit){const kk=P.sev.roket>2?2:1,l=S.A.arka-22-P.sev.roket*7;for(let i=0;i<kk;i++){const ly=(R.n?1:3)-i*17;C.bas(x,C.alev[zaman*30&1],S.x+c*l-q*ly,S.y+q*l+c*ly,S.a,rn(.9,1.15))}}
 x.fillStyle='#1d102055';const gy=M.yuk(Y,S.x);x.beginPath();x.ellipse(S.x,gy+4,Math.max(30,92-(gy-S.y)*.18),6,Math.atan(M.egim(Y,S.x)),0,TAU);x.fill();
 if(R.s){const lx=R.n?0:4,ly=S.A.ust-14,X=S.x+c*lx-q*ly,Y2=S.y+q*lx+c*ly;const h=S.mermi>0&&S.hedef&&hal=='surus'?Math.atan2(S.hedef.y-S.hedef.h*.6-Y2,S.hedef.x-X):S.a-.05;nisanA+=(h-nisanA)*.3;C.bas(x,R.s,X,Y2,nisanA);if(ates>0){const u=38+P.sev.silah*4,U=X+Math.cos(nisanA)*u,V=Y2+Math.sin(nisanA)*u;x.strokeStyle='#fff6b0';x.lineWidth=2.5;x.beginPath();x.moveTo(U,V);x.lineTo(R.hx,R.hy);x.stroke();x.fillStyle='#ffe14a';x.beginPath();x.arc(U,V,8,0,TAU);x.fill()}}
 C.bas(x,R.a,S.x,S.y,S.a);for(const w of S.tek)C.bas(x,R.t,w.x,w.y,w.rot);
 for(const p of parca)if(!p.yer)parcaCiz(p);
 for(const p of iz){const u=p.t/p.T;x.globalAlpha=p.buyu?u*.55:Math.min(1,u*2);x.fillStyle=p.f;x.beginPath();x.arc(p.x,p.y,p.buyu?p.b*(1.9-u):p.b*(.4+.6*u),0,TAU);x.fill()}x.globalAlpha=1;
 for(const p of patlak)C.bas(x,C.patlama[Math.min(5,p.t/.075|0)],p.x,p.y-20,p.x%6);
 x.textAlign='center';x.lineJoin='round';for(const y of yazi){x.globalAlpha=Math.min(1,y.t*3);x.font=`800 ${y.k}px "Saira Extra Condensed",sans-serif`;x.lineWidth=7;x.strokeStyle='#1d1020';x.strokeText(y.m,y.x,y.y);x.fillStyle=y.f||'#fff4e2';x.fillText(y.m,y.x,y.y)}x.globalAlpha=1}
const parcaCiz=p=>{x.globalAlpha=Math.min(1,p.t*2.5);C.bas(x,p.r,p.x,p.y,p.a,p.s||1);x.globalAlpha=1};
function efekt(dt){ates-=dt;if(sars>0){sars*=Math.pow(.86,dt*60);if(sars<.4)sars=0}
 for(const p of parca){p.t-=dt;p.vy+=900*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.w*dt;const h=M.yuk(S.Y,p.x)-5;if(p.y>h){p.y=h;if(p.vy>0)p.vy*=-.36;p.vx*=.72;p.w*=.6}}parca=parca.filter(p=>p.t>0&&p.x>cam.x-1100);
 for(const p of iz){p.t-=dt;if(p.g)p.vy+=800*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}iz=iz.filter(p=>p.t>0);for(const p of patlak)p.t+=dt;patlak=patlak.filter(p=>p.t<.45);for(const p of yazi){p.t-=dt;p.y-=44*dt;if(p.k>30)p.x+=(S.vx*.8)*dt}yazi=yazi.filter(p=>p.t>0)}
/* ---------- döngü: sabit adımlı fizik ---------- */
let onc=0,bir=0,gos='';const FA=1/240;
function kare(n){requestAnimationFrame(kare);let dt=Math.min(.045,(n-onc)/1000||0);onc=n;if(!S||document.hidden||!en)return;zaman+=dt;if(hal=='dur')return;
 const G=dt;if(yavas>0){yavas-=dt;dt*=.15}
 if(hal=='surus'){bir+=dt;while(bir>=FA){bir-=FA;M.adim(S,FA,olay);if(S.bitti&&!bitT){bitT=1e-6;R.son=S.bitti;R.m=S.x;if(S.bitti!='vardi'){S.gaz=S.fren=S.nitro=0}else{Ses.cal('kazan');S.nitro=0}}}
  if(bitT){bitT+=G;if(bitT>(R.son=='vardi'?1.4:.55))sonuc()}
  for(const w of S.tek)if(w.yer&&w.kay>150&&Math.random()<.5)toz(w.x-8,w.y+S.r-3);
  gosterge()}
 else{for(let i=0;i<S.z.length;i++){const z=S.z[i];if(z.x>1300)break;if(!M.TUR[z.t].esya){z.ad=(z.ad||0)+dt;z.yon=-1;if(z.x>330)z.x-=M.TUR[z.t].hiz*.5*dt}}}
 efekt(dt);kamera(Math.min(1,G*(hal=='surus'?4:7)));ciz();Ses.motor(hal=='surus'&&!bitT?Math.max(0,S.tek[0].om*S.r/S.A.hiz[3]):-1,S.gaz&&S.yakit>0?1:0,S.nit)}
function gosterge(){const y=S.yakit/S.depo,a=[(y*100|0),S.x/300|0,Math.round(S.para),S.mermi,(S.roket*20|0)].join();if(a==gos)return;gos=a;$('yakit').firstChild.style.transform=`scaleX(${y.toFixed(3)})`;$('yakit').classList.toggle('az',y<.25);$('yolc').firstChild.style.transform=`scaleX(${Math.max(0,Math.min(1,S.x/S.Y.uz)).toFixed(3)})`;$('para').textContent='$'+Math.round(S.para+Math.max(0,S.x)/38*M.YOLPARA);if(P.sev.silah)$('mermi').textContent=t.ammo+' '+S.mermi;if(P.sev.roket)$('nitro').firstChild.style.transform=`scaleY(${(S.roket/S.roketMax).toFixed(3)})`;
 const h=!P.ogren&&S.x<260?t.h1:P.ogren<2&&S.x>900&&S.x<2600?t.h2:P.sev.roket&&P.ogren<3&&S.x<1200?t.h3:'';if(h!=uyari){uyari=h;$('ipucu').textContent=h}}
/* ---------- sahneler ---------- */
function goster(h){hal=h;for(const[i,k]of[['ev','ev'],['garaj','garaj'],['surus','surus']])$(i).hidden=h!=k;$('perde').hidden=true;$('app').dataset.hal=h}
function yolaCik(){Ses.uyan();hazirla();goster('surus');birakHepsi();gos='';uyari='';$('ipucu').textContent='';$('nitro').hidden=!P.sev.roket;$('mermi').hidden=!P.sev.silah;$('yolc').lastChild.style.left=P.en/M.BOLUM[P.bolum].uz*100+'%'}
function garaj(){hazirla();goster('garaj');$('gun').textContent=t.day+' '+P.gun;$('gpara').textContent='$'+P.para;$('sur').textContent=t.drive;const A=M.ARAC[R.n];
 $('kart').replaceChildren(...M.PARCA.map(p=>{const s=P.sev[p],f=A.fiyat[p][s],b=el('button',f<=P.para?'al':''),u=el('u');b.id='k-'+p;for(let i=0;i<3;i++)u.append(el('i',i<s?'d':''));b.append(C.simge(p,R.n,Math.min(3,s+1)),el('b','',t[p]),u,el('span','',f?'$'+f:t.max));b.disabled=!(f<=P.para);b.setAttribute('aria-label',`${t[p]} ${s}/3 ${f?'$'+f:t.max}`);b.onclick=()=>{P.para-=f;P.sev[p]++;yaz();Ses.uyan();Ses.cal('al');Ses.titre(15);garaj();for(let i=0;i<14;i++)nok(S.x+rn(-70,70),S.y+rn(-40,10),rn(-160,160),rn(-240,0),'#ffe14a',rn(2,4),.5)};return b}));kamera(cam.s>1?.0:.5)}
const dug=(y,f,s='ana')=>{const b=el('button',s,y);b.onclick=()=>{Ses.uyan();Ses.cal('tik');f()};return b};
const pencere=(...p)=>{$('kutu').replaceChildren(...p);$('perde').hidden=false};
function sonuc(){hal='son';$('surus').hidden=true;const m=Math.max(0,Math.min(S.Y.uz,R.m)/38|0),yol=Math.round(m*M.YOLPARA),ek=Math.round(S.para),top=yol+ek,uz=M.BOLUM[P.bolum].uz,yeni=m>P.en;P.para+=top;P.en=Math.max(P.en,m);P.ogren=Math.min(3,P.ogren+1+(P.sev.roket?1:0));if(R.son=='vardi'){yaz();return vardi(top)}
 P.gun++;yaz();Ses.cal('bit');const h=el('div','har'),i=el('i'),u=el('u'),d=el('dl');i.style.width=`calc(${m/uz*100}% - 3px)`;u.style.left=P.en/uz*100+'%';h.append(i,u);const sat=(a,b,c)=>d.append(el('dt',c||'',a),el('dd',c||'',b));sat(t.dist,`${m} / ${uz} m`);sat(t.kill,S.olen);sat(t.road,'$'+yol);sat(t.extra,'$'+ek);sat(t.total,'$'+top,'top');
 pencere(el('h2','',yeni&&P.gun>2?t.rekor:t[R.son]),h,d,dug(t.garage,garaj))}
function vardi(top){const g=P.gun;if(P.bolum==0)pencere(el('h2','',t.v1),el('p','',t.v1p(g)),el('p','','+$'+top),dug(t.next,()=>{P={...P,...YENI(),bolum:1,para:Math.min(P.para,250)};yaz();olc();garaj()}));
 else pencere(el('h2','',t.v2),el('p','',t.v2p(g)),dug(t.citya,()=>{P.gun++;yaz();garaj()}),dug(t.again,()=>{P={...P,...YENI()};yaz();olc();evAc()},'iki'))}
function yazilar(){t=DIL[P.dil];document.documentElement.lang=P.dil;$('slogan').textContent=t.slogan;$('basla').textContent=P.gun>1||P.bolum?t.go:t.play;$('dil').textContent=P.dil=='tr'?'EN':'TR';$('dil').setAttribute('aria-label',P.dil=='tr'?'English':'Türkçe');$('gaz').lastChild.textContent=t.gas;$('fren').lastChild.textContent=t.brake;$('nitro').lastChild.textContent=t.boost;$('yakit').lastChild.textContent=t.fuel;$('dur').setAttribute('aria-label',t.pause);$('ses').setAttribute('aria-label',t.sound);$('ses').innerHTML='<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/>'+(P.ses?'<path d="M17 9a4 4 0 0 1 0 6"/>':'<path d="M17 9.5l5 5M22 9.5l-5 5"/>')+'</svg>';Ses.ac(!!P.ses)}
function evAc(){hazirla();goster('ev');yazilar()}
$('basla').onclick=()=>{Ses.uyan();Ses.cal('tik');P.gun>1||P.bolum?garaj():yolaCik()};$('sur').onclick=yolaCik;
$('dil').onclick=()=>{P.dil=P.dil=='tr'?'en':'tr';yaz();yazilar()};$('ses').onclick=()=>{P.ses=P.ses?0:1;yaz();yazilar()};
const durdur=()=>{if(hal!='surus'||bitT)return;hal='dur';Ses.motor(-1,0,0);birakHepsi();pencere(el('h2','',t.pause),dug(t.resume,()=>{$('perde').hidden=true;hal='surus'}),dug(t.quit,()=>{R.son='birak';R.m=S.x;sonuc()},'iki'))};$('dur').onclick=durdur;
document.addEventListener('visibilitychange',()=>{if(document.hidden)durdur()});
/* ---------- pedallar ve klavye ---------- */
const BAS=[['gaz','gaz'],['fren','fren'],['nitro','nitro']];function pedal(k,v){if(S&&hal=='surus'&&!bitT)S[k]=v;$(k).classList.toggle('bas',!!v)}
const birakHepsi=()=>BAS.forEach(([k])=>{if(S)S[k]=0;$(k).classList.remove('bas')});
for(const[i,k]of BAS){const b=$(i);b.onpointerdown=e=>{e.preventDefault();Ses.uyan();try{b.setPointerCapture(e.pointerId)}catch(_){}pedal(k,1)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>pedal(k,0);b.oncontextmenu=e=>e.preventDefault()}
const TUS={ArrowRight:'gaz',KeyD:'gaz',ArrowUp:'gaz',KeyW:'gaz',ArrowLeft:'fren',KeyA:'fren',ArrowDown:'fren',KeyS:'fren',Space:'nitro',ShiftLeft:'nitro'};
addEventListener('keydown',e=>{const k=TUS[e.code];if(k&&hal=='surus'){e.preventDefault();if(!e.repeat){Ses.uyan();pedal(k,1)}}else if(e.code=='Escape')durdur()});addEventListener('keyup',e=>{const k=TUS[e.code];if(k)pedal(k,0)});addEventListener('blur',birakHepsi);
yazilar();evAc();olc();cam.y=S.y-60;const goz=new ResizeObserver(olc);goz.observe($('app'));requestAnimationFrame(kare);
window.__lg={get d(){return{S,P,hal,cam,R}},kur(o){P={...P,...YENI(),...o,sev:{...M.SEV0(),...o.sev}};yazilar();evAc();olc()},garaj,yolaCik};
}
