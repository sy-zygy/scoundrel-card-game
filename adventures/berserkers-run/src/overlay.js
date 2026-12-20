import {markers} from './health.js'
import {story} from './story.js'
import {s} from './forms.js'

export function overlay(camera){
 const rails=document.querySelector('#health'),prose=document.querySelector('#prose')
 const items=new Map()
 function bar(id){
  const el=document.createElement('div')
  el.className='bar '+(id==='hero'?'gold':'red')
  el.dataset.actor=id
  el.innerHTML='<i></i><b></b>'
  rails.appendChild(el)
  items.set(id,el)
  return el
 }
 return time=>{
  if(!prose.hidden){
   const cue=story.find(([start,end])=>time>=start&&time<end)
   const line=cue?.[2]??''
   if(prose.textContent!==line)prose.textContent=line
   if(cue)prose.style.opacity=s(0,.25,time-cue[0])*s(0,.29,cue[1]-time)
  }
  if(rails.hidden)return
  const live=markers(time,camera)
  for(const [id,el] of items)if(!live.some(m=>m.id===id))el.hidden=true
  for(const {id,x,y,opacity,fill,trail,flash,heals} of live){
   const el=items.get(id)??bar(id)
   el.hidden=false
   el.style.left=x*100+'%';el.style.top=y*100+'%'
   el.style.opacity=opacity
   el.classList.toggle('healing',heals)
   el.style.setProperty('--flash',flash)
   el.firstChild.style.transform='scaleX('+trail+')'
   el.lastChild.style.transform='scaleX('+fill+')'
  }
 }
}
