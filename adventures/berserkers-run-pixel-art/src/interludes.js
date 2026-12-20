// Beyond the side door. The chute is a separate shot, with its own floor,
// moving highlights and sparks fixed to where the blade touches the stone.
function chuteHeight(x){return round(188-.266*x)}
function shaftWalls(){
 seed=620;
 grad(0,0,W,H,['#03061a','#1c3657','#173050','#0a0d25']);
 for(let row=0;row<6;row++){
  for(let x=rand(-50,0);x<402;){
   let w=rand(26,67),y=chuteHeight(x)-row*30;
   let d=rand(6,23);
   poly(pick(['#111c38','#13203f','#0d162f','#192848']),x,y-34,x+w,y-34-.26*w,x+w,y-13,x+w-d,y-5,x,y);
   path('#334564',[x,y-2,x+w-d,y-7,x+w,y-15]);
   for(let j=0;j<9;j++)box('#2d3e5c',x+rand(1,w),y-rand(8,29),rand(1,11));
   x+=w
  }
 }
 for(let x of [38,150,275,389]){
   let y=chuteHeight(x)-28;
   poly(ink,x-21,0,x+21,0,x+18,y,x-17,y+9);
   light(x,y-51,77,'#4b94ce',.44,96);
   box('#5c88a7',x-16,0,2,y+7);
   for(let j=0;j<y-3;j+=30){
    box('#090e26',x-19,j,37,7);
    box('#385972',x-18,j,35);
    box('#719bb6',x-16,j,12)
   }
   for(let i=0;i<3;i++){
    let u=x+rand(-22,4);
    poly('#83d9fc15',u,0,u+rand(3,15),0,u-90,174,u-108,174)
   }
 }
 grad(0,0,W,78,['#040519f2','#0c123000']);
 for(let x=-10;x<395;x+=36){
  const h=chuteHeight(x);
  poly('#050719',x,h,x+37,h-10,x+37,216,x,216);
  poly('#20233e',x,h+2,x+34,h-7,x+34,h+10,x,h+20);
  line('#3e4564',x+1,h+1,x+34,h-8,3);
  line('#7c81a2',x+1,h,x+34,h-9);
  line('#4f5572',x+2,h+4,x+15,h);
  for(let j=0;j<12;j++){
   let u=x+rand(2,24),v=chuteHeight(u)+rand(4,14);
   line(pick(['#414461','#2f3452','#151631']),u,v,u+rand(2,9),v-1)
  }
 }
 for(let j=0;j<2;j++)line(j?'#ea6940':'#782c36',0,188+j,384,86+j,j?1:3);
 grad(0,164,W,52,['#03061a00','#040515d9'])
}
function chute(a){
 if(!sets.has('chute'))sets.set('chute',on(surface(),shaftWalls));
 ctx.drawImage(sets.get('chute'),0,0);
 const {x,y}=a;
 for(let i=0;i<34;i++){
  let q=(i*73+frame*9)%431-32,v=chuteHeight(q)-16-i*11%91;
  line('#85cbf440',q,v,q+8,v-2)
 }
 light(x,y-28,86,'#5584d8',.34,49);
 speedLines(x,y,{dir:-1,streaks:.53});
 drawLead(a);
 light(x+6,y,50,'#ff5e20',.61,17);
 glint(x+6,y+2,2+frame%3,gold);
 for(let i=0;i<30;i++){
   let v=(frame+i*13)%11/11,d=11+(i*31)%86,h=4+(i*37)%27;
   let q=x+5+v*d,z=chuteHeight(q)-sin(v*pi)*h;
   line(v<.23?ivory:v<.68?gold:cherry,q,z,q+2+i%4,z-1)
 }
 for(let i=0;i<5;i++){
   let u=(frame*18+i*91)%460-39,y=chuteHeight(u)+15;
   poly('#070619',u-12,y+5,u,y-10,u+9,y-4,u+18,y+6,u+27,216,u-24,216)
 }
}

