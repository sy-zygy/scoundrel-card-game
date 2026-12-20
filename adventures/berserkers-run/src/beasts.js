import {group,v,loft,box,strand,bake,tint,PI,TAU,sin,cos,along,ring,oval,s,mix,rr} from './forms.js'
import {iron,white,ink,gold,wood,brown,ice,steel,sculpt} from './props.js'
import {contact} from './render.js'
function muzzle(p,c,snake){
 let root=group(p),a=group(root),jaw=group(root,0,-.037,.025);
 oval(a,c,0,.065,0,.288,.213,.311);
 oval(a,tint(c,1.18),0,.032,.288,.232,.11,.266);
 oval(a,ink,0,.047,.478,.151,.072,.084);
 oval(jaw,0x6d252c,0,0,.234,.218,.063,.264);
 oval(jaw,c,0,-.042,.219,.231,.081,.25);
 for(let j of [-1,1]){
  oval(a,0xe45620,.197*j,.132,.217,.066,.063,.056);
  oval(a,white,.201*j,.142,.245,.04,.037,.041);oval(a,ink,.206*j,.133,.285,.014,.03,.009);
  strand(a,tint(c,.72),[[j*.104,.148,.277,.031],[j*.25,.228,.146,.068],[j*.279,.217,.007,.044]]);
  strand(a,snake?gold:c,[[j*.152,.182,-.121,.109],[j*.252,.326,-.279,.059],[j*.312,.423,-.454,.003]]);
  for(let i=0;i<5;i++){
   let z=.194+i*.064,x=j*(.178-i*.012);
   strand(a,white,[[x,-.004,z,.036],[x,i===4?-.198:-.104,z-.023,.001]],5);
   strand(jaw,white,[[x,.003,z,.024],[x,.073,z+.013,.001]],5)
  }
 }
 bake(a);bake(jaw);
 return {root,jaw}
}
function quadruped(p,boar){
 let c=boar?0x643527:0x292334,torso=group(p,0,.506,0),base=group(torso);
 oval(base,c,0,.048,0,.39,.411,.741);
 for(let i=0;i<12;i++)strand(base,tint(c,.64),[[0,.32,-.61+i*.104,.099],[0,.462+.071*sin(i*.359),-.7+i*.104,.059],[0,.587+.112*sin(i*.291),-.807+i*.104,.002]]);
 strand(base,c,[[0,0,-.586,.081],[0,.263,-.798,.046],[.085,.131,-1.091,.011]]);
 bake(base);
 const {root,jaw}=muzzle(torso,c,false);root.position.set(0,.058,.588);
 if(boar){
  let tusks=group(root);
  for(let j of [-1,1])strand(tusks,white,[[.17*j,-.126,.208,.069],[.326*j,-.14,.404,.061],[.423*j,-.079,.646,.043],[.429*j,.12,.943,.002]],9);
  oval(tusks,0xb2735b,0,.011,.521,.148,.12,.09);
  for(let j of [-1,1])oval(tusks,ink,.061*j,.019,.601,.027,.04,.017);
  bake(tusks)
 }
 const legs=[];
 for(let j of [-1,1])for(let i of [-1,1]){
  let limb=group(torso,.217*i,.011,.387*j);
  strand(limb,c,[[0,0,0,.13],[0,-.282,.063*j,.098],[0,-.46,.01,.051]]);
  oval(limb,ink,0,-.45,.048,.076,.067,.105);bake(limb);legs.push([limb,i,j])
 }
 return (t,o)=>{
  let stride=o.run||0;torso.position.y=.506+Math.abs(sin(11*t))*.089*stride;
  for(let [limb,i,j] of legs)limb.rotation.x=.646*sin(11*t)*i*j*stride+(i===1&&j===1?(o.paw||0):0);
  root.rotation.x=.197*sin(4*t)+(o.tilt||0);jaw.rotation.x=boar?.19:.41+.38*sin(7*t)
 }
}
function snake(p,id){
 const hydra=id==='hydra',wyrm=id==='wyrm',c=hydra?0x33766a:wyrm?0x547384:id==='leech'?0x201522:0x658338;
 const heads=[];
 if(hydra){
  let bulk=group(p,0,.672,-.431);oval(bulk,c,0,0,0,1.093,.798,1.257);
  for(let side of [-1,1])for(let z of [-1,1]){
   strand(bulk,tint(c,.82),[[.536*side,.126,z*.49,.31],[.969*side,-.281,z*.707,.236],[1.029*side,-.574,z*.55,.159]]);
   for(let i=-1;i<=1;i++)strand(bulk,white,[[1.019*side+i*.091,-.587,z*.54,.066],[1.035*side+i*.091,-.651,z*.54+.203,.002]])
  }
  bake(bulk)
 }
 for(let j=0;j<(hydra?7:1);j++){
  let segs=[],n=hydra?8:16;
  for(let i=0;i<n;i++){
   let node=group(p);
   const r=(hydra?.181:wyrm?.304:.073)*(1.2-i/n*.45);
   loft(node,i%2?tint(c,.95):c,[[-.19,r*.94,r],[.65,r,r],[1.22,.94*r,.94*r]],8);
   if(id!=='leech')strand(node,wyrm?gold:tint(c,1.64),[[0,.23,-r*.69,.048],[0,.638,-r*1.53,.001]],5);
   bake(node);segs.push(node)
  }
  const snout=muzzle(p,c,true);
  let barrel=j===6?[sculpt(group(p),'barrel'),sculpt(group(p),'mask')]:[];
  heads.push({segs,snout,barrel})
 }
 return (t,o)=>{
  heads.forEach(({segs,snout,barrel},j)=>{
   if(j===6)for(let seg of segs)seg.visible=!o.hide7;
   let angle=(j-3)*.49,side=sin(angle),snap=o.snap||0,coil=o.coil||0;
   let dest=hydra?v(side*1.95+.118*sin(2.6*t+j),1.644+cos(angle)*.956+.358*sin(j*4.2)+.151*cos(t*2+j),.659+.367*sin(3*j)+snap*(1.838+.41*sin(j))):v(.208*sin(t*2),wyrm?1.817+sin(2.2*t)*.172:.411,.47+snap);
   if(hydra){
    dest.x*=1-.52*snap;dest.y-=snap*.931;dest.x+=(o.sway||0);
    if(j===6)dest.y=1.85+.23*sin(2*t)+.37*snap
   }
   const n=segs.length;
   let prev;
   for(let i=0;i<=n;i++){
    let u=i/n;
    const q=hydra?v(dest.x*u+.19*sin(u*TAU+j+t)*sin(PI*u),.716+(dest.y-.716)*u+.291*sin(u*PI),-.369+(dest.z+.369)*u*u)
     :wyrm?v(.557*sin(u*11+t)*sin(PI*u)+dest.x*u,3.61-(3.61-dest.y)*u+.42*sin(u*PI*2),-2.62+(dest.z+2.62)*u)
     :v(.191*sin(u*TAU*1.6-t*5)*(1-u),.049+dest.y*u**6,-.61+(.61+dest.z)*u);
    if(coil)q.lerp(v(.498*sin(u*TAU*2+t),.62+u*.844,.465*cos(u*TAU*2+t)),coil);
    if(coil&&i>=n-4){
     // The neck rises outside his right shoulder so the last loop cannot cover his face.
     const q2=[[.5,1.39,-.04],[.82,1.59,-.14],[1.04,1.78,-.14],[1.07,2.01,-.08],[.954,2.192,.011]][i-(n-4)];
     q.lerp(v(...q2),coil)
    }
    if(i)along(segs[i-1],prev,q);
    prev=q
   }
   const {root,jaw}=snout;
   let size=hydra?.952:wyrm?1.808:id==='leech'?.21:.441;
   if(coil)size*=1-.34*coil
   root.visible=!barrel.length||!!o.free;root.scale.setScalar(size);root.position.copy(prev);
   root.rotation.set((o.tilt||0)+.09*sin(t*4+j),.23*cos(t*2+j)+(o.turn||0)-1.04*coil,.087*sin(t+j));
   jaw.rotation.x=(o.open??.45)+.185*sin(t*5+j);
   barrel.forEach((b,i)=>{
    b.visible=!o.hide7&&!o.free&&i===Number(!!o.holes);b.position.copy(prev);b.rotation.copy(root.rotation);b.rotation.z+=.31*sin(t*2.3)
   })
  })
 }
}
function insect(p,wasp){
 let shell=group(p);
 oval(shell,ink,0,0,0,.126,.114,.143);
 oval(shell,wasp?gold:0x5b2134,0,.011,-.173,.145,.146,.197);
 for(let i=0;i<3;i++)oval(shell,ink,0,.012,-.167-i*.071,.153-i*.018,.153-i*.018,.04);
 strand(shell,ink,[[0,0,-.294,.052],[0,-.073,-.488,.002]]);
 for(let j of [-1,1]){
  oval(shell,0xf3541a,.062*j,.024,.109,.054,.059,.036);
  strand(shell,white,[[.049*j,0,.119,.031],[.051*j,-.079,.188,.003]])
 }
 bake(shell);
 let legs=[],wings=[];
 for(let j of [-1,1]){
  for(let i=0;i<(wasp?3:4);i++){
   let o=group(p);
   strand(o,ink,[[.067*j,0,.033,.02],[.22*j,.117,.183-.143*i,.021],[.378*j,-.163,.242-.175*i,.007]],5);
   legs.push(bake(o))
  }
  if(wasp){let o=group(p);oval(o,0xbcebea,.245*j,.078,-.087,.237,.019,.086);wings.push(bake(o))}
 }
 return (t,o)=>{legs.forEach((l,i)=>l.rotation.z=(o.dead?+(i===2):1)*sin(14*t+i)*.25);wings.forEach((w,i)=>w.rotation.z=(i?1:-1)*(o.fold?1.23:.831*sin(68*t)))}
}
export function beast(parent,id){
 let body=group(parent),m=group(body);
 let animate=['boar','hound'].includes(id)?quadruped(m,id==='boar'):['wasp','spider'].includes(id)?insect(m,id==='wasp'):snake(m,id);
 const shade=contact(body,0,.012,0,id==='hydra'?4:1.6,2.1);
 return {body,act(t,x,w,o){
  let down=o.down||0;
  body.position.set(x,o.y||0,o.z||0);body.rotation.y=o.d??-1.09;body.scale.setScalar(o.scale??1);
  m.rotation.set(o.roll||0,0,(o.bank||0)+1.565*down);m.position.y=down*.21;
  if(id==='hydra'){m.rotation.z=o.bank||0;m.scale.y=1-.864*down}
  shade.visible=!(o.y>.08);
  animate(t,o)
 }}
}
