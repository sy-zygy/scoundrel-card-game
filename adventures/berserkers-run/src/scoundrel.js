import {group,bake,v,PI,sin,cos,box,loft,oval,strand,tint,s,key,along,ring,rr,pin,joint,tris,rand} from './forms.js'
import {skin,brass,hand} from './hands.js'
import {contact} from './render.js'
const hair=0x291d22,beard=0x7b4537,shade=0x9d4f39,light=0xdf9162,
      cloth=0x426369,trim=0xc38a54,leather=0x68332a,rust=0xb33f23;
// Local origin is the neck pivot. Face looks down +Z.
function head(parent){
 const pivot=group(parent),face=group(pivot,0,.046,0),fixed=group(face);
 loft(fixed,skin,[
  [-.132,.054,.058,.045],[-.111,.085,.093,.026],[-.069,.103,.109,.009],[-.018,.125,.124,.002],
  [.021,.117,.12],[.065,.124,.124,-.003],[.11,.111,.113,-.009],[.15,.079,.087,-.02],[.157,.041,.062,-.02]
 ],12,PI/12);
 loft(fixed,beard,[[-.146,.044,.053,.064],[-.123,.081,.098,.033],[-.079,.099,.113,.014],[-.055,.11,.112,.009]],12,PI/12)
 // Angular plane of the mouth and a broken, sunburnt bridge.
 loft(fixed,0xbc6a49,[[-.092,.044,.021,.114],[-.069,.061,.032,.109],[-.045,.057,.026,.108],[-.022,.037,.019,.111]],9);
 loft(fixed,0xc57550,[[-.043,.017,.016,.139],[-.032,.032,.036,.145,-.003],[-.017,.023,.029,.144,-.004],[.02,.014,.018,.125,.002],[.058,.019,.014,.112]],7);
 strand(fixed,light,[[.001,.046,.128,.002],[-.005,-.007,.169,.0045],[-.008,-.022,.178,.0035]],5);
 for(let sign of [-1,1]){
  oval(fixed,shade,.022*sign,-.032,.143,.016,.01,.015);
  oval(fixed,0x54262a,.022*sign,-.037,.154,.009,.004,.005);
  oval(fixed,0xbb6747,.119*sign,-.018,-.004,.029,.049,.023).rotation.z=-sign*.26;
  oval(fixed,0x853e30,.128*sign,-.014,.013,.013,.029,.009).rotation.z=-sign*.26;
  strand(fixed,light,[[.126*sign,-.046,.017,.004],[.144*sign,-.004,.014,.006],[.14*sign,.018,.012,.005],[.124*sign,.017,.016,.002]]);
  // Jaw whiskers follow the contour instead of a solid beard.
  for(let j=0;j<72;j++){
   const angle=rr(.2,1.55),y=rr(-.123,-.045),u=s(-.13,-.055,y);
   const x=sign*(.078+.033*u)*sin(angle),z=.034-.024*u+(.10+.015*u)*cos(angle);
   strand(fixed,j%4?0x532c2c:0x9d5741,[[x,y,z,.00155],[x+sign*.001,y-rr(.003,.009),z+.002,.00035]],4)
  }
  strand(fixed,shade,[[.026*sign,-.008,.125,.002],[.062*sign,-.017,.112,.004],[.095*sign,-.003,.087,.0004]]);
  strand(fixed,0xa65440,[[.04*sign,-.034,.134,.002],[.059*sign,-.066,.121,.001]]);
  strand(fixed,hair,[[.114*sign,.083,.029,.029],[.116*sign,.027,.041,.017],[.108*sign,-.033,.051,.005]],6)
 }
 ring(fixed,brass,-.131,-.064,.009,.016,.0034,11);
 strand(fixed,0xeab18c,[[-.087,.069,.095,.001],[-.074,.024,.115,.003],[-.061,-.032,.12,.0014]]);
 // Hair cap, overlapping locks and a tied tuft.
 loft(fixed,hair,[[-.087,.074,.049,-.072],[-.021,.124,.083,-.049],[.053,.136,.12,-.022],[.108,.143,.138,-.013],[.16,.104,.107,-.018],[.179,.052,.08,-.025]],12);
 for(let i=0;i<13;i++){
  let a=i*.44+.5,x=sin(a),z=cos(a);
  strand(fixed,i%3===1?0x402625:hair,[[.04*x,.154,.04*z,.041],[x*.108,.145,z*.117-.03,.043],[x*.133,.082,z*.136-.028,.021],[x*.135,.009-.068*(1-z),z*.136-.042,.002]],6)
 }
 for(let i=0;i<8;i++){
  let r=i/7;
  strand(fixed,[0x402728,0x301f21,0x382225][i%3],[
   [-.124+.145*r,.105+.054*r,.04-.067*r,.04],
   [-.073+.136*r,.132+.025*r,.123-.063*r,.042],
   [.018+.112*r,.09+.046*r,.137-.052*r,.028],
   [.047+.101*r,.046+.058*r,.136-.066*r,.001]
  ]);
 }
 strand(fixed,0x52312a,[[-.124,.112,.006,.01],[-.095,.121,.089,.034],[-.083,.08,.121,.021],[-.095,.013,.11,.001]]);
 oval(fixed,hair,0,.079,-.164,.074,.067,.068);
 strand(fixed,leather,[[0,.078,-.127,.055],[0,.078,-.15,.051]]);
 for(let i=-2;i<=2;i++)strand(fixed,i%2?0x352020:hair,[[i*.014,.103,-.184,.032],[i*.026,.05,-.209,.044],[i*.03,-.057,-.2,.026],[i*.03,-.118+rr(-.03,.03),-.146,.002]]);
 strand(fixed,0x9a503c,[[-.037,-.084,.13,.001],[0,-.084,.142,.007],[.029,-.083,.133,.001]]);
 bake(fixed);
 const eyes=[];
 for(let sign of [-1,1]){
  const socket=group(face,.052*sign,.01,.11);socket.rotation.y=sign*.427;
  const eye=group(socket),lid=group(eye);
  oval(lid,0x552c28,0,.001,0,.042,.018,.011);
  oval(lid,0xffeabe,0,-.001,.004,.036,.013,.01);
  const pupil=group(eye);
  oval(pupil,0x553320,0,0,.014,.0115,.013,.004);
  oval(pupil,0x150e18,0,0,.017,.0069,.01,.002);
  oval(pupil,0xffebbc,-.003,.004,.02,.0027,.0027,.0015);
  strand(lid,hair,[[-.039*sign,.001,.009,.0015],[-.024*sign,.011,.012,.003],[.012*sign,.014,.013,.003],[.042*sign,.006,.008,.001]],5)
  bake(lid);bake(pupil);
  const brow=group(socket,0,.023,.012);
  strand(brow,hair,[[-.042*sign,.002,.002,.005],[-.03*sign,.002,.004,.013],[.008*sign,.006,.003,.011],[.033*sign,.004,0,.007],[.051*sign,-.002,-.005,.001]],6);
  bake(brow);eyes.push({eye,brow,pupil,sign})
 }
 const lips=group(face,0,-.074,.144);
 strand(lips,0x451f24,[[-.046,0,-.011,.0014],[-.025,0,-.002,.003],[0,.001,.001,.0028],[.03,.002,-.005,.003],[.046,.006,-.012,.0016]],6);bake(lips);
 const mouth=group(face,0,-.077,.142);
 oval(mouth,0x371520,0,0,0,.038,.016,.006);oval(mouth,0xf4dfb8,0,.007,.004,.027,.004,.003);bake(mouth);mouth.visible=false;
 return (t,yaw,tilt,roll,act)=>{
  pivot.rotation.order='YXZ';pivot.rotation.set(tilt,yaw,roll);
  let startle=s(17,17.18,t)*(1-s(19.1,20,t)),pride=s(24.81,25.86,t)*(1-s(28.34,28.59,t)),fear=s(28.34,28.64,t);
  if(act){startle=act.alert||0;pride=act.smile||0;fear=act.fear||0}
  mouth.visible=!!act?.talk;mouth.scale.y=.02+(act?.talk||0);
  let blink=act?1-.97*Math.pow(Math.max(0,cos(t*1.83)),193):1;
  for(let m of [5.4,9.61,12.18,17.06,19.21,25.06,26.62,28.43])blink-=.98*(s(m-.065,m,t)-s(m,m+.116,t));
  for(let {eye,brow,pupil,sign} of eyes){
   eye.scale.y=(act?.eyes??1)*(.91+.3*startle+.31*fear-.21*pride)*blink;
   brow.position.y=.021+startle*.011+.013*fear+pride*(sign===1?.008:-.002);
   brow.rotation.z=sign*(.107-.14*startle-.14*fear);
   pupil.position.set(-.008*s(17.35,17.54,t)+.019*fear+.006*(s(18,18.2,t)-s(19,19.16,t)),.004*s(19,19.32,t)-.004*fear,0)
  }
  if(act){for(let {pupil} of eyes)pupil.position.set(.012*(act.look||0),-.008*tilt,0)}
  lips.rotation.z=pride*.089-.033*fear;
  lips.scale.y=1+pride*.98+fear*.41
 }
}
export const swing=t=>.763*s(4.1,6.09,t)*(1-s(6.6,8.84,t));
export function scoundrel(parent,bare=false){
 const cloth=bare?0x966148:0x426369;
 const body=group(parent),hips=group(body),torso=group(hips,0,.93,0),coat=group(torso);
 loft(coat,cloth,[[-.175,.221,.144],[-.11,.213,.147],[.036,.159,.108],[.18,.172,.115],[.347,.233,.151],[.454,.263,.123],[.5,.179,.088],[.53,.09,.078]],10);
 loft(coat,0x2e414c,[[-.191,.222,.143],[-.167,.226,.147]],10);
 loft(coat,leather,[[.008,.183,.129],[.091,.176,.128]],10);
 for(let y of [.016,.082])loft(coat,0x9a5131,[[y,.184,.13],[y+.009,.184,.13]],10);
 box(coat,brass,0,.051,.13,.093,.064,.023);box(coat,0x683322,0,.051,.139,.062,.039,.017);
 for(let sign of [-1,1]){
  strand(coat,0x233339,[[sign*.077,.48,.117,.026],[sign*.021,.32,.155,.019],[0,.28,.148,.008]]);
  for(let j=0;j<3;j++)strand(coat,trim,[[sign*.045,.289+j*.026,.143,.003],[0,.295+j*.026,.153,.005]]);
 }
 strand(coat,leather,[[-.136,.076,.08,.032],[-.067,.213,.128,.035],[.009,.322,.153,.038],[.127,.479,.107,.037],[.149,.501,.009,.036]],6);
 pin(coat,brass,.024,.339,.188,.023,.016,8);
 loft(coat,shade,[[.434,.118,.112],[.58,.074,.071],[.68,.079,.071,.009]],9);
 for(let j=0;j<3;j++){
  const band=loft(coat,[0x70262a,rust,0x98301e][j],[[.429+j*.042,.173-j*.021,.151-j*.018],[.49+j*.038,.15-j*.016,.134-j*.017]],11);
  band.rotation.z=(j-1)*.045
 }
 strand(coat,rust,[[-.088,.513,-.067,.044],[-.138,.389,-.146,.047],[-.195,.156,-.136,.017],[-.224,.09,-.136,.001]]);
 bake(coat);
 const look=head(group(torso,0,.695,.025));
 const limbs=[];
 for(let sign of [-1,1]){
  const thigh=group(hips),shin=group(hips),boot=group(hips);
  loft(thigh,0x31313a,[[0,.098,.103],[.47,.095,.092],[1,.064,.069]],8);
  loft(shin,0x502a24,[[0,.065,.07],[.18,.079,.083],[.83,.054,.057],[1,.058,.069]],9);
  for(let y of [.074,.21,.78])loft(shin,0x7f4532,[[y,.085-y*.026,.088-y*.022],[y+.062,.084-y*.026,.088-y*.022]],8);
  loft(boot,0x3d2424,[[-.081,.076,.151,.042],[-.03,.079,.147,.042],[.017,.068,.123,.027],[.053,.054,.074]],9);
  const upper=group(torso),lower=group(torso);
  loft(upper,skin,[[0,.072,.072],[.46,.075,.074],[1,.051,.048]],9);
  loft(upper,bare?skin:0x344f54,[[-.16,.064,.069],[.02,.103,.105],[.52,.092,.09]],9);
  loft(upper,trim,[[.43,.093,.093],[.49,.095,.092]],9);
  loft(lower,skin,[[-.091,.037,.036],[.04,.061,.059],[.31,.062,.06],[.96,.032,.031],[1,.031,.03]],9);
  for(let j=0;j<5;j++){
   const y=.372+j*.103,r=.058-.004*j;
   loft(lower,j%2?0x633024:0x884732,[[y,r,r],[y+.113,r-.002,r-.002]],8)
  }
  for(let o of [thigh,shin,boot,upper,lower])bake(o);
  let palm=hand(torso,skin,.6);palm.scale.x=-sign;
  limbs.push({sign,thigh,shin,boot,upper,lower,palm})
 }
 const ground=contact(body,0,.011,0,1.48,.85,.7);
 return {body,hips,torso,limbs,look,ground,pose(t){
  const enter=s(4.65,7.3,t),back=s(6.82,8.96,t),release=s(9.26,9.86,t),travel=s(9.55,13.55,t),forward=s(14,17.02,t);
  const nod=s(26.02,26.68,t)-s(26.77,27.51,t),freeze=s(17,17.16,t),turn=s(19,20.3,t),shock=s(28.34,28.64,t),breath=sin(t*2.6)*.008;
  const angle=swing(t);
  const x=key(t,4.5,-.148,5.55,.054,6.79,.116,8.84,-.16,11.7,-.49,13.55,-.53);
  const z=key(t,4.5,-.332,5.38,.196,6.65,.74,7.53,.86,8.84,.583,9.6,.63,13.76,2.89,14,2.89,17.12,3.54);
  const yaw=key(t,4.5,-.61,5.5,-1.48,6.58,-1.72,8.8,-2.944,9.4,-2.73,10.84,-.03,13.5,.037,17.4,.04,20.45,-.109,28.8,-.109,30.17,.098);
  body.position.set(x,0,z);body.rotation.y=yaw;
  const walk=t<9.5?sin(t*5.38):sin((t-10.45)*5.35);
  const stride=(1-s(7.1,8.72,t))+(s(9.42,10.52,t)-s(13.06,13.57,t))+(s(15,16.5,t)-s(17,17.055,t));
  const step=walk*stride;
  hips.position.y=breath+Math.abs(step)*.038-.044*(1-release);
  torso.rotation.set(.153*(1-release)+.051*nod-.048*freeze,-.053*step,-.057*(1-release)+.012*shock);
  let yawLook=key(t,4.5,.19,5.77,.97,7,-.31,8.8,.17,9.41,.83,10.63,.12,11.23,.02,17,.021,17.31,.052,18.75,.065,20.32,-.216,25,-.204,28.42,-.204,28.93,.122,30.61,.472);
  look(t,yawLook,.02-.26*(1-release)*sin(enter*PI)-.051*freeze-.242*turn+.253*nod+.113*shock-.069*s(29,29.47,t)+.102*s(29.55,31.67,t),-.027+.067*shock+.05*nod);
  torso.updateWorldMatrix(true,false);
  for(let {sign,thigh,shin,boot,upper,lower,palm} of limbs){
   let foot=v(sign*.146,.084-hips.position.y+Math.max(0,sign*cos((t-10.45)*5.35))*stride*.077,sign*(.077+.205*step)),hip=v(sign*.102,.91,0);
   const knee=joint(hip,foot,v(.13*sign,0,1),.445,.43);
   along(thigh,hip,knee);along(shin,knee,foot);boot.position.copy(foot);boot.rotation.y=sign*.155;
   const shoulder=v(sign*.242,.418+freeze*.02,0),handPos=v(sign*.276,.416-.565+freeze*.04,.069-sign*.21*step+.02*shock);
   const grip=sign<0?s(6.03,6.79,t):1;
   const touch=grip*(1-release);
   if(touch>0){
    const off=sign>0?1.509-.155*s(6.7,8.25,t):1.591;
    let contact=v(-1.55+off*cos(angle)-.078*sin(angle),sign>0?1.29:1.118,off*sin(angle)+.098*cos(angle));
    contact.z-=.19*(1-s(4.65,5.74,t));
    handPos.lerp(torso.worldToLocal(contact),touch)
   }
   if(shoulder.distanceTo(handPos)>.647)handPos.sub(shoulder).setLength(.647).add(shoulder);
   let elbow=joint(shoulder,handPos,v(sign*.49,-.6,-1),.324,.291);
   along(upper,shoulder,elbow);along(lower,elbow,handPos);palm.position.copy(handPos);
   palm.rotation.set(PI*(1-touch),sign*(1.3*(1-touch)+.17*touch),-.13*sign);
   palm.curl(.57-.305*touch+.18*shock)
  }
 }}
}
