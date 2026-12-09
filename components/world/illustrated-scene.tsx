'use client';
import {useEffect,useRef} from 'react';
import {Application,Assets,Container,Sprite,Texture,Rectangle,Graphics} from 'pixi.js';
import {studioManifest as manifest,characterWorldScale,walkSpeed,type Point2,type AnimationName} from '@/content/illustrated-world';
import {cinematicCamera,CharacterAnimationController,moveSprite,canStand,findSpritePath,storyPose,frameAt} from '@/lib/illustrated-engine';
import {useAppearance} from '../game/appearance-state';
import {resolveAppearanceClips,outfitId} from '@/content/appearance';
import {type ZoneId} from '@/content/world';
import {useGame} from '../game/game-state';
import {useTheme} from '../theme';
import {nextCardSide,type CardSide} from '@/lib/world-card-placement';

type Props={onCardSide:(side:CardSide)=>void;onInteract:(id:ZoneId)=>void;onAmbientInteract:(kind:'cat'|'lamp')=>void;onNear:(id:ZoneId|null)=>void;hovered:ZoneId|null;onHover:(id:ZoneId|null)=>void;onReady:()=>void;onFailure:()=>void;visible:boolean};
type SpritePair={day:Sprite;night:Sprite;layer:typeof manifest.layers[number]};

