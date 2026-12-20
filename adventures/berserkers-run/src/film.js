// Camera frames are [centre x, centre y, visible width, azimuth, elevation, depth, roll] in metres and radians.
import {T,PI,TAU,cos,sin,s,mix,v} from './forms.js'
import {gold,wood,steel,brown,white,iron,red,ice,ink} from './props.js'
import {chapter,shot as S,C,H,A,P,burst as fx,block,thread,bull,bend,shake,fist,fade,custom,special,t,u,now,L,K,B,E} from './stage.js'
const half=PI/2;
function table(y=.88,x=0,z=.438,w=2.8){
 block(x,y-.055,z,w,.11,.677);
 for(let i of [-1,1])block(x+i*(w/2-.139),y/2-.03,z,.119,y,.251,brown)
}
function talk(id,no,len,label,w='',o={},sound=''){
 const h={knight:1.94,witch:1.826,reaver:1.881,mad:1.93,giant:3.99,goblin:.996}[id]||1.655;
 const sign=id==='hero'?1:-1;
 S(len,label,()=>C(sign*.132,h-.034,(id==='giant'?2.86:1.73)-.27*u,-sign*.086,-.107),()=>{
  let pose={a:1.2,d:sign*.47,tilt:.05*sin(5*t)-.059,gaze:sign*(.073-.132*E(.28,len*.61)),cock:.054*cos(t*3),...typeof o==='function'?o():o};
  if(id==='hero')H(0,w,pose);else A(id,0,w,pose)
 },'.32:'+no+' '+sound)
}
function drink(n,label,w='',healing=true){
 S(2.63,label,()=>C(.048,1.565,2.14-.27*u,.256,-.045),()=>{
  const f=E(.11,.757)-E(1.725,2.42);
  H(0,n,{drink:f,d:.468,tilt:-.429*f,eyes:1-.89*f,cock:.07,welt:n==='ale'&&t<1.41,bite:n==='ambrosia'&&t<1.526});
  if(healing)fx('green',1.446,.007,1.231,.207,.297,.979);
  if(w)P(w,.416,1.131,.018,-.68)
 },'.21:cork .94:gulp 1.37:gulp 1.52:heal')
}
function fallSword(name,x,at,h=.9){
 let f=E(at,at+.55);P(name,x+.16*f,.057+h*(1-f*f)+.097*B(at+.55,at+.86),.267,-1.57*f-.5*(1-f))
}
function rack(x=0){
 block(x,.077,.4,1.454,.153,.624,0xa7765a);block(x,.146,.386,1.436,.042,.603,0xde9f6d);
 P('sabre',x-.412,.211,.427,-1.58);P('stone',x+.597,.141,.688,-.43,.373)
}
function wings(who,x,y,z,bias=0){
 for(let i of [-1,1])for(let j=0;j<5;j++){
  thread(x,y,z,x+i*(.724-.057*j),y+.66-j*.154+bias,z-.222,who,.071)
 }
}
function shadow(x,y,z,q){
 const moving=q!==1;
 const r=A('shadow',x,'',{d:1.47,z,y,run:moving?.97:0,lean:moving?.157:0,tilt:-.081,speed:10.09});
 r.body.scale.set(1.05,1.013,.99);

 r.body.traverse(n=>{if(n.isMesh)n.frustumCulled=false});
 r.body.updateMatrix();
 r.body.matrixAutoUpdate=false;
 r.body.matrix.premultiply(new T.Matrix4().makeScale(1,1,.026));
 r.body.matrix.setPosition(x,y,z);r.body.matrixWorldNeedsUpdate=true
}
function dash(w,x0,x1,x2,hit,o={}){
 let f=E(0,hit+.13),sw=E(hit-.31,hit+.281);
 return H(mix(x0,x1,f)+(x2-x1)*E(hit+.13,hit+.84),w,{run:1-E(hit-.21,hit+.24),swing:sw,twist:.526*sin(TAU*sw),lean:.18,split:.164,...o})
}
function strike(at,x,y,kind='blood',z=.21,size=.6){
 fx(kind,at,x,y,z,size,.686);shake(at,.59)
}
function run(w,label,roomX=0){
 S(1.79,label,()=>C(L(-.72,.85),1.06,5.03,-.37,.083),()=>H(L(-3,3),w,{run:1,d:1.55,a:2.49,lean:.121}),'0:run')
}
function applause(len,label,end=false){
 let stamps=end?[2.12,2.9,3.71,4.51,5.24,5.99,6.68,7.32]:[.31,1.06,1.816,2.57];
 S(len,label,[0,0,1],()=>{
  let {set,seats}=special();set.scene.visible=false;seats.scene.visible=true;
  let idx=stamps.findLastIndex(x=>t>=x),q=idx<0?.5:(t-stamps[idx])/((stamps[idx+1]??len)-stamps[idx]);
  const rise=end?E(.31,1.78):0;
  const view=seats.pose(20.55+.73*q);
  for(let h of seats.hands)h.position.y+=.271*rise;
  if(end){
   seats.witness.visible=true;seats.witness.position.y=-.087+.346*rise;
   view.eye=v(-.25-u*.251,-.197-.223*u,1.91+2.122*u);view.aim=v(0,.044+.264*rise,.047);
   for(let i of [-1,1]){
    let hand=seats.hands[i<0?0:1].position;
    thread(i*.168,-.156+.183*rise,-.091,hand.x,hand.y,.039,0x191826,.064);
    thread(i*.184,-.166+.197*rise,-.081,i*.178,-.012+.337*rise,-.222,0x191826,.078)
   }
   fade(1-E(len-1.72,len-.104))
  }
  custom(view)
 },stamps.map(a=>a+':clap').join(' '))
}

chapter('Bull pen','pen')
S(1.46,'Come out of the bow',()=>C(.1,1.33,6.62-u*1.5,-.068,-.041),()=>{
 bull(.522,-1.98,.74-.52*E(0,1.31),0,.117-.619*E(0,1.46));
 H(-.53,'',{d:.4+1.87*E(.21,1.15),tilt:-.2+.76*E(.14,.61),duck:E(.672,1.453),lean:.22*E(.58,1.33)})
 P('shiv',-.366,.041,.12,-1.54)
},'.66:step')
S(1.12,'The shiv in the sand',[0,.101,.981,.159,.314],()=>{
 let up=E(.544,1.109),y=.056+.445*up;
 P('shiv',-.139,y,0,-1.51+up);
 fist(-.157,y+.078+.381*(1-E(0,.501)),.028,PI,.151+E(.34,.64));fx('dust',.516,-.143,.033,0,.231,.539)
},'.48:sand .59:draw')
S(2.51,'Ride the horn into the jaw',()=>C(.05,1.683+.536*E(.58,1.44),7.69-1.62*u,.16,-.076),()=>{
 let rise=E(.735,1.536),sw=E(1.15,1.496);
 bull(1.322,-.234,.283+.478*B(0,1.572),0,-1.046);
 H(-2.388+2.18*E(.027,1.066),'shiv',{run:1-rise,y:rise*.959,a:.88-1.56*sw,thrust:sw,lean:.171-.34*rise,tilt:-.38,bank:-.287*rise});
 strike(.788,-.48,1.134);strike(1.44,.205,2.49)
},'.04:run .69:whoosh .79:hit .89:46 1.41:cut 1.52:roar')
S(2.98,'Down together. Work the blade loose',()=>C(.351,1.525-1.02*E(.06,.85),6.8-2.32*u,-.16,.136),()=>{
 let f=E(.04,.75);
 bull(.813,-.613,.36,f,-.619);
 H(-.265+.533*f,'shiv',{y:.85*(1-f),duck:f,lean:.329+.281*f-.549*E(1.491,2),a:2.771-E(1.569,1.971)*2,tilt:.4-E(2.19,2.84)*.84});
 fx('dust',.654,.353,.191,.212,1.28,1.375);shake(.67,1.45)
},'.69:crash 1.711:cut 2.12:whistle')
S(2.41,'Tusks at knee height',()=>C(-.05,.522,4.621-1.079*u,0,.03),()=>{
 H(-1.141,'shiv',{d:1.29,tilt:.473,split:.133});
 A('boar',1.584,'',{d:-1.51,paw:.74*B(.1,.68)+.74*B(.83,1.42)});
 fx('dust',.48,.995,.053,.23,.33);fx('dust',1.26,.995,.053,.23,.331)
},'.38:sand .91:growl 1.19:sand')
S(2.03,'Back into a trough',[0,1.089,4.99,.43,.195],()=>{
 H(.523-1.024*E(0,1.27),'shiv',{run:.843*(1-E(.91,1.38)),tilt:.67*E(1.16,1.61),gaze:-.784*E(1.24,1.822)});
 block(-1.341,.331,.022,.863,.653,1.635,brown);block(-1.344,.674,.022,.76,.045,1.531,0x459498);
 P('flask',-1.261,.769+.026*sin(t*11),.456,.771+.15*cos(t*6))
},'.1:step .59:step 1.15:thud 1.23:water')
drink('flask','Teeth to cork. The first elixir')
S(1.55,'The tear in the shirt remains',[0,1.161,1.107,.216,.04],()=>{
 H(0,'',{d:.156,tilt:.4,R:[-.051,.202,.19]});block(-.025,1.078,.154,.21*(1-E(.11,1.06))+.001,.015,.012,red,.295);
 fx('green',.11,0,1.12,.16,.212,1.1)
},'.1:heal')
S(1.32,'The charge',()=>C(.09,.618,4.566-2.132*u,-.351,-.1),()=>{
 A('boar',L(1.66,-.31),'',{d:-.573,z:L(-1.513,1.024),run:1});
 fx('dust',.094,1.132,.072,-.74,.693,1.07)
},'0:growl .23:run .92:whoosh')

