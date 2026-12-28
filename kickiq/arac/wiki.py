"""Oyuncu kariyerlerini ve statları İngilizce Wikipedia bilgi kutularıyla karşılaştırır: python3 arac/wiki.py <önbellek klasörü> [oyuncu|stat]"""
import sys,time,hashlib,json,re,subprocess,os,unicodedata,urllib.parse as u
K=os.path.dirname(os.path.abspath(__file__));O=sys.argv[1];os.makedirs(O,exist_ok=True)
V=json.loads(subprocess.check_output(['node','-e',f"const V=require('{K}/../veri.js');console.log(JSON.stringify(V))"]))
AD={'Neymar':'Neymar','Ronaldo Nazário':'Ronaldo (Brazilian footballer)','Kaká':'Kaká','Raúl':'Raúl (footballer)','Xavi':'Xavi (footballer, born 1980)','Pepe':'Pepe (footballer, born 1983)','Nani':'Nani (footballer)','Adriano':'Adriano (footballer, born February 1982)','Rivaldo':'Rivaldo','Robinho':'Robinho','Pedri':'Pedri','Alisson':'Alisson Becker','Ederson':'Ederson (footballer, born 1993)','Casemiro':'Casemiro','Michael Owen':'Michael Owen','Fernando Torres':'Fernando Torres','Luis Suárez':'Luis Suárez (footballer, born 1987)','David Villa':'David Villa','Roberto Carlos':'Roberto Carlos','Thiago Silva':'Thiago Silva','Juan Sebastián Verón':'Juan Sebastián Verón','Marco van Basten':'Marco van Basten','Declan Rice':'Declan Rice','Enzo Fernández':'Enzo Fernández','Julián Álvarez':'Julián Alvarez','Emre Belözoğlu':'Emre Belözoğlu','Michael Essien':'Michael Essien','Ashley Cole':'Ashley Cole','Bernardo Silva':'Bernardo Silva','Patrick Vieira':'Patrick Vieira','Thiago Alcântara':'Thiago Alcântara','Ronaldinho':'Ronaldinho','Rúben Dias':'Rúben Dias','Burak Yılmaz':'Burak Yılmaz','Álvaro Morata':'Álvaro Morata','Son Heung-min':'Son Heung-min','Roberto Firmino':'Roberto Firmino','Arda Turan':'Arda Turan','Arda Güler':'Arda Güler'}
def getir(T):
    R={}
    for i in range(0,len(T),20):
        L=T[i:i+20];p=O+'/'+hashlib.md5('|'.join(L).encode()).hexdigest()[:12]+'.json';q=u.urlencode({'action':'query','prop':'revisions','rvprop':'content','rvslots':'main','rvsection':0,'redirects':1,'format':'json','formatversion':2,'titles':'|'.join(L)})
        for d_ in range(6):
            if os.path.exists(p) and open(p).read(1)=='{':break
            time.sleep(2.5+d_*3);subprocess.run(['curl','-s','-m','40','-A','quiz-data-check/1.0','-o',p,'https://en.wikipedia.org/w/api.php','-d',q],check=True)
        d=json.load(open(p))['query'];m={}
        for k in('normalized','redirects'):
            for e in d.get(k,[]):m[e['from']]=e['to']
        S={x['title']:x['revisions'][0]['slots']['main']['content'] for x in d['pages'] if 'revisions' in x}
        for t in L:
            a=t
            while a in m:a=m[a]
            R[t]=S.get(a,'')
    return R
