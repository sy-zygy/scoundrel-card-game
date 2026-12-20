import {T,group,bake,PI,v,box,loft,strand,pin,ring,oval,tint,s,cos,sin,along,joint,mix,rr,tris} from './forms.js'
import {gold,iron,wood,brown,red,white,steel,ice,ink,green,crown,sculpt,drinkColors} from './props.js'
import {scoundrel} from './scoundrel.js'
import {contact} from './render.js'
import {hand,skin} from './hands.js'
const specs={
 ash:[2.41,0x23212d,0x373240,1.18], knight:[2.19,0x1b2032,0x303b56,1.11],
 reaver:[2.12,0x965344,0x60322e,1.24],mad:[2.18,0xb38755,0x723248,.76],
 goblin:[1.12,0x659043,0x543a2e,1.22],kobold:[1.28,0xa25330,0x553236,1.1],
 witch:[2.04,0xb494ac,0x512b54,.94],ice:[2.12,0xaaddec,0x4185ab,.97],
 banshee:[1.95,0x98ced0,0x376879,1],siren:[1.96,0x52adab,0x17556e,1],
 specter:[2.19,0x8a9daf,0x718193,.96],shade:[2.16,0x171526,0x21182d,1],
 wight:[1.96,0x889580,0x51494a,1],giant:[4.48,0xa76341,0x734530,1.41],
 cyclops:[3.17,0xa67657,0x795538,1.32],brute:[2.54,0x96704f,0x56564a,1.32],
 fiend:[1.86,0xbb342a,0x3d2736,1.16]
}
function villain(parent,id){
 const [height,c,cloth,b]=specs[id],king=['ash','mad','ice','witch'].includes(id),armor=['ash','knight'].includes(id),
 lady=['witch','ice','siren','banshee'].includes(id),ghost=['specter','shade','wight'].includes(id),big=['giant','cyclops','brute','reaver'].includes(id),gem=id==='ice'||id==='knight'?ice:gold;
 let body=group(parent),hips=group(body),torso=group(hips,0,.93,0),suit=group(torso);
 loft(suit,big?c:cloth,[[-.194,.216,.156],[.032,.192,.124],[.19,.162,.132],[.38,.246,.175],[.459,.29,.15],[.521,.118,.105]],10);
 loft(suit,brown,[[-.08,.216,.156],[.047,.197,.144]]);pin(suit,gem,0,0,.161,.053,.023,7);
 if(lady||ghost||id==='mad'){
  loft(suit,cloth,[[-.82,ghost?.19:.338,.29,-.079],[-.37,.25,.176],[-.07,.183,.141]],12);
  for(let i=-3;i<=3;i++)strand(suit,tint(cloth,i%2?1.22:.77),[[i*.049,-.09,.076,.042],[i*.074,-.55,.109,.074],[i*.108,-.95+rr(.01,.18),.183,.003]]);
  for(let j of [-1,1])strand(suit,gem,[[.185*j,.467,.107,.021],[.047*j,.252,.151,.012],[0,.087,.129,.009]]);
 }
 if(king||armor){
  loft(suit,id==='knight'?0x263d55:cloth,[[-.693,.361,.084,-.235],[.366,.307,.091,-.141],[.563,.164,.08,-.086]]);
  for(let i=0;i<3;i++)loft(suit,armor?iron:gem,[[.42+i*.045,.192,.15],[.46+i*.045,.211,.162]],11)
 }
 if(big||armor){
  for(let j of [-1,1]){
   oval(suit,armor?iron:cloth,j*.235,.443,0,.137,.124,.18);
   for(let i=0;i<4;i++)pin(suit,gem,j*(.264-.04*i),.474-.075*i,.167,.016,.013,6)
  }
  strand(suit,brown,[[-.139,.029,.092,.043],[-.031,.218,.166,.056],[.172,.451,.145,.052],[.185,.493,-.066,.048]])
 }
 if(id==='reaver'){
  for(let j=-4;j<=4;j++)strand(suit,0x3f3030,[[j*.056,.454,.06,.073],[j*.047,.368,.131,.056],[j*.061,.268+.061*cos(j*3),.218,.003]]);
 }
 loft(suit,c,[[.377,.096,.077],[.669,.078,.078]]);
 bake(suit);
 const pivot=group(torso,0,.706,.022),face=group(pivot),jaw=group(pivot,0,-.046,.106),eyes=group(pivot);
 let w=big?.161:lady?.12:.138;
 loft(face,c,[[-.113,w*.64,.091,.022],[-.031,w,.13],[.067,w,.131],[.161,.086,.095]],11);
 if(armor||ghost){
  loft(face,armor?cloth:tint(cloth,.62),[[-.155,.141,.107],[.011,.164,.148],[.114,.156,.143],[.18,.062,.077]],10);
  loft(face,0x090b17,[[-.101,.096,.047,.101],[.016,.127,.051,.115],[.063,.123,.039,.126]],8)
  for(let j of [-1,1]){
   if(armor){
    strand(face,tint(steel,.61),[[j*.156,.062,.057,.032],[j*.082,.061,.142,.018],[0,.037,.178,.015]]);
    strand(face,iron,[[j*.14,.082,.114,.041],[j*.11,-.056,.122,.053],[j*.069,-.188,.146,.007]]);
    strand(face,iron,[[j*.122,.124,.006,.047],[j*.214,.229,-.056,.023],[j*.21,.318,-.113,.001]]);
    for(let i=1;i<4;i++)box(face,iron,j*i*.019,-.072,.15,.012,.102,.026)
   }
   oval(eyes,id==='ash'?0xff621c:ice,.056*j,.013,.164,.037,.012,.009).rotation.z=j*.217
  }
 }else{
  if(lady){
   const h=id==='ice'?0xd2f3f9:id==='banshee'?0xc4e2db:id==='siren'?0x193b50:0x221729;
   oval(face,h,0,.126,-.041,.146,.107,.147);
   for(let i=-4;i<=4;i++)strand(face,i%2?h:tint(h,.73),[[.033*i,.129,-.001,.046],[i*.04,-.066,-.064,.043],[i*.064,-.243,-.136,.037],[i*.06,-.394+.104*sin(i),-.345,.001]]);
   for(let j of [-1,1])strand(face,h,[[0,.169,.032,.04],[j*.117,.104,.085,.035],[j*.134,-.14,.091,.015],[j*.18,-.241,.167,.001]])
  }else{
   for(let j of [-1,1]){
    strand(face,c,[[w*.71*j,.012,0,.055],[w*1.36*j,.045,-.016,.046],[w*(id==='goblin'?2.41:1.72)*j,.116,-.037,.002]]);
    ring(face,gem,w*1.34*j,.002,.022,.03,.005,9);
    if(id==='fiend'||id==='brute')strand(face,white,[[j*.116,.124,0,.045],[j*.19,.221,0,.022],[j*.184,.309,.01,.001]])
   }
   if(big||id==='mad')for(let i=-3;i<=3;i++)strand(face,ink,[[.036*i,.103,-.031,.061],[.043*i,.172,-.039,.042],[.04*i,.201+.039*cos(i),-.134,.001]])
  }
  const single=id==='cyclops';
  for(let j of single?[0]:[-1,1]){
   let eye=group(eyes,j*w*.42,.023,.125);
   eye.rotation.y=j*.32;eye.rotation.z=j*.146;
   let f=single?1.81:1;
   oval(eye,ink,0,0,0,.048*f,.027*f,.013);
   oval(eye,id==='witch'?0xbb76ff:white,0,0,.009,.037*f,.018*f,.012);
   oval(eye,ink,0,0,.019,.012*f,.017*f,.006);
   strand(eye,ink,[[j*-.043,.023,.016,.01],[j*.022,.037,.016,.014],[j*.074,.035,0,.002]]);
  }
  strand(face,tint(c,.91),[[0,.044,.119,.016],[0,-.014,.172,.03],[0,-.029,id==='mad'?.212:.155,.02]]);
  oval(face,ink,0,-.067,.118,.094,.024,.023);
  oval(jaw,tint(c,.91),0,-.063,-.024,.092,.046,.057);
  if(!lady||id==='siren')for(let j=-4;j<=4;j++){
   if(id==='reaver'&&j===0)continue;
   let h=id==='siren'?.072:j%3?.022:.039;
   strand(face,white,[[j*.017,-.047,.145,.009],[j*.017,-.047-h,.147,.002]],5);
   strand(jaw,white,[[j*.017,-.045,.04,.009],[j*.017,-.048+h,.046,.001]],5)
  }
  if(id==='reaver'||id==='giant')for(let i=-3;i<=3;i++)strand(jaw,ink,[[i*.022,-.066,.009,.023],[i*.028,-.12,.004,.017],[i*.015,-.17+.025*sin(i),.031,.003]]);
 }
 if(king){
  let diadem=group(face,0,.139,-.01);diadem.scale.setScalar(.87);diadem.rotation.z=id==='mad'?-.279:0;
  crown(diadem,id==='ice'?ice:id==='ash'?0x827168:gold)
 }
 bake(face);bake(eyes);if(jaw.children.length)bake(jaw);
 const limbs=[];
 for(let sign of [-1,1]){
  let upper=group(torso),lower=group(torso),thigh=group(hips),shin=group(hips),boot=group(hips);
  const thick=big?1.26:lady?.76:1;
  for(let [o,r,col] of [[upper,.086,armor?iron:big?c:cloth],[lower,.071,armor?cloth:c],[thigh,.091,cloth],[shin,.083,armor?iron:brown]]){
   r*=thick;loft(o,col,[[-.091,r*.72,r*.71],[.185,r,r],[.707,r*.881,r*.862],[1.075,r*.67,r*.7]],8);
   if(o===lower||o===shin)loft(o,gem,[[.68,r*.944,r*.944],[.775,r*.944,r*.944]],9);
   bake(o)
  }
  loft(boot,armor?cloth:brown,[[-.081,.088,.15,.056],[.011,.084,.14,.056],[.068,.06,.084]],8);bake(boot);
  const palm=hand(torso,armor?iron:c);palm.scale.set(-sign*thick,thick,thick);
  if(lady||ghost)thigh.visible=shin.visible=boot.visible=false;
  limbs.push({sign,thigh,shin,boot,upper,lower,palm})
 }
 const ground=contact(body,0,.012,0,1.6,1);
 return {body,hips,torso,ground,limbs,height,b,look(t,yaw,tilt,roll,o){
  pivot.rotation.set(tilt,yaw,roll,'YXZ');
  eyes.visible=!o.off;eyes.scale.y=o.eyes??1;
  jaw.position.y=-.046-(o.talk||0)*.049;
  jaw.scale.y=1+(o.gape||0)*2.42;jaw.position.y-=.096*(o.gape||0)
 }}
}
export function player(parent,id){
 const hero=id==='hero'||id==='bare'||id==='shadow';
 const rig=hero?scoundrel(parent,id==='bare'):villain(parent,id);
 const {body,hips,torso,limbs,look,ground,height=1.87,b=1}=rig;
 const kit=group(torso),belt=group(torso,-.173,.045,.123);
 if(hero)sculpt(belt,'nectar');
 const rip=group(torso);
 strand(rip,0x361e26,[[-.16,.104,.058,.003],[-.093,.153,.121,.023],[.047,.219,.134,.014],[.118,.234,.119,.003]]);
 bake(rip);
 const welt=group(torso);
 oval(welt,0x9c2b2a,-.061,.702,.144,.054,.037,.041);bake(welt);
 const wounds=group(torso);
 for(let i=0;i<7;i++)strand(wounds,red,[[-.224+i*.015,.452,.103,.012],[-.209+i*.016,.35+rr(-.12,.047),.133,.003]]);
 bake(wounds);
 if(id==='shadow'){
  const black=new T.MeshBasicMaterial({color:0x171423,side:T.DoubleSide});
  body.traverse(n=>{if(n.isMesh){n.material=black;n.layers.set(2)}})
 }
 return {body,act(t,x,w,o,prop){
  const d=o.d??.97,face=o.side??(d<0?1:-1),size=height/1.87*(o.scale??1),down=o.down||0,run=o.run||0,duck=o.duck||0;
  const f=t*(o.speed||10.2),stride=sin(f)*run,breath=(1-down)*(.009*sin(t*3.43)+.006*sin(t*1.87));
  body.scale.set(size*b,size,size);body.position.set(x,(o.y||0)+.208*down,o.z||0);
  body.rotation.set(o.roll||0,d,(o.bank||0)-1.558*down*(o.fall||1),'ZXY');
  ground.visible=id!=='shadow'&&down<.1&&!o.roll;
  hips.position.y=breath+Math.abs(stride)*.059-duck*.493;
  const l=(o.lean||0)+run*.219+.524*duck;
  torso.rotation.set(l,(o.twist||0)-.185*stride,(o.list||0)+.03*stride,'YXZ');
  look(t,(o.gaze||0)+.027*sin(t*2), (o.tilt||0)-.51*l+.026*sin(t*3.7),o.cock||0,o);
  belt.visible=!!o.belt;rip.visible=!!o.rip;wounds.visible=!!o.bite;welt.visible=!!o.welt;
  const sw=o.swing,swipe=sw!=null,st=o.thrust||0,reach=o.reach||0,draught=o.drink||0;
  let a=o.a??(swipe?-.86+sw*3.51:st?1.57:w==='crossbow'?1.57:.39);
  const raised=Math.max(0,1-Math.abs(a)/1.6);
  let R=o.R||[face*(o.two?.087:.212),.071+.207*raised+.291*st, .357+.246*st];
  if(swipe)R=[face*(.096+.1*cos(PI*sw)),.39+.456*cos(PI*sw),.159+.455*sin(PI*sw)];
  if(!w&&!swipe)R=o.R||[face*.27,-.135+.474*reach,.087+.514*reach];
  if(w in drinkColors)R=[face*(.246-.232*draught),.164+.463*draught,.321-.088*draught];
  if(o.high)R=[face*.062,.95,.214];
  if(o.guard)R=[face*.149,.388,.434];
  if(o.R)R=o.R;
  for(let {sign,thigh,shin,boot,upper,lower,palm} of limbs){
   const foot=v(sign*(.153+(o.stance||0)),.085-hips.position.y+Math.max(0,sign*cos(f))*run*.219,sign*(.08+.293*stride+(o.split||0))),hip=v(sign*.097,.91,0);
   const knee=joint(hip,foot,v(.28*sign,0,1),.447,.436);
   along(thigh,hip,knee);along(shin,knee,foot);boot.position.copy(foot);boot.rotation.y=sign*.12;
   let main=sign===face,hold=main?w:o.two&&w;
   let goal=main?R:o.L||(o.two?[-R[0],R[1]-.087,R[2]-.055]:[sign*.282,-.12,.094]);
   const shoulder=v(sign*.241,.413,0),wrist=v(...goal);
   if(!hold&&!(main?o.R||reach:o.L)){
    wrist.z-=sign*stride*.334;wrist.y+=.261*run;
    if(o.bite&&!main)wrist.set(sign*.28,-.19,.041)
   }
   if(wrist.distanceTo(shoulder)>.64)wrist.sub(shoulder).setLength(.64).add(shoulder);
   const elbow=joint(shoulder,wrist,v(sign*.484,-1,-.58),.32,.297);
   along(upper,shoulder,elbow);along(lower,elbow,wrist);
   palm.position.copy(wrist);
   const dir=wrist.clone().sub(elbow).normalize();
   palm.quaternion.setFromUnitVectors(v(0,1,0),dir);palm.rotateY(sign*1.375);
   palm.curl(hold?(o.slack?[.18,.21,1.17,1.1]:1.06):(o.curl??.48));
   if(main&&w){
    let m=prop(w);
    const gn=wrist.clone().addScaledVector(dir,.063);
    m.position.copy(gn);m.rotation.set(w in drinkColors?-2.13*draught:a-l,o.weaponYaw||0,o.tiltW||0,'YXZ');
    m.scale.set(1/b,o.length??1,1);torso.add(m)
   }
  }
  return rig
 }}
}