chapter('Vaulted walk','vault')
S(2.25,'The tusks wedge in the arch',()=>C(.139,1,5.65-.72*u,.1,.017),()=>{
 H(-1.93+1.22*E(0,.85),'shiv',{d:1.497,run:1-E(.81,1.14),lean:-.12});
 A('boar',2.643-1.53*E(0,.91),'',{d:-1.297,run:1-E(.77,.96)});
 for(let j of [-1,1])block(.457,1.32,.423*j,.332,2.774,.257,0x937864);
 fx('dust',.88,.453,.662,.565,.854);shake(.915,1)
},'.07:run .89:crash 1.22:growl')
S(2.487,'A black spear through the vault',()=>C(0,1.383+.342*u,3.7,-.44,-.276),()=>{
 H(-.448,'shiv',{tilt:-.782*E(.48,1.17),lean:-.25*E(.495,.98)});
 P('spear',.762,4.73-1.664*E(.12,.62),.12,2.59)
},'.32:whoosh .614:metal 1.37:whistle')
S(2.017,'The whistle under the visor',()=>C(.1,2.111,1.833-.526*u,-.774,-.33),()=>A('ash',0,'spear',{tilt:.48,a:2.41,thrust:.674}),'.101:whistle')
S(1.693,'Beyond its point',[.21,.585,2.373,.232,.452],()=>{
 P('bench',.13,.416,-.156);P('scimitar',-.246,.619,-.191,-1.56);P('spear',-1.65,2.082,.617,-2.514)
},'.645:glint')
S(2.981,'Run straight at the tusks',()=>C(L(-.437,.285),1.04+.34*B(.72,2.04),5.56,.151,.136),()=>{
 A('boar',1.01,'',{d:-1.32,down:E(1.216,2.079)});
 let sw=E(.828,1.251);
 dash(t<1.25?'shiv':'',-2.751,-.314,.767,1.17,{y:.517*B(.887,1.779),bank:-2*PI*E(1.393,2.606),duck:.68*E(1.968,2.77)});
 strike(.856,-.659,.654);strike(1.153,.53,.862);if(t>1.25)P('shiv',.636,.851-.5*E(1.258,2),.275,2.77)
},'0:run .85:hit 1.2:cut 1.788:crash 2.43:thud')
S(2.43,'Across the stone bench',[.094,1.052,4.618,.242,.148],()=>{
 P('bench',-.066,.407,.24);
 H(.221,'scimitar',{duck:1-E(.22,1.681),lean:.344*(1-u),a:1.656-1.44*E(.517,1.766),tilt:-.662*E(1.661,2.4)})
},'.37:draw .93:whistle')
S(3.61,'The moving vault',()=>C(0,L(3.13,1.871),L(6.46,3.946),-.361,-.287),()=>{
 A('wyrm',0,'',{d:.12,z:-.84,snap:1.344*E(.55,3.2),open:.016+1.021*E(1.823,3.36)});
 for(let i=0;i<5;i++)fx('dust',i*.365,i*.453-1,3.677,-.306,.72,1.542)
},'.1:rumble 1.72:stone 2.32:roar')
talk('hero',1,2.32,'Both hands on the hilt','scimitar',()=>({two:true,tilt:-.35,R:[-.14,.369+.497*E(.01,1.41),.315],a:-.316}))
S(3.982,'Two cuts skate off its scales',()=>C(-.211,1.366,6.259-1.642*u,-.315,.031),()=>{
 A('wyrm',1.341,'',{d:-1.455,snap:.868*B(.15,1.715)+.92*B(1.935,3.72),open:.462});
 let sw=E(.692,1.33)-E(1.477,2.131)+E(2.29,2.92);
 H(-2.99+2.38*E(0,1.14),'scimitar',{run:1-E(.69,1.207),swing:sw,two:true,tilt:-.394,twist:.41*sin(t*5)});
 strike(1.026,.194,1.735,'spark');strike(2.57,.263,1.615,'spark')
},'0:run .71:whoosh 1.02:metal 2.32:whoosh 2.6:metal 3.08:hiss')
S(3.49,'A smaller sound. Jaws open',()=>C(.086,1.646,4.617-.631*u,-.119,-.197),()=>{
 H(-.19,'scimitar',{two:true,a:-.436,alert:1,tilt:-.56,cock:-.11,lean:-.16});
 A('wyrm',-.21,'',{d:-.056,coil:E(0,1.018),scale:.882,open:E(1.493,2.466)});

},'.06:hiss .81:squeak 1.94:growl')
S(2.23,'The third swing',[0,1.48,4.873,.24,-.045],()=>{
 H(-.53,'scimitar',{two:true,swing:1-E(.31,.894),lean:-.243});
 A('wyrm',1.015,'',{d:-1.362,snap:.964,down:E(.641,1.835)});
 strike(.661,.233,1.743,'blood',.375,1.19);fx('green',1.063,.048,1.504,.126,.842)
},'.411:whoosh .683:cut .82:roar 1.78:crash')

chapter('Royal stair • the shadow','stair')
S(2.88,'Blood and scales down the stair',()=>C(.04,1.57-.921*E(0,2),5.6,.44,.312),()=>{
 H(-1.317+1.481*E(0,2.06),'scimitar',{y:1.082*(1-E(.4,2)),bank:-TAU*E(.016,1.933),duck:E(1.36,1.99),lean:.256,z:-1.821+1.832*E(.29,2)});
 rack();fx('blood',1.242,-.556,.971,0,.689);fx('green',1.531,-.39,.806,.215,.812)
},'.11:thud .764:thud 1.52:hit 1.91:stone')
S(2.077,'A brass hilt on the chipped step',[0,.232,1.804,.15,.564,.453],()=>{
 rack();fist(-.121,.426,.163,-2.908,.134);fx('spark',.83,-.318,.219,.467,.127)
},'.767:glint')
S(2.7,'Through the banister',()=>C(.124,1.405,4.721,-.18,.089),()=>{
 for(let i=0;i<6;i++)block(.245,1,-1+i*.337,.071,2.091,.079,0x846756);
 H(-.478,'scimitar',{duck:B(.36,2.65),lean:.178});
 A('specter',1.396-1.012*E(.193,2),'',{reach:1,d:-1.39,y:.059*sin(t*4)});
 fx('mist',.516,.273,1.356,.281,.575,1.241)
},'.232:mist .607:whoosh')
S(2.86,'One hair from a shadow',[.126,1.51,3.858,.021,.015],()=>{
 shadow(-.746,.028,-.211,1);
 A('witch',.826,'',{d:-1.3,R:[.083,.528,.565],tilt:.146});
 thread(-.543,1.812,-.213,-.22+.47*E(.96,1.322),1.546,.069,ink,.009)
},'1.23:pluck 1.42:44')
S(2.587,'Over, under, through',[0,1.35,.739,.117,.08],()=>{
 fist(.157,1.241,0,.842,[.04,.33,.911,1.15],1.346,0xb494ac);P('thread',-.054,1.372,.018,TAU*u,1.071,.63);
 thread(-.056,1.376,0,-.14,1.413,.031,ink,.017)
},'.511:thread 1.755:thread')
S(3.34,'No breath. Spear level',[.286,1.36,6.574,-.18,.071],()=>{
 A('ash',1.948,'spear',{a:.04+1.534*E(.204,1.521),two:true,d:-1.48});
 H(-1.684,'scimitar',{lean:.223+sin(t*8)*.038,tilt:-.094,L:[.073,.531,.127],alert:1})
},'.219:metal .971:heart 1.884:heart 2.632:heart')
S(2.427,'His shadow gets there first',()=>C(L(-.743,.974),1.03,5.381,.128,0),()=>{
 shadow(-2.347+4.414*E(.1,1.748),.079,-.771,10*t);
 H(-2.347+4.414*E(.667,2.32),'scimitar',{run:1,d:1.56,a:-.349})
},'.08:heart .674:run 1.391:heart 2.039:heart')
S(3.634,'Run himself up the shaft',()=>C(.011,1.48,6.585-u*1.58,-.31,-.042),()=>{
 A('ash',1.488,'spear',{d:-1.519,a:1.681,two:true});
 H(-2.914+2.37*E(.14,.852)+1.385*E(1.71,3.487),'scimitar',{d:1.563,lean:.174,run:1-E(.693,1.013),a:1.91-.38*u,alert:1,y:.115*u});
 strike(.777,-.651,1.444)
},'.731:hit .913:46 1.62:heart 2.218:scrape 2.85:heart')
S(2.667,'An empty crown',()=>C(.194,1.701-1.4*E(.639,2.469),4.731-2*u,.044,.16),()=>{
 H(-.612,'scimitar',{swing:1-E(.017,.667),tilt:-.224});
 if(t<1.226)A('ash',.783,'',{scale:1-E(.459,1.229)});
 fx('ash',.453,.784,1.45,.254,.967,1.53);fx('ash',.608,.57,.426,.241,1,1.882);
 if(t>.372)P('ashCrown',.648-.89*u,2.497*(1-E(.489,1.566))+.151+.399*B(1.54,2),.36,-7*u,1,1.406)
 fallSword('spear',-.418,.549,1.49)
},'.244:whoosh .421:cut .697:ash 1.54:bell 1.89:metal 2.338:metal')
talk('hero',2,2.628,'Stagger free','scimitar',{alert:.68,lean:.124})
S(2.115,'The Queen corrects him',()=>C(.026,1.662,2.371-.66*u,-.125,-.09),()=>{
 A('witch',.067,'',{d:-.299,R:[.264,.628,.311],tilt:-.163});P('thread',.248,1.64,.416,-.371,1-.57*E(1.789,2.07))
},'.224:3 1.72:heart 1.914:thread')
S(2.664,'The swing is already moving',()=>C(.068,1.189,5.559,-.094,.055,0,.09),()=>{
 let swing=K(0,.04,.688,.424,1.333,.495,1.804,1);
 H(-2.342+1.864*E(.13,.816),'scimitar',{swing,lean:.317*E(.8,2.12),run:1-E(.342,.894),eyes:1-E(.842,1.545),duck:.496*E(1.734,2.53)});
 A('witch',.873,'',{down:E(1.572,2.537)});strike(1.51,.754,1.192)
},'.06:run .622:heart 1.431:whoosh 1.52:cut 2.349:thud')
S(2.38,'The knot and the last rattle',[0,.165,1.177,.218,.378],()=>{
 P('thread',-.211,.037+.751*(1-E(.079,.776)),.071,1.383,1,1.24);
 P('ashCrown',.934-.864*E(0,1.667),.115+.053*cos(19*t)*(1-u),0,-5*u,1,.862*(1-E(.443,1.919)))
},'.27:metal .74:bell 1.28:metal 1.67:tap')
S(6.707,'Hold the silence. One beat',()=>C(.023,1.085+.332*E(3.966,6.6),2.236-.444*u,.241,.027),()=>{
 let thump=B(3.45,3.976),f=E(3.509,4.226);
 H(0,'scimitar',{d:.437,a:2.106,duck:.763-.375*f,tilt:.337-.65*f,lean:.398-.327*f-.149*thump,eyes:f,alert:f});
 shake(3.477,.4)
},'3.475:heart:1.55 3.836:breath 4.968:breath 5.549:42')
talk('hero',4,2.669,'Steady the point','scimitar',{smile:.56,thrust:.685,lean:.122})
S(2.129,'The same laugh, the same catch',[.123,1.747,2.75,-.271,-.121],()=>{
 A('specter',.172,'',{d:-.397,y:.061*sin(t*8),tilt:-.255*B(0,1.822)});fx('mist',.27,.336,1.601,.242,.471,1.392)
},'.212:42')
S(3.711,'Three ribbons of mist',()=>C(0,1.106,5.602,.12,.049),()=>{
 const sw=E(.134,.782)-E(.929,1.622)+E(1.767,2.379);
 H(-1.8+1.612*E(0,2.34),'scimitar',{swing:sw,smile:1,twist:.451*sin(t*5)});
 if(t<2.76)A('specter',.542+.452*u,'',{scale:1-E(2.113,2.746)});
 for(let a of [.491,1.289,2.169])fx('mist',a,.714,1.54,.27,.864,1.41)
},'.23:whoosh .472:mist 1.16:whoosh 1.33:mist 1.992:whoosh 2.11:mist 2.204:45')

