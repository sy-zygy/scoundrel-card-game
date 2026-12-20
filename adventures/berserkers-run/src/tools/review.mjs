import '../film.js'
import {story} from '../story.js'
import {sounds,cuts} from '../stage.js'
import takes from '../../assets/voices/takes.json' with {type:'json'}
import {writeFile} from 'node:fs/promises'
const fmt=t=>new Date(Math.round(t*1000)).toISOString().slice(11,23)
const lines=sounds.filter(([a,n])=>+n>0&&+n<=41)
const cues=lines.map(([a,n])=>fmt(a)+' --> '+fmt(a+takes[n][3])+'\n'+takes[n][1])
await writeFile('assets/audio/dialogue.vtt','WEBVTT\n\n'+cues.join('\n\n')+'\n')

// A timecoded copy for story notes. Keep the screen itself clear of room
// numbers, production labels and other review information.
const player='https://sy-zygy.github.io/scoundrel-card-game/adventures/berserkers-run/index.html'
const time=t=>Math.floor(t/60)+':'+(t%60).toFixed(2).padStart(5,'0')
let md='# The Berserker’s Run · Story text\n\n'+story.length+' lines adapted from the supplied playthrough. The cut and sound run continuously. Press T to hide these lines and H to hide the bars. The dialogue captions use C.\n\nEach time links to the matching moment in the screening room. The scene headings match [the shot list](screenplay.md).\n'
let prev
for(const [start,end,text] of story){
 const section=start<34?'The old arena':cuts.find(c=>c.end>start).section
 if(prev!==section)md+='\n## '+section+'\n\n| In | Out | On screen |\n| --- | --- | --- |\n'
 md+='| ['+time(start)+']('+player+'#t='+(start+.28).toFixed(2)+') | '+time(end)+' | '+text+' |\n'
 prev=section
}
await writeFile('STORY.md',md)
