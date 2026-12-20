import {T,group,box,bake,PI,TAU,v,s,key,cos,sin,mix,rr,oval,strand,loft,ring,tint} from './forms.js'
import {sculpt,gold,iron,wood,brown,red,white,ice,ink} from './props.js'
import {hand} from './hands.js'
import {player} from './players.js'
import {beast} from './beasts.js'
import {room} from './rooms.js'
import takes from '../assets/voices/takes.json' with {type:'json'}
// Edits, picture and sound share one absolute timeline. All poses are evaluated from time.
export const cuts=[],sounds=[],chapters=[];
// Only performers actually staged for this frame have a place in the picture.
export const cast=new Map();
export let duration=34,t=0,u=0,now=0;
let roomId,section,flags={},api,world,stage,exposure,bent,cam,crew,rooms,used,pool,counts,voice;
export function chapter(name,where,state={}){
 roomId=where;section=name;flags=state;chapters.push([duration,name])
}
export function shot(len,name,framing,pose,cues=''){
 let start=duration;duration=Math.round((start+len)*1000)/1000;
 cuts.push({start,end:duration,name,section,roomId,flags,framing,pose});
 for(let cue of cues.split(' ').filter(Boolean)){
  let [at,type,vol]=cue.split(':');sounds.push([+(start+Number(at)).toFixed(3),type,Number(vol??1)])
 }
}
export const E=(a=0,b=1)=>s(a,b,t),K=(...args)=>key(t,...args),L=(a,b)=>mix(a,b,u),B=(a,b)=>sin(PI*E(a,b));
export const F=(a,b)=>s(a,b,t);
export const cutAt=time=>cuts.find(x=>time<x.end)||cuts.at(-1);
export const spoken=time=>sounds.find(([at,n])=>+n&&time>=at&&time<at+takes[n][3]);
export function C(x,y,w,yaw=0,pitch=.04,z=0,roll=0){
 const aim=v(x,y,z),D=w*.82935;
 cam={eye:aim.clone().add(v(sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch)).multiplyScalar(D)),aim,roll,fov:30,
 aperture:w<2?1.08:w<4?.61:.22,radius:Math.max(1.05,w*.723),detail:w<1.5?4:1};return cam
}
export function shake(at,intensity=1){
 const q=t-at;if(q<0||q>.6)return;const k=Math.exp(-q*7)*intensity;
 cam.eye.y+=.096*k*sin(q*89);cam.aim.x+=.068*k*sin(q*67);cam.roll+=.035*k*cos(q*71)
}
export function bend(a){bent=a}
export function fade(a){exposure=a}
export function special(){return api}
export function custom(c){if(rooms[roomId])rooms[roomId].root.visible=false;cam=c}
function borrow(n,make){
 let i=counts[n]||0;counts[n]=i+1;
 let list=pool[n]||(pool[n]=[]);
 let m=list[i]||(list[i]=make());m.visible=true;used.push(m);return m
}
function prop(n){return borrow(n,()=>sculpt(group(),n))}
export function P(n,x,y,z=0,rot=0,scale=1,ax=0,ay=0){
 const o=prop(n);stage.add(o);o.position.set(x,y,z);o.rotation.set(ax,ay,rot,'ZXY');o.scale.setScalar(scale);return o
}
export function block(x,y,z,w,h,d,color=wood,angle=0){
 let o=borrow('block'+color,()=>{const m=group(stage);box(m,color,0,0,0,1,1,1);return bake(m)});
 o.scale.set(w,h,d);o.position.set(x,y,z);o.rotation.z=angle;return o
}
export function thread(x,y,z,X,Y,Z,c=white,r=.004){
 let o=block(0,0,0,r,r,r,c),a=v(x,y,z),b=v(X,Y,Z);
 o.position.copy(a).lerp(b,.5);o.scale.y=a.distanceTo(b);o.quaternion.setFromUnitVectors(v(0,1,0),b.sub(a).normalize());return o
}
export function fist(x,y,z,rot,amount,scale=1,c=0xc77953){
 let o=borrow('hand'+c,()=>{
  let palm=hand(stage,c,.4,true),sleeve=group(palm);
  loft(sleeve,c,[[-.921,.074,.073],[-.189,.055,.049],[0,.033,.028]]);
  for(let y of [-.139,-.115,-.091])loft(sleeve,brown,[[y,.053,.052],[y+.021,.051,.051]]);
  bake(sleeve);return palm
 });o.position.set(x,y,z);o.rotation.set(0,0,rot);o.scale.setScalar(scale);o.curl(amount);return o
}
const animals=['wasp','spider','boar','hound','viper','leech','wyrm','hydra'];
export function A(id,x,w='',o={}){
 let m=crew[id]||(crew[id]=animals.includes(id)?beast(stage,id):player(stage,id));
 used.push(m.body);m.body.visible=true;
 let [at,num]=voice||[],take=takes[num];
 if(take&&(take[0]===id||take[0]==='hero'&&id==='bare'||id==='specter'&&num==='42')){
  o={...o,talk:(take[4][Math.floor((now-at)*25)]||0)*.01}
 }
 const rig=m.act(now,x,w,{d:-.97,...o},prop);
 if(id!=='shadow')cast.set(id==='bare'?'hero':id,rig?.torso??m.body);
 return rig
}
export function H(x,w='',o={}){return A(flags.bare?'bare':'hero',x,w,{d:.94,rip:now>36,...flags,...o})}
const colors={dust:0xf7c387,blood:0xb21620,ice:0x7dffff,ash:0x4b4154,mist:0xc3ccec,spark:0xffc657,wood:0x995538,water:0x76dbee,green:0x6de1ac,red:0xf03229,black:0x2b1b31};
export function burst(kind,at,x,y,z=0,size=1,life=1){
 const f=(t-at)/life;if(f<0||f>=1)return;
 const mist=kind==='mist'||kind==='ash'||kind==='dust',blades=kind==='spark'||kind==='ice';
 let o=borrow('burst'+kind,()=>{
  const cloud=group(stage);
  for(let i=0;i<23;i++){
   const q=group(cloud),c=tint(colors[kind],.66+.48*Math.abs(sin(i*3.74)));
   const r=mist?.076:blades?.012:.025;
   oval(q,c,0,0,0,r,blades?.123:r*1.61,r,0);bake(q)
  }
  return cloud
 });
 o.position.set(x,y,z);o.scale.setScalar(size);
 o.children.forEach((e,i)=>{
  let a=i*2.399,b=.5+.5*sin(3.83*i),r=f*(.7+b*1.88);
  e.position.set(cos(a)*r,Math.max(.02-y/size,(sin(a)+.79)*r-(mist?.011:3.55)*f*f),r*sin(i*3.17));
  e.scale.setScalar((1-f)*(.64+b)*(mist?1+2*f:1));e.rotation.set(i*f,i,-a+1.57+f)
 })
}
export function bull(x,z,bow,down=0,yaw=-.65){
 const m=api.bull;m.pose(34);stage.add(m.full);m.full.visible=true;used.push(m.full);
 m.full.position.set(x,.417*down,z);m.full.rotation.set(0,yaw,-down*1.546,'ZXY');
 cast.set('minotaur',m.head);
 m.bow.rotation.x=bow;m.head.rotation.x=bow*.43
}
export function initStage(context){
 api=context;world=context.world;stage=group(world);crew={};rooms={};pool={};counts={};used=[];
 return time=>{
  cast.clear();
  for(const m of used)m.visible=false;
  used=[];counts={};
  const {set,start,seats,bull,man}=api;
  set.scene.visible=start.scene.visible=seats.scene.visible=false;
  set.scene.position.z=0;set.exit.rotation.y=0;
  start.wrist.visible=start.arm.visible=true;
  for(const r of Object.values(rooms))r.root.visible=false;
  if(time<34){
   set.scene.add(bull.full);bull.full.rotation.set(0,.117,0,'ZXY');bull.full.position.set(.522,0,1.56);
   man.body.visible=true;return null
  }
  const shot=cutAt(time);
  now=time;t=time-shot.start;u=t/(shot.end-shot.start);roomId=shot.roomId;flags=shot.flags;
  exposure=1;bent=0;voice=spoken(time);man.body.visible=false;bull.full.visible=false;
  let palette={};
  const stadium=roomId==='ring'||roomId==='pen';
  if(stadium){
   set.scene.visible=true;set.scene.position.z=roomId==='ring'?-10:-3.54;set.pose(14);
   palette=roomId==="ring"?{ringLight:1,haze:[.316,.343,.401],fog:.023,sun:[-.616,1.19,.546]}:{haze:[.89,.66,.427],fog:.03,sun:[-.68,.99,.667]}
  }else if(roomId!=='insert'){
   const r=rooms[roomId]||(rooms[roomId]=room(stage,roomId));r.root.visible=true;palette=r.palette
  }
  const frame=shot.framing;
  if(typeof frame==='function')frame();else C(...frame);
  shot.pose();
  rooms[roomId]?.animate(time,bent);
  return {...palette,...cam,fade:exposure}
 }
}
