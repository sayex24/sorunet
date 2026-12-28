"""Veritabanı kurallarını üretir: python3 arac/kurallar.py > kurallar.json
k/{uid}: oyuncu (g gold, oda: bedeli ödenmiş canlı oda, bo: bilgisayar masası bedeli). Gold yalnız burada yazılı yollarla artar."""
import json
FIYAT={"ark1":300,"ark2":500,"ark3":800,"ark4":1200,"ark5":2000,"ark6":3000,"ark7":5000,"ma1":400,"ma2":600,"ma3":850,"ma4":1000,"ma5":1500,"em0":450,"em1":650}# oyun.js ile aynı olmalı
U="auth!=null";E="data.parent()";Y="newData.parent()"
oda=f"root.child('oda/'+{E}.child('oda').val())"
o_=lambda b:f"{oda}.child('p{b}/u').val()===auth.uid"
def taraf(b):
    r=1-b;s=lambda q:f"{oda}.child('s/{q}')";gitti=f"({oda}.child('a/{r}').val()===1 || ({oda}.child('n/{r}').exists() && {oda}.child('n/{r}').val()<now-45000) || (!{oda}.child('n/{r}').exists() && {oda}.child('t').val()<now-45000 && (!{oda}.child('od/'+{oda}.child('p{r}/u').val()).exists() || {oda}.child('od/'+{oda}.child('p{r}/u').val()).val()<now-45000)))"
    od=f"{oda}.child('od/'+{oda}.child('p{r}/u').val()).exists()";bh=f"{oda}.child('bahis').val()"
    kazan=f"({od} && (({s(b)}.val()==={b} && {s(r)}.val()==={b}) || ({gitti} && (!{s(r)}.exists() || {s(r)}.val()==={b}))) && newData.val()===data.val()+2*{bh})"
    bera=f"({s(b)}.val()===2 && {s(r)}.val()===2 && newData.val()===data.val()+{bh})"
    iade=f"(!({od}) && {gitti} && newData.val()===data.val()+{bh})"
    return f"({o_(b)} && ({kazan} || {bera} || {iade}))"
def sayac(z,c,ust):# 24 saatlik pencerede en çok ust kez
    yeni=f"(!{E}.child('{z}').exists() || {E}.child('{z}').val()<now-86400000)"
    return f"(({yeni} && {Y}.child('{z}').val()===now && {Y}.child('{c}').val()===1) || (!{yeni} && {E}.child('{c}').val()<{ust} && {Y}.child('{c}').val()==={E}.child('{c}').val()+1 && {Y}.child('{z}').val()==={E}.child('{z}').val()))"
gold=("newData.isNumber() && newData.val()>=0 && newData.val()<100000000 && ((!data.exists() && newData.val()===500) || (data.exists() && (newData.val()<=data.val()"
 f" || (newData.val()===data.val()+200 && {Y}.child('gb').val()===now && (!{E}.child('gb').exists() || {E}.child('gb').val()<now-72000000))"
 f" || (newData.val()===data.val()+100 && {Y}.child('rg').val()===now && (!{E}.child('rg').exists() || {E}.child('rg').val()<now-45000) && {sayac('rw','rc',5)})"
 f" || ({E}.child('bo').exists() && !{Y}.child('bo').exists() && newData.val()===data.val()+2*{E}.child('bo').val() && {E}.child('bt').val()<now-120000 && {sayac('bw','bc',20)})"
 # satın alma: ödeme sunucuda doğrulanana kadar kapalı (kural Google Play'e soramaz)
 f" || ({E}.child('oda').exists() && !{Y}.child('oda').exists() && {oda}.exists() && ({taraf(0)} || {taraf(1)}))"
 ")))")
