import * as T from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function mount({root,status,moments,curated=false}){
  const find=id=>root.querySelector('#'+id);
  const model=find('inside-model'), yaw=find('inside-yaw'), wall=find('inside-wall');
  let preview, active=false;
  function bottle(){
    const result=new T.Group();
    const glass=new T.MeshStandardMaterial({color:0x572270,roughness:.26,metalness:.38});
    const metal=new T.MeshStandardMaterial({color:0xbba27a,roughness:.27,metalness:.72});
    const profile=[[0,0],[.038,0],[.046,.009],[.043,.081],[.023,.095],[.014,.102],[0,.102]];
    const body=new T.Mesh(new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),8),glass);
    const cap=new T.Mesh(new T.CylinderGeometry(.027,.021,.024,12),metal);cap.position.y=.114;
    const label=document.createElement('canvas');label.width=256;label.height=96;
    const ctx=label.getContext('2d');ctx.fillStyle='#130f19';ctx.fillRect(0,0,256,96);ctx.fillStyle='#ebc789';ctx.font='25px Georgia';ctx.textAlign='center';ctx.fillText('VORELYXA',128,57);
    const texture=new T.CanvasTexture(label);texture.colorSpace=T.SRGBColorSpace;
    const face=new T.Mesh(new T.PlaneGeometry(.059,.022),new T.MeshBasicMaterial({map:texture}));face.position.set(0,.049,.039);
    result.add(body,cap,face);return result;
  }
  function light(scene){
    scene.add(new T.HemisphereLight(0xffebdc,0x655077,2.5));
    const key=new T.DirectionalLight(0xffdba6,3);key.position.set(1,2,2);scene.add(key);
  }
  function setup(alpha=false){
    const renderer=new T.WebGLRenderer({alpha,antialias:true});
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.setSize(520,310,false);
    if(alpha)renderer.setClearColor(0x000000,0);
    return renderer;
  }
  function bottleFallback(){
    const stage=document.createElement('div'), shape=document.createElement('div');
    stage.setAttribute('role','img');stage.setAttribute('aria-label','Stylized VORELYXA bottle');
    stage.style.cssText='height:260px;max-width:520px;display:grid;place-items:center;perspective:650px;background:radial-gradient(ellipse at center,#38204a,#0e0913);overflow:hidden';
    shape.style.cssText='position:relative;width:106px;height:132px;transform-style:preserve-3d';
    const colors=['linear-gradient(120deg,#2b103c,#815399 48%,#25102f)','#48235f','linear-gradient(60deg,#6a4081,#271232)','#48235f'];
    const transforms=['translateZ(33px)','rotateY(90deg) translateZ(53px)','rotateY(180deg) translateZ(33px)','rotateY(-90deg) translateZ(53px)'];
    colors.forEach((color,index)=>{
      const side=document.createElement('div');side.style.cssText='position:absolute;inset:0;border:1px solid #ad86bb;border-radius:8px;background:'+color+';transform:'+transforms[index]+';display:grid;place-items:center;color:#ffdea6;font:14px Georgia';
      if(index===1||index===3){side.style.width='66px';side.style.left='20px'}
      if(index===0)side.textContent='VORELYXA';
      shape.append(side);
    });
    const cap=document.createElement('div');cap.style.cssText='position:absolute;width:65px;height:29px;top:-29px;left:20px;border-radius:50% 50% 28% 28%;background:linear-gradient(90deg,#775331,#e2c19e,#8e6644)';
    shape.append(cap);stage.append(shape);model.append(stage);
    const draw=()=>{shape.style.transform='rotateX(-9deg) rotateY('+Number(yaw.value)+'deg)'};
    yaw.addEventListener('input',draw);draw();preview=stage;
  }
  function modelPreview(){
    model.hidden=false;if(preview)return;
    try{
      const scene=new T.Scene();scene.background=new T.Color(0x171020);light(scene);
      const camera=new T.PerspectiveCamera(37,520/310,.01,20);camera.position.set(.16,.13,.24);camera.lookAt(0,.065,0);
      const renderer=setup(), object=bottle();scene.add(object);
      const draw=()=>{object.rotation.y=T.MathUtils.degToRad(Number(yaw.value));renderer.render(scene,camera)};
      renderer.domElement.setAttribute('aria-label','Stylized VORELYXA bottle preview');
      model.append(renderer.domElement);yaw.addEventListener('input',draw);draw();preview=renderer;
    }catch{bottleFallback();status.textContent='Lightweight bottle preview.'}
  }
  function referenceItems(){
    return moments().filter(item=>/^[-\w]{11}$/.test(item.id)).slice(0,3);
  }
  function browserWall(){
    wall.hidden=false;
    const items=referenceItems();
    wall.replaceChildren(...items.map(item=>{
      const li=document.createElement('li'), a=document.createElement('a');
      a.href='https://www.youtube.com/watch?v='+item.id+'&t='+item.seconds+'s';
      a.textContent=item.title+' · '+Math.floor(item.seconds/60)+':'+String(item.seconds%60).padStart(2,'0');
      li.append(a,item.note?' — '+item.note:'');return li;
    }));
    if(!items.length){const li=document.createElement('li');li.textContent='Save a film moment to add it to your reference wall.';wall.append(li)}
  }
  function panel(item){
    const canvas=document.createElement('canvas');canvas.width=768;canvas.height=432;
    const ctx=canvas.getContext('2d');ctx.fillStyle='#17101e';ctx.fillRect(0,0,768,432);
    ctx.strokeStyle='#e2bc82';ctx.strokeRect(8,8,752,416);
    const line=(text,x,y,width=690)=>ctx.fillText(text,x,y,width);
    ctx.fillStyle='#f3dfbb';ctx.font='42px Georgia';line(item.title,34,82);
    ctx.font='34px sans-serif';line(Math.floor(item.seconds/60)+':'+String(item.seconds%60).padStart(2,'0'),34,142);
    if(curated) {
      const still=new Image();
      still.onload=()=>{
        ctx.drawImage(still,30,112,400,225);
        ctx.fillStyle='#f3dfbb';ctx.font='30px sans-serif';ctx.fillText('0:'+String(item.seconds).padStart(2,'0'),460,185);
        tex.needsUpdate=true;
      };
      still.src='/media/vorelyxa/director-'+item.seconds+'.jpg';
    }
    ctx.font='26px sans-serif';
    const note=item.note||'';line(note.slice(0,80),34,204);line(note.slice(80,160),34,247);
    const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;
    return new T.Mesh(new T.PlaneGeometry(.58,.326),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}));
  }
  function clearScene(scene){
    scene.traverse(object=>{
      object.geometry?.dispose();
      const materials=Array.isArray(object.material)?object.material:[object.material];
      materials.forEach(material=>{material?.map?.dispose();material?.dispose()});
    });
  }
  async function launch(kind){
    if(active)return;
    const vr=kind==='vr', mode=vr?'immersive-vr':'immersive-ar';
    if(!navigator.xr){fallback(kind);return}
    const items=kind==='mr'?referenceItems():[];
    if(kind==='mr'&&!items.length){browserWall();return}
    active=true;
    let session,renderer,scene,clip,hitSource,finished=false;
    function finish(){
      if(finished)return;finished=true;active=false;
      renderer?.setAnimationLoop(null);hitSource?.cancel();
      clip?.pause();if(scene)clearScene(scene);
      renderer?.dispose();renderer?.domElement.remove();
    }
    try{
      session=await navigator.xr.requestSession(mode,{requiredFeatures:kind==='ar'?['hit-test']:[],optionalFeatures:['local-floor']});
      session.addEventListener('end',finish,{once:true});
      renderer=setup(!vr);scene=new T.Scene();light(scene);
      const camera=new T.PerspectiveCamera(55,1,.01,50);
      const controller=renderer.xr.getController(0);scene.add(controller);
      renderer.xr.enabled=true;
      renderer.xr.setReferenceSpaceType('local');
      const content=new T.Group();scene.add(content);
      let update=()=>{};
      if(vr){
        scene.background=new T.Color(0x080711);
        const floor=new T.Mesh(new T.PlaneGeometry(16,16),new T.MeshBasicMaterial({color:0x211529}));floor.rotation.x=-Math.PI/2;floor.position.y=-1.45;scene.add(floor);
        clip=document.createElement('video');clip.src='/preview-media/vorelyxa-shot-1.mp4';clip.playsInline=true;clip.loop=true;
        const texture=new T.VideoTexture(clip);texture.colorSpace=T.SRGBColorSpace;
        const screen=new T.Mesh(new T.PlaneGeometry(4,2.25),new T.MeshBasicMaterial({map:texture}));
        screen.position.set(0,.18,-4);content.add(screen);
        controller.addEventListener('select',()=>{if(clip.paused)clip.play().catch(()=>{});else clip.pause()});
      }else if(kind==='ar'){
        content.visible=false;content.add(bottle());
        const marker=new T.Mesh(new T.RingGeometry(.045,.06,28),new T.MeshBasicMaterial({color:0xe9cb8c,side:T.DoubleSide}));marker.visible=false;scene.add(marker);
        const viewer=await session.requestReferenceSpace('viewer');hitSource=await session.requestHitTestSource({space:viewer});
        update=frame=>{
          const space=renderer.xr.getReferenceSpace();
          const pose=space&&frame?.getHitTestResults(hitSource)[0]?.getPose(space);
          marker.visible=!!pose;
          if(pose){marker.position.copy(pose.transform.position);marker.quaternion.copy(pose.transform.orientation);marker.rotateX(-Math.PI/2);if(curated&&!content.visible){content.position.copy(marker.position);content.visible=true}}
        };
        controller.addEventListener('select',()=>{if(marker.visible&&!curated){content.position.copy(marker.position);content.visible=true}});
      }else{
        items.forEach((item,index)=>{const card=panel(item);card.position.x=(index-(items.length-1)/2)*.62;content.add(card)});
        content.position.set(0,0,-1.8);
        if(!curated)controller.addEventListener('select',()=>{
          controller.getWorldPosition(content.position);
          const direction=new T.Vector3(0,0,-1).applyQuaternion(controller.getWorldQuaternion(new T.Quaternion()));
          content.position.addScaledVector(direction,1.4);
          content.rotation.y=Math.atan2(-direction.x,-direction.z);
        });
      }
      await renderer.xr.setSession(session);
      if(finished)return;
      renderer.setAnimationLoop((_,frame)=>{update(frame);renderer.render(scene,camera)});
      if(clip)clip.play().catch(()=>{});
      status.textContent=kind==='ar'?'Aim at a surface to reveal the bottle.':vr?'Use Select to pause or resume the opening-shot preview.':'View the curated gallery in your space.';
    }catch{
      if(session)await session.end().catch(()=>{});
      finish();fallback(kind);
    }
  }
  function fallback(kind){
    if(curated)root.querySelector('#world-browser').open=true;
    if(kind==='ar')modelPreview();
    if(kind==='mr')browserWall();
    if(kind==='vr'){const video=document.querySelector('#inside-sound-picture');video.closest('details').open=true;video.controls=true;video.focus()}
    status.textContent='Immersive mode is unavailable on this device or permission was declined. The browser preview is available.';
  }
  root.querySelectorAll('[data-spatial]').forEach(button=>button.onclick=()=>{
    const kind=button.dataset.spatial;
    if(kind==='model')modelPreview();else launch(kind);
  });
}
