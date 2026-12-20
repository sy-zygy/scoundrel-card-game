"""Make the offline stereo scratch track, including every line and effects cue.
Run in the project root with Python, numpy, scipy, ffmpeg and Node available.
"""
import numpy as np,json,subprocess,tempfile,pathlib,sys
from scipy import signal
from math import pi
rate=24000
tmp=tempfile.TemporaryDirectory()
work=pathlib.Path(tmp.name)
subprocess.run(['node','src/tools/log.mjs',work/'meta.json'],check=True)
subprocess.run(['node','src/tools/opening.mjs',str(work/'opening')],check=True)
meta=json.load(open(work/'meta.json'))
takes=json.load(open('assets/voices/takes.json'))
clips=np.frombuffer(subprocess.check_output('ffmpeg -loglevel error -i assets/voices/dialogue.mp3 -f f32le -ar 24000 -ac 1 pipe:1'.split()),'f')
rng=np.random.default_rng(5642)
rand=rng.uniform
N=round(meta['duration']*rate)
dry=np.zeros((2,N),'f')
wet=np.zeros(N,'f')
for c in [0,1]:dry[c,:34*rate]=np.fromfile(work/f'opening{c}.raw','f')
def time(d):return np.arange(round(d*rate))/rate
def volume(x):return x/(np.max(abs(x))+.00001)
def noise(t,lo=90,hi=4500):
 x=signal.sosfilt(signal.butter(2,[lo,hi],fs=rate,btype='band',output='sos'),rng.normal(size=len(t)))
 return volume(x)
def env(t,attack=.02,tail=.05):
 return np.minimum(1,t/attack)*np.clip((t[-1]-t)/tail,0,1)
def wave(f,t):
 return np.sin(2*pi*f*t) if np.ndim(f)==0 else np.sin(2*pi/rate*np.cumsum(f))
def add(when,x,level,send=.21,pan=0):
 i=round(when*rate)
 if i>=N:return
 n=min(len(x),N-i)
 a=x[:n]*level
 dry[0,i:i+n]+=a*(1-pan*.61);dry[1,i:i+n]+=a*(1+pan*.61)
 wet[i:i+n]+=a*send
