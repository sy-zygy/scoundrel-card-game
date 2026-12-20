import {build} from 'esbuild'
import {readFile,writeFile} from 'node:fs/promises'
const js=await build({entryPoints:['src/main.js'],bundle:true,loader:{'.mp3':'dataurl'},minify:true,write:false,format:'iife',target:'es2020'});
const license=await readFile('node_modules/three/LICENSE','utf8');
const page=await readFile('src/page.html','utf8');
await writeFile('index.html',page.replace('/*SCRIPT*/',()=> '/*\n'+license+'*/\n'+js.outputFiles[0].text))
