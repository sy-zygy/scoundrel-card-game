"""Render the other rooms from the same contact times used by the browser."""
import sys,subprocess
from scipy.signal import resample_poly
from scipy.io import wavfile
import numpy as np
import foley as f
from timeline import make
from direction import setup
data=setup(make())
sr=f.sr=24000
def tone(a,hz,end,d,v,p=0,rough=0,tail=.62):
 t=f.clock(d)
 freq=np.interp(t,[0,.15*d,.76*d,d],[hz,hz*1.02,end,end*.96])+hz*.009*np.sin(t*29)
 if rough:freq*=1+rough*.027*f.noise(d,22,97)
 wave=f.sin(freq)
 for k in range(2,7):wave+=rough*.8**k*f.sin(freq*k)
 f.put(a,wave*np.sin(np.pi*t/d)**.68,v,p,tail)
def sound(a,name,p=0):
 def hiss(d=.48,v=.08,l=570,h=4400):f.rustle(a,d,l,h,v,p)
 if name=='steps':f.steps(a,p,.51)
 elif name=='tap':f.clank(a,.34,p)
 elif name in ('wood','thump','crunch','crash','slam','punch','crush','crack','snap'):
  v={'wood':.38,'thump':.81,'crash':1.18,'punch':.73,'crush':.81,'slam':1.05,'snap':.19,'crack':.45,'crunch':.49}[name]
  f.strike(a,v,p)
  if name in ('crash','slam','crush'):f.drop(a,116,38,.52,p,1.18);hiss(.9,.14,150,1800)
  if name in ('snap','crack','crunch','crush'):f.rustle(a,.09,1200,4800,.19,p,attack=.01)
  if name=='wood':f.drop(a,320,164,.19,p,.24)
  if name=='crash':sound(a+.13,'rubble',p)
 elif name in ('metal','latch','deflect','crown','rattle','ratchet'):
  f.clank(a,.55,p)
  if name=='deflect':f.ring(a,1503,.18,p,.93)
  if name=='latch':f.clank(a+.23,.8,p)
  if name in ('rattle','ratchet','crown'):
   for j in range(8):
    f.clank(a+(j+1)*(.077 if name!='crown' else .21),.33-j*.028,p)
    if name=='crown':f.ring(a+.21*(j+1),889+j*9,.083-j*.007,p,.54)
 elif name=='pulse':
  for k in range(2):
   f.drop(a+.19*k,94,43,.44-k*.11,p,.53);f.rustle(a+.19*k,.24,62,175,.12,p)
 elif name in ('whistle','signal','bird','song','bottle','shriek','fiddle'):
  if name=='whistle':tone(a,627,423,1.71,.12,p)
  if name=='signal':tone(a,856,945,.29,.14,p);tone(a+.32,1330,1125,.46,.125,p)
  if name=='bird':
   for j in range(4):tone(a+j*.23,1730+211*(j%2),2750,.17,.058,p)
  if name=='bottle':tone(a,230,385,2.6,.18,p,.18);hiss(2,.066)
  if name=='fiddle':tone(a,185,174,1.21,.057,p,.81)
  if name=='song':
   for j,hz in enumerate([392,466,523,392,370,294]):tone(a+j*.42,hz,hz*.99,.52,.113,p,.18)
  if name=='shriek':
   for k in [0,1,2]:tone(a,480+k*54,1020+k*73,1.17,.074,p,.52)
   f.wind(a,1.69,.14,p)
 elif name=='roar':
  tone(a,112,53,1.5,.131,p,1.8);f.snort(a,.25,p,1.25);f.wind(a,1.36,.15,p)
 elif name in ('snarl','huff'):f.snort(a,.24 if name=='snarl' else .093,p,.76)
 elif name in ('laugh','echo'):
  for k in range(5):
   tone(a+k*.232,175-9*k,126-k*6,.18,.087,p,.92,1.65 if name=='echo' else .6)
   f.rustle(a+.23*k,.21,260,2000,.12,p)
 elif name in ('hiss','cloth','wind','inhale','scrape','creak','swing','flutter'):
  if name=='hiss':hiss(1.52,.116,2733,7400)
  if name=='cloth':hiss(.7,.11,380,2456)
  if name=='wind':f.wind(a,3.2,.055,p,1142)
  if name=='inhale':f.wind(a,3.7,.093,p,1207);tone(a,86,163,3.2,.066,p,.24)
  if name=='swing':f.swish(a,.48,.192,p)
  if name=='scrape':hiss(1.5,.1);tone(a,640,480,1.44,.047,p,.86)
  if name=='creak':tone(a,154,71,1.91,.11,p,.86);f.wind(a,1.91,.12,p,681)
  if name=='flutter':
   for j in range(6):f.rustle(a+.11*j,.11,1250,3700,.033,p)
 elif name=='buzz':
  tone(a,193,142,2.1,.069,p,1.2);tone(a,201,188,1.95,.053,p,.9)
 elif name in ('glass','ceramic','ice','shatter','drip','water','drop'):
  if name=='drop':tone(a,943,270,.73,.048,p)
  if name=='drip':f.plop(a,.83,p)
  if name=='glass':f.tinkle(a,.085,p)
  if name=='ceramic':f.ring(a,890,.09,p,.46);f.strike(a,.24,p)
  if name=='water':
   hiss(.84,.09,273,2900)
   for j in range(21):f.plop(a+f.rng.random()*.8,.64,p,f.rng.uniform(290,964))
  if name in ('shatter','ice'):
   if name=='shatter':f.strike(a,.67,p);hiss(.95,.18)
   for j in range(28):
    f.ring(a+f.rng.random()**1.6*(.8 if name=='shatter' else 2.1),f.rng.uniform(1220,4380),.076 if name=='shatter' else .038,p,.42)
 elif name in ('roll','rubble','ladder','scuttle'):
  for j in range(9):
   if name=='scuttle':f.rustle(a+j*.11,.085,981,3740,.057,p)
   else:f.steps(a+j*(.32 if name=='ladder' else .15),p,.83)
   if name=='roll':f.drop(a+.15*j,128,72,.21,p,.27)
   if name=='rubble':f.strike(a+f.rng.random(),.28,p)
 elif name=='pluck':f.ring(a,644,.089,p)
 elif name=='cut':
  f.swish(a-.28,.36,.20,p);f.strike(a,.78,p);f.rustle(a,.28,560,2300,.17,p)
 elif name=='bolt':
  f.swish(a,.27,.24,p);tone(a,1485,716,.23,.084,p);f.strike(a+.27,.48,p)
 elif name in ('clap','claps','applause'):
  for j in range({'clap':1,'claps':8,'applause':19}[name]):
   b=a+j*(.58 if name=='applause' else .7)
   v=.165*(1-.6*max(0,j-13)/5)
   for dt,lev in [(0,1),(.006,.86),(.018,.61),(.03,.3)]:
    f.rustle(b+dt,.056,490,3060,v*lev,-.26,1.36,.004)
   f.rustle(b,.12,484,1134,.134,-.28,1.36,.008)
   f.drop(b,900,412,.073,-.22,.09,.86)
   f.rustle(b+.14,.19,281,1826,.061,.54,.74,.002)
 else:raise ValueError(name)
