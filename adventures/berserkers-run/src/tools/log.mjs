import '../film.js'
import {duration,cuts,chapters,sounds} from '../stage.js'
import takes from '../../assets/voices/takes.json' with {type:'json'}
import {readFile,writeFile} from 'node:fs/promises'
const time=x=>Math.floor(x/60)+':'+(x%60).toFixed(2).padStart(5,'0')
console.log(duration,cuts.length,chapters.length)
const lines=sounds.filter(([a,b])=>+b>0&&+b<=41)
if(lines.some((q,i)=>+q[1]!==i+1))throw new Error('Line order')
for(let [at,n] of lines){
 const c=cuts.find(c=>at<c.end);if(c.end<at+takes[n][3])console.log('overlap',n,c.end-at-takes[n][3])
}
let md='# The Berserker’s Run • full cut\n\n'+time(duration)+' · '+(cuts.length+8)+' shots · 24 fps review grid\n\nUse the square bracket keys to move between scenes. See [Story text](STORY.md) for the timed on-screen lines.\n'
md+='\n'+await readFile('src/opening.md','utf8')
for(let [i,c] of cuts.entries()){
 if(cuts[i-1]?.section!==c.section)md+='\n## '+time(c.start)+'  '+c.section+'\n\n| Shot | In | Blocking | Dialogue |\n| --- | --- | --- | --- |\n';
 md+='| '+(i+9)+' | '+time(c.start)+' | '+c.name+' | '+lines.filter(([at])=>at>=c.start&&at<c.end).map(([_,n])=>takes[n][1]).join(' ')+' |\n'
}
await writeFile('screenplay.md',md)
if(process.argv[2])await writeFile(process.argv[2],JSON.stringify({duration,cuts,sounds,chapters}))