chapter('Armoury','arms')
S(2.451,'The tail on the beam',()=>C(0,L(1.461,2.53),6.371,.02,-.143),()=>{
 block(-1,1.587,-.456,.273,3.392,.283);block(0,3.365,0,7,.255,.22);
 shadow(L(-2,.61),L(.05,1.49),-.286,10*t);
 A('fiend',.822,'',{y:3.342,bank:PI,d:-.6,reach:1});
 thread(.81,2.397,.136,.546,3.58,.13,red,.072);wings(0x86262a,.728,2.193,0)
},'.066:run 1.535:hiss')
S(2.933,'The Fiend drops before its tail',[.06,1.428,6.962,-.161,.03],()=>{
 let a=E(.016,.853),f=E(.931,1.446);
 dash('scimitar',-3.174,-.45,2.92,.92,{swing:1-E(.633,1.116),duck:.58*B(.11,1.22)});
 A('fiend',.449,'',{y:3.36-.831*a-2.24*f,bank:PI-.775*a-.784*f,d:-.458,reach:1});
 thread(.516,2.335-.752*a-1.24*f,.046,.714,3.611-3.422*E(1.86,2.488),.016,red,.043);
 strike(.934,.032,1.428);fx('dust',1.436,.927,.03,.33,.78)
},'0:run .75:whoosh .91:cut 1.416:thud 2.3:tap')
S(3.123,'Dead arm. New blade',[.136,1.016,4.961,-.29,.076],()=>{
 block(1.189,1.591,0,.251,3.422,.219);
 H(-.48+.726*E(.917,1.879),t<.755?'scimitar':t<2.029?'':'cutlass',{a:t<1?2.47:1.55-E(2.02,3),tilt:.417,bite:true,reach:E(.977,1.831),lean:.193});
 if(t>.74)fallSword('scimitar',-.319,.757);
 if(t<2.029)P('cutlass',.814,1.199,0,-1.621)
},'.682:46 1.171:metal 2.164:draw')
drink('potion','The red potion frees his shoulder','cutlass')
S(2.675,'A club through the shelf',()=>C(0,1.569,5.697+.393*u,.209,.01),()=>{
 H(-.715-.89*E(.734,1.352),'cutlass',{duck:.791*B(.286,1.844),gaze:.37,cock:.149*sin(t*4)});
 A('brute',1.567,'club',{swing:E(.23,.893),d:-1.377});
 A('viper',1.348,'',{d:-1.172,y:1.802,z:.198,scale:.843});
 if(t<.726)block(-.226,1.42,.294,1.041,.099,.369);
 fx('wood',.712,-.187,1.384,.272,1.159,1.35);shake(.721)
},'.358:whoosh .729:crash 1.42:hiss')
S(2.15,'Room for the Viper',[.224,2.053,2.938,.19,-.086],()=>{
 A('brute',.658,'club',{d:-.504,a:-.41,cock:-.364*E(.537,1.381)});
 A('viper',.149,'',{d:-1.009,y:1.836,z:.417,scale:1.002,open:.597+.589*u})
},'.223:hiss 1.311:growl')
S(2.681,'Inside the club',[.166,1.358,6.846,.151,.03],()=>{
 let f=E(1.077,2.13);
 dash('cutlass',-2.481,.066,.031,.969,{swing:null,thrust:E(.363,.98),duck:.482});
 A('brute',1.113,'club',{d:-1.491,swing:E(.46,1.223),down:f});
 A('viper',.811+f,'',{y:1.793-1.74*f,z:.311});
 strike(.972,.862,1.219);shake(2.03,1.138);fx('dust',2.009,1.713,.069,.074,.724)
},'.221:run .769:whoosh .963:cut 1.153:46 2.025:crash')
S(2.274,'The leap and the ankle',[.253,.535,2.773,.045,.061],()=>{
 let f=B(.16,1.387);
 H(-.477+.709*E(.118,1.391),'cutlass',{d:.459,y:.696*f,duck:.33*B(1.32,1.966)});
 A('viper',1.339-.74*E(.179,1.323),'',{d:-1.593,y:.485*B(.23,1.28),snap:.16,down:E(1.182,1.354)});
 strike(1.104,.167,.406,'blood',.223,.234);fx('dust',1.328,.334,.126,.246,.4)
},'.041:hiss .32:whoosh 1.148:hit 1.368:crunch')
S(2.351,'Measure the two blades',()=>C(L(-.272,.422),.942,3.173+.975*u,.131,.415),()=>{
 for(let j of [-1,1])P('barrel',.283+j*.574,.397,.39);
 P('great',-.567,.884,.377,-1.571);H(-1.003,'cutlass',{a:1.081,tilt:.42,gaze:.315*E(.241,1.159)})
},'.26:breath 1.181:glint')
talk('hero',5,3.307,'A good blade','cutlass',{tilt:.247,cock:.093,smile:.34,a:.947})
S(2.789,'It takes both hands',[0,1.029,5.783,.29,.021],()=>{
 for(let j of [-1,1])P('barrel',.387+j*.57,.397,.574);
 fallSword('cutlass',-1.512,.034);
 H(-.604,t<1?'':'great',{a:1.619-1.36*E(1.066,2.509),two:true,duck:.55*B(.261,2.449),lean:-.139*E(1.291,2.41),reach:E(.313,1)});
 if(t<1)P('great',-.414,.886,.592,-1.57)
},'.537:metal 1.225:scrape 1.966:46')

chapter('Royal stair • the return','stair')
S(3.292,'The same sabre. The blades behind him',()=>C(.13,.42+.672*E(.26,2.86),L(2.32,6.556),.36,.315,.172),()=>{
 rack();H(-1.183,'great',{a:1.072,two:true,tilt:.531-.61*u,gaze:-1.18*E(.831,2.667)});
 P('cutlass',.375,.073,-.254,-1.341);P('scimitar',.573,.325,-1.496,-1.344);A('boar',1.394,'',{down:1,z:-1.884,y:.578,d:-.761});P('shiv',1.413,1.131,-1.721,2.76);
 P('jug',1.753,.239,.568)
},'.127:step .752:step 1.953:heart')
S(2.825,'The torches bow to the intake',()=>C(.28,1.116,6.19-.988*u,.072,.006),()=>{
 bend(1.203*E(0,1.92));
 H(-1.492,'great',{two:true,tilt:.147,lean:-.181*E(.62,1.638)});
 A('banshee',1.841,'',{lean:-.224*u,gape:E(.292,2.307),y:.233*u});
 A('hound',1.179-1.645*E(1.013,2.456),'',{run:1,d:-1.53,y:.113*B(1.671,2.48),z:.346,scale:.745});
 P('jug',.19,.243,-.27)
},'.137:inhale 1.44:growl 2.141:snap')
talk('hero',6,3.812,'Shaking on the hilt','great',()=>({two:true,a:.798+.052*sin(t*39),tilt:.381-.411*E(2.395,3.071),look:-.606}))
S(1.729,'The side door',[0,1.197,5.846,-.111,.072],()=>{
 H(-.543-2.775*E(.088,1.717),'great',{d:-1.56,run:1,lean:.274});P('door',-.96,0,.67,0,1,0,-1.353*(1-E(.657,1.419)));shake(1.42)
},'.026:run 1.381:slam')

chapter('Stone gallery','stone')
S(2.827,'Red dust from the hinges',[0,1.377,3.432,.238,.033],()=>{
 P('door',-1.153,0,-.633);H(-.053,'great',{a:1.341,cock:.11,duck:.362,eyes:.153+.83*E(1.112,2.62)});
 for(let i=0;i<7;i++)fx('wood',.1+i*.17,sin(i)*.658,2.483,.169,.528,1.388);
 shake(.171,.989)
},'.09:scream .214:rumble 1.54:sand')
S(3.324,'The bench and the dagger',()=>C(.239,.313+1.616*E(.3,3),2.601+6.942*E(.321,3.14),-.183,.27-.354*u),()=>{
 let f=E(.1,2.174);
 A('cyclops',.53,'',{d:-.295,duck:.88*(1-f),R:[.271,.266+.644*f,.377],L:[-.271,.266+.644*f,.377]});
 P('bench',.339,.584+2.667*f,.721,0,1.44);P('dagger',-.118,.054,.677,-1.455);fx('spark',.187,.167,.045,.672,.252)
},'.17:glint .731:rumble 1.731:growl')
S(2.678,'A silhouette peels off the wall',[.217,1.262,6.46,.198,.054],()=>{
 H(-.067,'great',{two:true,a:.615,gaze:-.77*E(1.413,2.232)});
 A('shade',-1.843+.859*u,'',{z:-1.321+1.499*u,reach:E(.388,2.091),d:1.37});
 A('mad',1.342,'crossbow',{z:-.668,thrust:.517,a:1.683})
},'.321:mist 1.331:ratchet')
talk('mad',7,3.925,'Trying to miss','crossbow',()=>({a:1.647,thrust:.348,lean:.172,list:.216*sin(t*3.219),cock:.162}))
talk('hero',8,1.965,'Set the feet','great',{two:true,a:.871,tilt:.08})
S(2.895,'The bench finishes the job',()=>C(.314,1.775-.733*E(.832,2.332),8.995-u*2.141,.048,.127),()=>{
 let f=E(.841,1.875),b=E(1.181,2.134);
 A('cyclops',1.189,'',{down:f,d:-.681,R:[.25,.914,.283],L:[-.25,.914,.283]});
 P('bench',1.143+1.643*b,3.281-2.951*b,.42,.531*B(1.312,2.308),1.439);
 dash('great',-2.643,-.776,-.781,.757,{duck:.686,two:true});strike(.935,.802,.792);
 fx('dust',2.055,2.14,.333,.159,1.28);shake(2.104,1.6)
},'.11:run .581:whoosh .916:cut 1.83:thud 2.113:crash')
S(2.361,'Through the Shade, hem to hood',()=>C(0,1.079,5.657,-.147,.066,.081,-.131+.188*u),()=>{
 let f=E(.602,1.302);
 H(.437,'great',{d:-1.445,swing:1-E(.2,.997),two:true});
 if(f<.921)A('shade',-.679,'',{d:1.317,scale:1-f});A('mad',-1.329,'crossbow',{d:1.322,z:-1.557});
 for(let i of [-1,1])fx('ash',.548,-.659+i*.281,1.13,.154,1.181,1.714)
},'.388:whoosh .615:mist 1.139:ash')
talk('mad',9,3.283,'Straight down the crossbow','crossbow',{d:.012,thrust:.682,a:1.488,side:-1,tilt:.093,cock:-.054})
S(2.558,'The bolt goes high',[.062,1.285,6.046,.012,.096],()=>{
 H(-.787,'',{d:1.184,duck:E(.271,.798),lean:.486*E(.348,1.061)});
 fallSword('great',-1.782,.051);
 A('mad',1.953,'crossbow',{d:-1.542,thrust:.678,a:1.529,lean:-.13*B(.44,.983)});
 if(t>.498&&t<1.044)P('bolt',1.132-5.229*E(.507,1.076),1.694,.17,1.575);
 P('dagger',-.451,.066,.381,-1.478)
},'.462:bow .653:metal .732:whoosh 1.232:thud')
S(1.155,'Bloody fingers close',[0,.115,1.194,.007,.428],()=>{
 let h=.061+.383*E(.613,1.18);P('dagger',-.155,h,0,-1.473);fist(-.147,h+.063+.268*(1-E(0,.355)),.052,2.935,.918*E(.131,.621),1,0x9d5040)
},'.319:tap .816:draw')

chapter('Processional hall','hall')
S(3.562,'The hooked knife and the crystal point',()=>C(.14,1.174,6.45,.412,.094),()=>{
 H(-2.276+.949*E(.054,.825),'dagger',{run:1-E(.488,.949),alert:1});
 A('goblin',1.928-1.547*E(.446,2.291),'knife',{run:.843,duck:.151,lean:.183});
 A('ice',1.651,'icicle',{length:.046+E(1.091,3.3),z:-.394,a:.243});
 for(let i=0;i<6;i++)fx('ice',1.312+i*.24,1.103,1.623+i*.329,.051,.226,.717)
},'.056:run .852:step 1.223:freeze')
S(2.702,'An enormous fist. A familiar ratchet',()=>C(0,2.17,11.493,-.153,-.053),()=>{
 A('giant',1.993,'',{R:[.32,.416+.447*E(.285,1.677),.32]});
 H(-.794,'dagger',{tilt:-.811,gaze:-1.189*E(1.493,2.351)});A('mad',-2.835,'crossbow',{d:1.1,z:-.624,a:1.11+.141*sin(t*12)})
},'.32:growl 1.438:ratchet 2.032:ratchet')
talk('mad',10,3.534,'Another big fellow','crossbow',{tilt:-.544,d:.544,a:1.231})
talk('hero',11,1.984,'A very small dagger','dagger',()=>({a:.102,R:[-.21,.399,.213],tilt:.252,gaze:-.563*E(1.18,1.744)}))
S(2.227,'Velvet in the King’s face',[-.05,1.187,5.834,-.096,.079],()=>{
 H(.148-4.475*E(.067,1.394),'dagger',{run:1,d:-1.49});
 A('mad',.463,'crossbow',{z:-.782,a:1.628});
 for(let j=0;j<7;j++)block(1.749+.208*j-1.912*E(.53,1.289),1.614,-.344,.253,3.66,.117,j%2?0x8e2440:0x642137,-.152*B(.747,1.571));
 A('goblin',1.652,'knife',{reach:1})
},'.097:run .741:whoosh 1.447:12')
S(2.733,'Whose left?',[.43,1.601,3.577,.003,.04],()=>{
 A('mad',.313,'crossbow',{a:1.492,cock:.256*E(1.209,2.111),gaze:.374*cos(t*4)});
 block(.941,1.633,.285,1.145,3.32,.117,0x78223a,.075*sin(t*4))
},'.13:13')

