import {T,v,material,rand,s,rr} from './forms.js';
const FX=2;
function noiseMap(){
 const a=new Uint8Array(256*256*4);
 for(let i=0;i<a.length;i++)a[i]=rand()*255;
 let tex=new T.DataTexture(a,256,256);tex.wrapS=tex.wrapT=T.RepeatWrapping;
 tex.magFilter=tex.minFilter=T.LinearFilter;tex.needsUpdate=true;return tex
}
const vert=`
attribute vec3 color;
varying vec3 N,P,C;
uniform float t,flex;
void main(){
 vec3 pos=position;
 if(flex>0.0){
   float h=max(pos.y,0.);
   pos.x+=h*h*(.69+.54*sin(3.5*pos.x+pos.z*2.-t*3.7)+.36*sin(pos.z*4.+t*2.+pos.x*.9));
   pos.y-=.16*h*h*(1.+sin(3.5*pos.x+pos.z*2.-t*3.7));
 }
 vec4 world=modelMatrix*vec4(pos,1.);
 P=world.xyz;C=color;
 N=normalize((vec4(normalMatrix*normal,0.)*viewMatrix).xyz);
 gl_Position=projectionMatrix*viewMatrix*world;
}`;
const frag=`
varying vec3 N,P,C;
uniform vec3 sun,haze;
uniform float fog,detail,night,flex,lit,ringLight;
uniform sampler2D noiseTex,shadows;
uniform mat4 toLight;
uniform float bias,texel;
float shade(vec3 n){
 vec3 q=(toLight*vec4(P+n*bias*1.4,1.)).xyz*.5+.5;
 float border=smoothstep(.0,.045,min(min(q.x,1.-q.x),min(q.y,1.-q.y)));
 if(border<=0.||q.z>1.||q.z<0.)return 1.;
 float a=0.;
 for(int i=0;i<4;i++){
  vec2 d=vec2(float(i%2),float(i/2))-.5;
  a+=step(q.z-bias*.12,texture2D(shadows,q.xy+d*texel).x);
 }
 return mix(1.,a*.25,border);
}
void main(){
 vec3 n=normalize(N);
 if(!gl_FrontFacing)n=-n;
 vec3 view=cameraPosition-P;
 float dist=length(view);view/=dist;
 float nv=max(0.,dot(n,view));
 float nd=dot(n,sun);
 float sh=nd>0.?shade(n):0.;
 float rim=pow(1.-nv,3.);
 vec2 uv=P.xy+P.z*vec2(.47,.68);
 vec4 pat=texture2D(noiseTex,uv*.083*detail);
 float textureLight=(pat.x-.5)*.10+(texture2D(noiseTex,uv*.019*detail).y-.5)*.15+(texture2D(noiseTex,uv*.52*detail).z-.5)*.06;
 float light=sh*(.32*smoothstep(.0,.12,nd)+.76*max(0.,nd));
 float spec=pow(max(0.,dot(n,normalize(view+sun))),28.);
 vec3 ambient=vec3(.50,.56,.67)+n.y*vec3(.10,.13,.17);
 vec3 fill=vec3(.16,.082,.03)*max(0.,-n.y);
 vec3 col=C*(ambient+fill+light*vec3(.94,.804,.545));
 col+=rim*(.105+.45*light)*vec3(1.,.72,.39)+sh*spec*vec3(.30,.25,.15);
 col+=vec3(.013,.035,.061)*(1.-light);
 col*=1.+textureLight;
 if(flex>0.)col=C*mix(.45,1.42,smoothstep(.0,.53,P.y))+vec3(.08,.055,.015);
 if(night>.0){
   float a=smoothstep(.0,.32,P.y-.41)*smoothstep(-1.1,.12,P.z);
   col=C.r>.69 ? col*vec3(1.08,.96,.81)+vec3(.20,.092,.035) : mix(col*vec3(.32,.43,.55),col,a);
 }
 if(lit>0.)col*=mix(.5,1.,smoothstep(-.5,.3,P.z));
 if(ringLight>0.){
   float pool=1.-smoothstep(2.65,5.39,length(vec2(P.x+P.y*.56,P.z*.69)));
   float gate=smoothstep(5.,8.43,P.z);
   col*=mix(vec3(.235,.319,.429),vec3(1.025,1.,.956),max(gate,pool));
 }
 col=mix(col,haze,1.-exp(-max(dist-.45,0.)*fog));
 gl_FragColor=vec4(col,1.);
}`;
const postFrag=`
uniform sampler2D frame,depth,noiseTex;
uniform vec2 size;
uniform float aperture, focus, fade, grain, fast;
varying vec2 uv0;
float blur(vec2 p){
 float z=texture2D(depth,p).r;
 float d=1./(50.-z*(50.-.0125));
 return min(1.,abs(d-focus)/d*aperture);
}
void main(){
 vec2 uv=uv0;
 float b=blur(uv);
 vec3 c=texture2D(frame,uv).rgb;
 if(b>.04){
  vec2 r=vec2(1.,0.); vec3 a=c;float count=1.;
  for(int i=0;i<14;i++){
    if(fast>.5&&i>=6) break;
    r=mat2(-.7374,.6755,-.6755,-.7374)*r;
    vec2 q=uv+r*sqrt(float(i)+.5)*b*mix(.0043,.0059,fast)*vec2(.44,1.);
    float w=fast>.5?1.:.1+smoothstep(.15,.9,blur(q)/b);
    a+=texture2D(frame,q).rgb*w;count+=w;
  }
  c=a/count;
 }
 vec2 d=uv-.5;
 float vig=1.06-.78*dot(d,d);
 c=(c-.36)*1.09+.36;
 c=vec3(.024,.030,.054)+max(vec3(0),c)*vec3(1.,.987,.978)*vig;
 float f=texture2D(noiseTex,(gl_FragCoord.xy+grain)/256.).x-.5;
 gl_FragColor=vec4((c+f*.046)*fade,1.);
}`;
export function setup(canvas){
 const gl=new T.WebGLRenderer({canvas,antialias:false,alpha:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
 gl.autoClear=false;
 const world=new T.Scene(),cam=new T.PerspectiveCamera(35,2.25,.02,80);
 const light=new T.OrthographicCamera(-4,4,4,-4,.1,24);
 const depth=new T.MeshDepthMaterial({side:T.DoubleSide});
 const target=(w,h)=>new T.WebGLRenderTarget(w,h,{depthTexture:new T.DepthTexture(w,h),minFilter:T.LinearFilter,magFilter:T.LinearFilter});
 const shadow=target(1024,1024),scene=target(1200,534);
 const noise=noiseMap();
 let uniforms={t:0,ringLight:0,flex:0,night:0,sun:v(-.7,.9,.48).normalize(),haze:v(.89,.69,.48),fog:.04,detail:1,shadows:shadow.depthTexture,toLight:new T.Matrix4(),bias:.004,texel:1/1024,noiseTex:noise,lit:0};
 let wrap=obj=>Object.fromEntries(Object.entries(obj).map(([k,value])=>[k,{value}]));
 const u=wrap(uniforms);
 const clay=new T.ShaderMaterial({vertexShader:vert,fragmentShader:frag,uniforms:u,side:T.DoubleSide});
 material(clay);
 const meadow=new T.ShaderMaterial({vertexShader:vert,fragmentShader:frag,uniforms:{...u,flex:{value:1}},side:T.DoubleSide});
 const fx=new T.Scene(), ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const screen=wrap({frame:scene.texture,depth:scene.depthTexture,noiseTex:noise,size:new T.Vector2(),focus:1,aperture:0,fade:1,grain:0,fast:0});
 const fullVert='varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}';
 const plane=new T.PlaneGeometry(2,2);
 fx.add(new T.Mesh(plane,new T.ShaderMaterial({uniforms:screen,vertexShader:fullVert,fragmentShader:postFrag,depthTest:false})));
 let sky=new T.Mesh(plane,new T.ShaderMaterial({
   vertexShader:'varying vec3 dir;void main(){dir=(vec4(position.x/projectionMatrix[0][0],position.y/projectionMatrix[1][1],-1.,0.)*viewMatrix).xyz;gl_Position=vec4(position.xy,1.,1.);}',
   fragmentShader:'varying vec3 dir;void main(){float up=normalize(dir).y;gl_FragColor=vec4(mix(vec3(1.,.95,.72),vec3(.23,.56,.69),smoothstep(0.,.7,up)),1.);}',depthWrite:false}));
 sky.frustumCulled=false;sky.layers.set(FX);sky.renderOrder=5;world.add(sky);
 cam.layers.enable(FX);
 const ctx=gl.getContext(),info=ctx.getExtension('WEBGL_debug_renderer_info');
 const software=info && /swiftshader|llvmpipe|software/i.test(ctx.getParameter(info.UNMASKED_RENDERER_WEBGL));
 let quality=1;
 function resize(q=quality){
  quality=q;
  const w=Math.round(Math.min(canvas.clientWidth*devicePixelRatio,1728)*q/18)*18||1152,h=w*4/9;
  const fast=q<.68;
  const shadowSize=fast?384:1024;
  if(shadow.width!==shadowSize)shadow.setSize(shadowSize,shadowSize);
  u.texel.value=1/shadowSize;
  screen.fast.value=fast?1:0;
  gl.setSize(w,h,false);scene.setSize(w,h);screen.size.value.set(w,h)
 }
 function render(t,{eye,aim,fov,focus,roll=0,aperture=.32,fog=.035,haze=[.88,.70,.5],sun=[-.73,.95,.57],center=aim,radius=3,detail=1,fade=1,night=0,lit=0,ringLight=0}){
  cam.position.copy(eye);cam.lookAt(aim);cam.rotateZ(roll);cam.fov=fov;cam.updateProjectionMatrix();
  u.ringLight.value=ringLight;u.t.value=t;u.sun.value.set(...sun).normalize();u.fog.value=fog;u.haze.value.set(...haze);u.detail.value=detail;
  u.night.value=night;u.lit.value=lit;
  light.left=light.bottom=-radius;light.right=light.top=radius;
  light.position.copy(center).addScaledVector(u.sun.value,11);light.lookAt(center);light.updateProjectionMatrix();light.updateMatrixWorld();
  u.toLight.value.multiplyMatrices(light.projectionMatrix,light.matrixWorldInverse);u.bias.value=radius*1.64/shadow.width;
  world.overrideMaterial=depth;gl.setRenderTarget(shadow);gl.clear();gl.render(world,light);world.overrideMaterial=null;
  gl.setRenderTarget(scene);gl.clear();gl.render(world,cam);
  screen.focus.value=focus??eye.distanceTo(aim);screen.aperture.value=aperture;screen.grain.value=Math.floor(t*24)*13;screen.fade.value=fade;
  gl.setRenderTarget(null);gl.clear();gl.render(fx,ortho)
 }
 return {gl,world,render,meadow,resize,cam,software}
}
// Transparent elements do not cast into the key light.
export function special(o){o.layers.set(FX);return o}
export function contact(p,x,y,z,w,d,alpha=.6){
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{alpha:{value:alpha}},vertexShader:'varying vec2 xy;void main(){xy=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 xy;uniform float alpha;void main(){gl_FragColor=vec4(.062,.027,.035,alpha*pow(max(0.,1.-dot(xy,xy)),2.));}'});
 let o=special(new T.Mesh(new T.PlaneGeometry(w,d),m));o.rotation.x=-Math.PI/2;o.position.set(x,y,z);p.add(o);return o
}
export function motes(p,x,y,z,w,h,d,n,size){
 let geo=new T.BufferGeometry(),a=[];
 for(let i=0;i<n;i++)a.push(rr(-w,w),rr(-h,h),rr(-d,d));
 geo.setAttribute('position',new T.Float32BufferAttribute(a,3));
 let u={t:{value:0}},mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:u,blending:T.AdditiveBlending,vertexShader:`
 uniform float t;varying float f;
 void main(){vec3 pos=position;
 float seed=pos.x*63.+pos.z*41.;
 pos.x+=.06*sin(seed+t*.8);pos.y+=.037*cos(t*1.4+seed)+.06*sin(t*.48+seed);
 vec4 q=modelViewMatrix*vec4(pos,1.);
 gl_Position=projectionMatrix*q;gl_PointSize=clamp(${size.toFixed(2)}/(-q.z),1.,6.);f=.24+.21*sin(seed+t*1.7);}`,
 fragmentShader:'varying float f;void main(){gl_FragColor=vec4(1.,.79,.40,f*smoothstep(.5,.0,length(gl_PointCoord-.5)));}'});
 let o=special(new T.Points(geo,mat));p.add(o);o.position.set(x,y,z);return t=>u.t.value=t
}
