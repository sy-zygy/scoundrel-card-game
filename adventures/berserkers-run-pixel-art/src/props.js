// Metal, glass and recurring props. The point of each sword follows its grip.
const lengths={Shiv:18,Dagger:20,Dirk:23,Rapier:42,Cutlass:30,Scimitar:34,Sabre:35,Greatsword:48,Falchion:37};
const ice='#88eaff',frost='#dcffff',violet='#946fee',jade='#5dc796';
function rotor(x,y,a,fn){at(x,y,()=>{ctx.rotate(a);fn()})}
// Wear follows the remaining legal strike, independent of a blade's rank.
// A few dark pits appear in fixed positions on the metal, even in motion.
const finishes=new Map();
function bladeFinish(limit='fresh'){
 if(finishes.has(limit))return finishes.get(limit);
 const remaining=limit==='spent'?0:limit.startsWith('max ')?Number(limit.slice(4)):14;
 const wear=keys([0,1,2,.86,4,.68,6,.45,8,.23,10,.055,14,0],remaining,true);
 const tint=(a,b)=>'rgb('+a.map((v,i)=>round(mix(v,b[i],wear))).join(',')+')';
 const metal={wear,flat:tint([134,165,200],[49,35,43]),core:tint([83,116,158],[29,24,38]),
  edge:tint([249,255,255],[88,68,68]),back:tint([220,245,255],[64,50,56]),
  rust:tint([209,136,72],[104,52,36])};
 finishes.set(limit,metal);
 return metal
}
function patina(h,l,w,c,m){
 for(let j=0;j<floor((m.wear-.13)*l*.47);j++){
  const u=7+(j*7.61)%(l-10),v=round((j%3-1)*w*.68-c*pow(clamp((u/l-.57)/.43),2));
  h(j%3?m.rust:m.core,u,v,u+1+(j%2),v,j%4===1&&w>1?2:1);
  if(j%4===2)h(ink,u,-w,u+1,-w+1)
 }
}
function drawBlade(x,y,a,name,broken=false,limit='fresh'){
 if(!name||name==='Shiv'){shiv(x,y,a,limit);return}
 const m=bladeFinish(limit);
 let l=lengths[name],rap=name==='Rapier',big=name==='Greatsword',basket=['Cutlass','Sabre','Rapier'].includes(name),
 w=big?5:rap?1:name==='Sabre'?2:3,c=name==='Scimitar'?9:name==='Sabre'?5:name==='Cutlass'?4:name==='Falchion'?3:0;
 const p=(u,v)=>[x+u*cos(a)-v*sin(a),y+u*sin(a)+v*cos(a)];
 const h=(col,u,v,q,z,sz=1)=>line(col,...p(u,v),...p(q,z),sz);
 const b=(col,...points)=>poly(col,...points.flatMap(([u,v])=>p(u,v)));
 h(ink,big?-12:-6,0,6,0,5);h(tan,big?-12:-6,0,6,0,3);
 for(let i=big?-11:-5;i<=3;i+=3)h(brass,i,1,i+1,-1);
 h(brt,big?-12:-6,0,big?-12:-6,0,4);
 for(let u=0;u<2;u++){
   let pad=u?0:1,f=name==='Falchion'?4:0;
   b(u?m.flat:ink,[4,-w-pad],[l*.58,-w-pad],[l*.84,-w-c*.34-pad],[l+pad,-c],[l*.82,w+f-c*.27+pad],[l*.58,w+pad],[4,w+pad]);
 }
 h(m.core,6,0,l*.79,-c*.24,w);h(m.edge,5,-w,l*.62,-w,rap?1:2);h(m.edge,l*.62,-w,l-.5,-c);
 h(m.back,5,w,l*.63,w);h(m.edge,l*.63,w,l-1,-c);if(big)h(m.wear>.55?ink:'#30416c',8,0,l-10,0,2);
 patina(h,l,w,c,m);
 for(let [col,d] of [[ink,5],['#b76b38',3],['#ffe494',1]]){
  h(col,4,-w-3,4,w+3,d);
  if(basket){h(col,4,w+3,-3,w+3,d);h(col,-3,w+3,-6,1,d)}
 }
 h('#ffeeb6',4,0,4,0,4);h(name==='Falchion'?cherry:'#6ad3ff',4,0,4,0,2);
 if(broken){h(ink,9,-w,7,0);h(ink,7,0,10,w)}
}
function vessel(name,x,y,a=0,full=true){
 if(name==='Potion')return potion(x,y,!!a,full?1:0);
 const [hi,lo,r,h]=({Nectar:['#ffca32','#bb521a',7,16],Brew:['#c77748','#613042',9,18],Remedy:['#55f990','#086857',6,21],Cordial:['#ff416d','#890b3d',6,13],Tonic:['#40c7fe','#214abe',4,17],Ambrosia:['#ec9aff','#6c3bd9',9,24],Draught:['#ffb439','#763c24',8,16]})[name];
 rotor(x,y,a,()=>{
   let jug=name==='Brew',mug=name==='Draught',neck=mug?r:2,y=-h*.5;
   if(jug||mug){oval(ink,r,-8,6,6);oval(brt,r,-8,5,5);oval('#58323d',r,-8,3,4)}
   for(let i of [2,1,0]){
    let b=r+i,z=neck+i;
    poly(i===2?ink:i===1?jug?caramel:ice:lo,-z,-h,z,-h,z,-h+4,b,y,b,-4,b-2,0,-b+2,0,-b,-4,-b,y,-z,-h+4)
   }
   box(full?hi:steel,-r,-round(h*.47),r*2-2,round(h*.47)-2);
   box(jug?rim:frost,-r,-round(h*.49),2,round(h*.45)-3);box(ivory,-r+3,-6,1,2);
   line(jug?rim:ice,-r,-h*.5,-neck,-h+4);
   box(gold,-neck-2,-h,neck*2+4,2);box(brass,-neck-1,-h-2,neck*2+2,2);box(lemon,-neck,-h-2,neck+1);
   if(name==='Ambrosia'||name==='Nectar'){box(brass,-r-1,-4,r*2+2,2);box(ivory,-5,-4,6);box(lemon,-2,-10,4,4)}
   if(jug){box('#6c3940',-9,-9,18,3);path(brt,[-8,-8,-4,-6,0,-8,4,-6,8,-8]);if(activeRoom>=15)box(ink,1,-h-2,3,3)}
   if(mug){for(let j=-6;j<=6;j+=4)oval(ivory,j,-16,4,4);box(ivory,3,-15,3,7);box(steel,-8,-2,17,2)}
 })
}
function cask(x,y,holes=false,angle=0){
 rotor(x,y,angle,()=>{
  for(let j=-14;j<=14;j++){
   let d=round(12-j*j*.015);box(ink,-d-1,j,2*d+3,2);box('#653335',-d,j,2*d+1);
   for(let i=-2;i<=2;i++){let u=i*d*.4;box(['#994836','#d2783e','#ac5632','#784036','#442337'][i+2],u-1,j,round(d*.36));box('#30192b',u+2,j)}
  }
  for(let j of [-10,8]){
   box(ink,-12,j-1,25,5);box('#525671',-12,j,25,3);box('#bbc0bd',-11,j,15);box(ivory,-6,j,4);box('#a4afc2',7,j+1,2)
  }
  oval(ink,0,-14,10,3);oval('#bf754c',0,-14,9,2);box('#673638',-7,-15,13,2);
  if(holes)for(let s of [-1,1]){
   oval(ink,s*5,0,4,3);line(gold,s*5-2,-s,s*5+2,s,2);box(ink,s*5,0,1,2)
  }
 })
}
function crown(x,y,cold=false,a=0){
 rotor(x,y,a,()=>{
  poly(ink,-12,-12,-6,-8,0,-16,6,-8,12,-13,10,0,-10,0);
  poly(cold?'#287acf':'#ad5025',-11,-11,-6,-6,0,-14,6,-6,11,-11,9,-1,-9,-1);
  path(cold?ice:gold,[-10,-10,-6,-5,0,-13,6,-5,10,-10],2);
  box(cold?ice:gold,-9,-4,19,3);box(ivory,-9,-4,14);
  for(let j of [-7,0,7]){box(cold?'#427be6':red,j-1,-5,3,3);box(ivory,j-1,-5)}
 })
}
function moth(x,y,still=false){
 let k=still?0:1+round((sin(1.7*frame)+1)*1.4);
 light(x,y,9,'#ffb438',.45);for(let s of [-1,1]){line(gold,x,y,x+s*k,y-3,2);line(lemon,x,y,x+s*k,y-2);box('#fff',x+s*k,y-3)}
 box('#cc7638',x,y,1,3)
}
function hook(x,y){path(steel,[x,y,x-6,y+12,x-6,y+16,x-2,y+19,x+3,y+17,x+5,y+11],4);path('#ed985e',[x-1,y,x-7,y+13,x-6,y+17,x-1,y+20,x+5,y+15]);box(brt,x-2,y-1,6,4)}
function bolt(x,y,a=0){
 rotor(x,y,a,()=>{box(ink,-2,-2,30,5);box(caramel,0,-1,24,2);poly(pale,-4,0,3,-3,3,3);for(let j=21;j<26;j+=2)line(cherry,j,-3,j-2,3,2)})
}
