/* Plum Hollow görüntüsü. Nesneler Blender'da modellenip render edildi (arac/model), g/ klasöründeki sayfalardan basılır. İzometrik, 1 kare 64x32. */
const Cizim=(()=>{
const TAU=Math.PI*2,K='#3a2416',Rs=Resimler;
const yap=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c};
const P=(x,y,z=0)=>[(x-y)*32,(x+y)*16-z];
const cok=(x,p,f,cz=K,k=1.6)=>{x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](q[0],q[1]));x.closePath();if(f){x.fillStyle=f;x.fill()}if(cz){x.strokeStyle=cz;x.lineWidth=k;x.stroke()}};
const yol=(x,d,f,cz=K,k=1.6)=>{const p=new Path2D(d);if(f){x.fillStyle=f;x.fill(p)}if(cz){x.strokeStyle=cz;x.lineWidth=k;x.stroke(p)}};
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
/* ---------- yükleme ---------- */
const Y={},Z={};function yukle(ilerle=()=>{}){let n=0;const L=[...Array(Rs.sayfa).keys()].map(i=>['sayfa'+i,Y,i]).concat(Object.keys(Rs.zemin).map(k=>['zemin_'+k,Z,k]));return Promise.all(L.map(([a,h,k])=>new Promise((t,r)=>{const im=new Image();im.onload=()=>{h[k]=im;ilerle(++n/L.length);t()};im.onerror=()=>r(new Error(a));im.src='g/'+a+'.webp'})))}
const kr={};const kare=(a,z=1)=>{const n=a+z;if(kr[n])return kr[n];const[i,x,y,w,h,ax,ay,s]=Rs.kare[a];return kr[n]={im:Y[i],x,y,W:w,H:h,ax:ax*z,ay:ay*z,w:w/s*z,h:h/s*z}};
/* r: kare; r.ust üstüne aynı çapayla basılır, r.ef hareketli süs, r.yat ekinin rüzgârda eğilmesi */
const bas1=(x,r,X,Y_,s)=>x.drawImage(r.im,r.x,r.y,r.W,r.H,X-r.ax*s,Y_-r.ay*s,r.w*s,r.h*s);
const bas=(x,r,X,Y_,s=1)=>{if(r.alt)bas1(x,r.alt,X,Y_,s);if(r.yat){x.save();x.translate(X,Y_+16*s);x.transform(1,0,r.yat,1,0,0);bas1(x,r,0,-16*s,s);x.restore()}else bas1(x,r,X,Y_,s);if(r.ust)bas1(x,r.ust,X+(r.kx||0)*s,Y_+(r.ky||0)*s,s);if(r.ef){x.save();x.translate(X,Y_);x.scale(s,s);r.ef(x);x.restore()}};
/* ---------- hareketli süsler ---------- */
let dmR=null;const dm=()=>dmR||(dmR=(()=>{const c=yap(64,64),x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'#fffaf2d0');g.addColorStop(.5,'#f3eee680');g.addColorStop(1,'#efe9e000');x.fillStyle=g;x.fillRect(0,0,64,64);return c})());
const duman=(a,b)=>x=>{const T=performance.now()/1000;for(let i=0;i<5;i++){const u=(T*.22+i/5+a*.01)%1,s=9+u*24;x.globalAlpha=.55*Math.sin(Math.min(1,u*5)*1.57)*(1-u);x.drawImage(dm(),a-s/2+Math.sin(u*4+i)*4+u*9,b-u*46-s/2,s,s)}x.globalAlpha=1};
const ates=(a,b)=>x=>{const T=performance.now()/1000,s=46+Math.sin(T*9)*4+Math.sin(T*23)*2;x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.75;x.drawImage(isik(),a-s/2,b-s/2,s,s);x.restore()};
const fiskiye=x=>{const T=performance.now()/1000,[a,b]=P(1.5,1);x.save();x.globalAlpha=.8;x.fillStyle='#eefaff';const D=(r0,h0,r1,h1,n,u0)=>{for(let i=0;i<n;i++){const A=i/n*TAU+u0;for(let j=0;j<5;j++){const u=(T*1.15+j/5+i*.13)%1,r=r0+(r1-r0)*u,h=h0+(h1-h0)*u*u+Math.sin(u*Math.PI)*7*(1-u);x.fillRect(a+Math.cos(A)*r-.8,b+Math.sin(A)*r*.5-h,1.6,2.6)}}};D(2,47,8,40,6,0);D(9.5,41,18,28,9,.3);D(20,28,34,10,12,.1);x.restore()};
const EF={ev:duman(-2+(.9-.74)*32,-0+(1.64)*16-89-0),firin:duman((.59-.57)*32,(1.16)*16-81),mandira:0,mutfak:duman((.57-.55)*32,(1.12)*16-76)},ATES=P(1.32,1.78,12);
const DON={ev:4,degirmen:3.2,golet:9,degirmenk:2.4},BOY={ev:92,ambar:80,pano:62,tezgah:66,tarla:8,degirmen:100,firin:84,mandira:72,mutfak:78,dokuma:72,kumes:44,ahir:46,agil:46,cicek:22,saman:32,korkuluk:56,elma:66,golet:16,cesme:52,degirmenk:80,saat:136,sahne:100,temel:44};
const EB=k=>Mantik.BINA[k]||{en:3,boy:2};
function resim(k,f=0,on=false){const r=kare(k);if(k=='degirmen')return{...r,ust:kare('degirmen_kol'+(on?((Math.floor(f*32)%8)+8)%8:0))};if(k=='degirmenk')return{...r,ust:kare('cark'+((Math.floor(f*12)%4)+4)%4)};if(k=='golet'){const[a,b]=P(1,1);return{...r,ust:kare('ordek',.8),kx:a+Math.sin(f*TAU)*20,ky:b+Math.cos(f*TAU*2)*4}}if(k=='elma'&&!on)return kare('elma0');if(k=='cesme')return{...r,ef:fiskiye};if(k=='ev')return{...r,ef:EF.ev};if(on&&k=='firin')return{...r,ef:x=>{EF.firin(x);ates(...ATES)(x)}};if(on&&k=='mutfak')return{...r,ef:EF.mutfak};return r}
const YAT=[0,.022,0,-.022];
function ekin(k,ev,w=0,yat){return{...kare(ev?k+ev:'fide'),alt:kare('tarla'),yat:ev?(yat??YAT[w]):0}}
const HB={tavuk:1.22,inek:.95,koyun:1.12,kopek:1.2};const hayvan=(ad,k,yon=1)=>kare(ad+k+(yon<0?'l':'r'),HB[ad]);
const agilOnu=()=>kare('agil_on'),kisi=(i,k)=>kare('kisi'+i+k,.95),kamyon=(yon,dolu)=>kare(yon<0?'kamyon_don':dolu?'kamyon_dolu':'kamyon_bos');
/* ---------- menü resimleri ---------- */
const sigR=(L,w,h,p=0)=>{const c=yap(w*2,h*2),x=c.getContext('2d');let a=1e9,b=1e9,A=-1e9,B=-1e9;for(const[r,X,Y_]of L){a=Math.min(a,X-r.ax);b=Math.min(b,Y_-r.ay);A=Math.max(A,X-r.ax+r.w);B=Math.max(B,Y_-r.ay+r.h)}const s=Math.min((w-p)*2/(A-a),(h-p)*2/(B-b));x.imageSmoothingQuality='high';x.translate(w-(a+A)/2*s,h-(b+B)/2*s);x.scale(s,s);for(const[r,X,Y_]of L)bas1(x,r,X,Y_,1);return c};
const smR={};const simge=(k,b=48)=>smR[k+b]||(smR[k+b]=sigR([[k=='ambar'?kare('ambar'):kare('i_'+k),0,0]],b,b,b*.06));
const tuval=r=>{const c=yap(r.width,r.height);c.getContext('2d').drawImage(r,0,0);return c},simgeE=(k,b)=>tuval(simge(k,b));
const kucuk=(k,w,h)=>{const T=Mantik.BINA[k],L=[[kare(k),0,0]];if(k=='degirmen')L.push([kare('degirmen_kol0'),0,0]);if(k=='degirmenk')L.push([kare('cark0'),0,0]);if(k=='golet')L.push([kare('ordek',.8),...P(1,1)]);if(T&&T.hay){for(const[a,b,d]of[[1.8,.8,1],[2.35,1.2,-1]])L.push([hayvan(T.hay,0,d),...P(a,b,2)]);L.push([agilOnu(),0,0])}return sigR(L,w,h,2)};
const hayE=ad=>sigR([[hayvan(ad,0),0,0]],40,40,2),kamyonE=(w=48,h=40)=>sigR([[kamyon(1,1),0,0]],w,h);
const ptR={};const portre=i=>{const c=ptR[i]||(ptR[i]=(()=>{const c=yap(120,120),x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,120);g.addColorStop(0,['#ffe9b8','#cfeaf6','#ffdcc8','#e2f1c4'][i]);g.addColorStop(1,['#f2c873','#8fc6df','#f0a988','#b3d282'][i]);x.beginPath();x.arc(60,60,58,0,TAU);x.fillStyle=g;x.fill();x.clip();const r=kare('portre'+i),s=108/r.w*(i==1?1.06:.98);x.imageSmoothingQuality='high';x.drawImage(r.im,r.x,r.y,r.W,r.H,60-r.w*s/2,8,r.w*s,r.h*s);return c})());return tuval(c)};
/* ---------- zemin ---------- */
const ZS=1.5,ZX=1050,ZY=420,ZW=2100,ZH=1560;let zm=null,tmp=null;const YOL=[17.3,19.1],irm=v=>19.7+Math.sin(v*.45)*.5;
const desen=(x,k)=>{const p=x.createPattern(Z[k],'repeat'),s=Rs.zemin[k][0]/Z[k].width;p.setTransform(new DOMMatrix().scale(s,s));return p};
/* maske düşük çözünürlükte çizilip büyütülür: kenarlar kendiliğinden yumuşar */
function ortu(x,k,ciz,al=1,koyu){const q=.16,m=yap(ZW*q,ZH*q),y=m.getContext('2d');y.setTransform(q,0,0,q,ZX*q,ZY*q);y.fillStyle=y.strokeStyle='#000';y.lineJoin=y.lineCap='round';ciz(y);const c=tmp||(tmp=yap(ZW*ZS,ZH*ZS)),z=c.getContext('2d');z.setTransform(1,0,0,1,0,0);z.globalCompositeOperation='source-over';z.clearRect(0,0,c.width,c.height);z.setTransform(ZS,0,0,ZS,ZX*ZS,ZY*ZS);z.fillStyle=koyu||desen(z,k);z.fillRect(-ZX,-ZY,ZW,ZH);z.globalCompositeOperation='destination-in';z.imageSmoothingQuality='high';z.drawImage(m,-ZX,-ZY,ZW,ZH);x.globalAlpha=al;x.drawImage(c,-ZX,-ZY,ZW,ZH);x.globalAlpha=1}
const poli=(y,p)=>{y.beginPath();p.forEach((q,i)=>y[i?'lineTo':'moveTo'](...P(...q)));y.closePath();y.fill()};
function zemin(S){const c=zm||(zm=yap(ZW*ZS,ZH*ZS)),x=c.getContext('2d'),R=rnd(4242),A=Mantik.ALAN[S.alan],dal=(v,f)=>Math.sin(v*2.1+f)*.07+Math.sin(v*5.3+f*2)*.04;x.setTransform(ZS,0,0,ZS,ZX*ZS,ZY*ZS);x.fillStyle=desen(x,'cim');x.fillRect(-ZX,-ZY,ZW,ZH);
 /* orman tabanı */ortu(x,'orman',y=>{poli(y,[[-22,-22],[17.4,-22],[17.2,16.6],[-22,16.6]]);poli(y,[[22,-22],[44,-22],[44,44],[22.4,44]]);poli(y,[[-22,25.4],[17,25.4],[17,44],[-22,44]])},.9);
 /* çiftlik çimi */ortu(x,'cim',y=>poli(y,[[A.x-.5,A.y-.5],[A.X+1.5,A.y-.5],[A.X+1.5,A.Y+1.6],[A.x-.5,A.Y+1.6]]));
 for(let i=0;i<90;i++){const a=-ZX+R()*ZW,b=-ZY+R()*ZH,r=70+R()*150,g=x.createRadialGradient(a,b*2,0,a,b*2,r);x.save();x.scale(1,.5);g.addColorStop(0,R()>.5?'#f4f08a22':'#1f4a2426');g.addColorStop(1,'#00000000');x.fillStyle=g;x.fillRect(a-r,b*2-r,r*2,r*2);x.restore()}
 /* yol, meydan, geçitler */const yolk=(y,g=0)=>{const p=[];for(let u=-24;u<=46;u+=.4)p.push([u,YOL[0]-.1-g+dal(u,1)]);for(let u=46;u>=-24;u-=.4)p.push([u,YOL[1]+.1+g+dal(u,4)]);poli(y,p);poli(y,[[6.75-g,A.Y+.9],[8.85+g,A.Y+.9],[9.05+g,17.6],[6.55-g,17.6]]);poli(y,[[7.5-g,18.9],[9.1+g,18.9],[9.1+g,20.6],[7.5-g,20.6]])};
 ortu(x,0,y=>yolk(y,.16),.32,'#3a2a12');ortu(x,'toprak',y=>yolk(y));ortu(x,0,y=>{y.lineWidth=11;for(const v of[YOL[0]+.45,YOL[1]-.5]){y.beginPath();y.moveTo(...P(-24,v));y.lineTo(...P(46,v));y.stroke()}},.13,'#4a2c10');
 ortu(x,0,y=>poli(y,[[.1,19.95],[16.3,19.95],[16.3,24.45],[.1,24.45]]),.4,'#3a2a12');ortu(x,'meydan',y=>poli(y,[[.25,20.1],[16.15,20.1],[16.15,24.3],[.25,24.3]]));
 /* ırmak */const ir=g=>y=>{y.beginPath();for(let v=-18;v<=48;v+=.5)y[v>-18?'lineTo':'moveTo'](...P(irm(v)+dal(v,2)*.8,v));y.lineWidth=g;y.stroke()};ortu(x,0,ir(120),.25,'#3a2a12');ortu(x,'toprak',ir(108));ortu(x,0,ir(92),.5,'#1c3a34');ortu(x,'su',ir(84));ortu(x,0,ir(38),.28,'#0b3a58');
 const S_=[];for(let v=-17;v<47;v+=.42)for(const s of[-1,1]){if(v>16.6&&v<19.9)continue;const u=irm(v)+s*(1.02+R()*.22);S_.push([u,v+R()*.3,R()>.45?'tas'+(R()*3|0):'ot'+(R()*4|0)*2,.75+R()*.6])}
 for(let u=-22;u<44;u+=.34)for(const[v,s]of[[YOL[0]-.16,-1],[YOL[1]+.16,1]]){if(R()<.25||u>6.4&&u<9.2||u>17.6&&u<22||s>0&&u>0&&u<16.4)continue;S_.push([u+R()*.2,v+s*R()*.16,'ot'+(R()<.86?(R()*4|0)*2:(R()*8|0)),.5+R()*.4])}
 for(let i=0;i<620;i++){const a=-16+R()*48,b=-14+R()*44,ic=a>A.x-.4&&b>A.y-.4&&a<A.X+1.4&&b<A.Y+1.4;if(b>16.5&&b<24.9||a>17.6&&a<22)continue;if(ic&&i%4)continue;S_.push([a,b,R()<.06&&!ic?'cali':R()<.05?'tas'+(R()*3|0):'ot'+(R()*8|0),ic?.5+R()*.25:.65+R()*.5])}
 for(let i=0;i<46;i++){const e=i%4,u=e<2?.1+R()*16:[.1,16.25][e-2],v=e<2?[19.98,24.42][e]:20+R()*4.4;if(e==0&&u>7.2&&u<9.4)continue;S_.push([u,v,'ot'+(R()*8|0),.5+R()*.4])}
 S_.push([17.85,17.24,'kopru',1]);for(const[a,b,w]of agacL(S))if(!w)S_.push([a,b,0,1]);S_.sort((p,q)=>p[0]+p[1]-q[0]-q[1]);x.imageSmoothingQuality='high';for(const[a,b,k,s]of S_)k===0?agacBas(x,a,b):bas1(x,kare(k),...(k=='kopru'?P(a,b):P(a-.5*s,b-.5*s)),s);
 for(let a=A.x;a<=A.X;a++)bas1(x,kare('citx'),...P(a,A.y-.05),1);for(let b=A.y;b<=A.Y;b++)bas1(x,kare('city'),...P(A.x-.05,b),1);tmp=null;return c}
