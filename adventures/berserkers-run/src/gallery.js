import {T,v,group,box,bake,PI,s,rr,tint,sin,oval} from './forms.js'
import {hand} from './hands.js'
import {motes,special} from './render.js'
export const beats=[17,19,19.65,20.55,21.28,22.08,22.85,23.69,24.43,25.19,26.01,26.85,27.73,28.53,29.39,30.28,31.14];
export function beam(parent,x,y,z,slant,width,height,strength){
 const shaft=special(new T.Mesh(new T.PlaneGeometry(width,height),new T.ShaderMaterial({
  transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,
  vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 u;void main(){
   float d=abs(u.x-.5);
   float density=(1.-smoothstep(.16,.49,d))*(.85+.09*sin(u.x*33.)+.06*sin(u.x*71.));
   gl_FragColor=vec4(1.,.77,.39,density*smoothstep(.0,.6,u.y)*${strength.toFixed(3)});
  }`
 })));
 shaft.position.set(x,y,z);shaft.rotation.z=slant;parent.add(shaft);return shaft
}
export function gallery(parent){
 let scene=group(parent),set=group(scene);
 box(set,0x0a101a,0,.6,-.59,14,7,.12);
 for(let i of [-1,1]){
  box(set,0x272a31,i*1.64,.64,-.315,1.7,3,.42);
  for(let j=0;j<5;j++)box(set,tint(0x48434a,rr(.5,1.1)),i*.89,.36*j-.44,-.126,.31,.35,.32)
  for(let y of [.84,.93,1.04])box(set,0x796353,i*.89,y,-.125,.43,.07,.46);
 }
 for(let k=0;k<6;k++){
  let y=-.162-k*.177,z=.035+k*.281;
  for(let j=-5;j<=5;j++){
   const x=j*.645+k%2*.33+.081;
   const c=tint(0x594e47,rr(.53,.88));
   box(set,c,x,y,z,.638,.18,.282);
   box(set,tint(c,1.6),x,y+.085,z+.012,.64,.029,.3);
   box(set,0x181219,x,y+.055,z+.004,.642,.03,.28);
   for(let a=0;a<5;a++)box(set,tint(c,.68),x+rr(-.28,.28),y+rr(-.053,.051),z+.141,rr(.012,.067),.004,.005);
  }
 }
 bake(set);
 const hands=[-1,1].map(side=>{
  const root=group(scene);const palm=hand(root,0xf0ab6d,.08,true);
  palm.scale.x=-side;let sleeve=group(root);oval(sleeve,0x332633,0,-.083,0,.047,.078,.035);bake(sleeve);
  return root
 });
 beam(scene,-.1,.24,.066,.51,.62,2.2,.29);
 beam(scene,-.17,.28,-.092,.51,.43,2.25,.15);
 const witness=group(scene,0,0,-.218);
 oval(witness,0x3b3036,0,-.158,0,.231,.378,.155);
 oval(witness,0x18121a,0,.169,0,.109,.15,.127);
 oval(witness,0x271c21,0,.041,0,.254,.08,.073);
 bake(witness);witness.visible=false;
 const dust=motes(scene,0,.21,.14,.31,.48,.23,100,4);
 return {scene,hands,witness,pose(t){
  witness.visible=false;
  const push=s(20.4,24.83,t),i=beats.findLastIndex(b=>t>=b),a=beats[i],b=beats[i+1],q=(t-a)/(b-a);
  let open=s(.036,.37,q)*(1-s(.645,.958,q)),dt=Math.min(t-a,b-t);
  hands.forEach((h,index)=>{
   const sign=index?1:-1;
   h.position.set(sign*(.017+.135*open),-.023+.012*sin(t*5)+index*.024,.058+index*.01);
   h.rotation.order='ZYX';h.rotation.set(.11+index*.05,sign*(1.47-.56*open),-sign*(-.092+.418*open)+.04*sin(t*4));
   h.children[0].curl(.021+.184*open,.03+.066*open)
  });
  dust(t);
  return {eye:v(-.63+.45*push,-.56+.34*push,3.8-2.19*push),aim:v(.04-.04*push,.056,.05),fov:23-push*4,
   center:v(0,0,0),radius:.72,fog:.027,haze:[.29,.36,.45],sun:[-.62,.88,.41],detail:3,aperture:1.05,night:1}
 }}
}
