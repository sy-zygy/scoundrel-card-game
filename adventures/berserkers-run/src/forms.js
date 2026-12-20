import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export { T };
export const PI=Math.PI, TAU=PI*2, {sin,cos,sqrt}=Math;
export const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
export const sat=x=>Math.max(0,Math.min(1,x)), mix=(a,b,u)=>a+(b-a)*u;
export function s(a,b,t){const u=sat((t-a)/(b-a));return u*u*(3-2*u)}
export function key(t,...keys){
  for(let i=2;i<keys.length;i+=2) if(t<keys[i])return mix(keys[i-1],keys[i+1],s(keys[i-2],keys[i],t));
  return keys.at(-1);
}
let seed=2751;
export function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
export const rr=(a,b)=>mix(a,b,rand());
export function tint(c,f){return (Math.min(255,Math.round((c>>16)*f))<<16)+(Math.min(255,Math.round((c>>8&255)*f))<<8)+Math.min(255,Math.round((c&255)*f))}
export function group(parent,x=0,y=0,z=0){
 let g=new T.Group();g.position.set(x,y,z);parent?.add(g);return g
}
export let clay;
export function material(m){clay=m}
const ico=new T.IcosahedronGeometry(1,1), block=new T.BoxGeometry();
function obj(p,geo,c,x,y,z){
 let o=new T.Mesh(geo,clay);o.userData.paint=c;o.position.set(x,y,z);p.add(o);return o
}
export function oval(p,c,x,y,z,rx,ry,rz,d=1){
 let o=obj(p,d===1?ico:new T.IcosahedronGeometry(1,d),c,x,y,z);o.scale.set(rx,ry,rz);return o
}
export function box(p,c,x,y,z,w,h,d){
 let o=obj(p,block,c,x,y,z);o.scale.set(w,h,d);return o
}
export function tris(p,c,verts){
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.computeVertexNormals();
 return obj(p,geo,c,0,0,0)
}
// Faceted loft. Each profile gives height, half-width, half-depth and optional offsets.
export function loft(p,c,rows,n=10,phase=0){
 let a=[];
 for(let [y,xr,zr,z=0,x=0] of rows){
  let ring=[];
  for(let k=0;k<n;k++){let r=TAU*k/n+phase;ring.push([x+xr*sin(r),y,z+zr*cos(r)])}
  a.push(ring)
 }
 return join(p,c,a)
}
function join(p,c,rings){
 let verts=[],n=rings[0].length;
 for(let k=0;k<n;k++){
  let j=(k+1)%n;
  for(let i=1;i<rings.length;i++){
   let a=rings[i-1],b=rings[i];
   verts.push(...a[k],...a[j],...b[k],...b[k],...a[j],...b[j])
  }
  if(k>0&&k<n-1){let a=rings[0],b=rings.at(-1);verts.push(...a[0],...a[j],...a[k],...b[0],...b[k],...b[j])}
 }
 return tris(p,c,verts)
}
// Tapered cross sections carried along a 3D spine.
export function strand(p,c,rows,n=7){
 const pts=rows.map(r=>v(...r)), rings=[];let side;
 for(let i=0;i<pts.length;i++){
  const q=pts[i],ax=pts[Math.min(i+1,pts.length-1)].clone().sub(pts[Math.max(0,i-1)]).normalize();
  if(!side)side=Math.abs(ax.z)<.89?v(0,0,1):v(0,1,0);
  const across=ax.clone().cross(side).normalize();side=across.clone().cross(ax).normalize();
  let ring=[];
  for(let j=0;j<n;j++){
   let a=TAU*j/n;
   ring.push(q.clone().addScaledVector(side,cos(a)*rows[i][3]).addScaledVector(across,sin(a)*(rows[i][4]??rows[i][3])).toArray())
  }
  rings.push(ring)
 }
 return join(p,c,rings)
}
export function ring(p,c,x,y,z,r,w,n=18){
 return obj(p,new T.TorusGeometry(r,w,6,n),c,x,y,z)
}
export function pin(p,c,x,y,z,r,len,n=10){
 let part=loft(p,c,[[-len/2,r,r],[len*.26,r,r],[len/2,r*.76,r*.76]],n);
 part.rotation.x=PI/2;part.position.set(x,y,z);return part
}
// Bake a rigid assembly to one draw, keeping articulated nodes separate.
export function bake(root){
 let list=[];
 root.updateWorldMatrix(true,true);let inv=root.matrixWorld.clone().invert();
 root.traverse(o=>{
  if(!o.isMesh)return;
  let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone(),c=o.userData.paint;
  if(c!=null){
   let colors=new Float32Array(g.attributes.position.count*3);
   for(let i=0;i<colors.length;i+=3){colors[i]=(c>>16)/255;colors[i+1]=(c>>8&255)/255;colors[i+2]=(c&255)/255}
   g.setAttribute('color',new T.BufferAttribute(colors,3))
  }
  g.deleteAttribute('uv');g.applyMatrix4(inv.clone().multiply(o.matrixWorld));list.push(g)
 });
 let geo=mergeGeometries(list);geo.computeVertexNormals();geo.computeBoundingSphere();
 root.clear();let mesh=new T.Mesh(geo,clay);root.add(mesh);return root
}
export function along(o,a,b){
 const delta=b.clone().sub(a);
 o.position.copy(a);o.scale.y=delta.length();
 o.quaternion.setFromUnitVectors(v(0,1,0),delta.normalize())
}
export function joint(a,b,pole,l1,l2){
 let dir=b.clone().sub(a),len=dir.length();dir.normalize();
 let offset=(len*len+l1*l1-l2*l2)/(2*len);
 let perp=pole.clone().addScaledVector(dir,-pole.dot(dir)).normalize();
 return a.clone().addScaledVector(dir,offset).addScaledVector(perp,sqrt(Math.max(0,l1*l1-offset*offset)))
}
