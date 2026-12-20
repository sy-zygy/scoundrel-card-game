import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
createServer(async(req,res)=>{
 if(!['/','/index.html'].includes(req.url.split('?')[0])){res.writeHead(404).end();return}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});
 res.end(await readFile(new URL('../../index.html',import.meta.url)))
}).listen(3000,'127.0.0.1')
