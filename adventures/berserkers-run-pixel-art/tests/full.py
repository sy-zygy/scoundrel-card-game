"""Seek consistency, board and caption proofs, and all production frames."""
from playwright.sync_api import sync_playwright
from pathlib import Path
from shutil import which
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=which('chromium'))
 p=b.new_page()
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.context.set_offline(True)
 p.set_content((root/'index.html').read_text(encoding='utf-8'),timeout=120000)
 p.wait_for_function('snd.readyState>=2')
 print('audio',p.evaluate('[duration,snd.duration]'))
 assert p.evaluate('Math.abs(duration-snd.duration)<.08')
 print(p.evaluate("""()=>{
 let seen=[],kills=0,fled=0,lines=0,left=44,hp=20;
 for(let r of production.rooms){
  if(r.left!==left||r.hp!==hp)throw Error('board change in '+r.n);
  for(let [u,v,w,s] of r.lines){
   if(u<1.5||v>r.length||v-u<1.3||messageLines(s).some(l=>storyWidth(l)>330))throw Error(s);
   lines++
  }
  for(let [start,end] of r.moves){
   let last=gait(r,start);
   for(let frame=1;frame<(end-start)*10-.001;frame++){
    let now=gait(r,start+frame/10);
    let support=['near','far'].some(k=>{
      let b=last.feet[k],c=now.feet[k];
      return !c.rise&&!b.rise&&abs(last.x+b.x*last.dir-now.x-c.x*now.dir)<.01
    });
    if(!support&&last.feet.far.rise+last.feet.near.rise>0&&now.feet.far.rise+now.feet.near.rise>0){
     // A contact between samples can switch the stance leg.
     if(last.feet.far.rise&&now.feet.far.rise||last.feet.near.rise&&now.feet.near.rise)throw Error('foot slide '+r.n+' at '+start)
    }
    last=now
   }
  }
  for(let slot of slots(r)){
   if(slot.x<3||slot.x+slot.w>381)throw Error('slot at '+r.n);
   if(slot.w-width(slot.rank)-width(slot.name)-width(slot.fx)<18)throw Error('card '+slot.name);
  }
  for(let a of r.actions){
   if(a.at>=r.length||a.finish>=r.length)throw Error('late '+a.name);
   if(a.kind==='flee'){fled++;continue}
   if(a.kind==='miss')continue;
   if(a.kind==='hit')kills++;
   if(seen.includes(a.name))throw Error('duplicate '+a.name);
   seen.push(a.name);left--;
   hp=max(0,hp+a.delta);
   if(board(r,a.at).hp!==hp||board(r,a.at).left!==left)throw Error('cue '+a.name)
  }
 }
 if(kills!==26||seen.length!==44||hp!==0||fled!==5)throw Error('tally');
 return {kills,fled,lines,left,hp}
}"""))
 print(p.evaluate("""()=>{
   const messages=[],captures=[];
   const origText=floatingText,origCloud=escapeCloud,origCask=cask,origSet=setRoom;
   let casks=0,fog=0,rooms=0,defeats=0,escapes=0,charges=0;
   floatingText=(label,...rest)=>{messages.push(label);origText(label,...rest)};
   escapeCloud=(r,front)=>{if(front)fog++;origCloud(r,front)};
   cask=(...args)=>{casks++;origCask(...args)};
   setRoom=n=>{rooms++;origSet(n)};
   for(let r of production.rooms){
     for(let c of r.actions){
       if(c.kind==='hit'){
         messages.length=0;render(r.start+c.finish+.3);
         if(!messages.includes('-'+cards[c.name].value))throw Error('missing enemy HP '+c.name);
         defeats++
       }
       if(c.kind==='flee'){
         messages.length=0;fog=0;render(r.start+r.escape+.3);
         if(!messages.includes('You flee')||fog!==1)throw Error('escape '+r.n);
         escapes++
       }
     }
     for(let [a,b,name] of r.charges){
       render(r.start+(a+b)*.5);
       let pose=r.n===1?movement().a:performancePose(r,board(r));
       if(!pose.streaks||pose.blade&&!pose.charge)throw Error('missing charge '+name);
       charges++;
     }
   }
   const [six,nineteen,twenty]=[5,18,19].map(i=>production.rooms[i]);
   rooms=0;render(six.start+34);if(rooms!==0)throw Error('room still visible on chute');
   casks=0;render(nineteen.start+48);if(casks<1)throw Error('missing barrel in 19');
   casks=0;for(let i=0;i<137;i+=2)render(twenty.start+i);
   if(casks)throw Error('barrel in 20');
   rooms=0;render(twenty.start+130);if(rooms)throw Error('spectator not shown');
   floatingText=origText;escapeCloud=origCloud;cask=origCask;setRoom=origSet;
   function bar(hp,seconds){
     t=seconds;box(ink,0,0,384,216);lifeBar(hp,{});
     return [...ctx.getImageData(18,6,1,1).data].join();
   }
   if(bar(5,1)===bar(5,1.5)||bar(6,1)!==bar(6,1.5)||bar(0,1)===bar(0,1.5))throw Error('low health blink');
   return {defeats,escapes,charges}
 }"""))
 print(p.evaluate("""()=>{
   // Check the actual boards, including both routes in the bridge escape.
   let paths=[];
   for(const r of production.rooms.slice(0,-1)){
     const next=production.rooms[r.n];
     const alive=r.names.filter(name=>cards[name].fx.startsWith('Hit')&&
        !r.actions.some(c=>c.kind==='hit'&&c.name===name));
     const carried=alive.filter(name=>!r.escape||next.names.includes(name));
     const entries=(next.pursuits||[]).filter(p=>p.arrival).map(p=>p.name);
     if(entries.length!==carried.length)throw Error('wrong arrival count '+next.n);
     for(const name of carried){
       const arrive=pursuitPose(next,name,0);
       if(!next.names.includes(name)||!arrive?.arrival)throw Error('missing '+name+' in '+next.n);
       const [x,y]=next.spots[name];
       if((x-arrive.x)*arrive.dir<12||arrive.y>=y)throw Error('stationary arrival '+name);
       const [u,v]=locationOf(next,name,1.4);
       if(abs(u-x)>2||abs(v-y)>1)throw Error('arrival discontinuity '+name);
       if(r.n===1){
         // Both actors must clear the mouth of the stair, in that order.
         const lead=(()=>{render(37.4);return movement()})();
         const pig=arenaBoar(37.4),sill=arenaBoar(38.4),inside=arenaBoar(38.8);
         if(lead.x<303||lead.y>121||pig.x>289||abs(sill.x-311)>2||
            sill.y>118||inside.y>=110||sill.size*34>19)throw Error('Boar at gate');
         for(let f=381;f<390;f++){
           render(f/10);
           const sample=scene.getContext('2d').getImageData(294,86,34,5).data;
           for(let i=2;i<sample.length;i+=4)if(sample[i]>65)throw Error('bars in doorway at '+f)
         }
       }else{
         const run=pursuitPose(r,name,r.length-.1),[a,b]=run.track.moves.at(-1);
         const from=pursuitPose(r,name,a),half=pursuitPose(r,name,(a+b)/2);
         if(run.arrival||!half.drive||half.dir!==run.dir)throw Error('no chase '+name);
         if(r.n===18&&name==='Reaver'){
           if(run.y<215||half.y<170)throw Error('stair shortcut')
         }else{
           if((half.x-from.x)*run.dir<65||(run.x-half.x)*run.dir<60||
              (run.dir>0?run.x<384:run.x>0))throw Error('stopped short '+name);
           const lead=gait(r,(a+b)/2);
           if((lead.x-half.x)*run.dir<22||lead.dir!==run.dir)throw Error('overtook hero '+name)
         }
       }
       paths.push(r.n+' '+name)
     }
   }
   if(paths.length!==8)throw Error('missing pursuit');
   return {pursuits:paths}
 }"""))
 print(p.evaluate("""()=>{
   const drawHorn=horn,drawFist=fist,drawFingers=giantFingers;
   let left,right,hands,grip;
   horn=d=>{if(d<0)left++;else right++;drawHorn(d)};
   for(let i=0;i<250;i++){
     left=right=0;
     render(i/10);
     if(left!==1||right!==1)throw Error('horn count at '+t)
   }
   horn=drawHorn;
   fist=(...args)=>{hands++;drawFist(...args)};
   giantFingers=g=>{hands++;grip=g;drawFingers(g)};
   const room=production.rooms[15];
   let previous;
   for(let i=478;i<610;i++){
     hands=0;grip=null;render(room.start+i/10);
     if(hands!==2)throw Error('Giant hand count '+hands+' at '+t);
     if(i<498||i>595)continue;
     const a=performancePose(room,board(room));
     if(!grip?.front||grip.curl!==1||grip.x+1!==a.x||grip.y+22!==a.y)
       throw Error('broken grip at '+t);
     if(previous&&grip.y>previous.y)throw Error('lift reversed at '+t);
     previous=grip
   }
   fist=drawFist;giantFingers=drawFingers;
   // Count stained sand without the actors obscuring the centres.
   const grows=[0,0,0];
   for(let tick of [108.6,111.6,117,124.2]){
     let c=on(surface(),()=>spreadingBlood(tick));
     for(let j=0;j<3;j++){
       let {x,y}=sandStains[j],count=0;
       const patch=c.getContext('2d').getImageData(x-34,y-10,68,32).data;
       for(let i=3;i<patch.length;i+=4)if(patch[i])count++;
       if(count<=grows[j])throw Error('stain '+j+' at '+tick);
       grows[j]=count
     }
   }
   return {hornFrames:250,giantFrames:132,stains:grows.length}
 }"""))
 print(p.evaluate("""()=>{
   // Track the Nectar through the handoff and both walks past the bar.
   const origVessel=vessel,origHero=hero,events=[];
   vessel=(name,...args)=>{if(name==='Nectar')events.push('nectar');origVessel(name,...args)};
   hero=(...args)=>{events.push('hero');origHero(...args)};
   for(const when of [0,3,4.5,4.6,4.7,6,22.5,39.6,40.2]){
     events.length=0;render(production.rooms[9].start+when);
     if(events.join()!==(when<4.7?'hero,nectar':'nectar,hero'))throw Error('bar layers at '+when)
   }
   vessel=origVessel;hero=origHero;
   const six=production.rooms[5];
   if(six.lines[0][0]!==9.6||!six.lines[0][3].startsWith('A Banshee'))throw Error('Room 6 opening');
   const levels=['fresh','max 13','max 10','max 8','max 6','max 4','max 2','spent'];
   const wear=levels.map(l=>bladeFinish(l).wear);
   if(wear[2]>.1||wear.at(-1)!==1||wear.some((v,i)=>i&&v<=wear[i-1]))throw Error('blade wear');
   const originalTail=fiendTail,originalHead=bitingHead,originalJaws=jaws;
   let tails=0,heads=0,clamps=0;
   fiendTail=(...args)=>{tails++;originalTail(...args)};
   for(let i=180;i<=230;i++)render(production.rooms[3].start+i/10);
   if(tails!==51)throw Error('tail continuity');
   fiendTail=originalTail;
   let room=production.rooms[8];
   render(room.start+36.5);
   let raised=performancePose(room,board(room));
   render(room.start+37.2);
   let stamp=performancePose(room,board(room));
   if(raised.feet.near.y>-21||stamp.feet.near.y<-5||stamp.hand[0]>0||
      abs(stamp.x-stamp.feet.near.x-3-locationOf(room,'Spider')[0])>1)throw Error('boot placement');
   jaws=(...args)=>{heads++;originalJaws(...args)};
   bitingHead=pose=>{
     if(t>=39.4&&t<=41.3){
       const {hx,hy,shoulderX,shoulderY,open}=pose;
       if(round(open*11)!==0||abs(hx+18-shoulderX)>1||abs(hy+6-shoulderY)>1)throw Error('bite alignment '+t);
       clamps++
     }
     originalHead(pose)
   };
   for(let i=370;i<430;i++){
     heads=0;render(production.rooms[18].start+i/10);
     if(heads!==(t<42.2?6:7))throw Error('Hydra head count at '+t)
   }
   jaws=originalJaws;bitingHead=originalHead;
   if(clamps!==20)throw Error('bite duration');
   return {wear,tails,clamps}
 }"""))
 for n in range(1,21):
  print(n,p.evaluate("""n=>{
    let r=production.rooms[n-1],samples=[],targets=[0,...r.actions.map(a=>a.at),r.lines[0][0],r.length-.2];
    for(let p of r.pursuits||[])for(let [a,b] of p.moves)targets.push((a+b)*.5);
    if(n===1)targets.push(10.9,19.8,20.2,20.6,35.2,37.5,38.4);
    if(n===2)targets.push(6,30.8,34.6,36.2,38);
    if(n===3)targets.push(5.5,6.9,8.6,10.5,12.1,14.6,15.8,47.5,51.2,56.3,68.4);
    if(n===6)targets.push(3.6,13,14.8,15.4,16.1,16.4,28);
    if(n===14)targets.push(6.4,21.9,22.4,27.1);
    if(n===18)targets.push(2,9,16.8);
    if(n===4)targets.push(18.8,21.5,22.1,22.8);
    if(n===9)targets.push(36.5,37.1);
    if(n===10)targets.push(4.5,4.7,22.5,24.3,24.7,39.6,40.2);
    if(n===11)targets.push(22.7,27.1);
    if(n===19)targets.push(38.6,39.1,39.3,39.6,40.5,41.5,42.3);
    if(n===16)targets.push(48.9,49.5,52,54.9,59.5,59.9,60.4);
    if(n===20)targets.push(104,108.6,110,111.6,117,124.2);
    let hash=()=>{let h=0;for(let v of new Uint32Array(ctx.getImageData(0,0,W,H).data.buffer))h=Math.imul(h^v,16777619);return h};
    let check=targets.map(s=>{render(r.start+s);return hash()});
    for(let i=0;i<round(r.length*10);i++){
     let u=r.start+i/10,now=performance.now();
     try{render(u)}catch(e){throw Error('Room '+n+' frame '+i+' '+e.stack)}
     if(activeRoom!==n||frame!==i)throw Error('clock '+i);
     samples.push(performance.now()-now)
    }
    for(let i=targets.length-1;i>=0;i--){
     render(r.start+targets[i]);
     if(hash()!==check[i])throw Error('seek mismatch in '+n+' at '+targets[i])
    }
    samples.sort((a,b)=>a-b);
    return {frames:samples.length,checks:check.length,median:samples[floor(samples.length*.5)],p95:samples[floor(samples.length*.95)]}
   }""",n),flush=True)
 assert not errors,errors
 b.close()
 print('PASS')
