/* node simge-birles.js <simge.py klasörü>: inek + çiftlik + ekinler + "Plum Hollow" logosu -> Android simgeleri ve magaza/ciftlik/simge-512.png */
const{chromium}=require('playwright'),fs=require('fs'),path=require('path'),d=process.argv[2],K=path.join(__dirname,'../../'),R=K+'android/app/src/main/res/';
const b64=f=>fs.readFileSync(f).toString('base64'),I={};for(const f of fs.readdirSync(d))if(/^(on|arka|u_\w+)\.png$/.test(f))I[f.slice(0,-4)]=b64(d+'/'+f);
(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.setContent(`<style>@font-face{font-family:Gr;font-weight:100 900;src:url(data:font/woff2;base64,${b64(K+'f/grandstander-latin.woff2')})}</style><p style="font:900 20px Gr">Plum`);
await p.addScriptTag({path:__dirname+'/logo.js'});await p.evaluate(async I=>{await document.fonts.load('900 100px Gr');window.G={};for(const k in I){const g=new Image();g.src='data:image/png;base64,'+I[k];await g.decode();G[k]=g}
const N=2;  // iç çizim 512*N
window.tuval=(w)=>{const c=document.createElement('canvas');c.width=c.height=w;const x=c.getContext('2d');x.imageSmoothingQuality='high';return[c,x]};
window.arka=()=>{const V=768*N,[c,x]=tuval(V);x.scale(N,N);x.translate(128,128);const g=x.createLinearGradient(0,0,0,330);g.addColorStop(0,'#1f97f0');g.addColorStop(1,'#c4efff');x.fillStyle=g;x.fillRect(-128,-128,768,768);
 x.save();x.translate(256,190);for(let i=0;i<16;i++){x.fillStyle='#ffffff30';x.beginPath();x.moveTo(0,0);x.arc(0,0,640,i*Math.PI/8+.1,(i+.5)*Math.PI/8+.1);x.fill()}const q=x.createRadialGradient(0,0,20,0,0,300);q.addColorStop(0,'#fffbd8e0');q.addColorStop(1,'#fffbd800');x.fillStyle=q;x.fillRect(-400,-400,800,800);x.restore();
 x.filter='blur('+.9*N+'px)';x.drawImage(G.arka,-128,-128,768,768);x.filter='none';
 const a=x.createLinearGradient(0,330,0,540);a.addColorStop(0,'#1d6b1000');a.addColorStop(1,'#1d6b1099');x.fillStyle=a;x.fillRect(-128,330,768,310);return c};
const urun=(x,k,cx,cy,s,a=0,ay=1)=>{x.save();x.translate(cx,cy);x.rotate(a);x.scale(ay,1);x.shadowColor='#12300a90';x.shadowBlur=10*N;x.shadowOffsetY=5*N;x.drawImage(G['u_'+k],-s/2,-s/2,s,s);x.restore()};
window.on=()=>{const[c,x]=tuval(768*N);x.scale(N,N);x.translate(128,128);
 urun(x,'aycicek',447,262,132,.12);urun(x,'misir',62,262,170,-.55,-1);
 {const s=.74,[t,y]=tuval(768*N);y.scale(N,N);y.drawImage(G.on,0,0,768,768);const h=440+128;y.globalCompositeOperation='destination-out';y.fillRect(0,h+90,768,300);
 x.save();x.shadowColor='#0c2a08a0';x.shadowBlur=16*N;x.shadowOffsetY=6*N;x.translate(256,-36);x.scale(s,s);x.drawImage(t,-384,-128,768,768);x.restore()}
 urun(x,'kabak',72,352,158,-.06);urun(x,'cilek',438,362,140,.1);
 logoCiz(x,N);return c};
window.cikti=(n,k,s,dy)=>{const[c,x]=tuval(n);if(k&1)x.drawImage(arka(),...(s?[0,0,768*N,768*N]:[128*N,128*N,512*N,512*N]),0,0,n,n);if(k&2){const o=on();if(!s)x.drawImage(o,128*N,128*N,512*N,512*N,0,0,n,n);else{const w=n*s;x.drawImage(o,(n-w)/2,(n-w)/2+n*dy,w,w)}}return c.toDataURL().split(',')[1]}},I);
const yaz=async(f,...a)=>fs.writeFileSync(f,Buffer.from(await p.evaluate(a=>cikti(...a),a),'base64')),S=.8,D=-.006;
await yaz(R+'drawable-nodpi/simge_arka.png',432,1,1,0);await yaz(R+'drawable-nodpi/simge_on.png',432,2,S,D);await yaz(R+'mipmap-xxhdpi/simge.png',144,3);await yaz(K+'../magaza/ciftlik/simge-512.png',512,3);await yaz(d+'/uyar.png',1296,3,S,D);await b.close()})();
