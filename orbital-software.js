/* Software 3D fallback: perspective-projected spherical worlds with CPU ray/surface texture sampling. */
(()=>{
'use strict';
const PI=Math.PI,TAU=PI*2,colors=[[255,173,48],[66,198,255],[255,182,64],[157,106,255],[255,73,161],[55,255,170]];
const palettes=[[.76,.39,.09],[.07,.39,.55],[.59,.31,.10],[.32,.16,.53],[.53,.07,.31],[.06,.49,.24]];
const norm=a=>{let n=Math.hypot(...a)||1;return a.map(v=>v/n)},sub=(a,b)=>a.map((v,i)=>v-b[i]),add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,n)=>a.map(x=>x*n),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
window.MuvesaOrbitalSoftware=(stage,worlds,onUpdate)=>{
 const canvas=document.createElement('canvas');canvas.className='orb-canvas';canvas.setAttribute('aria-hidden','true');const ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return null;
 const N=192,cache=[],maps=[],heroMaps=[],light=norm([-.62,.73,1.14]),light2=norm([.73,-.4,-.82]),half=norm(add(light,[0,0,1]));
 const tmp=document.createElement('canvas');tmp.width=512;tmp.height=256;const tx=tmp.getContext('2d',{willReadFrequently:true});
 for(let i=0;i<6;i++){let c=document.createElement('canvas');c.width=c.height=N;let x=c.getContext('2d');cache.push({c,x,data:x.createImageData(N,N),stamp:-999});maps.push(null);heroMaps.push(null)}
 const px=[];for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=(x+.5-N/2)/(N/2),v=(N/2-y-.5)/(N/2),r2=u*u+v*v;if(r2>=1)continue;const z=Math.sqrt(1-r2),lon=Math.atan2(z,u)/TAU+.5,lat=.5-Math.asin(v)/PI;
 const d=Math.max(0,u*light[0]+v*light[1]+z*light[2]),fill=Math.max(0,u*light2[0]+v*light2[1]+z*light2[2]),spec=Math.pow(Math.max(0,u*half[0]+v*half[1]+z*half[2]),29),rim=Math.pow(1-z,3.7),edge=Math.min(1,(1-r2)*N*.42);
 px.push({i:(y*N+x)*4,u,v,z,lon,lat,d,fill,spec,rim,edge})}
 let stale=false,lastState=null,W=0,H=0,scale=1,flyFrame=0,activeDone=null,small=false,aspect=1;
 const camera=[0,0,8],focus=[0,0,0],focal=3.33;
 function load(i,idx,hero=false){const img=new Image();img.onload=()=>{try{tx.clearRect(0,0,512,256);tx.drawImage(img,0,0,512,256);(hero?heroMaps:maps)[i]=tx.getImageData(0,0,512,256).data;cache[i].stamp=-999;if(lastState&&!stale&&!activeDone)render(lastState)}catch{}};img.src='/orbital-'+(hero?'hero':'world')+'-'+idx+'.webp'}load(0,1);for(let i=1;i<6;i++){if(i<5)load(i,i-1);load(i,i-1,true)}
 stage.prepend(canvas);stage.classList.add('orb-webgl');stage.dataset.renderer='software-3d';
 let seed=193;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};const stars=Array.from({length:290},()=>({c:[(rnd()-.5)*32,(rnd()-.5)*16,-8-rnd()*20],a:.15+rnd()*.78,r:.5+rnd()*1.4}));
 function resize(){W=stage.clientWidth;H=stage.clientHeight;if(!W||!H)return false;small=W<610;aspect=W/H;scale=Math.min(devicePixelRatio||1,1.25,Math.sqrt(950000/(W*H)));let x=Math.round(W*scale),y=Math.round(H*scale);if(canvas.width!==x||canvas.height!==y){canvas.width=x;canvas.height=y}ctx.setTransform(scale,0,0,scale,0,0);return true}
 function frame(cam=camera,look=focus){let f=norm(sub(look,cam)),r=norm(cross(f,[0,1,0])),u=cross(r,f);return {cam,r,u,f}}
 function project(c,cam,r=0){const q=sub(c,cam.cam),d=dot(q,cam.f);return {x:W*.5+dot(q,cam.r)*focal/d/aspect*W*.5,y:H*.5-dot(q,cam.u)*focal/d*H*.5,size:r*focal/d*H,depth:d}}
 function layout(angle){const corePx=Math.min(W*(small?.42:.245),small?165:310),planetPx=Math.max(small?70:94,Math.min(W*(small?.215:.135),small?105:162)),r=px=>px*8/(focal*H),rx=aspect*4.8*(small?.35:.35),ry=4.8*(small?.32:.325);
 const arr=[{c:[0,0,0],r:r(corePx),k:0}];for(let i=0;i<worlds.length;i++){let a=angle+i*TAU/worlds.length,z=Math.sin(a)*.75,cor=(8-z)/8;arr.push({c:[Math.cos(a)*rx*cor,-Math.sin(a)*ry*cor,z],r:r(planetPx),k:i+1})}return arr}
 function surface(k,time){let b=cache[k],stamp=Math.floor(time*12);if(stamp===b.stamp)return b.c;b.stamp=stamp;const data=b.data.data,map=maps[k],hero=heroMaps[k],col=colors[k],base=palettes[k],spin=time*(k===0?.024:.018)+k*.143;
 for(const p of px){const lon=((p.lon+spin)%1+1)%1,lat=p.lat,ix=((Math.min(255,Math.floor(lat*256))*512+Math.floor(lon*512))*4),detail=.5+.5*Math.sin((lon*31+Math.sin(lat*12)*.6)*TAU)*Math.sin(lat*41);
 const hu=Math.min(511,Math.max(0,Math.floor((.5+p.u*.46)*512))),hv=Math.min(255,Math.max(0,Math.floor((.5-p.v*.46)*256))),hi=(hv*512+hu)*4,blend=hero?Math.min(.97,Math.max(0,(p.z-.06)/.63)):0;const illumination=.19+p.d*.90+p.fill*.09,met=k===0?.87:k===2?.64:.27;
 for(let j=0;j<3;j++){let raw=map?map[ix+j]/255:(base[j]*(.55+detail*.55));if(k===0)raw=raw*.44+base[j]*(.65+.29*detail);else if(hero)raw=raw*(1-blend)+hero[hi+j]/255*blend;const rgb=raw*(.35+illumination*.91)+p.spec*met*(.65+.35*col[j]/255)+p.rim*col[j]/255*.49;
 data[p.i+j]=Math.min(255,Math.round(Math.pow(Math.max(rgb,0),.76)*255))}
 data[p.i+3]=Math.round(p.edge*255)
 }b.x.putImageData(b.data,0,0);return b.c}
 function path(points,cam,stroke,alpha,width=1){ctx.save();ctx.beginPath();let first=true;for(let p of points){const s=project(p,cam);if(s.depth<=.04){first=true;continue}if(first){ctx.moveTo(s.x,s.y);first=false}else ctx.lineTo(s.x,s.y)}ctx.strokeStyle=stroke;ctx.globalAlpha=alpha;ctx.lineWidth=width;ctx.stroke();ctx.restore()}
 function ringPoints(o){const a=[],tilt=o.k===0?.28:o.k===4?-.42:.72,rr=o.r*(o.k===0?1.48:1.37);for(let i=0;i<=100;i++){let t=i/100*TAU,x=Math.cos(t)*rr,y=Math.sin(t)*rr*.26,z=Math.sin(t)*rr*.81,c=Math.cos(tilt),s=Math.sin(tilt);a.push([o.c[0]+x*c-y*s,o.c[1]+x*s+y*c,o.c[2]+z])}return a}
 function render(state,camArg,arrArg){if(stale||!resize())return null;lastState=state;const cam=camArg||frame(),arr=arrArg||layout(state.angle);ctx.clearRect(0,0,W,H);
 // A perspective starfield and atmospheric light diffusion, composited over the original nebula plate.
 for(let s of stars){const q=project(s.c,cam);if(q.depth<=0||q.x<0||q.x>W||q.y<0||q.y>H)continue;ctx.globalAlpha=s.a*(.72+.28*Math.sin(state.time*.7+s.r*6));ctx.fillStyle='#fff2df';ctx.beginPath();ctx.arc(q.x,q.y,s.r*.7,0,TAU);ctx.fill()}ctx.globalAlpha=1;
 const orbit=[],rx=aspect*4.8*(small?.35:.35),ry=4.8*(small?.32:.325);for(let i=0;i<=150;i++){let t=i/150*TAU,z=Math.sin(t)*.75,cor=(8-z)/8;orbit.push([Math.cos(t)*rx*cor,-Math.sin(t)*ry*cor,z])}path(orbit,cam,'#eaca84',.48,1);
 const order=arr.map(o=>({o,p:project(o.c,cam,o.r)})).sort((a,b)=>b.p.depth-a.p.depth);
 for(let {o,p} of order){if(p.depth<=.07)continue;const r=p.size/2,c=colors[o.k],rgb=c.join(','),highlight=state.hover===o.k-1&&o.k!==0;
 if(!(r>0&&Number.isFinite(r)))continue;
 const halo=ctx.createRadialGradient(p.x,p.y,r*.55,p.x,p.y,r*(o.k===0?2.45:1.95));halo.addColorStop(0,'rgba('+rgb+',0)');halo.addColorStop(.33,'rgba('+rgb+','+(highlight?.30:.19)+')');halo.addColorStop(1,'rgba('+rgb+',0)');ctx.fillStyle=halo;ctx.fillRect(p.x-r*2.5,p.y-r*2.5,r*5,r*5);
 const ring=ringPoints(o);path(ring.slice(0,51),cam,'rgb('+rgb+')',.44,1);
 ctx.drawImage(surface(o.k,state.time),p.x-r,p.y-r,r*2,r*2);
 ctx.save();ctx.strokeStyle='rgba('+rgb+','+(highlight?.8:.38)+')';ctx.lineWidth=highlight?1.7:.85;ctx.beginPath();ctx.arc(p.x,p.y,r*.995,0,TAU);ctx.stroke();ctx.restore();
 path(ring.slice(50),cam,'rgb('+rgb+')',.70,1.1);
 }
 return arr.map(o=>project(o.c,cam,o.r))}
 function fly(i,state,done){cancelAnimationFrame(flyFrame);const arr=layout(state.angle),o=arr[i+1],start=performance.now(),end=add(o.c,[0,0,o.r*1.4]);activeDone=done;stage.classList.add('orb-flying');const run=t=>{let p=Math.min(1,(t-start)/950),e=p*p*(3-2*p),cam=frame(mix(camera,end,e),mix(focus,o.c,Math.min(1,e*1.2)));render({...state,time:state.time+p},cam,arr);stage.style.setProperty('--orb-flash',String(Math.max(0,(p-.82)/.18)));if(p<1)flyFrame=requestAnimationFrame(run);else{stage.classList.remove('orb-flying');stage.style.removeProperty('--orb-flash');activeDone=null;done()}};flyFrame=requestAnimationFrame(run)}
 return {mode:'software-3d',render,fly,active:()=>!stale,canvas};
}
})();
