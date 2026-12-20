import {beats} from './gallery.js';
import {s,rand,rr,TAU,sin} from './forms.js';
// A single offline cue track. Seeking and resuming never leaves a scheduled clap behind.
const rate=24000;
export function sound(){
 let ac,master,buffer,voice;
 function mix(){
  buffer=ac.createBuffer(2,34*rate,rate);
  for(let ch=0;ch<2;ch++){
   const out=buffer.getChannelData(ch);
   let low=0,mid=0,airy=0;
   for(let i=0;i<out.length;i++){
    const t=i/rate,r=rr(-1,1);
    low+=.035*(r-low);mid+=.13*(r-mid);airy+=.009*(r-airy);
    const gust=.72+.15*sin(t*1.7+ch*.2)+.08*sin(t*3.9)+.11*sin(t*.81);
    const wind=(.048+.088*s(6,14,t)-.073*s(16.99,17.26,t)+.015*s(31.6,33,t))*s(.5,2,t)*(1-s(33.54,34,t));
    out[i]=wind*gust*((low-airy)*1.5+(mid-low)*.26+airy+sin(t*TAU*143+.6*sin(t*4))*.019);
   }
   function hit(time,length,amp,metal){
    let n=Math.floor(length*rate),h=new Float32Array(n);
    let x=0,y=0,z=0;
    let base=rr(815,1050);
    for(let j=0;j<n;j++){
     let dt=j/rate,r=rr(-1,1);
     x+=.32*(r-x);y+=.75*(r-y);z+=.11*(r-z);
     let clap=(y-x)*Math.exp(-dt*72)*.89+(x-z)*Math.exp(-dt*43)*1.82+sin(TAU*base*dt)*Math.exp(-dt*145)*.38;
     let metalHit=(x*1.36*Math.exp(-dt*74)+(.24*sin(TAU*metal*dt)+.14*sin(TAU*metal*2.73*dt)+.12*sin(TAU*metal*.37*dt))*Math.exp(-dt*17));
     h[j]=(metal?metalHit:clap)*Math.min(1,dt*1500)*amp
    }
    for(let k=0;k<54;k++){
     let delay=k===0?0:.04+k*.013+rr(-.006,.006),gain=k===0?1:.16*Math.exp(-delay*4.9);
     let offset=Math.floor((time+delay)*rate);
     for(let j=0;j<n;j++)out[j+offset]+=h[j]*gain
    }
   }
   hit(2.21,.17,.098,945);hit(3.31,.2,.28,1046);hit(3.72,.28,.45,743);hit(3.759,.19,.25,1213);
   hit(8.83,.18,.17,516);hit(9.015,.28,.24,817);
   beats.forEach((b,i)=>{
    let level=(i===0?.84:rr(.5,.73))*(ch?.99:.86);
    hit(b,.143,level,0);hit(b+.011,.112,level*.43,0)
   });
  }
 }
 function stop(){if(voice){voice.stop();voice.disconnect();voice=null}}
 return {
  start(t,muted){
   if(!ac){
    ac=new AudioContext();master=ac.createGain();master.connect(ac.destination);mix()
   }
   ac.resume();stop();master.gain.value=muted?0:1;
   voice=ac.createBufferSource();voice.buffer=buffer;voice.connect(master);voice.start(0,t);
   const ref=ac.currentTime;
   return ()=>t+ac.currentTime-ref
  },
  stop,mute(on){if(master)master.gain.setTargetAtTime(on?0:1,ac.currentTime,.008)}
 }
}
