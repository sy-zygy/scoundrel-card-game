import {duration,chapters,spoken} from './stage.js';
import takes from '../assets/voices/takes.json' with {type:'json'};
import {setup} from './render.js';
import {direction} from './sequence.js';
import {sound} from './sound.js';
import {overlay} from './overlay.js';
const $=q=>document.querySelector(q),canvas=$('canvas'),stage=$('main'),play=$('#play'),seek=$('#seek'),volume=$('#volume'),full=$('#full');
const icon=(path)=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>';
function button(el,path,label){el.innerHTML=icon(path);el.setAttribute('aria-label',label);el.title=label}
function stamp(t){
 const centis=Math.round(t*100);
 return Math.floor(centis/6000)+':'+((centis%6000)/100).toFixed(2).padStart(5,'0')
}
function init(){
 seek.max=duration;
 $('output span').textContent=' / '+stamp(duration).slice(0,-3);

 const engine=setup(canvas),draw=direction(engine),audio=sound(),annotate=overlay(engine.cam);
 let captions=false,playing=false,muted=false,t=0,clock,poster=true,drag=false,resume=false,raf,timeout;
 function show(){
  clearTimeout(timeout);stage.classList.remove('hide');
  if(playing&&!drag)timeout=setTimeout(()=>stage.classList.add('hide'),1500)
 }
 function update(){
  button(play,playing?'M5 4h5v16H5zM14 4h5v16h-5z':t>=duration?'M5 7V3L1 8l4 5V9a7 7 0 1 1 0 7H2a10 10 0 1 0 3-9':'M6 3v18l15-9z',playing?'Pause (Space)':t>=duration?'Replay (Space)':'Play (Space)');
  button(volume,'M2 9v6h4l6 5V4L6 9z'+(muted?'M16 8l7 7-1 1-7-7zM22 8l-7 7 1 1 7-7z':'M14 8q5 4 0 8v-2q2-2 0-4zM17 4q10 8 0 16l-1-1.6q8-6.4 0-12.8z'),muted?'Unmute (M)':'Mute (M)');
  button(full,document.fullscreenElement?'M7 3h2v6H3V7h4zM15 3h2v4h4v2h-6zM3 15h6v6H7v-4H3zM15 15h6v2h-4v4h-2z':'M3 3h6v2H5v4H3zM15 3h6v6h-2V5h-4zM3 15h2v4h4v2H3zM19 15h2v6h-6v-2h4z',document.fullscreenElement?'Exit fullscreen (F)':'Fullscreen (F)');
  show()
 }
 function paint(){
  draw(poster?2.6:t);
  annotate(t);
  const cue=captions&&spoken(t);
  const text=cue&&+cue[1]<=41?takes[cue[1]][1]:'';
  const cap=$('#captions');if(cap.textContent!==text){cap.textContent=text;cap.hidden=!text}
  const display=stamp(t);
  $('output b').textContent=display;seek.value=t;seek.style.setProperty('--p',(100*t/duration)+'%');seek.setAttribute('aria-valuetext',t.toFixed(2)+' seconds')
 }
 let samples=[],quality=engine.software?Math.min(.65,576/Math.min(1728,canvas.clientWidth*devicePixelRatio)):1;
 function tick(){
  if(!playing)return;
  const last=t;t=Math.min(duration,clock());
  if(t>=duration){pause();return}
  samples.push(t-last);
  if(samples.length>=9){
   const avg=samples.reduce((a,b)=>a+b)/samples.length;
   const min=Math.min(.64,450/Math.min(1728,canvas.clientWidth*devicePixelRatio));
   if(avg>.055&&quality>min){quality=Math.max(min,quality*.78);engine.resize(quality)}
   samples=[]
  }
  paint();raf=requestAnimationFrame(tick)
 }
 function pause(){
  playing=false;cancelAnimationFrame(raf);audio.stop();update();engine.resize(1);paint()
 }
 function start(){
  if(t>=duration)t=0;
  poster=false;playing=true;samples=[];engine.resize(quality);clock=audio.start(t,muted);update();tick()
 }
 function toggle(){playing?pause():start()}
 function jump(time){
  t=Math.max(0,Math.min(time,duration));poster=false;
  if(playing){if(t===duration){pause();return} clock=audio.start(t,muted)}
  paint();update()
 }
 function toggleCaptions(){
  captions=!captions;$('#cc').setAttribute('aria-pressed',String(captions));paint();show()
 }
 $('#cc').onclick=toggleCaptions;$('#cc').title='Toggle dialogue captions (C)';
 function toggleLayer(selector,target){
  const layer=$(target),control=$(selector);
  return control.onclick=()=>{
   layer.hidden=!layer.hidden;
   control.setAttribute('aria-pressed',String(!layer.hidden));annotate(t);show()
  }
 }
 const bars=toggleLayer('#bars','#health'),story=toggleLayer('#story','#prose');
 function mute(){muted=!muted;audio.mute(muted);update()}
 function expand(){if(document.fullscreenElement)document.exitFullscreen();else stage.requestFullscreen?.()}
 seek.onpointerdown=()=>{resume=playing;drag=true;if(playing)pause();engine.resize(quality)};
 seek.oninput=()=>jump(+seek.value);
 const release=()=>{if(!drag)return;drag=false;seek.blur();if(resume&&t<duration)start();else{engine.resize(1);paint()}resume=false;show()};
 window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release);
 canvas.onclick=play.onclick=toggle;volume.onclick=mute;full.onclick=expand;
 stage.addEventListener('pointermove',show);
 stage.addEventListener('pointerdown',()=>{document.activeElement?.blur();show()});
 stage.addEventListener('click',e=>{if(e.target.closest('button'))e.target.closest('button').blur()});
 document.addEventListener('fullscreenchange',update);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()});
 document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  switch(e.key.toLowerCase()){
   case ' ':case 'k': toggle();break;
   case 'arrowleft':case 'arrowright':jump(t+(e.key==='ArrowLeft'?-1:1)*(e.shiftKey?5:1));break;
   case '.':case ',':if(playing)pause();jump((Math.round(t*24)+(e.key==='.'?1:-1))/24);break;
   case 'h':bars();break;case 't':story();break;
   case 'c':toggleCaptions();break;case 'm':mute();break;case 'f':expand();break;
   case ']':jump(chapters.find(([x])=>x>t+.05)?.[0]??duration);break;
   case '[':jump(chapters.findLast(([x])=>x<t-.45)?.[0]??0);break;
   case 'home':jump(0);break;case 'end':jump(duration);break;
   default:return
  }
  e.preventDefault()
 });
 window.onresize=()=>{engine.resize(playing?quality:1);paint()};
 if(!stage.requestFullscreen)full.style.display='none';
 engine.resize();update();
 function locate(){
  let q=Number(new URLSearchParams(location.hash.slice(1)).get('t'));
  if(q>0&&q<=duration)jump(q);else paint()
 }
 addEventListener('hashchange',locate);locate()
}
try{init()}catch(error){$('#warning').hidden=false;console.error(error)}
