import {group,T,PI,TAU,box,bake,oval,loft,strand,ring,pin,tint,sin,cos,rr,v} from './forms.js'
import {arch,column,standard} from './arena.js'
import {beam} from './gallery.js'
import {contact,special,motes} from './render.js'
import {bottle,cask,brown,wood,iron,steel,gold,ink,red,white,sculpt} from './props.js'
const palettes={
 vault:[0x4a4c5d,0x927567,.25,.31,.42],
 stair:[0x735253,0xc68b6d,.54,.32,.26],
 arms:[0x433033,0x73503c,.44,.255,.186],
 stone:[0x41445c,0x6e6974,.28,.29,.42],
 hall:[0x732539,0x8d6154,.558,.268,.244],
 pit:[0x233650,0x186079,.106,.33,.438],
 bar:[0x582b30,0x944931,.575,.318,.142],
 cellar:[0x3c3540,0x686169,.166,.245,.298],
 mess:[0x452b32,0x9a6144,.506,.263,.162],
 stable:[0x4d3840,0x946443,.502,.317,.219],
 curve:[0x6c4438,0xbc875c,.678,.448,.224],
 landing:[0x3b4f70,0x8397ae,.218,.43,.59]
}
function torch(root,x,y,z,flames){
 const stand=group(root,x,y,z);
 box(stand,iron,0,-.32,0,.07,.799,.064);
 loft(stand,0x905632,[[-.14,.067,.067],[0,.151,.151],[.031,.153,.153]]);
 let f=group(stand);strand(f,0xff6e0e,[[0,0,0,.062],[.03,.143,0,.112],[-.031,.356,0,.038],[.022,.505,0,.001]]);
 strand(f,0xffff7b,[[0,0,.059,.039],[.01,.121,.066,.065],[0,.262,.052,.001]]);
 bake(f);flames.push(f);
 let glow=special(new T.Mesh(new T.PlaneGeometry(2.2,2.2),new T.ShaderMaterial({
  depthWrite:false,transparent:true,blending:T.AdditiveBlending,vertexShader:'varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 q;void main(){gl_FragColor=vec4(1.,.35,.052,.48*pow(max(0.,1.-2.*length(q)),3.));}'
 })));glow.position.set(0,.164,.159);stand.add(glow)
}
export function room(parent,id){
 const root=group(parent),built=group(root),flames=[];
 const [wall,stone,r,g,b]=palettes[id],royal=['stair','landing'].includes(id),planks=['mess','bar','arms','stable','pit'].includes(id),water=id==='pit';
 box(built,ink,0,-.26,0,38,.38,19);
 for(let j=0;j<16;j++){
  let z=-5.88+j*.757;
  for(let i=-6;i<=6;i++)box(built,tint(stone,rr(.77,1)),i*1.5+(j%2)*.75,-.069,z,1.495,.136,.749)
 }
 if(planks){
  for(let i=-23;i<=23;i++)box(built,tint(wood,rr(.53,1)),i*.407,.003,water?-2.19:0,.4,.021,water?4.7:12);
 }
 const wallZ=id==='curve'?-5.25:-3.29;
 box(built,tint(wall,.414),0,3,wallZ-.67,38,11,.24);
 for(let i=-11;i<=11;i++){
  for(let j=0;j<10;j++){
   const x=i*1.078+j%2*.55,y=j*.481+.215;
   if(Math.abs(x)<1.51&&y<3.64&&id!=='bar')continue;
   box(built,tint(wall,rr(.72,1.05)),x,y,wallZ,1.063,.473,.301)
  }
 }
 for(let i=-3;i<=3;i++){
  let x=3.41*i;
  if(id!=='bar'&&id!=='curve'){
   if(!i||id==='hall'||water||id==='stone')arch(built,x,2.194,wallZ+.241,1.261,.241,.542,11);
   column(built,x-1.692,wallZ+.42,4.216,.242);
   if(i&&(royal||id==='hall'||id==='stone'))standard(built,x,2.03,wallZ+.631);
   if(i>=-1&&i<=2)torch(root,x-1.692,1.793,wallZ+.883,flames)
  }
 }
 if(royal){
  for(let j=0;j<7;j++){
   box(built,tint(stone,.89),-.24,.166*j+.078,-1.19-j*.283,5.19,.161,.288);
   box(built,tint(stone,1.12),-.24,.166*j+.151,-1.163-j*.283,5.235,.038,.293);
   box(built,id==='stair'?0x892638:0x2d4b6d,-.154,.166*j+.082,-1.155-j*.283,1.55,.174,.299);
   for(let side of [-1,1]){
    box(built,gold,side*.689-.154,.166*j+.128,-1.151-j*.283,.029,.099,.302);
    if(j%2===0)column(built,side*2.414,-1.13-j*.28,1.034,.097,j*.166)
   }
  }
  for(let side of [-1,1])strand(built,stone,[[side*2.414,1.04,-1.05,.107],[side*2.414,2.058,-2.81,.113]]);
  for(let j=0;j<32;j++)oval(built,tint(stone,.77),rr(-2.69,2.66),.02,rr(-1.11,-.73),.045,.026,.039,0)
 }
 if(id==='vault')for(let k of [-1,1]){
  column(built,k*2.16,-1.38,3,.231);arch(built,0,2.54,-1.38,1.944,.31,.53)
 }
 if(id==='bar'||id==='arms'||id==='mess'){
  for(let j=0;j<4;j++){
   const y=.479+j*.58;
   box(built,wood,0,y,-2.285,13,.079,.59);
   for(let i=-12;i<=12;i++){
    if(id==='arms'){
     if(i%2)continue;
     if(j%2===0){let item=sculpt(group(built,i*.52,y+.312,-2.16),i%4?'dagger':'cutlass');item.rotation.z=.32}
    }else{
     const b=group(built,i*.38+.1*(j%2),y+.206,-2.209);bottle(b,['empty','nectar','potion','flask'][Math.floor(rr(0,3.98))]);b.scale.set(1.69,1.691+rr(-.15,.31),1.77)
    }
   }
  }
  for(let i=-3;i<=3;i++)box(built,brown,i*1.895+.32,1.357,-2.144,.129,3.164,.116);
  for(let x of [-1.944,1.944])torch(root,x,2.38,-1.836,flames);
 }
 if(['stable','curve','arms','cellar','mess'].includes(id)){
  for(let i=-6;i<=6;i++){
   let x=i*2.686+1.236;
   box(built,brown,x,1.843,-1.911,.21,4.27,.212);
   for(let y of [.165,1.211,2.848])box(built,iron,x,y,-1.91,.242,.129,.242);
   box(built,wood,x,2.88,-1.911,2.69,.29,.201);
   if(id==='stable'||id==='curve'){
    for(let j=0;j<2;j++)box(built,wood,x-1.34,.541+j*.312,-1.937,2.7,.181,.178);
    for(let j=0;j<4;j++)box(built,0xb58143,x-.415*j,.31,-2.336,.74,.63,.66)
   }
   if(i%2&&(id==='cellar'||id==='mess'))for(let k=0;k<3;k++)cask(built,x+k*.549,.421,-1.307)
  }
 }
 if(id==='cellar')for(let j=0;j<3;j++)for(let side of [-1,1])cask(built,side*(3.179+.733*j),.433,-.611);
 if(water||id==='hall'){
  for(let j of [-1,1])for(let i=0;i<8;i++)loft(built,i%2?0x721f37:0xa6323b,[[.07,.24,.227,-1.418,j*(1.77+i*.249)],[2,.181,.212,-1.51,j*(1.29+i*.245)],[4.455,.181,.25,-1.536,j*(.607+i*.239)]],9);
 }
 const ripples=[];
 if(water){
  box(built,0x15435b,0,.024,2.673,16,.05,4.87);
  for(let i=0;i<31;i++){
   let part=group(root,rr(-3,3),.052,rr(.26,3.63));oval(part,i%2?0x609598:0x2d6c84,0,0,0,rr(.054,.432),.003,.016,0);bake(part);ripples.push(part)
  }
 }
 bake(built);
 if(id!=='bar')beam(root,-1.27,2.862,-.915,.459,1.79,7.2,water?.127:.159);
 const dust=motes(root,0,1.767,.042,4.6,1.86,1.72,231,3.77);
 return {root,palette:{fog:.051,haze:[r,g,b],sun:water||id==='landing'?[.5,.724,.852]:[-.802,.937,.51]},animate(t,bend=0){
  dust(t);flames.forEach((f,i)=>{f.rotation.z=bend+sin(16*t+i)*.16;f.scale.y=.884+.18*cos(14*t+i)});
  ripples.forEach((o,i)=>{o.scale.x=1+.52*sin(3*t+i);o.rotation.y=.07*sin(t*2+i)})
 }}
}