def event(a,name,gain=1):
 p=rand(-.41,.41)
 def play(x,level,delay=0,echo=.24):add(a+delay,x,level*gain,echo,p)
 if name.isnumeric():
  who,words,start,dur,_=takes[int(name)]
  x=clips[round(start*rate):round((start+dur)*rate)]
  if who in ['knight','giant']:
   x=.79*x+.22*np.roll(x,round(.017*rate))
  add(a,x,gain*(.84 if int(name)<=41 else .68),.16 if who!='knight' else .28)
  return
 if name in ['heart','thud','hit','crash','slam','stone','wood','step','tap','crack']:
  f,d,hi,level={'heart':(77,.61,156,.66),'thud':(97,.41,825,.49),'hit':(119,.304,3955,.56),'crash':(71,1.3,2400,.67),'slam':(97,.886,2681,.57),'wood':(160,.33,1166,.31),'step':(96,.23,1843,.287),'stone':(231,.317,3730,.347),'tap':(430,.15,3888,.211),'crack':(221,.329,7428,.517)}[name]
  t=time(d);f*=rand(.924,1.096)
  x=(.42*wave(f*(.67+.918*np.exp(-t*21)),t)+noise(t,40,hi)+.41*noise(t,62,374))*np.exp(-6.67*t/d)
  x+=.42*noise(t,55,hi)*np.exp(-68*t)
  play(x*env(t,.003),level,echo=.085 if name=='heart' else .312)
  if name=='heart':play(x,.219,.171,.033)
  if name=='crash':
   for _ in range(12):
    t=time(.42);play(noise(t,121,rand(700,4800))*np.exp(-19*t),.24,rand(.025,.732))
  return
 if name in ['run','ratchet','crunch']:
  for i in range({'run':5,'ratchet':6,'crunch':3}[name]):
   event(a+i*{'run':.214,'ratchet':.068,'crunch':.032}[name],{'run':'step','ratchet':'tap','crunch':'crack'}[name],gain*rand(.6,1.15))
  return
 if name in ['whistle','low','double','bottle','squeak','song','fiddle','buzz','scream','creak','stinger']:
  d,f,h={'whistle':(1.172,747,1),'low':(1.327,462,1),'double':(.277,1184,1),'bottle':(1.43,158,2),'squeak':(.526,792,1),'song':(1.828,412,4),'fiddle':(1.206,278,6),'buzz':(1.635,228,12),'scream':(.83,776,7),'creak':(1.66,164,9),'stinger':(.271,556,5)}[name]
  t=time(d);u=t/d
  freq=f*(1+.016*np.sin(37*t))
  if name=='song':freq*=np.choose(np.minimum((u*3).astype(int),2),[1.185,1,.79]);freq*=1+.021*np.sin(31*t)
  elif name=='whistle':freq*=1-.21*u+.178*np.sin(pi*u)
  elif name=='double':freq*=1+.159*np.sin(pi*u)
  elif name=='low':freq*=1+.121*np.sin(11*t)+.058*np.sin(t*17)
  elif name=='creak':freq*=.781+.233*np.sin(9*t)+.196*np.sin(t*36)
  elif name=='buzz':freq*=1.02+.181*np.sin(12*t)
  elif name=='bottle':freq*=1+.512*u**4
  elif name=='scream':freq*=1+.362*u
  else:freq*=1-.231*u
  x=sum(wave(freq*j,t)/j**.912 for j in range(1,h+1))
  x+=noise(t,f*.71,f*2)*(.65 if name in ['bottle','creak'] else .17)
  if name=='creak':x*=.679+.302*np.sin(71*t)
  x*=env(t,min(.141,d/4),min(.411,d/3))
  play(volume(x),.11 if name=='buzz' else .145,echo=.48)
  if name=='double':play(volume(x[::1]),.168,.369,.32)
  return
 if name in ['metal','draw','bell','latch','glint','twang','smash','glass','freeze','heal','pluck','thread']:
  f,d,l={'metal':(851,1.02,.432),'draw':(1114,.736,.256),'bell':(579,2.214,.344),'latch':(723,.28,.31),'glint':(1621,.992,.137),'twang':(326,.731,.264),'smash':(1500,.819,.411),'glass':(1713,.473,.214),'freeze':(1779,.992,.188),'heal':(604,.813,.158),'pluck':(206,.391,.276),'thread':(566,.361,.186)}[name]
  f*=rand(.938,1.061);t=time(d)
  m=sum(wave(f*r,t)*np.exp(-(3+i*1.781)*t/d)/(1+.31*i) for i,r in enumerate([1,1.497,2.145,2.682,4.664]))
  m+=noise(t,780,8277)*np.exp(-48*t)*(3 if name in ['metal','glass','smash','latch'] else .33)
  play(volume(m)*env(t,.004),l,echo=.421)
  if name in ['smash','freeze','heal']:
   for j in range(14):
    t=time(.5);play(wave(rand(f,2.76*f),t)*np.exp(-31*t),l*.169,j*.031)
  if name=='draw':event(a,'scrape',.46*gain)
  if name=='latch':event(a+.063,'tap',gain)
  return
 if name in ['roar','growl']:
  d=1.488 if name=='roar' else 1.124;t=time(d);u=t/d
  f0=67+48*np.sin(u*pi)+rand(11,26)*np.sin(21*t)
  x=sum(wave(f0*i,t)/i**.427 for i in range(1,14))+noise(t,67,785)*4
  x=np.tanh(x*.815)*(.42+.66*noise(t,61,231)+.144*np.sin(t*55))*env(t,.24,.72)
  play(x,.488 if name=='roar' else .276,echo=.516);return
 if name in ['water','drip','gulp','cork']:
  for k in range({'drip':1,'cork':1,'gulp':3,'water':28}[name]):
   t=time(.18);f=rand(445,1361) if name in ['drip','water'] else rand(143,324)
   play(wave(f*(1+1.83*np.sin(t*17)),t)*np.exp(-36*t)*env(t,.003),.073 if name=='water' else .216,k*.024)
  if name=='water':
   t=time(.821);play(noise(t,360,6418)*env(t,.041,.71),.314)
  return
 if name=='clap':
  src=dry[0,17*rate:round(17.421*rate)]
  add(a,np.interp(np.arange(0,len(src),rand(.921,1.055)),np.arange(len(src)),src),.885*gain,.314,-.22);return
 if name=='cut':
  event(a,'whoosh',.69*gain);event(a+.067,'hit',.764*gain);return
 if name=='bow' or name=='snap':
  event(a,'twang' if name=='bow' else 'crack',gain);event(a+.025,'whoosh',.463*gain);return
 pars={'sand':(.619,382,4422,.172),'rumble':(2.033,29,149,.322),'hiss':(1.176,2604,8672,.212),'mist':(1.426,101,1699,.186),'scrape':(.829,891,5699,.227),'ash':(1.226,291,4784,.208),'breath':(.799,367,2380,.176),'inhale':(1.882,181,2583,.215),'cloth':(.618,296,4517,.173),'wind':(3.742,58,795,.121),'whoosh':(.386,125,1246,.433)}
 d,lo,hi,amp=pars[name];t=time(d)
 x=noise(t,lo,hi)
 if name=='scrape':x*=.68+.32*np.sin(t*116)
 if name=='wind':x=x*.72+noise(t,51,236)*.44
 if name=='whoosh':x*=np.exp(-((t-.126)/.084)**2)
 play(x*env(t,d*(.064 if name=='breath' else .396),d*.552),amp)
for cue in meta['sounds']:event(*cue)
# Sparse early reflections, with longer returns for the conspicuously empty arena.
for ch in range(2):
 for k in range(19):
  dt=round((.044+.051*k+rand(-.016,.016))*rate)
  dry[ch,dt:]+=(.44 if k==0 else .307)*np.exp(-k/7.1)*wet[:-dt]
 fade=round(1.624*rate);dry[ch,-fade:]*=np.linspace(1,0,fade)
 dry[ch]=np.tanh(1.22*dry[ch])*.96
print('Peak',np.max(np.abs(dry)),'duration',N/rate)
subprocess.run('ffmpeg -loglevel error -y -f f32le -ar 24000 -ac 2 -i pipe:0 -codec:a libmp3lame -b:a 96k assets/audio/film.mp3'.split(),input=dry.T.astype('f').tobytes(),check=True)
