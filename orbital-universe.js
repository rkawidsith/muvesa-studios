(() => {
'use strict';
const root=document.getElementById('orbital-services');
if(!root)return;
const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];
const lang=()=>document.getElementById('site-language')?.value||new URLSearchParams(location.search).get('lang')||'en';
const path=(p)=>{if(!p.startsWith('/'))return p;const u=new URL(p,location.origin);u.searchParams.set('lang',lang());return u.pathname+u.search+u.hash};
const worlds=[
 {name:'eLearning',color:'#69e4f1',image:'/learning-nexus.webp',tag:'Learning that changes performance.',intro:'Content development, eLearning, ILT and VILT, training videos, simulations and storyboards.',services:[
 ['Content development','Structure expert knowledge into clear, purposeful learning content.'],['eLearning course development','Interactive digital courses, knowledge checks and branching learning.'],['Instructor-led training','Facilitator guides, activities, presentations and virtual instructor-led training.'],['Video training','Cinematic demonstrations, explainers and multilingual training videos.'],['Simulations','Practice realistic software and workplace tasks in a safe environment.'],['Storyboard services','Blueprints covering screen visuals, narration, interactions and developer notes.']],
 link:'/learning.html#service-universe',linkText:'Explore Learning Universe',options:['Content development','eLearning course development','ILT / VILT','Video training','Simulations','Storyboard services'],format:['Microlearning','Full course','Blended programme','Custom'],demo:'Scenario challenge'},
 {name:'Advertisements',color:'#f4c46e',image:'/media/vorelyxa/hero-still.webp',tag:'We make the brands move.',intro:'Cinematic advertising for brands, products and global audiences. Enter the 360° cinema or build your own creative direction.',services:[
 ['Luxury advertising','Atmospheric product-led storytelling for fragrance, watches, jewellery and skincare.'],['Real estate','Cinematic property experiences and architectural storytelling.'],['Hospitality & airlines','Destination films and emotionally resonant travel campaigns.'],['360° Cinema','Explore the existing interactive cinema and complete campaign worlds.'],['Multilingual campaigns','Market-specific language and format adaptations.'],['Campaign preview','Develop a visual direction before committing to production.']],
 link:'/ad-catalog.html',linkText:'Explore ad portfolio',options:['Luxury advertising','Real estate','Hospitality & airlines','360° Cinema','Multilingual campaign','Product launch'],format:['15 seconds','30 seconds','60 seconds','Custom'],demo:'Campaign direction'},
 {name:'AI Films',color:'#bfa2ff',image:'/media/campaign-stills/the-imprint-cover.webp',tag:'Imagination without boundaries.',intro:'Original cinematic storytelling, AI-assisted production, trailers, visual treatments and complete film projects.',services:[
 ['AI short films','Original short-form narratives and genre-led visual treatments.'],['AI movies','Feature-length concepts, pre-production and scoped production.'],['Story & screenplay','Concepts, plot, characters and cinematic story structure.'],['Character & world design','Visual continuity, characters and environments across shots.'],['Trailers & teasers','Promotional storytelling and cinematic previews.']],
 link:'https://www.youtube.com/watch?v=sXIb5Q65QZY',linkText:'Watch The Imprint',options:['AI short film','AI movie','Trailer / teaser','Screenplay','Character & world design'],format:['Short-form','10–30 minute concept','Feature-length concept','Custom'],demo:'Story lab'},
 {name:'AI Music',color:'#f993d3',image:'',tag:'Feel beyond sound.',intro:'Original AI music and music videos, multilingual song projects, original soundtracks and brand jingles.',services:[
 ['Original songs','Original song concepts developed around mood, genre and audience.'],['Music videos','Cinematic visual storytelling for original tracks.'],['Multilingual songs','Adapt original song projects for international audiences.'],['Brand jingles','Distinctive original musical identities for brands.'],['Cinematic soundtracks','Original mood-driven scoring concepts for film and advertising.']],
 link:'https://youtu.be/yBWAyzU9cH8',linkText:'Watch Nee Vaipe Naa Payanam',options:['Original song','Music video','Multilingual song','Brand jingle','Cinematic soundtrack'],format:['30-second concept','Full song','Music video','Custom'],demo:'Visual rhythm lab'},
 {name:'Website Building',color:'#64f3b1',image:'/orbital-hero-4.webp',tag:'Digital experiences that work beautifully.',intro:'Responsive websites, high-impact landing pages, interactive portfolios, multilingual experiences and creative web development.',services:[
 ['Website design & development','Create responsive, purposeful websites that communicate your brand.'],['Landing pages','Design conversion-focused pages with clear actions and campaign messaging.'],['Interactive web experiences','Immersive navigation, cinematic visuals and meaningful interactions.'],['Portfolio websites','Present work with compelling visual storytelling and categorized galleries.'],['Multilingual websites','Build structured language-aware experiences for global audiences.'],['Website maintenance','Improve usability, accessibility, performance and existing content.']],
 link:'/orbital-responsive-preview.html',linkText:'Explore our responsive live site',options:['Website design & development','Landing pages','Interactive web experiences','Portfolio websites','Multilingual websites','Website maintenance'],format:['Single landing page','Multi-page website','Interactive portfolio','Custom web experience'],demo:'Responsive design studio'}
];
const htmlEscape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const eq=(heights=[30,58,39,78,55,94,43,69,34,59,31])=>'<span class="orb-soundart" aria-hidden="true">'+heights.map(h=>'<i style="--h:'+h+'%"></i>').join('')+'</span>';
const visual=(w)=>w.image?'<img src="'+w.image+'" alt="" loading="lazy" decoding="async">':eq();
const planet=(w,i)=>'<button type="button" class="orb-planet" data-world="'+i+'" aria-label="Enter '+htmlEscape(w.name)+'" style="--orb-accent:'+w.color+'"><span class="orb-ball">'+'<img src="/orbital-hero-'+i+'.webp" alt="" loading="lazy" decoding="async">'+'</span><span class="orb-name">'+htmlEscape(w.name)+'</span></button>';
const home=$('.orb-home'), stage=$('.orb-stage'), target=$('.orb-world'), preview=$('.orb-preview');
let returnY=0, lastOpener=null, detail=null, detailFrame=null;
function keepIntroClosed(){try{sessionStorage.setItem('muvesa-opening-seen','1')}catch{}const intro=document.getElementById('top');if(intro&&!intro.hidden&&!document.documentElement.classList.contains('skip-premiere'))document.getElementById('opening-skip')?.click();}
stage.insertAdjacentHTML('beforeend',worlds.map(planet).join(''));stage.insertAdjacentHTML('afterbegin','<div class="orb-dust" aria-hidden="true"></div><div class="orb-lens" aria-hidden="true"></div>');
const planets=$$('.orb-planet'), reduce=matchMedia('(prefers-reduced-motion: reduce)');
let angle=-Math.PI/10, hover=-1, dragging=false, pointer=null, moved=false, pause=reduce.matches, light=false, opened=-1, busy=false, frame=0, last=0, visible=true;
const motionButton=$('[data-orb-motion]'), liteButton=$('[data-orb-lite]');
let engine=null, spinTime=0, lastPaint=0;
const core=$('.orb-core');
const plasma=document.createElement('canvas');plasma.className='orb-plasma';plasma.setAttribute('aria-hidden','true');stage.insertBefore(plasma,core);
const ctx=plasma.getContext('2d');let canvasW=0,canvasH=0;
function paintPlasma(w,h,x,y,r){
 if(!ctx||light)return;
 const size=Math.ceil(r*2.52),ratio=Math.min(devicePixelRatio||1,1.5);
 if(canvasW!==size||canvasH!==ratio){canvasW=size;canvasH=ratio;plasma.width=Math.ceil(size*ratio);plasma.height=Math.ceil(size*ratio);plasma.style.width=size+'px';plasma.style.height=size+'px'}
 plasma.style.left=x+'px';plasma.style.top=y+'px';ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,size,size);
 const c=size/2,t=spinTime;ctx.globalCompositeOperation='lighter';
 for(let j=0;j<8;j++){
  const a=j*2.399963+t*.025,span=.09+.06*Math.sin(j*1.83+1),lift=r*(.065+.065*(.5+.5*Math.sin(t*.36+j*2.1))),alpha=.35+.25*Math.sin(t*.65+j*1.6);
  const x1=c+Math.cos(a-span)*r*.985,y1=c+Math.sin(a-span)*r*.985,x2=c+Math.cos(a+span)*r*.985,y2=c+Math.sin(a+span)*r*.985;
  const cx=c+Math.cos(a)*(r+lift*1.65),cy=c+Math.sin(a)*(r+lift*1.65);
  for(let k=0;k<4;k++){ctx.beginPath();ctx.moveTo(x1,y1);ctx.quadraticCurveTo(cx+Math.sin(a)*k*r*.006,cy-Math.cos(a)*k*r*.006,x2,y2);ctx.strokeStyle='rgba(255,'+(k===0?133:186)+','+(k===0?35:86)+','+(alpha*(k===0?.24:.78))+')';ctx.lineWidth=Math.max(.45,r*(k===0?.028:.005));ctx.shadowBlur=k===0?5:1;ctx.shadowColor='#ff8a30';ctx.stroke()}
 }
 ctx.shadowBlur=0;ctx.globalCompositeOperation='source-over';
}
const previewData=[
 ['Training that moves performance','Explore six learning services, interactive courses and simulations.','/learning-nexus.webp'],
 ['Make your brand impossible to ignore','Explore cinematic advertising, campaign concepts and Cinema 360.','/media/vorelyxa/hero-still.webp'],
 ['Turn imagination into a film','Explore original stories, trailers and cinematic production.','/media/campaign-stills/the-imprint-cover.webp'],
 ['Create a sound that is yours','Explore original songs, music videos and brand jingles.','/orbital-hero-3.webp'],
 ['Build an experience people remember','Explore responsive, interactive and multilingual websites.','/orbital-hero-4.webp']
];
stage.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||motionOff())return;const b=stage.getBoundingClientRect();root.style.setProperty('--orb-parallax-x',((e.clientX-b.left)/b.width-.5)*1.6+'%');root.style.setProperty('--orb-parallax-y',((e.clientY-b.top)/b.height-.5)*1.3+'%')});
stage.addEventListener('pointerleave',()=>{root.style.setProperty('--orb-parallax-x','0%');root.style.setProperty('--orb-parallax-y','0%')});
const state=()=>({angle,hover,time:spinTime});
const motionOff=()=>pause||light||reduce.matches||document.body.classList.contains('motion-off');
// Use one responsive orbit for the artwork, input targets and light mode. 
// The maximum label footprint is reserved before the orbit radius is calculated.
// Solve one orbit for the entire revolution, not merely the current frame.
// An arc-length lookup keeps five worlds evenly spaced along the projected ellipse.
let orbitCache=null;
function orbitLayout(w,h){
 if(orbitCache&&orbitCache.w===w&&orbitCache.h===h)return orbitCache;
 const portrait=w/h<1.18||w<650,tiny=h<330;
 const font=tiny?10:portrait?Math.max(10,Math.min(14,w*.026)):Math.max(13,Math.min(19,w*.014));
 const labelW=Math.min(w*.29,Math.ceil(font*9.1)),labelH=Math.ceil(font*1.38),pad=portrait?8:12;
 const x=w/2,y=h/2, labelGap=7;
 function build(d){
  const minD=d*.56,maxR=d*.54,minR=minD*.54;
  const rx=Math.max(8,x-Math.max((portrait?minR:maxR)+pad+7,labelW/2+pad));
  const ry=Math.max(8,y-(portrait?maxR:minR)-labelH-labelGap-pad-8);
  const N=720,arc=[0];let total=0;
  for(let k=1;k<=N;k++){let a=(k-1)*Math.PI*2/N,b=k*Math.PI*2/N;total+=Math.hypot(rx*(Math.cos(b)-Math.cos(a)),ry*(Math.sin(b)-Math.sin(a)));arc.push(total)}
  function theta(f){f=((f%1)+1)%1;let t=f*total,lo=0,hi=N;while(hi-lo>1){let k=(hi+lo)>>1;if(arc[k]<t)lo=k;else hi=k}return (lo+(t-arc[lo])/(arc[hi]-arc[lo]))*Math.PI*2/N}
  function pose(f){const a=theta(f),s=Math.sin(a),c=Math.cos(a),depth=s;
   const broad=portrait?Math.abs(s):Math.abs(c);
   const r=(minD+(d-minD)*Math.pow(broad,1.9))*(.96+.04*depth)/2;
   const px=x+rx*c,py=y+ry*s;return {a,s,c,r,px,py,above:s<-.22}}
  const intersects=(a,b,g)=>a.l<b.r+g&&a.r+g>b.l&&a.t<b.b+g&&a.b+g>b.t;
  let safe=true,minCore=Infinity;
  for(let step=0;step<720&&safe;step++){
   const parts=Array.from({length:5},(_,i)=>{const p=pose(step/720+i/5),r=p.r*1.075, {px,py}=p;const ball={l:px-r,r:px+r,t:py-r,b:py+r};const ly=p.above?py-p.r-labelGap-labelH:py+p.r+labelGap;minCore=Math.min(minCore,Math.hypot(px-x,py-y)-r);const label={l:px-labelW/2,r:px+labelW/2,t:ly,b:ly+labelH};const nearX=Math.max(label.l,Math.min(x,label.r)),nearY=Math.max(label.t,Math.min(y,label.b));minCore=Math.min(minCore,Math.hypot(nearX-x,nearY-y));return [ball,label]});
   for(let i=0;i<5&&safe;i++)for(const a of parts[i]){if(a.l<2||a.r>w-2||a.t<2||a.b>h-2){safe=false;break}for(let k=i+1;k<5;k++)if(parts[k].some(b=>intersects(a,b,pad))){safe=false;break}}
  }
  const center=Math.max(32,Math.min(780,2*(minCore-pad-5)));if(minCore<22)safe=false;
  return {w,h,x,y,d,center,rx,ry,portrait,font,labelW,labelH,pose,safe};
 }
 let d=Math.min(w*(portrait?.29:.19),h*.30,270),layout=build(d);
 for(let n=0;(!layout.safe||(h>350&&layout.center<d*(portrait?(w>500?1.9:1.55):1.95)))&&n<28;n++){d*=.955;layout=build(d)}
 orbitCache=layout;return layout;
}
function fitStage(){
 const header=document.querySelector('header');
 if(header)root.style.setProperty('--orb-nav',Math.round(header.getBoundingClientRect().height)+'px');
}
function draw(){
 const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
 const {x,y,d,center,rx,ry,portrait,font,labelW,pose}=orbitLayout(w,h);
 stage.dataset.renderer='cosmic-signature-orbit';stage.dataset.orbitSafe=String(orbitLayout(w,h).safe);stage.classList.remove('orb-webgl');
 stage.classList.toggle('orb-portrait',portrait);
 core.style.left=x+'px';core.style.top=y+'px';core.style.width=center+'px';paintPlasma(w,h,x,y,center/2);
 stage.style.setProperty('--orb-core-size',center+'px');
 stage.style.setProperty('--orb-cx',x+'px');stage.style.setProperty('--orb-cy',y+'px');
 stage.style.setProperty('--orb-rx',2*rx+'px');stage.style.setProperty('--orb-ry',2*ry+'px');stage.style.setProperty('--orb-label-font',font+'px');stage.style.setProperty('--orb-label-width',labelW+'px');
 planets.forEach((el,i)=>{
   const {s,px,py,r,above}=pose(angle/(2*Math.PI)+i/worlds.length);
   const depth=s;
   const lightAngle=Math.atan2(y-py,x-px);
   el.style.left=px+'px';el.style.top=py+'px';el.style.width=(r*2)+'px';
   el.style.transform='translate(-50%,-50%)';el.style.zIndex=String(10+Math.round((depth+1)*10));
   el.style.setProperty('--orb-light-x',(50+Math.cos(lightAngle)*35)+'%');
   el.style.setProperty('--orb-light-y',(50+Math.sin(lightAngle)*35)+'%');
   el.style.setProperty('--orb-bright',String(.94+.07*(depth+1)));el.style.setProperty('--orb-shadow-angle',(lightAngle*180/Math.PI+90)+'deg');
   el.classList.toggle('orb-label-above',above);
 });
}
function tick(t){frame=0;if(!last)last=t;const dt=Math.min(t-last,40);last=t;if(!motionOff()&&!busy&&opened===-1){spinTime+=dt/1000;if(!dragging&&hover===-1)angle+=dt*.00018;}if(t-lastPaint>=(stage.clientWidth<610?32:18)){lastPaint=t;draw()}if(visible&&opened===-1&&!motionOff())frame=requestAnimationFrame(tick)}
function refresh(){cancelAnimationFrame(frame);frame=0;last=0;draw();if(visible&&opened===-1&&!motionOff())frame=requestAnimationFrame(tick)}
function updateMotion(){root.classList.toggle('orb-no-motion',motionOff());home.classList.toggle('orb-lite',light);motionButton.setAttribute('aria-pressed',String(motionOff()));motionButton.textContent=reduce.matches?'System reduced motion':motionOff()?'Resume orbit':'Pause orbit';motionButton.title=motionButton.textContent;motionButton.disabled=reduce.matches;liteButton.setAttribute('aria-pressed',String(light));liteButton.textContent=light?'Lightweight on':'Lightweight mode';liteButton.title=liteButton.textContent;refresh()}
motionButton.addEventListener('click',()=>{pause=!pause;if(light&&pause===false)light=false;updateMotion()});
liteButton.addEventListener('click',()=>{light=!light;updateMotion()});
reduce.addEventListener('change',()=>{if(reduce.matches)pause=true;updateMotion()});
document.getElementById('motion')?.addEventListener('change',()=>setTimeout(updateMotion,0));
if('IntersectionObserver'in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;refresh()},{threshold:0}).observe(root);
fitStage(); if('ResizeObserver'in window){new ResizeObserver(draw).observe(stage);const header=document.querySelector('header');if(header)new ResizeObserver(fitStage).observe(header)}else addEventListener('resize',()=>{fitStage();draw()});
stage.addEventListener('pointerdown',e=>{if(e.button!==0&&e.pointerType==='mouse')return;pointer={id:e.pointerId,x:e.clientX,y:e.clientY,start:angle};dragging=true;moved=false});
stage.addEventListener('pointermove',e=>{if(pointer?.id!==e.pointerId)return;const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;if(Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)){moved=true;stage.setPointerCapture?.(e.pointerId);angle=pointer.start+dx*.012;draw()}});
function endDrag(e){if(pointer?.id!==e.pointerId)return;dragging=false;pointer=null;if(moved)setTimeout(()=>{moved=false},0)}
stage.addEventListener('pointerup',endDrag);stage.addEventListener('pointercancel',endDrag);
stage.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();angle+=(e.key==='ArrowLeft'?-1:1)*Math.PI/8;draw()}});
function setHover(i){hover=i;if(!busy&&opened===-1&&motionOff())draw();const p=i<0?['Explore our creative worlds','Select a planet to discover what we can create for you.','']:previewData[i];preview.querySelector('strong').textContent=p[0];preview.querySelector('.orb-preview-copy > span').textContent=p[1];preview.querySelector('.orb-preview-image').style.backgroundImage=p[2]?'url("'+p[2]+'")':'';preview.classList.toggle('orb-preview-active',i>=0);preview.style.setProperty('--preview-accent',i<0?'#e8c58b':worlds[i].color)}
planets.forEach((el,i)=>{el.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')setHover(i)});el.addEventListener('pointerleave',()=>setHover(-1));el.addEventListener('focus',()=>setHover(i));el.addEventListener('blur',()=>setHover(-1));el.addEventListener('click',()=>{if(!moved)open(i)})});
$$('[data-orb-quick]').forEach(el=>el.addEventListener('click',()=>open(+el.dataset.orbQuick)));
function open(i){if(busy||opened!==-1||!worlds[i])return;keepIntroClosed();returnY=window.scrollY;lastOpener=planets[i];busy=true;opened=i;setHover(-1);cancelAnimationFrame(frame);frame=0;const show=()=>{if(opened!==i)return;stage.classList.remove('orb-zoom');planets[i].classList.remove('orb-chosen');render(i);target.hidden=false;target.setAttribute('aria-label',worlds[i].name);if(!target.open)target.showModal();document.body.classList.add('orb-department-open');target.scrollTop=0;target.querySelector('[data-orb-back]').focus({preventScroll:true});busy=false};if(motionOff())show();else{const chosen=planets[i];stage.style.setProperty('--orb-flight-x',chosen.style.left);stage.style.setProperty('--orb-flight-y',chosen.style.top);chosen.classList.add('orb-chosen');stage.classList.add('orb-zoom');root.classList.add('orb-flight');setTimeout(()=>{root.classList.remove('orb-flight');show()},780)}}
function close(restore=true){if(opened===-1)return;keepIntroClosed();const i=opened;opened=-1;busy=false;if(detail?.open)detail.close();if(detailFrame)detailFrame.removeAttribute('src');if(target.open)target.close();target.hidden=true;target.replaceChildren();home.hidden=false;document.body.classList.remove('orb-department-open');stage.classList.remove('orb-zoom','orb-flying');stage.style.removeProperty('--orb-flight-x');stage.style.removeProperty('--orb-flight-y');stage.style.removeProperty('--orb-flash');planets[i].classList.remove('orb-chosen');setHover(-1);if(restore)window.scrollTo({top:returnY,behavior:'instant'});if(!motionOff()&&restore){busy=true;planets[i].classList.add('orb-chosen');stage.classList.add('orb-return');draw();setTimeout(()=>{stage.classList.remove('orb-return');planets[i].classList.remove('orb-chosen');busy=false;refresh();lastOpener?.focus({preventScroll:true});setHover(-1)},720)}else{refresh();if(restore)lastOpener?.focus({preventScroll:true})}}
target.addEventListener('cancel',e=>{e.preventDefault();close()});
target.addEventListener('close',()=>{if(opened!==-1&&!target.open)close()});
function openDetail(url,title){if(!detail){detail=document.createElement('dialog');detail.className='orb-detail-frame';detail.setAttribute('aria-label','Department portfolio');detail.innerHTML='<div class="orb-detail-toolbar"><span class="orb-detail-title"></span><button type="button" class="orb-ui" data-detail-close>× Close · Services</button></div><iframe title="Department portfolio" allow="fullscreen" allowfullscreen></iframe>';root.append(detail);detailFrame=detail.querySelector('iframe');detail.querySelector('[data-detail-close]').onclick=()=>close();detail.addEventListener('cancel',e=>{e.preventDefault();close()});detailFrame.addEventListener('load',()=>{try{const u=new URL(detailFrame.contentWindow.location.href);if(detail.open&&u.origin===location.origin&&(u.pathname==='/'||u.pathname==='/index.html'))close()}catch{}})}detail.querySelector('.orb-detail-title').textContent=title;detailFrame.src=url;detail.showModal();detail.querySelector('[data-detail-close]').focus({preventScroll:true})}
document.getElementById('lookaround')?.addEventListener('close',()=>{if(opened===1&&target.open)target.querySelector('[data-orb-cinema]')?.focus({preventScroll:true})});
window.addEventListener('hashchange',()=>{if(opened!==-1&&location.hash&&location.hash!=='#orbital-services'&&!document.getElementById('lookaround')?.open)close(false)});
const adChoices=[
 ['Luxury','/media/vorelyxa/hero-still.webp','Use restrained movement, warm reflections and premium macro details.'],['Emotional','/media/campaign-stills/aelorya-cover.webp','Focus on human connection, atmosphere and a clear emotional arc.'],['High energy','/media/campaign-stills/auron-1.webp','Build momentum with dynamic framing and product detail.']
];
function demo(i){const panel=$('.orb-demo');if(i===0){panel.innerHTML='<img class="orb-demo-img" alt="Industrial safety learning scene" src="/flagship-red.webp"><p>Scenario: You see a warning indicator and a possible fluid leak on a running machine. What is the safest next step?</p><div class="orb-demo-actions"><button class="orb-ui" data-answer="0">Continue</button><button class="orb-ui" data-answer="1">Follow site safe-stop procedure and report</button><button class="orb-ui" data-answer="2">Clean while running</button></div><p class="orb-feedback" role="status">Choose an action to receive feedback.</p>';panel.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{const correct=b.dataset.answer==='1';panel.querySelector('.orb-feedback').textContent=correct?'Correct — prioritize safety, follow approved procedures and report the hazard.':'Try again — do not continue or intervene on operating equipment when a hazard is suspected.'});}
else if(i===1){panel.innerHTML='<img class="orb-demo-img" alt="Campaign concept still" src="'+adChoices[0][1]+'"><div class="orb-demo-actions">'+adChoices.map((d,n)=>'<button type="button" class="orb-ui" data-choice="'+n+'">'+d[0]+'</button>').join('')+'</div><p class="orb-feedback" role="status">'+adChoices[0][2]+'</p><div class="orb-demo-actions"><a class="orb-ui orb-primary" href="#campaign-worlds" data-orb-cinema>Enter 360° Cinema</a><a class="orb-ui" href="'+path('/campaign-preview.html')+'">Campaign Preview</a></div>';panel.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{const a=adChoices[+b.dataset.choice];panel.querySelector('img').src=a[1];panel.querySelector('.orb-feedback').textContent=a[2]});panel.querySelector('[data-orb-cinema]').onclick=e=>{e.preventDefault();const section=document.getElementById('campaign-worlds');if(section){document.getElementById('lookaround-open')?.click()}}}
else if(i===2){panel.innerHTML='<img class="orb-demo-img" src="/media/campaign-stills/the-imprint-cover.webp" alt="The Imprint film concept"><p>Choose a direction for an original short-film concept.</p><div class="orb-demo-actions"><button class="orb-ui" data-story="0">Mystery</button><button class="orb-ui" data-story="1">Drama</button><button class="orb-ui" data-story="2">Adventure</button></div><p class="orb-feedback" role="status">Select a genre to reveal a sample story premise.</p>';const stories=['A forgotten projection room reveals a message from a film that was never made.','Two strangers discover a shared memory on the final night of a coastal railway.','An explorer follows a shifting constellation to a library hidden beneath a desert.'];panel.querySelectorAll('[data-story]').forEach(b=>b.onclick=()=>{panel.querySelector('.orb-feedback').textContent=stories[+b.dataset.story]});}
else if(i===3){panel.innerHTML=eq()+'<p>Choose a mood to shape an illustrative visual rhythm. No audio is generated or played.</p><div class="orb-demo-actions"><button class="orb-ui" data-mood="0">Soulful</button><button class="orb-ui" data-mood="1">Energetic</button><button class="orb-ui" data-mood="2">Cinematic</button></div><p class="orb-feedback" role="status">Choose the emotional direction for your original music project.</p>';const moods=[[[15,27,32,42,27,50,35,29,25,19,17],'Intimate visual rhythm · soft light and unhurried cuts.'],[[82,35,96,41,83,98,35,89,42,98,68],'Energetic visual rhythm · bold color and dynamic cuts.'],[[18,25,38,65,87,96,85,62,41,30,17],'Cinematic visual rhythm · a gradual build to a dramatic peak.']];panel.querySelectorAll('[data-mood]').forEach(b=>b.onclick=()=>{const m=moods[+b.dataset.mood];panel.querySelectorAll('i').forEach((bar,n)=>bar.style.setProperty('--h',m[0][n]+'%'));panel.querySelector('.orb-feedback').textContent=m[1]});}
else{panel.innerHTML='<div class="orb-web-demo" data-layout="desktop"><div class="orb-web-device"><div class="orb-web-browser"><i></i><i></i><i></i></div><img src="/orbital-hero-4.webp" alt="Website design studio concept"><div class="orb-web-demo-body"><strong>Digital experiences</strong><div class="orb-web-tiles"><span>Explore</span><span>Discover</span><span>Connect</span></div></div></div></div><p>Choose a screen size to see how a responsive design adapts.</p><div class="orb-demo-actions"><button type="button" class="orb-ui" data-device="desktop">Desktop</button><button type="button" class="orb-ui" data-device="tablet">Tablet</button><button type="button" class="orb-ui" data-device="mobile">Mobile</button></div><p class="orb-feedback" role="status">Desktop · multi-column layout with generous visual space.</p><a class="orb-ui orb-primary" href="'+path('/orbital-responsive-preview.html')+'">Test the live responsive site ↗</a>';const notes={desktop:'Desktop · multi-column layout with generous visual space.',tablet:'Tablet · compact grid and comfortable touch targets.',mobile:'Mobile · stacked content and a single-column reading flow.'};panel.querySelectorAll('[data-device]').forEach(b=>b.onclick=()=>{panel.querySelector('.orb-web-demo').dataset.layout=b.dataset.device;panel.querySelector('.orb-feedback').textContent=notes[b.dataset.device]})}
}
function render(i){const w=worlds[i];target.style.setProperty('--orb-accent',w.color);target.style.setProperty('--orb-world-image','url("/orbital-world-'+i+'.webp")');target.innerHTML='<div class="orb-world-toolbar"><span>MUVESA STUDIOS / '+htmlEscape(w.name)+'</span><button type="button" class="orb-ui orb-close" data-orb-back>× Close · Services</button></div><div class="orb-world-top"><div class="orb-world-intro"><h2 tabindex="-1">'+htmlEscape(w.name)+'</h2><p><strong>'+htmlEscape(w.tag)+'</strong></p><p>'+htmlEscape(w.intro)+'</p><a class="orb-ui orb-primary" href="'+path(w.link)+'" '+(w.link.startsWith('https:')?'target="_blank" rel="noopener noreferrer"':'')+'>'+htmlEscape(w.linkText)+' ↗</a></div><figure class="orb-world-art"><img src="/orbital-hero-'+i+'.webp" alt="'+htmlEscape(['Cinematic miniature learning campus with instructor and learners','Luxury advertising studio with camera, perfume and watch','Cinematic miniature film set with director and cinematographer','Two futuristic humanoid robots performing with guitar and trumpet','Futuristic website design studio with responsive desktop, tablet and mobile devices'][i])+'" decoding="async"></figure></div><div class="orb-content"><article class="orb-panel"><h3>Explore services</h3><div class="orb-satellites">'+w.services.map((s,n)=>'<button type="button" class="orb-satellite" aria-pressed="'+(n===0)+'" data-satellite="'+n+'">'+htmlEscape(s[0])+'</button>').join('')+'</div><p class="orb-description" role="status">'+htmlEscape(w.services[0][1])+'</p><h3 style="margin-top:20px">'+htmlEscape(w.demo)+'</h3><div class="orb-demo"></div></article><article class="orb-panel"><h3>Configure your project</h3><form class="orb-form"><label>Service<select name="service">'+w.options.map(v=>'<option>'+htmlEscape(v)+'</option>').join('')+'</select></label><label>Format<select name="format">'+w.format.map(v=>'<option>'+htmlEscape(v)+'</option>').join('')+'</select></label><label>Language<select name="language">'+['English','Hindi','Telugu','Tamil','Arabic','Spanish','French','German','Japanese','Other / multilingual'].map(v=>'<option>'+v+'</option>').join('')+'</select></label><label>Project objectives<textarea name="objectives" rows="3" placeholder="What would you like to achieve?"></textarea></label><p>Review your brief before opening an enquiry draft. No payment or submission occurs here.</p><pre class="orb-brief" aria-live="polite"></pre><div class="orb-demo-actions"><a class="orb-ui orb-primary orb-whatsapp" target="_blank" rel="noopener noreferrer">Prepare WhatsApp enquiry</a><a class="orb-ui orb-email">Open email draft</a></div></form></article></div>';
 target.querySelector('[data-orb-back]').onclick=()=>close();
 const primary=target.querySelector('.orb-world-intro .orb-primary');if(primary&&w.link.startsWith('/'))primary.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();openDetail(primary.href,w.name)});
 const form=target.querySelector('form'), service=form.elements.service;
 function brief(){const f=form.elements, msg='MUVESA STUDIOS — Project enquiry\nDepartment: '+w.name+'\nService: '+f.service.value+'\nFormat: '+f.format.value+'\nLanguage: '+f.language.value+'\nObjectives: '+(f.objectives.value.trim()||'To be discussed');form.querySelector('pre').textContent=msg;form.querySelector('.orb-whatsapp').href='https://wa.me/917353610007?text='+encodeURIComponent(msg);form.querySelector('.orb-email').href='mailto:rkawidsith@gmail.com?subject='+encodeURIComponent('MUVESA — '+w.name+' enquiry')+'&body='+encodeURIComponent(msg)}
 form.addEventListener('input',brief);form.addEventListener('change',brief);form.addEventListener('submit',e=>e.preventDefault());brief();
 target.querySelectorAll('[data-satellite]').forEach(b=>b.onclick=()=>{const n=+b.dataset.satellite;target.querySelectorAll('[data-satellite]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));target.querySelector('.orb-description').textContent=w.services[n][1];const opt=[...service.options].find(o=>o.text===w.services[n][0]);if(opt){service.value=opt.value;brief()}if(i===1&&w.services[n][0]==='360° Cinema'){target.querySelector('[data-orb-cinema]').focus()}});
 demo(i);
}
document.querySelectorAll('a[href="#orbital-services"]').forEach(a=>a.addEventListener('click',()=>{if(opened!==-1&&!busy)close()}));
root.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened!==-1&&!busy&&!detail?.open){e.preventDefault();close()}});
const plate=new Image();plate.onload=()=>{stage.classList.add('orb-has-plate');draw()};plate.src='/orbital-nebula.webp';
const cinematicAtlas=new Image();cinematicAtlas.onload=()=>{stage.classList.add('orb-art-ready');draw()};cinematicAtlas.src='/orbital-spheres.webp';
updateMotion();draw();
})();