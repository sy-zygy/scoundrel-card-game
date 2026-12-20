import {T,v,PI,TAU,group,tris,bake,oval,loft,strand,pin,rr,cos,sin,box,tint,rand,s} from './forms.js'
import {hardware,latch,iron,brass} from './hands.js'
import {swing} from './scoundrel.js'
import {motes,special,contact} from './render.js'
const stone=0xa17154,terra=0x864832;
export function arch(p,x,y,z,r,w,d,num=15){
 for(let i=0;i<num;i++){
  let a=PI*i/num+.007,b=PI*(i+1)/num-.007,j=i===(num-1)/2;
  let quad=[[a,r],[a,r+w],[b,r+w],[b,r]];
  let faces=[];
  const pts=[-1,1].flatMap(k=>quad.map(([angle,radius])=>[x+cos(angle)*radius,y+sin(angle)*radius,z+k*(j?d*.7:d*.5)]));
  for(let [a,b,c,e] of [[0,3,2,1],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])faces.push(...pts[a],...pts[b],...pts[c],...pts[a],...pts[c],...pts[e]);
  tris(p,tint(j?0xeab571:0xc08e64,rr(.78,1.14)),faces)
 }
}
export function column(p,x,z,h,w,base=0){
 let o=group(p,x,base,z);
 loft(o,0xc2976f,[[.14,w,w],[h-.12,w*.81,w*.81]],10);
 for(let y of [.12,h-.16]){
  box(o,0xaa7554,0,y,0,w*2.47,.19,w*2.47);box(o,0xd8aa7b,0,y+.124,0,w*2.67,.071,w*2.67)
 }
}
export function standard(p,x,y,z){
 const q=group(p,x,y,z);
 box(q,0x9b2d24,0,0,0,.93,2.65,.048);
 tris(q,0x9b2d24,[-.465,-1.32,0,.465,-1.32,0,0,-1.76,0]);
 for(let k of [-1,1]){
  box(q,0xe79a42,k*.41,0,.029,.021,2.64,.004);
  box(q,0xe79a42,0,k*1.242,.029,.855,.028,.004);
  for(let j of [-1,1])box(q,0xebae50,k*.143,j*.26,.03,.053,.618,.008).rotation.z=k*j*.51;
  box(q,brass,k*.077,0,.036,.026,.572,.012).rotation.z=k*.209
 }
 pin(q,brass,0,0,.036,.098,.018,8);
 box(q,brass,0,1.352,0,1.21,.043,.053)
}
function frontage(p,i){
 const span=4.4,gate=(i===0||i===7),r=i===0?1.08:1.46,h=2.24;
 if(!gate){
  box(p,0x49312a,0,1.986,-.576,4.68,3.85,.136);
  for(let j=0;j<8;j++)for(let k=-1;k<=1;k++)box(p,tint(stone,rr(.76,1.12)),k*1.47,j*.479+.235,-.22,1.451,.464,.59);
  for(let y of [.25,3.31,3.71])box(p,0xd7a166,0,y,.113,4.53,.126,.19);
  if(i%2===0)standard(p,0,2.44,.21)
 }else{
  for(let side of [-1,1]){
   for(let k=0;k<8;k++)box(p,tint(stone,rr(.68,1.14)),side*(r/2+1.265),.274+k*.553,-.226,2.51-r,.54,.86);
   for(let k=0;k<6;k++)box(p,tint(0xc68d61,rr(.76,1.09)),side*(r+.176),.182+k*.373,.116,.346,.361,.68);
   box(p,0xddad79,side*(r+.184),h,.131,.555,.17,.8);
   for(let j=0;j<16;j++){
    let y=(j+.5)*.135,inner=Math.sqrt(Math.max(0,r*r-y*y));
    box(p,stone,side*(r+inner+.035)*.5,h+y,-.24,r-inner+.041,.137,.58)
   }
  }
  arch(p,0,h,.055,r,.35,.794)
 }
 for(let k=0;k<5;k++){
  box(p,tint(stone,rr(.81,1.05)),0,4.03+k*.284,-k*.44-.24,span+.4,.284,.57);
  box(p,0xe3b689,0,4.174+k*.284,-k*.44-.222,span+.4,.064,.635);
 }
 column(p,-2.07,.206,4.08,.284);
 box(p,0x734d3a,0,5.61,-2.65,5.54,.69,.57);
 for(let k of [-1,0,1]){
  column(p,k*1.76-.88,-2.46,1.91,.154,5.75);
  arch(p,k*1.76,7.35,-2.53,.692,.195,.543,9)
 }
 box(p,0xcb9469,0,8.31,-2.53,5.64,.418,.79);
 box(p,0xe9c087,0,8.56,-2.53,5.64,.097,1.02)
}
function meadow(parent,mat){
 const m=group(parent),ground=group(m);
 box(ground,0x718631,0,-.093,25,42,.169,13);
 for(let i=0;i<25;i++)oval(ground,tint(0x839655,rr(.85,1.29)),rr(-14,14),rr(-1.4,-.86),rr(28.5,35),rr(3,7),rr(1.5,2.2),2.53);
 for(let x of [-5.5,-4,-3.75,-3.21,2.3,2.65,4.77,6.12]){
  let tr=group(ground,x,0,rr(23,28)),h=rr(1.33,3.55),r=h*.108;
  box(tr,0x4a402b,0,.52,0,.147,.95,.147);
  loft(tr,0x305734,[[.44,.096,.1],[h*.45,r,r],[h*.84,r*.52,r*.55],[h+.02,.03,.03]],8)
 }
 bake(ground);
 const verts=[],colors=[];
 for(let i=0;i<8400;i++){
  const x=rr(-3.75,3.1),z=rr(18.575,25.11),h=rr(.13,.62)+.06*sin(x*4+z),w=rr(.008,.046);
  const c=tint([0x8aaf37,0x6d9c30,0xb6c64a,0x467928,0x9cab41][i%5],rr(.75,1.22));
  verts.push(x-w,0,z,x+w,0,z,x+.02,h,z+.02);
  for(let k=0;k<3;k++)colors.push((c>>16)/255,(c>>8&255)/255,(c&255)/255)
 }
 let blades=tris(m,0xffffff,verts);blades.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));blades.material=mat;special(blades);
 return m
}
function entrance(p){
 let leaf=group(p,-1.55,0,0),bars=group(leaf,1.55,0,0),frame=group(p);
 for(let i=0;i<8;i++){
  let x=.146-i*.232;
  box(bars,iron,x,1.092,0,.043,2.12,.054);
  for(let y of [.162,1.239,1.618,2.027]){
   box(bars,0x483a36,x,y,.002,.064,.087,.077);pin(bars,brass,x,y,.046,.015,.011,7)
  }
 }
 for(let y of [.144,1.225,1.644,2.062])box(bars,iron,-.673,y,0,1.765,.063,.049);
 for(let x of [-1.531,.174])box(bars,iron,x,1.09,0,.081,2.158,.088);
 for(let x of [.274,.415,-1.62])box(frame,iron,x,1.101,0,.139,2.23,.129);
 for(let i=0;i<10;i++){
  let x=(i-4.5)*.206,y=Math.sqrt(1.08**2-x*x);
  box(frame,iron,x-.498,2.161+y/2,0,.04,y+.1,.046)
 }
 box(frame,iron,-.512,2.207,0,2.17,.068,.122);
 for(let j of [-1,1]){
  for(let k=0;k<9;k++)box(frame,tint(0x423739,rr(.51,.89)),j*1.352-.512,k*.398+.18,-2.309,.632,.392,4.452);
 }
 box(frame,0x100f17,-.5,1.65,-4.53,3.56,3.7,.15);
 box(frame,0x4b3831,-.5,3.343,-2.41,3.52,.46,4.3);
 box(frame,0x624534,-.5,-.045,-2.306,3.53,.083,4.61);
 bake(frame);bake(bars);hardware(bars);const pivot=latch(p);
 return t=>{leaf.rotation.y=-swing(t);pivot.rotation.z=-.38*(1-s(4.76,5.41,t)+s(8.46,8.79,t)-s(8.82,9.025,t))}
}
export function arena(world,mat){
 const scene=group(world),floor=group(scene),sand=group(scene);
 box(floor,0xc6995e,-.5,-.101,9.22,23,.2,18.52);
 for(let i=0;i<900;i++){
  let x=rr(-8.3,8),z=rr(.08,18.17),size=rr(.008,.078);
  if(i%6===0)oval(sand,tint(stone,rr(1,1.7)),x,0,z,size*.81,size*.43,size*.64,0);
  else tris(sand,tint(0xdca563,rr(.87,1.18)),[x,.002,z,x+size*2,.002,z+size*.66,x+size*4,.002,z+size*.14])
 }
 const exit=group(scene,-1.963,0,18.5),grille=group(exit,1.963,0,-18.5);
 for(let i=0;i<14;i++){
  let a=i*TAU/14,wall=group(scene,-.5-sin(a)*9.25,0,9.25-9.25*cos(a));
  wall.rotation.y=a;frontage(wall,i);bake(wall);
  if(i===7){
   for(let j=-5;j<=5;j++){
    let x=j*.276,top=2.24+Math.sqrt(1.46**2-x*x);
    box(grille,iron,x-.5,top/2,18.5,.061,top,.067);
    for(let y of [.764,2.22]){
     box(grille,0x603f34,x-.5,y,18.5,.092,.122,.114);
     pin(grille,brass,x-.5,y,18.437,.026,.027,7)
    }
   }
   for(let y of [.764,2.22])box(grille,iron,-.5,y,18.5,2.94,.089,.073);
  }
 }
 bake(grille);bake(floor);bake(sand);
 const gate=entrance(scene),grass=meadow(scene,mat);
 const dust=motes(scene,0,1.76,2.26,2.95,1.97,2.65,290,4.15);
 const pollen=motes(grass,-.47,.83,18.33,1.77,.74,1.89,170,5);
 return {scene,exit,pose(t){
  gate(t);dust(t);pollen(t);grass.visible=t>=10&&t<17
 }}
}
