const claret='#731937',red='#bf2133',cherry='#ef3b33',fireRed='#ff7950',
 leather='#643339',tan='#95503d',caramel='#d87e46',skin='#ffc07a',linen='#f3d297',shadow='#251931';
function hood(look,nod,blink){
  // Pointed folds behind the cowl and a three-quarter face, nose in profile.
  poly(o,-13,7,-10,0,-10,-6,-4,-12,4,-12,11,-8,13,-2,10,0,11,7,6,10,-3,10);
  poly(claret,-13,5,-9,-2,-10,-6,-4,-12,4,-12,10,-8,12,-3,6,-3,0,3,-3,9,-9,8,-7,4);
  poly(red,-11,2,-8,-6,-3,-11,5,-11,10,-7,1,-6,-4,-1,-3,-5,-6,-1,-6,-4);
  poly(cherry,-9,-5,-4,-11,5,-11,10,-7,7,-7,3,-9,-2,-8,-6,-5,-4,-9);
  path('#ffa358',[-6,-10,-3,-12,4,-12,9,-9,12,-4]);box('#ff8656',2,-10,4);
  path('#854366',[-10,-6,-10,-1,-13,4]);line('#a83145',-10,4,-5,0);
  at(0,-look*2+nod,()=>{
    poly('#542633',1,1,6,-3,10,-2,10,1,13,3,10,4,10,7,6,9,1,7);
    poly('#df834e',4,1,9,-2,10,1,13,3,9,4,9,6,7,7,4,4);
    box(skin,9,1,2,3);box('#ffd294',11,2,2);box('#ffac69',7,5,3);
    poly(o,-2,6,0,-2,6,-6,12,-4,9,-2,7,-2,5,0,4,-1,3,4,1,3);
    line('#210e20',4,0,9,-1,2);if(!blink){box('#422037',5,1-look,5,2);box('#fff0b0',6,1-look,3);box('#fffadb',8,0-look,1,2)}
    box('#6b302f',10,4,1);box('#c56f43',1,3,2,2);box(gold,2,5)
  });
  path('#ee382d',[-4,3,0,-3,5,-6,10,-6,13,-4],2);
  path('#ff9a4e',[3,-5,6,-7,10,-6,13,-4]);
  poly(claret,-10,7,-7,4,0,6,5,8,10,7,9,11,1,14,-6,13,-10,10);
  poly(red,-10,7,-8,5,-3,6,2,9,9,8,6,11,0,11);line(cherry,-8,6,0,9);line(fireRed,1,9,7,9)
}
function cape(run,lift){
 let f=round(sin(frame*.62)*2),q=round(3*run),k=round(7*run);
 poly('#451632',-3,-35,-10,-34,-15,-23,-22,-18-k,-28,-10-k+f,-26,-6-k+f,-20,-10-k,-23,-4-k,-15,-7-k,-10,-6-k,-4,-14,3,-19);
 poly(claret,-6,-34,-10,-32,-17,-21,-24,-16-k,-29,-9-k+f,-18,-14-k,-21,-9-k,-13,-12,-9,-11,-5,-18);
 poly(red,-10,-30,-13,-23,-20,-18-k,-27,-14-k+f,-30,-9-k+f,-26,-12-k,-19,-13-k,-12,-19);
 path(cherry,[-10,-31,-15,-22,-19,-19-k,-24,-17-k+f,-29,-12-k+f]);
 line('#aa2444',-18,-10-k,-14,-14-k);
 // A pair of separately moving scarf tails.
 poly(claret,-6,-35,-11,-38,-17,-37+f,-25-q,-41+f,-33-q,-38+f,-27,-37+f,-32-q,-33+f,-24,-34+f,-17,-33+f,-9,-32);
 poly(red,-7,-36,-11,-38,-17,-37+f,-24,-41+f,-33-q,-39+f,-27,-38+f,-23,-37+f,-17,-34+f,-12,-36);
 path('#ff5941',[-10,-38,-16,-37+f,-24,-41+f,-30-q,-40+f])
}
// The upper leg and shin flex around a forward-facing knee. The lower boot
// rolls from toe to heel in flight and has a flat sole throughout support.
function leg(foot,front,cy,lean){
 const {x,y,rise,pitch}=foot;
 const hipX=(front?-2:2)+round(lean*2),hipY=-17+cy;
 const bend=clamp(1-abs(x-hipX)/16);
 const kneeX=round(mix(x,hipX,.30)+bend*3+rise*.42);
 const kneeY=round(mix(hipY,y-5,.57)-(rise*.52+bend*1.25));
 const cloth=front?iron:shadow,trim=front?'#58516a':iron;
 line(o,hipX,hipY,kneeX,kneeY,11);
 line(cloth,hipX,hipY,kneeX,kneeY,9);
 line(trim,hipX+1,hipY-1,kneeX+1,kneeY-2,3);
 if(front)box('#827581',kneeX-2,kneeY-3,4,2);
 line(o,kneeX,kneeY,x,y-5,10);
 line(front?leather:shadow,kneeX,kneeY,x,y-5,8);
 box('#422039',kneeX-4,kneeY-1,9,3);
 box(front?'#ab573d':'#69404a',kneeX-4,kneeY-1,9,2);
 box(front?'#f8a95c':'#985446',kneeX+1,kneeY-1,4);
 box(brass,kneeX-2,kneeY+1,2,2);
 at(x,y,()=>{
    poly(o,-5,-6,4,-6,6,-4+pitch,10,-3+pitch,11,pitch,-4,0);
    poly(front?leather:shadow,-4,-6,3,-6,6,-3+pitch,9,-3+pitch,10,-1+pitch,-4,-1);
    box('#c86d43',-3,-6,7);box('#f89f56',2,-6,2,2);box('#b86c51',5,-3+pitch,4);
    box('#686384',-4,-5,1,3);box('#171124',-3,-2,4)
 })
}
function arm(x,y,u,v,w,h,front,grip){
 line(o,x,y,u,v,9);line(o,u,v,w,h,8);
 line(front?leather:shadow,x,y,u,v,7);line(front?tan:leather,x+1,y,u+1,v-2,4);
 line(iron,u,v,w,h,6);line('#585371',u,v-2,w,h-2,2);
 let l=round(mix(u,w,.65)),j=round(mix(v,h,.65));
 line(brass,l-1,j-2,l+1,j+2,3);box(brt,l-2,j-3,3);
 at(w,h,()=>{
  box(o,-3,-4,7,8);box('#874237',-3,-3,6,6);box('#d06f3f',-2,-3,5,3);
  box('#ffb86c',0,-3,3);box('#ffc276',2,-2,2,2);
  if(grip){box(skin,-2,-2,3,2);box(tan,0,0,3)}
  else{box('#32172c',0,1,3);box('#f69854',2,0,2)}
 })
 if(front)at(x,y,()=>{
  poly(o,-7,3,-5,-5,0,-7,5,-6,7,1,2,5,-4,6);
  poly('#4a435f',-6,2,-4,-4,0,-6,4,-5,6,1,1,4,-4,4);
  poly('#827a86',-5,0,-3,-4,1,-6,4,-4,4,-2,1,-3,-1,-2);
  path('#d3c5aa',[-4,-3,0,-6,4,-5,5,-2]);path(brass,[-6,2,-2,4,2,3,6,0],2);line(brt,2,3,5,1);box('#ffe29c',-2,0,2,2)
 })
}
function torsoOffset(a){
 const {feet,crouch=0,lean=0}=a;
 const bob=a.frozen?0:round(sin(frame*.45)*.7-max(feet.near.rise,feet.far.rise)*.29);
 const dx=round(lean*8),cy=round(crouch*11)+bob,brace=a.brace||0;
 return {dx,cy,shoulderX:dx-6+round(8*brace),shoulderY:cy-31+round(2*brace)}
}
function hero(x,y,a){
 const {dir=1,run=0,look=0,nod=0,crouch=0,lean=0,blade=false,angle=-.64,wound=0,touch=0,drink=0,holding=false,feet,reach=0}=a;
 let {dx,cy,shoulderX,shoulderY}=torsoOffset(a),sy=-31+cy,hy=-45+cy+round(lean*3)+round(nod*2),hx=dx+round(lean*4)+2,
     swing=clamp((feet.near.x-feet.far.x)/21,-1,1);
 if(!a.air)cast(x,y,22,4);
 sprite(x,y,180,132,85,111,()=>{
   if(!a.coatless)at(dx,cy,()=>cape(run,lean));
   leg(feet.far,false,cy,lean);
   leg(feet.near,true,cy,lean);
   let bx=round(dx+16+reach*5+run*swing*6),by=round(sy+6-reach*7);
   if(a.far)[bx,by]=a.far;
   if(!a.dungeon&&t>=14.8&&t<16.06){bx=dx+7;by=sy+6}
   if(!a.dungeon&&wound&&t<21.45){bx=dx+6;by=sy+12}
   if(a.carry)vessel(a.carry,bx,by+6);
   arm(dx+5,sy,dx+10,sy+10,bx,by,false,!!a.carry);
   at(dx,cy,()=>{
    poly(o,-10,-34,6,-35,10,-28,7,-22,11,-13,5,-14,0,-10,-12,-13,-8,-21);
    poly(leather,-8,-34,6,-34,9,-28,6,-22,9,-15,4,-16,0,-12,-11,-14,-6,-22);
    poly(tan,-4,-33,5,-33,9,-29,6,-23,-1,-24);
    poly(linen,2,-31,6,-33,8,-28,5,-25);
    line('#3e2030',-6,-21,6,-32,4);line(caramel,-6,-21,6,-32);
    box('#27162c',-9,-21,18,5);box('#a15c45',-8,-20,16);box(brass,1,-21,6,5);box('#ffdf88',2,-21,5,4);box('#612c31',3,-20,3,2);
    box('#3c1f2a',-9,-19,6,6);box('#b06344',-9,-19,5,2);box(brt,-7,-17);
    if(wound){
      line(o,2,-27,9,-23,3);line(wound>1?'#ff4234':'#301831',2,-27,9,-23);
      if(wound>1){box('#dc202b',6,-24,2,5);box('#aa192f',4,-25,1,3)}
    }
   });
   if(a.brace){hx-=round(6*a.brace);hy-=round(4*a.brace)}
   at(hx,hy,()=>hood(round(look),round(nod),a.blink||frame%43===22));
   let ex=dx-9,ey=sy+10,gx=dx-3,gy=sy+14;
   if(blade){gx=dx+11;gy=sy+11;ex=dx-3;ey=sy+12}
   if(run){ex-=round(7*swing*run);gx-=round(8*swing*run);gy-=round(5*run)}
   if(a.hand)[gx,gy,ex,ey]=a.hand;
   if(touch){gx=round(mix(gx,dx+6,touch));gy=round(mix(gy,sy+7,touch));ex=dx-5;ey=sy+13}
   if(holding){
     gx=round(dx+18+drink*3);gy=round(sy+9-drink*19);
     ex=dx-2+drink*10;ey=sy+13-drink*9;
     if(a.flask)vessel(a.flask,drink>.55?hx+29:gx+2,drink>.55?hy+4:gy+6,drink>.55?-pi/2:0,a.full);
     else if(drink>.55)potion(hx+27,hy+4,true,t<30.6?1:0);else potion(gx+2,gy+6,false,t<30.6?1:0)
   }
   if(blade)drawBlade(holding||touch?bx:gx,holding||touch?by:gy,angle,a.weapon,a.broken,a.limit);
   if(a.charge&&blade&&!holding&&!touch)bladeCharge(gx,gy,angle,a.weapon,a.charge*(1-.76*bladeFinish(a.limit).wear));
   arm(shoulderX,shoulderY,ex,ey,gx,gy,true,blade||holding);
   if(a.bolt)bolt(dx+3,sy+10,.2);
   if(a.sting)box('#90194b',hx+5,hy+1,6,3);
   if(a.ice)for(let j=0;j<a.ice;j++)line(j%2?ice:frost,mix(gx,ex,j/8),mix(gy,ey,j/8)-3,mix(gx,ex,j/8)+1,mix(gy,ey,j/8)+2,2);
   if(a.bloody){box('#e32a2b',ex-1,ey,3,5);box(red,gx,gy-2,3,5);if(a.open)for(let j=0;j<2;j++)line(skin,gx+2,gy+j*2,gx+7,gy+j*3)}
   if(a.speaking)box(frame%3?ink:skin,hx+7,hy+5,4,frame%2?1:2)
 },dir)
}