K="newData.val()"
odagir=(f"newData.isString() && ({K}===data.val() || (root.child('oda/'+{K}+'/bahis').val()>0 && {E}.child('g').val()-{Y}.child('g').val()===root.child('oda/'+{K}+'/bahis').val() && (root.child('oda/'+{K}+'/p0/u').val()===auth.uid || root.child('oda/'+{K}+'/p1/u').val()===auth.uid) && !root.child('oda/'+{K}+'/od/'+auth.uid).exists() && {Y}.parent().parent().child('oda/'+{K}+'/od/'+auth.uid).val()===now))")
say=lambda ust:{".validate":f"newData.isNumber() && newData.val()>=0 && newData.val()<={ust}"}
yazi=lambda n:{".validate":f"newData.isString() && newData.val().length<={n}"}
P={".validate":"newData.hasChildren(['u','ad','av'])","u":{".validate":"newData.val()===auth.uid"},"ad":yazi(16),"av":yazi(12),"$x":{".validate":False}}
R="data.parent().parent()"
ben=lambda y:f"{U} && {y}.child('p'+$o+'/u').val()===auth.uid"
kural={"rules":{
 "ayar":{".read":True},"sil":{"$u":{".write":f"{U} && $u===auth.uid && newData.val()===true"}},
 "k":{"$uid":{".read":f"{U} && auth.uid===$uid",# silmede .validate çalışmaz: bekleme süreleri ve gold tek başına silinemesin
  ".write":f"{U} && auth.uid===$uid && ((!newData.exists() && newData.parent().parent().child('sil/'+auth.uid).val()===true) || ((data.exists() || !root.child('sil/'+auth.uid).exists()) && newData.child('g').exists() && "+" && ".join(f"(!data.child('{a}').exists() || newData.child('{a}').exists())" for a in("gb","rg","bt","rw","rc","bw","bc"))+"))",".validate":"newData.hasChildren(['g','ad','av'])",
  "g":{".validate":gold},"ad":yazi(12),"av":yazi(12),"lp":say(1000000),"gal":say(1000000),"mac":say(1000000),"ps":say(1000000),**{a:{".validate":f"newData.isNumber() && (newData.val()===0 || {Y}.child('e/{a}'+newData.val()).val()===true)"} for a in("ark","ma")},"no":say(9999),
  "gb":{".validate":"newData.val()===now || newData.val()===data.val()"},"rg":{".validate":"newData.val()===now || newData.val()===data.val()"},"bt":{".validate":"newData.val()===now || newData.val()===data.val()"},
  **{z:{".validate":"newData.val()===data.val() || (newData.val()===now && (!data.exists() || data.val()<now-86400000))"} for z in("rw","bw")},
  **{c:{".validate":f"newData.val()===data.val() || (data.exists() && newData.val()===data.val()+1) || (newData.val()===1 && {Y}.child('{z}').val()===now && (!{E}.child('{z}').exists() || {E}.child('{z}').val()<now-86400000))"} for c,z in(("rc","rw"),("bc","bw"))},
  "bo":{".validate":f"newData.val()===data.val() || ((newData.val()===100 || newData.val()===500) && {E}.child('g').val()-{Y}.child('g').val()===newData.val() && {Y}.child('bt').val()===now)"},
  "oda":{".validate":odagir},"son":yazi(400),"rz":{".validate":"newData.val()===data.val()"},"e":{"$i":{".validate":"newData.val()===true && (data.val()===true || (data.parent().parent().child('g').val()-newData.parent().parent().child('g').val()==="+"".join(f"($i==='{k}'?{v}:" for k,v in FIYAT.items())+"-1"+")"*len(FIYAT)+" && newData.parent().parent().child('oda').val()===data.parent().parent().child('oda').val() && newData.parent().parent().child('bo').val()===data.parent().parent().child('bo').val()))"}},"$x":{".validate":False}}},
 "oda":{"$kod":{".read":U,
  ".write":f"{U} && ((!data.exists() && newData.child('p0/u').val()===auth.uid && $kod.length===5"+"".join(f" && !newData.child('{q}').exists()" for q in('p1','s','a','h','od','n','e'))+") || (data.exists() && !newData.exists() && ((data.child('p0/u').val()===auth.uid && !(data.child('bahis').val()>0 && data.child('p1').exists())) || data.child('t').val()<now-86400000)))",
  "v":{".validate":"newData.isNumber()"},"t":{".validate":"newData.val()===now || newData.val()===data.val()"},"tohum":{".validate":"newData.isNumber()"},"hedef":say(151),"ac":{".validate":"newData.isNumber()"},
  "bahis":{".validate":"newData.val()===0 || newData.val()===100 || newData.val()===500 || newData.val()===1000 || newData.val()===5000"},
  "p0":P,"p1":{".write":f"{U} && data.parent().exists() && !data.exists() && newData.exists() && data.parent().child('p0/u').val()!==auth.uid",**P},
  "od":{"$u":{".write":f"{U} && $u===auth.uid && !data.exists()",".validate":f"newData.val()===now && ({R}.child('p0/u').val()===auth.uid || {R}.child('p1/u').val()===auth.uid) && newData.parent().parent().parent().parent().child('k/'+auth.uid+'/oda').val()===$kod"}},
  "s":{"$o":{".write":f"{ben(R)} && !data.exists()",".validate":"newData.val()===0 || newData.val()===1 || newData.val()===2"}},
  "h":{"$i":{".write":f"{U} && !data.exists() && newData.exists() && $i.matches(/^m[0-9]{{4}}$/) && ({R}.child(newData.child('o').val()===0?'p0':'p1').child('u').val()===auth.uid)",".validate":"newData.hasChildren(['o','k'])","o":{".validate":"newData.val()===0 || newData.val()===1"},"k":say(51),"$x":{".validate":False}}},
  "n":{"$o":{".write":ben(R),".validate":"newData.val()===now"}},
  "e":{"$o":{".write":ben(R),".validate":"newData.hasChildren(['e','n'])","e":say(99),"n":{".validate":"newData.isNumber()"},"$x":{".validate":False}}},
  "a":{"$o":{".write":ben(R),".validate":"newData.val()===1"}},"$x":{".validate":False}}},
 "sira":{"$s":{".read":U,".write":f"{U} && (!newData.exists() || newData.child('u').val()===auth.uid)",".validate":"newData.hasChildren(['kod','u','t'])","kod":{".validate":"newData.isString() && newData.val().length===5"},"u":{".validate":"newData.isString()"},"t":{".validate":"newData.val()===now"},"$x":{".validate":False}}}}}
print(json.dumps(kural,ensure_ascii=False,indent=1))