chapter('Orchestra pit','pit')
S(2.915,'The last step is wet',()=>C(.079,1.31-.78*E(0,2.36),L(5.842,3.419),-.142,.223,.44),()=>{
 for(let i=0;i<7;i++)block(-.972-.268*i,.098+i*.192,-.112,.42,.215+i*.38,.724,iron);
 H(-2.439+2.456*E(.079,2.169),'dagger',{run:1-E(1.966,2.396),z:.577*u,d:1.281,y:1.407*(1-E(0,2.03))});
 fx('water',1.91,.069,.041,.491,.548)
},'.061:run .958:run 1.942:water')
S(3.805,'A drowned fiddle and three notes',()=>C(.123,.238,1.922,.132,.607,1.324),()=>{
 P('fiddle',.184,.127,1.442,.312,.811,1.573);
 P('bow',.094+.317*cos(3*t),.171,1.487,1.472,1.44,1.517);
 fx('water',.14,-.121,.063,1.361,.25)
},'.232:fiddle 1.124:song')
S(3.754,'Her smile keeps opening',()=>C(.091,.65,2.828-u*1.357,-.1,.241,.898),()=>{
 A('siren',.146,'',{d:-.35,y:-1.91+.758*E(.022,1.61),z:.87,gape:1.1*E(1.426,2.601)+.712*E(2.751,3.647),cock:.14});
 fx('water',.344,.103,.057,.926,.791,1.294)
},'.3:water 1.396:song 2.883:hiss')
S(2.211,'Onto the sloping boards',[0,.695,3.408,.362,.255],()=>{
 H(-.467,'dagger',{duck:1-E(.514,2.043),y:-.49*(1-E(.12,1.066)),tilt:.313});
 P('tonic',1.593-1.814*E(0,1.979),.094,.181,1.574,1.321,0,7*t)
},'.11:water .415:thud 1.446:glass')
drink('tonic','A gulp becomes the fourth note','dagger',false)
S(2.881,'In the water, a second set of fangs',()=>C(.075,1.434,3.429,.547,.187),()=>{
 H(-.263,'dagger',{tilt:.543,gaze:.68*E(.931,2.4)});
 let y=2.991-1.27*E(.146,2.549);
 A('spider',-.571,'',{z:-.38,y,d:1.342,scale:.842});thread(-.585,3.52,-.382,-.571,y,-.38,white)
},'.061:song .884:gulp 1.42:thread')
S(1.763,'Silk in reflection',[.002,.046,2.216,.176,.876,1.225],()=>{
 A('spider',.022,'',{z:1.327,y:.097,d:.131,bank:PI,scale:.929});
 for(let j=0;j<12;j++)block(.031+.088*sin(t*3+j),.146,.903+.098*j,.77,.004,.021,0x246684)
},'.116:drip 1.214:stinger')
S(2.644,'The song cuts off',[.054,1.194,4.91,-.144,.117],()=>{
 let lunge=E(.141,.846),f=E(1.413,2.317);
 H(-.708,'dagger',{L:[.105,.371,.601],thrust:E(.97,1.366),lean:.124,alert:1});
 A('siren',1.582-1.37*lunge,'',{y:-.812+.658*lunge-1.957*f,z:.483,d:-1.213,gape:1-E(.634,.9)});
 strike(.847,.028,1.375);strike(1.312,.218,1.32);fx('water',2.014,.563,.096,.721,.68)
},'.065:song .267:water .799:snap 1.294:cut 2.041:water')
S(2.191,'Between the boots',()=>C(.127,1.53-1.375*E(.202,1.391),L(3.936,1.64),.056,.32,.213),()=>{
 let f=E(.425,1.146);
 H(0,t<1.041?'dagger':'',{duck:f,d:1.429*(1-f),swing:f,stance:.174,lean:.472*f});
 A('spider',0,'',{y:1.941-1.847*E(.087,.976),z:.206,d:.172,dead:t>1.046,scale:.52});
 if(t>=1.041)P('dagger',0,.413,.225,3.115);
 strike(1.029,0,.196,'ash',.35,.341)
},'.28:whoosh 1.033:crunch 1.072:tap')
S(2.97,'A red trail to amber',()=>C(-.4+u*.777,.261,1.638,.089,.518,.167),()=>{
 thread(-1.381,.042,.123,-1.38+1.768*E(0,2.173),.036,.172,red,.027);
 P('nectar',.411,.181,.14,.072,1.658);fx('spark',2.167,.432,.234,.216,.145)
},'.197:drip .767:drip 1.618:drip 2.271:glint')

chapter('The bar','bar')
S(2.83,'Swinging doors and a wall of bottles',()=>C(0,1.335,L(2.323,6.588),.126,-.041),()=>{
 H(-.11,'nectar',{d:.118,z:-1.241+1.482*E(.096,2.326),run:.61*(1-E(1.326,2.206)),smile:E(1.468,2.182),tilt:-.297});
 for(let i of [-1,1]){let door=P('door',1.141*i,.23,-.381,0,.506,0,i*1.271*E(.11,1.343));door.scale.x=-i*.516}
},'.295:creak .53:step 1.181:step 2.026:43')
S(3.913,'Empty, empty, dust, a dead fly',()=>C(L(-1.541,1.671),1.264,2.853,.115,.14,.293),()=>{
 table(1,-.04,.299,6);
 for(let i=0;i<4;i++){
  const x=i-.5*3,q=E(i+.016,i+.517)-E(i+.63,i+.99);
  P('empty',x,1.18+q*.263,.379,-2.826*q,1.648);
  if(i===2)fx('dust',2.436,.574,1.232,.451,.186,.526)
 }
 block(1.584,1.028,.429,.046,.026,.021,ink,.34);fist(L(-1.73,1.454),1.364,.19,-1.733,.86)
},'.19:glass 1.168:glass 2.21:glass 2.52:sand 3.098:glass 3.654:tap')
function bottles(){
 table(.97);P('ambrosia',.031,1.13,.416,0,1.057);P('cordial',.314,1.098,.419,0,1.255);P('nectar',-.232,1.093,.431,0,1.217)
}
S(2.13,'Only two survivors',[.023,1.17,1.51,-.302,.116,.391],()=>{bottles();fx('spark',.642,.042,1.137,.539,.15)},'.198:glass .72:glint')
S(7.325,'A tavern at last',()=>C(-.1,1.444,3.456-1.61*u,-.19,.068),()=>{
 H(-.211,'dagger',{tilt:.308-.5*E(3.481,4.654),d:.239,a:2.265,smile:.53,look:sin(2*t),cock:.081*sin(3*t),L:[.288,.181+.15*B(4.269,6.77),.339]});bottles()
},'.272:14 4.26:15')
S(2.988,'No daggers at the bar',()=>C(.148,1.532,2.725-u*.908,.143,.089),()=>{
 block(.367,1.266,-.198,1.419,2.707,.18,brown);
 P('sign',.362,1.51,.018);P('dirk',.365,1.776,.287,0,1,-1.43);
 H(-.666,t<1.757?'dagger':'',{d:1.473,tilt:.468*E(.928,1.747),a:.187+1.42*E(.714,1.754)});
 table(.953,-.13,.264);if(t>=1.757)P('dagger',-.385,1.025,.301,-1.52)
},'1.794:metal')
S(1.947,'Obey the sign. Take the dirk',[.054,1.481,2.425,.019,.227],()=>{
 let f=E(.636,1.164);
 table(.944);
 P('sign',.307,1.52-.532*f,.048+.358*f,.193*f,1,-1.572*f);
 P('dirk',.306-.643*E(.42,1.327),1.773,.267+.312*E(.469,1.218),.247,1,-1.388+1.578*E(.536,1.487));
 fist(-.234,1.613,.254,-1.016,.881)
},'.436:draw 1.074:thud')
drink('ambrosia','Punctures seal one at a time')
S(2.931,'Save the nectar. Listen below',()=>C(.231,1.138,2.643,-.22,.18),()=>{
 H(0,'cordial',{d:.152,belt:true,R:[-.297,.22,.347],tilt:.616*E(.79,2.349),gaze:-.246});
 block(-.23,.034,.143,1.151,.052,1.133,ink)
},'.167:glass .931:scrape 1.81:scrape')
S(2.014,'Let the cordial go',()=>C(0,.911-.677*E(1.277,1.912),1.198,.16,.24),()=>{
 block(0,.035,0,1.582,.048,1.15,ink);fist(-.138,1.041,0,-1.991,1.171-E(.863,1.302),1.395);
 P('cordial',.059,.911-.934*E(1.258,2.096)**2,.012,.19+1.184*E(1.286,2.011),1.425)
},'.307:breath 1.433:whoosh')

chapter('Wine cellar • seven necks','cellar',{belt:true})
S(1.491,'Red on the stones',[.07,.271,1.798,.194,.273],()=>{
 if(t<.28)P('cordial',0,1.435-1.381*E(0,.29),0,4*t);
 fx('red',.259,0,.042,.183,.594);block(0,.009,0,.863*E(.264,.788),.019,.441,red)
},'.271:smash')
S(4.047,'Six snouts turn together',()=>C(-.176,2.339-.622*u,3.365+5.541*u,-.29,.148),()=>{
 A('hydra',-.153,'',{d:.018,hide7:true,turn:-1.395+1.429*E(.149,.683),open:.277+.334*u})
},'.151:whoosh .759:growl 1.725:growl 2.688:rumble')
S(2.856,'The seventh has a problem',()=>C(1.856,1.838,2.445,-.145,.027,.724),()=>{
 A('hydra',0,'',{d:0,turn:.138,open:.669})
},'.191:wood .906:bottle 1.784:wood')
function ladder(){
 for(let i of [-1,1])block(.628+.361*i,1.388,.041,.064,3.015,.072);
 for(let i=0;i<9;i++)block(.628,.217+i*.318,.041,.747,.067,.082)
}
S(2.668,'A hook and a black thread',[.055,1.582,6.646,.291,.114],()=>{
 ladder();H(.964,'dirk',{d:-1.028,y:.934,tilt:.612});
 A('wight',-.711,'hook',{d:1.261,a:.361+1.321*u});
 A('leech',.282,'',{d:1.29,y:.964,scale:.441,snap:E(.487,2.16)})
},'.138:scrape .722:metal 1.282:scrape 1.998:hiss')
talk('hero',16,2.134,'Not today','dirk',{tilt:.499,cock:-.08})
S(2.933,'The service stair. One hollow note',[0,1.248,7.328,.124,.071],()=>{
 H(.745+3.493*E(.375,2.342),'dirk',{y:.777*u,run:1,d:1.557});
 A('leech',.733,'',{scale:.513,y:.274*B(.185,.876)});
 A('hydra',-.751,'',{z:-.922,d:.459,snap:.583*E(.639,1.729),open:E(.42,1.109)})
},'.219:whoosh .429:run .756:roar 1.5:roar 1.972:bottle')

