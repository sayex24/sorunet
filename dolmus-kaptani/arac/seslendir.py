"""Kaptan replikleri ve video anlatımı. Ses: Chatterbox Multilingual (MIT, Resemble AI), modelin kendi sesi; gerçek bir kişinin sesi kopyalanmaz.
Kullanım: CB=<chatterbox-multilingual-ONNX klasörü> IP=1 python seslendir.py <whisper klasörü> [parça/toplam] [ad,ad]
Her cümleden 5 denemeye kadar yapılır, konuşma tanımanın en iyi anladığı seçilir."""
import sherpa_onnx as s,numpy as np,soundfile as sf,sys,os,re,subprocess,difflib
from scipy.signal import resample_poly
from chatterbox import konus,M
W=sys.argv[1]+'/';pi,pk=map(int,(sys.argv[2] if len(sys.argv)>2 else '0/1').split('/'));AD=sys.argv[3].split(',') if len(sys.argv)>3 else None;K=os.path.dirname(os.path.abspath(__file__))+'/'
OYUN={'semt0':'Kadıköy, Kadıköy!','semt1':'Beşiktaş, Beşiktaş!','semt2':'Üsküdar, Üsküdar!','semt3':'Eminönü, Eminönü!','semt4':'Taksim, Taksim!','semt5':'Haydi Bostancı, Bostancı!','semt6':'Sarıyer, Sarıyer!',
'kalk':'Hadi bakalım, kalkıyoruz!','git':'Doldu! Haydi, gidiyoruz!','son':'Son sefer, kalkıyoruz!','dolu':'Eyvah! Durak doldu kaptan.','az':'Dikkat, bir kişilik yer kaldı!','yen':'Helal olsun sana kaptan!','yen2':'Tertemiz bir sefer oldu!','zor':'Bu bölüm zor, sıkı tutunun!'}
VIDEO={'t1':'Kadıköy, Kadıköy! Hadi bakalım, kalkıyoruz!','t2':'Yolcuyu, kendi rengindeki dolmuşa bindir.','t3':'Ama dikkat et! Durakta sadece beş kişilik yer var.','t4':'Gazete okuyan yolcunun rengi, ancak önü açılınca belli olur.','t5':'Her semtte yeni bir manzara! Bölümler gittikçe zorlaşıyor.','t6':'Dolmuş Kaptanı. Direksiyon sende!',
'm1':'Sen bu durağı boşaltabilir misin?','m2':'Kolay gibi duruyor, değil mi?','m3':'Yanlış yolcu durakta bekliyor. Bir tane daha. Bir tane daha.','m4':'Eyvah! Durak doldu.','m5':'Sen olsan hangi yolcudan başlardın?','m6':'Dolmuş Kaptanı. Direksiyon sende!'}
R=s.OfflineRecognizer.from_whisper(encoder=W+'small-encoder.int8.onnx',decoder=W+'small-decoder.int8.onnx',tokens=W+'small-tokens.txt',language='tr',task='transcribe',num_threads=1)
def duy(x,sr):
    q=R.create_stream();q.accept_waveform(16000,np.pad(resample_poly(x,160,sr//100).astype('float32'),(4800,40000)));R.decode_stream(q);return q.result.text.strip()
sade=lambda t:re.sub(r'[^a-zçğıöşü ]','',t.replace('İ','i').replace('I','ı').lower().replace('5','beş').replace('1','bir')).strip()
def yap(ad,t,yol,oyun):
    best=(-1,);sr=24000
    for k in range(5):
        x=konus(t.replace('’',"'"),M+'default_voice.wav',.7 if oyun else .6,.7,k+int(os.environ.get('TOHUM','1')),cfg=.5)
        w=np.where(np.abs(x)>.02*np.abs(x).max())[0]
        if not len(w):continue
        x=x[max(0,w[0]-int(.02*sr)):w[-1]+int(.1*sr)];h=duy(x,sr);q=difflib.SequenceMatcher(None,sade(t),sade(h)).ratio()
        if len(x)/sr>1.6+len(t)*.095:q-=.25
        if q>best[0]:best=(q,x,h)
        if q>.96:break
    q,x,h=best;x=x/np.abs(x).max()*.9;sf.write(yol+'.wav',x,sr)
    if oyun:subprocess.run(['ffmpeg','-y','-v','error','-i',yol+'.wav','-af','loudnorm=I=-15:TP=-1','-ar','44100','-ac','1','-c:a','libmp3lame','-b:a','80k',yol+'.mp3'],check=True);os.remove(yol+'.wav')
    print(ad,round(len(x)/sr,2),'sn',k+1,'deneme',round(q,2),'|',h,flush=True)
L=[(k,v,K+'../s/'+k,1) for k,v in OYUN.items()]+[(k,v,K+'video/'+k,0) for k,v in VIDEO.items()]
for i,l in enumerate(L):
    if i%pk==pi and (not AD or l[0] in AD):yap(*l)
