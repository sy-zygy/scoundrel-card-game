import track from '../assets/audio/film.mp3'
import {duration} from './stage.js'
// Use the media element as master clock. Audio decodes progressively even offline.
export function sound(){
 const audio=new Audio();
 audio.preload='auto'; audio.src=track;
 let fallback, requested=0;
 const wall=()=>performance.now()*.001;
 audio.addEventListener('error',()=>{fallback=wall()-(audio.currentTime||requested)});
 function stop(){audio.pause()}
 function start(t,muted){
  audio.muted=muted;requested=t;fallback=null;
  audio.currentTime=t;
  audio.play().catch(err=>{if(err.name!=='AbortError')fallback=wall()-t});
  return ()=>audio.ended?duration:fallback==null?audio.currentTime:wall()-fallback
 }
 return {start,stop,mute(on){audio.muted=on}}
}
