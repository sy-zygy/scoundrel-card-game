// All state is sampled, including the sub-frame at which a boot lands.
// This lets a seek into the middle of an exchange reconstruct the same pose.
function windowed(a,b,c,d){return go(a,b)*(1-go(c,d))}
function gait(r,time=t){
 let dir=1;
 for(let [u,d] of r.turns)if(time>=u)dir=d;
 let [x,y]=r.origin,lead=1,step=0,swapped=false;
 let legs=[[-9,-1,0,0],[9,-1,0,0]];
 for(let [a,b,tx,ty] of r.moves){
  if(time<a)break;
  // Shorten the stride on steep stairs. Keep in sync with footfalls().
  let count=max(1,round(abs(tx-x)/21),round(abs(ty-y)/11));
  if(time>=b){
   if(count%2){swapped=!swapped;legs.reverse()}
   x=tx;y=ty;continue
  }
  let u=phase(a,b,time)*count,j=floor(u),p=u-j;
  lead=Math.sign(tx-x)*dir;
  const X=round(mix(x,tx,u/count)),Y=round(mix(y,ty,u/count));
  const foot=i=>{
   let s=clamp((i+.5)/count);
   if(count>1&&i===0)return [round((x-X)*dir+9*lead),y-Y-1];
   if(count>1&&i===count-1)return [round((tx-X)*dir-9*lead),ty-Y-1];
   let end=i===-1?-9:i===count?9:0;
   return [(round(mix(x,tx,s))-X)*dir+end*lead,round(mix(y,ty,s))-Y-1]
  };
  let [sx,sy]=foot(j),[ax,ay]=foot(j-1),[bx,by]=foot(j+1),rise=round(sin(p*pi)*6);
  legs=[[round(mix(ax,bx,ease(p))),round(mix(ay,by,p))-rise,rise,round(2*sin(2*pi*p))],[sx,sy,0,0]];
  if(((lead<0)!==!!(j%2))!==swapped)legs.reverse();
  step=clamp((abs(tx-x)/(b-a))/63,.32,1);x=X;y=Y;break
 }
 let [near,far]=legs.map(([x,y,rise,pitch])=>({x,y,rise,pitch}));
 return {x,y,dir,run:step,feet:{near,far}}
}
const lowStrike=['Hound','Leech','Spider','Cyclops','Boar'];
const highStrike=['Fiend','Wasp','Giant','Wyrm','Banshee','Knight'];
function performancePose(r,s,speech){
 const n=r.n,m=gait(r);
 let a={...m,dungeon:true,coatless:n>15||n===15&&t>=9,weapon:s.weapon,limit:s.limit,blade:s.weapon!=='Unarmed',
  angle:-.48+.05*sin(frame*.32),wound:s.hp<11?2:1,nod:0,lean:m.run*.36,crouch:0,look:0,
  speaking:speech?.[2]==='Scoundrel',bolt:n===15&&t>=49.8||n===16&&t<16.9,
  sting:n===12&&t>=15.4&&t<19.3,broken:n===17&&t>=30||n===18||n===19&&t<32.4,
  bloody:n===20,open:n===20&&t>17&&t<69,roll:0,fall:0};
 const lift=height=>{a.y-=round(height)};
 function swing(hit,name,fist=false){
   let u=t-hit;if(u<-.86||u>1.1)return;
   let low=lowStrike.includes(name),high=highStrike.includes(name),v=low?13:high?-12:0;
   let k=keys([-.86,0,-.35,-.32,0,1,.19,1,.43,.83,1.1,0],u);
   let raise=windowed(hit-.88,hit-.37,hit-.34,hit);
   a.hand=[round(11+16*k-14*raise),round(-21+(v-6)*k-24*raise),round(-3+14*k-5*raise),round(-16-8*k-10*raise)];
   a.angle=keys([-.86,-.5,-.35,-2.48,-.12,-1.4,0,low?.24:high?-.35:-.09,.18,low?.24:high?-.35:-.09,.54,.75,1.1,-.48],u);
   a.lean=k*.92;a.crouch=low?clamp(k*.78):.17*raise;
   if(fist){a.hand[1]=round(-22+v-15*k);a.far=[14,-33]}
 }
 for(let c of r.actions){
  if(c.kind==='hit'||c.kind==='miss'){
   if(!['Viper','Goblin','Spider'].includes(c.name))swing(c.finish,c.name,c.bare);
   if(c.delta<0&&c.at!==c.finish){
    let recoil=windowed(c.at-.26,c.at,c.at+.18,c.at+.92);
    a.lean-=recoil*.79;a.crouch+=.46*recoil;a.blink=recoil>.6
   }
  }
  if(c.kind==='equip'&&t>=c.at-1.1&&t<c.at+1.4){
    let up=['Dirk','Rapier','Greatsword'].includes(c.name),q=windowed(c.at-1.1,c.at-.19,c.at+.07,c.at+.69);
    a.lean=q*.79;a.crouch=up?0:q;a.reach=q;
    a.hand=[11+q*16,-20+(up?-19:13)*q,-3+q*8,-18+q*6];a.angle=-.4-windowed(c.at,c.at+.67,c.at+.9,c.at+1.4)
  }
  if(c.kind==='drink'&&t>=c.at-1.75&&t<c.at+.62){
   let q=windowed(c.at-1.75,c.at-1.45,c.at-1.28,c.at-.95);
   a.crouch=q*.85;a.lean=q*.65;a.drink=windowed(c.at-1.33,c.at-.82,c.at+.06,c.at+.56);
   a.holding=t>=c.at-1.34;a.flask=c.name;a.full=t<c.at-.04;a.look=a.drink;a.blink=a.drink>.88;a.angle=.4;
   if(n===19)a.x+=round(sin(frame*2)*1.5)
  }
 }
 if(n===2){
   if(t>=21.8&&t<25.4)a.blade=false;
   a.roll=2*pi*windowed(23.4,24.9,25.4,25.5);if(t>=25.4)a.roll=0;
   lift(19*windowed(23.4,24,24.8,25.3));
   if(t>27&&t<34){a.look=1;a.angle=-1.37;a.hand=[13,-44,2,-28]}
   swing(36.3,'Wyrm');swing(38,'Wyrm');
   lift(17*windowed(39.8,40.8,44.7,45.7));if(t>46.9)a.roll=pi*4*go(46.9,49.5)
 }
 if(n===3){
  if(t>=51.3&&t<66.3)a.frozen=true;
  const flinch=windowed(6.54,7.17,7.85,8.84);
  if(flinch){a.lean=-.64*flinch;a.angle+=.68*flinch;a.look=flinch;a.blink=flinch>.85}
  a.crouch+=.76*windowed(9,10,11,12);
  if(t>25.9&&t<34.6){a.angle=-.19;a.lean=.72;a.crouch=.5}
  if(t>51.3&&t<54.8||t>56.5&&t<66.3){a.touch=1;a.crouch=.72;a.nod=1;a.blink=true}
  swing(76.1,'Specter');swing(77.2,'Specter')
 }
 if(n===4){
  lift(27*windowed(15.2,16.2,16.55,17.4));
  if(t>=22.6&&t<25.1)a.blade=false
 }
 if(n===5){
  if(t>30.7&&t<33.4)a.crouch=windowed(30.7,31.6,32.5,33.4);
  lift(30*windowed(30.7,32.2,32.45,33.4));if(t>33.4&&t<34.6)a.crouch=1-go(33.6,34.6);
  if(t>41.8&&t<43.9)a.blade=false;
  if(t>44.8)a.angle=2.71
 }
 if(n===6){
  if(t>8&&t<30){
    const guard=windowed(8,9.5,16.6,18.3),tremble=go(17,21);
    a.angle=-.5-guard*.88-tremble+sin(frame*2)*.06;
    a.hand=[12+guard*9+8*tremble,-24-guard*10-12*tremble+sin(frame)*2,2,-19];
    a.lean-=.35*windowed(15.25,15.65,16.25,17.4)
  }
  if(t>=32.5){
   a.x=round(mix(410,-38,phase(32.5,35.95)));
   a.y=chuteHeight(a.x)-3;a.crouch=1;a.hand=[-8,0,1,-9];a.angle=.26;a.lean=.29
  }
 }
 if(n===7){if(t>=35.3&&t<42.4)a.blade=false;a.crouch+=.99*windowed(37.6,38.5,41,41.7);a.lean+=.61*windowed(37.6,38.5,41,41.7)}
 if(n===8&&t>12&&t<15.5){a.nod=1;a.angle=-.9}
 if(n===9){
  a.look=windowed(13,14,17,18);if(t>39)a.touch=1;
  // Plant the rear foot and keep the dagger behind the hip throughout the pin.
  const pin=windowed(35.3,36.35,37.95,38.8);
  if(pin){
   const lift=windowed(35.75,36.5,36.65,36.92),press=windowed(36.62,36.96,37.67,38.52);
   a.x-=round(6*press);
   a.feet.far={x:-7-round(6*press),y:-1,rise:0,pitch:0};
   a.feet.near={x:round(mix(a.feet.near.x,a.x-208,pin)),y:round(-1-24*lift-3*press),rise:round(7*lift),pitch:round(-2*lift)};
   a.lean=.48*press-.22*lift;a.nod=pin;a.crouch=.58*press;
   a.hand=[round(11-29*pin),round(-20-4*lift+5*press),round(-3-9*pin),-17];
   a.angle=mix(-.46,-3.32,pin);
   a.far=[16+5*pin,-25-9*lift+3*press]
  }
 }
 if(n===10){
  if(t<4.7){
    const setDown=go(3.8,4.7);
    a.far=[22+5*setDown,-20-20*setDown];a.carry='Nectar';
    a.hand=[6,-16,-4,-19];a.angle=.55
  }
  if(t>22.2&&t<23.9)a.blade=false;
  if(t>31.8&&t<37.6){a.holding=true;a.flask='Cordial';a.full=true}
  if(t>43){a.nod=1;a.y+=round(96*go(43.2,46.1))}
 }
 if(n===11)a.y+=round(164*go(21.4,22.9)-42*(1-go(.7,4)));
 if(n===12){
  if(t>=29.8&&t<36.7)a.blade=false;
  if(t>=11&&t<14.55){a.angle=-1.4;a.hand=[18,-36,4,-26];a.look=1}
 }
 if(n===13&&t>=16&&t<17.6){a.nod=round(sin(frame*1.5));a.look=-1}
 if(n===14&&t>=28.7&&t<32.3){a.angle=.35;a.crouch=.4}
 if(n===15){
  if(t>=15.7&&t<28.5)a.blade=false;
  if(t>14.5&&t<16.6){swing(15.7,'Goblin');if(t>=15.7)a.hand=[22,-35,11,-28]}
  if(t>50.7){a.touch=.9;a.crouch=.42}
 }
 if(n===16){
  a.ice=round(8*windowed(25.3,29.5,32,33.5));if(t>=26&&t<31){a.angle=-.86;a.hand=[18,-30,2,-18]}
  a.grip=giantGrip(r);
  if(t>=49.8&&t<=59.5){
    const {x,y,lift}=a.grip;
    a.x=x+1;a.y=y+22;
    if(t<58.7){
     a.crouch=.22+.27*windowed(49.8,50.1,50.35,51.1);
     a.angle=-.3+.48*lift+.035*sin(4*t);
     a.hand=[19,-30,3,-28];a.look=1-lift
    }
  }
  if(t>59.5){
    const drop=phase(59.6,60.7);
    a.x-=16+round(15*drop);lift(46*(1-drop*drop));
    a.crouch+=.66*windowed(60.5,60.8,61,61.6)
  }
  const air=windowed(50.7,54.9,60.3,60.7);
  if(air){
    a.air=air;
    a.feet.far.x=round(mix(a.feet.far.x,4+3*sin(t*4),air));
    a.feet.far.y+=round(air*(3+2*cos(t*4)));
    a.feet.near.x=round(mix(a.feet.near.x,-7+2*cos(t*3),air));
    a.feet.near.y+=round(air*(2-2*sin(t*3)));
    a.feet.near.pitch=round(air*3)
  }
  a.y+=round(100*go(63.2,65.3))
 }
 if(n===17){
  if(t>=22&&t<23.8){a.feet.far.y=-10;a.feet.far.rise=7}
  if(t>27&&t<32)a.angle=.22;
  a.crouch+=.25*windowed(0,1,31,34)
 }
 if(n===18)a.reach=windowed(13.8,14.6,15.1,15.6);
 if(n===19){
  if(t>=30&&t<32.4)a.blade=false;
  a.brace=windowed(38.66,39.12,41.28,41.68);
  if(t>37.6&&t<40.7){
    const recoil=windowed(39.1,39.4,39.65,40.34);
    a.lean-=.48*recoil;a.blink=recoil>.6;
    a.x+=round(3*recoil);
    const guard=windowed(37.6,38.4,40.1,40.7);
    a.hand=[11+guard*2,-20+guard*2,-3,-18];a.angle+=.68*guard
  }
 }
 if(n===20){
  if(t>=87.2&&t<=87.6){a.angle=-.53;a.hand=[21,-32,12,-22]}
  if(t>23&&t<32.6){let k=windowed(23,26,29,32.6);a.lean=k*.68;a.crouch=k*(.6+.16*sin(frame*1.8));a.nod=k;a.angle=.28}
  a.touch=windowed(68,69,71.3,72.2);
  if(t>88.5){a.hand=[11,-35,-2,-20];a.far=[18,-32];a.lean=.48;swing(90.6,'Reaver',true);swing(91.5,'Hound',true);swing(96.6,'Reaver',true)}
  if(t>97.6){a.lean=1;a.crouch=.44;a.nod=1;a.hand=[9,-12,-1,-20];a.blink=true}
  if(t>=88.6&&t<96.6)a.x-=round(windowed(89,90,92,93)*2);
  if(t>93.4&&t<96.2){a.nod=1;a.touch=.85;a.crouch=.5}
  if(t>=96.1&&t<97.5){let u=windowed(96.1,96.6,96.95,97.5);a.hand=[18,-25-25*u,-1+15*u,-10-18*u]}
  a.fall=go(100.6,101.4)
 }
 rushPose(r,a);
 return a
}
function drawLead(a,shadowOnly=false){
 const {x,y,fall,roll}=a;
 if(fall===1){if(!shadowOnly)fallenHero();return}
 if(shadowOnly){
   let mask=on(buffer('shadowFig',W,H),()=>{
     hero(x,y,a);ctx.globalCompositeOperation='source-in';box('#020419',0,0,W,H)
   });
   ctx.save();ctx.globalAlpha=.68;
   if(activeRoom===20)ctx.transform(1,0,-.8,-.52,y*.8,y*1.52);
   else ctx.translate(12,-31);
   ctx.drawImage(mask,0,0);ctx.restore();return
 }
 if(roll)rotor(x,y-23,roll,()=>hero(0,23,a));
 else if(fall)rotor(x,y+fall*5,fall*1.55,()=>hero(0,0,a));
 else hero(x,y,a)
}
// Departure and arrival are sampled independently, so chapter jumps and
// reverse seeks never need to replay the preceding encounter.
function pursuitPose(r,name,time=t){
 const track=r.pursuits?.find(p=>p.name===name&&time>=p.moves[0][0]&&
    (!p.arrival||time<p.moves.at(-1)[1]));
 if(!track)return null;
 const {moves,arrival}=track,pose=gait(track,time);
 const end=moves.at(-1)[1],turn=track.turns[1]?.[0];
 const brake=turn?1-go(0,.31,abs(time-turn)):0;
 const drive=arrival?1-go(end*.4,end,time):go(moves[0][0],moves[0][0]+.22,time)*(1-.75*brake);
 return {...pose,track,drive,brake,arrival}
}
function pursuitDust(pose,name){
 const {track,dir,x,y,drive}=pose;
 const grit=[steel,'#b39caf','#cabbbb','#897c96'];
 if(name==='Hydra'||name==='Boar'){
   // A low wake of grit follows the coils and the hooves.
   for(let i=0;i<10;i++){
     let u=((frame*3+i*7)%19)/19;
     alpha(drive*(1-u),()=>box(grit[i%4],x-dir*(14+u*42),y-(i%4)*3*sin(pi*u),2,1))
   }
 }else for(let [when,u] of track.steps){
   if(t>=when&&t<when+.38)burst(u,gait(track,when).y,when-.03,.39,7,14,grit,11,.75)
 }
 if(track.turns.length>1){
   const [,,px,py]=track.moves[0];
   burst(px,py,track.turns[1][0]-.12,.48,16,22,grit,14,.66)
 }
}
function locationOf(r,name,time=t,pursuit=pursuitPose(r,name,time)){
 if(pursuit)return [pursuit.x,pursuit.y,0];
 return sampledLocation(r,name,time,round(time*10),(a,b)=>go(a,b,time),seq=>keys(seq,time),
   (a,b,c,d)=>go(a,b,time)*(1-go(c,d,time)))
}
function sampledLocation(r,name,t,frame,go,keys,windowed){
 let n=r.n,[x,y]=r.spots[name],a=0;
 switch(name){
  case 'Boar':x-=11*go(17,21.3);break;
  case 'Wyrm':y+=18*go(27,34);break;
  case 'Specter':x=keys([0,218,7,178,14,216,68,216,72,198,76,212]);y-=6*(1-go(67,71,t));break;
  case 'Fiend':y=keys([0,66,11,66,15.8,106,16.6,100,18.5,137,18.8,134,19,137]);x+=5*sin(min(t,18.5)*3);break;
  case 'Viper':y=keys([0,70,21.7,70,23.8,128,30.8,128,32.3,103,33.4,146]);x-=9*go(31,33);break;
  case 'Hound':if(n===14)y-=18*windowed(21.6,22.6,22.8,23.6);else x-=6*windowed(14.4,15.55,16.15,17.65);break;
  case 'Siren':y=keys([0,149,2,147,5.4,121,28,123,29,134,31.6,134,32.6,171]);break;
  case 'Spider':x=keys([0,56,14,55,17,76,25,76,33,205]);y=keys([0,70,13,72,17,104,22,126,27,144]);break;
  case 'Leech':x-=n===11?24*windowed(9,14,19,20):8*go(13,20);break;
  case 'Wasp':if(t>17)return [163,139,0];x=keys([0,191,6,187,8,210,12,147,15.4,138,17,163])+4*sin(t*6);y=keys([0,73,8,60,12,75,15.4,98,17,140])+3*sin(frame);break;
  case 'Shade':x+=19*go(7,12);break;
  case 'Goblin':if(n===15)x+=30*windowed(2,5.6,8.7,10.3);break;
  case 'Mad King':if(n===7)x+=5*sin(t*2);if(n===8)x+=11*go(7,10);break;
  case 'Reaver':if(n===20)x=keys([0,54,55,54,62,92,83,92,87,117,93,133]);break;
  case 'Hydra':if(n===19)x+=22*windowed(1,4,9,15);break;
  case 'Remedy':x+=round(4*sin(t*2));break;
  case 'Brew':if(n===17){y=keys([0,53,1,150,1.5,132,2,149,2.3,145,2.6,148]);a=1.47*go(.2,2.4)}if(n===16)y+=98*go(63.6,65.4);break;
  case 'Nectar':
   if(n===10){
    x=keys([4.7,gait(r,4.7).x+27,6.9,197,41,197,42.4,218,44.5,319]);
    y=keys([4.7,114,41,114,42.4,133,44.5,133,46.1,219])
   }
   if(n===11){let m=gait(r);x=m.x+13+69*go(21.1,22.9);y=m.y-16-42*(1-go(.7,4))+36*go(21.6,22.9)}
   if(n===9){x-=29*go(11,12.3);if(t>=41.4){x=gait(r).x+11;y=134}}
   break;
  case 'Cordial':if(t>=37.6){x=311;y+=57*go(37.6,38.6);a=(t-37.6)*5}break;
  case 'Tonic':x-=8*go(11,12);break;
 }
 return [round(x),round(y),a]
}
function item(r,name,a){
 let n=r.n,[x,y,angle]=locationOf(r,name),c=cards[name],equip=c.suit==='♦';
 let act=r.actions.find(c=>c.name===name);
 if(act&&t>=act.at-(act.kind==='drink'?1.34:0))return;
 if(n===10&&name==='Cordial'&&t>=31.8&&(t<37.6||t>38.6)||n===11&&t>=23)return;
 if(name===a.carry)return;
 if(name==='Remedy')path(caramel,[x-5,y-19,x-5,y-25,x+5,y-25,x+5,y-19,x-5,y-19],2);
 let hot=isHot(r,name),cx=x,cy=y;
 if(!['Remedy','Dirk','Rapier'].includes(name))cast(x,y+1,15,3);
 light(x,y-8,hot?25:14,'#ffb235',hot?.46:.26);
 if(equip){
   let l=lengths[name];cx=x-round(l*.37);cy=y-5;
   let orient=-.03;
   if(name==='Rapier'){orient=-1.3;cx=x;cy=y+2}
   if(name==='Cutlass'){orient=-.51;cx=x-21;cy=y-5}
   if(name==='Dirk'){orient=-2.92;cx=x+4;cy=y-6}
   drawBlade(cx,cy,orient,name)
 }else{vessel(name,x,y,angle);cy=y-11}
 if(name==='Nectar'&&n===16&&t<9.8){
  poly('#65ccf744',x-16,y,x-12,y-23,x+7,y-27,x+17,y-3);path(ice,[x-13,y-2,x-12,y-16,x-5,y-21,x+7,y-23,x+15,y])
 }
 if((frame+name.length*7)%29<4||hot)glint(cx-3,cy-3,hot?3:2)
}
function adversary(r,name,grip){
 const pace=pursuitPose(r,name);
 let n=r.n,[x,y]=locationOf(r,name,t,pace),c=r.actions.find(z=>z.kind==='hit'&&z.name===name),finish=c?.finish??999;
 let fallAt=({Fiend:18,Brute:23.1,Wasp:16,'Mad King':53.5,Goblin:19.2,Knight:51.3,Reaver:99.8,Hydra:43.1,Giant:60.1})[name]??finish+.18;
 if(!c)fallAt=999;
 if(n===20&&name==='Knight'&&t>=52){fallenKnight();return}
 if(n===20&&name==='Reaver'&&t>=100.5){fallenReaver();return}
 let dead=t>=finish,hit=c?windowed(c.at-1.12,c.at,c.at+.18,c.at+.89):0,fade=1-go(fallAt+1.12,fallAt+2.34);
 if(name==='Fiend')fade=1-go(23,24.25);
 let prone=['Goblin','Wasp','Reaver','Knight'].includes(name);
 if(!fade&&!prone)return;
 if(pace)pursuitDust(pace,name);
 if(name==='Boar'){
   if(pace){
     at(x,y,()=>boar(0,0,.53*windowed(.3,.55,.68,.89),1,pace.drive),1,1-.33*(1-go(0,1.35)));
     return
   }
   let u=go(21.6,22.43);
   alpha(fade,()=>rotor(x+10*u,y+6*u,u*1.37,()=>boar(0,0,hit)));
   charged(x,y-13,20,gold);return
 }
 if(name==='Wyrm'){alpha(1-go(45,47),()=>wyrm(x,y));charged(x,y-10,39.5,gold);return}
 if(name==='Spider'){
   if(t<25)line('#9fd0e08a',x,22,x,y-12);
   const flat=go(finish-.1,finish+.1);
   alpha(fade,()=>at(x,y,()=>{
     ctx.scale(1+.19*flat,1-.84*flat);
     sprite(0,0,68,38,34,30,()=>vermin(name,n,hit))
   }));
   return
 }
 const flip=pace?-pace.dir:(n===3&&name==='Ash King'||n===7&&name==='Shade'||n===8&&name==='Mad King'||name==='Goblin'&&n===15||name==='Hydra'&&n>=18||name==='Reaver'&&[13,20].includes(n))?-1:1;
 const ghost=['Shade','Specter','Banshee','Ice Queen'].includes(name);
 let q=go(fallAt,fallAt+.72),fall=ghost?0:q;
 if(name==='Siren')fall=0;
 let rot=-1.46;
 if(flip===1)rot=1.46;
 if(name==='Fiend')rot=pi*(1-go(12,16))+q*1.5;
 if(name==='Wasp')rot=pi;
 if(!['Wasp','Spider'].includes(name)||dead)cast(x,y,25,4);
 // Still on the last beat, before the body settles.
 let savedFrame=frame;
 if(dead&&t>fallAt+.74)frame=round(10*(fallAt+.74));
 alpha((prone?1:fade)*(ghost?.87:1),()=>{
  if(name==='Fiend')fiendTail(x,y+fall*4,rot);
  rotor(x,y+(fall*4),name==='Fiend'?rot:rot*fall,()=>{
    // The Hydra folds its outer heads in to clear the arch.
    const squeeze=name==='Hydra'&&pace?(pace.arrival?1-go(0,1.1):
        n===17?go(339,432,x):1-go(-49,56,x)):0;
    if(squeeze)ctx.scale(1-.37*squeeze,1-.14*squeeze);
    if(pace?.arrival&&name!=='Hydra'){
      const scale=.76+.24*go(0,pace.track.moves[0][1]);
      ctx.scale(scale,scale)
    }
    // Allow the single strand to stretch all the way back to the wall shadow.
    const extra=name==='Witch Queen'&&t>=10.5&&t<13.5?96:0;
    sprite(0,0,222+extra,166,126+extra,142,()=>opponent(name,n,hit,dead,pace,grip),flip)
  })
 });
 frame=savedFrame;
 if(ghost&&dead)burst(x,y-32,finish-.04,2.3,75,65,[ice,sky,ivory,steel],30,-.2);
 if(isHot(r,name))charged(x,y-31,c?.at-1.5||0,gold)
}
function magic(r,a){
 let n=r.n,{x,y,dir}=a;
 for(let c of r.actions){
   let u=t-c.at,tx=x+6*dir,ty=y-26;
   if(c.kind==='drink'){
    if(u>=0&&u<1.6)light(tx,ty,39,'#1bff93',.48*(1-u/1.6));
    burst(tx,ty,c.at-.02,1.64,38,32,healCol,14,-.97);charged(tx,ty,c.at,'#afff61')
   }
   if(c.kind==='equip'){charged(x+15*dir,y-26,c.at,gold);burst(x+12*dir,y-23,c.at-.05,.85,26,29,sand,16)}
   if(c.kind!=='hit'&&c.kind!=='miss')continue;
   let [ex,ey]=locationOf(r,c.name),low=lowStrike.includes(c.name),high=highStrike.includes(c.name);
   let fx=ex-dir*11,fy=ey-(low?10:high?45:30);
   if(c.name==='Wyrm'||c.name==='Wasp')fy=ey-5;
   if(c.name==='Reaver'&&t>90){fx=147;fy=89}
   if(c.name==='Giant')fy=72;
   if(c.name==='Spider'){
    burst(ex,ey-1,c.finish-.01,.78,24,22,['#d79956','#fce2ae','#88503a'],17,-.62);
    continue
   }
   if(c.delta<0){burst(tx,ty,c.at-.06,.75,19,26,blood,12);charged(tx,ty,c.at,'#fc4432')}
   else burst(fx,fy,c.at-.05,.81,24,26,[ivory,ice,gold],19);
   if(c.kind==='miss'){charged(146,105,c.at,ivory);continue}
   let v=t-c.finish;
   if(v>=-.2&&v<.5&&c.name!=='Goblin'&&!c.bare){
     alpha(1-phase(.07,.5,v),()=>at(fx,fy,()=>{
       let q=phase(-.21,.3,v);
       let z=round(50*q-25);
       poly('#b7f1ff',-22,z-15,9,z,18,z+13,4,z+5);
       line(ivory,-22,z-15,9,z,2);line(ivory,9,z,22,z+14);
       glint(0,0,4)
     },dir))
   }
   burst(fx,fy,c.finish-.02,.94,27,36,['Ice Queen','Knight','Specter','Shade'].includes(c.name)?[ice,frost,steel]:blood,19);
   if(c.name!=='Reaver')burst(ex,ey,c.finish+.46,1.05,38,43,sand,26,.76)
 }
 for(let [time,u] of r.steps)burst(u,y,time-.02,.35,5,12,n===16?[ice,frost]:sand,6)
}
function actionRoom(r,s,lineCue){
 const n=r.n,a=performancePose(r,s,lineCue);
 if(n===6&&t>=32.5){chute(a);return}
 if(n===20&&t>=125.7){spectator();return}
 setRoom(n);
 if([2,3,4,6,16,20].includes(n)){
  let lead=(n===3&&t<26||n===16&&t<25)?.2:0;
  drawLead({...a,...(lead?gait(r,t+lead):{})},true)
 }
 staging(r,a,false);
 const names=[...r.names];
 if(n===3){
   // He phases through the wood as he comes onto the landing for combat.
   const cross=go(67,69.3);
   if(cross<1)alpha(1-cross,()=>adversary(r,'Specter'));
   if(t<12)spectralReach(r,a,false);
   landingRail();
   if(t<12)spectralReach(r,a,true);
   if(cross)alpha(cross,()=>adversary(r,'Specter'));
   names.splice(names.indexOf('Specter'),1)
 }
 // Pass in front of the lance as he steps down off the bridge.
 if(n===18&&t>=17.7)names.push(...names.splice(names.indexOf('Reaver'),1));
 // Once the Nectar is on the bar it shares the far plane with the other bottles.
 const foregroundNectar=names.includes('Nectar')&&n!==10;
 // In the ankle shot the muzzle must pass in front of the forward boot.
 const nearHound=n===6;
 for(let name of names)if(cards[name].fx.startsWith('Hit')&&name!=='Viper'&&!(nearHound&&name==='Hound'))adversary(r,name,a.grip);
 for(let name of names)if(!cards[name].fx.startsWith('Hit')&&!(name==='Nectar'&&foregroundNectar))item(r,name,a);
 if(names.includes('Viper'))adversary(r,'Viper');
 const bite=bitingNeck(n)?hydraBite(r,a):null;
 speedLines(a.x,a.y,a);
 escapeCloud(r,false);
 if(n===11&&t>=21.4){
   // The lip of the trapdoor occludes the descending hood and weapon.
   ctx.save();ctx.beginPath();ctx.rect(0,0,W,154);ctx.clip();
   if(t<22.9)drawLead(a);
   ctx.restore()
 }else drawLead(a);
 if(nearHound)adversary(r,'Hound');
 if(bite)bitingHead(bite);
 if(a.grip?.front)at(a.grip.x,a.grip.y,()=>giantFingers(a.grip));
 escapeCloud(r,true);
 if(foregroundNectar)item(r,'Nectar',a);
 staging(r,a,true);
 magic(r,a);reflections(n);
 if(n===20&&t>=124.3)alpha(go(124.3,125.7),()=>box(ink,0,0,W,H))
}
function render(time){
 let r=roomAt(time),n=activeRoom=r.n;
 if(n===1)return renderArena(time);
 frame=floor((time-r.start)*10+.00001);t=frame/10;
 let s=board(r),speech=currentLine(time);
 on(scene,()=>actionRoom(r,s,speech));
 let cut=r.cuts.find(([u,v])=>t>=u&&t<v);
 // Stay wide for the run, then cut in on the contact.
 const biteCloseup=n===19&&t>=38.7&&t<40.2;
 if(cut&&!biteCloseup&&r.charges.some(([start,end])=>t>=start-1.3&&t<end-.28))cut=null;
 // Tall enemies need the wide shot once their head leaves the close-up.
 if(cut&&r.actions.some(c=>c.kind==='hit'&&t>=c.finish-.6&&t<c.finish+1.75&&
      ['Cyclops','Hydra','Banshee','Mad King','Fiend'].includes(c.name)))cut=null;
 // Let the wide show the lift. Follow the last few steps of the arm
 // into the close-up so the caption clears the fingers.
 if(n===16&&cut&&t>=51.8&&t<56.6)cut=t<53.1?null:[51.8,56.6,285,round(73+11*(1-go(53.1,54.9)))];
 let z=cut?2:1;
 let shock=0,flash='';
 for(let c of r.actions){
   if(c.kind!=='hit'&&c.kind!=='miss')continue;
   for(let when of new Set([c.at,c.finish])){
    let i=round((t-when)*10);
    shock+=[3,-2,1,-1][i]||0;
    if(i===0)flash=c.delta<0&&when===c.at?'#f531293b':'#fff7bf31'
   }
 }
 let dx=round(192-(cut?.[2]??192)*z+shock),dy=round(108-(cut?.[3]??108)*z-abs(shock));
 box(ink,0,0,W,H);ctx.drawImage(scene,dx,dy,W*z,H*z);
 if(flash)box(flash,0,0,W,H);
 if(z>1){
   grad(0,0,W,H,['#07081d87','#07081d00','#07081d00','#07081d00','#07081d87'],true);
   grad(0,137,W,75,['#08091d00','#08091dd2'])
 }
 for(let c of r.actions){
   let u=t-c.at;if(u<0||u>1.86||c.delta===null&&c.kind!=='miss')continue;
   let p=gait(r,c.at),x=clamp(p.x*z+dx-p.dir*round(35*go(0,.6,u)),29,355),y=clamp((p.y-31)*z+dy-11-round(55*go(0,.73,u)),31,131);
   let label=c.kind==='miss'?'Blade fails':(c.delta>0?'+':'')+c.delta;
   let fg=c.delta<0?'#ff5351':c.delta>0?'#54ff96':'#e3eeff',size=c.kind==='miss'?2:3;
   if(c.kind==='miss'){x=clamp(x+36,70,314);y-=24}
   alpha(1-go(1.47,1.86,u),()=>{
    floatingText(label,x,y,fg,size)
   })
 }
 if(n!==6||t<32.5)alpha(n===20?1-go(105,107):n===6?1-go(32.1,32.5):1,()=>dungeonHUD(r,s));
 enemyDamage(r,z,dx,dy);
 escapeLabel(r);
 if(showCaptions&&speech)narration(speech[3],speech[2]);
 if(n===20)endCard();
 else{
   const fade=r.pursuits?.some(p=>!p.arrival) ? .22 : .42;
   alpha(go(r.length-fade,r.length),()=>box('#040513',0,0,W,H))
 }
}


