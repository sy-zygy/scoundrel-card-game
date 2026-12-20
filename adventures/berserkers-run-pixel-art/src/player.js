const byId=id=>document.getElementById(id);
const film=byId('film'),player=byId('player'),stage=byId('stage'),controls=byId('controls');
const play=byId('play'),mute=byId('mute'),seek=byId('seek'),vol=byId('vol'),full=byId('full'),cc=byId('cc'),speed=byId('speed'),rates=byId('rates');
const snd=new Audio();
snd.preload='auto';
snd.src="data:audio/mpeg;base64,AUDIO_DATA";
snd.volume=Number(vol.value);
const svg=body=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+body+'</svg>';
const icons={
 play:svg('<path d="M6 3.9c0-.8.8-1.2 1.5-.8l13 8c.7.4.7 1.4 0 1.8l-13 8c-.7.4-1.5 0-1.5-.8z"/>'),
 pause:svg('<rect x="5" y="4" width="5" height="16" rx=".7"/><rect x="14" y="4" width="5" height="16" rx=".7"/>'),
 replay:svg('<path fill="none" stroke="currentColor" stroke-width="2" d="M5 9 A8 8 0 1 1 4.5 14"/><path d="M2 3v8h8z"/>'),
 sound:'<path stroke="none" fill="currentColor" d="M2 8.6h4.1L12 4v16l-5.9-4.6H2z"/>',
 unmuted:'<path d="M15.5 8.3a5.1 5.1 0 0 1 0 7.4M18.1 5a9.15 9.15 0 0 1 0 14"/>',
 muted:'<path d="m16 9 5 6m0-6-5 6"/>',
 full:svg('<path d="M3 9V4h6m6 0h6v5m0 6v5h-6m-6 0H3v-5"/>'),
 exit:svg('<path d="M9 3v6H3m18 0h-6V3m0 18v-6h6M3 15h6v6"/>')
};
function label(btn,text,key){
 btn.setAttribute('aria-label',text);btn.title=text+' ('+key+')'
}
const clockText=seconds=>floor(seconds/60)+':'+String(floor(seconds)%60).padStart(2,'0');
let position=0,playing=false,dragging=false,animation=0,lastFrame=-1,hideTimer=0,cinema=false,pseudo=false;
// The canvas and its separate audio element do not have the implicit
// keep-awake behaviour of a native video element.
let screenLock=null,requestPending=false,pageHidden=false;
function needsScreen(){
 return cinema&&playing&&!dragging&&!snd.paused&&!snd.ended&&!pageHidden&&document.visibilityState==='visible'
}
async function syncScreenLock(){
 if(!needsScreen()){
   const old=screenLock;
   screenLock=null;
   if(old&&!old.released)try{await old.release()}catch{}
   return
 }
 if(requestPending||screenLock||!navigator.wakeLock?.request)return;
 requestPending=true;
 try{
   const token=await navigator.wakeLock.request('screen');
   if(!needsScreen()||token.released){await token.release();return}
   screenLock=token;
   token.addEventListener('release',()=>{
     if(screenLock===token)screenLock=null
   },{once:true})
 }catch{
   // Device power policy, browser permissions and embedding can deny a lock.
   // Keep playback running and try again on the next playback or focus event.
 }finally{requestPending=false}
}
for(const type of ['play','playing','pause','ended'])snd.addEventListener(type,syncScreenLock);
document.addEventListener('visibilitychange',syncScreenLock);
window.addEventListener('focus',syncScreenLock);
window.addEventListener('pagehide',()=>{pageHidden=true;syncScreenLock()});
window.addEventListener('pageshow',()=>{pageHidden=false;syncScreenLock()});
function fit(){
 let w=window.innerWidth,h=window.innerHeight,compact=h<591&&w>h;
 let availW=w-(cinema?0:w<=700?24:w<=1140?44:64);
 const stacked=availW<=575||(h-(compact?44:113))*W/H<576;
 let availH=h-(cinema?0:compact?(stacked?68:44):stacked?128:w<920?113:h<=790?104:118);
 let scale=min(availW/W,availH/H);
 if(scale>=1&&floor(scale)/scale>.83)scale=floor(scale);
 let size=max(100,floor(W*scale));
 document.documentElement.style.setProperty('--screen',size+'px')
}
const picker=byId('rooms'),bookmarks=byId('bookmarks');
const prevRoom=byId('previousRoom'),nextRoom=byId('nextRoom'),tip=byId('seekTip');
function skipRoom(offset){
 const target=production.rooms[chapterNum-1+offset];
 if(target)jump(target.start)
}
prevRoom.onclick=()=>skipRoom(-1);
nextRoom.onclick=()=>skipRoom(1);
function seekLabel(room,time,x){
 tip.hidden=false;tip.textContent='Room '+room.n+' · '+clockText(time);
 tip.style.left=clamp(x,tip.offsetWidth/2,seek.offsetWidth-tip.offsetWidth/2)+'px'
}
for(let r of production.rooms){
 if(r.n===1)r.title='The Old Arena';
 picker.add(new Option(String(r.n).padStart(2,'0')+' · '+r.title+'   '+clockText(r.start),r.n));
 const mark=document.createElement('button'),last=production.rooms[r.n-2];
 mark.className='roomMark';
 mark.setAttribute('aria-label','Room '+r.n+' · '+r.title+' · '+clockText(r.start));
 mark.style.left=r.start/duration*100+'%';
 mark.style.setProperty('--gap',min(r.length,last?last.length:Infinity)/duration*100+'%');
 mark.onclick=()=>{jump(r.start);tip.hidden=true};
 mark.onpointerenter=mark.onfocus=()=>seekLabel(r,r.start,6+mark.offsetLeft);
 mark.onpointerleave=mark.onblur=()=>{tip.hidden=true};
 bookmarks.append(mark)
}
picker.onchange=()=>{jump(production.rooms[picker.selectedIndex].start);player.focus({preventScroll:true})};
seek.max=duration;byId('total').textContent=clockText(duration);
let chapterNum=0;
function setTime(time,force=false){
 position=clamp(time,0,duration);
 let next=floor(position*10+.00001);
 if(force||next!==lastFrame){
   render(position);lastFrame=next;
   let r=roomAt(position);
   if(chapterNum!==r.n){
     if(chapterNum)bookmarks.children[chapterNum-1].removeAttribute('aria-current');
     chapterNum=r.n;picker.value=r.n;
     bookmarks.children[r.n-1].setAttribute('aria-current','step');
     prevRoom.disabled=r.n===1;nextRoom.disabled=r.n===production.rooms.length;
     document.querySelector('.chapter b').textContent='ROOM '+String(r.n).padStart(2,'0');
     document.querySelector('.chapter span').textContent=r.title;
     film.setAttribute('aria-label','Room '+r.n+' · '+r.title+'. '+r.names.join(', ')+'.')
   }
   let line=showCaptions?caption(position):'';
   if(line!==byId('transcript').textContent)byId('transcript').textContent=line;
 }
 byId('now').textContent=clockText(position);
 seek.value=position;
 seek.setAttribute('aria-valuetext',clockText(position)+' of '+clockText(duration));
 seek.style.setProperty('--amount',position/duration*100+'%')
}
function updatePlay(){
 let name=playing?'pause':position>=duration?'replay':'play';
 play.innerHTML=icons[name];label(play,name[0].toUpperCase()+name.slice(1),'Space')
}
function step(){
 if(!playing||dragging)return;
 setTime(snd.currentTime);
 animation=requestAnimationFrame(step)
}
function resume(){
 if(playing)return;
 if(position>=duration){setTime(0);snd.currentTime=0}
 playing=true;updatePlay();
 snd.play().catch(e=>{
   if(e.name==='AbortError')return;
   pauseFilm();byId('notice').hidden=false;byId('notice').textContent='Playback needs a browser with MP3 audio support.'
 });
 cancelAnimationFrame(animation);animation=requestAnimationFrame(step);showBar()
}
function pauseFilm(){
 playing=false;snd.pause();cancelAnimationFrame(animation);
 setTime(snd.currentTime);updatePlay();showBar()
}
function toggle(){if(playing)pauseFilm();else resume()}
function jump(time){
 time=clamp(time,0,duration);
 snd.currentTime=time;setTime(time);
 if(time===duration&&!dragging){playing=false;snd.pause();cancelAnimationFrame(animation)}
 updatePlay();showBar()
}
snd.addEventListener('ended',()=>{
 playing=false;cancelAnimationFrame(animation);setTime(duration);updatePlay();showBar()
});
play.onclick=toggle;
seek.onpointerdown=e=>{
 dragging=true;cancelAnimationFrame(animation);snd.pause();
 seek.setPointerCapture(e.pointerId)
};
function finishScrub(){
 if(!dragging)return;
 dragging=false;
 if(position===duration)playing=false;
 if(playing){playing=false;resume()}else updatePlay();
 byId('seekTip').hidden=true;showBar()
}
seek.onlostpointercapture=finishScrub;
seek.onpointercancel=finishScrub;
seek.oninput=()=>jump(+seek.value);
seek.onpointermove=e=>{
 let rect=seek.getBoundingClientRect(),x=clamp(e.clientX-rect.left,0,rect.width);
 let target=duration*clamp((x-6)/(rect.width-12));
 seekLabel(roomAt(target),target,x)
};
seek.onpointerleave=()=>{if(!dragging)byId('seekTip').hidden=true};
function soundUI(){
 const quiet=snd.muted||snd.volume===0;
 label(mute,quiet?'Unmute':'Mute','M');
 mute.innerHTML=svg(icons.sound+(quiet?icons.muted:icons.unmuted));
 vol.value=quiet?0:snd.volume;vol.style.setProperty('--amount',Number(vol.value)*100+'%')
}
vol.oninput=()=>{snd.volume=Number(vol.value);snd.muted=false;soundUI()};
mute.onclick=()=>{
 if(!snd.volume){snd.volume=.85;snd.muted=false}else snd.muted=!snd.muted;
 soundUI()
};
cc.onclick=()=>{
 showCaptions=!showCaptions;cc.setAttribute('aria-pressed',showCaptions);setTime(position,true)
};
function showRates(open){
 rates.hidden=!open;speed.setAttribute('aria-expanded',String(open));showBar()
}
for(let r of [.5,.75,1,1.25,1.5,2]){
 let b=document.createElement('button');b.textContent=r+'×';
 b.setAttribute('aria-pressed',r===1);b.onclick=()=>{
   snd.playbackRate=r;speed.textContent=b.textContent;
   for(let item of rates.children)item.setAttribute('aria-pressed',item===b);
   showRates(false);speed.focus({preventScroll:true})
 };
 rates.appendChild(b)
}
speed.onclick=()=>showRates(rates.hidden);
document.addEventListener('pointerdown',e=>{if(!speed.contains(e.target)&&!rates.contains(e.target))showRates(false)});
function showBar(){
 clearTimeout(hideTimer);player.classList.remove('quiet');
 if(cinema)hideTimer=setTimeout(()=>{
   if(!dragging&&rates.hidden&&(!controls.querySelector(':focus-visible')||playing))player.classList.add('quiet')
 },1750)
}
function syncFull(){
 cinema=!!(document.fullscreenElement||document.webkitFullscreenElement||pseudo);
 syncScreenLock();
 player.classList.toggle('cinema',cinema);
 full.innerHTML=cinema?icons.exit:icons.full;
 label(full,cinema?'Exit fullscreen':'Fullscreen','F');fit();showBar()
}
async function fullscreen(){
 try{
   if(pseudo)pseudo=false;
   else if(document.fullscreenElement)await document.exitFullscreen();
   else if(document.webkitFullscreenElement)document.webkitExitFullscreen();
   else if(player.requestFullscreen)await player.requestFullscreen();
   else if(player.webkitRequestFullscreen)player.webkitRequestFullscreen();
   else pseudo=true
 }catch(e){pseudo=!cinema}
 syncFull()
}
full.onclick=fullscreen;
document.addEventListener('fullscreenchange',syncFull);
document.addEventListener('webkitfullscreenchange',syncFull);
window.addEventListener('resize',fit);
player.addEventListener('pointermove',showBar);
player.addEventListener('focusin',showBar);
player.addEventListener('keydown',showBar);
stage.onclick=e=>{
 if(e.detail>1)return;
 if(cinema&&player.classList.contains('quiet')&&matchMedia('(pointer:coarse)').matches)showBar();
 else{player.focus({preventScroll:true});toggle()}
};
stage.ondblclick=()=>{toggle();fullscreen()};
document.addEventListener('keydown',e=>{
 if(e.target===picker||e.altKey||e.metaKey||e.ctrlKey)return;
 let key=e.key.toLowerCase();
 if(key==='escape'){showRates(false);if(pseudo)fullscreen();return}
 if(key===' '&&e.target.tagName==='BUTTON'&&e.target!==play&&e.target.matches(':focus-visible'))return;
 if((key==='arrowright'||key==='arrowleft')&&e.target===vol)return;
 if(key===' '||key==='k'){if(!e.repeat)toggle()}
 else if(key==='arrowright'||key==='arrowleft')jump(position+(key==='arrowright'?1:-1)*(e.shiftKey?.1:5));
 else if(key==='['||key===']')skipRoom(key==='['?-1:1);
 else if(key==='home'||key==='end')jump(key==='end'?duration:0);
 else if(key==='m')mute.click();
 else if(key==='c')cc.click();
 else if(key==='f')full.click();
 else return;
 e.preventDefault()
});
ctx=film.getContext('2d',{alpha:false,willReadFrequently:true});ctx.imageSmoothingEnabled=false;
makeHall();fit();syncFull();soundUI();setTime(0,true);updatePlay();
