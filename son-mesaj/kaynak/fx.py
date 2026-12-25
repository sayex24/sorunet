import numpy as np,soundfile as sf,sys,wave,io
from scipy import signal as sg
from piper import PiperVoice,SynthesisConfig
V={}
def tts(t,n,slow=1.15):
    if n not in V:V[n]=PiperVoice.load(f'dl/{n}/tr_TR-{n}-medium.onnx')
    out=[];
    for c in V[n].synthesize(t,SynthesisConfig(length_scale=slow,noise_scale=.6,noise_w_scale=.75)):out+=[c.audio_float_array,np.zeros(int(.28*22050))]
    return np.concatenate(out).astype(float)
def pitch(x,r):  # ses kalınlığı ve boğaz tınısı birlikte, süre korunmaz
    return sg.resample(x,int(len(x)/r))
def whisper(x,sr=22050,o=22,seed=1):  # LPC: titreşim yerine nefes gürültüsü
    n=int(.025*sr);h=n//2;w=np.hanning(n);y=np.zeros(len(x)+n);rng=np.random.default_rng(seed);x=sg.lfilter([1,-.95],1,x)
    from scipy.linalg import solve_toeplitz
    for i in range(0,len(x)-n,h):
        f=x[i:i+n]*w;r=np.correlate(f,f,'full')[n-1:n+o];
        if r[0]<1e-6:continue
        r[0]*=1.0005;a=np.r_[1,-solve_toeplitz(r[:o],r[1:o+1])];e=np.sqrt(max(np.dot(a,r),1e-12)/n)
        z=sg.lfilter([1],a,rng.normal(0,e,n+200))[200:];y[i:i+n]+=z*w
    y=sg.lfilter([1],[1,-.55],y[:len(x)]);return y
def room(x,sr=22050,t=.5,m=.22,seed=2):
    k=int(t*sr);ir=np.random.default_rng(seed).normal(0,1,k)*np.exp(-np.arange(k)/k*6);ir/=np.sqrt((ir**2).sum());return np.r_[x,np.zeros(k)]+m*np.r_[sg.fftconvolve(x,ir),0]
def phone(x,sr=22050,noise=.004,crackle=0,seed=3):
    rng=np.random.default_rng(seed);x=x/(np.abs(x).max()+1e-9)*.8;x=sg.sosfilt(sg.butter(4,[280,3600],'band',fs=sr,output='sos'),x);x=np.tanh(x*1.7)*.6
    x+=sg.sosfilt(sg.butter(2,[300,3500],'band',fs=sr,output='sos'),rng.normal(0,1,len(x)))*noise*3
    if crackle:
        g=np.repeat(rng.random(len(x)//1100+1)<.045,1100)[:len(x)];x=x*(1-.55*g);p=(rng.random(len(x))<.0009)*rng.normal(0,.5,len(x));x+=sg.lfilter([1],[1,-.8],p)
    return x
def norm(x):
    rms=np.sqrt(np.mean(x[np.abs(x)>.01]**2));x=x*(.13/rms);x=np.tanh(x*1.05);p=np.abs(x).max();return x*min(1,.95/p)
