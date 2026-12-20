// The bull faces left. The head, mane, gauntlets, torso and hocks move independently.
const fur='#804034',burn='#482035',chest='#b85836',rim='#f99249',hide='#5a2933',aub='#321930',
  iron='#373351',steel='#756980',pale='#c6bfbc',brass='#b26631',brt='#ffd876',lemon='#fff6c1',o='#130e21';
function horn(d){
 at(0,0,()=>{
   poly(o,9,-9,16,-9,22,-10,26,-14,28,-19,28,-25,31,-22,33,-14,31,-8,27,-3,20,1,13,2);
   poly('#74505a',11,-8,22,-9,27,-14,29,-22,32,-16,30,-8,26,-3,20,0,13,1);
   poly('#cf956e',12,-8,21,-8,26,-12,29,-19,31,-18,30,-10,26,-5,20,-2,15,-2);
   poly('#ffe3a4',13,-8,22,-9,27,-14,29,-23,31,-16,28,-10,23,-6,17,-5);
   path('#fff7c9',[17,-8,22,-8,27,-13,29,-19]);line('#996251',22,-8,24,-5);line('#ab7859',18,-7,19,-3);
   path('#eee5bf',[30,-20,31,-17,31,-13]);box('#f9c377',27,-7,2)
 },d)
}
function bullHead(hit){
 // Ears and horn roots.
 for(let d of [-1,1]){
   at(0,0,()=>{
     poly(o,10,0,18,-2,25,0,22,4,15,6,11,4);poly(fur,13,0,19,-1,23,0,17,4,13,3);
     path(rim,[14,0,18,-1,23,0]);line(burn,16,2,20,1)
   },d);horn(d)
 }
 poly(aub,-16,-6,-11,-13,-6,-13,-8,-18,-1,-16,2,-20,9,-15,14,-13,17,-7,16,2,19,9,14,7,12,14,8,12,4,20,0,17,-4,22,-8,17,-12,13,-14,6,-17,2);
 poly(hide,-15,-6,-8,-12,4,-14,13,-9,15,-2,12,3,14,9,8,6,6,13,-10,13,-15,3);
 poly(fur,-15,-6,-8,-12,1,-11,8,-6,6,0,4,1,2,8,-11,7,-14,1);
 poly(chest,-14,-7,-8,-11,-4,-8,-6,-4,-8,2,-12,5,-14,3);
 poly('#ae5331',-9,4,-7,-5,-2,-6,-2,1,0,5);
 poly(o,-14,-4,-8,0,-9,4,-14,2);poly(o,-6,0,6,-5,4,2,-3,5);
 path('#ff482d',[-14,-2,-9,1],2);path('#ff482d',[-4,1,3,-2],2);
 if(!hit) {
   box('#ffe591',-13,0,3);box('#ffe591',-3,0,4);box('#fff9c8',-2,0,2);box('#460f1e',-3,0,1,2);box('#460f1e',-12,0,1,2);
   light(-7,0,14,'#ff320d',.38,6)
 }else{line(o,-14,-1,-9,2,2);line(o,-5,2,3,-1,2)}
 path(rim,[-15,-6,-10,-4,-8,-2]);path(chest,[-5,-2,4,-7,8,-7],2);
 path('#e9914e',[-4,-3,3,-7,6,-7]);
 // Heavy mane curled over the brow.
 poly(aub,-14,-9,-9,-14,-12,-16,-3,-16,-6,-20,4,-18,4,-21,12,-16,9,-15,16,-11,15,-5,19,-1,11,-4,9,-1,4,-10,-2,-7,-2,-10,-6,-6,-8,-10);
 poly(fur,-11,-13,-4,-15,-6,-18,2,-16,5,-19,11,-15,6,-16,12,-11,5,-13,1,-10,0,-13,-6,-10,-4,-13);
 path(rim,[-12,-15,-5,-15,-6,-18,2,-16,5,-19,10,-16]);
 path('#4b4567',[11,-14,15,-10,16,-6,18,-3]);
 poly('#170d22',-17,6,-9,3,-3,4,2,8,1,14,-4,17,-13,16,-17,13);
 poly('#a75843',-16,7,-11,4,-4,5,1,8,-2,12,-14,12,-17,10);
 poly('#e39061',-17,7,-12,4,-5,5,-1,8,-3,9,-14,9,-16,10);
 box('#ffd285',-14,6,5);box(o,-15,7,3,2);box(o,-6,7,3,2);
 box('#8a413a',-13,14,10);box('#ffc684',-14,12,2,2);box('#ffc684',-4,12,2,2);
 path('#e28b32',[-12,10,-13,12,-12,15,-8,16,-5,14,-5,11],2);
 path(brt,[-12,10,-13,13,-11,15,-8,15,-6,14,-5,11]);box(lemon,-12,14,2);
}
function bullLeg(d){
 at(0,0,()=>{
  poly(o,1,-32,17,-32,23,-21,19,-13,21,-6,22,0,5,0,6,-6,10,-10,6,-16);
  poly(hide,2,-30,16,-31,22,-21,17,-11,19,-6,11,-6,11,-13,6,-19);
  poly(fur,5,-29,15,-28,20,-23,18,-19,10,-17,8,-21);
  poly(chest,8,-26,14,-28,17,-24,15,-21,9,-20);line('#f7974c',9,-21,13,-22);
  poly(iron,6,-1,10,-7,19,-8,21,-2);box('#655576',10,-6,8);line(o,12,-5,11,-1,2);
  path(brass,[10,-11,17,-12,19,-14],3);line(brt,11,-12,17,-13);box('#ffd599',10,-11,3)
 },d)
}
function bullArm(x,y,reach,near){
 at(x,y,()=>{
  poly(aub,-9,-6,-4,-11,6,-10,12,-4,11,9,8,16,-5,16,-11,7);
  poly(fur,-9,-4,-4,-10,5,-9,10,-4,9,5,5,10,-6,8,-10,4);
  poly(chest,-8,-4,-4,-9,3,-9,8,-6,8,-2,4,2,-3,4,-9,2);
  poly(rim,-7,-5,-4,-9,3,-9,7,-6,0,-7,-4,-3);
  path('#ffce79',[-6,-7,-3,-9,2,-9]);path('#5b2631',[-7,5,-2,6,3,4]);
  poly('#9d4430',-6,8,2,6,6,8,5,13,-6,15);line('#e1743f',-4,9,1,8);
  if(near){
    poly('#251b33',-6,-8,-1,-13,8,-11,14,-5,13,2,6,1,2,-5);
    poly(iron,-5,-9,0,-12,8,-10,12,-4,12,0,7,-1,4,-6);
    poly('#5e5773',-2,-10,1,-12,8,-10,11,-5,6,-8);
    path('#8d92ab',[-3,-10,1,-12,7,-11,11,-7]);path(brass,[-5,-8,3,-6,7,0,12,1],2);box(brt,4,-6,2,2);box(brt,9,-1,2)
  }
  const dx=round(-reach*17),dy=round(21-reach*21);
  line(aub,1,10,dx,dy,14);line(fur,0,10,dx,dy,10);
  at(dx,dy,()=>{
    poly(o,-9,-6,6,-10,10,2,6,9,-5,12,-10,7);
    poly(iron,-8,-5,6,-8,9,1,-7,5);
    path(brass,[-8,-5,6,-9,7,-7,-8,-3],2);line(brt,-7,-5,2,-8);box(lemon,-4,-6,2);
    line('#675b77',-6,-1,6,-4,2);box('#f6cb7b',-4,-2,2,2);box('#e9b660',3,-4,2,2);
    path(brass,[-8,3,8,-1],3);line(brt,-7,2,3,0);
    poly(hide,-8,5,5,2,7,7,1,11,-6,10,-10,8);
    for(let j=0;j<4;j++){let k=j*3-7;box(fur,k,5-j%2,2,5);box('#db7343',k,5-j%2,2)}
    box(chest,-10,4,4,4);box('#ffb15a',-10,4,3)
  })
 })
}
// Translate the base of the skull as the neck coils back, drives forward,
// and draws clear of the hood. The horns are fixed in skull coordinates.
function bullTurn(time){
 const offsetX=keys([19.2,0,19.7,8,19.98,17,20.1,7,20.23,2,20.34,4,20.6,18,21.12,0],time);
 const offsetY=keys([19.2,0,19.65,-3,20.1,8,20.25,8,20.55,3,20.85,-2,21.12,0],time);
 const angle=keys([19.2,0,19.65,.19,19.76,.09,19.9,-.33,20,-.75,20.1,-1.08,
                   20.24,-1.21,20.4,-1.13,20.63,-.58,20.9,.04,21.12,0],time);
 const brace=go(19.52,20.17,time)-go(20.28,20.93,time);
 return {offsetX,offsetY,angle,brace}
}
function minotaur(x,y,bow,hit,fall){
 const turn=bullTurn(t);
 const torsoX=round(-bow*4),torsoY=-3+round(bow*6)+round(fall*20)+round(1.1*sin(frame*.41));
 const headX=round(-10-bow*19+hit*4+turn.offsetX),headY=round(-57+bow*27-hit*6+turn.offsetY);
 cast(x,y,40,7);
 sprite(x,y,156,112,82,97,()=>{
   // tail
   let sw=round(6*sin(frame*.44));
   path(aub,[13,-32,26,-28,34,-19,39,-20+sw,43,-25+sw],3);
   path(chest,[15,-33,27,-28,34,-20,39,-21+sw,43,-26+sw]);poly(aub,41,-25+sw,42,-32+sw,47,-36+sw,46,-27+sw,42,-22+sw);
   bullLeg(-1);bullLeg(1);
   at(torsoX,torsoY,()=>{
    // Lower the far shoulder into the turn, drawing the armored arm back.
    bullArm(-22+3*turn.brace,-47+6*turn.brace,bow*.5-.18*turn.brace,false);
    poly(aub,-23,-54,-9,-64,9,-62,24,-53,20,-40,14,-31,19,-20,7,-17,3,-20,-1,-13,-7,-17,-12,-15,-18,-20,-13,-31,-22,-45);
    poly(fur,-20,-48,-18,-55,0,-61,23,-52,18,-40,12,-35,11,-29,-11,-28,-14,-36,-21,-42);
    poly(chest,-12,-54,4,-56,16,-52,16,-45,9,-41,-4,-41,-13,-45);
    path(burn,[-15,-40,-7,-38,6,-39,13,-42],2);
    poly('#cc6737',-10,-37,0,-38,6,-36,3,-31,-10,-30);
    path('#8d392c',[-3,-38,-3,-30]);line(hide,-10,-34,3,-34);
    line(aub,14,-58,-11,-29,7);line('#663139',13,-56,-10,-30,4);line('#bd7446',13,-57,-10,-31);
    box(aub,-16,-31,31,6);line(brass,-15,-30,12,-30);box(brass,-7,-31,9,7);box(brt,-6,-31,7,6);box('#71382b',-5,-30,5,4);box(lemon,-4,-29,3,2);
    poly('#771e36',-11,-25,6,-25,5,-16,0,-13,-6,-15,-8,-13);
    poly('#c13238',-8,-25,1,-25,-2,-16,-5,-16);
    path('#ff7843',[-10,-24,-8,-16,-5,-14]);box('#ea6744',-4,-24,2,6);
    bullArm(22+4*turn.brace,-48+bow*5-5*turn.brace,clamp(bow*1.3-.21*turn.brace),true);
   })
 });
 // Rotate a single pixel-art sprite, including the ears, muzzle, ring,
 // mane and both horns. The entire head changes depth on the charge.
 return ()=>rotor(x+torsoX+headX,y+torsoY+headY,turn.angle,()=>{
   sprite(0,0,80,80,40,40,()=>bullHead(hit))
 })
}
const plum='#492338',boarhide='#743339',boarfur='#a84e39';
function boar(x,y,snort=0,dir=1,gallop=0){
 let stride=4*pi*t,bob=round(mix(.7*sin(frame*.55),-2+2*cos(stride-1.9),gallop));
 cast(x,y,27,5);
 sprite(x,y,78,55,39,48,()=>{
   let sw=round(sin(frame*.56)*2+gallop*3*sin(stride));
   path(plum,[17,-15,25,-17,27,-23,24,-25+sw,22,-21+sw,26,-20+sw,30,-24+sw],2);
   for(let j of [-12,-5,10,17]){
     let d=j<0?-1:1,beat=stride+(j<0?0:pi)+(j===-5||j===17?1.1:0);
     let hoof=j+2*d+round(7*gallop*sin(beat)),lift=round(5*gallop*max(0,-cos(beat)));
     line(aub,j,-10+min(0,bob),hoof,-2-lift,5);
     box(o,hoof-3,-3-lift,6,3);box('#9d5961',hoof-2,-4-lift,4,2)
   }
   at(0,bob,()=>{
    poly(aub,-19,-19,-15,-31,-12,-29,-9,-36,-4,-33,6,-37,4,-33,12,-34,10,-30,18,-30,16,-27,23,-22,23,-13,18,-7,8,-6,2,-4,-9,-6,-15,-13);
    poly(plum,-16,-24,-14,-28,-9,-25,-8,-33,-4,-30,3,-35,1,-30,9,-32,7,-29,15,-29,14,-26,20,-23,21,-16,16,-9,10,-10,3,-7,-5,-12);
    poly(boarhide,-11,-24,-3,-29,6,-29,16,-24,20,-18,13,-12,5,-11,0,-13,-7,-9);
    poly(boarfur,-4,-23,4,-27,14,-24,19,-20,12,-21,8,-17,6,-23,1,-19);
    path('#e48755',[-12,-29,-9,-26,-9,-34,-4,-31,3,-36,1,-31,8,-33]);path('#f39557',[8,-28,15,-28,14,-26,19,-24,22,-20]);
    path('#462238',[11,-12,14,-16,12,-19,10,-19]);
    at(-13+snort*-3,-16+snort*-4+gallop*(2+sin(stride)),()=>{
     poly(aub,-13,-3,-10,-11,-14,-15,-6,-13,-3,-10,6,-12,12,-16,9,-7,7,-5,9,2,4,1,3,7,-3,5,-7,11,-17,9,-18,1);
     poly(boarhide,-12,0,-10,-9,-7,-12,-4,-9,5,-9,9,-13,7,-5,3,-3,4,2,-4,1,-7,7,-15,7);
     poly(boarfur,-13,-1,-10,-9,-5,-8,-2,-6,-6,-4,-8,1,-15,4);
     path('#ff9050',[-13,-1,-10,-8,-7,-9,-4,-8]);line('#ee8257',4,-7,9,-13);
     poly(o,-9,-2,0,-6,-3,-1,-8,1);line('#ff412b',-8,-1,-4,-3,2);box('#ffe292',-7,-1,2);
     poly('#dda472',-16,6,-21,3,-21,-3,-19,0,-14,2);line('#fff3ba',-21,-3,-20,1);
     box('#4b1c31',-18,3,8,6);box('#c86a55',-18,2,7,5);box('#f5a268',-17,2,5);box('#4d1c29',-17,4,1,2);box('#4d1c29',-14,4,1,2);
     poly('#c38560',-8,7,-14,1,-14,-5,-12,-1,-9,2,-4,2,-3,4);
     poly('#ffe9ab',-8,5,-12,3,-14,-5,-11,0,-6,2);box('#fffbd1',-11,1,2)
    })
   })
 },dir)
 if(snort>.35){
  for(let i=0;i<6;i++)alpha(.35*snort,()=>box('#ffe4c4',x-dir*(35+(frame+i*4)%15),y-14+sin(i*6.7)*4,3,2))
 }
}
function shiv(x,y,angle,limit='fresh'){
 const m=bladeFinish(limit);
 let dx=cos(angle),dy=sin(angle);
 function point(u,v){return [round(x+dx*u-dy*v),round(y+dy*u+dx*v)]}
 let color=(c,p)=>poly(c,...p.flatMap(([u,v])=>point(u,v)));
 function l(c,u,v,s,z,w=1){line(c,...point(u,v),...point(s,z),w)}
 l(o,-4,0,4,0,4);l('#803933',-4,0,3,0,2);l(brt,-4,0,-4,0,3);l('#f9b750',-2,0,-2,1);l('#ffbb55',0,0,0,1);
 color(ink,[[3,-3],[14,-2],[19,0],[11,3],[3,3]]);
 color(m.flat,[[4,-2],[13,-1],[18,0],[11,2],[4,2]]);
 l(m.edge,5,-1,13,-1,2);l(m.back,10,0,17,0);l(m.core,6,1,11,1);patina(l,18,2,0,m);
 l(ink,3,-5,3,5,3);l('#cb7739',3,-5,3,5,2);l(brt,3,-5,3,4);l('#fff7a4',3,-4,3,-2);l('#ffed96',3,0,4,0,2)
}
function potion(x,y,tilt=false,level=1){
 let start=level>.6?'r':'x',end=level>.3?'r':'x';
 at(x,y,()=>{
   if(tilt)ctx.rotate(-pi/2);
   stamp({o:ink,c:'#6dddf1',w:'#fffee9',v:'#5175af',b:'#935038',a:'#ffbf55',h:level?'#9d204a':'#183458',r:level?'#fc274c':'#396789',l:level?'#ff876e':'#74c3da',g:'#ffd772',x:'#281e4c'},[
   '.....ooooo.....',
   '.....oaaao.....',
   '.....obbbo.....',
   '....owgggao....',
   '....oxcvvxo....',
   '.....owcvo.....',
   '....owcxvvo....',
   '...owcx.xvvo...',
   '..owcx...xvvo..',
   '.owcx.....xvvo.',
   '.owxlllllllhvo.',
   '.owwlrrrrrrrvo.',
   '.ocwrrrrrrrhvo.',
   '.ocr' +start.repeat(6)+'hhvo.',
   '.ovh'+end.repeat(6)+'hhco.',
   '..ovhhhhhhhco..',
   '...ovvcccwco...',
   '....ooooooo....'
   ],-7,-17)
 })
}
function trough(x,y,present){
 cast(x,y,27,4);
 at(x,y,()=>{
  poly(ink,-24,-8,-18,-15,16,-15,23,-8,19,-3,18,0,-19,0,-21,-5);
  box('#69617a',-18,-14,35,4);box('#9589a0',-17,-14,34);
  poly('#213150',-21,-8,-16,-12,16,-12,20,-8);
  box('#227499',-18,-11,35,3);
  for(let i=0;i<5;i++)box(i%2?'#82ecf8':'#45b8d6',-17+(i*9+frame)%29,-11+i%3,3)
  if(present){
   light(0,-21,21,'#ff405b',.32);potion(0,-10+sin(frame*.6));
   box('#adeaff',-8,-11,6);box('#b9ffff',3,-11,6);
   if((frame+3)%34<5)glint(-3,-17,2,'#fffdea')
  }
  box('#33304e',-19,-8,38,7);box('#474766',-18,-7,36,3);box('#1b1936',-22,-9,44,4);
  box('#786b7c',-21,-9,42,3);box('#aaa0a0',-20,-9,40);box('#cef8ff',-17,-9,6);
  for(let i of [-15,10]){box('#221b38',i,-9,5,8);box('#b2714a',i+1,-9,3,7);box('#ffcc7c',i+1,-9,3);box('#654151',i+2,-6)}
  box('#09091d',-8,-4,4);box('#696380',-9,-3,5)
 })
}