def mix(room):
 n=room['n'];d=room['length'];f.rng=np.random.default_rng(4480+n)
 t=f.clock(d);f.bus=np.zeros((len(t),2),np.float32);f.verb=f.bus.copy()
 for p in (-.87,.87):
  v=(.72+.15*np.sin(1.25*t+p)+.11*np.cos(.55*t+p))*.9
  if n==3:v*=np.interp(t,[0,51.2,51.6,66.1,66.6,d],[1,1,.08,.08,1,1])
  if n==20:v*=np.interp(t,[0,102,107,114,130,137,d],[1,1,.16,.44,.27,0,0])
  f.put(0,(f.noise(d,42,141)*.031+f.noise(d,181,374)*.011+f.noise(d,560,1750)*.003)*v,1,p,.08)
  for k in range(int(d*8)):
   a=f.rng.uniform(0,d-.15)
   f.rustle(a,.028,1290,4980,v[int(a*sr)]*f.rng.uniform(.002,.037),p,.1,.016)
 if n in (9,10,16,17):
  for a in np.arange(1,d-1,3.6):f.plop(a,.28,f.rng.uniform(-1,1))
 for a,name in room['sounds']:sound(a,name)
 for a,x in room['steps']:f.steps(a,np.clip((x-192)/255,-.8,.8),.44)
 for c in room['actions']:
  k=c['kind'];a=c['at'];p=(room['spots'].get(c['name'],[192])[0]-192)/260
  if k=='hit' and c['name']=='Spider':
   sound(a,'wood',.1);sound(a+.04,'crunch',.1)
  elif k=='hit':
   if c['delta']<0:f.strike(a,.94,p);f.drop(a,133,45,.31,p,.59)
   else:sound(a,'deflect',p)
   if n!=20:sound(c['finish'],'cut',p)
  if k=='miss':sound(a,'deflect',p)
  if k=='break':sound(a,'shatter',p)
  if k=='equip':
   f.swish(a-.24,.36,.092,p)
   for j,h in enumerate([1210,1844,2750]):f.ring(a+j*.023,h,.10*.7**j,p,.96)
  if k=='drink':
   sound(a-1.07,'glass',p)
   for j in range(3):f.plop(a-.62+.21*j,1.55,p,435+j*77);f.drop(a-.66+.21*j,340,155,.115,p,.2)
   for j,h in enumerate([523,784,1046,1318,1568,2093]):f.ring(a+j*.068,h,.115*.82**j,p,1.2,.79,(1,2,3))
  if k=='flee':
   when=room['escape']
   f.swish(when-.1,.62,.13,-.3)
   f.rustle(when,.49,190,1150,.12,-.27,.29,.055,.24)
 for takeoff,land,name in room['charges']:
  pan=(room['spots'][name][0]-192)/255
  if not (n==20 and takeoff>=89):
   tone(takeoff-.85,340,1050,.87,.042,pan,0,.23)
   f.ring(takeoff-.05,1500,.046,pan,.45)
  f.swish(takeoff-.08,min(.74,land-takeoff+.14),.12,pan)
 # Let the pursuit cross the stereo field with the creature.
 for path in room.get('pursuits',[]):
  name=path['name']
  if name=='Boar':
   f.snort(.46,.13,-.14,.52)
   for i in range(3):
    for dt in (0,.13):f.rustle(.16+i*.5+dt,.14,150,880,.059,-.1*i,attack=.04)
  elif name=='Hydra':
   for i,(a,x) in enumerate(path['steps']):
    if i%2==0:f.rustle(a-.24,.58,78,1750,.083,(x-192)/290,.45,.28,.41)
  else:
   for i,(a,x) in enumerate(path['steps']):
    pan=(x-192)/270
    f.steps(a,pan,.35)
    if i%2==0:f.rustle(a,.18,1200,3240,.016,pan,.3)
 for j in range(2):
  q=f.clock(2.25);ir=f.noise(2.25,115,3280)*f.env(q,.039,.39)
  ir[:int(.04*sr)]=0;ir/=np.linalg.norm(ir)
  f.bus[:,j]+=.66*f.fftconvolve(.74*f.verb[:,j]+.26*f.verb[:,1-j],ir)[:len(t)]
 return (np.tanh(f.bus*1.62)*.94*np.interp(t,[0,.08,d-.33,d],[0,1,1,0])[:,None]*32767).astype('<i2')
if __name__=='__main__':
 path=f.root/'mix.wav'
 subprocess.run([sys.executable,str(f.root/'foley.py')],check=True)
 source,original=wavfile.read(path)
 output=f.root.parent/'assets/audio/movie.mp3'
 with subprocess.Popen(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(sr),'-ac','2','-i','-','-codec:a','libmp3lame','-b:a','96k',str(output)],stdin=subprocess.PIPE) as enc:
  enc.stdin.write(resample_poly(original.astype(float),sr,source,axis=0).clip(-32767,32767).astype('<i2').tobytes())
  for room in data['rooms'][1:]:
   chunk=mix(room)
   assert len(chunk)==round(sr*room['length'])
   enc.stdin.write(chunk.tobytes())
   print(room['n'],room['title'],flush=True)
  enc.stdin.close()
  if enc.wait():raise RuntimeError('Audio encode failed')
