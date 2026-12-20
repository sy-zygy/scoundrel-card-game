from shutil import which
from playwright.sync_api import sync_playwright
from pathlib import Path
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=which('chromium'))
 page=b.new_page(viewport={'width':1152,'height':648})
 page.set_default_timeout(120000)
 page.context.set_offline(True)
 page.set_content((root/'index.html').read_text(encoding='utf-8'),timeout=120000)
 print(page.evaluate('''async ()=>{
  const times=[],frames={},hudStates={},letters0=letters;
  for(const [start,end,text] of captions){
   const lines=messageLines(text);
   if(lines.length>2||lines.join(' ')!==text||lines.some(line=>storyWidth(line)>330))throw Error('Narration layout at '+start);
  }
  if(stripWidth>W-8)throw Error('Cards overflow');
  const moves=Object.values(footwork).flat();
  for(const [which,lift,land,x,y] of moves){
   const boot=footAt(which,land);
   if(boot.x!==x||boot.y!==y||boot.rise!==0||boot.pitch!==0)throw Error('Landing '+land);
   if(!Number.isInteger(Math.round(land*100)/10))throw Error('Off-frame step '+land)
  }
  let previous=null;
  function checkWalk(time){
   const pose=movement(), [w,h]=exitSize(time);
   for(const which of ['near','far']){
     const boot=pose.a.feet[which];
     const pos={x:pose.x+round(pose.a.dir*boot.x*w/96),y:pose.y+round((boot.y+1)*h/72)};
     const target=footAt(which,time);
     if(abs(target.x-pos.x)>1||abs(target.y-pos.y)>1)throw Error('Foot placement '+time);
     if(previous&&time!==1.4){
       const dx=pos.x-previous[which].x;
       if(!boot.rise&&!previous[which].rise&&(dx||pos.y!==previous[which].y))throw Error('Sliding foot '+time);
       if((time>=1.4&&time<=3.2||time>=14&&time<=20.1||time>=24.5&&time<=26.7)&&dx<0)throw Error('Reversed stride '+time)
     }
     pose[which]={...pos,rise:boot.rise}
   }
   previous=pose;
  }
  // Both horns must be drawn inside the same rigid skull sprite. Compare
  // its unrotated pixels through the windup, contact and recovery.
  const originalHead=bullHead,originalHorn=horn,originalSprite=sprite;
  let outer,skull,parts,rigidFrames=0,contact;
  sprite=(...args)=>{
    const previous=outer;outer=ctx.getTransform();
    originalSprite(...args);outer=previous
  };
  horn=side=>{if(!parts)throw Error('detached horn '+t);parts.push(side);originalHorn(side)};
  bullHead=(...args)=>{
    parts=[];originalHead(...args);
    if(parts.join()!=='-1,1')throw Error('horn count '+t);
    parts=null;
    if(t<19.2||t>21.2)return;
    const pixels=ctx.canvas.toDataURL();
    if(!skull)skull=pixels;
    if(skull!==pixels)throw Error('head geometry changed at '+t);
    rigidFrames++;
    if(t===events.hit){
      const tip=outer.transformPoint({x:-28,y:-25});
      contact=[round(tip.x),round(tip.y)];
      if(Math.hypot(tip.x-142,tip.y-127)>2||outer.b>-.75)throw Error('horn missed ribs '+contact)
    }
  };
  let words=[];
  letters=(str,...rest)=>{words.push(str);return letters0(str,...rest)};
  const checks=[0,12,18,25,59,81,110,145,155,156,192,196,198,199,200,201,202,203,205,207,209,211,215,233,258,283,291,306,307,316,343,367,378,384,389];
  for(let i=0;i<390;i++){
   const k=performance.now();words=[];render(i/10);checkWalk(i/10);
   if(checks.includes(i)){
     frames[i]=film.toDataURL();
     hudStates[i]=words.filter(s=>String(s).endsWith('/ 20')||String(s).endsWith(' left')||String(s).startsWith('Max '));
   }
   times.push(performance.now()-k);
   if(i%10===0)await new Promise(resolve=>setTimeout(resolve,1));
  }
  if(rigidFrames!==21||!contact)throw Error('incomplete strike');
  bullHead=originalHead;horn=originalHorn;sprite=originalSprite;
  for(const i of checks.reverse()){
   render(i/10);
   if(film.toDataURL()!==frames[i])throw Error('Seek mismatch at '+i);
   const hp=i<201?20:i<307?13:19,left=i<156?44:i<201?43:i<307?42:41;
   if(!hudStates[i].includes(hp+' / 20')||!hudStates[i].includes(left+' left'))throw Error('HUD at '+i);
  }
  times.sort((a,b)=>a-b);return {frames:times.length,rigidFrames,contact,seeks:checks.length,footContacts:moves.length,medianMs:times[195],p95Ms:times[371],worstMs:times[389]};
 }'''))
 b.close()