chapter('Grooms’ mess','mess',{belt:true})
S(2.826,'From a bottle note to a buzz',()=>C(.085,2.677,3.428,.213,-.154),()=>{
 A('wasp',1.049*sin(t*3),'',{d:1.353*cos(t*3),y:2.712+.316*cos(t*3),z:.69*cos(t*3),scale:.814})
},'.021:bottle .486:buzz 1.862:buzz')
S(2.904,'Hone the edge. Two notes',()=>C(.045,1.409,3.576-.857*u,-.154,-.067),()=>{
 table(.773,.468,.44);
 A('reaver',.362,'axe',{d:-.684,duck:.469,a:1.364-1.731*E(1.09,2.172),R:[.088,.184+.462*E(1,2),.361],tilt:.329-.752*E(1,2.081)});
 P('stone',-.574+.139*sin(12*t),1.204-.368*E(.94,1.45),.612,.1,.426)
},'.074:scrape .713:scrape 1.255:stone 1.89:double')
S(2.134,'Catch it on the dirk',()=>C(-.093,1.682,2.844-.773*u,.32,.131),()=>{
 let f=E(.066,.838);
 H(-.494,'dirk',{R:[-.173,.113+.313*f,.364],d:.678,a:.464,tilt:-.301+.438*f,welt:t>1.298});
 A('wasp',1.146-1.302*f,'',{y:2.635-.864*f,z:.345,fold:true,scale:.684,bank:f*1.573});
 strike(.846,-.133,1.689,'green',.34,.337);strike(1.229,-.436,1.71,'blood',.126,.124)
},'.023:buzz .36:whoosh .783:cut 1.159:stinger 1.313:46')
S(2.309,'Through the other eye',[.058,1.299,3.214,.103,.135],()=>{
 H(-.438,'dirk',{welt:true,a:1.49+1.091*E(.314,1.493),tilt:.381});
 table(.891);P('ale',.533,1.057,.34,0,1.292);
 A('wasp',.302,'',{scale:.619,y:1.322-.372*E(.137,1.055),z:.418,bank:PI,dead:true})
},'.461:scrape 1.097:tap')
drink('ale','The eye opens again','dirk')
S(2.626,'A second, uncertain command',[.091,1.795,2.573,-.271,.01],()=>{
 A('reaver',.169,'axe',{d:-.561,cock:.163*E(.271,2.296),tilt:.28*u,a:-.387})
},'.504:double:0.68 1.686:tap')
S(1.915,'One leg ticks. A bent point',[.11,1.057,1.531,.337,.343,.412],()=>{
 table(.91);A('wasp',.127,'',{scale:.571,y:1.012,z:.422,bank:PI,dead:true,d:0});
 P('dirk',-.651,1.176,.422,-1.424);thread(-.107,1.26,.422,-.017,1.202,.422,steel,.018)
},'.383:tap .973:tap')
talk('hero',17,2.954,'The dirk has served','dirk',{a:.526,tilt:.203,smile:.43})
S(2.321,'Past a pointed ear',()=>C(.041,1.66,5.43-.811*u,.013,.027),()=>{
 block(2.062,1.504,-.054,.156,3.22,.274);
 H(-1.823,t<.512?'dirk':'',{d:1.462,swing:E(.069,.839),reach:E(.189,.602)});
 let f=E(.475,1.111);
 if(t>=.485)P('dirk',-1.218+2.915*f,1.791+.187*B(.454,1.108),.056,-1.577+TAU*(1-f)+.056*sin(t*46)*(1-E(1.13,1.66)));
 A('reaver',1.204,'axe',{d:-.713+1.788*E(1.187,2.246),z:.399,gaze:.659*E(.861,1.362),a:2.371})
},'.483:whoosh .691:whistle 1.128:wood')
S(2.648,'Steal the rapier and slip through',[.076,1.223,6.217,-.371,.012],()=>{
 A('reaver',.853,'axe',{d:1.146,z:.466,a:-.383});
 block(2.109,1.551,.114,.19,3.337,.279);P('dirk',1.737,1.804,.082,-1.572);
 H(-2.445+5.885*E(0,2.571),t<.713?'':'rapier',{z:-.648,d:1.45,run:1,a:2.262});
 if(t<.713)P('rapier',-1.234,.668,-.578,-.14)
},'.078:run .682:draw 1.399:run')

chapter('Saddle room • the open side','stable',{belt:true})
function saddle(sword=true,remedy=true){
 block(.688,.524,.18,.216,1.087,.287,brown);block(.68,1.045,.186,1.271,.18,.39);
 block(.74,1.067,.266,.874,.283,.472,0x773025);
 for(let i of [-1,1]){block(.685+i*.367,.898,.283,.128,.567,.426,brown);block(.682+i*.37,.524,.468,.061,.399,.061,iron)}
 if(sword)P('falchion',.172,1.329,.253,-1.573);
 if(remedy){
  let x=1.591+.126*sin(now*2.58);
  P('remedy',x,1.498,.157,.179*sin(now*2.58),1.546);thread(1.574,2.87,.171,x,1.624,.162,brown,.023)
 }
}
S(2.227,'An inch from his nose',[0,1.635,2.343,.148,.032],()=>{
 H(-1.652+1.172*E(0,.825),'rapier',{a:2.179,lean:-.201*E(.409,.941),run:1-E(.319,.88),alert:1});
 P('lance',3.389-1.15*E(.393,.719),1.647,.074,1.565)
},'.07:run .542:whoosh .835:step')
S(3.501,'Pale eyes. Steel across a saddle',()=>C(.723,1.448,5.039+2.418*u,-.353,.04),()=>{
 saddle();A('knight',2.82,'lance',{d:-1.478,z:-.453,a:1.637,two:true});
 H(-.947,'rapier',{tilt:.264,gaze:-.736*E(1.796,2.684)});A('reaver',-4.227+2.119*E(.698,2.742),'axe',{d:1.134,a:-.373})
},'.168:glint 1.357:step 2.051:step')
talk('knight',18,2.164,'Where is the Wasp?','lance',{gaze:.291,cock:.108,a:1.642})
talk('reaver',19,2.154,'Just us','axe',{d:.313,a:-.391})
S(2.497,'Consider the odds',()=>C(0,1.661,1.538-.349*u,.102,-.019),()=>{
 H(0,'rapier',{d:.128,gaze:K(0,.644,1.415,-.904,2.208,-.093),look:cos(t*2.89),a:2.073})
})
S(3.803,'Walk out the open side',()=>C(0,1.268,L(5.641,7.741),-.06,.131),()=>{
 A('knight',2.446,'lance',{d:-1.48,a:1.662-.544*E(1.13,3.21),two:true});
 A('reaver',-2.19,'axe',{a:-.46,d:1.321,gaze:-.859*E(1,2.622)});
 H(-.146,'rapier',{d:.021,z:4.238*E(1.149,4.321),a:2.341,run:.727*E(1.041,1.73),gaze:.238*sin(t*11)*(1-E(.958,1.419)),speed:6})
},'.469:20 1.704:step 2.26:step 2.814:step 3.316:step')
talk('knight',21,3.443,'The Wasp would have caught him','lance',{a:1.775,tilt:.094})

chapter('Royal stair • the brass hilt','stair',{belt:true})
S(2.954,'Boot prints and a spark',()=>C(.062,.21,2.813,.144,.534,.147),()=>{
 rack();P('spear',-.427,.058,-.129,-1.581);
 H(-1.628+1.344*E(.077,2.432),'rapier',{run:.774,d:1.565,z:-.061});
 for(let i=0;i<5;i++)block(-1.478+.278*i,.011,.05+.177*cos(i*PI),.219,.022,.109,ink);
 P('stone',2.163-2.509*E(.938,1.377)-.583*E(1.377,1.975),.233+.627*(1-E(.929,1.406))+.214*B(1.402,1.826),.388,-10*t,.19);strike(1.354,-.309,.208,'spark',.386,.357)
},'.079:step .539:step 1.029:step 1.233:whoosh 1.372:metal')
S(2.873,'Turn with the air',[.153,1.177,7.263,-.134,.067],()=>{
 A('kobold',2.391,'',{R:[.174,.847,.237],d:-.838});
 thread(2.179,1.343,.157,2.209+.499*cos(t*16),1.391+.181*sin(t*16),.257,ink,.012);P('stone',2.209+.499*cos(t*16),1.391+.181*sin(t*16),.258,0,.199);
 A('hound',.265,'',{d:-1.36,tilt:.187,scale:.824});A('banshee',1.251,'',{gape:E(.715,2.315),lean:-.191});
 H(-2.124+.658*E(2.16,2.876),'rapier',{lean:.277*u,tilt:-.197,a:1.32});bend(-1.276*E(.37,1.542))
},'.151:whoosh .499:inhale 1.051:growl 2.316:run')
S(2.704,'One note cuts short',[.121,1.222,5.985,.041,.047],()=>{
 dash('rapier',-2.367,-.63,.432,.654,{swing:null,thrust:E(.049,.707),a:1.33+.67*E(.773,1.359),d:1.451});
 A('banshee',1.214,'',{down:E(.607,1.406),gape:.601});
 A('hound',2.785-2.313*E(.771,1.621),'',{y:.534*B(.736,2.122),d:-1.507,down:E(1.428,2.154),scale:.763});
 strike(.582,1.092,1.596);strike(1.401,1.512,.968)
},'.049:scream:.55 .569:cut .951:growl 1.34:cut 1.917:thud')
S(2.949,'The sling keeps going',()=>C(.064,1.051,4.661,.286,.159),()=>{
 let f=E(1.056,2.058);
 H(-1.923+1.171*E(.24,.904),'rapier',{d:1.439,thrust:E(.258,.903),a:2.109-.381*E(.164,.903),duck:.52*(1-E(.12,.805))});
 A('kobold',.976,'',{down:f});strike(.867,.856,.785);
 let x=.847+.597*f,y=1.338-1.012*f;
 thread(x,y,.358,x+.524*cos(t*17),y+.201*sin(t*17),.41,ink,.014);P('stone',x+.524*cos(t*17),y+.201*sin(t*17),.41,0,.187)
},'.26:whoosh .81:cut 1.87:thud 2.29:whoosh')
S(2.601,'A hook over his left shoulder',()=>C(.104,1.42,3.87,.068,.149),()=>{
 H(-.527,'rapier',{d:-.347,gaze:1.084*E(.481,1.072),a:2.541});
 A('goblin',.391,'knife',{y:.38,R:[.036,.661,.231],d:-1.489,a:1.267,length:1.89});
},'.085:tap .652:22')
S(2.78,'The coat stays with the hook',[.127,1.141,6.122,-.241,.078],()=>{
 let f=E(.228,1.284);
 if(t<.547)H(-.351-.961*f,'rapier',{d:-.231,duck:f,lean:.187});else A('bare',-.351-.961*f,'rapier',{d:.647,duck:1-E(.564,1.611),belt:true});
 A('goblin',.632+.403*f,'knife',{y:.411*(1-f),a:1.34,lean:-.33*B(.341,1.581)});
 A('mad',2.159,'crossbow',{d:-.911,z:-.427,a:1.043+.117*sin(t*12)});
 P('coat',-.156+.754*f,1.234-.366*f,.255,-.383*f)
},'.384:cloth .857:step 1.13:ratchet 2.131:ratchet')
chapter('Royal stair • the wager','stair',{bare:true,belt:true})
S(2.152,'Balance on one finger',[.127,1.345,2.456,.251,.162],()=>{
 H(-.146,'',{d:.123,tilt:.283,smile:.791*u,R:[-.058,.361,.491],curl:.026});
 P('rapier',-.608,1.394,.573,-1.547+.118*cos(t*6)*(1-u))
},'.683:glint')
talk('hero',23,2.722,'A curious smile','rapier',{smile:.89,a:1.21})
S(3.671,'End over end. A small wag',()=>C(-.391+1.56*E(.42,1.431),1.406-.773*E(1.464,2.979),5.947-2.923*E(1.512,3.646),.039,.159),()=>{
 let f=E(.571,1.546),down=E(1.657,2.63);
 H(-2.324,t<.554?'rapier':'',{d:1.51,swing:E(.104,.714),reach:E(.34,.599)});
 A('goblin',1.016,'knife',{down,d:-1.38});
 if(t>.54)P('rapier',-1.74+1.648*f+2.114*down,1.633+.684*B(.561,1.526)-.663*f+.341*down,.154,-1.558-TAU*1.989*(1-f)-1.572*down+.088*sin(t*22)*B(2.25,3.57));
 strike(1.542,.966,1.024);shake(2.583,.423)
},'.19:whoosh .626:whoosh 1.145:whoosh 1.51:hit 2.583:thud 2.745:twang')
talk('mad',24,4.256,'Still winding','crossbow',()=>({tilt:.551*(1-E(2.747,3.734)),a:1.234+.133*sin(t*12)*(1-E(1.578,2.368)),cock:.138}),'.13:ratchet')
S(2.144,'Make for the chipped step',()=>C(.171,1.236-.861*E(.191,1.692),4.849-2.811*u,.01,.429,.331),()=>{
 if(t<1.53)rack();else block(0,.073,.413,1.454,.156,.614,0xaa765a);
 H(-2.484+1.897*E(0,1.529),t<1.531?'':'sabre',{d:1.214,duck:E(.667,1.322)-E(1.571,2.481),lean:.426,reach:E(.141,1.097),run:1-E(.634,1.258),a:1.419})
},'0:run 1.491:draw')
applause(3.167,'A familiar pair of hands')
S(3.082,'A salute and a crooked crown',()=>C(.074,1.534,5.425-.677*u,.134,-.134),()=>{
 H(-1.117,'sabre',{a:1.753-1.971*E(.18,1.477),R:[-.124,.238+.292*E(.176,1.384),.294],tilt:-.387});
 A('mad',1.227,'crossbow',{a:2,L:[-.126,.124+.587*B(.318,2.687),.142],cock:.252-.28*E(1.188,2.164)})
},'.012:clap .727:clap 1.457:clap 2.32:clap')
S(6.891,'The wager',()=>C(.197,1.577,2.713-1.297*u,.069,-.081),()=>{
 H(0,'sabre',{d:.661,smile:.77,tilt:-.128+.152*E(2.41,3.476),a:-.37+1.944*E(2.493,5.027),gaze:.14,cock:.108*B(3.796,6.657)})
},'.315:25 3.211:26')
S(2.568,'For once the King does not miss',[.044,1.344,6.486,.051,.006],()=>{
 let f=E(.308,1.627),shot=E(1.185,1.442);
 H(-2.462+3.248*f,'sabre',{d:1.553,run:1-E(1.296,1.627),thrust:f,a:1.402,lean:.211-.379*B(1.378,2.047)});
 A('mad',1.427,'crossbow',{d:-1.489,a:1.734,thrust:1-.89*shot,lean:-.169*shot});
 if(t>1.18)P('bolt',.357+.282*shot,1.186,.188,1.648);
 strike(1.401,.421,1.156);strike(1.472,1.37,1.427)
},'.254:run 1.167:bow 1.393:hit 1.47:cut 1.886:breath')
S(5.323,'A shared breath. The small bow',()=>C(.097,1.742,2.319-.489*u,.138,.006),()=>{
 H(-.339,'sabre',{d:1.442,lean:.177,a:1.522,tilt:-.216});
 A('mad',.352,'',{d:-1.244,cock:.126,lean:.073+.299*E(2.139,3.232),tilt:.224*E(2.312,3.387)});
 P('bolt',-.371,1.137,.143,1.73)
},'.06:breath .65:27 3.12:28')
S(3.488,'The crown falls into a field of frost',()=>C(.068,.272,1.966,.053,.421),()=>{
 P('crown',0,2.259-2.199*E(.071,1.033)+.226*B(1.061,1.433),.049,1.521*(1-E(.335,1.544)),1.198);
 for(let j=0;j<21;j++)thread(.982,.025,.164,.982-(2.132+.347*sin(j*5))*E(.91+j*.032,2.79),.026,.074+sin(j*3.02)*.623,ice,.014);
 P('icicle',-.784,.031,-.144,-1.379,.688*E(2.013,2.861)+.012)
},'.999:bell 1.382:tap 1.702:freeze')

