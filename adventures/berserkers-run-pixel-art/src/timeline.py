"""Turn the supplied boards and dialogue into a fully seekable cue sheet."""
import re,json
from pathlib import Path
base=Path(__file__).resolve().parents[1]
raw=(base/'screenplay.md').read_text(encoding='utf-8').replace('<br>\n','\n').split('## Room ')[1:]
# Extra time before a line for unspoken action, reactions and silence.
breaths={
 2:{1:1,2:1.7,3:2.7,4:1.8,6:.6},
 # Use the pause before the Queen's longer reply to keep the knot pull in sync.
 3:{1:1,3:2.5,5:1,6:1.3,7:.3,9:1.1,10:1.5,11:2.7,12:1.4,14:3.1},
 4:{1:.6,2:1.5,3:1,4:4.8},5:{2:1,4:1.1,5:.8,6:1},
 # Silent opening on the moth and the walk past the chipped step.
 6:{0:7.98,2:2.4},7:{1:1,2:1,4:.8,6:.8,7:1.6},
 8:{1:1.5,2:.7,3:1.4},9:{1:1,2:2.7,3:1.3,4:1.1},
 10:{1:2.3,2:1,4:5,5:1.7,6:4.5},11:{1:1.4,2:1.4,4:2.4},
 12:{1:2.3,3:2.8,4:2.1,5:1},13:{1:1,3:2.6,4:2},
 14:{1:1.8,2:1.1},15:{1:1,2:2.2,4:1.6,5:1.1,6:1.7,7:.9,9:1,10:1.1},
 16:{1:3,2:2.4,4:1.7,5:.8,6:.65,8:1.1},
 17:{1:1,2:1.2,3:1.6,4:3.2},18:{1:1.6},
 19:{1:1,3:2.6,4:3.2,5:1.1,6:1.6},
 20:{1:.5,2:.5,4:5.8,5:1,6:1.2,8:1.7,10:1.6,11:1.5,12:1,13:1.3,14:2,15:2.6,17:1.6,18:4.1,19:4.6,20:4}
}
ends=[0,0,4,3.3,3.9,5.3,4,4.5,3.5,4.4,2.5,4,4.6,3.8,3.6,4.9,4.1,4.3,6,5,24]
def clean(s):
 return s.strip(' “”').replace('’',"'").replace('…','...')
def split(s):
 if len(s)<=73:return [s]
 cuts=[m.start() for m in re.finditer(' ',s) if 16<m.start()<73 and len(s)-m.start()>13]
 i=min(cuts,key=lambda i: abs(i-len(s)/2)-(32 if s[i-1] in '.?!' else 10 if s[i-1]==',' else 0))
 return [s[:i]]+split(s[i+1:])
def make(verbose=False):
 rooms=[];time=0;cards={};seen=set()
 for n,r in enumerate(raw,1):
  title=r.splitlines()[0].split(' — ')[1]
  board=re.findall(r'^\| (.+?) \|\s*$',r,re.M)
  ids,names,fx=[board[i].split(' | ') for i in (0,2,3)]
  for cid,name,eff in zip(ids,names,fx):
   cards[name]=dict(id=cid,name=name,fx=eff,rank=cid[:-1],suit=cid[-1],value=int(re.search(r'\d+',eff)[0]))
  hp,left,weapon,flee,plays=re.search(r'Room \d+ · (\d+)/20 HP.*?· (\d+) cards? left\s+([^\n]+?) · Flee (yes|no) · Plays left (\d+)',r,re.S).groups()
  blade=weapon.split(' · ')[0].split(' ')[-1];limit=weapon.split(' · ')[-1]
  lines=[];i=-1;clock=1.6
  for who,body in re.findall(r'^\*\*(.+?):\*\* (.+)$',r,re.M):
   s=clean(re.sub(r'\*[^*]*\*','',body).strip())
   if not s:continue
   i+=1;clock+=breaths.get(n,{}).get(i,0)
   for text in split(s):
    stop=clock+max(1.45,len(text)/15.2+.31)
    lines.append([round(clock,1),round(stop,1),who,text,i])
    clock=stop+.21
   clock+=.34
  length=39 if n==1 else round(clock+ends[n],1)
  if verbose:
   print(n,title,length,' | '.join(f'{a:g}-{b:g} {s[:15]}' for a,b,w,s,j in lines))
  actions=[]
  for cue in re.findall(r'^> \*\*HUD\*\* · (.+)$',r,re.M):
   kind='flee' if cue.startswith('Flee') else 'miss' if 'Blade fails' in cue else 'equip' if cue.startswith('Equip') else 'break' if 'Shattered' in cue else 'drink' if '♥' in cue else 'hit'
   target=next((name for name in names if name in cue.split(' · ')[0]),'')
   if kind=='miss':target='Reaver'
   number=re.search(r'`([+\-]?\d+)`',cue)
   damage=int(number[1]) if number else None
   limitMatch=re.search(r'\b(max \d+|spent|fresh)\b',cue)
   actions.append(dict(kind=kind,name=target,delta=damage,limit=limitMatch[1] if limitMatch else '',bare='Bare hands' in cue))
   if kind not in ('miss','flee'):
    assert target and target not in seen,target
    seen.add(target)
  rooms.append(dict(n=n,start=round(time,1),length=length,title=title,lines=lines,actions=actions,names=names,hp=int(hp),left=int(left),weapon=blade,limit=limit,flee=flee=='yes',plays=int(plays)))
  time+=length
 assert len(cards)==len(seen)==44
 return dict(rooms=rooms,cards=cards,duration=round(time,1))
if __name__=='__main__':print('Duration',make(True)['duration'])