export default function IllustratedScene(props:Props){
  const host=useRef<HTMLDivElement>(null),game=useGame(),theme=useTheme(),appearance=useAppearance();
  const live=useRef({game,theme,props,appearance});
  useEffect(()=>{live.current={game,theme,props,appearance};},[game,theme,props,appearance]);
  useEffect(()=>{
    if(!appearance.ready)return;
    const element=host.current as HTMLDivElement;if(!element)return;
    let disposed=false,ready=false,animationsReady=false,app:Application|null=null,observer:ResizeObserver|null=null;
    const keys=new Set<string>(),storyPaths=new Map<number,Point2[]>();let position:Point2={x:960,y:980},destination:Point2|null=null,path:Point2[]=[],pending:ZoneId|null=null,previousMode='story',near:ZoneId|null=null,lastAction='',elapsed=0,lampOn=true,lastDiscoveries=live.current.game.discoveries.length,discoveryAt=-10;
    let activeAppearance=live.current.appearance.applied,characterClips=resolveAppearanceClips(activeAppearance),controller=new CharacterAnimationController(characterClips),switchingOutfit=false,failedOutfit='';
    let stationaryStarted=0,previousClip='';
    let facing:'left'|'right'|'front'|'back'='right';
    const direction=(dx:number,dy:number):typeof facing=>Math.abs(dy)>Math.abs(dx)*.8?(dy<0?'back':'front'):(dx<0?'left':'right');
    const textures=new Map<string,Texture>();const owned:Texture[]=[];
    const editing=(e:KeyboardEvent)=>e.target instanceof HTMLElement&&(e.target.matches('input,textarea,select')||e.target.isContentEditable||Boolean(document.querySelector('dialog[open]')));
    const down=(e:KeyboardEvent)=>{const {game:g,props:p}=live.current;if(g.mode!=='roam'||!animationsReady||editing(e)||e.metaKey||e.ctrlKey||e.altKey)return;
      const key=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(key)){e.preventDefault();keys.add(key);destination=null;}if(key==='e'&&near){e.preventDefault();p.onInteract(near);}if(key==='escape')g.setMode('story');};
    const up=(e:KeyboardEvent)=>keys.delete(e.key.toLowerCase()),clear=()=>keys.clear();
    window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('blur',clear);
    async function initialise(){
      app=new Application();await app.init({resizeTo:element,backgroundAlpha:0,antialias:true,autoDensity:true,resolution:Math.min(devicePixelRatio,live.current.game.quality==='low'?1:2),autoStart:false,preference:'webgl'});
      if(disposed){app.destroy(true,{children:true});return;}
      element.appendChild(app.canvas);app.canvas.setAttribute('aria-label','Illustrated GP WORLD studio. Use the room map for accessible object interactions.');
      app.canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();if(!disposed)live.current.props.onFailure();});
      const exterior='/assets/world/studio-exterior.webp';
      const paths=[...new Set([exterior,...manifest.layers.flatMap(l=>[l.day,l.night]),...Object.values(characterClips).map(c=>c.src),...(manifest.door?[manifest.door.src]:[])])];
      const initialNight=live.current.theme.theme==='dark';
      const critical=[...new Set([exterior,...manifest.layers.map(l=>initialNight?l.night:l.day),characterClips.seated!.src,...(manifest.door?[manifest.door.src]:[])])];
      const load=async(path:string)=>{const texture=await Assets.load<Texture>(path);if(!disposed)textures.set(path,texture);};
      await Promise.all(critical.map(load));
      if(disposed){app.destroy(true,{children:true});return;}
      const world=new Container();world.sortableChildren=true;app.stage.addChild(world);
      const pairs:SpritePair[]=[];
      function getTexture(path:string,frame?:{x:number;y:number;w:number;h:number}){const texture=textures.get(path);if(!texture)throw new Error(`Missing artwork ${path}`);if(!frame)return texture;const cut=new Texture({source:texture.source,frame:new Rectangle(frame.x,frame.y,frame.w,frame.h)});owned.push(cut);return cut;}
      for(const layer of manifest.layers){const container=new Container();container.zIndex=layer.depth;world.addChild(container);const initial=initialNight?layer.night:layer.day,day=new Sprite(getTexture(textures.has(layer.day)?layer.day:initial,layer.frame)),night=new Sprite(getTexture(textures.has(layer.night)?layer.night:initial,layer.frame));for(const sprite of [day,night]){sprite.position.set(layer.x,layer.y);sprite.width=layer.width;sprite.height=layer.height;container.addChild(sprite);}pairs.push({day,night,layer});}
      const avatar=new Sprite();world.addChild(avatar);avatar.anchor.set(.5,1);avatar.position.set(795,840);avatar.zIndex=840;
      const frameTextures=new Map<string,Texture>();
      function prepareFrames(){for(const clip of Object.values(characterClips)){if(!textures.has(clip.src))continue;for(const f of clip.frames){const key=`${clip.src}/${f.x}/${f.y}`;if(!frameTextures.has(key))frameTextures.set(key,getTexture(clip.src,f));}}}
      prepareFrames();
      async function changeOutfit(){
        const requested=live.current.appearance.applied,id=outfitId(requested);
        if(switchingOutfit||!animationsReady||id===outfitId(activeAppearance)||id===failedOutfit)return;
        switchingOutfit=true;avatar.visible=false;app!.canvas.dataset.outfitState='loading';
        const next=resolveAppearanceClips(requested),nextPaths=[...new Set(Object.values(next).map(c=>c.src))];
        try{
          await Promise.all(nextPaths.map(load));
          if(disposed||outfitId(live.current.appearance.applied)!==id){for(const src of nextPaths){textures.delete(src);await Assets.unload(src);}if(!disposed){avatar.visible=outfitId(live.current.appearance.applied)===outfitId(activeAppearance);app!.canvas.dataset.outfitState=avatar.visible?'ready':'loading';}return;}
          const oldPaths=[...new Set(Object.values(characterClips).map(c=>c.src))];
          for(const texture of frameTextures.values()){texture.destroy(false);const index=owned.indexOf(texture);if(index>=0)owned.splice(index,1);}frameTextures.clear();
          activeAppearance=requested;characterClips=next;controller=new CharacterAnimationController(characterClips);prepareFrames();previousClip='';
          const seated=characterClips.seated!,first=seated.frames[0];avatar.texture=frameTextures.get(`${seated.src}/${first.x}/${first.y}`)!;
          for(const src of oldPaths)if(!nextPaths.includes(src)){textures.delete(src);await Assets.unload(src);}
          avatar.visible=true;app!.canvas.dataset.outfitState='ready';app!.canvas.dataset.outfit=id;app!.start();
        }catch(error){failedOutfit=id;for(const src of nextPaths){textures.delete(src);await Assets.unload(src).catch(()=>{});}if(!disposed){console.error('Selected outfit unavailable',error);app!.canvas.dataset.outfitState='unavailable';live.current.props.onFailure();}}
        finally{switchingOutfit=false;}
      }
      const effects=new Graphics();effects.zIndex=500;world.addChild(effects);
      const contactShadow=new Graphics().ellipse(0,0,64,13).fill({color:0x241d16,alpha:.2});world.addChild(contactShadow);
      const lampGlow=new Graphics().ellipse(1283,814,45,44).fill({color:0xffd690,alpha:.14});lampGlow.zIndex=986;world.addChild(lampGlow);
      const led=new Graphics().circle(300,601,3).fill(0xbfe293).circle(313,601,2).fill(0xf2cb80);led.zIndex=501;world.addChild(led);
      const windowLight=new Graphics().poly([1330,120,1660,120,1280,900,850,900]).fill({color:0xffeac2,alpha:.025});windowLight.zIndex=80;world.addChild(windowLight);
      const pathGuide=new Graphics();pathGuide.zIndex=799;world.addChild(pathGuide);
      const highlights=new Graphics();highlights.zIndex=2000;world.addChild(highlights);
      const intro=new Container();app.stage.addChild(intro);
      let doorPanel:Container|null=null,doorHandle:Sprite|null=null;const entranceLight=new Graphics();
      if(manifest.door){const d=manifest.door,panel=d.panel;
        const wall=new Container(),wallArt=new Sprite(getTexture(exterior));
        wallArt.position.set(-1280,-270);wallArt.width=3600;wallArt.height=2025;
        const wallMask=new Graphics().rect(-4000,-2000,9000,6000).fill(0xffffff).rect(panel.x,panel.y,panel.w,panel.h).cut();wall.addChild(wallArt,wallMask);wall.mask=wallMask;
        const frameGroup=new Container(),frame=new Sprite(getTexture(d.src));
        const frameMask=new Graphics().rect(0,0,d.width,d.height).fill(0xffffff).rect(panel.x,panel.y,panel.w,panel.h).cut();
        frameGroup.addChild(frame,frameMask);frameGroup.mask=frameMask;
        doorPanel=new Container();doorPanel.addChild(new Sprite(getTexture(d.src,panel)));doorPanel.position.set(panel.x,panel.y);
        doorHandle=new Sprite(getTexture(d.src,{x:682,y:789,w:79,h:97}));doorHandle.anchor.set(.5);doorHandle.position.set(721.5-panel.x,837.5-panel.y);doorPanel.addChild(doorHandle);
        entranceLight.poly([panel.x,panel.y+panel.h,panel.x+panel.w,panel.y+panel.h,1100,1690,-150,1690]).fill({color:0xffe5a7,alpha:.25});
        intro.addChild(wall,entranceLight,frameGroup,doorPanel);
      }
      let scale=1,camera={x:960,y:540,zoom:1},light=live.current.theme.theme==='dark'?1:0;
      const screenToWorld=(clientX:number,clientY:number)=>{const rect=app!.canvas.getBoundingClientRect();return {x:(clientX-rect.left-app!.screen.width/2)/scale+camera.x,y:(clientY-rect.top-app!.screen.height/2)/scale+camera.y};};
      const pointer=(e:PointerEvent)=>{const {props:p}=live.current;if(intro.visible){p.onHover(null);return;}const point=screenToWorld(e.clientX,e.clientY),r=app!.canvas.getBoundingClientRect(),b=avatar.getBounds();if(b.rectangle.contains(e.clientX-r.left,e.clientY-r.top)){p.onHover('avatar');return;}let closest:ZoneId|null=null;let distance=135;for(const z of manifest.zones){const d=Math.hypot(z.target.x-point.x,z.target.y-point.y);if(d<distance){distance=d;closest=z.id;}}p.onHover(closest);};
      const click=(e:MouseEvent)=>{if(e.button!==0||intro.visible)return;const {game:g,props:p}=live.current;const point=screenToWorld(e.clientX,e.clientY),rect=app!.canvas.getBoundingClientRect(),bounds=avatar.getBounds(),sx=e.clientX-rect.left,sy=e.clientY-rect.top;if(sx>=bounds.minX&&sx<=bounds.maxX&&sy>=bounds.minY&&sy<=bounds.maxY){p.onInteract('avatar');return;}if(Math.hypot(point.x-1020,point.y-900)<55){p.onAmbientInteract('cat');return;}if(Math.hypot(point.x-1284,point.y-812)<43){lampOn=!lampOn;p.onAmbientInteract('lamp');return;}const hit=manifest.zones.find(z=>Math.hypot(z.target.x-point.x,z.target.y-point.y)<z.radius);if(g.mode==='story'){if(hit)p.onInteract(hit.id);return;}if(hit&&Math.hypot(position.x-hit.point.x,position.y-hit.point.y)<hit.radius+90){p.onInteract(hit.id);return;}const target=hit?hit.point:point;if(canStand(target,manifest)){path=findSpritePath(position,target,manifest);destination=path.shift()??null;pending=hit?.id??null;}};
      app.canvas.addEventListener('pointermove',pointer);app.canvas.addEventListener('click',click);app.canvas.addEventListener('pointerleave',()=>live.current.props.onHover(null));
      let lastFrame=-1,cardSide:CardSide='left',lastCenter:number|null=null,lastSample=0,velocity=0,cardInitialized=false;
      function tick(){if(!app||disposed)return;if(document.hidden||!live.current.props.visible){app.stop();return;}void changeOutfit();const {game:g,theme:t,props:p}=live.current;const delta=Math.min(app.ticker.deltaMS,60)/1000;elapsed+=delta;
        const changed=lastFrame!==g.progress.current||lastAction!==g.mode;if(g.reduced&&!changed&&g.mode==='story'&&Math.abs(light-(t.theme==='dark'?1:0))<.01){app.stop();return;}
        lastFrame=g.progress.current;lastAction=g.mode;
        if(previousMode!==g.mode){keys.clear();destination=null;path=[];pending=null;position={x:960,y:980};facing='right';}previousMode=g.mode;
        let walking=false;
        if(g.mode==='roam'&&animationsReady){
          let dx=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft'))+g.touch.current.x,dy=Number(keys.has('s')||keys.has('arrowdown'))-Number(keys.has('w')||keys.has('arrowup'))+g.touch.current.z;
          if(document.querySelector('dialog[open]')){dx=0;dy=0;destination=null;path=[];pending=null;keys.clear();}
          if(dx||dy){path=[];pending=null;}
          if(destination&&!dx&&!dy){dx=destination.x-position.x;dy=destination.y-position.y;if(Math.hypot(dx,dy)<8){dx=dy=0;destination=path.shift()??null;}}
          const length=Math.hypot(dx,dy);if(length){facing=direction(dx,dy);const before=position;position=moveSprite(position,{x:dx/length*walkSpeed*delta,y:dy/length*90*delta},manifest);walking=Math.hypot(position.x-before.x,position.y-before.y)>.1;if(!walking)destination=null;}
          const close=manifest.zones.map(z=>({id:z.id,d:Math.hypot(z.point.x-position.x,z.point.y-position.y),r:z.radius})).sort((a,b)=>a.d-b.d)[0];const next=close&&close.d<close.r+90?close.id:null;if(next!==near){near=next;p.onNear(next);}
          if(pending===near&&!destination&&!path.length){const id=pending;pending=null;if(id)p.onInteract(id);}
          camera={x:position.x,y:540,zoom:1.02};
        }else{camera=cinematicCamera(g.progress.current,g.reduced);if(near){near=null;p.onNear(null);}}
        const mobile=app.screen.width/app.screen.height<16/9;scale=Math.max(app.screen.width/manifest.size.width,app.screen.height/manifest.size.height)*camera.zoom;
        const resolution=Math.min(devicePixelRatio,g.quality==='low'?1:g.quality==='high'?2:g.quality==='auto'&&navigator.hardwareConcurrency<4?1:1.5);
        if(app.renderer.resolution!==resolution)app.renderer.resize(app.screen.width,app.screen.height,resolution);
        app.ticker.maxFPS=g.quality==='low'?20:30;
        if(mobile){const following=storyPose(animationsReady?g.progress.current:0,manifest,storyPaths);camera={x:g.mode==='roam'?position.x:g.reduced?795:following.point.x,y:540,zoom:1};scale=Math.max(app.screen.width/manifest.size.width,app.screen.height/manifest.size.height);}
        const halfWidth=app.screen.width/(2*scale),halfHeight=app.screen.height/(2*scale);
        camera.x=Math.max(Math.min(960,halfWidth),Math.min(Math.max(960,1920-halfWidth),camera.x));
        camera.y=Math.max(Math.min(540,halfHeight),Math.min(Math.max(540,1080-halfHeight),camera.y));
        world.scale.set(scale);world.position.set(app.screen.width/2-camera.x*scale,app.screen.height*.5-camera.y*scale);
        const entering=Math.max(0,Math.min(1,g.progress.current/.09));
        intro.visible=Boolean(manifest.door)&&g.mode==='story'&&entering<1;
        if(intro.visible&&manifest.door&&doorPanel){const k=g.reduced?0:entering*entering*(3-2*entering),s=app.screen.height/manifest.door.height*(1+k*.4);intro.scale.set(s);intro.position.set(app.screen.width/2-manifest.door.width*s/2,app.screen.height/2-manifest.door.height*s/2);intro.alpha=1-Math.max(0,(entering-.65)/.35);intro.tint=t.theme==='dark'?0xb6a58f:0xffffff;doorPanel.scale.x=Math.max(.025,Math.cos(k*Math.PI*.49));doorPanel.skew.y=k*.12;if(doorHandle)doorHandle.rotation=Math.sin(Math.min(1,entering/.22)*Math.PI)*.18;entranceLight.alpha=Math.sin(k*Math.PI*.8);}
        light=g.reduced?(t.theme==='dark'?1:0):light+((t.theme==='dark'?1:0)-light)*Math.min(1,delta*4);
        for(const {day,night,layer}of pairs){const reveal=g.reduced||g.mode==='roam'||layer.id==='architecture'?1:Math.max(0,Math.min(1,(g.progress.current-.012)/.065));day.alpha=reveal;night.alpha=light*reveal;const shift=g.reduced?0:(camera.x-960)*layer.parallax;const sway=g.reduced?0:layer.ambient==='plant'?Math.sin(elapsed*.55)*2.8:0;for(const s of [day,night]){s.x=layer.x+shift+sway;s.y=layer.y+(1-reveal)*35+(layer.ambient==='cat'&&!g.reduced?Math.sin(elapsed*1.4)*1.4:0);if(layer.day===layer.night)s.tint=t.theme==='dark'?0xd5c3ac:0xffffff;}}
        const pose=storyPose(animationsReady?g.progress.current:0,manifest,storyPaths),greeting=animationsReady&&!characterClips.coding&&!g.reduced&&pose.action==='seated'&&(g.chapter===1||g.chapter===9)&&elapsed%4<1.2;
        let action:AnimationName=!animationsReady?'seated':g.mode==='roam'?(walking?'walk':'idle'):g.reduced?'seated':greeting?'seated-wave':pose.action;
        let spriteDirection=facing;
        if(g.mode==='story'&&pose.moving){const next=storyPose(Math.min(1,g.progress.current+.0001),manifest,storyPaths);spriteDirection=direction(next.point.x-pose.point.x,next.point.y-pose.point.y);}
        if(action==='walk'&&(spriteDirection==='front'||spriteDirection==='back'))action=spriteDirection==='front'?'walk-front':'walk-back';
        if(action==='idle'&&g.mode==='roam'&&(spriteDirection==='front'||spriteDirection==='back'))action=spriteDirection==='front'?'idle-front':'idle-back';
        const gesture=g.gesture.current,gestureName=({book:'read',celebrate:g.mode==='story'&&pose.action==='seated'?'seated-wave':'wave',electronics:'electronics'} as Record<string,AnimationName>)[gesture.name]??gesture.name as AnimationName;
        const triggered=animationsReady&&!g.reduced&&!walking&&!pose.moving&&performance.now()-gesture.time<2400&&Boolean(characterClips[gestureName]);
        if(triggered)action=gestureName;
        if(action==='seated'&&!g.reduced&&!triggered&&characterClips.coding)action='coding';
        if(action!==previousClip){previousClip=action;stationaryStarted=elapsed;}controller.set(action,elapsed*1000);
        const blink=animationsReady&&characterClips.blink&&!g.reduced&&action==='seated'&&elapsed%5.8>5.63;
        const activeClip=characterClips[action];
        const sampled=blink?{clip:characterClips.blink!,frame:characterClips.blink!.frames[0]}:g.mode==='story'&&!triggered&&!g.reduced&&activeClip?{clip:activeClip,frame:frameAt(activeClip,pose.moving||action==='stand'||action==='sit'?pose.frameTime:(elapsed-stationaryStarted)*1000)}:controller.sample(elapsed*1000);
        if(sampled){const {clip,frame}=sampled;avatar.texture=frameTextures.get(`${clip.src}/${frame.x}/${frame.y}`)!;const anchor=frame.anchor??clip.anchor;avatar.anchor.set(anchor.x,anchor.y);const height=frame.worldHeight??(g.mode==='roam'?600:g.reduced?475:triggered&&action!=='seated-wave'?600:pose.height);avatar.height=height*characterWorldScale;avatar.scale.x=Math.abs(avatar.scale.y)*(spriteDirection==='left'&&(action==='walk'||action==='idle')?-1:1);avatar.x=g.mode==='roam'?position.x:g.reduced?795:pose.point.x;avatar.y=(g.mode==='roam'?position.y:g.reduced?840:pose.point.y)+(g.reduced?0:Math.sin(elapsed*1.7)*1.2);avatar.zIndex=g.mode==='roam'?position.y:g.reduced?840:pose.point.y;avatar.tint=t.theme==='dark'?0xc8b8aa:0xffffff;}
        pathGuide.clear();if(g.mode==="roam"&&destination){pathGuide.moveTo(position.x,position.y);for(const point of [destination,...path])pathGuide.lineTo(point.x,point.y);pathGuide.stroke({color:0xf1ddaa,width:2,alpha:.45});pathGuide.circle(destination.x,destination.y,5).stroke({color:0xffe9b8,width:1.5,alpha:.7});}
        contactShadow.position.set(avatar.x,avatar.y-4);contactShadow.zIndex=avatar.zIndex-1;contactShadow.scale.set(action==='seated'||action==='seated-wave'?1:.58,1);contactShadow.visible=action!=='type';
        lampGlow.alpha=lampOn?.55+light*.45+(g.reduced?0:Math.sin(elapsed*.8)*.09):0;led.alpha=g.reduced?.65:.6+Math.sin(elapsed*2)*.3;windowLight.alpha=1-light*.8+(g.reduced?0:Math.sin(elapsed*.22)*.12);
        effects.clear();
        // Engineering displays: original synthetic visualisation, not an application screenshot.
        const phase=g.reduced?g.progress.current*4:elapsed;
        effects.roundRect(1125,421,133,63,3).fill({color:0x152d27,alpha:.83});
        for(let i=0;i<70;i++){const x=1130+i*1.75,y=452+Math.sin(i*.35+phase*2)*9+Math.sin(i*.79+phase)*3;if(i===0)effects.moveTo(x,y);else effects.lineTo(x,y);}effects.stroke({color:0xa8d6b0,width:1.6,alpha:.85});
        if(!g.reduced){for(let i=0;i<3;i++){const y=798-((elapsed*20+i*15)%48);effects.ellipse(1129+Math.sin(elapsed+i)*5,y,3,8).fill({color:0xf5ecd9,alpha:.12});}if(g.quality!=='low')for(let i=0;i<10;i++){effects.circle(1000+(i*59)%580+Math.sin(elapsed*.2+i)*12,130+(i*71+elapsed*5)%410,1.4).fill({color:0xffe5a2,alpha:.18});}}
        if(!g.reduced&&g.quality!=='low'){
          // Small ambient signals stay in the same renderer and pause with the scene.
          const birdPhase=(elapsed*.025)%1;if(birdPhase<.26){const x=1350+birdPhase*720,y=220+Math.sin(elapsed*.8)*12;effects.moveTo(x-8,y).quadraticCurveTo(x-4,y-5-Math.sin(elapsed*9)*3,x,y).quadraticCurveTo(x+4,y-5-Math.sin(elapsed*9)*3,x+8,y).stroke({color:light>.5?0xe4d5af:0x4b5540,width:1.5,alpha:.55});}
        }
        if(g.discoveries.length>lastDiscoveries)discoveryAt=elapsed;lastDiscoveries=g.discoveries.length;
        highlights.clear();if(!g.reduced&&elapsed-discoveryAt<1.8){const age=elapsed-discoveryAt;for(let i=0;i<9;i++){const a=i*Math.PI*2/9;highlights.circle(avatar.x+Math.cos(a)*age*65,avatar.y-120+Math.sin(a)*age*45-age*45,2.3).fill({color:0xffda8f,alpha:Math.max(0,1-age/1.8)});}}if(g.guide||p.hovered)for(const z of manifest.zones)if(g.guide||p.hovered===z.id){highlights.ellipse(z.target.x,z.target.y,38,16).stroke({color:0xf7d69b,width:2,alpha:.5}).circle(z.point.x,z.point.y,14).fill({color:0xf5ecd9,alpha:.85}).circle(z.point.x,z.point.y,7).fill({color:0x637b61});}
        const avatarBounds=avatar.getBounds();const now=performance.now(),center=(avatarBounds.minX+avatarBounds.maxX)/2,dt=(now-lastSample)/1000;if(lastCenter!==null&&dt>0&&dt<.2){const instant=(center-lastCenter)/dt;velocity=velocity*.6+instant*.4;}else velocity=0;lastCenter=center;lastSample=now;if(avatar.visible&&!intro.visible){const next=nextCardSide(cardSide,center,app.screen.width,velocity);if(next!==cardSide||!cardInitialized){cardSide=next;cardInitialized=true;p.onCardSide(next);}}app.canvas.dataset.cardSide=cardSide;app.canvas.dataset.characterBounds=JSON.stringify({left:avatarBounds.minX,top:avatarBounds.minY,right:avatarBounds.maxX,bottom:avatarBounds.maxY});app.canvas.dataset.sceneSize=JSON.stringify({width:app.screen.width,height:app.screen.height});app.canvas.dataset.lampOn=String(lampOn);app.canvas.dataset.characterX=String(avatar.x);app.canvas.dataset.characterY=String(avatar.y);app.canvas.dataset.characterAction=action;app.canvas.dataset.characterSrc=sampled?.clip.src??'';app.canvas.dataset.characterDirection=spriteDirection;app.canvas.dataset.spriteFrame=sampled?`${sampled.frame.x},${sampled.frame.y}`:'';app.canvas.dataset.storyProgress=String(g.progress.current);app.canvas.dataset.cameraX=String(camera.x);app.canvas.dataset.doorOpen=String(entering);app.canvas.dataset.firstFrameMs ||= performance.now().toFixed(1);app.canvas.dataset.renderer=animationsReady?'illustrated-2d':'illustrated-preview';
      }
      app.ticker.maxFPS=30;app.ticker.add(tick);app.start();ready=true;
      const wake=()=>{if(!app||disposed)return;if(document.hidden||!live.current.props.visible){app.stop();keys.clear();}else{lastFrame=-1;app.start();}};
      document.addEventListener('visibilitychange',wake);window.addEventListener('gp-scroll',wake);window.addEventListener('gp-world-state',wake);
      observer=new ResizeObserver(()=>{lastFrame=-1;app?.queueResize();if(!document.hidden&&live.current.props.visible)app?.start();});observer.observe(element);
      void Promise.all(paths.filter(path=>!textures.has(path)).map(load)).then(()=>{
        if(disposed||!app)return;
        for(const {day,night,layer}of pairs){day.texture=getTexture(layer.day,layer.frame);night.texture=getTexture(layer.night,layer.frame);day.width=night.width=layer.width;day.height=night.height=layer.height;}
        prepareFrames();animationsReady=true;app.canvas.dataset.outfit=outfitId(activeAppearance);app.canvas.dataset.outfitState='ready';lastFrame=-1;app.start();live.current.props.onReady();
      }).catch(error=>{if(!disposed){console.error('Additional studio artwork unavailable',error);live.current.props.onFailure();}});
      return ()=>{document.removeEventListener('visibilitychange',wake);window.removeEventListener('gp-scroll',wake);window.removeEventListener('gp-world-state',wake);};
    }
    let cleanup:(()=>void)|undefined;
    initialise().then(c=>{cleanup=c;if(disposed)c?.();}).catch(error=>{if(!disposed){console.error('Illustrated studio unavailable',error);if(app?.renderer){app.destroy({removeView:true,releaseGlobalResources:true},{children:true,context:true});app=null;}live.current.props.onFailure();}});
    return()=>{disposed=true;keys.clear();window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('blur',clear);observer?.disconnect();cleanup?.();if(app&&ready)app.destroy({removeView:true,releaseGlobalResources:true},{children:true,context:true});for(const texture of owned)texture.destroy(false);if(outfitId(activeAppearance)!=='original')for(const src of new Set(Object.values(characterClips).map(c=>c.src)))void Assets.unload(src).catch(()=>{});};
  },[appearance.ready]);
  useEffect(()=>{window.dispatchEvent(new Event('gp-world-state'));},[game.reduced,game.quality,game.mode,game.guide,theme.theme,props.visible,props.hovered,appearance.applied]);
  return <div className="illustrated-canvas" ref={host}/>;
}