chapter('Royal landing','landing',{bare:true,belt:true})
S(3.663,'The spear and the knuckles',()=>C(0,2.381,11.921-1.162*u,.116,-.077),()=>{
 A('ice',-1.841,'icicle',{d:.978,a:.319-1.133*u,reach:1});
 A('giant',1.448,'',{d:-.718,R:[.061,.482,.501],L:[-.121,.482,.422],curl:E(.176,2.997),smile:1});
 for(let a of [.711,1.754,2.817])shake(a,.581)
},'.721:crack 1.755:crack 2.81:crack')
chapter('Royal landing • the last draught','landing',{bare:true})
drink('nectar','The golden flask','sabre')
S(3.971,'The bolt backs out. A bell',()=>C(0,1.113-.933*E(1.112,2.46),1.547-.37*u,.204,.134+.233*u,.359),()=>{
 H(-.103,'sabre',{d:.261,a:2.41});
 P('crown',0,.076,.423,0,1.272);let f=E(1.393,2.216);
 P('bolt',-.13+.163*f,1.124-1.026*f+.102*B(2.211,2.58),.14+.294*E(.063,1.381),.894+2.911*f,.813);
 fx('green',.158,-.103,1.196,.211,.216);fx('spark',2.169,.034,.16,.433,.126)
},'.191:heal 1.337:tap 2.166:bell 3.417:heart')
S(2.133,'The shadow is already running',[0,1.114,6.16,.116,.063],()=>{
 shadow(-.421+3.664*u,.138,-.391,11*t);H(-3.212+4.703*E(.514,2.317),'sabre',{d:1.462,run:1,a:-.532})
},'.264:heart .569:43 .62:run 1.038:heart 1.651:heart')
S(3.287,'Ice to the fist. Steel through the Queen',()=>C(-.055,1.359,5.654-u*.762,.158,.02),()=>{
 H(-2.043+1.953*E(.033,1.516),'sabre',{d:1.54,swing:E(1.401,2.134),lean:.146});
 // Hold the anchor over the ice fragments while her bar empties.
 if(t<2.51)A('ice',1.016,'icicle',{d:-1.578,thrust:E(.033,.63),a:1.568,lean:-.16}).body.visible=t<1.996;
 for(let i=0;i<6;i++)fx('ice',.529+.126*i,-.869+.19*i,1.342,.273,.279,.657);
 fx('ice',1.832,.973,1.519,.285,1.36,1.382);fx('ice',1.935,.963,1.02,.256,1.857,1.167);shake(1.87,1.01)
},'.231:whoosh .564:hit .648:freeze 1.617:whoosh 1.898:smash')
S(2.107,'Crown inside crown',[0,.195,1.093,.146,.506,.172],()=>{
 P('crown',0,.065,.173,0,1.422);P('bolt',.06,.102,.136,1.394,.62);
 P('frost',.01,1.637-1.544*E(.19,.938)+.081*B(.942,1.198),.166,.867*(1-E(.041,.997)),.781)
},'.94:bell 1.693:crack')
S(2.899,'Look up, then higher',()=>C(.172,.614+3.141*E(0,2.797),5.163,.264,-.349),()=>{
 H(-1.071,'sabre',{tilt:-.878});A('giant',.992,'',{tilt:.68,R:[.132,.1,.319]})
},'.714:rumble 2.271:breath')
talk('hero',29,2.956,'An invitation','sabre',{tilt:-.632,smile:.684})
talk('giant',30,2.146,'The Giant grins','',{tilt:.339,smile:1})
S(3.654,'Lift him to eye level',()=>C(.079,2.219+1.035*E(1.341,3.201),11.817-4.633*u,-.008,-.071),()=>{
 const f=E(.124,1.401),h=E(1.333,3.351);
 H(-3.418+3.117*f,'sabre',{d:1.296,y:2.17*h,run:1-f,a:.302,tilt:-.323,alert:h});
 A('giant',1.452,'',{d:-1.333,R:[.124,-.036+.425*h,.511],lean:.418*(1-h),curl:1.135*f});
 if(t>1.216)fist(-.374,.765+2.136*h,.279,.012,1.189,3.791,0x985e43);
 shake(1.624)
},'.051:run 1.317:hit 1.618:crack 2.366:46')
S(3.819,'Both notice the blade',()=>C(.077,1.759,3.122-.324*u,.097,-.112),()=>{
 H(-.556,'sabre',{d:1.281,R:[-.207,.314,.302],a:.195+.996*E(2.637,3.448),tilt:.161*(1-E(1.316,2.108)),smile:E(1.869,2.61)});
 fist(-.549,.676,.237,.026,1.219,3.871,0x985e43);
 A('giant',.759,'',{y:-2.236,d:-1.287,tilt:.163,cock:.087*E(.391,2.064)});
 strike(3.241,.491,1.675)
},'.014:breath 1.167:heart 2.933:whoosh 3.267:cut')
S(2.571,'The landing gives way',[.218,1.791,9.46,.211,-.112],()=>{
 let f=E(.053,1.489);
 A('giant',1.181,'',{down:f,fall:-1,d:-.418,y:-2.69*E(1.596,2.482)});
 H(-1.079,'sabre',{y:2.124-4.461*E(.081,2.163),bank:-1.461*f});
 for(let j=-4;j<=4;j++)P('stone',j*.783,.23+1.913*B(.938+j*.061,2.732),.974,t*j,2.039);
 fx('dust',1.157,0,1.11,.475,2.438,1.537);shake(1.063,2.14);fade(1-E(1.732,2.536))
},'.075:rumble 1.124:crash 1.781:crash')

chapter('Wine cellar • the fall','cellar',{bare:true})
S(3.458,'Broken stone and a rolling jug',()=>C(.187,1.434-1.085*E(.543,2.7),L(8.234,3.211),-.111,.249),()=>{
 fade(E(0,.431));A('giant',1.738,'',{down:1,fall:-1,d:-.071,z:-.886});
 for(let j=-6;j<=6;j++)P('stone',j*.543,.127+(1-E(.164,.831+.1*cos(j)))*(2.722-.15*j)+.514*B(.838,1.544),-.135-.134*cos(j),j*.51,1.813);
 let f=E(.446,2.871);
 P('jug',-2.781+3.457*f,1.798*(1-E(.234,1.471))+.165+.478*B(1.421,2.119)+.191*B(2.048,2.479),.578,7.853*f);
 thread(.477,.039,.578,.462-.813*E(2.256,3.632),.031,.624,0xde9236,.022);
 fx('dust',.517,0,.495,.415,1.611,2.415);shake(.752,1.762)
},'.059:rumble .577:crash 1.453:stone 2.03:tap 2.441:tap 2.863:drip')
S(2.734,'Pry the fingers loose',[.082,.933,3.582,.197,.161],()=>{
 let f=E(.208,2.015);
 H(-.335+.547*f,'sabre',{bank:-.948*(1-f),duck:.849,lean:.34,alert:1});
 fist(-.645,.247,.293,-.387,1.32-1.168*f,3.526,0x914e34);
 fx('dust',.028,.201,.072,-.543,1.071,2.193)
},'.181:scrape 1.083:breath:.35 2.022:growl')
S(3.248,'Six smiles through the dust',()=>C(-.211,2.009,6.529-.874*u,-.063,.056),()=>{
 A('hydra',-.014,'',{d:0,holes:true,open:.279+.473*u});
 for(let i=0;i<6;i++)fx('dust',i*.217,i*.766-1.927,1.431,.731,.722,1.583)
},'.212:growl 1.34:roar')
S(2.095,'Two eyeholes',()=>C(1.823,1.814,2.694-.805*u,.208,.026,.674),()=>{
 A('hydra',0,'',{d:0,holes:true,turn:-1.407*(1-E(.16,1.211))})
},'.199:wood 1.149:bottle 1.788:whoosh')
S(2.891,'Under the hook, through the waist',()=>C(.026,1.091,5.443,.053,.044),()=>{
 dash('sabre',-1.687,-.344,.052,1.309,{duck:.713*B(.257,1.786),lean:.279});
 A('wight',.993,'hook',{d:-1.449,swing:E(.049,.883),down:E(1.372,2.442)});
 strike(1.371,.872,.941,'ash');strike(1.641,-.071,.982,'blood',.293,.266)
},'.081:whoosh .752:step 1.29:cut 1.644:hit 2.136:thud')
S(3.315,'Remember the fangs. Put the boot down',()=>C(.145,.269,1.909-.443*u,.028,.239),()=>{
 H(-.133,'sabre',{d:.304,y:.222*B(.178,2.838),a:2.132});
 A('leech',1.442-.896*E(.13,1.916),'',{d:-1.574,scale:.52});
 for(let i of [-1,1])block(.021+i*.027,.271+.222*B(.178,2.838),.071,.015,.032,.023,red)
},'.153:hiss .433:step 1.232:heart 2.812:sand')
S(2.132,'A curl of leather. A crack at the guard',[.141,.215,1.981,.111,.296],()=>{
 A('leech',.417,'',{d:-1.39,down:E(.595,.823),scale:.486});
 P(t>.941?'broken':'sabre',-.644,.736-.593*E(.193,.783),.241,-.11-1.519*E(.099,.852));
 strike(.579,.223,.104,'black',.292,.294);strike(.831,.364,.072,'spark',.178,.348)
},'.308:whoosh .594:cut .842:crack 1.023:metal')
S(3.818,'Both hands around the last of the brew',()=>C(.131,1.182+.316*E(.016,1.494),3.571-1.489*u,.312,.121),()=>{
 const a=E(.454,1.618)-E(2.552,3.225);
 H(0,'jug',{drink:a,two:true,duck:.759*(1-E(.024,1.491)),tilt:-a*.43,lean:.221-.261*a});
 P('broken',-.191,1.182,.113,.01,1,-1.343)
},'.213:drip 1.696:gulp 2.259:gulp 2.936:breath 3.408:double')
S(1.849,'Every head turns',[0,1.641,6.777,.13,.134],()=>{
 A('hydra',0,'',{holes:true,d:1.061*E(.379,.846),open:.179,turn:.428*E(.368,.793)})
},'.31:double .534:whoosh 1.159:wood')

