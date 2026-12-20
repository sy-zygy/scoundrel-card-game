import {sound} from '../opening-sound.js'
import {writeFileSync} from 'node:fs'
const channels=[];
globalThis.AudioContext=class{
 createBuffer(_,size){return {getChannelData:n=>channels[n]=new Float32Array(size)}}
 createGain(){return {gain:{},connect(){}}}
 createBufferSource(){return {connect(){},start(){}}}
 resume(){}
}
sound().start(0,false)
for(let i=0;i<2;i++)writeFileSync(process.argv[2]+i+'.raw',Buffer.from(channels[i].buffer))
