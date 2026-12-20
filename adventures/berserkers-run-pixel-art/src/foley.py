"""Original stereo effects for The Old Arena, synthesized at build time."""
import json
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile
from pathlib import Path
root=Path(__file__).resolve().parent
# Shared with the sprite renderer. Landing times are authored in tenths of a second.
footwork=json.loads((root/'footwork.json').read_text(encoding='utf-8'))
rng=np.random.default_rng(9352)
sr=44100
length=39
bus=np.zeros((sr*length,2),np.float32)
verb=bus.copy()
def clock(d):
    return np.arange(round(d*sr))/sr
def noise(d,lo,hi):
    x=rng.standard_normal(round(d*sr))
    z=sosfilt(butter(3,[lo,hi],btype='bandpass',fs=sr,output='sos'),x)
    return z/np.std(z)
def sin(hz):
    return np.sin(2*np.pi*np.cumsum(hz)/sr)
def env(t,a,b):
    return (1-np.exp(-t/a))*np.exp(-t/b)
def put(start,data,amp=1,pan=0,space=.35):
    n=round(sr*start)
    if n>=len(bus):return
    snd=(data[:len(bus)-n,None]*amp)*np.sqrt([.5-.45*pan,.5+.45*pan])
    bus[n:n+len(snd)]+=snd
    verb[n:n+len(snd)]+=snd*space
def rustle(start,d,sub,top,amp,pan=0,space=.38,attack=.08,decay=.23):
    t=clock(d)
    put(start,noise(d,sub,top)*env(t,d*attack,d*decay),amp,pan,space)
def drop(start,hz,lo,vol,pan=0,d=.6,space=.45):
    t=clock(d)
    f=lo+(hz-lo)*np.exp(-t*12/d)
    put(start,sin(f)*env(t,.002,d/5),vol,pan,space)
def ring(start,hz,amp,pan=0,d=.6,space=.8,partials=(1,2.14,3.78,5.36)):
    t=clock(d)
    x=sum(sin(hz*f*(1+.001*np.sin(21*t)))*env(t,.001,d/(5+i))*(.33**i) for i,f in enumerate(partials))
    put(start,x,amp,pan,space)
def wind(start,d,amp,pan=0,cut=700):
    t=clock(d)
    put(start,(noise(d,80,cut)*.72+noise(d,260,cut+800)*.28)*np.sin(t*np.pi/d)**2,amp,pan,.46)
def strike(start,size=1,pan=0):
    drop(start,220,58,.47*size,pan,.47)
    rustle(start,.23,70,400,.33*size,pan,attack=.006)
    rustle(start,.075,690,5800,.19*size,pan,attack=.02)
def steps(start,pan,level=.55):
    # Leather meets sand, followed by a short scuff. Keep the pitched bass
    # impact and long room tail for combat. The two brief noise layers occupy
    # the original sample lengths so the rest of the seeded mix stays intact.
    rustle(start,.23,135,385,.084*level,pan,.16,attack=.034,decay=.19)
    rustle(start,.075,510,1510,.032*level,pan,.13,attack=.083,decay=.28)
    rustle(start+.014,.35,480,2400,.035*level,pan,.11,attack=.07,decay=.19)
    rustle(start+.028,.37,184,540,.031*level,pan,.12,attack=.063,decay=.16)
    for j in range(11):
        rustle(start+.012+rng.random()*.09,.017,950,3600,.011*level,pan,.08)
    rustle(start-.091,.17,280,1280,.017*level,pan,.12,attack=.17,decay=.23)
def landing(cue):
    _,_,time,_,_,_,level,pan=cue
    if level:
        steps(time,pan,level)
def footsteps(*sections):
    for section in sections:
        for cue in footwork[section]:
            landing(cue)
def clank(start,amp,pan):
    strike(start,.63*amp,pan)
    for n,h in enumerate([437,784,1183,1521,2065,2914]):
        ring(start+n*.0006,h+rng.random()*18,.044*amp,pan,.48+rng.random()*.72)
    rustle(start,.29,1700,4820,.064*amp,pan,attack=.005)
def snort(start,amp,pan,d=.63):
    t=clock(d)
    f=(107+36*np.sin(np.pi*t/d)-55*t/d)*(1+.1*noise(d,15,50))
    x=sum(sin(f*j)*(.84**j) for j in range(1,16))
    y=.33*x+.54*noise(d,246,1270)+.16*noise(d,1060,4200)
    y*=np.interp(t/d,[0,.05,.17,.45,.7,1],[0,.7,1,.72,.85,0])**2
    put(start,y*(.63+.33*sin(f*.38)),amp,pan,.43)
