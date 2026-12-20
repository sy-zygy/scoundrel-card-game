// Masonry is laid once, with a second pass of live flame and reflections.
let hall,ground;
const lamps=[[24,81,1],[116,80,.74],[268,80,.74],[360,81,1]];
function stone(x,y,k=1,layer=0){
  let a=0,b=0;
  for(let [u,v,s] of lamps){
    let m=s===1?1:.82;
    if(layer===1 && s<1)continue;
    let q=((x-u)/(24*m))**2+((y-v)/(34*m))**2;
    a+=m/(1+q)**1.8; b+=m/(1+q*.48)**1.45
  }
  let top=Math.exp(-((x-190)**2/6500+(y-39)**2/2700));
  let low=Math.exp(-((x-195)**2/12000+(y-118)**2/700));
  let f=layer?.36:1;
  return rgb(6+k*(12*f+14*top+9*low+155*a+29*b),6+k*(20*f+46*top+23*low+55*a+4*b),19+k*(35*f+60*top+33*low+19*a+25*b))
}
function brick(x,y,w,h,k=1,layer=0){
 const c=(l,dx=w*.5,dy=h*.5)=>stone(x+dx,y+dy,l*k,layer);
 box(c(.28),x,y,w,h);box(c(.70),x+1,y+1,w-1,h-1);
 box(c(1),x+1,y+1,w-2,h-2);
 box(c(1.36),x+2,y+1,w-4);box(c(.57),x+2,y+h-2,w-3);
 const side=(x<192)!==!!layer?1:w-2;
 box(c(1.18),x+side,y+2,1,h-4);
 for(let i=0;i<w*h/22;i++){
    let u=rand(2,w-4),v=rand(1,h-3);
    box(c(pick([.92,1.15,1.04,.81]),u,v),x+u,y+v,rand(1,min(5,w-u-1)),pick([1,1,2]))
 }
 if(rnd()<.44){let u=rand(2,w-3);box(c(.45),x+u,y+1,2);box(c(.77),x+u-1,y+2)}
 if(rnd()<.4)box(c(1.68),x+2,y+1,rand(2,w/2))
}
function arch(cx,cy,r,d,n,layer=0,level=1){
 for(let j=0;j<n;j++){
   let a=pi*(1+j/n),b=pi*(1+(j+1)/n),m=(a+b)/2;
   let x=cx+(r+d/2)*cos(m),y=cy+(r+d/2)*sin(m);
   let val=(.75+rnd()*.42)*level;
   let wedge=(color,i,o,cut=0)=>{
     let pts=[];
     for(let [q,e] of [[a+cut,i],[m,i],[b-cut,i],[b-cut,o],[m,o],[a+cut,o]])pts.push(cx+e*cos(q),cy+e*sin(q));
     poly(color,...pts)
   };
   let c=v=>stone(x,y,val*v,layer);
   wedge(c(.3),r,r+d);
   wedge(c(1.32),r+.5,r+d-.5,.6/r);
   wedge(c(1),r+2,r+d-1,1.1/r);
   wedge(c(.81),r+d*.69,r+d-1,1.8/r);
   for(let i=0;i<d*.6;i++){let q=m+(rnd()-.5)*(b-a)*.7,f=r+rand(2,d-2);box(c(.72+rnd()*.6),cx+f*cos(q),cy+f*sin(q),rand(1,3))}
 }
}
function bars(cx,cy,r,end,w=3){
 for(let i=-r+3;i<=r-2;i+=w+5){
  let y=round(cy-sqrt(r*r-i*i)),x=cx+i;
  box('#060920',x,y,w,end-y);box('#203254',x,y,1,end-y);box('#162540',x+1,y,1,end-y);
  if(w>=3){box('#3a5a75',x,cy-3,1,rand(3,11));poly('#090e24',x-1,end-2,x+w+1,end-2,x+1,end+6)}
 }
 for(let y=cy;y<end-3;y+=17){
   box('#090c20',cx-r,y,2*r,4);box('#284264',cx-r,y,2*r);
   for(let x=cx-r+3;x<cx+r;x+=w+5)box('#486384',x+1,y+1)
 }
}
function gate(cx,cy,r,h,open=false){
 let y=cy+h;
 oval('#07091c',cx,cy,r+1,r);box('#07091c',cx-r,cy,2*r,h);
 light(cx,cy+h,r*1.4,'#16689a',.54);
 if(r>30){
  for(let j=0;j<4;j++){
   box('#0b152e',cx-26-j*4,y-9+j*3,52+j*8,3);box('#274c70',cx-26-j*4,y-9+j*3,52+j*8)
  }
  if(!open){bars(cx,cy,r,cy+15,4);bars(cx,cy,r-10,y-8,2)}
 }else bars(cx,cy,r,y,2);
 arch(cx,cy,r,5,15,0,.7);arch(cx,cy,r+5,9,17);
 for(let s of [-1,1]){
  let x=cx+s*r-(s===-1?14:0);
  for(let j=0;j<h;j+=8)brick(x,cy+j,14,8,.85+rnd()*.26);
  brick(x-2,cy,18,5,1.15);brick(x-2,y-6,18,6,1.21)
 }
}
function banner(x,y,w,h){
 box(ink,x-3,y-3,w+6,3);box('#996050',x-2,y-3,w+4);
 for(let i=0;i<w;i++){
   let n=abs(i-w/2),a=h-n*.62+rand(-1,1);
   let c=pick(['#541f3c','#451b37','#5d1e39','#681f38']);
   box(c,x+i,y,1,a);box('#a35540',x+i,y+a-4,1,1)
 }
 box('#893746',x+1,y,1,h-7);box('#873440',x+w-2,y,1,h-7);
 let u=x+w/2,v=y+h/2-4;
 for(let j of [-1,1]){path('#d48b53',[u,v+6,u+4*j,v-1,u+4*j,v-4,u+2*j,v-1,u,v+1]);box('#ab6146',u+2*j,v-7)}
 box('#ecb865',u,v-6,1,6)
}
function makeHall(){
 seed=330;
 hall=on(surface(),()=>{
  box('#090921',0,0,W,H);
  for(let y=6;y<122;y+=7){
   for(let x=-rand(2,24);x<W;){
    let w=rand(14,25);brick(x,y,w,7,.62+rnd()*.42);x+=w
   }
  }
  // A recessed gallery, with steps and the stone lip just catching the sky.
  for(let s of [0,1])at(s?384:0,0,()=>{
   grad(30,20,125,36,['#050519','#0c1331','#152c50']);
   for(let i=0;i<4;i++){
    let y=29+i*7;
    for(let x=32;x<144;x+=24)brick(x,y,24,5,.55)
   }
   for(let x=29;x<148;x+=19)brick(x,55,19,6,.94);
   box('#0a0d24',30,61,119,2);
   gate(73,88,19,30);
   banner(95,34,14,33);
   banner(125,36,13,28)
  },s?-1:1);
  gate(192,86,40,34);
  for(let j=0;j<5;j++){
   let y=114+j*3;
   box('#0c142e',138-4*j,y,108+8*j,3);box('#24466a',138-4*j,y,108+8*j);
   for(let i=0;i<13;i++)box(pick(['#497599','#102442','#315277']),rand(140-4*j,232),y,rand(2,12))
  }
  light(190,45,118,'#1a6997',.32,68);
  for(let s of [-1,1]){
   at(s===1?0:384,0,()=>{
    // Nested arches and piers in the foreground.
    poly('#08091d',0,0,128,0,71,35,48,62,41,82,41,130,0,130);
    arch(144,94,98,12,25,1,1.26);
    arch(144,94,110,25,25,1,1.22);
    for(let j=0;j<8;j++){
      let y=57+j*10;brick(-6,y,24,10,.8+rnd()*.4,1);
      if(j>=3)brick(18,y,17,10,1,1)
    }
    for(let j=0;j<5;j++)brick(35,89+j*9,10,9,1.12,1);
    brick(-4,78,43,7,1.25,1);brick(-2,84,48,5,1.6,1);
    brick(-4,126,51,7,1.1,1);brick(-4,133,55,6,1.26,1);
    for(let i=0;i<7;i++)brick(-10,i*18+6,20,18,.52,1)
   },s)
  }
  // Overhead shaft. Dusted, with hard pixel edges at either side.
  for(let [x,w,c] of [[143,29,'#68b8eb18'],[147,8,'#bdefff10'],[159,1,'#d2faff13'],[167,9,'#a6dcff0d'],[202,34,'#59d2f90a']]){
    poly(c,x,20,x+w,20,x+w-62,125,x-68,125)
  }
  light(129,50,33,'#ffc479',.22,19);
  // Sleeves concealed behind the balcony rail.
  box('#110f2a',119,47,22,6);box('#2c263e',118,50,25,6);
  box('#49334a',118,54,25,3);box('#996053',119,54,23);
  for(let x of [118,139]){box('#18142f',x,45,4,12);box('#b67752',x,45,4)}
  light(185,93,112,'#116193',.3,70);
  light(68,81,61,'#205e9d',.25,49);
  light(312,81,61,'#205e9d',.25,49);
  for(let [x,y,s] of lamps){
   let w=round(4*s);
   box('#090a20',x-w,y+9,w*2+1,17);box('#13162a',x-w+1,y+10,w*2-1,15);
   box('#030718',x-2,y,5,22);box('#69333b',x-1,y,3,20);box('#fb9451',x-1,y+2,1,16);
   for(let v of [y+1,y+12,y+17]){
     box('#0a0d23',x-w,v,w*2+1,3);box('#88515b',x-w+1,v,w*2-1);box('#ef9361',x-2,v,2)
   }
   for(let j=0;j<3;j++){box('#27132a',x-w-2+j,y+j*2,(w+2-j)*2+1,2);box('#ff8650',x-w-1+j,y+j*2,(w+1-j)*2+1)}
   light(x,y-3,41*s,'#ff7435',.34,53*s);light(x,y-4,16*s,'#ff4520',.35)
  }
  grad(0,0,384,54,['#050619bd','#06091b00'])
 });
 ground=on(surface(),()=>{
  // Flagstones receding to the back gate.
  for(let y=119,j=0;y<216;j++){
   let h=3+j*1.48|0, w=23+j*6;
   for(let x=-rand(1,w);x<384;x+=w){
    let v=clamp((y-117)/64),dx=x+w/2;
    let a=clamp(1-abs(192-dx)/176),k=(.65+rnd()*.6)*(1-v*.76);
    let hot=pow(1-min(1,abs(150-abs(dx-192))/55),2);
    let col=r=>rgb(9+r*k*(19+60*hot),11+r*k*(24+39*a+6*hot),30+r*k*(29+49*a+8*hot));
    box('#08091d',x,y,w,h);box(col(.8),x+1,y,w-1,h-1);box(col(1),x+1,y,w-3,h-2);
    box(col(1.5),x+2,y,w-6);
    for(let i=0;i<9;i++)box(col(.6+rnd()*.85),x+rand(2,w-8),y+rand(0,h-2),rand(1,8));
   }y+=h
  }
  for(let s of [1,-1])at(s===1?0:384,0,()=>{
    ctx.drawImage(hall,0,111,47,28,0,111,47,28);
    for(let i=0;i<60;i++){
     let x=rand(1,128),y=rand(120,127)+max(0,50-x)*.3,d=rand(2,8);
     oval('#090d24',x,y,d,d/2|0);box(x<44?'#512b42':'#223250',x-d+1,y-2,d,2);box(x<44?'#b05a49':'#44678a',x-d+1,y-2,d-1)
    }
    for(let i=0;i<34;i++)box(pick(['#d76d4f99','#ef8d5960','#b9545266']),rand(13,63),rand(137,167),rand(1,9))
  },s);
  // Many small interlocking patches of amber sand over the blue floor.
  for(let y=124;y<=180;y++){
   let ry=(y-152)/28,rx=172*sqrt(1-ry*ry);
   for(let x=192-rx;x<=192+rx;){
    let u=x+rand(-3,3),dx=(u-192)/172,edge=dx*dx+ry*ry;
    let v=clamp(.92-edge*.65+rnd()*.17+.035*sin(x/7)+.026*sin(x/2+y)+.042*sin(y),0,1);
    if(edge<.99+rnd()*.09){
     let pal=['#352139','#4b2d41','#593341','#6e3b42','#814748','#975049','#a85c4b','#bb6a4d','#c57750','#d58654','#e1975b','#edac65','#f4b972'];
     box(pal[floor(v*12)],u,y,rand(3,10),1);
    }
    x+=rand(1,3)
   }
  }
  for(let i=0;i<1900;i++){
    let x=rand(21,363),y=rand(123,180);
    if(((x-192)/171)**2+((y-152)/28)**2<.94+rnd()*.13){
      box(pick(['#50253762','#6c292f58','#ffc66f80','#ffd87b50']),x,y,pick([1,1,1,2,2,3,5]))
    }
  }
  for(let i=0;i<74;i++){
   let x=rand(26,362),y=rand(127,177);
   if(abs(x-192)<105&&y<164)continue;
   let a=rand(1,3);
   box('#381e33',x-a,y,a*2+1);box('#74404a',x-a,y-1,a+1);box('#e08c5e',x-a+1,y-1)
  }
  for(let d of [1,-1])at(d===1?0:W,0,()=>{
    for(let j=0;j<17;j++){
     let x=rand(0,80),y=round(147+x*.4+rnd()*25);
     let w=rand(6,27);box('#07091c',x-w,y,w+3,7);box('#18182f',x-w+2,y-2,w-1,4);box('#3a2943',x-w+3,y-3,w-5);box('#764054',x-w+5,y-3,rand(2,5))
    }
    brick(-7,154,50,9,1.8,1);brick(42,158,31,7,2,1)
  },d);
  grad(0,158,384,46,['#07082100','#07081c60','#08081bf0']);
  grad(0,120,384,75,['#05061b9b','#0c0c2300','#05061b00','#05061b00','#05061b9b'],true)
 })
}
function fire(x,y,s,i){
 let n=frame+i*17;seed=n+2311;
 const q=sin(n*1.2)*1.6+sin(n*.6),z=rand(0,3);
 light(x,y-6,29*s+q,'#ff7728',.45+.10*sin(n),37*s);
 light(x,y-5,13*s+z,'#ff753d',.76);
 for(let j=0;j<3;j++){
   let h=round((17+z-j*5)*s),w=(5-j)*s;
   for(let k=0;k<h;k++){
    let l=round(w*(k<3?.6+k*.14:1-(k-3)/(h-3)));
    box(['#fa482f','#ffad36','#fff896'][j],x-l+sin(k*.6+n*.7)*k*.1+q*k/h,y-1-k,l*2+1)
   }
 }
 box('#fffde1',x-1,y-4,3,4);
 for(let j=0;j<6;j++){
  let k=(j*13+n)%29;
  box(k<16?'#ffd472':'#ff8542',x+4*sin(j+n*.2)+k*.16,y-5-k*s,1,k%3===0?2:1)
 }
 for(let j=0;j<4;j++){
   let u=rand(-14,14);
   box('#ffb06838',x+u,y+rand(-10,12),rand(1,5));
   box('#ff9c5b50',x+u,(s===1?139:120)+rand(0,7),rand(2,7))
 }
}
function tuft(x,y,bend=0){
 const spots=[[-3,-5,4],[-2,-2,6],[-1,0,7],[0,3,9],[2,6,5]];
 for(let pass of [0,1])for(let [base,tip,h] of spots) {
  let b=x+base,e=round(x+tip+6*bend),v=y-round(h*(1-bend*.82));
  let c=pass?(h>6?'#87ac49':'#4e773a'):ink;
  path(c,[b,y,round(mix(b,e,.28)),round(mix(y,v,.63)),e,v],pass?1:3);
  if(pass)box('#e2da6b',e,v,1,2)
 }
 box('#5d833b',x-3,y,7);box('#a4b648',x-1,y-2,2,2)
}
function backdrop(){
 ctx.drawImage(hall,0,0);ctx.drawImage(ground,0,0);
 lamps.forEach(([x,y,s],i)=>fire(x,y,s,i));
 if(t>=1.4&&t<2.7){
   poly('#ffe2a317',67,95,92,95,49,173,23,173);
   light(47,154,33,'#ffd178',.17,13)
 }
 tuft(45,158,go(1.70,1.8)-go(2.2,2.5));
 // The spectator above the arena.
 let spread=t>4.1&&t<11.23?round(abs(sin((t-4.45)*pi/.7))*4):3;
 if(t>3.7&&t<12.03)for(let d of [-1,1])at(130+(spread+1)*d,round(61-8*(go(3.7,4.25)-go(11.36,12.03))),()=>{
    poly('#130f23',0,2,0,-7,2,-9,4,-7,3,-2,6,2);box('#b97350',1,-7,2,5);box('#ffcd81',1,-8,1,4);box('#e69557',0,-5,1,3);box('#ffdb8c',0,-9,1,3);box('#ffcc7e',2,-9,1,4);box('#f7b362',3,-7,1,4);box('#bd6945',-1,-6,1,3);box('#ead29c',1,-2,3)
 },d);
 if(t>3.7&&t<12.03){box('#996053',119,54,23);box('#2c263e',119,55,23,2);box('#18142f',119,57,23,3)}
 seed=295;
 for(let i=0;i<87;i++){
   let x=rand(0,384),y=rand(25,137);
   box(x>82&&x<148?'#ffe7a68a':'#a2ceff63',x+6*sin(t*.43+i),26+((y+t*2+i*12)%101))
 }
}
