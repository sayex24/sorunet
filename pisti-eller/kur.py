"""Elli deneme sürümünü ../pisti'den üretir; pisti'ye dokunmaz. python3 kur.py <web klasörü>"""
import sys,shutil,pathlib
K=pathlib.Path(__file__).parent;P=K.parent/'pisti';H=pathlib.Path(sys.argv[1]);H.mkdir(parents=True,exist_ok=True)
for f in['mantik.js','ag.js','ses.js','ayar.js']:shutil.copy(P/f,H/f)
for d in'gf':shutil.copytree(P/d,H/d,dirs_exist_ok=True)
shutil.copy(K/'eller.js',H/'eller.js')
s=(P/'oyun.js').read_text()
def r(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
# kart yerini hatırla, elleri kur ve yerleştir
r("put=(k,x,y,r,o,z,ac)=>{const c=M.E.k[k];","put=(k,x,y,r,o,z,ac)=>{const c=M.E.k[k];c.q=[x,y,r,o];")
r("c.kid=id;c.onclick=()=>at(c.kid);m.E.k[id]=c;m.E.kt.append(c)}}","c.kid=id;c.onclick=()=>at(c.kid);m.E.k[id]=c;m.E.kt.append(c)}const v=[];v[m.ben]=avOk(S.av);v[1-m.ben]=avOk(m.av);EL.kur(m.E.kt,v,m.ben,W,H,m.G)}")
r("M.E.sy.textContent=s.d.length+","EL.yer(L_.map(l=>l.length),W,H,G);M.E.sy.textContent=s.d.length+")
# elde yelpaze: ortadaki eksenden açılır
r("X(W/2)+q*Math.min(G.k*1.03,(W-G.k-34)/3),G.el+Math.abs(q)*4,q*3,1,100+i,1)","X(W/2)+q*Math.min(G.k*.7,(W-G.k-34)/3),G.el+q*q*G.k*.06,q*8,1,100+i,1)")
r("X(W/2)+(i-(a.length-1)/2)*G.k*.44,G.rak-G.h*.17,(i-(a.length-1)/2)*-5","X(W/2)+(i-(a.length-1)/2)*G.k*.4,G.rak-G.h*.05-((i-(a.length-1)/2)**2)*G.k*.03,(i-(a.length-1)/2)*-8")
r("el:H-al-78-h-14","el:H-al-78-h-30")
# alınan kartlar el gelip çekene kadar ortada durur (asıl oyunda hemen kenara gidiyor)
r("s.al[o].forEach((k,i)=>put(k,X(W*.875)","s.al[o].forEach((k,i)=>m.includes(k)||put(k,X(W*.875)")
# atış
r("firlat(s.m.concat(k),s.kap,e,[],k)}","firlat(s.m.concat(k),s.kap,e,[],k,m.ben)}")
r("firlat(mm,kap,el_,gz,k);await bk(300)}","firlat(mm,kap,el_,gz,k,o);await bk(300+EL.GEL)}")
r("Math.max(0,300-Date.now()+m.attiT)","Math.max(0,300+EL.GEL-Date.now()+m.attiT)")
r("const firlat=(mm,kap,e,gz,k)=>{const c=M.E.k[k];c.style.zIndex=300;yerles({m:mm,kap,el:e,gizli:gz});c.style.zIndex=300;M.E.du.textContent='';Ses.cal('kart')};",
  "const firlat=(mm,kap,e,gz,k,o)=>{const m=M,c=m.E.k[k];m.E.du.textContent='';EL.at(o,c.q,()=>{if(M!=m||m.E.k[k]!==c)return;yerles({m:mm,kap,el:e,gizli:gz});c.style.zIndex=300;Ses.cal('kart');return c.q},c)};")
# toplama
r("if(M!=m)return;Ses.cal('al');const g={};","if(M!=m)return;")
r("e.L.forEach((q,i)=>g[q]=Math.min(i,10)*22);yerles({m:e.kalan||[],kap:0,el:el_,gizli:gz},g);durum();await bk(560)}","await EL.topla(o,e.L.map(q=>m.E.k[q]),()=>{if(M!=m)return;Ses.cal('al');yerles({m:e.kalan||[],kap:0,el:el_,gizli:gz});durum()})}")
r("await bk(o==m.ben?(e.p?120:430):(e.p?700:1150));","await bk(o==m.ben?(e.p?80:230):(e.p?500:850));")
r("if(e.kalan){await bk(500);if(M!=m)return;","if(e.kalan){await bk(400);if(M!=m)return;")
r("Ses.cal('al');yerles();await bk(520);if(M!=m)return}","await EL.topla(s.son<0?o:s.son,e.kalan.map(q=>m.E.k[q]),()=>{if(M!=m)return;Ses.cal('al');yerles()});if(M!=m)return}")
# dağıtma: tek tek; oyunculara sırayla birer kart
r("const g={};s.m.forEach((k,i)=>g[k]=i*70);for(const o of[s.sira,1-s.sira])s.el[o].forEach((k,i)=>g[k]=300+(o==s.sira?0:240)+i*60);yerles(null,g);await bk(950);",
  "const d=[...s.m,...s.el[s.sira].flatMap((k,i)=>[k,s.el[1-s.sira][i]])];EL.dagit(1-s.sira,d.map(k=>m.E.k[k]),()=>yerles(null,EL.gec(d)));for(let i=1;i<d.length;i+=2)setTimeout(()=>M==m&&Ses.cal('kart'),170+i*88);await bk(EL.sure(d.length));")
r("const g={};for(const q of[s.sira,1-s.sira])s.el[q].forEach((c,i)=>g[c]=(q==s.sira?0:240)+i*60);yerles(null,g);await bk(720);",
  "const d=s.el[s.sira].flatMap((k,i)=>[k,s.el[1-s.sira][i]]);EL.dagit(1-s.sira,d.map(k=>m.E.k[k]),()=>yerles(null,EL.gec(d)));for(let i=1;i<d.length;i+=2)setTimeout(()=>M==m&&Ses.cal('kart'),170+i*88);await bk(EL.sure(d.length));")
# deneme sürümü güncelleme sormaz
(H/'oyun.js').write_text(s)
h=(P/'index.html').read_text()
def rh(a,b):
    global h
    assert h.count(a)==1,(a,h.count(a));h=h.replace(a,b)
rh('</style>','.elr{position:absolute;left:0;top:0;pointer-events:none;will-change:transform;transform-origin:0 0;}.elr svg{position:absolute;overflow:visible}</style>')
import re
m=re.findall(r'<script[^>]*src="oyun\.js[^>]*>',h);assert len(m)==1,m
h=h.replace(m[0],'<script src="eller.js"></script>'+m[0]);(H/'index.html').write_text(h)
print('hazır',H)
# Android: ayrı paket, ayrı ad; asıl Pişti'nin yanına kurulur
if len(sys.argv)>2:
    A=H/'android';shutil.copytree(P/'android',A,dirs_exist_ok=True,ignore=shutil.ignore_patterns('build','.gradle'))
    def ra(f,L):
        t=(A/f).read_text()
        for a,b in L:
            assert t.count(a)==1,(a,t.count(a));t=t.replace(a,b)
        (A/f).write_text(t)
    ra('app/build.gradle',[("applicationId 'com.pistiocagi.game'","applicationId 'com.pistiocagi.eller'"),("'oyun.js','g/","'oyun.js','eller.js','g/")])
    t=(A/'app/build.gradle').read_text();t=re.sub(r"versionCode \d+;versionName '[^']*'","versionCode 2;versionName '0.2-eller'",t);(A/'app/build.gradle').write_text(t)
    ra('app/src/main/res/values/'+[x.name for x in(A/'app/src/main/res/values').iterdir() if 'Pişti Ocağı' in x.read_text()][0],[('Pişti Ocağı','Pişti Eller')])
    m=(A/'app/src/main/AndroidManifest.xml').read_text();m2=re.sub(r'<!-- davet.*?</intent-filter>','',m,flags=re.S);assert m!=m2;(A/'app/src/main/AndroidManifest.xml').write_text(m2)