// Individually timed business and callbacks between turns.
function staging(r,a,front){
 let n=r.n,{x,y}=a;
 const dust=[ice,frost,sky,'#6377ac'];
 function discarded(blade,when,x,y,end,angle,cracked=false){
  if(t<when)return;
  let u=phase(when,when+.72);
  drawBlade(mix(x,end,u),mix(y,150,u)-16*sin(u*pi),angle+pi*2*u,blade,cracked,board(r,when-.01).limit);
  burst(end,149,when+.68,.54,11,18,sand,10)
 }
 function halo(cx,cy,when,color='#9ce6ff'){
   let u=phase(when,when+1.28);if(!u||u===1)return;
   alpha(1-u,()=>{let v=round(6+u*42);for(let i=0;i<45;i++)box(color,cx+v*cos(i*.14),cy+v*sin(i*.14),2,2)})
 }
 function flit(cx,cy,start,end,sx,sy,still=false){
   let u=phase(start,end);
   if(u<1)moth(cx+u*(sx-cx)+6*sin(23*u),cy+u*(sy-cy)+5*sin(18*u),still)
 }
 if(!front){
  if(n===2&&t>22&&t<23.9)shiv(136,134,-2.9,board(r).limit);
  if(n===3){
   if(t>=37){
    let u=go(37,59.9),z=phase(37,38.3);
    crown(59+u*160,49+z*97-abs(sin(u*pi*9))*11,false,u*9*pi)
   }
   if(t>35&&t<40)burst(48,124,35,5,160,47,[steel,'#936981','#60536a','#c39778'],55,-.22);
   for(let when of [20,21,22,66.3,67.3])halo(x,y-31,when,'#ff4e3a')
  }
  if(n===4)discarded('Scimitar',22.6,181,115,203,.1);
  if(n===5){
   burst(216,140,.81,1.27,26,37,dust,24);
   discarded('Cutlass',41.9,259,110,254,3.15);
   if(t>44.8){line(brt,265,152,x-30,155);glint(x-28,153,2)}
  }
  if(n===7){
    burst(84,145,.1,5.4,135,129,['#ee8055','#ac4b34','#be6144'],66,-.1);
    if(t>22.6){
     let u=phase(22.6,23.9),ty=23+u*u*108;
     box(ink,159,ty,106,15);box('#575c80',161,ty+1,102,11);box(pale,160,ty+1,104,2);path(iron,[199,ty+1,208,ty+6,201,ty+9,209,ty+13],2)
    }
    burst(210,142,23.8,1.3,80,73,[steel,pale,iron,brass],49);
    discarded('Greatsword',35.3,139,113,151,pi)
  }
  if(n===9){
    let u=phase(.1,8);
    if(u<1)rotor(211+192*u,149+sin(frame*.46),-.17,()=>{
     oval(leather,0,0,9,6);oval(tan,9,0,7,6);line(brass,4,0,30,0,3);line(brt,2,-2,28,-2);
     let v=round(6*sin(t*5));line(lemon,14,-11+v,11,12+v);line(tan,16,-11+v,13,12+v)
    });
    if(t>38)line(red,234,144,234+74*go(38,41),147)
  }
  if(n===10)discarded('Dagger',22.1,191,109,184,pi);
  if(n===11){
   if(t>21.6)lumber(83,153,60,4);
   for(let i=0;i<6;i++)halo(215+i*20,141,22.7+i*.21,'#da6752');
   halo(289,84,26,'#ffe8a4')
  }
  if(n===12&&t>=29.8){
   let u=phase(29.8,31.3);drawBlade(134+213*u,116-38*u-14*sin(u*pi),pi*4*u,'Dirk',false,board(r,29.8).limit);
   charged(366,78,31.3,gold)
  }
  if(n===14&&t>=29.7){
   let u=phase(29.7,34.2);oval(pale,331+u*49,115+u*50-abs(sin(12*u))*22,3,3);
   if(t>33)vessel('Brew',372,170);burst(373,152,34.1,1,13,17,sand,12)
  }
  if(n===15&&t>=54.4){
    let u=phase(54.4,58.8);crown(304+74*u,63+86*go(54.4,55)-abs(sin(22*u))*9,false,15*u);
    for(let i=0;i<24;i++)if(t>55.3+i*.11)path(ice,[212+i*8,151,217+i*8,144-i%3*3,222+i*8,151])
  }
  if(n===16){
   let u=go(.1,2.8);crown(34+126*u,145-7*abs(sin(18*u)),false,pi*6*u);
   if(t>16.8){let q=go(16.8,17.7);bolt(142,126+16*q,.44-q*.49);charged(160,142,17.7,gold)}
   if(t>32.1){let q=go(32.1,35);crown(216-56*q,64+78*q-17*sin(pi*q),true,4*pi*q)}
   for(let j of [5,7,38.8])halo(282,69,j,ivory);
   for(let j of [20.5,21.7])halo(x,110,j,fireRed);
   if(t>63){
    let gap=go(63,64.5);
    oval(ink,213,139,round(157*gap),round(20*gap));
    for(let s of [-1,1])path(ice,[213,129,213+s*round(80*gap),118,213+s*round(93*gap),128,213+s*round(157*gap),138],2)
   }
  }
  if(n===17){
   if(t<4)alpha(1-go(1.2,4),()=>{fist(32,132,bronze);plate(9,137,29,18,bronze)});
   burst(129,148,.08,2.6,99,138,dust,73);
   if(t>2&&t<32.8)box('#dfa24f',136,149,round(23*go(2,28)),2)
  }
  if(n===18&&t<1.65){let u=phase(.4,1.2);oval(pale,169+19*u,142+55*u*u,2,2)}
  if(n===19){
   discarded('Sabre',30.5,223,117,204,pi,true);
   if(t>=23.6&&t<29){let u=phase(23.6,26);vessel('Remedy',233-20*u,132+9*u,u*pi*2.5,false)}
   if(t>=42.2){
    let u=phase(42.2,51.6);
    cask(74+u*244,65+78*go(42.2,44.1)+55*u*u-11*abs(sin(u*22)),true,pi*9*u)
   }
  }
  if(n===20){
   discarded('Falchion',88.6,156,123,150,.06);
   drawBlade(263,149,.07,'Sabre',true,'spent')
  }
  return
 }
 if(r.names.includes('Sabre')){
  let [u,v]=r.spots.Sabre;
  let start={3:83,4:50,5:50,6:5,14:1.2,15:28.55}[n];
  flit(u-12,v-10,start,start+2.7,u-48,27,n===3&&t>63&&t<66.4);
  if(n===14)charged(106,140,1.18,gold)
 }
 if(n===2){
  for(let when of [36.3,38,44.9]){burst(181,94,when-.04,.82,26,37,dust,11);charged(182,99,when,frost)}
  if(t>39.1&&t<45){
    let u=go(39.1,40.5)*(1-go(44.4,45));
    for(let j=0;j<6;j++)plate(x-24+j*10,122-j*2+(1-u)*60,10,10,hell)
  }
 }
 if(n===3){
   if(t>=51.3&&t<66.3)box('#0e133e31',0,0,W,H);
   for(let when of [76.1,77.2])burst(219,113,when-.04,.98,41,41,dust,10,-.3)
 }
 if(n===4){
  if(t>32&&t<35.4){let u=phase(32,35.4);rotor(290+u*88,142+15*u-12*abs(sin(u*13)),15*u,()=>potion(0,0,false,0))}
 }
 if(n===5&&t>31.6&&t<33.5){
   let dy=round(go(32,33.4)*9);box(red,234,127+dy,2,4);box(red,238,127+dy,2,4)
 }
 if(n===7&&t>=38.4&&t<=39.3)bolt(285-310*phase(38.4,39.3),100);
 if(n===8&&t>=23.65)burst(117,145,23.65,.95,43,56,dust,35);
 if(n===9){
  if(t>29&&t<31.65){path(red,[x+9,119,x+19,124,x+28,121],3);box(cherry,x+18,124,2,5)}
  burst(258,128,32.03,1.11,37,44,dust,37)
 }
 if(n===10){burst(312,140,41.43,.96,45,41,dust,37);if(t>37.6&&t<41.5)oval(ink,314,150,26,8)}
 if(n===12){
  if(t>16.8)path(ink,[160,138,163,128,168,125+sin(frame)*3],2);
  for(let when of [7,7.31,24,24.31])halo(310,80,when,lemon)
 }
 if(n===14&&t>19.45&&t<23.3)box(red,x+2,y-41,1,7);
 if(n===15){
  if(t>8.8){
   let u=go(8.8,10.45),v=go(19.2,19.9);
   at(105-u*33-18*v,142+7*v,()=>cape(0,0),-1)
  }
  if(t>15.7){
   let u=phase(15.7,18.6),v=go(19.2,19.92);
   let angle=(1-u)*pi*5+pi-1.47*v+.12*sin(frame*1.8)*(1-go(19.9,22.5));
   drawBlade(119-17*u-71*v,110-32*sin(u*pi)+1*u-8*v,angle,'Rapier',false,board(r,min(t,28)).limit)
  }
  if(t>49.37&&t<49.8)bolt(290-30*phase(49.37,49.8),103+18*phase(49.37,49.8))
 }
 if(n===16){
  burst(157,145,9.75,1.05,46,38,dust,36);burst(220,90,32.06,1.88,100,80,dust,38);
  burst(245,142,60.67,.58,16,23,dust,16);
  burst(213,132,63.51,2.03,161,161,dust,69)
 }
 if(n===17&&t>34.7&&t<41){
  for(let i=0;i<5;i++){let u=(t*1.1+i/5)%1;alpha(.44*(1-u),()=>oval(frost,x+16+21*u,y-40-u*8,round(2+5*u),3))}
 }
 if(n===18)for(let when of [7.8,8.1])halo(214,86,when,gold);
 if(n===19){
   if(t>1.35&&t<4.7){
    for(let j=0;j<3;j++){
     let u=phase(1.35+.91*j,2.84+.91*j);
     if(u>0&&u<1)at(396-430*u,0,()=>{
      box(ink,-9,0,21,177);box('#252035',-8,0,7,174);box('#4f405a',-8,0,2,172);box(ink,-15,162,34,13)
     })
    }
   }
   for(let when of [35,35.3])halo(202,105,when,lemon)
 }
 if(n===20){
  if(t>19&&t<26)box(red,x+7,118,2,7+sin(t*4)*3);
  if(t>60&&t<67){let q=go(60,67);line(gold,110+19*q,67,118+13*q,72);charged(123,68,63,gold)}
  if(t>90&&t<97)for(let when of [90.6,91.5,96.6]){
   let h=when===91.5?121:90;burst(145,h,when-.05,.7,14,24,blood,12);charged(145,h,when,lemon)
  }
  burst(117,143,100.4,1.3,58,63,sand,37);burst(165,148,101.35,1.58,58,57,sand,38);

  if(t>=118){
   let u=go(118.6,121),v=go(121,122.2),w=phase(122.2,125.2);
   let mx=mix(mix(263,163,u),193,v)+sin(t*3)*(1-w)*6,my=138+13*u-27*v-96*w;
   if(w<1)moth(mx,my+sin(t*6)*2,t<118.5)
  }
 }
}
