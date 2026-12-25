"""Chatterbox Multilingual (MIT, Resemble AI), ONNX. konus(metin, ref, ex, isi, tohum) -> 24 kHz ses"""
import unicodedata,onnxruntime as o,numpy as np,librosa,os
from tokenizers import Tokenizer
M=os.environ.get('CB',os.path.dirname(os.path.abspath(__file__))+'/m')+'/';so=o.SessionOptions();so.intra_op_num_threads=int(os.environ.get('IP','3'))
S=lambda n:o.InferenceSession(M+'onnx/'+n+'.onnx',so,providers=['CPUExecutionProvider'])
enc,emb,lm,dec=map(S,('speech_encoder','embed_tokens','language_model_q4','conditional_decoder'));tk=Tokenizer.from_file(M+'tokenizer.json');RF={}
FT={i.name:(np.float16 if '16' in i.type else np.float32 if 'float' in i.type else np.int64) for i in lm.get_inputs()}
def ref(p):
    if p not in RF:a,_=librosa.load(p,sr=24000);RF[p]=enc.run(None,{'audio_values':a[None].astype('float32')})
    return RF[p]
def konus(t,p,ex=.6,isi=.8,tohum=0,rep=1.2,enc_=250,cfg=0,nfkd=1):
    R=np.random.default_rng(tohum);ce,pt,xv,pf=ref(p);ids=np.array([tk.encode('[tr]'+unicodedata.normalize('NFKD' if nfkd else 'NFC',t.replace('İ','i').replace('I','ı').lower())).ids],dtype='int64');pos=np.where(ids>=6561,0,np.arange(ids.shape[1])[None]-1);x=np.concatenate((ce,emb.run(None,{'input_ids':ids,'position_ids':pos.astype('int64'),'exaggeration':np.array([ex],dtype='float32')})[0]),1)
    B=2 if cfg else 1
    if cfg:
        u=x.copy();u[:,ce.shape[1]:-2]=0;x=np.concatenate((x,u),0)
    kv={k:np.zeros([B,16,0,64],dtype=v) for k,v in FT.items() if k.startswith('past')};n=x.shape[1];g=[6561]
    for i in range(enc_):
        r=lm.run(None,{'inputs_embeds':x.astype(FT['inputs_embeds']),'attention_mask':np.ones((B,n),dtype='int64'),**kv});l=r[0][:,-1].astype('float64');l=l[0]+cfg*(l[0]-l[1]) if cfg else l[0];u=np.unique(g);l[u]=np.where(l[u]<0,l[u]*rep,l[u]/rep)
        l/=isi;q=np.exp(l-l.max());q/=q.sum();q[q<.05*q.max()]=0;q/=q.sum();k=int(R.choice(len(q),p=q));g.append(k)
        if k==6562:break
        kv=dict(zip(kv,r[1:]));n+=1;x=emb.run(None,{'input_ids':np.array([[k]]),'position_ids':np.array([[i+1]]),'exaggeration':np.array([ex],dtype='float32')})[0]
        if cfg:x=np.repeat(x,2,0)
    s=[k for k in g[1:] if k<6561];w=dec.run(None,{'speech_tokens':np.concatenate([pt,np.array([s],dtype='int64')],1),'speaker_embeddings':xv,'speaker_features':pf})[0];return np.squeeze(w).astype('float32')
