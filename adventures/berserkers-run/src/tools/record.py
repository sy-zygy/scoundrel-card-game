"""Optional local regeneration. Run with kokoro-onnx and the model-files-v1.0 ONNX and voice bank in MODEL_DIR."""
import sys, pathlib, numpy as np, onnxruntime as rt, subprocess,json
from kokoro_onnx import Kokoro
p=pathlib.Path(sys.argv[1])
opts=rt.SessionOptions()
opts.intra_op_num_threads=3
opts.inter_op_num_threads=1
engine=Kokoro.from_session(rt.InferenceSession(str(p/'kokoro-v1.0.onnx'),sess_options=opts,providers=['CPUExecutionProvider']),str(p/'voices-v1.0.bin'))
voices={'hero':('bm_george',1,.98),'mad':('bm_fable',.94,1.06),'reaver':('bm_lewis',.97,.85),'knight':('am_onyx',.91,.94),'witch':('bf_emma',.82,1),'goblin':('am_puck',1,1.23),'giant':('am_fenrir',.9,.68)}
stream=[np.zeros(6000,'f')];takes=[None]
lines=open('assets/voices/lines.txt').read().splitlines()+['hero|Ha! Ha, ha!','hero|Hah!','hero|Ah!','hero|Ha! Ha ha ha ha!','hero|Ugh!']
for i,line in enumerate(lines,1):
 who,text=line.split('|')
 name,speed,ratio=voices[who]
 if i in [20,27,28,35,36,39,40,41]:speed*=.88
 wave,sr=engine.create('Aye.' if i==40 else text,voice=name,speed=speed,lang='en-gb' if name[0]=='b' else 'en-us')
 wave=np.interp(np.arange(0,len(wave),ratio),np.arange(len(wave)),wave).astype('f')
 wave*=min(.78/max(abs(wave)),.148/np.std(wave))
 wave=np.tanh(wave)
 n=len(wave)
 env=np.array([np.std(wave[a:a+960]) for a in range(0,n,960)])
 takes.append([who,text,sum(map(len,stream))/sr,n/sr,[int(min(x*9,1)*100) for x in env]])
 stream.extend([wave,np.zeros(3600,'f')])
 print(i,round(n/sr,2),text,flush=True)
subprocess.run('ffmpeg -loglevel error -y -f f32le -ar 24000 -ac 1 -i pipe:0 -b:a 80k assets/voices/dialogue.mp3'.split(),input=np.concatenate(stream).astype('f').tobytes(),check=True)
json.dump(takes,open('assets/voices/takes.json','w'))