def tinkle(start,amp,pan=0):
    for delta,f in [(0,1148),(.016,1755),(.13,2680)]:
        ring(start+delta,f,amp*(.4 if delta else 1),pan,.64)
    rustle(start,.06,1800,4700,amp*.6,pan,attack=.006)
def plop(start,vol=1,pan=.6,hz=490):
    t=clock(.1)
    put(start,sin(hz*(1+t*6))*env(t,.003,.018),vol*.056,pan,.5)
def swish(start,d,vol,pan=0):
    wind(start,d,vol,pan,900)
    wind(start+d*.26,d*.68,vol*.36,pan+.08,3800)
    t=clock(d)
    put(start,sin(110+130*(1-t/d))*np.sin(t*np.pi/d)**4,.27*vol,pan)
def room_one():
    global bus,verb
    # Broad, low air and flickering sconces. The silence after the bow is intentional.
    t=clock(length)
    bed=np.interp(t,[0,.4,10.8,11.45,12.1,13,19.5,20,20.65,21.3,38.2,39],[.22,1,1,.11,.08,.92,1,.1,.15,1,1,0])
    for p in [-.84,.84]:
        air=noise(length,42,136)*.031+noise(length,205,356)*.004+noise(length,655,1480)*.0019
        put(0,air*bed*(.8+.14*np.sin(t*1.76+p)+.1*np.cos(t*2.14)),1,p,.08)
        put(0,noise(length,113,350)*.012*bed,1,p,.05)
        for i in range(420):
            a=rng.uniform(.01,38.7)
            rustle(a,rng.uniform(.008,.048),rng.uniform(360,1900),rng.uniform(2600,8000),rng.uniform(.002,.033)*bed[int(sr*a)],p,.1,.012)
    for a in [0,6.7,12.6,17,23.4,27,32.7]:
        wind(a,rng.uniform(2,4),.012,rng.uniform(-.5,.5),350)
    # The entrance, a boot and a blade of grass.
    clank(.17,.58,-.42)
    for j in range(5):
        clank(.44+j*.088,.21,-.45)
    wind(.7,1.25,.052,-.64,465)
    footsteps('entry')
    rustle(2.16,.29,1450,6700,.044,-.5)
    # A single pair of hands, high in the gallery.
    for j in range(10):
        a=4.45+.7*j
        for b,lev in [(0,1),(.006,.82),(.016,.51),(.029,.26)]:
            rustle(a+b,.052,540,3040,.172*lev,-.26,1.36,.004)
        rustle(a,.116,510,1250,.12,-.28,1.26,.008)
        drop(a,913+rng.uniform(-48,48),424,.081,-.22,.09,.86)
        rustle(a+.132,.18,283,1700,.061,.54,.66,.002)
    rustle(7.21,.51,170,1120,.061,-.5)
    snort(8.62,.135,.09,.66)
    steps(9.52,.03,1.34)
    clank(9.77,.29,.02)
    steps(10.18,-.1,1.44)
    swish(10.67,.47,.194,-.37)
    rustle(11.13,.14,330,3300,.082,-.38)
    snort(12.21,.14,.43,.43)
    steps(12.48,.41,.36)
    plop(13.22,.87,.71)
    plop(13.49,.68,.73,709)
    tinkle(13.36,.027,-.32)
    # Pickup and charge
    footsteps('pickup','charge')
    swish(15.27,.48,.108,-.34)
    rustle(15.51,.33,2310,8050,.09,-.3)
    for k,f in enumerate([1235,1891,2784,3260]):
        ring(15.59+k*.014,f,.094*(.67**k),-.32,1.2)
    wind(16.69,2.74,.034,-.14,285)
    snort(17.53,.168,.05,.86)
    drop(18.55,105,46,.28,.04,.61)
    wind(19.25,.71,.146,-.18,465)
    swish(19.77,.43,.34,-.19)
    # Two contacts, punctuated by a low, brief vacuum of air.
    for a,pan in [(20.1,-.18),(21.68,.04)]:
        strike(a,1.4,pan)
        drop(a,149,34,.68,pan,.97,.55)
        rustle(a,.42,330,2800,.27,pan,.42,.008)
        for i in range(18):
            rustle(a+rng.uniform(.01,.145),.066,245,1700,.10,pan)
    rustle(20.17,.36,2580,5170,.09,-.28,.54)
    swish(21.37,.43,.27,-.03)
    ring(21.66,1386,.118,.08,.71)
    ring(21.68,2341,.071,.08,.59)
    snort(21.9,.18,.12,.74)
    clank(22.64,.66,.11)
    landing(footwork['recoil'][1])
    wind(22.85,.61,.166,.12,505)
    strike(23.3,1.76,.11)
    drop(23.3,91,33,.75,.11,1.6,.72)
    rustle(23.32,.98,156,1800,.15,.1)
    clank(23.49,.65,.15)
    landing(footwork['recoil'][3])
    # Low falling whistle with a breathy edge.
    d=1.32
    w=clock(d)
    f=np.interp(w,[0,.1,.32,.61,1,1.32],[494,662,652,591,481,427])+4*np.sin(w*22)
    a=np.interp(w,[0,.11,.3,.88,1.21,d],[0,.85,.96,.72,.36,0])
    put(25.24,(sin(f)+.078*sin(2*f)+.091*noise(d,450,1480))*a,.139,-.24,.92)
    footsteps('crossing','stumble')
    snort(26.71,.072,.19,.44)
    wind(28.51,.61,.057,.54)
    # Water, glass and a rising crystalline tail on the heal.
    rustle(29.02,.45,720,4800,.073,.64)
    tinkle(29.07,.093,.69)
    for j in range(10):
        plop(29.07+rng.random()*.38,.68,.6,rng.uniform(320,1260))
    drop(29.67,598,318,.127,.49,.14)
    for a in [29.95,30.17,30.45]:
        drop(a,340,135,.13,.43,.24)
        rustle(a,.166,180,1650,.104,.49)
        plop(a+.071,1.3,.5,rng.uniform(450,639))
    wind(30.33,1.08,.069,.38,1450)
    for j,f in enumerate([523,784,1046,1318,1568,2093]):
        ring(30.65+.068*j,f,.119*(.82**j),.36,.91+j*.21,.78,(1,2,3,4))
    for j in range(22):
        ring(rng.uniform(30.68,32.06),rng.uniform(1580,5130),.012,rng.uniform(.15,.71),.26)
    tinkle(31.8,.055,.7)
    rustle(31.8,.38,1600,5100,.061,.71)
    for i in range(9):plop(31.83+rng.random()*.29,.54,.73,rng.uniform(540,1290))
    rustle(32.42,.46,135,2200,.074,.48)
    rustle(33.03,.31,310,3200,.049,.51)
    snort(34.25,.38,.21,.72)
    steps(34.54,.22,.91)
    swish(34.42,.4,.081,.52)
    footsteps('retreat')
    # Ratchet the portcullis up, then leave it open for the second runner.
    for j in range(10):clank(34.55+.126*j,.13+.01*j,.47)
    rustle(34.58,1.28,78,1140,.088,.51,.39,.58)
    clank(35.84,.38,.55)
    snort(36.21,.145,.29,.51)
    for j in range(8):
        a=34.87+j*.5
        for dt in (0,.13):
            rustle(a+dt,.14,145,560,.056,.16+j*.05,attack=.044)
            rustle(a+dt,.07,530,1660,.045,.16+j*.05,attack=.03)
    # Decorrelated stone reflections, then mild peak saturation.
    d=2.37
    v=clock(d)
    for channel in range(2):
        ir=(noise(d,110,3200)+.12*noise(d,350,6000))*env(v,.042,.43)
        ir[:int(.038*sr)]=0
        ir/=np.linalg.norm(ir)
        for when,level in [(.062,.25),(.115,.18),(.21,.11),(.34,.055)]:
            ir[int((when+rng.uniform(-.012,.012))*sr)]+=level
        bus[:,channel]+=.72*fftconvolve(verb[:,channel]*.73+verb[:,1-channel]*.27,ir)[:len(bus)]
    bus=np.tanh(bus*1.62)*.94
    bus*=np.interp(t,[0,.03,38.75,39],[0,1,1,0])[:,None]
    wavfile.write(root/'mix.wav',sr,(bus*32767).astype('int16'))
    print('Track duration',len(bus)/sr,'RMS',20*np.log10(np.mean(bus**2)**.5),'Peak',np.max(np.abs(bus)))

if __name__=='__main__':room_one()