// One occupied seat high in the old arena. Warm light through the stone
// gallery picks out the edge of the hood but never illuminates the face.
function gallery(){
 seed=2007;
 grad(0,0,W,H,['#5b4760','#eba365','#ffcb81','#87434d','#2b213a']);
 light(227,80,98,'#ffd579',.65,88);
 for(let i=0;i<42;i++){
  let x=rand(0,384),y=rand(48,111);
  box('#ffe7a721',x,y,rand(10,45),1)
 }
 // Distant parapet, empty arches and descending rows of seats.
 for(let row=0;row<2;row++){
  let y=104+row*26;
  box(row?'#593247':'#a65a4a',0,y,384,100);
  for(let x=-6+row*15;x<405;x+=28){
   let h=y-4+round(3*sin(x));
   box(row?'#522943':'#9c534a',x,h,26,20);
   box('#ffb267',x+1,h,25);
   let c=row?'#371d3a':'#77404b';
   oval(c,x+13,h+12,9,8);box(c,x+4,h+12,19,19);
   box('#ffce7c',x+23,h+13,2,12)
  }
 }
 for(let j=0;j<8;j++){box(j%2?'#311c36':'#48223c',0,147+j*4,W,4);box('#ad5e4b',0,147+j*4,384)}
 light(223,99,106,'#ffad51',.43,77);
 for(let s of [1,-1])at(s===1?0:384,0,()=>{
   poly(ink,0,0,137,0,104,12,82,35,70,62,70,190,0,190);
   arch(168,72,99,15,26,1,.99);arch(168,72,114,19,22,1,.7);
   // The second span springs from the same pier on each side.
   for(let j=0;j<8;j++){
     brick(267,72+j*15,34,15,1.07,1);
     box('#9b553a',267,72+j*15,2,14);
     box('#fead59',267,76+j*15,1,7)
   }
   for(let j of [67,73,151,158]){
    brick(263,j,43,7,1.2,1);box('#e98c50',264,j,8)
   }
   for(let j=0;j<8;j++){
    brick(-14,33+j*18,46,18,.69,1);brick(31,59+j*15,36,15,1.27,1);
    box('#b96449',66,60+j*15,2,13);box('#ffb969',68,65+j*15,1,8)
   }
   for(let j of [53,60,156,165]){brick(17,j,57,8,1.2,1);box('#c76747',70,j,5);box('#ffc674',73,j+1,2,5)}
   banner(9,-4,32,119);
   for(let i=0;i<4;i++){
     let x=rand(68,100);
     poly('#ffb96315',x,0,x+rand(2,13),0,x+53,168,x+40,168)
   }
 },s);
 grad(0,0,384,216,['#050519a8','#05051910','#05051900','#0505190c','#050519a8'],true);
 grad(0,0,384,216,['#160f2480','#160f2400','#160f2400','#0d0b2280']);
 for(let x of [82,285]){
  box('#1d1029',x,154,12,31);box('#613143',x+1,155,8,21);
  oval('#2d1630',x+5,151,8,8);box(caramel,x+4,144,6);
 }
}
function spectatorPalm(x,y,side,closed){
 // Palms move together. The far thumb folds behind the near palm.
 at(x,y,()=>{
  let fingers=[[-5,-21],[-2,-25],[1,-24],[4,-20]];
  let outer=side<0?'#211325':'#361b2c',lit=side<0?'#8c4237':'#bd6038';
  poly(outer,-6,6,-7,-6,-4,-12,6,-12,7,-3,4,7);
  for(let [fx,fy] of fingers){
   let tip=fx+2+round(closed*2);
   line(outer,fx,-7,tip,fy,4);
   line(lit,fx+1,-10,tip+1,fy,1);box('#ffc372',tip,fy-2,2,1)
  }
  path(outer,[1,0,8,-8,9,-14],5);
  path(lit,[6,-2,10,-7,10,-13],2);box(gold,9,-15,2);
  path('#763536',[-5,4,3,2,6,-3],2);
  line('#eda05b',-5,3,-6,-7)
 },side)
}
function spectatorArm(s,closed,raise){
 let near=s===1;
 let shoulder=near?148:178,ey=143-raise*2+round(sin(t*3)),elbow=near?165-closed*8:222+closed*5;
 let x=round(222-s*mix(24,4,closed)),y=round(107-raise*9-closed*3-(near?0:4));
 let edge=near?'#29172f':'#482339';
 // A bent elbow keeps the hands clear of both the profile and the rail.
 line('#100b20',shoulder,103,elbow,ey,26);
 line(edge,shoulder+5,103,elbow+4,ey-2,13);
 line('#0b091a',elbow,ey,x,y+4,20);
 oval('#100b20',elbow,ey,13,13);
 line(edge,elbow+1,ey-4,x,y,13);
 line('#88403a',elbow-1,ey-10,x-2,y-4,2);
 line('#e08449',elbow+4,ey-10,x-2,y-5);
 let u=round(mix(x,elbow,.21)),v=round(mix(y,ey,.21));
 line('#4f2636',u,v,x,y+4,19);
 line('#b16942',u-5*s,v-6,u+6*s,v+6,3);
 line('#ffd67f',u-5*s,v-7,u+1*s,v);
 spectatorPalm(x,y,s,closed)
}
function spectator(){
 if(!sets.has('gallery'))sets.set('gallery',on(surface(),gallery));
 ctx.drawImage(sets.get('gallery'),0,0);
 for(let i=0;i<64;i++){
   let x=66+(i*541+frame*.47)%249,y=164-(i*181+frame*.31)%162;
   box(i%3?'#ffdb8e94':'#fff6c1',x+sin(t+i)*5,y,1+i%2,1)
 }
 let stand=go(126,127.45),lean=windowed(125.8,126.3,126.4,127.45);
 let lift=go(126.26,126.94),beat=clamp((t-127)/.58,0,18),dist=abs(beat-round(beat));
 let clap=(1-go(.075,.48,dist))*lift*(1-go(137.44,137.82));
 let bob=round(1.3*sin(t*3.4)-1.5*clap);
 at(round(14*lean),round(42*(1-stand)+bob),()=>{
  spectatorArm(-1,clap,lift);
  // Weight lifts off the bench, then the cloak drops behind the shoulders.
  poly('#0b091a',97,188,108,113,125,87,152,73,180,88,193,123,182,189);
  poly('#181029',94,190,107,113,122,91,134,87,121,115,113,172);
  path('#3d2035',[98,179,108,114,122,92,132,88],3);
  path('#9b4837',[105,132,108,110,120,91,138,82],2);
  path('#853835',[185,157,189,122,180,92],3);
  poly('#29142a',157,79,179,93,188,118,168,97,155,94,135,103);
  path('#744030',[166,86,180,92,187,110],2);
  // Black interior, double edge, broken reflected light on the cowl.
  at(3*lean+2*clap,1+round(2*sin(beat*pi)),()=>{
    poly('#0a0919',112,99,123,66,127,45,145,29,164,31,179,43,194,67,187,67,183,86,169,99,138,90);
    poly('#201029',114,96,125,60,130,45,145,31,159,32,143,43,134,70,143,56,131,84);
    poly('#31162e',142,42,149,30,164,33,178,44,190,64,173,52,162,48,146,68,151,53);
    poly('#070717',154,61,166,50,181,55,186,68,182,83,173,90,157,83,151,75);
    path('#692c36',[129,64,132,46,144,32,162,31,176,40,191,64],3);
    path('#e47b41',[127,54,130,44,145,29,163,31,178,42,194,66],2);
    path('#ffce78',[142,31,146,29,164,31,178,42,193,64]);
    path('#be5f3d',[194,66,180,57,165,51,155,61],2);
    path('#f59a50',[186,68,182,84,173,93]);
    poly('#361b30',119,89,147,76,152,83,172,93,147,96,128,100);
    path('#713535',[123,89,147,77,155,84,172,92],2);
    oval('#a45a38',170,92,4,4);box(gold,169,89,3,2)
  });
  spectatorArm(1,clap,lift)
 });
 // The old arena rail with a small, worn brass inlay.
 box('#100c1f',0,171,W,45);box('#673342',0,171,W,3);box('#db804d',0,171,W);
 for(let i=-1;i<8;i++){
   let x=i*58;box('#28192e',x,178,56,12);box('#432537',x+1,178,52);
   box('#1f142e',x+5,193,46,23);box('#794039',x+3,181,3,3)
 }
 for(let x of [18,82,288,357]){
  box('#1d1227',x-9,166,19,50);box('#452238',x-8,166,17,3);box('#af5b42',x-6,166,13);
  box('#714039',x-4,177,10,10);box('#27162f',x-3,178,8,8);box('#b66f45',x,180,2,3)
 }
 grad(0,184,384,32,['#06061c00','#06061cbb']);
 alpha(1-go(125.7,126.5)+go(137.8,139.4),()=>box(ink,0,0,W,H))
}