chapter('Stable arch','stable',{bare:true})
S(3.567,'The whistle brings company',()=>C(.017,1.454,8.442-u*1.671,-.181,.027),()=>{
 A('knight',2.526,'lance',{d:-1.161,a:.118+1.444*E(.35,2.142),two:true});
 A('reaver',-.881,'axe',{d:-.71,a:-.159});
 A('hydra',-3.688+2.574*E(0,3.278),'',{holes:true,z:-1.077,d:.441,open:.238,scale:.843});
 saddle()
},'.147:step .769:rumble 1.201:wood 2.237:metal')
talk('knight',31,3.343,'A preference for the Wasp','lance',{a:1.573,tilt:.171,cock:.161})
S(2.989,'An inch of lance',()=>C(.585,1.374,3.181,.044,.081,.135),()=>{
 P('remedy',1.036+.113*sin(t*2),1.392,.16,.183*sin(t*2),1.528);thread(1.036,2.827,.16,1.036+.113*sin(t*2),1.558,.16,brown,.021);
 H(-.091,'broken',{d:1.341,a:2.64,L:[-.054,.416,.129+.469*B(.072,2.339)],lean:.287*B(.124,2.283)});
 P('lance',3.26-.221*E(1.18,1.442),1.424,.276,1.575)
},'.154:creak 1.279:metal 2.674:run')

chapter('Outer passage','curve',{bare:true})
S(3.949,'The long way around',()=>C(L(-2.117,2.78),1.107,6.722,.125,.094),()=>{
 let x=L(-2.834,3.677);
 H(x,'broken',{run:1,d:1.365+.28*u,lean:.119,z:.387*sin(PI*u),a:2.58});
 A('hydra',x-3.053,'',{d:1.449,holes:true,snap:.384+.183*sin(t*9),scale:.829,open:.828});
 for(let i=0;i<10;i++)fx('dust',.343*i,-3.111+.598*i,.082,.263,.487,.65)
},'.012:run .317:growl 1.005:run 1.217:wood 2.09:run 2.814:wood 3.103:run')
S(2.457,'Three steps across the room',[.09,1.274,6.371,.034,.086],()=>{
 A('reaver',-1.492+2.577*E(.134,2.194),'axe',{run:.63,speed:5.228,d:1.391,a:-.741});
 for(let i of [-1,1])block(i*2.014,1.512,.862,.226,3.369,.262,brown)
},'.296:step 1.041:step 1.741:step')
S(3.171,'Six mouths and a battering ram',()=>C(L(-1.127,1.273),1.26,6.185,.884,.073),()=>{
 const x=L(-1.163,2.71);
 H(x,'broken',{a:2.491,d:1.337,run:1,bank:-1.181*E(2.392,3.131),y:.343*B(2.27,3.164)});
 A('hydra',x-2.792,'',{d:1.614,holes:true,scale:.86,snap:.697+.132*sin(t*9),open:.676});
 for(let i=-3;i<=3;i++)block(1.763*i,1.525,-.987,.181,3.572,.191);
 for(let a of [.54,1.709,2.84]){shake(a,.38);fx('wood',a,-1.39+a,.98,-.831,.329)}
},'.04:run .52:wood 1.079:run 1.626:growl 1.763:wood 2.533:whoosh 2.852:wood')

chapter('Saddle room • all seven','stable',{bare:true})
talk('reaver',32,2.483,'The short way','axe',{a:-.57,d:.382,cock:.176})
S(2.209,'Green glass on a strap',[.788,1.383,3.042,.319,.109],()=>{
 saddle(true,t<1.337);
 H(.119+.716*E(.231,1.374),t<1.337?'broken':'remedy',{d:1.424,reach:1,lean:.147,R:[-.121,.411,.549-.253*E(1.337,1.923)]})
},'.196:run 1.25:cloth 1.393:glass')
S(3.766,'Glass against his teeth. Ribs in order',()=>C(.054,1.575,1.927+.524*u,.31,-.027),()=>{
 let f=E(.051,.714)-E(2.188,3.307);
 H(0,'remedy',{d:.51,drink:f,tilt:-.36*f,cock:.062*sin(39*t)*f,lean:.143*(1-u)});
 for(let a of [1.802,2.279,2.698]){fx('green',a,0,1.163,.126,.227,.61);shake(a,.186)}
},'.581:glass .738:glass .971:gulp 1.44:gulp 1.78:tap 2.278:tap 2.69:tap 3.038:breath')
S(2.96,'Stirrup. Saddle. Falchion',()=>C(.382,.269+1.047*E(.989,2.846),2.347,.131,.176,.355),()=>{
 saddle(true,false);
 P('empty',-.744+.972*E(.084,1.269),.094,.523,-1.559,1.27,0,t*6)
},'.021:glass 1.238:tap 1.889:creak 2.422:glint')
S(2.159,'A name cut into the iron',()=>C(0,.772,1.051-.299*u,.055,.046),()=>{
 P('axe',-.184,0,0,0,1,0,1.571);fx('spark',.917,-.011,.846,.127,.112)
},'.893:glint 1.57:wood')
S(2.776,'Drop the cracked sabre',[.089,1.047,4.893,.298,.144],()=>{
 saddle(t<1.142,false);
 H(-.477,t<1.139?'':'falchion',{d:1.238,reach:1,a:1.593-.822*E(1.44,2.293),tilt:.241-.372*E(1.536,2.52)});
 fallSword('broken',-1.339,.174)
},'.622:metal 1.097:draw 2.147:growl')
S(2.207,'The Reaver draws breath',[0,1.843,1.973,-.129,.038],()=>{
 A('reaver',.121,'axe',{d:-.487,cock:.091,tilt:-.081,a:-.429})
},'.22:inhale:.34')
S(2.295,'The Scoundrel whistles first',[.13,1.676,1.518,.123,-.016],()=>{
 H(0,'falchion',{d:.492,smile:.634*E(1.05,1.766),gaze:.214*E(.896,1.36),a:1.631})
},'.42:double')
S(2.301,'Seven turn as one',()=>C(.461,1.941,L(8.185,5.741),.203,.09),()=>{
 A('hydra',.794,'',{d:.526-1.429*E(.19,.697),holes:true,snap:.818*E(.964,2.154),open:1.113})
},'.238:whoosh .971:roar 1.581:rumble')
S(3.945,'Let the bite bring him close',()=>C(L(-.426,.34),1.257,6.632-1.35*u,.091,.021),()=>{
 let snap=E(.079,.748)-E(.945,2.072),f=E(1.099,2.087);
 H(-1.954+1.524*f,'falchion',{d:1.123,swing:E(1.792,2.409),bite:t>.753,lean:.221-.487*B(.59,1.812),split:.193});
 A('hydra',1.451,'',{d:-1.364,holes:true,snap,open:1.079-.989*E(.517,.878),down:E(2.245,3.839),free:t>3.342});
 strike(.742,-1.977,1.391);strike(2.128,.594,1.112,'blood',.289,1.39);
 if(t>3.342)P('mask',.21-1.513*E(3.342,3.955),.372,.916,3*t);
 fx('dust',3.272,.993,.21,.157,1.227);shake(3.383,1.393)
},'.042:roar .711:snap .819:46 1.882:whoosh 2.121:cut 2.411:roar 3.319:crash 3.643:wood')
S(2.841,'At last, the barrel comes off',()=>C(.064,.582,4.758,.343,.084),()=>{
 A('hydra',1.727,'',{d:-1.578,down:1,free:true,z:-.549});
 P('mask',L(1.027,-2.429),.371+.05*Math.abs(sin(7*t)),.636,10*u,1,1.469)
},'.044:wood .872:wood 1.78:wood 2.489:wind')

