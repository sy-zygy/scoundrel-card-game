import {cuts,cutAt,cast} from './stage.js'
import {s,v,mix} from './forms.js'

// Offsets from the shots in screenplay.md, in seconds. An encounter is
// resolved once, even when the choreography has several contacts.
const at=(shot,offset)=>cuts[shot-9].start+offset
export const wounds=[
 // shot, contact, HP after contact
 [11,.788,13],[15,1.446,19],
 [22,.856,16],[27,.81,10],
 [36,.777,5],[40,.622,1],
 [49,1.446,6],[52,.972,5],[53,1.104,3],
 [81,1.37,5],[84,.847,2],[93,1.446,12],
 [104,1.229,11],[106,1.446,18],[121,.582,15],
 [133,1.401,7],[137,1.446,15],[140,.564,8],[145,1.624,3],
 [152,1.641,1],[155,2.259,5],[165,1.78,14],
 [172,.742,9],[188,1.311,7],[200,2.244,0]
].map(([shot,offset,hp])=>({time:at(shot,offset),hp,shot}))

export const defeats={
 minotaur:at(11,1.44),boar:at(22,1.153),wyrm:at(28,.661),
 ash:at(37,.421),witch:at(40,1.51),specter:at(45,2.169),
 fiend:at(47,.934),brute:at(52,.972),viper:at(53,1.328),
 cyclops:at(66,.935),shade:at(67,.615),siren:at(84,1.312),spider:at(85,1.029),
 wasp:at(104,.846),banshee:at(121,.582),hound:at(121,1.401),kobold:at(122,.867),
 goblin:at(127,1.542),mad:at(133,1.472),ice:at(140,1.832),giant:at(146,3.241),
 wight:at(152,1.371),leech:at(154,.579),hydra:at(172,2.128),
 knight:at(189,1.573),reaver:at(201,1.057)
}

// Keep the bars within the action, out of the cutaways and conversations.
const coverage=[
 [11,15],[18],[22,23],[26,28],[31],[34,37],[40],[44,47],[49,53],
 [58],[63],[66,67],[69],[71,72],[81],[84,85],[93],[99],[101],[103,106],
 [113],[120,122],[127],[131],[133],[136,137],[139,140],[145,146],
 [152,155],[157],[159,160],[162],[164,165],[171,172],[176],[188,189],[198,201]
]
const active=new Set()
for(const [from,to=from] of coverage)for(let i=from;i<=to;i++)active.add(i)

// Interpolate directly from the last contact. Rewinding, jumping to an
// insert and replaying give exactly the same fill as continuous playback.
export function health(id,time){
 const isHero=id==='hero'
 const i=isHero?wounds.findLastIndex(hit=>time>=hit.time):-1
 const {time:hit,hp}=isHero?wounds[i]??{time:-Infinity,hp:20}:{time:defeats[id],hp:0}
 const prev=isHero?(wounds[i-1]?.hp??20):20
 const elapsed=time-hit,heals=hp>prev
 const span=heals?.68:isHero?.36:.23
 const level=mix(prev,hp,s(0,span,elapsed))
 const trail=mix(prev,hp,s(.1,span+.15,elapsed))
 return {fill:level/20,trail:trail/20,heals,flash:s(0,.06,elapsed)*(1-s(.09,span+.25,elapsed)),
  opacity:hp>0?1:1-s(span+.12,span+.43,elapsed)}
}

// Headroom in model space. Humanoid origins are at the belt, beasts at
// the ground and the Minotaur at his articulated skull.
const anchors={
 minotaur:[0,.86,0],boar:[0,1.22,.12],hound:[0,1.19,.15],
 wyrm:[0,2.56,.7],leech:[0,.56,.39],viper:[0,.63,.4],spider:[0,.25,0],
 wasp:[0,.31,0],hydra:[0,3.32,0],
 ash:[0,1.12,0],ice:[0,1.12,0],witch:[0,1.12,0],mad:[0,1.12,0]
}
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
function headroom(id,node,cam,shot,local){
 let anchor=anchors[id]??[0,.99,.02]
 if(id==='wyrm'&&shot===27)anchor=[1.04,3.03,.06]
 if(id==='fiend')anchor=[0,-.94,0]
 const p=v(...anchor).applyMatrix4(node.matrixWorld).project(cam)
 if(p.z>1||p.z< -1)return null
 let x=(1+p.x)/2,y=(1-p.y)/2-.041
 // Keep the tracks clear of faces where the actors grapple, tumble
 // or cross one another. An insert can have an ankle instead of a head.
 if(shot===11){
  if(id==='minotaur')x+=.08
  if(id==='hero')x-=.06*s(.37,1.12,local)
 }
 if(shot===13&&id==='hero')return null
 if(shot===27&&id==='hero')x-=.064*(1-s(.17,.83,local))
 if(shot===45&&id==='specter')y=Math.min(y,.101)
 if(shot===52&&id==='hero')x-=.05*s(.21,.94,local)
 if(shot===153&&id==='hero')return null
 if(shot===53&&id==='hero')x=.202+.142*s(.12,1.39,local)
 if(shot===85&&id==='hero')return null
 if(shot===104&&id==='hero')x-=.066
 if(shot===104&&id==='wasp')x+=.043
 if(shot===52&&id==='brute')x+=.047
 if(shot===52&&id==='viper')x+=.043*s(1,1.71,local)
 if(shot===85&&id==='spider')x+=.042*s(.13,.77,local)
 if(shot===22&&id==='hero'&&local>1.35){
  // Follow the tuck through a full forward roll without orbiting the body.
  const q=v(0,0,0).applyMatrix4(node.matrixWorld).project(cam)
  const k=s(1.35,1.62,local)*(1-s(2.41,2.7,local))
  x=mix(x,(1+q.x)/2,k);y=mix(y,.064,k)
 }
 if(shot===47&&id==='fiend'){
  x=.57;y=.055+.075*s(.01,.84,local)+.44*s(.931,1.446,local)
 }
 if(shot===37&&local>1.42)return null
 if(shot===46&&local<.81)return null
 if(shot===104&&id==='wasp'&&local<.38)return null
 if(x<-.025||x>1.025||y>.89)return null
 return {x:clamp(x,.057,.943),y:clamp(y,.05,.805)}
}
export function markers(time,cam){
 if(time<34)return []
 const cut=cutAt(time),shot=cuts.indexOf(cut)+9
 if(!active.has(shot))return []
 const list=[]
 for(const [id,node] of cast){
  const state=health(id,time)
  if(!state.opacity)continue
  const pos=headroom(id,node,cam,shot,time-cut.start)
  if(!pos)continue
  list.push({id,...state,...pos})
 }
 return list
}
