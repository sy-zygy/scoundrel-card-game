const sets=new Map();
function lumber(x,y,w,h,col='#593044'){
 box(ink,x-1,y-1,w+2,h+2);box(col,x,y,w,h);box('#a55340',x,y,w);box('#743941',x,y,2,h);box('#361932',x,y+h-2,w,2);
 for(let j=2;j<w-1;j+=10){box('#ad6346',x+j,y+2,2);box('#2e192e',x+j,y+3,2)}
 if(h>w)for(let j=4;j<w;j+=4)box('#341c32',x+j,y+6,1,h-9)
}
function stair(x,y,dx=10,count=9){
 for(let j=count-1;j>=0;j--){
  let u=x+j*dx,v=y-j*5;
  brick(u,v,54,7,1.14);box('#557599',u,v,52);box('#91bbd6',u+5,v,11)
 }
}
function shard(x,y,r,cold=false){
 let w=rand(5,17),d=rand(-12,12);
 poly(cold?'#15355f':'#101632',x-w,y,x+d,y-r,x+w,y);
 poly(cold?'#266895':'#222846',x-w,y,x+d,y-r,x+2,y-r*.28,x,y);
 line(cold?'#6bcfe7':'#374361',x-w,y,x+d,y-r)
}
function scenery(n){
 seed=181+n*11;
 const wood=[4,10,11,12,13].includes(n),rock=[8,14,16,17,18,19,20].includes(n),cold=n===16;
 box(ink,0,0,W,H);
 for(let j=0;j<14;j++){
  let v=j*9;
  for(let x=-rand(1,18);x<384;){let w=rand(16,31);brick(x,v,w,9,.74+rnd()*.58);x+=w}
 }
 if(rock)for(let i=0;i<154;i++)shard(rand(0,384),rand(12,123),rand(7,55),cold);
 const portals={2:[137,42],3:[180,36],4:[101,37],5:[204,54],6:[256,39],7:[202,46],8:[70,26],9:[275,44],10:[357,28],11:[270,61],12:[335,38],13:[145,52],14:[195,54],15:[279,47],16:[196,38],17:[285,62],19:[64,57]};
 if(portals[n]){let [cx,r]=portals[n];gate(cx,84,r,36,n===2);light(cx,92,r*1.6,cold?'#5daeff':'#2477a7',.36)}
 if(n===3||n===7||n===9||n===15)for(let x of [72,289])banner(x,19,27,67);
 if(n===8)for(let x of [142,209,279]){
  plate(x,62,30,38,mail);
  poly('#292b4d',x-25,54,x,34,x+26,54,x+16,84,x,99,x-20,84);
  for(let s of [-1,1]){line('#0f132f',x+6*s,62,x+s*18,57,5);line(steel,x+5*s,60,x+s*21,53,2)}
  poly('#495279',x,50,x+7,74,x-6,74);line(o,x-11,81,x+9,82,3)
 }
 if(n===18){
  grad(22,0,344,216,['#101932','#235073','#101430','#040414']);
  for(let j=0;j<5;j++){
   for(let i=0;i<6;i++){let x=43+i*60;gate(x,34+j*41,15,14)}
   box('#10162d',17,50+j*41,350,7)
  }
  grad(0,24,384,192,['#0a0f2355','#040516ef'])
 }
 if(wood){
   for(let x of [46,131,254,340]){lumber(x,-4,14,125,'#352038');for(let y of [31,104])lumber(x-2,y,18,6)}
   for(let j of [0,24,40])lumber(15,j,360,10,'#402134');
   for(let x of [48,135,257,344]){line('#3d1e30',x,73,x+(x<190?31:-31),43,10);box(brass,x-3,61,5,4)}
   if(n===13)for(let j=0;j<4;j++){for(let x of [88,194,293])lumber(x+18*j,111-j*15,75,7)}
 }
 if(n===20){
   arch(192,82,59,15,22);arch(192,82,74,8,24);
   for(let x of [118,249])for(let j=0;j<6;j++)brick(x,78+j*8,18,8);
   oval(ink,192,82,58,58);box(ink,134,81,116,46);
   for(let i=-55;i<57;i+=8){
    let y=84-sqrt(56*56-i*i);box('#15223d',192+i,y,7,126-y);box('#264263',192+i,y,1,126-y)
   }
   for(let y of [71,105]){box(ink,136,y,112,8);box('#395273',137,y,110);for(let x=140;x<248;x+=11)box('#9b8880',x,y+3,2,2)}
   box(ink,191,27,3,100);oval('#997057',193,89,9,9);oval(ink,193,89,6,6);
   light(192,18,75,'#a6fbff',.36);glint(192,15,2)
 }
 for(let x of [0,384])at(x,0,()=>{
  poly('#06071d',0,0,115,0,61,29,27,73,27,130,0,130);
  arch(126,96,97,12,22,1,1.3);arch(126,96,109,22,24,1,1.5);
  for(let j=0;j<6;j++)brick(0,72+j*11,30,11,1.1,1);
  for(let j of [75,84,124,132])brick(-1,j,39,8,1.2,1);
 },x?-1:1);
 if(n!==18){
   ctx.drawImage(ground,0,120,384,96,0,120,384,96);
   if(n!==20&&n!==19){
    for(let y=118,j=0;y<216;j++){
      let h=4+floor(j*1.7),w=26+j*7;
      for(let x=rand(-w,0);x<384;x+=w){
        brick(x,y,w,h,rand(7,14)*.1);
        box('#81b9da44',x+2,y+1,w-5);box('#a5ddff61',x+6,y+1,rand(1,w-10))
      }y+=h
    }
    light(191,127,160,cold?'#6fbcff':'#267eb1',.52,48)
   }
   if(n===9||n===12||n===10)for(let j=0;j<5;j++)lumber(2+j*4,120+j*8,380-j*8,8,'#623243');
   if(n===9||cold){
     grad(0,120,384,96,cold?['#2c7fa7','#0a1d42','#061229']:['#1b5978','#091a39','#06152f']);
     for(let i=0;i<240;i++)box('#729bdb57',rand(0,383),rand(121,215),rand(2,12));
     if(n===9)for(let j=0;j<4;j++)lumber(-5+j*3,121+j*8,227-j*8,8)
   }
 }else{
   for(let x=0;x<384;x+=24){brick(x,137,24,13,1.25);box('#5988a0',x,138,22)}
   box('#05081d',0,150,384,5);box('#3e4354',0,151,384,2);
   for(let x of [0,308])for(let j=0;j<5;j++)brick(x,153+j*12,74,12);
   // A narrow flight drops off the bridge into the shaft. The Reaver
   // takes this shortcut while the other two race around the outside.
   poly('#11152f',210,145,260,145,317,216,266,216,210,164);
   stair(276,226,-4,17);
   light(240,154,49,'#3579b8',.32,31)
 }
 if(n!==18){
  for(let x of [25,359,116,268])for(let i=0;i<42;i++)box(pick(['#ff985952','#b4503c4d','#ffa15d52']),x+rand(-15,13),rand(124,170),rand(1,8));
  for(let i=0;i<84;i++){
   let x=rand(-8,390),y=rand(116,128);
   if(n===20&&abs(x-192)<74)continue;
   if(rock)shard(x,y,rand(4,cold?45:18),cold);
   else {oval('#10132c',x,y,5,3);box('#38557d',x-3,y-2,6,2)}
  }
 }
 if(n===2){stair(310,154,9,8);for(let j=0;j<2;j++)brick(218+j*38,128,12,14);brick(206,122,75,8,1.3)}
 if(n===3||n===8||n===13)stair(24,125,-9);
 if(n===3){
   // The landing turns onto a short flight beyond the newel.
   for(let j=6;j>=0;j--){
     let x=137+20*j,y=134-2*j;
     brick(x,y,29,7,1.1);box('#6689ab',x,y,26);box('#9cc3d9',x+2,y,5)
   }
 }
 if(n===4){
   lumber(133,34,115,13,'#57323b');
   box('#331d31',135,44,110,3);
   for(let x of [145,227]){box(ink,x,33,9,16);box('#50536a',x+1,34,7,14);box(pale,x+2,34,2,14);box(gold,x+4,40,2,2)}
 }
 if(n===4)lumber(302,40,17,103);
 if(n===5||n===11)for(let x of (n===5?[290,323]:[33,120,185,355]))cask(x,125);
 if(n===6)brick(300,118,69,13,1.3);
 if(n===7||n===9){for(let i=0;i<6;i++){let x=342+i*6;box(i%2?claret:'#44102e',x,17,6,111-rand(0,18));box('#b43e3e',x,18,1,101)}}
 if(n===10){
   lumber(85,114,240,15);for(let x of [90,159,231,307])lumber(x,129,9,16);
   box(ink,287,148,55,14);for(let x of [296,325])lumber(x,150,4,28);for(let y of [154,164,174])lumber(296,y,32,4)
 }
 if(n===11){
  for(let x of [52,84])lumber(x,0,6,145);
  for(let y=10;y<141;y+=14)lumber(51,y,40,4);
  oval('#731934',249,144,98,10)
 }
 if(n===12){box(brass,266,64,4,34);box(gold,264,95,8,3)}
 if(n===13||n===19){
  let x=n===13?241:211;
  for(let i of [-14,14])lumber(x+i,118,5,24);
  poly('#732f39',x-26,112,x+20,112,x+25,126,x+8,125,x+2,137,x-12,133,x-15,125,x-31,123);
  path(caramel,[x-24,113,x-13,117,x-7,130,x+1,133,x+6,123,x+19,122],2);
  oval(brt,x-5,132,5,5);oval(leather,x-5,132,4,4)
 }
 if(n===14)for(let i=0;i<25;i++){let x=rand(95,274),y=rand(13,43);light(x,y,5,'#ff9421');box(gold,x,y)}
 if(n===15)stair(249,146,10,9);
 if(n===17)for(let j=0;j<124;j++)shard(rand(0,384),rand(126,166),rand(3,12));
 if(n===19)stair(290,135,12,9);
 if(n===3||n===4||n===5||n===6||n===14||n===15){
   let [x,y]=production.rooms[n-1].spots.Sabre;
   brick(x-29,y,58,10,1.25);box('#7894ad',x-28,y,52);poly(ink,x+20,y,x+29,y,x+29,y+7,x+25,y+5);
   line('#6383a4',x+20,y,x+25,y+5)
 }
 for(let [x,y,s] of lamps){
   box(ink,x-3,y,7,20);box('#a64c42',x-2,y,3,19);box('#ffa859',x-1,y,1,15);
   for(let j of [1,13]){box('#251730',x-5,y+j,11,4);box('#ff9862',x-4,y+j,9)}
   box('#561e32',x-6,y,13,3);box(brt,x-5,y,11);
   light(x,y-5,45*s,'#ff7435',.43,58*s)
 }
 for(let i=0;i<9;i++){
   let x=rand(134,280);poly('#76b4ff08',x,0,x+rand(3,26),0,x-57,128,x-66,128)
 }
 grad(0,0,W,48,['#010418a2','#01041800']);grad(0,149,W,67,['#01041800','#010418dd'])
}
// The last light reaches three separate stains. Each sand pixel has a
// fixed wetting time, so the spreading edges retrace exactly when seeking.
const sandStains=[
 {x:91, y:146,rx:47,ry:18,start:103.8,drift:7},
 {x:188,y:157,rx:44,ry:15,start:104.4,drift:11},
 {x:335,y:146,rx:52,ry:18,start:103.0,drift:-12}
];
function stainGrains({x,y,rx,ry,drift}){
 const grains=[];
 for(let j=-ry-4;j<=ry+5;j++)for(let i=-rx-18;i<=rx+18;i++){
   // Ripple along shallow grooves in the sand, with a downhill bias.
   const u=x+i,v=y+j;
   const rough=sin(u*.21+v*.35)+.55*sin(v*2.4+u*.42)+.4*cos(u*.83-v);
   const grain=(Math.imul(u*7+v*237,10335729)>>>9)%31;
   const depth=j/(j<0?ry*.6:ry);
   const dist=Math.hypot((i-drift*depth)/rx,depth);
   const edge=dist*(1+.095*rough+.06*sin(v*1.39)+.04*cos(u*.29)+.004*(grain-15));
   if(edge<=1)grains.push({u,v,edge,grain,shine:j>3&&sin(.33*u+v*8)>.88&&grain<22})
 }
 return grains
}
function spreadingBlood(time){
 for(const stain of sandStains){
   if(time<=stain.start)continue;
   const elapsed=phase(stain.start,124.6,time),radius=elapsed**.72*(1.22-.22*elapsed);
   stain.grains??=stainGrains(stain);
   for(const {u,v,edge,grain,shine} of stain.grains){
     const wet=radius-edge;
     if(wet<=0)continue;
     // A thin rust-coloured rim wicks ahead of the dark centre.
     const color=wet<.043?'#72282b99':wet<.092?'#892329cd':
       shine&&wet>.14&&wet<.49?(grain<5?'#de6444':'#ba2631'):
       grain<3?'#831526':wet<.21?'#971626':wet<.39?'#801023':'#590e21';
     box(color,u,v)
   }
 }
}
function door(){
 let q=go(108.6,111.6);
 if(!q)return;
 ctx.save();ctx.beginPath();ctx.rect(192-round(q*57),19,round(114*q),108);ctx.clip();
 for(let y=25;y<127;y++){
   let w=round(sqrt(max(0,57**2-(min(0,y-82))**2)));
   box('#08091d',192-w,y,2*w)
 }
 for(let i=0;i<34;i++){
  let u=i/33,y=round(26+101*u*u),w=round(3+51*u**1.65),h=round(1+6*u);
  box(rgb(241-230*u,203-179*u,128-85*u),192-w,y,2*w,h);
  box(rgb(255-210*u,250-177*u,174-78*u),192-w,y,2*w);
  box('#fff8c45a',192-w+4,y,round(w*.7))
 }
 for(let s of [-1,1]){
  path('#8c6957',[192,27,192+s*20,62,192+s*55,126],3);
  path('#d19e67',[192,27,192+s*20,62,192+s*55,126]);
  for(let i=1;i<11;i++){let y=23+i*i;line('#a58663',192+s*i*i*.5,y,192+s*i*i*.5,y-3-i)}
 }
 ctx.restore();
 light(192,32,123,'#ffb44f',q*.82,139);light(192,36,41,'#ffde80',q);light(192,31,11,'#fffde7',q);
 alpha(q,()=>{poly('#ffcb6f21',190,26,194,26,280,161,89,161);light(190,137,128,'#ffbf66',.34,29)})
}
function setRoom(n){
 if(!sets.has(n))sets.set(n,on(surface(),()=>scenery(n)));
 ctx.drawImage(sets.get(n),0,0);
 let still=n===3&&t>=51.3&&t<66.3,old=frame;
 if(still)frame=513;
 if(n===20){door();tuft(213,127,t<111?0:.35+.25*sin(t*5));spreadingBlood(t)}
 for(let [i,[x,y,s]] of lamps.entries()){
   let breeze=n===6?go(7,13):n===14?go(6,12)*(1-go(19,20)):n===13?go(23,26):0;
   if(breeze){ctx.save();let k=(x<220?-1:1)*breeze;ctx.transform(1,0,k,1,-y*k,0)}
   fire(x,y,s,i);if(breeze)ctx.restore();
   light(x,135,27,'#fb6732',.11+.032*sin(frame*.8+i*3),7)
 }
 for(let j=0;j<53;j++){
   let x=(97*j+frame*.7)%400-9,y=22+(j*157+frame*.28)%123;
   box(j%2?'#feac6959':'#c8efff5a',x+sin(t*1.3+j)*3,y,1,1)
 }
 frame=old;
 if(n===8&&t>2&&t<2.5)box(ice,219,59,6,2);
 if(n===4)rotor(309,100,-.25*go(25.1,26),()=>lumber(-47,0,67,5));
 if(n===10&&t<24.6){
   // Show the falling board only in the opening above the counter.
   const drop=phase(23.9,24.6);
   ctx.save();ctx.beginPath();ctx.rect(0,0,W,113);ctx.clip();
   rotor(240,75+71*drop*drop,-.23*drop,()=>{
    lumber(-50,-13,102,29,'#773f32');
    letters('Only the first',0,-9,lemon,1,true);letters('drink heals.',0,2,lemon,1,true)
   });
   ctx.restore()
 }
 if(n===11||n===10){let u=go(n===11?20:37,n===11?21:37.6);if(u)oval(ink,n===11?112:312,153,round(28*u),7)}
}
// The Specter's body is on the stair side of this rail. Only the reaching
// forearm crosses the first opening into the foreground.
function landingRail(){
 for(let j=0;j<=6;j++){
   let x=142+j*21,y=134-j*2;
   if(j&&j<6){
     lumber(x-2,y-39,5,40,'#694044');
     for(let v of [-35,-17,-7]){lumber(x-4,y+v,9,4);box('#d18a57',x-3,y+v,5)}
     box('#c5714e',x-1,y-30,1,12);box('#42213a',x+1,y-30,2,12)
   }
 }
 for(let [c,w,d] of [[ink,10,0],['#442136',8,0],['#8c4640',5,-1],['#e99756',1,-3]]){
   line(c,142,92+d,268,80+d,w)
 }
 for(let j of [0,6]){
   let x=142+j*21,y=134-j*2;
   lumber(x-5,y-47,11,48,'#713a3d');box('#a35440',x-3,y-34,2,27);
   for(let v of [-48,-40,-6]){lumber(x-7,y+v,15,5);box('#ed9e5a',x-6,y+v,9)}
   oval(ink,x,y-53,6,6);plate(x,y-53,5,5,bronze);
   box(brass,x-2,y-29,4,6);box(gold,x-2,y-29,2,4)
 }
}
function reflections(n){
 if(![9,11,16].includes(n))return;
 let edge=n===11?137:n===9?146:150,ref=buffer('mirror',384,73),h=min(73,H-edge);
 on(ref,()=>{ctx.translate(0,h);ctx.scale(1,-1);ctx.drawImage(scene,0,edge-h,384,h,0,0,384,h)});
 alpha(n===16?.46:.39,()=>{
  for(let j=0;j<h;j+=2){
   if(n===11&&(j>15||t>20))continue;
   let x=n===11?143:0,w=n===11?206:384;
   ctx.drawImage(ref,x,j,w,2,x+round(2*sin(j*3+t*6)),edge+j,w,2)
  }
 });
 for(let j=0;j<26;j++)box('#91ebff66',(j*97+frame)%384,edge+(j*73)%min(h,39),4+j%13)
}
