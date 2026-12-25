"""Kaptan replikleri ve video anlatımı. Model: Supertonic 3 (OpenRAIL-M, ticari kullanıma açık), sherpa-onnx ile.
Kullanım: python seslendir.py <model klasörü> <whisper klasörü> [parça/toplam]
Her cümleden 4 deneme yapılır, konuşma tanımanın en iyi anladığı seçilir."""
import sherpa_onnx as s,numpy as np,soundfile as sf,sys,os,re,subprocess,difflib
from scipy.signal import resample_poly
D,W=sys.argv[1]+'/',sys.argv[2]+'/';pi,pk=map(int,(sys.argv[3] if len(sys.argv)>3 else '0/1').split('/'));K=os.path.dirname(os.path.abspath(__file__))+'/'
OYUN={'semt0':'Kadıköy, Kadıköy!','semt1':'Beşiktaş, Beşiktaş!','semt2':'Üsküdar, Üsküdar!','semt3':'Eminönü, Eminönü!','semt4':'Taksim, Taksim!','semt5':'Bostancı’ya gider, Bostancı!','semt6':'Haydi Sarıyer, Sarıyer!',
'kalk':'Hadi, kalkıyoruz!','git':'Doldu, gidiyoruz!','son':'Son sefer, haydi!','dolu':'Eyvah! Durak doldu kaptan.','az':'Dikkat, bir kişilik yer kaldı!','yen':'Eline sağlık kaptan!','yen2':'Tertemiz bir sefer oldu!','zor':'Zor bölüm. Sıkı tutunun!'}
VIDEO={'t1':'Kadıköy, Kadıköy! Hadi bakalım, kalkıyoruz!','t2':'Yolcuyu, kendi rengindeki dolmuşa bindir.','t3':'Ama dikkat et! Durakta sadece beş kişilik yer var.','t4':'Gazete okuyan yolcunun rengi, ancak önü açılınca belli olur.','t5':'Her semtte yeni bir manzara! Bölümler gittikçe zorlaşıyor.','t6':'Dolmuş Kaptanı. Direksiyon sende!',
'm1':'Bu durağı boşaltabilir misin?','m2':'Kolay gibi duruyor, değil mi?','m3':'Yanlış yolcu durakta bekliyor. Bir tane daha. Bir tane daha.','m4':'Eyvah! Durak doldu.','m5':'Sen olsan hangi yolcudan başlardın?','m6':'Dolmuş Kaptanı. Direksiyon sende!'}
m=s.OfflineTtsSupertonicModelConfig(*[D+x for x in('duration_predictor.int8.onnx','text_encoder.int8.onnx','vector_estimator.int8.onnx','vocoder.int8.onnx','tts.json','unicode_indexer.bin','voice.bin')])
c=s.OfflineTtsModelConfig();c.supertonic=m;c.num_threads=1;T=s.OfflineTts(s.OfflineTtsConfig(model=c))
R=s.OfflineRecognizer.from_whisper(encoder=W+'small-encoder.int8.onnx',decoder=W+'small-decoder.int8.onnx',tokens=W+'small-tokens.txt',language='tr',task='transcribe',num_threads=1)
def duy(x,sr):
    q=R.create_stream();q.accept_waveform(16000,np.pad(resample_poly(x,160,sr//100).astype('float32'),(4800,40000)));R.decode_stream(q);return q.result.text.strip()
sade=lambda t:re.sub(r'[^a-zçğıöşü ]','',t.replace('İ','i').replace('I','ı').lower().replace('5','beş').replace('1','bir')).strip()
def yap(ad,t,yol,oyun):
    best=(-1,)
    for k in range(6):
        g=s.GenerationConfig();g.sid=7;g.speed=1.08 if oyun else 1.02;g.num_steps=[12,14,16,10,18,20][k];g.extra={'lang':'tr'};a=T.generate(t,g);x=np.array(a.samples,dtype='float32');sr=a.sample_rate
        w=np.where(np.abs(x)>.02)[0];x=x[max(0,w[0]-int(.03*sr)):w[-1]+int(.09*sr)];h=duy(x,sr);q=difflib.SequenceMatcher(None,sade(t),sade(h)).ratio()
        if q>best[0]:best=(q,x,sr,h)
        if q>.97:break
    q,x,sr,h=best;x=np.tanh(x/np.abs(x).max()*1.5)*.86;sf.write(yol+'.wav',x,sr)
    if oyun:subprocess.run(['ffmpeg','-y','-v','error','-i',yol+'.wav','-ac','1','-c:a','libmp3lame','-b:a','64k',yol+'.mp3'],check=True);os.remove(yol+'.wav')
    print(ad,round(len(x)/sr,2),'sn',round(q,2),'|',h,flush=True)
L=[(k,v,K+'../s/'+k,1) for k,v in OYUN.items()]+[(k,v,K+'video/'+k,0) for k,v in VIDEO.items()]
for i,l in enumerate(L):
    if i%pk==pi:yap(*l)
