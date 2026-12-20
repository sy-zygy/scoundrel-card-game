// Screen-space feedback stays crisp through zooms, cuts and impact shakes.
// Offsets locate each head relative to the sprite origin at contact.
const headOffset={
 Minotaur:[-15,-65],Boar:[0,-34],Wyrm:[21,-30],'Ash King':[6,-76],
 'Witch Queen':[-6,-78],Specter:[-6,-72],Fiend:[-5,-44],Brute:[-10,-88],
 Viper:[25,-24],Cyclops:[-7,-93],Shade:[4,-75],Siren:[-9,-74],Spider:[-12,-20],
 Wasp:[0,-19],Banshee:[-7,-77],Hound:[-12,-36],Kobold:[-2,-42],Goblin:[5,-43],
 'Mad King':[-7,-76],'Ice Queen':[-4,-80],Giant:[-12,-104],Wight:[-6,-68],
 Leech:[-12,-12],Hydra:[5,-102],Knight:[-4,-75],Reaver:[9,-80]
};
function floatingText(str,x,y,col,size=3){
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)letters(str,x+i,y+j,ink,size,true);
 letters(str,x,y,col,size,true)
}
function enemyDamage(r,z,dx,dy){
 for(const c of r.actions){
  if(c.kind!=='hit')continue;
  const age=t-c.finish;
  if(age<0||age>=1.66)continue;
  const [x,y]=r.n===1?[193,145]:locationOf(r,c.name,c.finish);
  const [hx,hy]=headOffset[c.name],dir=(r.n===1||x>=gait(r,c.finish).x)?1:-1;
  const value='-'+cards[c.name].value;
  let rise=go(0,.68,age);
  let u=clamp((x+hx)*z+dx+dir*round(13*rise),31,W-31);
  // Use the gap between HUD groups in tight shots. For a head above
  // the image, offset outward to keep the face readable in profile.
  const top=(y+hy)*z+dy;
  let ceiling=u>145&&u<223?4:30;
  if(top<ceiling+23){
    u=clamp(u+dir*(z===2?51:34),29,W-29);
    ceiling=u>145&&u<223?4:30
  }
  let v=clamp(top-25,ceiling,127);
  v-=round(min(v-ceiling,32)*rise);
  // Bright gold separates monster HP from red player damage.
  alpha(1-go(1.17,1.66,age),()=>{
    light(u,v+10,35,'#ff7b27',.23*(1-rise),16);
    floatingText(value,u,v,age<.18?'#fffbe3':'#ffca59')
  })
 }
}

// The same cue drives the windup, speed strokes, edge light and sound.
function rushPose(r,a){
 const cue=r.charges.find(([start,end])=>t>=start-1.25&&t<=end+.33);
 if(!cue)return;
 const [start,end]=cue,wind=go(start-1.25,start-.14)*(1-go(start,start+.23));
 a.charge=go(start-1.25,start)*(1-go(end,end+.33));
 a.streaks=go(start-.14,start+.09)*(1-go(end-.04,end+.25));
 if(r.n===1)return;
 let k=1-go(end-.46,end);
 a.lean+=k*(.49*a.streaks-.23*wind);
 a.crouch+=k*(.44*wind+.17*a.streaks);
 if(a.blade&&!a.hand&&t<end){
   let tension=max(wind,a.streaks);
   a.hand=[11+tension*11,-20-tension*6,-4+tension*9,-18+tension*2];
   a.angle=mix(a.angle,-1.1+.05*sin(frame*1.5),wind)
 }
}
function speedLines(x,y,a){
 const speed=a.streaks;
 if(!speed)return;
 at(x,y,()=>{
  alpha(speed,()=>{
   light(-25,-21,53,'#f05321',.31,29);
   for(let i=0;i<19;i++){
     let u=(frame*19+i*37)%63,v=-3-(i*23)%53,len=10+(i*13)%41;
     let tip=8-u;
     line(i%3===0?'#ffedab':'#ee553a',tip,v,tip-len,v+((i%5)-2));
     box(i%2?gold:ivory,tip-5,v,6,i%4?1:2);
     box('#ff8645',tip-len-8,v,4)
   }
   for(let j=0;j<8;j++){
     let q=(frame*9+j*21)%49;
     box(j%2?'#ffae56':ivory,-q-9,-3-(q*j*.51)%17,3,2)
   }
  })
 },a.dir)
}
function bladeCharge(x,y,angle,name,power){
 if(!power)return;
 let reach=lengths[name||'Shiv'],bend={Scimitar:9,Sabre:5,Cutlass:4,Falchion:3}[name]||0;
 rotor(x,y,angle,()=>{
   light(reach*.58,-2,reach*.8,'#ff7e1a',power*.75,14);
   alpha(power,()=>{
     let edge=round((reach-5)*power)+5;
     path('#ffa932',[4,-2,edge*.64,-3,edge,-bend],3);
     path('#fff8c1',[4,-2,edge*.64,-3,edge,-bend]);
     for(let j=0;j<9;j++){
      let u=(j*.327+frame*.14)%1;
      let tx=mix(4,edge,u),ty=(j%2?1:-1)*(1-u)*10-bend*u*u;
      box(j%3?gold:ivory,tx,ty,j%2?2:1,1)
     }
     glint(edge,-bend,2+frame%3,'#ffec91')
   })
 })
}
function escapeCloud(r,foreground){
 const when=r.escape;
 if(!when||t<when||t>when+1.4)return;
 const origin=gait(r,when);
 seed=r.n*2431+(foreground?77:0);
 for(let i=0;i<(foreground?10:14);i++){
   let age=phase(when+rnd()*.17,when+.86+rnd()*.51);
   let theta=2*pi*i/13,spread=15+rnd()*31,radius=9+rnd()*10;
   if(age<=0||age>=1)continue;
   let k=1-(1-age)**3;
   let x=origin.x+round(cos(theta)*spread*k+age*14);
   let y=origin.y-16+round(sin(theta)*18*k-age*(foreground?26:41));
   let size=round(radius*(.55+.6*sin(pi*age))*(1-age**2));
   alpha((foreground?.9:.8)*(1-go(.4,1,age)),()=>{
     oval('#242342',x,y,size+1,size);
     oval('#64648c',x,y-1,size,max(1,size-2));
     oval('#9eabc9',x-2,y-3,round(size*.77),round(size*.6));
     box('#e2e7ef',x-size*.5,y-size*.83,size*.6,2);
     box('#bbc0e1',x+size+4,y-6,3,2)
   })
 }
}
function escapeLabel(r){
 if(!r.escape)return;
 let age=t-r.escape;
 if(age<0||age>1.91)return;
 let y=round(44-8*go(0,.32,age));
 alpha(1-go(1.55,1.91,age),()=>{
   light(192,y+7,84,'#5a5edf',.38,19);
   for(let s of [-1,1]){
     line('#abacc8',192+s*51,y+6,192+s*69,y+6);
     glint(192+s*52,y+6,2,gold)
   }
   floatingText('You flee',192,y,lemon,2)
 })
}
