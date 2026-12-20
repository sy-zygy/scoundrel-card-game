import {group,bake,v,PI,sin,cos,box,loft,oval,strand,tint,s,key,along,ring,rr,pin} from './forms.js'
import {motes,special} from './render.js'
export const skin=0xc77953, iron=0x38404a, brass=0xc5853a, dark=0x211b24;

// Right hand at rest, fingertips up, nails toward the lens. Mirror for the other hand.
export function hand(parent,c=skin,curl=.15,fine=false){
 const root=group(parent),base=group(root),shade=tint(c,.83);
 loft(base,c,[[-.031,.031,.023],[.006,.033,.022],[.056,.046,.022,0,-.004],[.086,.043,.016],[.1,.036,.013]],10);
 oval(base,c,-.025,.047,-.003,.025,.043,.021);
 strand(base,c,[[-.026,.032,0,.021],[-.054,.065,-.012,.016],[-.067,.082,-.025,.012],[-.069,.09,-.048,.009],[-.066,.091,-.054,.005]],8);
 for(let i=0;i<4;i++){
  const x=(i-1.5)*.021, y=[.085,.091,.087,.079][i];
  oval(base,c,x,y,.003,.013,.018,.014);
  if(fine)strand(base,tint(c,1.075),[[x*.6,0,.018,.001],[x,.064,.021,.0025],[x,y,.017,.002]],5)
 }
 bake(base);
 const fingers=[];
 for(let i=0;i<4;i++){
  const x=(i-1.5)*.021, y=[.085,.091,.087,.079][i], len=[.091,.095,.088,.072][i], w=[.011,.011,.01,.009][i];
  let a=group(root,x,y,.003);
  strand(a,c,[[0,0,0,w*1.04],[0,len*.28,0,w],[0,len*.45,0,w*.92]],8);
  oval(a,c,0,len*.44,0,w,w*1.07,w);
  bake(a);
  let b=group(a,0,len*.44,0);
  strand(b,c,[[0,0,0,w*.9],[0,len*.31,-.002,w*.85],[0,len*.47,-.004,w*.78],[0,len*.53,-.004,w*.65],[0,len*.56,-.004,w*.25]],8);
  if(fine){
   oval(b,tint(c,1.2),0,len*.425,w*.49,w*.62,len*.09,.002);
   for(let k of [.045,.28])strand(b,shade,[[-w*.54,k*len,w*.67-.004*k,.0007],[w*.35,k*len-.0005,w*.77-.006*k,.0003]],4)
  }
  bake(b);fingers.push([a,b])
 }
 root.curl=(amount,spread=.055)=>{
  fingers.forEach(([a,b],i)=>{
   let f=Array.isArray(amount)?amount[i]:amount;
   a.rotation.x=-f*.72;b.rotation.x=-f*1.19;a.rotation.z=(1.5-i)*spread
  })
 };
 root.curl(curl);
 return root
}
export function hardware(parent){
 const plate=group(parent);
 box(plate,iron,.185,1.408,.049,.223,.163,.025);
 for(let y of [1.319,1.497])box(plate,0x444853,.185,y,.052,.25,.019,.032);
 for(let x of [.1,.264])for(let y of [1.355,1.465])pin(plate,brass,x,y,.069,.012,.02,8);
 box(plate,dark,.187,1.393,.079,.054,.052,.038);
 box(plate,0x565051,.187,1.377,.095,.059,.023,.054);
 box(plate,iron,.187,1.398,.116,.057,.054,.016);
 box(plate,0x786352,.187,1.429,.115,.063,.011,.023);
 pin(plate,brass,.187,1.4,.125,.011,.01,7);
 for(let i=0;i<34;i++)box(plate,rr(0,1)<.5?0x815132:0x282631,rr(.076,.29),rr(1.33,1.49),.062,rr(.001,.018),rr(.001,.004),.001);
 bake(plate)
}
export function latch(parent){
 const pivot=group(parent,.295,1.427,.09);
 box(pivot,0x584332,-.144,0,0,.302,.04,.027);
 box(pivot,0xae763b,-.148,.018,0,.295,.006,.031);
 box(pivot,0x986230,-.145,0,.014,.28,.005,.002);
 for(let x of [-.283,-.256]){
  box(pivot,brass,x,0,0,.009,.055,.04);
 }
 pin(pivot,0x61402b,-.312,0,0,.033,.044);pin(pivot,brass,-.312,0,.019,.024,.014,8);
 pin(pivot,iron,0,0,.012,.057,.055,10);pin(pivot,brass,0,0,.04,.04,.025,8);
 pin(pivot,0x493124,0,0,.055,.021,.015,6);ring(pivot,0xf6b967,0,0,.052,.033,.002);
 bake(pivot);return pivot
}
export function insert(parent){
 const scene=group(parent),bars=group(scene);
 for(let x of [-.55,-.318,-.086,.146,.378,.610]){
  box(bars,iron,x,1.35,0,.045,1.4,.05);
  box(bars,0x605550,x-.018,1.35,.025,.004,1.4,.003);
  for(let y of [1.239,1.618]){
   box(bars,0x514137,x,y,0,.059,.073,.07);
   for(let k of [-1,1])box(bars,brass,x,y+k*.03,0,.065,.008,.074)
  }
 }
 for(let y of [1.216,1.652])box(bars,iron,0,y,0,1.6,.048,.04);
 for(let x of [.242,.31,.38])box(bars,iron,x,1.37,0,.073,1.4,.088);
 bake(bars);hardware(scene);const pivot=latch(scene);
 const room=group(scene);
 box(room,0x191b24,0,1,-1.35,4,3,.1);
 for(let i=0;i<8;i++)box(room,i%2?0x584a3f:0x4f463e,.18,1.3+.15*(i-3),-.84,.4,.143,.2);
 box(room,0xe8b670,-.65,1,-.98,.31,3,.12);
 bake(room);
 const arm=group(scene),wrist=group(scene);
 const palm=hand(wrist,skin,.15,true);
 palm.rotation.z=-PI/2;
 loft(arm,skin,[[0,.047,.05],[.35,.054,.054],[.88,.03,.03],[1,.03,.03]],10);
 for(let h of [.48,.56,.64,.72]){
  let r=.064-h*.026;
  loft(arm,h===.56?0x5a3028:0x854330,[[h,r,r],[h+.071,r-.001,r-.001]],9)
 }
 bake(arm);
 let dust=motes(scene,0,1.44,0,.39,.22,.24,90,1.3);
 return {scene,arm,wrist,pose(t){
  let reach=s(.18,1.88,t),touch=s(1.8,2.25,t),tryAgain=s(2.42,3.1,t),lift=s(3.17,3.77,t),pull=s(4.06,4.68,t);
  let x=-.275+.118*reach+.022*tryAgain-.014*lift-.025*pull;
  let y=1.311+.026*reach+.009*touch-.009*sin(tryAgain*PI)+.013*tryAgain+.104*lift-.009*pull;
  let z=-.01+.099*s(.18,1.63,t)+.004*lift+.034*pull;
  wrist.position.set(x,y,z);wrist.rotation.set(.07,-.17*(1-reach),.115-.06*reach-.13*touch+.059*tryAgain+.13*lift);
  palm.curl([.41-.34*reach+.12*sin(tryAgain*PI),.52-.39*reach+.11*lift,1.22,1.41],.035);
  along(arm,v(-.276,1.232+lift*.1,-.279),wrist.position);
  pivot.rotation.z=-lift*.38;dust(t);
  return {eye:v(-.114+.05*reach,1.451+.074*lift,.634-.051*reach),aim:v(.047,1.398+.074*lift,.081),fov:29,detail:6,radius:.53,aperture:1.28,fog:.075,haze:[.32,.35,.41],sun:[-.56,1,.43],fade:.01+.99*s(0,.56,t)}
 }}
}