chapter('Sand ring • daylight','ring',{bare:true,bite:true})
S(5.928,'A lazy circle in the light',()=>C(.051,1.384,13.24-4.621*u,.041,.633-.387*u),()=>{
 let a=5.884*(1-(1-u)**1.59);
 P('mask',-2.997*cos(a),.381+.043*sin(9*a),1.894*sin(a),a*3.692,.972,1.463,a);
 H(-4.095+3.393*E(.348,5.844),'falchion',{a:2.371,d:1.301,run:.481,speed:4.309,lean:.198,tilt:.372,z:-1.443+.716*u});
 for(let j=0;j<9;j++)fx('dust',j*.511,-2.913*cos(j*.717),.128,1.737*sin(j*.716),.419,.792)
},'.021:wood .48:step .908:wood 1.553:step 2.094:heart 2.721:wood 3.081:step 3.646:heart 4.485:step 5.195:heart')
S(3.877,'The second gate',()=>C(-.43,1.566,3.777-u*.836,PI,.039,2.23),()=>{
 H(-1.331,'falchion',{d:.187,a:2.319,z:.032,tilt:.138-.241*u});
 A('knight',3.291-3.655*E(1.371,3.807),'lance',{run:.657,speed:5.43,d:-1.927,z:4.256,a:.096+.79*E(2.541,3.791)})
},'.179:heart .746:wind 1.733:step 2.477:step 3.219:step')
S(3.098,'Close the triangle',()=>C(.214,1.174,8.936-.67*u,.254,.084),()=>{
 A('knight',2.975,'lance',{d:-1.526,two:true,a:.686+.927*E(.179,2.079)});
 H(-.428,'falchion',{d:1.139,a:2.287,gaze:-1.393*E(1.521,2.731)});
 A('reaver',-4.12+1.65*E(.312,2.814),'axe',{d:1.21,a:-1.22,run:.63*(1-E(2.222,2.884)),speed:5.169})
},'.061:heart .415:metal 1.187:step 2.262:step 2.767:heart')
talk('knight',33,2.258,'Just us?','lance',{d:-.491,a:1.44,cock:.125})
talk('reaver',34,2.387,'Just us.','axe',{d:.605,a:-1.415,tilt:.064})
S(4.015,'The rim tips over. Leave only the wind',()=>C(-.011,.556,3.149-u*.829,.133,.129),()=>{
 let a=E(.377,2.643);
 P('mask',-.118+.419*a,.405-.061*a,.165,-.174*sin(7*t)*(1-a)-half*a,1,0,-.112+u*.445)
},'.043:wood .44:heart:.83 1.515:heart:.4 2.398:wood 2.63:wind')
S(3.625,'Green beyond the iron',()=>C(-.38,.616,3.912-.629*u,PI,.067,8.61),()=>{},'.074:wind 2.284:wind')
function gripShot(slack,second=false){
 let f=slack;
 P('falchion',-.056,.484,.064,-1.416,1.012);
 const palm=fist(-.109,.422,.078,-.364,[1.173-f,1.162-f,1.182,1.253],1.22);
 palm.rotation.x=.347;
 if(second)fist(.1,.41,.128,.944,.425+.554*E(.094,1.328),1.11);
 thread(-.124,.347,.145,-.159,.271,.174,red,.009)
}
S(3.961,'Hand and shadow open together',()=>C(-.011,.397,.947,.116,.944),()=>{
 gripShot(E(.663,2.447));const c=C(-.011,.397,.947,.116,.944);c.sun=[-.414,1,-.369]
},'.327:wind 2.659:breath')
S(3.824,'Look from one to the other',[.022,1.657,1.541,.077,-.018],()=>{
 H(0,'falchion',{a:2.21,d:.013,gaze:K(0,.792,1.727,-.85,3.692,-.069),tilt:.47*E(2.177,3.357),look:cos(t*2.48),slack:true})
},'.027:wind 1.681:drip 2.718:drip')
S(2.941,'Two fingers stay open',[.013,.479,.642,.258,.346],()=>{
 gripShot(.996-.134*B(.347,1.101)-.128*B(1.259,2.062));fx('blood',1.83,-.103,.471,.168,.063,.589)
},'.363:cloth 1.76:drip 2.414:43')
S(5.719,'The laugh gets away from him',()=>C(.125,1.632-.571*E(1.388,4),1.961+2.689*u,-.329,.042),()=>{
 const f=E(.891,3.985);
 H(0,'falchion',{d:.49,smile:1,eyes:.57-.334*f,cock:.099*sin(t*6),lean:.173+.891*f+.083*sin(t*19),duck:.26*f,tilt:-.229+.53*f,slack:true,a:2.039,L:[.082,.251,.229]})
},'.074:breath .716:43 1.526:42 2.843:45 4.276:42')
S(2.573,'An exchange of looks',()=>C(.147,1.872,4.772-u*.827,.047,-.135),()=>{
 A('reaver',-1.104,'axe',{d:.101,gaze:.774*E(.085,1.674),a:-1.284});
 A('knight',1.101,'lance',{d:-.141,a:2.109,cock:.15,gaze:-.742*E(.716,2.193)})
},'.02:45:.44 1.856:breath')
talk('knight',35,2.416,'Why?','lance',{a:1.633,cock:.137})
S(5.384,'The answer',()=>C(.08,1.387+.281*E(.025,1.672),2.456-1.334*u,.147,-.047),()=>{
 H(0,'falchion',{d:.258,smile:1,a:2.132,slack:true,lean:.652*(1-E(.016,1.305)),gaze:-.64+.906*E(.433,2.079),tilt:-.122,eyes:.866});
 if(t>1.649)block(.011,1.651,.128,.008,.038,.009,0xceedfd,.047)
},'.059:breath 1.482:36 4.433:wind')

chapter('Sand ring • empty iron','ring',{bare:true,bite:true})
S(3.986,'Inside the reach of the lance',()=>C(.271,1.34,8.9-3.47*u,.314,.077),()=>{
 const f=E(.269,2.071);
 H(-3.267+4.141*f,'falchion',{d:1.396,slack:true,a:1.831-1.557*E(1.108,2.591),run:1-E(1.649,2.261),lean:.158,duck:.464*B(.437,2.261),z:.294});
 A('knight',1.994,'lance',{d:-1.498,two:true,a:1.755,thrust:E(.521,1.251),twist:-.44*E(1.165,2.321)});
 strike(1.311,-.634,1.086,'blood',.261,.405)
},'.066:45:.22 .171:run 1.103:whoosh 1.308:hit 1.438:run 2.451:breath')
S(2.767,'The two lights go out',()=>C(.407,1.855,2.872-1.236*E(1.222,2.617),-.228,-.111),()=>{
 H(-.611,'falchion',{swing:E(.347,1.578),d:1.456,lean:.072});
 A('knight',.528,'lance',{a:2.421,d:-.91,tilt:.328*E(1.613,2.657),off:t>1.573});
 strike(.983,.363,1.783,'spark')
},'.781:whoosh 1.046:metal 1.523:ash')
S(3.647,'A long clatter',()=>C(.418,1.014-.658*u,5.961-1.127*u,-.049,.191),()=>{
 A('knight',-.321,'',{d:-.508,off:true,down:E(.172,1.393)});
 H(-1.52,'falchion',{a:2.341,d:.733,slack:true,tilt:.413});
 fallSword('lance',.214,.048,1.332);
 fx('dust',1.36,1.515,.169,.156,.689);shake(1.35,.893)
},'.413:metal .688:metal 1.29:crash 1.534:metal 1.936:metal 2.374:tap 2.997:tap')
talk('reaver',37,2.384,'Just us, again','axe',()=>({d:.446,cock:.083,a:-1.216+.354*E(0,1),list:.078*B(0,1.447)}))
S(3.411,'Widen the stance. Find the whistle',()=>C(0,.389+1.049*u,4.692-.884*u,.14,.149),()=>{
 A('reaver',0,'axe',{d:.222,stance:.222*E(.11,1.019),split:.149,a:-.981+1.411*E(1.047,2.761),two:true});
 fx('dust',.637,.446,.032,.233,.245)
},'.192:sand .889:step 1.217:low 2.642:low')
S(2.981,'Use the other hand',[0,.461,.842,-.216,.428],()=>gripShot(1-E(.462,2.129),true),'.157:low .964:cloth 1.891:breath')
S(4.97,'Your name suits you',()=>C(-.056,1.545,2.271-.632*u,.048,-.047),()=>{
 H(.08,'falchion',{d:-.431,a:1.596,smile:.551,tilt:.077,gaze:-.171,cock:.087*B(1.933,4.249)})
},'.394:38 1.994:low:.31')
S(1.818,'Let the question hang',[.117,1.876,1.638,-.11,-.083],()=>A('reaver',0,'axe',{d:.469,a:.968,cock:.082}),'.127:low:.49')
talk('hero',39,3.673,'Neither of us','falchion',{d:-.628,a:1.777,tilt:-.096})
S(4.631,'Aye. I know.',()=>C(.089,1.882,1.851-.396*u,-.106,-.063),()=>{
 A('reaver',0,'axe',{d:.381,a:1.682,tilt:.121*B(.375,2.652),cock:.034,gaze:-.026})
},'.726:40 2.754:41:.74')
S(2.89,'One heartbeat',[0,1.154,8.784,.057,.014],()=>{
 A('reaver',-1.85,'axe',{d:1.376,a:.624,two:true,stance:.176});
 H(1.67,'falchion',{d:-1.424,a:1.211,stance:.123})
},'1.44:heart')
S(2.667,'The haft takes the blow',()=>C(.052,1.299,6.818-u*2.307,.182,-.042),()=>{
 A('reaver',-1.146,'axe',{d:1.36,a:.751-.71*E(.177,.925),two:true,thrust:.436});
 H(1.883-1.424*E(.077,1.107),t<1.234?'falchion':'',{d:-1.382,swing:E(.432,1.244),reach:.621,slack:true,lean:.213});
 strike(.984,-.299,1.416,'spark');if(t>=1.234)fallSword('falchion',.183,1.211,1.145)
},'.155:step .511:whoosh .957:metal 1.851:sand')
S(3.34,'A left. A right. The axe',[0,1.377,4.734,.024,.009],()=>{
 let p=B(.182,1.086),q=B(1.026,1.972),hit=E(1.732,2.363);
 H(.592-.207*p-.162*q,'',{d:-1.468,lean:.162-.187*hit,twist:.236*(p-q),curl:1.48,L:[-.145,.32+.279*p,.263+.396*p],R:[.117,.183,.257+.456*q],eyes:1-.823*hit});
 A('reaver',-.567,'axe',{d:1.39,two:true,a:1.684,thrust:hit,lean:-.268*p+.28*q,cock:-.179*p,twist:.356*(1-hit)});
 strike(.614,-.443,1.836,'blood',.101,.241);shake(1.434);strike(2.244,.429,1.066)
},'.096:step .55:hit 1.436:hit 1.935:whoosh 2.237:cut 2.374:46')
S(2.476,'Under the jaw',()=>C(.039,1.618,3.311,.281,-.118),()=>{
 let a=E(.484,1.047);
 H(.422,'',{d:-1.341,curl:1.549,R:[.138,.212+.488*a,.378+.176*a],duck:.443*(1-a),tilt:-.239,lean:.131});
 A('reaver',-.42,'axe',{d:1.433,a:1.727,cock:.176*a,lean:-.293*a,tilt:-.641*a,eyes:1-a});
 strike(1.057,-.407,1.801,'blood',.137,.231)
},'.259:breath .747:whoosh 1.028:hit:1.3')
S(5.22,'A heartbeat apart',()=>C(.061,1.066-.622*E(.24,3.781),7.447-.362*u,.122,.156+.291*u),()=>{
 let first=E(.206,1.667),last=E(1.326,2.796);
 A('reaver',-.437,'',{d:1.326,down:first,fall:-1,eyes:.035});
 H(.431,'',{d:-1.23,down:last,eyes:.013,curl:.193});
 P('axe',.066,.97-.872*last,.066,-1.684,1,.047,.21);
 P('falchion',-.265,.061,.938,1.664);
 fx('dust',1.53,-1.641,.142,.067,.566,1.26);fx('dust',2.731,1.834,.113,.164,.548,1.465)
},'1.52:thud 1.907:heart 2.743:thud 3.184:sand')
S(4.943,'Sand in the open palm',()=>C(.027,.073,.729-.201*u,.047,.847),()=>{
 const o=fist(-.091,.049,0,-1.65,.121,1.242);o.rotation.x=1.571;
 for(let j=0;j<39;j++){
  let y=.084+(.29+.164*sin(j*1.462))*(1-E(j*.041+.024,1.691+j*.039));
  block(-.042+.071*sin(j*5.242),y,.034*cos(j*4.783),.006,.006,.008,gold,j*.643)
 }
},'.119:sand:.43 1.792:sand:.32')
S(4.466,'Neither man breathes',()=>C(.124,.236,8.626+.973*u,.153,.287+.618*u),()=>{
 A('reaver',-.437,'',{d:1.326,down:1,fall:-1,eyes:0});H(.431,'',{d:-1.23,down:1,eyes:0,curl:.193});
 P('axe',.066,.098,.066,-1.684,1,.047,.21);P('falchion',-.265,.061,.938,1.664)
})

chapter('The gate','insert')
S(2.922,'The latch lifts by itself',[0,0,1],()=>{
 const {start}=special();start.scene.visible=true;start.wrist.visible=start.arm.visible=false;
 custom(start.pose(2.79+.995*E(.693,1.923)))
},'.926:tap 1.671:latch')
S(5.657,'Open on the grass',[0,0,1],()=>{
 const {set}=special();set.scene.visible=true;set.pose(15);set.exit.rotation.y=1.766*E(.464,5.282);
 C(-.58,.856,5.166-.991*u,PI,.054,18.333)
},'.37:creak 1.6:wind 2.686:creak 3.969:wind')
S(4.733,'Blades spring back',()=>C(-.712,.401,2.721-.447*u,PI,.051,18.769),()=>{
 const {set}=special();set.scene.visible=true;set.pose(15);set.exit.rotation.y=1.766+.06*E(.197,1.313)
},'.028:wind 2.231:wind')
applause(8.735,'The Spectator stands and applauds. Fade out',true)
