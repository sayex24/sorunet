"""Profil ve rozet denemesini ../pisti'den üretir; pisti'ye dokunmaz. python3 kur.py <web klasörü> [android]"""
import sys,shutil,pathlib,re
K=pathlib.Path(__file__).parent;P=K.parent/'pisti';H=pathlib.Path(sys.argv[1]);H.mkdir(parents=True,exist_ok=True)
for f in['mantik.js','ag.js','ses.js','ayar.js']:shutil.copy(P/f,H/f)
for d in'gf':shutil.copytree(P/d,H/d,dirs_exist_ok=True)
s=(P/'oyun.js').read_text()
def r(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
r('/* ---- Android ve açılış ---- */',(K/'profil.js').read_text()+'\n/* ---- Android ve açılış ---- */')
r("['ev','ma','mg']","['ev','ma','mg','pr']")
# ana sayfa: üstteki ad ve resim profile götürür
r('''u=el('div','us',`<span class="av">${R(avOk(S.av))}</span><span class="o"><b>${esc(S.ad||L.oyuncu)}</b>${L.lig[lig(S.lp)]} · ${S.lp}</span>`)''',
  '''u=el('div','us',`<button class="pfb" aria-label="${pl().pr}">${avc(S.av,kendi().cer,sev(kendi().xp).sv)}<span class="o"><b>${esc(S.ad||L.oyuncu)}</b>${L.lig[lig(S.lp)]} · ${S.lp}</span></button>`)''')
r("u.append(kese(),y);\n","u.querySelector('.pfb').onclick=()=>{Ses.uyan();Ses.cal('tik');profil()};u.append(kese(),y);\n")
# sayım
r("m.n++;const el_=e.dag","m.n++;pfAl(m,e);const el_=e.dag")
r("durum();const bit=macBitti(m);await bk(350);","pfGeri(m);durum();const bit=macBitti(m);await bk(350);")
r("m.bitti=1;S.don++;let p=0;","m.bitti=1;S.don++;const xb=pfMac(m,f,kac);let p=0;")
r("seriEl(m),q&&q.hp?","xb,seriEl(m),q&&q.hp?")
r("async function elBasla(ilk){const m=M;","async function elBasla(ilk){rkKapa();const m=M;")
# masada çerçeve ve rakip profili
r("</svg>${R(avOk(b?S.av:M.av))}<i class=\"sy_\">","</svg>${R(avOk(b?S.av:M.av))}${(c=>c?`<span class=\"mcr\">${cerceve(c)}</span>`:'')(b?kendi().cer:(BOTP[M.av]||BOS).cer)}<i class=\"sy_\">")
r("M.E.sy.id='sy';","M.E.pl[1-M.ben].classList.add('dk');M.E.pl[1-M.ben].onclick=()=>{Ses.cal('tik');rakipAc(M)};M.E.sy.id='sy';")
r("else if(ekran=='mg')ev();","else if(ekran=='mg'||ekran=='pr')ev();")
# asıl oyundaki hata: alınan kartlar beklemeden kenara gidiyordu
r("s.al[o].forEach((k,i)=>put(k,X(W*.875)","s.al[o].forEach((k,i)=>m.includes(k)||put(k,X(W*.875)")
r("window.__p={","window.__p={profil,rozAc,duzenle,rozKutla,rakipAc,kendi,")
(H/'oyun.js').write_text(s)
h=(P/'index.html').read_text()
def rh(a,b):
    global h
    assert h.count(a)==1,(a,h.count(a));h=h.replace(a,b)
rh('</style>',(K/'profil.css').read_text()+'</style>')
rh('<section class="ek" id="mg"></section>','<section class="ek" id="mg"></section><section class="ek" id="pr"></section>')
rh('<div id="to"></div>','<div id="rk"></div><div id="to"></div>')
rh('<title>Pişti Ocağı<','<title>Pişti Profil (deneme)<')
(H/'index.html').write_text(h)
if len(sys.argv)>2:
    A=H/'android';shutil.copytree(P/'android',A,dirs_exist_ok=True,ignore=shutil.ignore_patterns('build','.gradle'))
    def ra(f,L):
        t=(A/f).read_text()
        for a,b in L:
            assert t.count(a)==1,(a,t.count(a));t=t.replace(a,b)
        (A/f).write_text(t)
    ra('app/build.gradle',[("applicationId 'com.pistiocagi.game'","applicationId 'com.pistiocagi.profil'")])
    t=(A/'app/build.gradle').read_text();t=re.sub(r"versionCode \d+;versionName '[^']*'","versionCode 1;versionName '0.1-profil'",t);(A/'app/build.gradle').write_text(t)
    ra('app/src/main/res/values/'+[x.name for x in(A/'app/src/main/res/values').iterdir() if 'Pişti Ocağı' in x.read_text()][0],[('Pişti Ocağı','Pişti Profil')])
    m=(A/'app/src/main/AndroidManifest.xml').read_text();m2=re.sub(r'<!-- davet.*?</intent-filter>','',m,flags=re.S);assert m!=m2;(A/'app/src/main/AndroidManifest.xml').write_text(m2)
print('hazır',H)