/* bulut gölgesi ve kelebekler */
let blR=null;const bulut=(x,T)=>{if(!blR){blR=yap(256,128);const y=blR.getContext('2d');for(const[a,b,r]of[[90,62,52],[140,54,58],[180,72,44],[60,76,34]]){const g=y.createRadialGradient(a,b,4,a,b,r);g.addColorStop(0,'#1d4a3a');g.addColorStop(1,'#1d4a3a00');y.fillStyle=g;y.fillRect(0,0,256,128)}}x.globalAlpha=.13;for(let i=0;i<4;i++){const u=(T*.006+i*.27)%1;x.drawImage(blR,-1250+u*2300,-330+i*300+Math.sin(i*5)*70,620,310)}x.globalAlpha=1};
const kelebek=(x,T,i,a,b)=>{const u=T*.5+i*2.1,[p,q]=P(a+Math.sin(u)*2.2+Math.sin(u*2.7)*.5,b+Math.cos(u*.8)*1.9),Y_=q-26-Math.sin(u*3.1)*9,k=Math.abs(Math.sin(T*11+i));x.fillStyle=['#ff9ac2','#ffd24a','#8fc8ff'][i%3];for(const s of[-1,1]){x.beginPath();x.ellipse(p+s*3*k,Y_-1.6,3.6*k+.4,4.2,s*.5,0,TAU);x.ellipse(p+s*2.4*k,Y_+2.6,2.6*k+.4,2.8,s*-.4,0,TAU);x.fill()}x.fillStyle='#5b3427';x.fillRect(p-.7,Y_-4,1.4,8)};
/* suyun pırıltısı */
const piril=(x,T,gor)=>{x.strokeStyle='#ffffff';x.lineWidth=1.3;x.lineCap='round';for(let i=0;i<34;i++){const v=-14+i*1.75+((T*.16)%1.75),u=irm(v)+Math.sin(i*7.7)*.62,[p,q]=P(u,v);if(v>16.6&&v<19.9||!gor(p,q))continue;x.globalAlpha=.42*Math.max(0,Math.sin(T*1.1+i*2.3));x.beginPath();x.moveTo(p-7,q+1);x.quadraticCurveTo(p,q-2,p+7,q);x.stroke()}x.globalAlpha=1};
/* ağaçlar: w=1 olanlar oyunda önde çizilir */
let agO=null;function agacL(S){const A=Mantik.ALAN[S.alan];if(agO&&agO.a==S.alan)return agO.L;const R=rnd(909),L=[];for(let a=-13;a<30;a+=1.55)for(let b=-13;b<30;b+=1.55){const u=a+R()*.9,v=b+R()*.9,q=R();if(v>15.6&&v<25.6||u>16.9&&u<23)continue;const ic=u>-.8&&v>-.8&&u<17&&v<17;if(ic){if(u>A.x-.9&&u<A.X+1.8&&v>A.y-.9&&v<A.Y+1.9)continue;if(q>.74)continue}else if(q>.64)continue;L.push([u,v,u>A.X&&v>=A.y-1&&v<A.Y+2&&u<A.X+5?1:0])}L.sort((p,q)=>p[0]+p[1]-q[0]-q[1]);agO={a:S.alan,L};return L}
const AT=['agac1','cam1','agac2','agac3','cam2','agac1','agac3','agac4','cam1','agac2'];function agacBas(x,a,b){const h=(Math.abs(a*7.3+b*13.7)*10|0)%10,s=.98+((a*31+b*17)*10&7)*.05;bas1(x,kare(AT[h]),...P(a-.5*s,b-.5*s),s)}
const onCit=(x,S)=>{const A=Mantik.ALAN[S.alan];for(let b=A.y;b<=A.Y;b++)bas1(x,kare('city'),...P(A.X+1.05,b),1);for(let a=A.x;a<=A.X;a++)if(a<6||a>8)bas1(x,kare('citx'),...P(a+(a>8?-.05:0),A.Y+1.05),1)};
let isR=null;const isik=()=>isR||(isR=(()=>{const c=yap(128,128),x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'#ffe9a8');g.addColorStop(.4,'#ffb45a66');g.addColorStop(1,'#ff9a3a00');x.fillStyle=g;x.fillRect(0,0,128,128);return c})());
return{TAU,K,P,cok,yol,yukle,kare,resim,ekin,hayvan,hayE,portre,kisi,agilOnu,bas,simge,simgeE,kucuk,kamyon,kamyonE,zemin,piril,bulut,kelebek,agacL,agacBas,onCit,isik,BOY,DON,ZX,ZY,ZW,ZH,EB,yap}})();
