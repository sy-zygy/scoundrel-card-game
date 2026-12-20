// Sampling every frame on the review grid catches discontinuous or invalid transforms,
// including ones that don't occur in the stills used for shot review.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {direction} from '../sequence.js'
import {T,material} from '../forms.js'
import {duration,cuts,sounds,spoken} from '../stage.js'
import takes from '../../assets/voices/takes.json' with {type:'json'}
import {story} from '../story.js'
import {health,wounds,defeats,markers} from '../health.js'
let n=0
const camera=new T.PerspectiveCamera(35,2.25,.02,80)
const contacts=[...Object.entries(defeats),...wounds.map(({time})=>['hero',time])]
const errors=new Set()
const world=new T.Scene(),gallery=new T.MeshBasicMaterial()
material(gallery)
const draw=direction({world,meadow:gallery,render(t,c){
 if(![...c.eye,...c.aim,c.fov].every(Number.isFinite))throw Error('Invalid camera at '+t)
 camera.position.copy(c.eye);camera.lookAt(c.aim);camera.rotateZ(c.roll||0)
 camera.fov=c.fov;camera.updateProjectionMatrix();camera.updateMatrixWorld()
 world.updateMatrixWorld()
 const live=markers(t,camera)
 if(t<36.58||t>=598.833)assert.equal(live.length,0)
 for(const [i,{id,x,y,opacity,fill,trail,flash}] of live.entries()){
  assert(id==='hero'||id in defeats)
  assert([x,y,opacity,fill,trail,flash].every(a=>a>=0&&a<=1),'invalid bar '+id+' at '+t)
  for(const other of live.slice(i+1)){
   const dx=(id==='hero'||other.id==='hero')?.077:.068
   if(Math.abs(x-other.x)<dx+.002&&Math.abs(y-other.y)<.042)
    errors.add('overlap '+id+' and '+other.id+' at '+t)
  }
 }
 for(const [id,hit] of contacts){
  if(t>hit-.205&&t<hit+.415&&!live.some(m=>m.id===id))errors.add('missing '+id+' at '+t)
 }
 world.traverseVisible(m=>{
  if(m.isMesh&&!m.matrixWorld.elements.every(Number.isFinite))throw Error('Invalid object at '+t)
 })
 n++
}})
const dialogue=readFileSync('assets/voices/lines.txt','utf8').trim().split('\n')
const lines=sounds.filter(([at,n])=>Number(n)>=1&&Number(n)<=41)
assert.equal(lines.length,dialogue.length)
lines.forEach(([at,n],i)=>{
 assert.equal(+n,i+1)
 assert.equal(dialogue[i],takes[n].slice(0,2).join('|'))
 assert.equal(spoken(at+.1)?.[1],n)
 assert(at+takes[n][3] <= cuts.find(c=>c.end>at).end)
})
// Text and optional dialogue captions should never contend for the same frame.
for(let [i,[start,end,line]] of story.entries()){
 assert(start>=(story[i-1]?.[1]??0)&&end>start&&end<duration)
 assert(line.length/(end-start-.36)<16,'short reading time '+line)
 assert(!lines.some(([a,id])=>a<end&&a+takes[id][3]>start),'speech during '+line)
}
assert.equal(Object.keys(defeats).length,26)
for(const [id,hit] of Object.entries(defeats)){
 assert.equal(health(id,hit-.1).fill,1);assert.equal(health(id,hit+.3).fill,0)
}
assert.equal(health('hero',0).fill,1)
assert.equal(health('hero',duration).fill,0)
const remaining=[13,19,16,10,5,1,6,5,3,5,2,12,11,18,15,7,15,8,3,1,5,14,9,7,0]
assert.equal(wounds.length,remaining.length)
for(const [i,{time}] of wounds.entries())assert.equal(health('hero',time+.8).fill,remaining[i]/20)
for(let i=0;i<=duration*24;i++)draw(i/24)
draw(duration)
for(const cut of [...cuts].reverse()){draw(cut.start);draw(cut.end-.001)}
assert.deepEqual([...errors],[])
console.log(story.length,'story cues,',wounds.length,'health changes,',Object.keys(defeats).length,'defeats')
console.log(n,'samples checked,',cuts.length+8,'shots,',lines.length,'spoken cues,',duration,'seconds')
