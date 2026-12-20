// Enemy poses all face left in their local coordinates.
const bronze=['#582a39','#ae5737','#ee9251','#ffcf7d'],mail=['#23223e','#50547b','#8497b4','#c9ecf5'],
 verd=['#133442','#176352','#51af68','#c6ea7b'],night=['#17152c','#342651','#705293','#c399ec'],
 glacial=['#183575','#2a73ae','#6dd9f8','#e8ffff'],hell=['#611537','#c52a37','#ff6236','#ffcf62'];
const reaverSteel=['#201e34','#393451','#696581','#bbb8d0'],
 reaverCape=['#0b204d','#154999','#3783dd'],
 knightCape=['#61152e','#b32435','#f05345'],
 koboldRed=['#5c1330','#bf2431','#f44b38','#ffae61'];
function plate(x,y,w,h,p){
 oval(p[0],x,y,w,h);oval(p[1],x-1,y-1,w-2,h-2);oval(p[2],x-2,y-round(h*.38),max(1,w-4),max(1,round(h*.36)));
 box(p[3],x-w*.48,y-h+1,w*.73);box(p[3],x-w+2,y-h*.5,2,2)
}
function limb(x,y,u,v,p,w){
 line(o,x,y,u,v,w+2);line(p[0],x,y,u,v,w);line(p[1],x-1,y-1,u-1,v-1,w-2);line(p[2],x-2,y-w*.3,u-2,v-w*.3,2)
}
function glare(x,y,c=cherry,s=1){
 line(o,x-4*s,y-2,x+s*2,y,4);line(c,x-4*s,y-2,x+s*2,y,2);box(lemon,x-2*s,y-1,2,2);light(x-2*s,y,6,c,.43)
}
function greave(s,y,p,b=0,w=10){
 let x=s*w;
 limb(s*5,y,x-3,y/2-1,p,w);limb(x-3,y/2,x+b,-6,p,w-1);plate(x-2,y/2,round(w*.66),round(w*.55),p);
 poly(p[0],x+b-5,-8,x+b+5,-8,x+b+6,-1,x+b-11,-1,x+b-10,-5);
 line(p[2],x+b-10,-5,x+b+4,-6,2);box(ink,x+b-11,-2,17,2)
}
function helm(x,y,mad,ash,dead,blink,tilt){
 at(x,y,()=>{
  plate(0,-1,13,14,ash?night:mail);
  if(mad){
   poly('#dfd1b7',-10,-6,10,-7,18,5,13,4,15,12,6,7,0,15,-9,19,-8,13,-15,15,-11,10,-14,2);
   oval(tan,-4,0,10,8);oval('#dc8858',-7,-1,7,6);box(ink,-14,-4,13,4);
   poly(skin,-11,-3,-16,4,-9,4);path('#542435',[-13,7,-7,6,-3,4],2);box(ivory,-10,6,5);
   if(!blink){box(ink,-9,-4,6,5);box(ivory,-9,-3,4,3);box(ink,-9,-2)}
  }else{
   poly(ash?night[1]:mail[1],-13,-6,10,-7,8,9,-4,16,-13,10);
   poly(o,-13,-4,7,-5,3,6,-11,7);
   if(!dead&&!blink){glare(-6,0,ash?fireRed:ice);box(ash?gold:frost,-12,-1,2,2)}
   path(ash?caramel:pale,[-14,-5,-6,-4,8,-6],2);
   poly(ash?night[1]:mail[2],0,-4,9,-5,9,8,-4,14,-10,9,0,5);
   for(let j=0;j<4;j++)line(o,j*3-7,7-j,j*3-7,10-j);
   if(!ash){path('#732344',[4,-12,15,-22,26,-17,30,3],7);path(cherry,[4,-14,13,-22,22,-21,29,-13],3);box(brt,0,-16,8,5)}
  }
  if((mad||ash)&&(!dead||mad&&t<53.7))crown(-2,-8,false,tilt)
 })
}
function battleAxe(){
 // The haft seats in a banded eye between the hammer poll and the beard.
 poly(ink,-7,-4,-6,-12,-9,-15,8,-15,6,-11,6,-4);
 box('#484264',-5,-13,10,11);box('#a3b5c8',-7,-14,14,3);box(frost,-6,-14,10);
 const edge=[-18,10,-13,18,-5,23,5,25,15,24,25,19];
 poly(ink,-6,1,-10,7,-19,9,-14,19,-5,24,5,26,16,25,27,18,20,12,19,8,13,12,7,11,5,5,6,1);
 poly('#37324d',-5,2,-9,8,...edge,19,13,18,10,13,13,6,12,4,5);
 poly('#646780',-4,4,-9,9,-16,11,-8,16,1,20,13,21,22,19,18,13,13,16,4,13,1,6);
 poly('#afc6d5',...edge,14,20,4,20,-5,18,-12,14);
 path(frost,edge,2);path('#ffffff',[-13,17,-5,22,5,24]);
 path('#b47142',[-9,10,-3,9,1,14,9,17,15,17]);box(gold,-7,10,3);
 box(ink,-7,-6,14,12);box('#9d4e2e',-6,-5,12,10);
 for(let x of [-6,4]){box(brt,x,-5,2,10);box(lemon,x,-4,2,3)}
 box(ink,-3,-3,6,6);box(brass,-2,-2,4,4);box(ivory,-2,-2,3,2)
}
function shaft(x,y,a,len,kind){
 rotor(x,y,a,()=>{
   const re=kind==='Reaver',p=kind==='Ice Queen'?glacial:kind==='Ash King'?night:mail;
   if(re){
     box(ink,-len-10,-4,len+31,9);box('#632f2a',-len-9,-3,len+29,7);
     box('#b96535',-len-9,-3,len+29,4);box('#f0a85c',-len-8,-3,len+27);
     for(let j=-13;j<=10;j+=4)line('#4a2634',j,-3,j+2,3,2);
     box(brass,16,-4,4,9);box(gold,16,-4,3,3);
     at(-len,0,battleAxe);
     return
   }
   if(kind==='Knight'||kind==='Ice Queen'){
     box(ink,-len+10,-2,len+10,5);box(p[1],-len+10,-1,len+9,3);
     box(p[2],-len+10,-1,len+9);box(p[3],-len+12,-1,9);
     for(let j of [-12,8,17])box(kind==='Knight'?brass:p[2],j,-2,2,5)
   }else{
     limb(-len+10,0,18,0,p,6);
     for(let j=-12;j<=8;j+=5)box(brass,j,-2,2,5)
   }
   poly(p[1],-len+12,-6,-len-14,0,-len+12,6,-len+16,0);
   poly(p[3],-len+12,-6,-len-14,0,-len+12,-1);box(kind==='Ice Queen'?frost:gold,-len+13,-4,3,9)
 })
}
function reaverHead(dead){
 // Bronze brow and cheek guard frame the eye. Keep the beard clear of the pauldron.
 for(let s of [-1,1])at(0,0,()=>{
   poly(ink,6,-26,15,-31,19,-40,22,-36,21,-28,12,-20);
   poly('#9c6346',7,-25,16,-30,19,-38,21,-35,20,-29,12,-21);
   poly('#ffe1a0',8,-26,16,-31,19,-38,19,-31,14,-26);
   line(ivory,16,-31,19,-37)
 },s);
 poly(ink,-15,-24,3,-24,8,-17,5,-6,-3,3,-10,0,-16,-4,-17,-14);
 poly('#782536',-14,-20,5,-22,4,-6,-3,1,-13,-4,-16,-10);
 poly('#b75632',-14,-21,0,-21,-1,-14,-6,-9,-14,-10);
 poly('#ee9960',-14,-20,-4,-19,-10,-13,-15,-12);
 path(ink,[-14,-19,-8,-18,-4,-20],3);
 if(!dead){
   line(gold,-13,-18,-8,-17,2);box(ivory,-13,-18,3,2);box(ink,-11,-18,1,2)
 }
 path('#893037',[-7,-16,-8,-13,-6,-11]);
 poly(ink,-14,-17,-19,-12,-17,-10,-11,-11);
 poly('#f5a15a',-14,-17,-18,-12,-12,-12);
 box('#ffd695',-16,-13,3);box('#7d2433',-14,-11,2);
 path('#e3773c',[-16,-9,-12,-10,-8,-9,-4,-6],2);
 path(ink,[-15,-7,-10,-7,-8,-6],2);box('#ffe1a2',-14,-7,4);
 for(let j=0;j<3;j++)line('#b4452a',-13+4*j,-5,-10+4*j,-3+j,2);
 poly(ink,-17,-20,-16,-26,-10,-32,1,-33,10,-28,12,-21,8,-12,0,-6,-3,-8,-1,-21);
 poly(reaverSteel[1],-16,-22,-14,-27,-9,-31,1,-32,9,-27,10,-22,5,-14,0,-9,1,-23);
 poly(reaverSteel[2],-14,-25,-8,-31,-2,-31,1,-25);
 path('#b97a3b',[-16,-22,-9,-23,1,-24,10,-23],3);
 path(gold,[-16,-23,-9,-24,1,-25,9,-24]);box(lemon,-14,-23,5);
 path('#c07938',[1,-24,0,-10,5,-14,8,-22],2);box(gold,2,-20,2,2);
 box(brass,-6,-31,2,7);box('#ffe9ae',-6,-30,1,4)
}
// Gait is in forward-facing coordinates. Armour is drawn facing left.
// An ankle stays planted while the other knee comes forward.
function runningGreave(s,p,foot,hipX,hipY){
 const x=-foot.x,y=foot.y+1;
 const knee=round((hipX+s*4+x)*.5-4-foot.rise*.8);
 const bend=round((hipY+y-5)*.5-foot.rise*.5);
 limb(hipX+s*4,hipY,knee,bend,p,10);
 limb(knee,bend,x,y-5,p,9);
 plate(knee,bend,7,6,p);
 poly(p[0],x-5,y-8,x+5,y-8,x+6,y-1,x-11,y-1+foot.pitch,x-10,y-5+foot.pitch);
 line(p[2],x-10,y-5+foot.pitch,x+4,y-6,2);
 line(ink,x-11,y-1+foot.pitch,x+5,y-1,2)
}
function soldier(name,n,k,dying,pace){
 let ash=name==='Ash King',mad=name==='Mad King',re=name==='Reaver',w=name==='Wight',
 p=re?reaverSteel:ash?night:w?['#243939','#496462','#8dada1','#e6daaf']:mail,
 b=round(sin(frame*.42)*1.1),f=round(sin(frame*.45)*2),
 crank=n===8&&t>10?0:round(sin(frame*.9)*4),duck=mad&&n===15?keys([20,0,21,4,25,4,26,0,50,0,52,6]):0,
 lean=round(k*9),y=-38+b+round(k*3+duck),sway=mad&&n===7?round(5*sin(t*1.6)):0;
 let drive=pace?.drive||0,wave=0;
 if(pace){
   const {far,near}=pace.feet;
   wave=(near.x-far.x)/21;
   lean+=round(7*drive);
   sway=round(sway*(1-drive));
   y+=round(3*pace.brake+drive*(3-max(near.rise,far.rise)*.76));
   runningGreave(1,p,far,sway-lean,y+14);
   runningGreave(-1,p,near,sway-lean,y+14)
 }else for(let s of [-1,1])greave(s,-23,p,s*(re&&n===20&&t>55?4:0));
 const capeColors=re?reaverCape:name==='Knight'?knightCape:null;
 const cloth=capeColors?capeColors[1]:ash?'#492449':mad?'#701141':'#11505a';
 at(sway-lean,y,()=>{
   const tail=round(drive*(15+wave*3)),rise=round(drive*(12+wave*5));
   const lift=round(drive*9);
   poly(cloth,2,-9,15,-3,18+tail,14-rise,31+f+tail,34-rise,19+tail,29-rise,16+tail,34-rise,5,27-lift,-13,31-lift,-10,6);
   if(capeColors){
     const end=34+f+tail,hem=34-rise;
     poly(capeColors[0],8,-6,18+tail,9-rise,end+3,hem-2,end,hem,19+tail,hem-5,16+tail,hem,2,26-lift);
     poly(cloth,11,-6,18+tail,7-rise,end+2,hem-3,22+tail,hem-7,16+tail,hem-3,11,15-lift);
     path(capeColors[2],[12,-5,18+tail,8-rise,end+1,hem-3],2);
     path(capeColors[0],[11,4,15+tail,16-rise,23+tail,hem-8],2);
     line(capeColors[2],12,18-lift,16+tail,hem-4)
   }else path(mad?red:p[1],[10,-6,18+tail,13-rise,27+f+tail,30-rise],3);
   poly(p[0],-13,-5,0,-12,13,-8,16,2,9,18,-12,18,-16,5);
   plate(-1,1,15,12,p);path(brass,[-13,0,-5,7,10,0],3);path(gold,[-13,0,-5,7,10,0]);
   box(o,-12,11,23,6);box(brass,-12,12,22,3);box(gold,-8,12,6,4);
   if(w){
     plate(-3,-17,13,12,p);
     oval('#b6bf9f',-5,-16,10,10);box('#c5c79b',-13,-13,13,7);
     for(let j=-12;j<0;j+=3)box(iron,j,-9,1,4);
     box(o,-15,-19,14,5);if(!dying)glare(-8,-18,jade)
   }else if(!re)helm(-4,-18,mad,ash,dying,frame%44===2, mad?-.18+.18*go(43,44):.05);
   let hx=-18-k*12,hy=7-k*8;
   if(mad){
    hx=-10;hy=0;
    box(ink,-42,-1,52,6);box(caramel,-42,0,51,3);box(gold,-9,0,5);
    path(brass,[-20,-14,-33,-5,-34,5,-25,12],4);path(gold,[-20,-15,-34,-6,-35,6,-25,12]);
    path(ivory,[-20,-14,-11,0,-25,13]);line(brt,3,2,6,crank+10,3);
    if((n!==15||t<49.4)&&(n!==7||t<38.4))bolt(-47,-2)
   }else if(w){
    hy=-3+sin(frame*.4)*3-k*9;hook(hx-8,hy)
   }else{
    let angle=ash?(n===2?keys([7,1.36,8,.23,12,.15,15,0,39,0,46,1.2]):-0.1):re?.91-1.22*k+.06*sin(t*2):.44-.46*go(2,5)+.025*sin(frame*.3);
    if(re&&n===20)angle=keys([0,-.94,14,-1.17,16,-.78,62,-.84,65,-.5,82,-.5,86,-1.04,87.4,-.94,91,-1,93.4,.38,94,.38,97,.9]);
    if(re&&n===20){
      angle=-angle;
      if(t>=87.4&&t<89)angle=.5;
      if(t>=92){angle=keys([92,1.22,93.4,-.57,94.4,-.57,97,-.68]);hx+=38*go(92,93.4);hy+=1}
    }
    if(!re&&!ash&&n===20&&t>43)angle=-.02+.74*go(43,47);
    if(re&&n===19&&t>20&&t<34)angle=-.08;
    if(pace){
      const follow=pace.dir>0||pace.arrival;
      if(ash&&follow)angle=mix(angle,.14,drive);
      angle+=drive*wave*.13;
      hy-=round(drive*(4+3*wave));
      hx+=round(drive*wave*3)
    }
    shaft(hx,hy,angle,re?31:ash?63:58,name)
   }
   let jx=mad?6:hx,jy=mad?crank+10:hy;
   limb(9,1,12,12,p,9);limb(12,12,jx,jy,p,8);plate(jx,jy,6,5,p);
   plate(10,-1,11,9,p);path(brass,[0,3,10,8,19,4],2);box(brt,6,6,6);
   if(re){for(let j=0;j<3;j++)poly(pale,6+j*6,-7,9+j*6,-14+j,10+j*6,-6)}
   if(re)reaverHead(dying);
   if(!mad)plate(hx-8,hy-2,5,5,p)
 })
}
const giantSkin=['#322e51','#654c71','#a9878d','#f2bd94'];
// Single wrist target in room coordinates. The lift, release, palm and
// fingers use this pose on both sides of the Scoundrel's drawing layer.
function giantGrip(r){
 if(r.n!==16||t<48.4||t>=60.1)return null;
 const reach=windowed(48.4,49.3,59.8,60.1);
 const curl=windowed(49.3,49.8,59.5,59.8);
 const lift=go(50.7,54.9),release=go(59.5,60.1);
 const [,,x,y]=r.moves.at(-1);
 return {
   origin:r.spots.Giant,
   x:x-1-round(16*lift+16*sin(pi*reach)-12*release),
   y:y-22-round(46*lift-12*release),
   reach,curl,lift,front:reach===1
 }
}
function giantFingers(grip){
 const {curl,reach}=grip,p=giantSkin;
 // The open fingers fan left, then fold in from the same knuckles.
 for(let j=3;j>=0;j--){
   const y=j*5-7,bend=round(5*reach*(1-curl)*(j-1.5));
   const knuckle=-8+abs(1-j),mid=round(mix(-9,-18+18*curl,reach));
   const tip=round(mix(-8,-23+32*curl+[0,2,0,-3][j],reach));
   const u=y+round(bend*.45-curl),v=y+bend+round(curl*(2-j));
   limb(knuckle,y,mid,u,p,6);limb(mid,u,tip,v,p,6);
   oval(p[1],knuckle,y,3,2);oval(p[2],knuckle-1,y-1,2,1);
   oval(p[1],tip,v,3,2);box(p[2],tip-1,v-1,3,2);box(p[3],tip-1,v-2,2);
   line(p[0],mid-1,u-1,mid,u+1);
   box(p[2],mid+1,u-2,2)
 }
 // Thumb crosses the lower fingers as the grip tightens.
 const tip=round(12*reach-13*curl),h=round(5+11*(reach-curl));
 limb(11,3,10,10,p,8);limb(10,10,tip,h,p,7);
 box(p[2],tip-2,h-2,5,4);box(p[3],tip-2,h-2,4)
}
function giantArm(grip,x,y,restX,restY,elbowY){
 const {reach,front}=grip,p=giantSkin;
 const hx=round(mix(restX,grip.x-x,reach)),hy=round(mix(restY,grip.y-y,reach));
 // Bend the elbow down and back as the shoulder takes the weight.
 const upperX=-24,upperY=-5;
 const dx=hx-upperX,dy=hy-upperY,d=max(1,Math.hypot(dx,dy));
 const bend=sqrt(max(0,26*26-d*d/4));
 const ex=round(mix(-33,upperX+dx*.5+dy*bend/d,reach));
 const ey=round(mix(elbowY,upperY+dy*.5-dx*bend/d,reach));
 limb(upperX,upperY,ex,ey,p,18);plate(ex,ey,10,9,p);
 limb(ex,ey,hx,hy,p,16);plate(upperX,-9,13,11,p);
 if(reach<.1){fist(hx,hy,p);return}
 plate(hx,hy,13,12,p);
 if(!front)at(hx,hy,()=>giantFingers(grip))
}
function clubHand(x,y,angle,p){
 // The handle runs through the palm and projects below the curled fingers.
 plate(x,y,13,12,p);
 rotor(x,y,angle,()=>{
   box(ink,-44,-5,65,11);box('#663136',-43,-4,62,9);
   box('#b86434',-43,-3,62,4);box('#ffb465',-41,-3,60);
   for(let j=-20;j<18;j+=6)line('#462235',j,-3,j+3,4,2);
   box(ink,16,-6,6,13);box(brass,17,-5,4,11);box(gold,17,-5,4,3);
   limb(-52,0,-32,0,mail,16);
   for(let j=-55;j<=-30;j+=12){
    box(ink,j-1,-11,6,22);box('#a25b39',j,-10,4,20);box(gold,j,-9,4,6);box(lemon,j,-6,3)
   }
   for(let j=-8;j<=7;j+=5){
    box(p[0],j-2,-11,6,13);box(p[1],j-1,-10,4,11);
    box(p[2],j-1,-9,4,7);box(p[3],j-1,-8,3,2)
   }
   limb(-7,8,-1,3,p,7);box(p[3],-3,1,3,2)
 })
}
function titan(name,n,k,dead,grip){
 let cycl=name==='Cyclops',gi=name==='Giant',p=cycl?['#493048','#935759','#dd8a64','#fbc888']:gi?giantSkin:bronze,
 y=round((gi?-62:cycl?-54:-44)+sin(t*3)*1.5+7*k);
 for(let s of [-1,1])greave(s,y+15,p,3*s,17);
 at(-k*7,y,()=>{
  plate(0,0,32,26,p);plate(-16,-6,16,11,p);plate(9,-6,16,11,p);
  for(let i=0;i<3;i++){line(p[0],-8+i*11,6,-8+i*11,14,2);box(p[2],-7+i*11,8,6,3)}
  poly('#482338',-24,13,23,14,20,27,7,22,0,33,-7,27,-22,30);
  box(o,-25,13,49,9);box(caramel,-24,14,48,4);box(gold,-12,14,13,8);box(iron,-9,16,7,4);
  const head=()=>at(-8+round(k*2),-25+round(1.4*sin(t*2)),()=>{
   plate(0,0,17,17,p);poly(p[1],-15,-6,8,-6,10,11,3,16,-15,12,-20,4);
   if(gi){poly(mail[2],-19,-9,-12,-19,-6,-16,2,-22,8,-16,18,-17,14,-9,22,-4,8,-2,4,-10);poly(mail[1],-17,5,4,7,11,-3,16,1,14,17,8,15,3,25,-2,20,-8,24,-15,16)}
   if(cycl){oval(o,-6,-5,9,8);oval(gold,-6,-5,7,6);oval(hell[0],-9,-5,3,6);box(ivory,-10,-8,2,3)}
   else if(!dead){glare(-7,-3,gi?ice:gold);box(o,-18,-7,4,3);box(gold,-18,-6,3)}
   poly(p[2],-12,-3,-20,3,-10,3);line(o,-16,7,1,6,4);
   for(let x=-15;x<1;x+=5)box(lemon,x,6,3,2);
   poly(ivory,-2,10,1,0,3,9)
  });
  for(let s of [-1,1]){
   let x=s*24,ux=s*33,v=1+sin(frame*.22)*2,hx=s*34,hy=18;
   if(cycl){v=-19;hy=-48+round(3*sin(t*2))}
   else if(s<0&&gi){
    hx=-44;hy=-14+round(7*sin(t*1.5))+16*k;
    if(n===16)hy=round(mix(hy,17,go(59.5,60.1)))
   }
   else if(!gi&&s<0){hx=-44+9*k;hy=-4-23*go(10,15)+37*k}
   if(s<0&&gi&&grip){
    const [cx,cy]=grip.origin;
    giantArm(grip,cx+round(-k*7),cy+y,hx,hy,v)
   }else{
    limb(x,-5,ux,v,p,18);limb(ux,v,hx,hy,p,16);plate(x,-9,13,11,p);
    if(name==='Brute'&&s<0)clubHand(hx,hy,1.14-1.8*k,p);
    else fist(hx,hy,p)
   }
  }
  head();
  if(cycl&&!dead){box(ink,-52,-65,104,17);box('#56516a',-51,-64,102,13);box(pale,-50,-64,100,3);path(iron,[-12,-64,-8,-59,-13,-59,-8,-51],2)}
 })
}
function fist(x,y,p){plate(x,y,13,12,p);for(let j=-9;j<=6;j+=5){box(p[0],x+j,y-4,5,10);box(p[2],x+j,y-5,4,7);box(p[3],x+j,y-5,3)}}
function spectralReach(r,a,front){
 const [x,y]=locationOf(r,'Specter'),p=['#152944','#346581','#8ed7e9','#e3ffff'];
 const align=windowed(4.2,5.7,8.85,10.8),reach=windowed(5.7,6.9,7.95,8.85);
 const sy=y-48+round(sin(frame*.37)*2);
 const ex=round(mix(x+4,153,align)),ey=round(mix(sy+14,111,align));
 const wristX=round(mix(mix(x-22,153,align),a.x+20-9*reach,reach));
 const wristY=round(mix(mix(sy+3+3*sin(t*4),110,align),a.y-35,reach));
 if(!front){
   limb(x+7,sy+2,ex,ey,p,9);plate(x+8,sy+1,7,6,p)
 }
 if(front!==(reach>0))return;
 const u=wristX,v=wristY;
 limb(ex,ey,u,v,p,7);
 line(p[3],ex-1,ey-3,u,v-3);
 oval(ink,u,v,6,5);oval(p[2],u,v-1,5,4);
 for(let i=0;i<4;i++){
   const spread=i*4-6,curl=round((i<2?1:-1)*windowed(6.65,7.12,7.75,8.28)*3);
   const points=[u-2,v+round(spread*.5),u-8,v+spread,u-14+abs(i-1),v+spread+curl];
   path('#152944',points,3);path(p[3],points,1)
 }
 light(u,v,16,ice,.28+.1*reach)
}
// Both grips and the hair use the same coordinate system as the Queen.
// The loose end travels from the shadow to her palm, then crosses itself.
function witchHands(p,bodyY){
 const pluck=go(9.6,10.55),draw=go(10.65,13.12),loop=go(13.15,15.4);
 const lift=go(43.6,47.5),pull=go(49.2,51.3),release=go(56.1,56.75);
 const turn=sin(loop*pi),bob=round(sin(t*2)*(1-pull)*1.7);
 const y=5+bob-16*lift-4*pull+release*21;
 const left=round(mix(-26,-47,pluck)+5*lift-19*pull+4*turn+9*release);
 const right=round(-18-5*lift+2*pull-7*turn);
 const ly=round(y-7*windowed(10,10.5,11.1,12.2)-turn*3);
 const ry=round(y+2-2*pull+3*sin(loop*pi*2));
 // Bent sleeves, with a folded cuff and a pinching thumb at each end.
 function hand(far,x,y){
   const side=far?-1:1,elbow=far?x+22:1;
   limb(side*8,2,elbow,12,p,8);
   limb(elbow,12,x+6,y+5,p,7);
   plate(side*8,2,6,6,p);
   line(brass,x+3,y+7,x+8,y+2,2);
   line(gold,x+4,y+5,x+6,y+3);
   for(let i=0;i<3;i++){
     path(i?'#c192bc':'#ffe4ce',[x+4,y+4,x+1-i,y+2+i,x-2-i,y+i])
   }
   line('#ffe4ce',x+4,y+2,x+1,y-1,2)
 }
 hand(true,left,ly);hand(false,right,ry);
 if(t<10.5||release===1)return;
 let tipX=left-7,tipY=ly+9;
 if(draw<1){
   const room=production.rooms[2],shadow=gait(room);
   const [ox,oy]=room.spots['Witch Queen'];
   tipX=mix(shadow.x+14-ox,tipX,draw);
   tipY=mix(shadow.y-81-oy-bodyY,tipY,draw)
 }
 const center=(left+right)*.5,base=(ly+ry)*.5;
 const size=1-.16*lift-.52*pull,slack=6*(1-loop);
 const pts=[tipX,tipY,mix(tipX,left,.45),mix(tipY,ly,.45)-sin(pi*draw)*10,
            left-4,ly+4*draw,left,ly];
 // Form a loose overhand knot, then draw the two ends apart.
 const bends=[[-8,-2],[1,-6],[7,-12],[6,-17],[1,-20],[-6,-18],[-9,-12],
              [-5,-5],[3,1],[8,1]];
 bends.forEach(([u,v],i)=>{
   const q=(i+1)/(bends.length+1);
   pts.push(mix(mix(left,right,q),center+u*size,loop),
            mix(mix(ly,ry,q)+slack*sin(pi*q),base+v*size,loop))
 });
 pts.push(right,ry,right+4,ry-2,right+5,ry-6);
 alpha(1-release,()=>{
   // Re-ink the near crossing so the two edges of the loop stay distinct.
   const stroke=points=>{path('#210f2e',points,3);path('#ffb8ce',points)};
   stroke(pts);
   if(loop>.7)stroke(pts.slice(20,26));
   for(let [x,v] of [[left,ly],[right,ry]]){
     box('#fff2da',x-1,v,3);
     box('#ce95a9',x-1,v+1,3)
   }
 })
}
function phantom(name,n,k,dead){
 let witch=name==='Witch Queen',queen=name==='Ice Queen',siren=name==='Siren',ban=name==='Banshee',shade=name==='Shade',
 ghost=shade||name==='Specter',p=queen?glacial:witch?night:siren?verd:shade?night:['#1b3253','#3a6d90','#84cdd6','#e1ffea'],
 y=-48+round(sin(frame*.37)*2),w=round(sin(frame*.4)*3);
 for(let j=-2;j<=2;j++){
   let x=j*7;poly(p[0],0,y,x-6,-15,x-10+w,-4,x+w,-7,x+w+2,1,x+7,-16,6,y);
   path(p[1],[2,y+7,x+3,-17,x-3+w,-7],3)
 }
 at(-k*10,y,()=>{
  for(let j=0;j<5;j++){
    let v=j*7+sin(t*3+j)*5;path(p[j%2],[-6,-12,6,-22,13,-19,22,v-10,32+w,v-13],7);path(p[2],[0,-22,12,-21,21,v-11,30+w,v-14])
  }
  poly(p[1],-6,-5,7,-5,13,9,5,19,14+w,34,1,42,-14,35,-7,22,-14,10);
  poly(p[2],-10,1,2,6,0,19,-6,28,-5,15,-12,8);path(witch?gold:p[3],[-8,14,1,18,7,15],2);
  plate(-2,-12,13,14,p);
  if(ghost){
   poly(p[1],-15,-15,-8,-25,11,-29,6,-20,9,-6,-3,3,-15,-7);
   oval(ink,-6,-11,9,10);glare(-6,-12,shade?cherry:ice);box(ice,-14,-13,2,2)
  }else{
   oval(witch?'#d9a4ac':p[3],-6,-10,9,10);
   poly(p[1],-17,-15,-9,-24,6,-23,9,-10,3,0,2,-14,-1,-19,-11,-13,-6,-19);
   if(!dead)glare(-6,-11,witch?cherry:p[1]);box(p[1],-14,-12,2,2);
   let h=ban?1+round(6*go(5,14)):siren?4+round(sin(frame*.72)*2):1;
   oval(ink,-9,-5,4,h);if(h>1)for(let i=-12;i<-6;i+=2)box(ivory,i,-5-h+1,1,2);
   if((queen||witch)&&!dead)crown(-4,-21,queen)
  }
  if(name==='Specter'&&t<12)return;
  if(witch){witchHands(p,y);return}
  let u=round(-22-k*14),v=round(3+sin(t*4)*3);
  if(queen)shaft(u,v,.57-.72*k,13+round(go(3,9)*10)*3,name);
  limb(7,2,4,14,p,8);limb(4,14,u,v,p,6);plate(8,1,7,6,p);
  for(let j=0;j<4;j++)path(p[3],[u,v,u-5,v+j*2-5,u-9,v+j*2-7]);
  if(ban||siren){for(let i=0;i<3;i++){
    let r=(i*9+frame*2)%27;alpha(.7*(1-r/27),()=>path(ice,[-14-r,-6-r*.52,-18-r,-6,-14-r,-6+r*.52]))
  }}
 })
}

