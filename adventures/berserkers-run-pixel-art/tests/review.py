from shutil import which
import sys,base64,io,json
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
base=Path(__file__).resolve().parents[1]
out=base/'tests'/'renders'
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=which('chromium'))
 p=b.new_page(viewport={'width':1366,'height':820})
 p.on('pageerror',lambda e:print('ERROR',e))
 p.context.set_offline(True)
 p.set_content((base/'index.html').read_text(encoding='utf-8'),timeout=120000)
 print(p.evaluate("""()=>[snd.duration,production.rooms.map(r=>slots(r)[0].x),Math.max(...production.rooms.flatMap(r=>r.lines.flatMap(a=>messageLines(a[3]).map(storyWidth))))]"""))
 def art(n,t=0):
  s=p.evaluate("([n,t])=>{setTime(production.rooms[n-1].start+t,true);return film.toDataURL()}",[n,t])
  return Image.open(io.BytesIO(base64.b64decode(s.split(',')[1]))).convert('RGB')
 def sheet(name,shots,cols=3,size=1):
  image=Image.new('RGB',(386*cols,218*((len(shots)+cols-1)//cols)))
  for j,(n,t) in enumerate(shots):
   a=art(n,t)
   image.paste(a,(386*(j%cols),218*(j//cols)))
  if size>1:image=image.resize((image.width*size,image.height*size),0)
  image.save(out/(name+'.png'))
 if sys.argv[1:]==['--screenshot']:
  # Export the animation and its HUD without the surrounding player controls.
  p.locator('#cc').click()
  image=p.evaluate("""()=>{
    setTime(production.rooms[1].start + 36.4, true);
    const still=document.createElement('canvas');
    still.width=1280;
    still.height=720;
    const context=still.getContext('2d');
    context.imageSmoothingEnabled=false;
    context.drawImage(film,0,0,still.width,still.height);
    return still.toDataURL('image/png');
  }""")
  (base/'screenshot.png').write_bytes(base64.b64decode(image.split(',')[1]))
 elif len(sys.argv)>1:
  sheet('shots',json.loads(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]))
 else:
  sheet('opening',[(j,0) for j in range(1,21)],4)
  sheet('dialogue',[(j,6.2) for j in range(1,21)],4)
  sheet('hits',p.evaluate("production.rooms.flatMap(r=>r.actions.map(c=>[r.n,c.at+.1]))"),5)
  print(p.evaluate('[snd.duration,position]'))
 b.close()
