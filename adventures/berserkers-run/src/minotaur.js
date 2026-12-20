import {group,bake,v,PI,sin,cos,box,loft,oval,strand,tint,s,key,along,ring,rr,pin,joint,tris,rand} from './forms.js'
import {brass,iron,hand} from './hands.js'
import {contact} from './render.js'
const hide=0x542e29,mane=0x271c24,black=0x17141e,nose=0x593632,oxblood=0x892e22,
      steel=0x41414a,gold=0xe19735,ivory=0xffdfa3;
function horn(p,sign){
 let root=group(p);root.scale.x=sign;
 const span=[
 [.18,.08,0,.144],[.32,.108,0,.138],[.525,.132,.025,.127],[.721,.14,.115,.109],
 [.922,.197,.22,.083],[1.042,.31,.341,.064],[1.117,.47,.49,.035],[1.143,.664,.597,.001]
 ];
 strand(root,ivory,span,11);
 strand(root,0x985823,[[.2,.089,0,.16],[.256,.103,0,.155],[.428,.12,.014,.145]],11);
 for(let i=0;i<3;i++){
  const x=.238+i*.077;
  strand(root,i===1?steel:gold,[[x,.097+i*.009,i*.005,.164-i*.004],[x+.036,.101+i*.009,.003+i*.005,.159-i*.004]],11)
 }
 // Growth lines and old chips in the ivory.
 for(let i=0;i<7;i++){
  let f=i*.023;
  strand(root,0xce9e6d,[[.44+f,.124+.044*f,.015+.25*f,.139-.10*f],[.445+f,.125+.044*f,.015+.25*f,.137-.10*f]],11)
 }
 strand(root,0xb47c4c,[[.647,.237,.098,.004],[.683,.203,.187,.008],[.695,.177,.216,.002]],4);
 bake(root);return root
}
function skull(p){
 const head=group(p,0,1.29,.465),mask=group(head);
 loft(mask,hide,[[-.372,.128,.139,.144],[-.221,.212,.244,.066],[-.038,.286,.252,.008],[.172,.308,.241,-.016],[.303,.183,.159,-.021]],11);
 // Thick bridge and velvet muzzle
 loft(mask,0x774638,[[-.277,.208,.158,.216],[-.11,.148,.123,.226],[.052,.138,.102,.163],[.157,.173,.106,.104]],9);
 loft(mask,nose,[[-.349,.159,.109,.294],[-.289,.234,.147,.316],[-.193,.232,.152,.309],[-.151,.179,.113,.296]],10);
 loft(mask,0x35212a,[[-.386,.14,.091,.237],[-.353,.213,.122,.265],[-.31,.203,.133,.279]],10);
 strand(mask,black,[[-.19,-.314,.355,.006],[0,-.34,.421,.011],[.19,-.314,.355,.004]]);
 for(let sign of [-1,1]){
  let cheek=group(mask);cheek.scale.x=sign;
  oval(cheek,black,.122,-.222,.436,.061,.043,.022).rotation.z=.25;
  oval(cheek,0x593228,.209,-.017,.087,.101,.111,.103);
  strand(cheek,mane,[[.218,.046,.096,.105],[.269,-.063,.078,.07],[.243,-.224,.124,.001]]);
  strand(cheek,black,[[.22,.052,-.119,.072],[.43,-.026,-.137,.098],[.588,-.042,-.112,.004]]);
  strand(cheek,0x9c5544,[[.289,.018,-.087,.025],[.451,-.028,-.056,.042],[.565,-.042,-.094,.002]]);
  ring(cheek,gold,.447,-.126,-.085,.046,.009,12);
  let eye=group(cheek,.169,.015,.207);eye.rotation.y=.637;eye.rotation.z=.154;
  oval(eye,black,0,0,0,.087,.044,.021);
  oval(eye,0xff8b16,.002,-.001,.018,.052,.026,.009);
  oval(eye,0xffdc57,.008,0,.023,.03,.021,.008);
  oval(eye,0x341513,0,.002,.031,.022,.009,.004);
  strand(cheek,0x341d21,[[.051,.086,.255,.044],[.133,.069,.237,.063],[.222,.087,.183,.049],[.277,.092,.119,.006]]);
  for(let j=0;j<4;j++){
   let x=j*.04;
   strand(cheek,j%2?black:mane,[[x,.231,.034,.106],[x+.059,.316,.127,.076],[x+.036,.247,.216,.071],[x+.019,.081+j*.031,.29-j*.019,.003]])
  }
  horn(mask,sign)
 }
 for(let i=-2;i<=2;i++)strand(mask,i%2?black:mane,[[i*.055,-.285,.154,.077],[i*.054,-.448,.213,.054],[i*.068,-.58+.042*Math.abs(i),.257,.003]]);
 ring(mask,gold,0,-.338,.462,.103,.0235,22);
 for(let i of [-1,1])oval(mask,brass,i*.078,-.265,.464,.032,.032,.022);
 bake(mask);return head
}
export function minotaur(parent){
 const full=group(parent,.522,0,1.56),base=group(full);
 const bow=group(full,0,1.342,0),chest=group(bow);
 // Wedge-shaped torso below the nape.
 loft(chest,hide,[[-.148,.358,.277],[.16,.351,.28],[.409,.439,.31],[.694,.622,.354],[.937,.704,.372],[1.111,.524,.343],[1.308,.329,.303]],11);
 for(let side of [-1,1]){
  oval(chest,0x67372f,.286*side,.813,.269,.363,.245,.176);
  oval(chest,hide,.672*side,.89,.002,.274,.259,.254);
  for(let j=0;j<3;j++)oval(chest,hide,.112*side,.218+j*.133,.252,.147+j*.022,.106,.085);
  strand(chest,0x39222a,[[side*.127,.224,.307,.065],[side*.29,.52,.338,.081],[side*.48,.785,.389,.077],[side*.536,1.091,.144,.074],[side*.466,1.18,-.133,.054]]);
  for(let j=0;j<5;j++)pin(chest,brass,side*(.249+.057*j),.443+.096*j,.408+.016*j,.022,.023,7)
 }
 pin(chest,brass,0,.278,.316,.135,.066,8);pin(chest,steel,0,.278,.351,.095,.037,8);
 oval(chest,mane,0,1.18,-.028,.597,.491,.542);
 for(let j=0;j<21;j++){
  let q=(j-10)*.251;
  let x=sin(q),z=-cos(q);
  const y=rr(.843,1.254);
  strand(chest,[0x362028,black,mane][j%3],[[x*.21,1.411,z*.18,.168],[x*.494,1.281,z*.455,.145],[x*.612,y,z*.514,.099],[x*.71,y-.219,z*.585,.004]]);
 }
 bake(chest);
 const head=skull(bow);
 loft(base,oxblood,[[.782,.488,.374],[1.022,.483,.373],[1.364,.389,.285]],12);
 for(let i=0;i<14;i++){
  const q=2*PI*i/14;
  let tab=group(base);tab.rotation.y=q;
  let h=rr(.68,.827);
  tris(tab,i%2?0x671e21:oxblood,[-.115,1.287,.32,.115,1.287,.32,0,h,.454]);
  pin(tab,brass,0,1.17,.36,.026,.023,7)
 }
 loft(base,0x3e2727,[[1.214,.443,.336],[1.418,.41,.32]],12);
 for(let y of [1.202,1.372])loft(base,brass,[[y,.45,.343],[y+.039,.44,.34]],12);
 pin(base,gold,0,1.301,.356,.151,.053,8);pin(base,steel,0,1.301,.399,.113,.056,8);
 for(let side of [-1,1]){
  let leg=group(base);leg.scale.x=side;
  strand(leg,hide,[[.191,1.185,0,.246],[.313,.906,.097,.23],[.392,.645,.174,.163],[.418,.416,-.048,.148],[.482,.122,.053,.116]],9);
  strand(leg,mane,[[.388,.63,.144,.18],[.423,.359,-.054,.152],[.481,.133,.044,.134]],8);
  for(let j of [-1,1]){
   let hoof=group(leg,.48+j*.084,0,.109);hoof.rotation.y=j*.113;
   loft(hoof,black,[[.012,.103,.208,.018],[.087,.095,.202],[.192,.073,.137,-.061]],7);
  }
  strand(leg,brass,[[.44,.237,-.004,.16],[.472,.154,.047,.155]],9)
 }
 bake(base);contact(full,0,.013,0,3.58,1.79,.79);
 const arms=[];
 for(let side of [-1,1]){
  let bicep=group(bow),fore=group(bow);
  loft(bicep,hide,[[-.089,.16,.167],[.291,.224,.229],[.547,.219,.21],[.934,.139,.151],[1.1,.121,.127]],9);
  loft(bicep,steel,[[.32,.232,.236],[.553,.225,.219]],10);
  for(let y of [.304,.53])loft(bicep,gold,[[y,.234,.24],[y+.047,.232,.239]],10);
  loft(fore,hide,[[-.151,.111,.118],[.194,.172,.187],[.54,.168,.166],[1,.086,.1]],10);
  loft(fore,steel,[[.247,.194,.198],[.882,.122,.125]],9);
  for(let y of [.207,.285,.762,.857]){
   let r=.231-.113*y;
   loft(fore,y===.285?black:brass,[[y,r,r],[y+.053,r-.007,r-.007]],9)
  }
  bake(bicep);bake(fore);
  let palm=hand(bow,hide,.61);palm.scale.set(-side*2.58,2.42,2.4);
  arms.push({side,bicep,fore,palm})
 }
 // Isolated matching horn for the tight cut. Its arc is staged for the close lens.
 const sweep=group(parent),closeHorn=horn(sweep,-1);
 const shape=closeHorn.children[0].geometry,points=shape.attributes.position;
 for(let i=0;i<points.count;i++){
  const inner=1-s(.22,.97,points.getX(i));
  points.setX(i,points.getX(i)-.46*inner);
 }
 shape.computeVertexNormals();shape.computeBoundingSphere();
 return {full,head,bow,pose(t){
  full.visible=t>=29;sweep.visible=t>=27.74&&t<29;
  if(t<27.74)return;
  if(t<29){
   let arc=s(28.08,28.66,t),peak=s(28.58,29.22,t);
   sweep.scale.set(1.32,1,1);
   sweep.rotation.set(.27+arc*.63-peak*.25,.167-.137*arc+.08*peak,.031);
   sweep.position.set(1.18-.059*arc,2.272-.425*arc+.059*peak,2.58-.135*peak);
   return
  }
  const incline=s(28.12,31.68,t),settle=s(31.57,32.21,t);
  full.rotation.y=.117;
  bow.rotation.x=.23+.526*incline-.015*settle;
  head.rotation.set(.034+.257*incline,-.099+.269*incline,.367-.497*incline);
  for(let {side,bicep,fore,palm} of arms){
   let shoulder=v(side*.644,.914,.063);
   let wrist=side>0?v(.414-.387*incline,.45+.189*incline,.614):v(-.851-.089*incline,-.201+.082*incline,-.299-.551*incline);
   let elbow=joint(shoulder,wrist,v(side*1.21,-1,.129),.638,.624);
   along(bicep,shoulder,elbow);along(fore,elbow,wrist);palm.position.copy(wrist);
   if(side>0)palm.rotation.set(-.246,.063,1.142+.078*incline);
   else palm.rotation.set(-2.131,.67,.362);
   palm.curl(side>0?.18:.474,.06)
  }
 }}
}