function jaws(x,y,p,gap){
 at(x,y,()=>{
   plate(0,0,12,10,p);
   for(let j=0;j<3;j++)poly(p[2],-3+j*5,-5,7+j*5,-16+j*3,6+j*5,0);
   path(p[3],[-2,-8,3,-13,9,-14],2);
   poly(o,-9,-1,-23,0,-19,8+gap,-3,9);
   poly(p[1],-6,-6,-15,-5,-22,-2,-24,3,-12,4,0,3);path(p[2],[-22,0,-15,-4,-8,-4],2);
   for(let j=-20;j<=-7;j+=5)poly(ivory,j,3,j+3,3,j+1,7);
   line(p[1],-3,5,-19,7+gap,4);line(p[2],-3,6,-19,8+gap);
   box(o,-20,-2,3,2);glare(-8,-4,gold)
 })
}
// The sixth neck can reach beyond the normal monster sprite. Draw it in
// world coordinates during the lunge, with the teeth in front of the hero.
function bitingNeck(n){return n===19&&t>=37.6&&t<42.7}
function hydraBite(r,a){
 const [x,y]=locationOf(r,'Hydra'),torso=torsoOffset(a);
 const shoulderX=a.x+a.dir*torso.shoulderX,shoulderY=a.y+torso.shoulderY;
 const wind=windowed(37.6,38.3,38.4,39.1),reach=windowed(38.32,39.2,41.34,42.35);
 const open=windowed(37.8,38.6,39.1,39.32)+windowed(41.28,41.53,41.86,42.45);
 const k=windowed(40.58,41.7,41.88,42.59);
 const hx=round(mix(x+36-round(4*sin(t*2+15))+12*k-9*wind,shoulderX-18,reach));
 const hy=round(mix(y-33+round(3*sin(t*3+5)+10*k)-13*wind,shoulderY-6,reach)-34*windowed(41.33,41.74,41.92,42.67));
 const sections=round(9+13*reach);
 for(let j=1;j<=sections;j++){
   const u=j/sections,arc=sin(u*pi);
   const tx=mix(x,hx,u)+arc*(7.6-10*reach);
   const ty=mix(y-12,hy,u)+arc*(7*reach+sin(t*5-5*u)*4*reach);
   plate(round(tx),round(ty),9,9,verd);box('#e0cf77',tx+3,ty+1,3,3)
 }
 return {hx,hy,open,shoulderX,shoulderY}
}
function bitingHead({hx,hy,open,shoulderX,shoulderY}){
 const gap=round(2+11*open);
 sprite(hx,hy,58,56,30,25,()=>{
   jaws(0,0,verd,gap);
   // Longer corner fangs move with the lower jaw as the mouth shuts.
   for(let u of [-21,-12]){
     poly(ivory,u,3,u+4,3,u+2,10);
     poly('#ffdbac',u+3,7+gap,u+6,7+gap,u+4,3+gap)
   }
   if(t>=39.3){
     box('#b11831',-20,7,3,2);box(red,-12,7,2,2);
     box(cherry,-20,9+gap,2,round(3+sin(t*7)*2))
   }
 },-1);
 if(t>=39.3)burst(shoulderX,shoulderY,39.28,.68,16,23,blood,12);
 if(t>=41.4)burst(shoulderX,shoulderY,41.38,.66,15,18,blood,10)
}
function hydra(n,k,pace){
 const run=pace?.drive||0,coil=t*10;
 let turn= n===18?7.8:n===19?35:4.8;
 for(let i=0;i<3;i++){
  const push=sin(coil+i*1.7)*run;
  plate(18-i*16+round(6*push),-14+i%2*3-round(3*abs(push)),27,16,verd)
 }
 const heads=[[-48,-61],[-32,-86],[2,-95],[35,-85],[53,-55],[-42,-33],[21,-54]];
 heads.forEach(([x,y],i)=>{
   if(i===5&&bitingNeck(n))return;
   let tip=i===6,twist=go(turn+(n===18?0:tip?.65:0),turn+(n===18?.3:tip?1.05:.38));
   x+=round(sin(t*2+i*3)*4-12*k+6*twist);y+=round(3*sin(t*3+i)+k*10);
   x-=round(run*(9+sin(coil-i*1.6)*8));
   y+=round(run*(6+5*cos(coil-i*1.6)));
   for(let j=1;j<=9;j++){
    let u=j/9,bend=10*cos(i*3)+run*7*sin(coil-5*u+i);
    let tx=round(x*u+sin(u*pi)*bend),ty=round(mix(-12,y,u));
    plate(tx,ty,9,9,verd);box('#e0cf77',tx-6,ty+1,3,3)
   }
   if(tip&&(n!==19||t<42.2))cask(x,y,n>11,.24*sin(t*2)+twist*.34);
   else at(x,y,()=>jaws(0,0,verd,round(2+2*sin(frame*.5+i))+round(k*4+run*max(0,sin(coil+i))*5)),(n===11&&t<turn&&i>1)?-1:1)
 })
}
function wyrmHead(x,y,drop){
 // Articulate the mandible about the cheek. The gums, fangs and tongue
 // follow the hinge, including the two quick snaps before the coils close.
 const gape=clamp(.14+.10*sin(frame*.42)+drop*.33
    +.46*windowed(32.3,34.5,35.3,36.25)
    +.38*windowed(36.3,37.3,37.6,38)
    +.42*windowed(38,39.5,40.3,41.1)+.38*go(44.5,45));
 const hinge=-.09-.52*gape;
 sprite(x,y,99,86,52,43,()=>{
   // Swept horns, ear fins, and the ridge of overlapping cheek scales.
   for(let i=0;i<2;i++)at(i*10-10,-11+i*4,()=>{
     poly(ink,-6,5,-4,-8,7,-9,19,-13,27,-20,24,-9,16,-2,4,5);
     poly('#91422c',-5,4,-3,-7,8,-8,19,-12,26,-18,23,-10,14,-2,4,4);
     poly('#f09b46',-2,-3,-2,-7,10,-8,19,-12,26,-18,21,-10,15,-6,5,-3);
     path('#ffe6a0',[-2,-7,9,-8,19,-12,25,-17],2);
     for(let j=0;j<3;j++)line('#8d452d',3+j*5,-6-j,6+j*5,-3-j)
   });
   for(let j=0;j<3;j++){
     const a=7+j*2,b=-9+j*6;
     poly(hell[0],a,b-4,a+23-j,b-5+j*3,a+13,b+5,a+2,b+9);
     poly(hell[1],a,b-3,a+21-j,b-4+j*3,a+11,b+3,a+2,b+6);
     line(hell[2],a+2,b-2,a+20-j,b-4+j*3,2)
   }
   // Dark palate, a forked tongue and the teeth along the lower jaw.
   const tipX=-36*cos(hinge),tipY=5-36*sin(hinge);
   poly('#380d25',-39,1,-2,-1,1,7,tipX,tipY+1);
   poly('#83152f',-18,0,0,0,-9,9,-21,5+10*gape);
   rotor(0,2,hinge,()=>{
     path('#e04250',[-3,1,-16,0,-24,1,-31,1],2);
     if(gape>.4)path('#ff8885',[-13,0,-22,-2,-29,0,-34,-1]);
     for(let j=0;j<4;j++){
       let u=-33+6*j;
       poly('#efc391',u-1,5,u+2,j===0?-3:0,u+4,5);
       line(ivory,u+2,j===0?-2:1,u+3,4)
     }
     poly(hell[0],-38,2,-9,3,6,-2,9,9,-9,13,-31,10,-37,7);
     poly(hell[1],-37,3,-9,4,2,0,8,7,-10,10,-32,8);
     path('#ff8746',[-36,4,-23,5,-12,5,-3,2],2);
     for(let j=-29;j<=-10;j+=5)line('#9d1d34',j,7,j+2,9)
   });
   for(let j=0;j<5;j++){
     const u=-36+j*6,h=[11,6,8,6,9][j];
     poly('#d59567',u,0,u+5,0,u+3,h+1);
     poly('#fff4cc',u,1,u+4,1,u+3,h)
   }
   // Blunt nose, stepped brow, nostril, and a gold slit eye.
   poly(hell[0],-42,2,-41,-5,-36,-9,-23,-9,-13,-17,-2,-19,12,-13,18,-4,11,7,-2,11,-10,4,-11,2);
   poly(hell[1],-41,1,-40,-5,-35,-8,-23,-8,-13,-16,-1,-17,11,-12,15,-5,10,4,0,9,-6,2);
   poly(hell[2],-40,-4,-36,-8,-23,-8,-16,-13,-8,-11,-16,-6,-28,-4);
   path('#ffbd60',[-39,-5,-35,-8,-26,-8,-22,-7]);
   poly(ink,-37,-3,-34,-6,-31,-5,-33,-2);
   line('#ff9660',-37,-2,-34,-2);
   path('#ff8451',[-41,1,-28,0,-16,0,-9,1],2);
   poly('#4a1026',-21,-11,-10,-14,1,-15,-4,-6,-14,-4,-20,-7);
   if(![17,18].includes(frame%49)){
     poly('#ffae21',-18,-10,-4,-13,-8,-7,-15,-6);
     poly('#fff78d',-17,-10,-7,-11,-11,-7,-15,-7);
     box(ink,-13,-11,2,5);box(ivory,-15,-10,2,2)
   }
   path('#ff6a30',[-23,-10,-17,-12,-10,-14,2,-18,10,-19],3);
   path(gold,[-20,-13,-14,-14,-8,-16,2,-18]);
   path('#ff7042',[-10,-3,-3,-6,3,-10,14,-11],2);
   for(let j=0;j<3;j++){
     const u=-6+j*5,v=1-3*j;
     path(hell[0],[u,v,u+4,v+3,u+10,v]);path('#fb6234',[u,v-1,u+4,v+1,u+8,v-1])
   }
   poly('#ae4b2e',2,5,11,5,14,14,8,11);line('#ffca65',4,6,12,12,2)
 })
}
function wyrm(x,y){
 let drop=go(27,34),disperse=go(44.9,47.2);
 for(let j=23;j>=0;j--){
  let a=j*.262+sin(t*1.5)*.14,dx=cos(a)*95,dy=sin(a)*28;
  let bx=round(mix(x+dx,168+dx*.6,drop)+(j%2?1:-1)*disperse*85),by=round(mix(62+dy,110+dy*1.32,drop)+3*sin(j*.9+t*2)+95*disperse);
  plate(bx,by,16,13,hell);path(gold,[bx-9,by+4,bx-2,by+9,bx+6,by+7],2);
  poly(brass,bx-8,by-7,bx+4,by-19,bx+3,by-6);box(brt,bx+2,by-16,2,5)
 }
 let hy=y-24+sin(t*2)*4+24*drop;
 // The inner curve narrows as the coil drops. Keep the head seated
 // on the last neck segment through the change in radius.
 for(let j=1;j<=3;j++){
   const u=j/3,bx=round(mix(mix(x+95,225,drop),x+43,u));
   const by=round(mix(62+48*drop,hy,u)+sin(pi*u)*6);
   plate(bx,by,12,10,hell);path(gold,[bx-5,by+3,bx-1,by+6,bx+4,by+5])
 }
 wyrmHead(x+32,hy-2,drop)
}
// A single taper runs from the rotating hip to the hooked tip. The bend
// straightens as the Fiend falls, then travels down the tail on release.
function fiendTail(x,y,angle){
 const hipX=x+3*cos(angle)+11*sin(angle),hipY=y+3*sin(angle)-11*cos(angle);
 const unhook=go(21.22,21.75),drop=phase(21.65,22.54),rest=go(22.54,22.83);
 const flick=sin(pi*drop),swing=sin(t*3)*(1-go(17.3,18.65));
 const endX=190+55*ease(drop)+8*flick,endY=39+108*drop*drop-4*sin(pi*rest);
 const bow=14+13*(1-go(13,18))+4*swing;
 const points=[];
 for(let j=0;j<=22;j++){
   const u=j/22,h=sin(u*pi);
   points.push([mix(hipX,endX,u)+h*((bow+7*cos(u*pi))*(1-drop)-17*flick),
                mix(hipY,endY,u)+h*(6*(1-drop)-14*flick+6*drop)])
 }
 points.push([endX+4,endY-8*(1-drop)+drop*2],
             [endX+13,endY-8+7*drop-6*unhook*(1-drop)],
             [endX+18,endY-1-13*unhook*(1-drop)+2*drop],
             [endX+17+7*unhook,endY+7-18*unhook+10*drop]);
 for(let layer=0;layer<4;layer++){
   const col=[ink,hell[0],hell[1],'#ff8350'][layer];
   for(let i=1;i<points.length;i++){
     const [a,b]=points[i-1],[c,d]=points[i],width=round(7-3*i/points.length);
     const offset=layer===3?-1:0;
     line(col,a+offset,b,c+offset,d,[width+2,width,width-2,1][layer])
   }
 }
 const [u,v]=points.at(-1);
 rotor(u,v,-1.85*unhook+.53*drop,()=>{
    poly(ink,-6,-4,6,-3,1,9);poly(hell[1],-5,-3,5,-2,1,7);
    line(hell[2],-3,-2,1,4);box(hell[3],-3,-2,3)
 })
}
function hound(n,k){
 const snap=n===6?windowed(14.4,15.55,16.15,17.65):k;
 const leap=n===14?windowed(21.5,22.45,22.85,23.5):0;
 const low=n===6?windowed(7.8,10,18.1,22):0;
 const bark=n===6?windowed(14.65,15.34,15.4,15.73)+.82*windowed(15.94,16.3,16.4,16.65):.7*k;
 const breath=round(1.1*sin(frame*.41)),back=-27+breath;
 const chest=back+round(5*low+2*snap-3*leap);
 const hx=-20-round(5*snap),hy=chest-5+round(8*low+7*snap-3*leap);
 const fur='#362e49',shade='#1c1933',lit='#666382',tan='#bd6841',lightTan='#ffa75c';
 // A thick raised tail, tapered to the pale tip.
 const sway=round(4*sin(t*5)),tip=-43+sway+round(13*snap);
 poly(shade,13,back+1,31,back-3,39,tip+1,45,tip-6,52,tip-5,45,tip,42,tip+10,32,back+6,18,back+8);
 path(fur,[18,back+3,32,back,41,tip+1,46,tip-3],5);
 path(lit,[20,back,31,back-2,40,tip,46,tip-5],2);
 poly('#d59561',42,tip-2,46,tip-6,53,tip-5,46,tip-2,43,tip+2);
 // Dog legs have a tucked elbow in front and a backwards hock behind.
 function legPair(far){
   const c=far?shade:fur,trim=far?'#663746':tan,s=far?1:-1;
   const fore=-13+s*5-round(7*low+leap*8),rear=20+s*5+round(8*leap);
   const pawY=-2-round(leap*(far?9:4));
   for(let hind of [true,false]){
     const x=hind?rear:fore,y=hind?pawY+1:pawY;
     const joint=hind?[x+5,y-9]:[x+6,y-10];
     const start=hind?[14+s*3,back+6]:[-10+s*3,chest+3];
     const mid=hind?[11+s*4,back+13]:[-7+s*5,chest+12];
     path(ink,[...start,...mid,...joint,x,y],8);
     path(c,[...start,...mid,...joint,x,y],6);
     line(trim,...joint,x,y-2,4);
     poly(c,x-6,y-2,x-3,y-5,x+3,y-3,x+3,y+1,x-8,y+1);
     box(trim,x-6,y-2,8,3);box(far?tan:lightTan,x-5,y-2,4);
     box(shade,x-3,y,1,2);box(shade,x,y,1,2)
   }
 }
 legPair(true);
 poly(shade,-18,chest,-8,chest-9,5,back-4,19,back-6,26,back-1,25,back+12,17,back+8,1,back+12,-9,chest+15,-17,chest+9);
 poly(fur,-17,chest,-9,chest-8,6,back-3,17,back-5,23,back,19,back+3,1,back+7,-11,chest+11);
 path(lit,[-11,chest-7,-2,chest-6,8,back-3,16,back-5,21,back-3],2);
 legPair(false);
 poly(fur,5,back+4,12,back-3,21,back-4,24,back+4,14,back+16,9,back+14);
 path('#514963',[7,back+5,11,back-1,17,back-3,21,back],2);
 // Russet bib and heavy neck leading into a studded collar.
 poly(shade,hx-4,hy+4,hx+5,hy-7,-3,chest-11,-1,chest+1,-9,chest+11,-13,chest+17,-20,chest+10);
 poly(tan,hx-3,hy+5,-10,chest+3,-13,chest+15,-20,chest+8);
 poly(lightTan,hx-2,hy+5,-14,chest+7,-14,chest+12,-19,chest+8);
 const collarY=min(-6,hy+10);
 line('#4d1932',hx+7,hy-7,hx+2,collarY,6);line('#b72332',hx+7,hy-7,hx+2,collarY,4);
 for(let j=0;j<3;j++)box(gold,hx+5-j*2,hy-5+j*6,2,2);
 const tagY=min(-5,hy+12);
 oval(brass,hx+1,tagY,2,2);box(lemon,hx,tagY-1,2,2);
 at(hx,hy,()=>{
   // Two triangular ears pin back before the muzzle drops to the ankle.
   for(let i of [-1,1]){
     const u=i*5,v=round((i===1?13:10)*snap);
     poly(shade,u-5,-6,u-5+v,-20+v,u+6+v,-7+v*.3,u+4,0);
     poly(i>0?tan:fur,u-3,-7,u-4+v,-17+v,u+3+v,-8+v*.3,u+2,-3);
     line(lit,u-4+v,-19+v,u+5+v,-7+v*.3)
   }
   poly(shade,-12,-5,-5,-11,6,-8,11,-2,7,9,-4,11,-13,6);
   poly(fur,-11,-4,-6,-10,4,-8,8,-2,6,5,-7,6);
   path(lit,[-11,-5,-6,-10,1,-8],2);
   poly(tan,-5,3,1,-2,6,4,1,9,-6,10,-12,6);
   const gap=round(1+bark*6);
   poly(ink,-19,3,-6,3,-7,8,-17,7+gap);
   path(tan,[-5,6,-12,7+gap,-18,6+gap],3);
   if(bark>.2)line('#ef4550',-9,6,-16,6+gap,2);
   for(let j of [-18,-14,-10])poly(ivory,j,3,j+3,3,j+2,j===-14?6:8);
   poly(lightTan,-9,-3,-5,2,-9,4,-19,5,-21,1);
   box(ink,-22,-1,6,5);box('#977d86',-21,-1,3);box('#6e383b',-15,2);box('#6e383b',-12,1);
   path(tan,[-11,-5,-7,-5,-2,-7],2);
   poly(ink,-11,-4,-2,-5,-5,0,-10,0);
   box('#ff5525',-9,-3,5,2);box('#ffeaa3',-8,-3,2,2);
   line('#d68650',0,1,4,4)
 })
}
function vermin(name,n,k){
 let w=round(3*sin(frame*.64));
 if(name==='Wasp'){
   for(let s of [-1,1]){line(frost,0,-4,s*13,-18+w*3,5);line(ice,0,-4,s*16,-19+w*3,2)}
   oval(o,4,0,12,8);
   for(let j=-1;j<3;j++)line(gold,j*5,-6,j*5+2,5,3);
   plate(-7,-4,8,8,bronze);glare(-10,-5,cherry);poly(ivory,2,4,-10,19,6,5);
   for(let j=-7;j<=8;j+=6)path(o,[j,3,j-3,8,j+1,11+w],2)
 }else if(name==='Spider'){
   for(let s of [-1,1])for(let j=0;j<4;j++){
    let v=sin(frame*.7+j*4)*3;path(iron,[0,-6,s*(8+j*3),-17+j*4+v,s*(12+j*4),v],3);
    line(pale,s*(8+j*3),-17+j*4+v,s*(12+j*4),v)
   }
   plate(0,-10,10,10,night);oval(o,0,-7,9,6);
   for(let j=-6;j<7;j+=4)box(cherry,j,-8,2,2);
   for(let j of [-4,4])line(ivory,j,-4,j/2,1,2)
 }else if(name==='Leech'){
   for(let i=5;i>=0;i--)plate(i*4-10,-4-round((w+3)*sin(i*.62)),5,5,hell);
   oval(o,-12,-4,4,4);for(let j=-14;j<-8;j+=3)box(ivory,j,-7,1,3)
 }else if(name==='Viper'){
   for(let j=0;j<3;j++){oval(verd[0],0,-2-j*3,12-j*2,4);line(verd[2],-10+j,-4-j*3,8-j,-4-j*3,2)}
   path(verd[1],[6,-6,7+w,-15,w,-20,-9+w,-18],6);
   poly(verd[2],w,-22,w-12,-23,w-17,-17,w-10,-13,w,-16);glare(w-9,-19,gold);
   line(ivory,-13+w,-15,-14+w,-10);line(red,-15+w,-16,-22+w,-15+w)
 }else if(name==='Hound'){
   hound(n,k)
 }else{
   let f=name==='Fiend',g=name==='Goblin',p=f?hell:g?verd:koboldRed,b=round(w/2);
   for(let s of [-1,1]){
    limb(3*s,-15,10*s,-3,p,7);box(p[2],10*s-6,-3,10,3);
    if(f){poly(hell[0],s*5,-14,s*14,-36,s*27,-46+w,s*33,-21,s*24,-24,s*21,-16,s*14,-21);path(cherry,[s*7,-16,s*14,-36,s*26,-45+w,s*32,-22],2)}
   }
   at(0,b,()=>{
    plate(0,-17,11,12,p);box(leather,-10,-13,19,5);box(brt,-5,-12,5,3);
    for(let s of [-1,1])poly(p[2],s*6,-34,s*23,-42+w,s*16,-28,s*8,-25);
    plate(-4,-30,13,11,p);poly(p[1],-16,-32,-20,-23,-8,-20,5,-25,-2,-31);
    glare(-8,-30,gold);line(o,-17,-24,-4,-24,2);box(ivory,-15,-27,2,4);box(ivory,-7,-27,2,4);
    let x=-14-9*k,y=-12-7*k;limb(6,-17,8,-9,p,7);limb(8,-9,x,y,p,6);
    if(f){for(let j=0;j<3;j++){line(ivory,x+j*4,y,x+j*4-7,y+7,2);line(lemon,2+j*4,-38,8+j*4,-46,2)}}
    else if(g){drawBlade(x,y,-1.98,'Dagger');path(brass,[-15,-35,5,-37,11,-29],3)}
    else{let q=frame*1.12;line(tan,-14,-17,-7,-44,3);line(gold,-7,-44,cos(q)*23,-44+sin(q)*7);oval(pale,cos(q)*23,-44+sin(q)*7,4,3)}
   })
 }
}
function opponent(name,n,k,dead,pace,grip){
 if(['Giant','Brute','Cyclops'].includes(name))titan(name,n,k,dead,grip);
 else if(['Ash King','Reaver','Mad King','Knight','Wight'].includes(name))soldier(name,n,k,dead,pace);
 else if(['Banshee','Witch Queen','Ice Queen','Specter','Shade','Siren'].includes(name))phantom(name,n,k,dead);
 else if(name==='Hydra')hydra(n,k,pace);
 else vermin(name,n,k)
}

