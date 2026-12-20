// Room 1. Every pose and effect can be evaluated at an arbitrary playback time.
const scene=surface(),captions=[
 [1.82,5.09,'You slip through the iron gate beneath the old arena.'],
 [5.17,8.47,'Somewhere overhead, a lone spectator starts to clap.'],
 [8.98,11.26,'The Minotaur gives a little bow.'],
 [11.57,13.24,'The clapping stops.'],
 [16.84,19.52,'You catch the Minotaur halfway up from his bow.'],
 [19.61,21.25,'One horn tears across your ribs'],
 [21.25,23.29,'as you drive the blade under his jaw.'],
 [23.36,24.46,'He drops.'],
 [24.7,27.33,'Somewhere overhead, a low whistle.'],
 [31.17,33.82,'The gash across your ribs knits shut.']
];
let showCaptions=true;
function caption(time){
 if(time>=39)return currentLine(time)?.[3]||'';
 return captions.find(c=>time>=c[0]&&time<c[1])?.[2]||''
}
function burst(x,y,when,life,n,dist,palette,up=0,gravity=1){
 let u=phase(when,when+life);
 if(!u||u===1)return;
 seed=round(when*1000);alpha(1-u**3,()=>{
   for(let i=0;i<n;i++){
     let a=rnd()*2*pi,dx=cos(a)*rnd()*dist,dy=sin(a)*rnd()*dist*.7-up*(.3+.8*rnd());
     let r=pick([1,1,1,2,2,3]),c=pick(palette);
     box(c,x+dx*u,y+dy*u+gravity*dist*u*u,r,max(1,r-1))
   }
 })
}
const sand=['#da854a','#ffcc76','#e2985b','#ffdf99','#b46745'],blood=['#ff4b34','#dc2527','#a31b32','#ff7054'],healCol=['#c0ff73','#6bffac','#40d5a5','#fff8b4'];
function charged(x,y,time,color){
 if(t<time||t>time+.75)return;
 let m=phase(time,time+.75);
 light(x,y,16+8*m,color,.6*(1-m));
 if(t<time+.45)glint(x,y,1+round(3*sin(m*pi)),color)
}
// Each move records the boot, lift and contact times, ground position,
// clearance, sound level and pan. The mixer reads the same cue sheet.
function facing(time){
 return (time>=26.9&&time<28.35)||time>=34.5?-1:1
}
function exitSize(time){
 const k=go(35.6,38.05,time);
 return [round(96-43*k),round(72-32*k)]
}
const stepsByFoot={near:[],far:[]};
for(const cue of Object.values(footwork).flat())stepsByFoot[cue[0]].push(cue);

