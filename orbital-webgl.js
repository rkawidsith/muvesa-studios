/* MUVESA Orbital Universe / cinematic procedural WebGL renderer.
   No external libraries, CDN, tracking, or paid dependencies. */
(() => {
'use strict';
const PI=Math.PI,TAU=PI*2;
const V=(x=0,y=0,z=0)=>[x,y,z], sub=(a,b)=>a.map((v,i)=>v-b[i]),add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,n)=>a.map(v=>v*n),dot=(a,b)=>a.reduce((n,v,i)=>n+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>mul(a,1/(Math.hypot(...a)||1));
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const tones=[[1,.58,.16],[.16,.72,1],[1,.63,.24],[.63,.29,1],[1,.22,.58],[.13,1.,.58]];
function geometry(segments,rings){const p=[],uv=[],idx=[];for(let j=0;j<=rings;j++){const v=j/rings,ph=v*PI;for(let i=0;i<=segments;i++){const u=i/segments,th=u*TAU;p.push(Math.sin(ph)*Math.cos(th),Math.cos(ph),Math.sin(ph)*Math.sin(th));uv.push(u,1-v)}}for(let j=0;j<rings;j++)for(let i=0;i<segments;i++){const a=j*(segments+1)+i,b=a+segments+1;idx.push(a,b,a+1,b,b+1,a+1)}return {p,uv,idx}}
const vert=`
attribute vec3 aPos;attribute vec2 aUV;
uniform vec3 uCenter,uCam,uRight,uUp,uForward;
uniform float uRadius,uAspect,uFocal,uSpin;
varying vec3 vNormal,vLocal,vWorld;varying vec2 vUV;
void main(){float c=cos(uSpin),s=sin(uSpin);vec3 n=vec3(c*aPos.x+s*aPos.z,aPos.y,-s*aPos.x+c*aPos.z);
vec3 world=uCenter+n*uRadius;vec3 q=world-uCam;float d=dot(q,uForward);
gl_Position=vec4(dot(q,uRight)*uFocal/uAspect,dot(q,uUp)*uFocal,d*1.0004-.04,d);
vLocal=aPos;vNormal=n;vWorld=world;vUV=aUV;}
`;
const frag=`
precision highp float;varying vec3 vNormal,vLocal,vWorld;varying vec2 vUV;
uniform vec3 uCam,uColor,uRight,uUp;uniform float uTime,uKind,uHover,uQuality;uniform sampler2D uTex,uHero;uniform float uHasTex,uHasHero;
float h(vec3 p){p=fract(p*.3183099+vec3(.143,.367,.721));p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float a=.52,v=0.;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.07+vec3(12.3,7.8,19.4);a*=.48;}return v;}
float cells(vec2 p){vec2 id=floor(p),f=fract(p);float v=h(vec3(id,11.));return smoothstep(.13,.19,min(min(f.x,1.-f.x),min(f.y,1.-f.y)))*step(.43,v);}
vec3 tone(vec3 x){return pow(clamp(x,0.,1.),vec3(.72));}
void main(){
 vec3 p=normalize(vLocal),n=normalize(vNormal),view=normalize(uCam-vWorld);
 vec3 l=normalize(vec3(-.75,.82,1.1)), l2=normalize(vec3(.6,-.2,-.8));
 float d=max(0.,dot(n,l)), rim=pow(1.-max(0.,dot(n,view)),3.2),back=max(0.,dot(n,l2));
 float f=fb(p*6.5+uKind*8.7), fine=noise(p*95.), mountains=fb(p*21.), land=smoothstep(.44,.58,f);
 float bend=fb(p*4.+vec3(2.,4.,1.))*2.4;float vein=pow(max(0.,1.-abs(sin((f*12.+mountains*3.+p.y*2.)*3.14159))),8.);
 vec3 base=vec3(.012,.018,.036),albedo;float emissive=0.,metal=.22,rough=.35;
 float lat=asin(p.y)/3.14159+.5,lon=atan(p.z,p.x)/6.28318+.5;vec2 map=vec2(lon,lat);
 vec3 tex=texture2D(uTex,map).rgb;
 if(uKind<.5){
   // Metallic gold core: veins in metallic layered rock and hot energy channels.
   float bands=sin((p.y+f*.25)*37.+bend)*.5+.5;
   albedo=mix(vec3(.09,.038,.014),vec3(.96,.56,.15),smoothstep(.22,.82,land*.6+bands*.4));
   albedo=mix(albedo,tex*vec3(1.2,.92,.65),uHasTex*.52);albedo*=.76+.55*fine;emissive=vein*.48+pow(max(0.,sin(f*24.+p.y*7.)),14.)*.11;metal=.62;rough=.21;
 }else if(uKind<1.5){
   // Cyan terrestrial knowledge world: continents, oceans and illuminated city networks.
   albedo=mix(vec3(.008,.045,.105),mix(vec3(.04,.19,.29),vec3(.20,.46,.46),mountains),land);
   vec2 grid=vec2(lon*82.,lat*45.);float city=cells(grid)*smoothstep(.45,.65,noise(p*13.))*land;
   float roads=pow(max(0.,1.-abs(sin(grid.x*3.1416))),22.)+pow(max(0.,1.-abs(sin(grid.y*3.1416))),22.);
   emissive=city*.50+roads*.075*land+vein*.06;albedo=mix(albedo,tex*.92,uHasTex*.79);rough=.30;
 }else if(uKind<2.5){
   // Brushed bronze / obsidian luxury world.
   float ribbons=.5+.5*sin(p.y*30.+bend*5.+mountains*3.);
   albedo=mix(vec3(.045,.025,.015),vec3(.58,.32,.095),smoothstep(.31,.8,ribbons*.52+f*.48));
   albedo=mix(albedo,tex*1.06,uHasTex*.78);albedo*=.75+.5*fine;emissive=vein*.23;metal=.75;rough=.19;
 }else if(uKind<3.5){
   // Violet cinematic world: volcanic terrain, clouds, bright fissures.
   albedo=mix(vec3(.019,.012,.07),vec3(.23,.17,.37),land);albedo=mix(albedo,vec3(.43,.32,.53),pow(mountains,3.)*.92);
   float clouds=smoothstep(.54,.74,fb(p*10.+vec3(2.,0.,1.)));albedo=mix(albedo,vec3(.52,.47,.73),clouds*.62);albedo=mix(albedo,tex*.98,uHasTex*.80);emissive=vein*.42;rough=.43;
 }else if(uKind<4.5){
   // Magenta plasma gas giant: turbulent bands and luminous filaments.
   float band=.5+.5*sin(p.y*32.+bend*5.6+f*3.);
   float tempest=fb(p*10.+vec3(9.,2.,0.));
   albedo=mix(vec3(.07,.015,.13),vec3(.45,.12,.34),band*.65+tempest*.35);
   albedo=mix(albedo,tex*1.1,uHasTex*.79);emissive=pow(max(0.,sin(p.y*36.+bend*7.)),13.)*.32+vein*.28;rough=.31;
 }else{
   float grid=cells(vec2(lon*78.,lat*42.));albedo=mix(vec3(.01,.035,.035),vec3(.12,.40,.25),land);albedo=mix(albedo,tex*.96,uHasTex*.66);emissive=grid*.18*land+vein*.16;rough=.27;metal=.45;
 }
 // Face-on miniature diorama is optically projected onto the spherical surface.
 if(uKind>.5 && uHasHero>.5){
   vec2 hu=vec2(.5+dot(n,uRight)*.46,.5+dot(n,uUp)*.46);
   vec3 diorama=texture2D(uHero,hu).rgb;
   float face=smoothstep(.05,.75,max(dot(n,view),0.));
   albedo=mix(albedo,diorama*.96,face*.95);
   emissive+=face*max(0.,max(max(diorama.r,diorama.g),diorama.b)-.58)*.12;
 }
 // Procedural bump detail perturbs normals with local tangent gradients.
 vec3 tangent=normalize(cross(n,vec3(.01,1.,.003)));vec3 bitangent=cross(n,tangent);
 float bump=(noise(p*45.+vec3(.4,0.,0.))-noise(p*45.))*0.15;
 n=normalize(n+tangent*bump+bitangent*(fine-.5)*.17);
 d=max(dot(n,l),0.);float halfspec=pow(max(dot(n,normalize(l+view)),0.),mix(74.,11.,rough));
 float fill=max(dot(n,normalize(vec3(-.5,-.6,.4))),0.);
 vec3 lit=albedo*(.16+.96*d+.16*fill)+albedo*back*.22;
 lit+=mix(vec3(.85,.92,1.),uColor,metal)*halfspec*(.22+metal*.73);
 lit+=uColor*(emissive*(.48+.52*(1.-d)) + rim*.31 + uHover*.035);
 lit+=uColor*pow(1.-max(dot(n,view),0.),9.)*.21;
 gl_FragColor=vec4(tone(lit),1.);
}
`;
const simpleV=`attribute vec3 aPos;uniform vec3 uCam,uRight,uUp,uForward;uniform float uAspect,uFocal,uPoint;varying float vDepth;void main(){vec3 q=aPos-uCam;float d=dot(q,uForward);gl_Position=vec4(dot(q,uRight)*uFocal/uAspect,dot(q,uUp)*uFocal,d*1.0004-.04,d);gl_PointSize=clamp(uPoint*(8./max(d,.5)),1.,5.);vDepth=d;}`;
const simpleF=`precision mediump float;uniform vec4 uLine;uniform float uIsPoint;varying float vDepth;void main(){float a=uLine.a;if(uIsPoint>.5){float r=length(gl_PointCoord-.5);a*=exp(-r*r*14.)*(1.-smoothstep(.43,.5,r));}gl_FragColor=vec4(uLine.rgb,a);}`;
const glowV=`attribute vec2 aQuad;uniform vec3 uCenter,uCam,uRight,uUp,uForward;uniform float uRadius,uFocal,uAspect;varying vec2 vQ;void main(){vec3 w=uCenter+(uRight*aQuad.x+uUp*aQuad.y)*uRadius;float d=dot(w-uCam,uForward);vec3 q=w-uCam;gl_Position=vec4(dot(q,uRight)*uFocal/uAspect,dot(q,uUp)*uFocal,d*1.0004-.04,d);vQ=aQuad;}`;
const glowF=`precision mediump float;varying vec2 vQ;uniform vec3 uColor;uniform float uHover;void main(){float r=length(vQ);float a=exp(-r*r*5.5)*(.29+uHover*.12)+exp(-pow((r-.53)*12.,2.))*.16;gl_FragColor=vec4(uColor,a*(1.-smoothstep(.85,1.0,r)));}`;
const bgV=`attribute vec2 aQuad;varying vec2 vQ;void main(){vQ=aQuad;gl_Position=vec4(aQuad,0.,1.);}`;
const bgF=`precision highp float;varying vec2 vQ;uniform float uAspect,uTime,uPlate,uZoom;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return .52*n(p)+.25*n(p*2.05+1.)+.13*n(p*4.2+3.)+.07*n(p*8.3+5.);}
void main(){vec2 q=vQ*vec2(uAspect,1.);vec2 p=q+vec2(uTime*.004,0.);float warp=fb(p*2.2);float clouds=fb(p*2.7+warp*3.8);float lane=exp(-pow(p.y+.23*sin(p.x*1.25)+.30,2.)*3.1);float dust=pow(clamp(clouds-.08,0.,1.),2.)*lane;
vec3 col=vec3(.005,.008,.020)+dust*vec3(.20,.084,.27)+pow(dust,1.8)*vec3(.35,.23,.14);
float flare=exp(-length((q-vec2(-1.25,.54))*vec2(1.5,2.2))*4.);col+=flare*vec3(.5,.25,.08);
float vign=1.-smoothstep(.35,2.5,length(q));col*=.46+.54*vign;float a=mix(1.,.33,uPlate);gl_FragColor=vec4(col,a);}
`;
function compile(gl,type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
function program(gl,v,f){const p=gl.createProgram(),vs=compile(gl,gl.VERTEX_SHADER,v),fs=compile(gl,gl.FRAGMENT_SHADER,f);gl.attachShader(p,vs);gl.attachShader(p,fs);gl.linkProgram(p);gl.deleteShader(vs);gl.deleteShader(fs);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));return {p,u:{},a:{}}}
function uni(gl,P,name){if(!(name in P.u))P.u[name]=gl.getUniformLocation(P.p,name);return P.u[name]}
function attr(gl,P,name,buf,size){if(!(name in P.a))P.a[name]=gl.getAttribLocation(P.p,name);const a=P.a[name];if(a>=0){gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,size,gl.FLOAT,false,0,0)}}
function buffer(gl,data,target=gl.ARRAY_BUFFER){const b=gl.createBuffer();gl.bindBuffer(target,b);gl.bufferData(target,data,gl.STATIC_DRAW);return b}
function texture(gl,src,redraw){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([30,24,40,255]));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);const obj={tex:t,ready:0};if(src){const img=new Image();img.onload=()=>{try{gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);obj.ready=1;redraw()}catch{}};img.src=src}return obj}
window.MuvesaOrbital3D=function(stage,worlds,onUpdate){
 const canvas=document.createElement('canvas');canvas.className='orb-canvas';canvas.setAttribute('aria-hidden','true');
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false,powerPreference:'default',preserveDrawingBuffer:false});
 if(!gl){stage.dataset.gpu='unavailable';return null}
 let sphere,P,line,glow,bg,quad,starBuffer,ringBuffer,orbitBuffer,texs,heroes;let W=0,H=0,aspect=1,scale=1,small=false,stopped=false,lastState=null,flyId=0,flyFrame=0;
 const camera=V(0,0,8),focus=V(0,0,0),focal=3.33;
 try{
 P=program(gl,vert,frag);line=program(gl,simpleV,simpleF);glow=program(gl,glowV,glowF);bg=program(gl,bgV,bgF);
 const g=geometry(64,42);sphere={pos:buffer(gl,new Float32Array(g.p)),uv:buffer(gl,new Float32Array(g.uv)),idx:buffer(gl,new Uint16Array(g.idx),gl.ELEMENT_ARRAY_BUFFER),count:g.idx.length};
 quad=buffer(gl,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]));
 let seed=1127;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 const stars=[];for(let i=0;i<950;i++)stars.push((rnd()-.5)*38,(rnd()-.5)*20,-8-rnd()*19);starBuffer=buffer(gl,new Float32Array(stars));
 orbitBuffer=gl.createBuffer();ringBuffer=gl.createBuffer();
 texs=[texture(gl,'/orbital-world-1.webp',redraw),...Array.from({length:5},(_,i)=>texture(gl,i===4?'/orbital-hero-4.webp':'/orbital-world-'+i+'.webp',redraw))];heroes=[texture(gl,'',redraw),...Array.from({length:5},(_,i)=>texture(gl,'/orbital-hero-'+i+'.webp',redraw))];
 }catch(e){stage.dataset.gpu='shader-error';console.warn('MUVESA WebGL fallback:',e);return null}
 stage.prepend(canvas);stage.classList.add('orb-webgl');stage.dataset.renderer='webgl';stage.dataset.gpu='available';
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();stopped=true;cancelAnimationFrame(flyFrame);stage.classList.remove('orb-webgl','orb-flying');stage.dataset.renderer='fallback';canvas.hidden=true;onUpdate?.();if(activeDone){let f=activeDone;activeDone=null;f()}});
 let activeDone=null;
 function redraw(){if(lastState&&!stopped&&!activeDone)render(lastState)}
 function resize(){W=stage.clientWidth;H=stage.clientHeight;if(!W||!H)return false;aspect=W/H;small=W<610;scale=Math.min(devicePixelRatio||1,small?1.25:1.65,Math.sqrt(1050000/(W*H)));let x=Math.max(1,Math.round(W*scale)),y=Math.max(1,Math.round(H*scale));if(canvas.width!==x||canvas.height!==y){canvas.width=x;canvas.height=y;gl.viewport(0,0,x,y)}return true}
 function frame(cam=camera,look=focus){let f=norm(sub(look,cam)),r=norm(cross(f,V(0,1,0))),u=cross(r,f);return {cam,r,u,f}}
 function cameraUniform(p,cam){gl.uniform3fv(uni(gl,p,'uCam'),cam.cam);gl.uniform3fv(uni(gl,p,'uRight'),cam.r);gl.uniform3fv(uni(gl,p,'uUp'),cam.u);gl.uniform3fv(uni(gl,p,'uForward'),cam.f);gl.uniform1f(uni(gl,p,'uAspect'),aspect);gl.uniform1f(uni(gl,p,'uFocal'),focal)}
 function getLayout(angle){const corePx=Math.min(W*(small?.42:.245),small?165:310),planetPx=Math.max(small?70:94,Math.min(W*(small?.215:.135),small?105:162));
 const coreR=corePx/H*8/focal/2*2; // CSS diameter / height => projection radius.
 // With camera focal, pixel radius = radius*focal*H/(2*distance).
 const scaleR=(px)=>px*8/(focal*H);
 let rx=aspect*4.8*(small?.35:.35),ry=4.8*(small?.32:.325);
 const arr=[{c:V(0,0,0),r:scaleR(corePx),k:0}];
 for(let i=0;i<worlds.length;i++){let a=angle+i*TAU/worlds.length,z=Math.sin(a)*.75,cor=(8-z)/8;arr.push({c:V(Math.cos(a)*rx*cor,-Math.sin(a)*ry*cor,z),r:scaleR(planetPx),k:i+1})}
 return arr}
 function project(o,cam){const q=sub(o.c,cam.cam),d=dot(q,cam.f),x=W*.5+dot(q,cam.r)*focal/d/aspect*W*.5,y=H*.5-dot(q,cam.u)*focal/d*H*.5;return {x,y,size:o.r*focal/d*H,depth:d}}
 function drawBg(state){gl.disable(gl.DEPTH_TEST);gl.useProgram(bg.p);attr(gl,bg,'aQuad',quad,2);gl.uniform1f(uni(gl,bg,'uAspect'),aspect);gl.uniform1f(uni(gl,bg,'uTime'),state.time);gl.uniform1f(uni(gl,bg,'uPlate'),stage.classList.contains('orb-has-plate')?1:0);gl.uniform1f(uni(gl,bg,'uZoom'),0);gl.drawArrays(gl.TRIANGLES,0,6)}
 function lineDraw(cam,buf,count,mode,color,point=0){gl.useProgram(line.p);cameraUniform(line,cam);attr(gl,line,'aPos',buf,3);gl.uniform4fv(uni(gl,line,'uLine'),color);gl.uniform1f(uni(gl,line,'uIsPoint'),point?1:0);gl.uniform1f(uni(gl,line,'uPoint'),point||1);gl.drawArrays(mode,0,count)}
 function upload(b,arr){gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(arr),gl.DYNAMIC_DRAW)}
 function orbit(cam,angle){const a=[];let rx=aspect*4.8*(small?.35:.35),ry=4.8*(small?.32:.325);for(let i=0;i<=160;i++){const t=i/160*TAU,z=Math.sin(t)*.75,k=(8-z)/8;a.push(Math.cos(t)*rx*k,-Math.sin(t)*ry*k,z)}upload(orbitBuffer,a);lineDraw(cam,orbitBuffer,161,gl.LINE_STRIP,[.95,.66,.29,.30]);}
 function ring(cam,o,time){const a=[];const tilt=o.k===4?.45:o.k===0?.31:.75;let rr=o.r*(o.k===0?1.48:1.35);for(let i=0;i<=100;i++){let t=i/100*TAU;const x=Math.cos(t)*rr,y=Math.sin(t)*rr*.32,z=Math.sin(t)*rr*.83;const c=Math.cos(tilt),s=Math.sin(tilt);a.push(o.c[0]+x*c-y*s,o.c[1]+x*s+y*c,o.c[2]+z)}upload(ringBuffer,a);lineDraw(cam,ringBuffer,101,gl.LINE_STRIP,[...tones[o.k],o.k===0?.68:.37])}
 function halo(cam,o,state){gl.useProgram(glow.p);cameraUniform(glow,cam);attr(gl,glow,'aQuad',quad,2);gl.uniform3fv(uni(gl,glow,'uCenter'),o.c);gl.uniform1f(uni(gl,glow,'uRadius'),o.r*(o.k===0?2.65:2.05));gl.uniform3fv(uni(gl,glow,'uColor'),tones[o.k]);gl.uniform1f(uni(gl,glow,'uHover'),state.hover===o.k-1&&o.k!==0?1:0);gl.drawArrays(gl.TRIANGLES,0,6)}
 function planet(cam,o,state){gl.useProgram(P.p);cameraUniform(P,cam);attr(gl,P,'aPos',sphere.pos,3);attr(gl,P,'aUV',sphere.uv,2);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,sphere.idx);gl.uniform3fv(uni(gl,P,'uCenter'),o.c);gl.uniform1f(uni(gl,P,'uRadius'),o.r);gl.uniform1f(uni(gl,P,'uSpin'),state.time*(o.k===0?.13:.08)+o.k*.65);gl.uniform1f(uni(gl,P,'uKind'),o.k);gl.uniform1f(uni(gl,P,'uTime'),state.time);gl.uniform1f(uni(gl,P,'uQuality'),small?0:1);gl.uniform1f(uni(gl,P,'uHover'),state.hover===o.k-1&&o.k!==0?1:0);gl.uniform3fv(uni(gl,P,'uColor'),tones[o.k]);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texs[o.k].tex);gl.uniform1i(uni(gl,P,'uTex'),0);gl.uniform1f(uni(gl,P,'uHasTex'),texs[o.k].ready);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,heroes[o.k].tex);gl.uniform1i(uni(gl,P,'uHero'),1);gl.uniform1f(uni(gl,P,'uHasHero'),heroes[o.k].ready);gl.drawElements(gl.TRIANGLES,sphere.count,gl.UNSIGNED_SHORT,0)}
 function render(state,camArg,layoutArg){if(stopped||!resize())return null;lastState=state;const cam=camArg||frame(),arr=layoutArg||getLayout(state.angle);gl.clearColor(0,0,0,0);gl.clearDepth(1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);drawBg(state);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);lineDraw(cam,starBuffer,950,gl.POINTS,[.86,.89,1.,.70],1.8*scale);orbit(cam,state.angle);arr.forEach(o=>halo(cam,o,state));gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);arr.forEach(o=>planet(cam,o,state));gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);gl.depthMask(false);arr.forEach(o=>ring(cam,o,state.time));gl.depthMask(true);gl.disable(gl.BLEND);return arr.map(o=>project(o,cam))}
 function fly(i,state,done){if(stopped){done();return}cancelAnimationFrame(flyFrame);const id=++flyId;const arr=getLayout(state.angle),selected=arr[i+1],start=performance.now(),endCam=add(selected.c,V(0,0,selected.r*1.40));activeDone=done;stage.classList.add('orb-flying');const run=t=>{if(id!==flyId||stopped)return;let p=Math.min(1,(t-start)/1000),e=p*p*(3-2*p);let cam=frame(mix(camera,endCam,e),mix(focus,selected.c,Math.min(1,e*1.2)));render({...state,time:state.time+p},cam,arr);stage.style.setProperty('--orb-flash',String(Math.max(0,(p-.82)/.18)));if(p<1)flyFrame=requestAnimationFrame(run);else{activeDone=null;stage.classList.remove('orb-flying');stage.style.removeProperty('--orb-flash');done()}};flyFrame=requestAnimationFrame(run)}
 return {mode:'webgl',render,fly,active:()=>!stopped,canvas};
};
})();