def sade(s):s=unicodedata.normalize('NFKD',s.lower().replace('ø','o').replace('ı','i').replace('ł','l').replace('đ','d'));return re.sub(r'[^a-z0-9 ]','',''.join(c for c in s if not unicodedata.combining(c)))
AL={'PSG':'paris saintgermain','Inter':'inter milan|internazionale','Porto':'porto','Sporting CP':'sporting cp|sporting lisbon','West Bromwich Albion':'west bromwich albion|west brom','QPR':'queens park rangers','Al-Duhail':'al duhail|alduhail|lekhwiya','Al-Nassr':'nassr','Al-Hilal':'hilal','Al-Ittihad':'ittihad','Al-Ahli':'ahli','Al-Shabab':'shabab','Al-Qadsiah':'qadsiah','Al-Arabi':'arabi','Al-Gharafa':'gharafa','Al Sadd':'sadd','Shabab Al Ahli':'ahli|shabab','Shanghai SIPG':'shanghai','Los Angeles Aztecs':'aztecs','Orlando City':'orlando','Montreal Impact':'montreal','LAFC':'los angeles fc','Recreativo Huelva':'recreativo','Al-Shamal':'shamal','Olympique Alès':'ales','Steaua București':'steaua|fcsb','Red Bull Salzburg':'salzburg','Olimpija Ljubljana':'olimpija','Hebei':'hebei','Dinamo Zagreb':'dinamo zagreb|croatia zagreb','Qingdao Huanghai':'qingdao','Mallorca':'mallorca','Sakaryaspor':'sakaryaspor','Western Sydney':'western sydney','Defensa y Justicia':'defensa','Olympiacos':'olympiacos|olympiakos','Chemnitz':'chemnitz','Hamburg':'hamburg','Karlsruhe':'karlsruhe','Nürnberg':'nurnberg|nuremberg','Lyon':'lyon','Marseille':'marseille','AC Milan':'milan','Real Oviedo':'oviedo','Zaragoza':'zaragoza','Sporting Gijón':'sporting gijon|sporting de gijon','Brest':'brest|brestois','Nacional':'nacional','Vitória':'vitoria','Kasımpaşa':'kasimpasa','Dynamo Kyiv':'dynamo kyiv','Pumas UNAM':'unam|pumas','Bastia':'bastia','Emirates Club':'emirates','Racing Club':'racing','Internacional':'internacional','Başakşehir':'basaksehir','Beijing Guoan':'beijing','Nice':'nice','Chmel Blšany':'blsany','Metalurh Donetsk':'metalurh','AEK Athens':'aek','Atlético Madrid':'atletico madrid','Athletic Bilbao':'athletic','New York Red Bulls':'red bulls','New York City':'new york city','DC United':'dc united','Vasco da Gama':'vasco','Derby County':'derby','Birmingham City':'birmingham','Norwich City':'norwich','Leicester City':'leicester','Leeds United':'leeds','Newcastle United':'newcastle','Bolton Wanderers':'bolton','Blackburn Rovers':'blackburn','Stoke City':'stoke','Preston North End':'preston','Borussia Dortmund':'dortmund','Borussia Mönchengladbach':'monchengladbach|gladbach','Bayer Leverkusen':'leverkusen','Eintracht Frankfurt':'frankfurt','Farul Constanța':'constanta|farul','Sportul Studențesc':'sportul','Sparta Prague':'sparta prag','Dukla Prague':'dukla','Nottingham Forest':'nottingham','Vitória Guimarães':'vitoria|guimaraes',"Newell's Old Boys":'newells','Anzhi Makhachkala':'anzhi','Estrela da Amadora':'estrela','Red Star Belgrade':'red star','São Paulo':'sao paulo','Manchester City':'manchester city','Málaga':'malaga'}
def uy(k,w):return any(a in w for a in AL.get(k,sade(k)).split('|'))
if len(sys.argv)<3 or sys.argv[2]=='oyuncu':
    P=getir([AD.get(o['ad'],o['ad']) for o in V['OYUNCU']]);fark=0
    for o in V['OYUNCU']:
        t=P[AD.get(o['ad'],o['ad'])];i=t.lower().find('infobox football bio')
        if i<0:print('SAYFA?',o['ad'],len(t));continue
        b=t[i:i+9000];W=[]
        for n in range(1,41):
            c=re.search(r'\|\s*clubs%d\s*=\s*(.*?)(?=\n\s*\||\|\s*(?:caps|years|goals)\d)'%n,b,re.S);y=re.search(r'\|\s*years%d\s*=\s*([^|\n]*)'%n,b)
            if not c or not c[1].strip():continue
            s=c[1];L='loan' in s.lower() or '→' in s;s=re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',s)+' '+' '.join(re.findall(r'\[\[([^|\]]*)',c[1]));yy=re.search(r'\d{4}',y[1]) if y else None;W.append((int(yy[0]) if yy else 0,sade(s),L,(y[1].strip() if y else '')))
        nat=re.search(r'\|\s*national_?team\d+\s*=\s*([^\n]*)',b);kul=set();E=[]
        for q in o['k']:
            m=[j for j,w in enumerate(W) if uy(q['k'],w[1]) and j not in kul]
            m.sort(key=lambda j:(abs(W[j][0]-q['y']),W[j][2]!=q['L']))
            if not m:E.append(f"YOK {q['k']} {q['y']}");continue
            j=m[0];w=W[j]
            if w[0]!=q['y'] or w[2]!=q['L']:E.append(f"{q['k']} bende {q['y']}{'L' if q['L'] else ''} / wiki {w[3]}{'L' if w[2] else ''}")
            kul.add(j)
        ek=[f"{w[1][:28]} {w[3]}{'L' if w[2] else ''}" for j,w in enumerate(W) if j not in kul]
        N=[x for x in re.findall(r'\|\s*national_?team\d+\s*=\s*([^\n]*)',b)]
        u_=V['ULKE'][o['ul']]['en'].split()[0].lower().replace('türkiye','turkey').replace('ivory','ivory')
        if not any(u_ in x.lower() for x in N):E.append('MİLLİ? '+str(N)[:120])
        ek=[e for e in ek if '2026' in e or '2025' in e]
        if E or ek:fark+=1;print(o['ad'],'|',' ; '.join(E),'| EKSİK:' if ek else '',' ; '.join(ek))
    print('farklı oyuncu',fark,'/',len(V['OYUNCU']))

def kutu(t,*ad):
    for a in ad:
        m=re.search(r'\n\s*\|\s*%s\s*=\s*(.*?)(?=\n\s*\||\n\}\})'%a,t,re.S)
        if m and m[1].strip():return sade(re.sub(r'\[\[([^|\]]*)\|?([^\]]*)\]\]',r'\1 \2',re.sub(r'<ref.*?(</ref>|/>)','',m[1],flags=re.S)).replace('{{',' ').replace('|',' '))
    return ''
if len(sys.argv)>2 and sys.argv[2]=='kupa':
    sz=lambda y:f"{y-1}–{y if y==2000 else str(y)[2:]}";I=[]
    U=lambda k:{'FRG':'west german','GER':'german','TUR':'turk','URS':'soviet','TCH':'czech','YUG':'yugo','CZE':'czech'}.get(k,sade(V['ULKE'][k]['en'])[:7])
    UK={'FRG':'frg|west germany|deu','GER':'ger|deu|germany'}
    for t in V['DK']:I.append((f"{t['y']} FIFA World Cup",'dk',t))
    for t in V['EU']:I.append((f"UEFA Euro {t['y']}" if t['y']>1964 else f"{t['y']} European Nations' Cup",'eu',t))
    for t in V['COPA']:I.append((f"{t['y']} Copa América" if t['y']!=2016 else 'Copa América Centenario','eu',t))
    for t in V['CL']:I.append((f"{sz(t['y'])} UEFA Champions League",'kl',t))
    for t in V['UEFA']:I.append((f"{sz(t['y'])} UEFA {'Cup' if t['y']<2010 else 'Europa League'}",'kl',t))
    for t in V['TOP']:I.append((f"{t['y']} Ballon d'Or",'bo',t))
    for k,a in(('pl','Premier League'),('ll','La Liga'),('sa','Serie A'),('bl','Bundesliga'),('tr','Süper Lig')):
        for t in V['LIG'][k]['l']:I.append((f"{sz(t['y'])} {a}",'lg',t))
    I.append(('2025–26 Süper Lig','?',{}));I.append(('2025–26 UEFA Europa League','?',{}))
    P=getir([i[0] for i in I]);n=0
    for ad,tip,t in I:
        x=P[ad];w=kutu(x,'champions?','winners?','champions?_other','winners?_other');s2=kutu(x,'second','runners?_?up','runner_up','runners?_up_other','runner_up_other','second_other')
        if tip=='?':print(ad,'=>',w[:90],'/',s2[:80]);continue
        if not w and tip!='bo':print('OKUNAMADI',ad,len(x));continue
        if tip in('dk','eu'):
            for e,k in((w,'s1'),(s2,'s2')):
                if t.get(k):
                    c=t[k].lower();a=sade(V['ULKE'][t[k]]['en'])
                    if c not in e.split() and a[:6] not in e and not(c in('frg','ger') and ('deu' in e or 'ger' in e)) :n+=1;print('FARK',ad,k,t[k],'<>',e[:80])
            if tip=='dk' and t['g']:
                g=kutu(x,'top_scorer','top_scorers?');
                if sade(t['g']).split()[0] not in g:n+=1;print('FARK gol',ad,t['g'],'<>',g[:120])
        elif tip in('kl','lg'):
            for e,k in((w,'s1'),(s2,'s2')):
                if t.get(k) and not(k=='s2' and not e) and not uy(t[k],e):n+=1;print('FARK',ad,k,t[k],'<>',e[:80])
        else:
            a=sade(t['s1']).split()[-1]
            if a not in sade(x[:6000]):n+=1;print('BAK',ad,t['s1'],'<>',len(x),w[:60])
    print('kontrol edilen',len(I),'fark',n)
if len(sys.argv)>2 and sys.argv[2]=='stat':
    KA={'Real Madrid':'Real Madrid CF','Barcelona':'FC Barcelona','Atlético Madrid':'Atlético Madrid','Valencia':'Valencia CF','Sevilla':'Sevilla FC','Villarreal':'Villarreal CF','Lyon':'Olympique Lyonnais','Marseille':'Olympique de Marseille','Monaco':'AS Monaco FC','PSG':'Paris Saint-Germain FC','Inter':'Inter Milan','Roma':'AS Roma','Lazio':'SS Lazio','Napoli':'SSC Napoli','Fiorentina':'ACF Fiorentina','Parma':'Parma Calcio 1913','Juventus':'Juventus FC','Bayern Munich':'FC Bayern Munich','Bayer Leverkusen':'Bayer 04 Leverkusen','Schalke 04':'FC Schalke 04','Werder Bremen':'SV Werder Bremen','Wolfsburg':'VfL Wolfsburg','Hamburg':'Hamburger SV','Kaiserslautern':'1. FC Kaiserslautern','Ajax':'AFC Ajax','PSV':'PSV Eindhoven','Feyenoord':'Feyenoord','Benfica':'S.L. Benfica','Porto':'FC Porto','Sporting CP':'Sporting CP','Galatasaray':'Galatasaray S.K. (football)','Fenerbahçe':'Fenerbahçe S.K. (football)','Beşiktaş':'Beşiktaş J.K. (football)','Santos':'Santos FC','Flamengo':'CR Flamengo','Fluminense':'Fluminense FC','São Paulo':'São Paulo FC','River Plate':'Club Atlético River Plate','Boca Juniors':'Boca Juniors','Rangers':'Rangers F.C.','Celtic':'Celtic F.C.','Saint-Étienne':'AS Saint-Étienne','Real Sociedad':'Real Sociedad','Athletic Bilbao':'Athletic Bilbao','Real Betis':'Real Betis','Deportivo La Coruña':'Deportivo de La Coruña','AC Milan':'AC Milan','Olympiacos':'Olympiacos F.C.','Trabzonspor':'Trabzonspor','Eintracht Frankfurt':'Eintracht Frankfurt','Borussia Dortmund':'Borussia Dortmund','Borussia Mönchengladbach':'Borussia Mönchengladbach','Tottenham':'Tottenham Hotspur F.C.','West Ham':'West Ham United F.C.','Wolverhampton':'Wolverhampton Wanderers F.C.'}
    L=[k for k in V['KULUP'].values() if k['stat']];T=[KA.get(k['ad'],k['ad']+' F.C.') for k in L];P=getir(T);n=0
    for k,t in zip(L,T):
        g=kutu(P[t],'ground','stadium');n+=1
        if not any(p in g for p in [sade(k['stat'])]) :print('BAK',k['ad'],'|',k['stat'],'<>',g[:110] or ('SAYFA? '+str(len(P[t]))))
    print('stat',n)