const sandCues=[
 [10.25,164,146],[15.6,119,153],[34.6,223,131],
 ...[footwork.entry[0],footwork.entry[2],footwork.charge[2],footwork.recoil[1],
     footwork.crossing[1],footwork.crossing[4],footwork.crossing[6],footwork.stumble[1]]
   .map(([, ,land,x,y])=>[land,x,y])
];
function footAt(which,time){
 // The first cut looks back to the Scoundrel crossing the sill.
 const near=which==='near';
 if(time<1.4)return {x:near?58:76,y:155,rise:0,pitch:0};
 let x=near?6:24,y=near?158:156;
 for(const [,lift,land,nx,ny,height] of stepsByFoot[which]){
   if(time<=lift)break;
   if(time>=land){x=nx;y=ny;continue}
   const u=phase(lift,land,time),p=ease(u);
   // Lift the heel first, bring the boot past the support foot, then set
   // the heel down ahead of the body. Swing reverses for a backward step.
   const rise=round(height*sin(pi*u));
   const pitch=round(2.5*sin(2*pi*u)*Math.sign(nx-x)*facing(time));
   return {x:round(mix(x,nx,p)),y:round(mix(y,ny,p))-rise,rise,pitch}
 }
 return {x,y,rise:0,pitch:0}
}
function stance(x,y,dir){
 // Convert the fixed floor contacts to local offsets, including the
 // changing size of the sprite as he recedes through the gate.
 const [w,h]=exitSize(t),scaleX=w/96,scaleY=h/72;
 const local=which=>{
   const boot=footAt(which,t);
   return {...boot,x:dir*round((boot.x-x)/scaleX),y:round((boot.y-y)/scaleY)-1}
 };
 return {near:local('near'),far:local('far')}
}
function movement(){
 // Screen-space footwork. The blade arm uses its own anticipation, hold and recovery.
 let x=keys([0,67,1.35,67,1.4,15,1.8,33,2.3,51,2.8,64,3.2,76,9.9,76,10.5,81,11.1,79,12.45,81,14,81,
  14.4,83,14.8,90,15.42,98,15.64,98,16.2,97,17.8,98,18.5,107,19.1,109,19.7,105,19.9,122,20.1,138,20.45,138,
  21.25,132,21.68,144,22.16,144,22.64,126,23.63,114,24.33,107,24.65,111,
  24.9,121,26.7,247,27.3,266,27.7,278,28.04,281,28.37,288,29.02,307,29.22,307,29.7,292,31,288,
  34.26,288,34.8,292,35.15,294,35.55,299,36.2,305,36.64,307,37.42,310,37.9,312,38.24,312,38.5,312]);
 let y=keys([0,155,1.4,155,1.8,160,2.2,158,2.6,154,3.3,151,13.5,151,15.4,154,18.4,153,19.6,151,19.9,147,20.1,152,23.7,153,26.9,156,29,154,34.8,154,35,152,35.5,148,35.9,141,36.4,133,36.9,125,37.4,120,37.85,121,38.4,127]);
 let run=keys([0,0,1.3,0,1.5,1,2.5,1,3.55,0,14,0,14.6,.85,15.55,0,17.8,0,18.2,.65,18.6,0,19.6,0,19.9,1,20.1,0,22.3,0,22.9,.7,24.4,.25,24.8,.7,25.4,1,26.5,1,27.2,.38,27.8,.68,28.2,.2,28.8,.7,29.03,0,34.1,0,34.9,.52,37.6,.54,38,.3]);
 let lean=keys([0,0,1.3,0,2.4,.7,3.58,0,4.64,0,5.12,-.28,7.1,-.22,7.48,.24,8.1,0,10.45,0,10.91,.15,11.11,-.55,12.1,-.42,13.1,.06,
   14.5,.2,15.5,.7,15.89,-.27,16.53,0,18.4,.36,19.54,.55,19.94,1,20.13,.32,20.67,-.28,21.75,.64,22.3,.44,
   22.8,-.45,23.7,.18,24.3,.57,24.6,.41,25.3,.98,26.6,.7,27.1,-.59,27.68,.27,28.1,-.35,28.53,.43,29.07,.59,29.7,0,30.1,-.14,31.33,0,32.48,.2,34.24,.27,34.67,-.24,35.15,0,37,.12]);
 let crouch=keys([0,0,3,0,3.26,.12,3.6,0,7.2,0,7.55,.15,8,0,10.96,0,11.16,.54,12,.43,13.5,.08,
   14.54,0,15.45,.98,15.69,.83,16.06,0,17.9,0,18.5,.24,19.3,.53,19.63,.72,19.9,0,20.15,.21,20.86,.47,
   21.66,0,22.2,0,22.87,.41,23.5,.25,24.3,.56,24.88,.09,26.48,.14,27.2,.48,27.53,.2,27.86,.39,28.65,.14,
   29.03,.66,29.6,0,31.04,.19,31.62,0,33.66,.15,34.42,.16,34.7,.4,35.25,.09,37.8,0,38.26,.33]);
 // Continuous travel between landings avoids an ease-in on every stride.
 if(t>=1.4&&t<3.2)x=keys([1.4,15,1.8,33,2.3,51,2.8,64,3.2,76],t,true);
 if(t>=24.9&&t<26.7)x=keys([24.9,121,25.2,141,26.4,229,26.7,247],t,true);
 let a={run,lean,crouch,look:go(4.62,5.13)-go(7.19,7.39)+go(29.65,30.05)-go(30.52,30.92),
   nod:go(7.21,7.58)-go(7.6,8.04)+go(12.8,13.3)-go(15.52,16.04)+go(32.05,32.64)-go(34.21,34.65),
   dir:facing(t),
   blade:t>=events.shiv,limit:t>=events.hit?'max 8':'fresh',wound:t<events.hit?0:t<events.heal?2:1,
   touch:go(22.55,23.09)-go(24.62,24.92)+go(26.84,27.15)-go(28.32,28.56)+go(32,32.6)-go(34.32,34.5),
   holding:t>=events.bottle&&t<31.24,drink:go(29.53,30.1)-go(30.58,31.12),
   angle:keys([15.6,pi/2,15.91,.26,16.26,-1.23,16.8,-.78,18.4,-.46,19.5,-.19,19.92,-.27,20.1,-.52,20.85,-.43,21.68,-1.28,22.1,-1.3,22.64,-.58,23.4,.24,24.8,.3,25.5,-.61,26.9,.1,28,.72,29,.76,31.15,.52,31.75,.78,34.29,1.1,34.7,-.82,37,-.62,38.5,.14]),
   blink:t>=20.1&&t<20.65||t>30&&t<30.59};
 function hand(points){
   a.hand=[0,1,2,3].map(index=>round(keys(points.flatMap(([time,...p])=>[time,p[index]]))))
 }
 if(t>=14.6&&t<16.7)hand([[14.6,-1,-15,-6,-20],[15.56,21,-18,5,-13],[15.65,21,-18,5,-13],[15.87,24,-28,5,-21],[16.24,13,-30,-1,-20],[16.7,11,-20,-3,-19]]);
 if(t>=18.6&&t<22.9)hand([[18.6,12,-18,1,-18],[19.51,-9,-12,-14,-19],[19.8,0,-16,-6,-19],[20.13,18,-21,2,-18],[20.76,14,-19,0,-14],[21.2,15,-20,2,-16],[21.68,20,-32,5,-21],[22.12,20,-32,5,-21],[22.58,8,-20,-5,-16],[22.89,6,-17,-6,-14]]);
 if(t>28.52&&t<29.1)a.far=[19,-19];
 if(t>32.52&&t<33.96)a.far=[18,-19];
 x=round(x);y=round(y);
 a.feet=stance(x,y,a.dir);
 rushPose(production.rooms[0],a);
 return {x,y,a}
}
function fallPose(x,y){
 cast(x,y,46,6);
 sprite(x,y,145,50,72,42,()=>{
   for(let j=0;j<2;j++){
     let u=32+j*10;
     line(aub,7,-15+j*6,u,-8+j*4,10);line(fur,9,-19+j*7,u,-10+j*5,5);box(iron,u-2,-10+j*4,9,10);box('#706580',u+1,-10+j*4,5)
   }
   oval(aub,4,-15,25,14);oval(fur,5,-16,21,11);oval(chest,2,-20,15,7);
   line(aub,5,-22,18,-8,6);line(brass,5,-24,18,-10);
   at(-16,-15,()=>bullHead(1));at(9,-11,()=>{ctx.rotate(-pi*.5);bullArm(0,0,0,true)})
 })
}
// The far arch is open for both travellers. Its ironwork retracts
// behind the stone, never across either silhouette.
function arenaGate(time){
 const lift=round(52*go(34.5,35.85,time));
 oval('#080a20',311,88,19,19);box('#080a20',292,88,38,31);
 light(311,111,26,'#07436c',.58);
 for(let j=0;j<5;j++){
   let x=296-j*2,y=107+j*4;
   box('#090d28',x,y,31+j*4,4);box('#275073',x,y,31+j*4);box('#5689a0',x+2,y,8+j)
 }
 // Match the mirrored gate built into the arena backdrop.
 for(let i=-16;i<=17;i+=7){
   const x=309-i,y=round(88-sqrt(19*19-i*i)),h=118-lift-y;
   if(h<=0)continue;
   box('#162540',x,y,2,h);box('#203254',x+1,y,1,h);box('#537396',x,y+h-1,2)
 }
 for(let y of [88-lift,105-lift]){
   if(y<70)continue;
   let half=round(sqrt(361-(88-min(88,y))**2));
   box('#090c20',311-half,y,2*half,4);box('#345579',311-half,y,2*half,2);
   for(let j=-14;j<=14;j+=7)if(abs(j)<half)box('#7d99af',310+j,y)
 }
}
function arenaBoar(time){
 // Gather speed across the sand, then follow the same steps into depth.
 const x=keys([34.6,221,35.3,238,36.6,258,37.6,287,38.3,310,38.9,312],time,true);
 const y=keys([34.6,135,36.5,141,37.4,134,38.3,118,38.9,104],time,true);
 const size=1-.49*go(37.1,38.35,time)-.21*go(38.35,38.95,time);
 return {x:round(x),y:round(y),size}
}
function action(){
 const {x,y,a}=movement();
 let bx=keys([0,192,9.02,192,9.66,181,10.34,165,11.1,152,11.66,149,12.82,184,14.1,190,18.8,190,19.67,198,20.1,193,20.65,193,21.26,192,21.65,193,22,193,22.74,204,23.3,206]);
 let bow=keys([0,0,8.88,0,9.32,.12,10.18,.66,11.04,1,13.11,.94,15.24,.88,17.61,.74,19.38,.51,20.1,.6,20.85,.53,21.72,.52,22.4,.2,23.08,.92]);
 let hurt=go(21.61,21.75)-go(23,23.2), fall=go(22.84,23.27);
 let pig=keys([0,288,12.21,288,12.57,285,13,288,24.92,288,25.4,282,26.22,244,26.62,213,29,211,33.4,209,34.28,225,34.6,221]);
 let snort=go(12.1,12.34)-go(12.38,12.8)+go(34.14,34.43)-go(34.6,34.96);
 if(t>=34.5)arenaGate(t);
 if(t<34.6)boar(round(pig),132+round(go(29,34)*3+sin(t*18)*(go(25.1,25.6)-go(26.65,26.72))*2),snort,t<26.37?1:-1);
 let strikingHead;
 if(t<23.3){
   const head=minotaur(round(bx),145,bow,hurt,fall);
   if(t>=19.7&&t<20.7)strikingHead=head;
   else head()
 }
 else if(t<25.54)alpha(1-go(24.22,25.54),()=>fallPose(207,146));
 if(t<events.shiv){
   cast(119,154,10,2);shiv(119,136,pi/2);
   for(let s of [.83,3.3,13.17,14.5])charged(118,146,s,'#fff9ba')
 }
 trough(328,156,t<events.bottle);
 charged(329,137,28.3,'#fffca8');
 if(t>=35.56){
   const [w,h]=exitSize(t);
   // Recede several pixels per step. Resample the complete pose on integer pixels.
   let c=on(buffer("exit",96,72),()=>hero(46,62,a));
   const depth=go(37.1,38.1);
   alpha(1-go(37.3,38.1),()=>ctx.drawImage(c,x-round(46*w/96),y-round(62*h/72)-round(14*depth),w,h))
 }else{speedLines(x,y,a);hero(x,y,a)}
 if(strikingHead)strikingHead();
 // Knocked sand and the line of the rising knife.
 for(let [when,u,v] of sandCues)
   if(when<3)burst(u+5,v,when-.035,.32,5,9,sand,7,.7);
   else burst(u,v,when-.04,.47,14,18,sand,15,.85);
 if(t>17.67&&t<18.46)charged(164,104,17.72,'#ffe4a0');
 if(t>=20.1&&t<20.31){light(142,127,23,'#ff5121',.84);glint(142,127,6)}
 if(t>=21.3&&t<22.11){
   let p=phase(21.3,21.7),z=round(137-34*p);
   alpha(1-go(21.74,22.11),()=>{
    poly('#d7f9ff',152,136,166,127,168,z,172,z+3,170,128,164,135);
    path('#fffbea',[151,138,163,133,170,126,170,z]);
    if(t>=21.64)glint(166,108,5)
   })
 }
 burst(141,126,20.03,.66,22,32,blood,17,.9);burst(167,108,21.62,.74,28,36,blood,17,.89);
 burst(198,144,23.23,.68,64,66,sand,32,.76);
 burst(203,139,24.02,1.62,51,51,['#b68664','#ffc557','#ff7b48','#e3ac60'],34,-.23);
 if(t>=30.1&&t<31.15)burst(300,119,30.13,.88,12,13,['#ff958a','#fff39f'],4,2);
 if(t>=31.24&&t<31.85){let u=phase(31.24,31.85);potion(305+u*22,139-23*sin(u*pi)+u*16,true,0)}
 burst(327,150,31.8,.65,11,17,['#91ddff','#f9e6d1'],17);
 if(t>=30.65&&t<32.36)light(x+5,y-24,37,'#2cfe8b',.54*(1-phase(30.65,32.36)));
 burst(x+2,y-18,30.56,1.59,39,33,healCol,18,-.83);
 if(t>=30.73&&t<31.62)glint(x+6,y-25,round(2+sin(t*12)),'#b5ff87');
 if(t>=32.55&&t<33.84){
   line(ink,x+3,y-27,x+9,y-24,3);box(skin,x+4,y-27,1,3);box(skin,x+7,y-26,1,3)
 }
 if(t>=34.6){
   const {x,y,size}=arenaBoar(t);
   for(let j=0;j<7;j++){
     let when=34.87+j*.5,hoof=arenaBoar(when);
     burst(hoof.x-12,hoof.y,when,.39,8,14,j<5?sand:[ice,steel],10,.73)
   }
   alpha(1-go(38.48,38.96),()=>at(x,y,()=>boar(0,0,snort+.47*windowed(36.1,36.3,36.5,36.8),-1,go(34.6,34.9)),1,size))
 }
}
function camera(){
 if(t>=1.4&&t<2.7)return [4,58,152];
 if(t>=5.3&&t<6.89)return [4,130,49];
 if(t>=6.89&&t<8.54)return [3,77,108];
 if(t>=10.4&&t<12.08)return [2,118,126];
 if(t>=14.5&&t<16.64)return [2,115,127];
 if(t>=19.2&&t<22.48)return [2,162,111];
 if(t>=27.59&&t<34.33)return [2,288,123];
 if(t>=35.56)return [2,round(283+28*go(36,38.4)),round(112-17*go(36.7,38.6))];
 return [1,192,113]
}
function renderArena(time){
 frame=floor(time*10+.00001);t=frame/10;
 on(scene,()=>{backdrop();action()});
 let [z,cx,cy]=camera();
 let shake=[20.1,21.7,23.3].map(n=>[3,-2,1,-1][round((t-n)*10)]||0).reduce((a,b)=>a+b);
 let dx=round(192-cx*z+shake),dy=round(108-cy*z-abs(shake));
 box(ink,0,0,W,H);ctx.drawImage(scene,dx,dy,W*z,H*z);
 if(t===20.1||t===21.7)box(t===20.1?'#ff482534':'#fff9c534',0,0,384,216);
 if(z>1){
   grad(0,0,384,216,['#06061d71','#06061d00','#06061d00','#06061d00','#06061d71'],true);
   grad(0,135,384,70,['#08091d00','#08091dc4'])
 }
 for(let [n,x,y,str,c] of [[20.1,139,127,'-7','#ff5351'],[30.65,291,126,'+6','#54ff96']]){
   let s=t-n;
   if(s>=0&&s<1.9)alpha(1-phase(1.45,1.9,s),()=>{
     let a=round(x*z+dx),b=round(y*z+dy)-round(62*go(0,.82,s))-12;
     // Keep the damage number just left of the horn tip at contact.
     if(n<30){a-=26+round(27*go(.05,.82,s));b-=5}
     if(n>30)a+=round(25*go(.02,.6,s));
     for(let ox=-2;ox<=2;ox++)for(let oy=-2;oy<=2;oy++)letters(str,a+ox,b+oy,ink,3,true);
     letters(str,a,b,c,3,true)
   })
 }
 enemyDamage(production.rooms[0],z,dx,dy);
 hud();
 const text=caption(time);
 if(text&&showCaptions)narration(text);
 alpha(go(38.72,39,time),()=>box('#040513',0,0,W,H))
}