// The last wide holds for almost forty seconds. Use resting silhouettes
// with the hands, haft and empty greaves settled flat against the sand.
function fallenKnight(){
 cast(332,142,45,6);
 sprite(331,140,130,65,64,49,()=>{
  poly(knightCape[0],-53,0,-17,-13,21,-10,45,5,-25,6);
  poly(knightCape[1],-55,1,-31,-9,2,-11,-29,3);
  path(knightCape[2],[-52,0,-41,-4,-29,-5]);
  poly(knightCape[1],-41,-4,-20,-12,7,-10,12,-4,-17,-1);
  path(knightCape[2],[-40,-4,-30,-7,-12,-10]);
  poly(knightCape[1],-34,3,-3,-5,32,-6,45,3,22,1,9,5,-14,3,-24,5);
  path(knightCape[2],[-30,3,-10,1,9,3,21,1]);
  for(let i of [-1,1])at(-5,i*4-6,()=>{
    limb(0,0,-15,-4,mail,9);limb(-15,-4,-27,-1,mail,8);
    plate(-14,-4,6,6,mail);box(iron,-32,-7,7,12);box(pale,-32,-8,7,2)
  });
  plate(7,-9,17,12,mail);path(brass,[-4,-15,4,-14,10,-6],3);
  plate(18,-8,10,8,mail);limb(16,-5,-5,-1,mail,8);plate(-8,-1,6,4,mail);
  rotor(35,-10,1.35,()=>helm(0,0,false,false,true,true,0));
  shaft(4,7,.04,45,'Knight')
 })
}
function fallenReaver(){
 cast(102,145,47,6);
 sprite(106,141,156,88,82,53,()=>{
   const p=reaverSteel;
   poly(reaverCape[0],-34,-6,-10,-15,24,-10,55,4,7,6,-26,4);
   poly(reaverCape[1],-9,-9,16,-15,45,-4,56,3,34,0);
   path(reaverCape[2],[24,-11,44,-4,53,1]);
   poly(reaverCape[1],-9,-11,16,-14,32,-7,47,3,15,1);
   path(reaverCape[2],[7,-13,19,-12,36,-4,45,2]);
   poly(reaverCape[1],-29,2,12,-5,46,3,32,2,12,6,-12,3);
   path(reaverCape[2],[-14,2,9,4,28,1,41,3]);
   for(let i of [-1,1]){limb(4,-8,19,-11+4*i,p,9);limb(19,-11+4*i,34,-4+i*3,p,8);
    plate(19,-11+4*i,6,6,p);box(p[0],32,-11+4*i,9,9);box(p[2],37,-11+4*i,2,9)}
   plate(-10,-9,19,12,p);box(ink,1,-16,5,16);box(brt,1,-11,4,5);
   oval('#77263a',-29,-7,16,9);plate(-32,-10,13,11,p);
   path('#693634',[-24,-14,-28,-22,-37,-17,-41,-10,-39,1],5);
   line(ink,-32,-16,-30,-13,2);line(gold,-37,-17,-36,-5,3);
   path(tan,[-38,-13,-46,-18,-49,-25],5);path(lemon,[-38,-14,-46,-19,-50,-27],2);
   plate(-18,-7,11,8,p);limb(-16,-4,-5,2,p,8);plate(-4,2,6,5,p);
   shaft(-29,5,.15,27,'Reaver')
 })
}
function fallenHero(){
 cast(177,157,35,5);
 sprite(182,154,108,68,61,50,()=>{
  limb(-3,-5,-20,-11,mail,8);limb(-20,-11,-31,-1,bronze,7);box(leather,-37,-10,8,14);box(caramel,-33,-10,2,13);
  limb(-7,-6,-15,-5,mail,9);limb(-15,-5,-27,0,bronze,8);box(tan,-30,-7,8,12);box(caramel,-29,-7,2,9);
  poly(leather,-12,-9,7,-15,17,-9,13,1,-12,0);
  path(tan,[-9,-9,6,-14,12,-11],4);
  box(ink,-9,-11,5,12);box(brt,-8,-8,3,4);
  rotor(23,-8,-1.45,()=>hood(0,0,true));
  plate(8,-6,8,7,mail);limb(9,-4,-1,3,bronze,7);limb(-1,3,-12,4,mail,6);box(brt,-10,1,2,7);
  box(tan,-18,1,7,6);box(skin,-18,1,6,3);box(red,-14,2,2,3);
  for(let i=0;i<4;i++)line(skin,-18,2+i,-22-i%2,1+i,1)
 })
 if(t>101.7)for(let i=0;i<15;i++){
  let q=phase(101.7+i*.1,102.5+i*.1);
  if(q)box(i%2?brt:caramel,161+i%6,118+q*q*38)
 }
}
