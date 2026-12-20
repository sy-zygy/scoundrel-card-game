// All scene drawing takes place in integer art coordinates.
const W=384,H=216, ink='#08091d', deep='#100e26', ivory='#fff4d9', gold='#ffca70';
const pi=Math.PI, {sin,cos,floor,round,abs,min,max,pow,sqrt}=Math;
let ctx, t=0, frame=0, seed=1;
function rnd(){ seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296 }
function pick(a){return a[floor(rnd()*a.length)]}
function rand(a,b){return floor(a+rnd()*(b-a+1))}
function clamp(v,a=0,b=1){return min(b,max(a,v))}
function phase(a,b,time=t){return clamp((time-a)/(b-a))}
function ease(x){return x*x*(3-2*x)}
function go(a,b,time=t){return ease(phase(a,b,time))}
function mix(a,b,m){return a+(b-a)*m}
function keys(list,time=t,linear=false){
  for(let i=2;i<list.length;i+=2) if(time<list[i]){
    let k=phase(list[i-2],list[i],time);
    return mix(list[i-1],list[i+1],linear?k:ease(k))
  }
  return list[list.length-1]
}
function surface(w=W,h=H){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function on(c,fn){let old=ctx;ctx=c.getContext('2d',{willReadFrequently:true});ctx.imageSmoothingEnabled=false;ctx.save();fn();ctx.restore();ctx=old;return c}
function at(x,y,fn,flip=1,s=1){ctx.save();ctx.translate(round(x),round(y));ctx.scale(flip*s,s);fn();ctx.restore()}
function alpha(a,fn){if(a<=0)return;ctx.save();ctx.globalAlpha*=min(a,1);fn();ctx.restore()}
function box(c,x,y,w=1,h=1){ctx.fillStyle=c;ctx.fillRect(round(x),round(y),round(w),round(h))}
function line(c,x,y,u,v,w=1){
  let d=max(abs(u-x),abs(v-y),1),m=floor(w/2);
  for(let i=0;i<=d;i++)box(c,x+(u-x)*i/d-m,y+(v-y)*i/d-m,w,w)
}
function path(c,pts,w=1){for(let i=2;i<pts.length;i+=2)line(c,pts[i-2],pts[i-1],pts[i],pts[i+1],w)}
function poly(c,...p){
  let top=1e3,bot=-1e3;
  for(let i=1;i<p.length;i+=2){top=min(p[i],top);bot=max(p[i],bot)}
  for(let y=round(top);y<round(bot);y++){
    let xs=[];
    for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
      let a=p[i+1],b=p[j+1];
      if((a>y+.5)!=(b>y+.5))xs.push(round(p[i]+(p[j]-p[i])*(y+.5-a)/(b-a)))
    }
    xs.sort((a,b)=>a-b);
    for(let j=0;j<xs.length;j+=2)box(c,xs[j],y,xs[j+1]-xs[j])
  }
}
function oval(c,x,y,rx,ry){
  for(let j=-ry;j<=ry;j++){let i=round(rx*sqrt(1-(j/(ry+.25))**2));box(c,x-i,y+j,i*2+1)}
}
function stamp(pal,arr,x=0,y=0){
  for(let j=0;j<arr.length;j++)for(let i=0;i<arr[j].length;i++){
    let c=pal[arr[j][i]]; if(c)box(c,x+i,y+j)
  }
}
function grad(x,y,w,h,cols,horiz=false){
 let g=ctx.createLinearGradient(x,y,horiz?x+w:x,horiz?y:y+h);cols.forEach((c,i)=>g.addColorStop(i/(cols.length-1),c));box(g,x,y,w,h)
}
function light(x,y,r,col,intensity=.5,ry=r,mode='lighter'){
 ctx.save();ctx.globalCompositeOperation=mode;ctx.translate(x,y);ctx.scale(1,ry/r);
 let g=ctx.createRadialGradient(0,0,0,0,0,r);
 g.addColorStop(0,col);g.addColorStop(.34,col+'88');g.addColorStop(.70,col+'22');g.addColorStop(1,col+'00');
 ctx.globalAlpha*=clamp(intensity);box(g,-r,-r,r*2,r*2);ctx.restore()
}
function glint(x,y,size=3,c='#fff5ba'){
 light(x,y,9,c,.36);line(c,x-size,y,x+size,y);line(c,x,y-size-1,x,y+size+1);box('#ffffff',x-1,y-1,3,3)
}
function rgb(r,g,b){return 'rgb('+clamp(round(r),0,255)+','+clamp(round(g),0,255)+','+clamp(round(b),0,255)+')'}
// Transient sprite buffers are reused. Keeping the tiny art surfaces in
// system memory also avoids repeated GPU uploads between compositing passes.
const buffers=new Map();
function buffer(key,w,h){
  const id=key+'-'+w+'x'+h;
  if(!buffers.has(id))buffers.set(id,surface(w,h));
  const c=buffers.get(id);
  c.getContext('2d',{willReadFrequently:true}).clearRect(0,0,w,h);
  return c
}
function outline(canvas,color=ink,d=1){
 const v=on(buffer('mask',canvas.width,canvas.height),()=>{
   ctx.drawImage(canvas,0,0);ctx.globalCompositeOperation='source-in';box(color,0,0,canvas.width,canvas.height)
 });
 return on(buffer('rim',canvas.width,canvas.height),()=>{
   for(let i=1;i<=d;i++){ctx.drawImage(v,i,0);ctx.drawImage(v,-i,0);ctx.drawImage(v,0,i);ctx.drawImage(v,0,-i)}
   ctx.drawImage(canvas,0,0)
 })
}
function sprite(x,y,w,h,originX,originY,fn,dir=1){
 const c=buffer('sprite',w,h);
 on(c,()=>at(originX,originY,fn));
 at(x,y,()=>ctx.drawImage(outline(c),-originX,-originY),dir)
}
function cast(x,y,w,h){
 alpha(.28,()=>oval('#261333',x,y,w,h));alpha(.54,()=>oval('#190f25',x,y,w*.78|0,max(1,h-2)))
}
