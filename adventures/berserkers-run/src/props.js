import {T,v,PI,TAU,group,bake,box,oval,loft,strand,ring,pin,tris,tint,sin,cos,rr} from './forms.js'
export const gold=0xe39a42,iron=0x39445d,steel=0xb4ccdc,wood=0x804838,brown=0x502b27,ink=0x221923,red=0xb12525,white=0xffedbd,ice=0x83eaff,green=0x52ce84;
export const bladeLength={shiv:.29,scimitar:.93,cutlass:.78,great:1.42,dagger:.34,dirk:.43,rapier:1.13,sabre:.97,broken:.97,falchion:1.06,knife:.43};
const curves={scimitar:.23,cutlass:.14,sabre:.124,broken:.124,falchion:.18,knife:-.18}
export const drinkColors={flask:0x48beaa,potion:red,tonic:0xa1efff,nectar:0xffaa13,ambrosia:0xffdb97,cordial:0xff3145,empty:0x405466,remedy:0x12c25c,jug:0xa86340,ale:0xaf6634}
export function cask(p,x=0,y=0,z=0){
 let b=group(p,x,y,z);
 loft(b,wood,[[-.39,.28,.28],[0,.331,.331],[.39,.28,.28]],14);
 for(let a=0;a<14;a++){
  let q=a*TAU/14;
  strand(b,brown,[[-.28*sin(q),-.387,.28*cos(q),.009],[-.331*sin(q),0,.331*cos(q),.01],[-.28*sin(q),.387,.28*cos(q),.009]],4)
 }
 for(let h of [-.36,-.21,.21,.36]){
  let r=.344-Math.abs(h)*.132;
  loft(b,iron,[[h-.022,r+.004,r+.004],[h+.022,r,r]],14)
 }
 for(let h of [-.397,.397])loft(b,brown,[[h,.259,.259],[h+.008,.259,.259]],14)
 return b
}
export function crown(p,c=gold){
 loft(p,c,[[-.04,.172,.172],[.019,.188,.188],[.045,.178,.178]],12);
 for(let i=0;i<10;i++){
  let a=i*PI/5,o=group(p,.17*sin(a),0,.17*cos(a));o.rotation.y=a;
  strand(o,c,[[0,.015,0,.031,.056],[0,.077,.009,.018,.029],[0,i%2?.103:.168,.026,.004]],5);
  pin(o,c===ice?white:red,0,.017,.027,.021,.015,6)
 }
}
export function bottle(o,name){
 const c=drinkColors[name],j=name==='jug',a=name==='ale',t=name==='ambrosia',r=j?.147:a?.089:t?.099:.061;
 if(a){
  loft(o,wood,[[-.12,r,r],[.108,r,r]],12)
  for(let h of [-.105,.073])loft(o,iron,[[h,r+.004,r+.004],[h+.021,r+.004,r+.004]],12);
  ring(o,brass(),-.095,0,0,.064,.013);for(let i=0;i<10;i++)oval(o,white,.06*sin(i*2),.107+.018*sin(i),.061*cos(i*2),.035,.034,.035,0);return
 }
 function brass(){return gold}
 loft(o,c,[[-r*1.6,r*.72,r*.72],[-r*.65,r,r],[.34*r,r,r],[r,.37*r,.37*r],[1.72*r,.36*r,.36*r]],t?8:11);
 for(let h of [-1.47,1.52]){
  let w=(h<0?.84:.51)*r;
  loft(o,j?brown:gold,[[h*r,w,w],[(h+.18)*r,w,w]],10)
 }
 strand(o,tint(c,1.66),[[-.58*r,-1.12*r,.649*r,.003],[-.585*r,.32*r,.785*r,.006],[-.32*r,.8*r,.426*r,.001]],4);
 if(j)ring(o,wood,-.122,.03,0,.098,.021);
 if(t||name==='nectar')pin(o,white,0,-.031,r,.025,.014,6)
}
function sword(o,name){
 let len=bladeLength[name],curve=curves[name]||0,w=name==='rapier'?.019:name==='great'?.073:name==='falchion'?.082:len<.6?.033:.051;
 let h=name==='great'?-.31:-.139;
 loft(o,brown,[[h,.024,.024],[.091,.022,.022]],9);
 for(let k=h;k<.072;k+=.041)loft(o,gold,[[k,.025,.025],[k+.007,.025,.025]],8)
 oval(o,gold,0,h,0,.04,.041,.041);
 if(name!=='shiv')strand(o,name==='great'?iron:gold,[[-.015,.069,-w*3,.019],[0,.1,0,.031],[.015,.135,3*w,.022]]);
 if(['sabre','cutlass','rapier','broken'].includes(name)){
  ring(o,gold,0,0,.043,.111,.012).rotation.y=PI/2;
  if(name==='rapier')oval(o,gold,0,.066,0,.077,.051,.077)
 }
 // Blade faces are perpendicular to the direction of travel.
 let pts=[];
 for(let i=0;i<=8;i++){
  let t=i/8,r=i===8?.001:w*(name==='falchion'?1+t*.28:1-t*.36);
  pts.push([0,.104+t*len,-curve*t*t,.014*(1-.84*t),r])
 }
 strand(o,steel,pts,4);strand(o,0xffffe1,pts.map(([x,y,z,d,r])=>[x,y,z+r,.004]),4);
 if(name==='broken')strand(o,ink,[[.014,.15,-w,.006],[.016,.176,.01,.004],[.015,.161,w,.005]],4)
}
function inscription(o){
 const shapes={R:['110','101','110','101','101'],E:['111','100','110','100','111'],A:['010','101','111','101','101'],V:['101','101','101','101','010']};
 for(let side of [-1,1])for(let i=0;i<6;i++)shapes['REAVER'[i]].forEach((row,j)=>[...row].forEach((b,k)=>{
  if(b==='1')box(o,gold,side*.052,.823-.014*j,.176-side*((i*4+k)-11)*.012,.005,.014,.012)
 }))
}
export function sculpt(o,n){
 if(n in bladeLength)sword(o,n);
 else if(n in drinkColors)bottle(o,n);
 else if(n==='barrel'||n==='mask'){
  cask(o);
  if(n==='mask')for(let i of [-1,1]){
   pin(o,ink,i*.116,.027,.306,.078,.037,7);pin(o,0xffb31a,i*.116,.026,.328,.038,.018,6);
   pin(o,ink,i*.116,.026,.341,.015,.009,5)
  }
 }else if(['crown','frost','ashCrown'].includes(n))crown(o,n==='frost'?ice:n==='ashCrown'?0x747180:gold);
 else if(n==='crossbow'){
  box(o,wood,0,.247,0,.071,.852,.091);box(o,steel,0,.408,0,.023,.64,.103);
  strand(o,iron,[[-.465,.403,0,.012],[-.327,.575,0,.039],[0,.62,0,.046],[.327,.575,0,.039],[.465,.403,0,.012]]);
  strand(o,white,[[-.465,.403,0,.006],[0,.111,0,.006],[.465,.403,0,.006]],4);
  ring(o,gold,0,.109,.064,.071,.014);
  for(let i of [-1,1])pin(o,gold,0,.526,.062*i,.04,.023)
 }else if(n==='club'||n==='axe'||n==='hook'){
  loft(o,wood,[[-.38,.031,.031],[.94,.032,.032]],9);
  for(let y of [-.365,.64,.89])loft(o,gold,[[y,.044,.044],[y+.05,.044,.044]],9);
  if(n==='axe'){
   strand(o,iron,[[0,.797,-.15,.089,.07],[0,.802,.05,.122,.045],[0,.781,.243,.175,.043],[0,.768,.339,.229,.024]],8);
   box(o,iron,0,.8,.174,.102,.163,.304);
   strand(o,steel,[[0,.545,.33,.013],[0,.777,.385,.036],[0,1.015,.334,.006]]);
   inscription(o)
  }else if(n==='club')loft(o,iron,[[.379,.079,.079],[.52,.148,.149],[.984,.156,.156],[1.051,.133,.133]],9);
  else strand(o,0xa27b65,[[0,.884,0,.04],[0,.991,.105,.035],[0,.96,.216,.026],[0,.836,.251,.018],[0,.751,.191,.002]])
 }else if(['spear','lance','icicle','bolt'].includes(n)){
  let c=n==='icicle'?ice:n==='spear'?ink:steel,L=n==='bolt'?.346:n==='lance'?2.52:1.88,r=n==='bolt'?.012:.035;
  loft(o,c,[[-L*.38,r,r],[L*.75,r,r],[L*.78,r*2.5,r*2.5],[L,.001,.001]],6)
  if(n==='lance')loft(o,gold,[[.08,.167,.167],[.294,.067,.067],[.744,.038,.038]],10)
  if(n==='bolt')for(let i of [-1,1])box(o,red,0,-.083,.018*i,.009,.097,.025)
 }else if(n==='cork')loft(o,wood,[[-.023,.022,.022],[.022,.026,.026]]);
 else if(n==='stone')oval(o,0x968370,0,0,0,.21,.17,.15,0);
 else if(n==='bench'){
  box(o,0xa59589,0,0,0,1.79,.235,.475);for(let x of [-.64,.64])box(o,0x827570,x,-.21,0,.222,.311,.353)
 }else if(n==='sign'){
  for(let y of [-.2,0,.2])box(o,wood,0,y,0,.962,.195,.046);
  ring(o,white,0,0,.033,.232,.011);
  strand(o,steel,[[0,-.09,.046,.021,.036],[0,.151,.046,.019,.032],[0,.218,.046,.001]]);
  box(o,ink,0,-.142,.044,.036,.124,.021);box(o,white,0,-.091,.051,.21,.026,.026);
  box(o,red,0,0,.078,.613,.065,.02).rotation.z=.71
 }else if(n==='fiddle'){
  oval(o,wood,0,-.103,0,.138,.161,.052);oval(o,wood,0,.089,0,.101,.116,.045);box(o,brown,0,.245,0,.041,.45,.04);
  for(let i of [-2,-1,0,1])box(o,white,i*.01,.091,.057,.002,.619,.002)
 }else if(n==='bow')strand(o,wood,[[0,-.34,0,.012],[0,0,.02,.008],[0,.338,0,.005]]);
 else if(n==='coat'){
  loft(o,0x395666,[[-.43,.28,.096],[.11,.241,.089],[.169,.07,.057]]);
  for(let j of [-1,1])strand(o,0x344f54,[[j*.13,.095,0,.107],[j*.294,.077,0,.111],[j*.292,-.165,0,.082]])
 }else if(n==='thread'){
  for(let i=0;i<3;i++)ring(o,ink,i*.019,0,0,.046,.0055).rotation.y=i*.71;
  strand(o,ink,[[-.232,-.076,0,.003],[-.052,.016,0,.003],[.176,.087,0,.003]])
 }else if(n==='door'){
  for(let i=0;i<10;i++)box(o,tint(wood,.9+.146*sin(i)),i*.22+.11,1.54,0,.216,3.15,.131);
  for(let y of [.223,1.61,2.83])box(o,iron,1.094,y,.075,2.194,.125,.06);
  ring(o,gold,1.897,1.104,.116,.151,.029)
 }else throw Error('Unknown prop '+n);
 return bake(o)
}
