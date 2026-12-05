'use client';
import { Component, useEffect, useMemo, useRef, type ReactNode } from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { RoundedBox, ContactShadows, Html } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../theme';
import { studioObjects, type StudioId } from './studio-map';

type V3 = [number,number,number];
type SceneProps = {active:StudioId|null;hovered:StudioId|null;onHover:(id:StudioId|null)=>void;onSelect:(id:StudioId)=>void;onReady:()=>void;onFailure:()=>void;visible:boolean};
const wood='#92704b', metal='#30382c';
function Block({p,s,c=wood,r=[0,0,0],radius=.025,...props}:{p:V3;s:V3;c?:string;r?:V3;radius?:number}&{children?:ReactNode}) {
  return <RoundedBox args={s} radius={Math.min(radius,...s.map(v=>v/3))} smoothness={2} position={p} rotation={r} castShadow receiveShadow {...props}><meshStandardMaterial color={c} roughness={.72}/></RoundedBox>;
}
function Rod({a,b,r=.025,c=metal}:{a:V3;b:V3;r?:number;c?:string}) {
  const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b),mid=start.clone().add(end).multiplyScalar(.5),direction=end.clone().sub(start);
  const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),direction.clone().normalize());
  return <mesh position={mid} quaternion={q} castShadow><cylinderGeometry args={[r,r,direction.length(),10]}/><meshStandardMaterial color={c} roughness={.5}/></mesh>;
}
function Plant({p,scale=1}:{p:V3;scale?:number}) {
  return <group position={p} scale={scale}><mesh position={[0,.18,0]} castShadow><cylinderGeometry args={[.23,.16,.36,24]}/><meshStandardMaterial color="#ad7a57" roughness={.92}/></mesh><mesh position={[0,.365,0]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[.21,24]}/><meshStandardMaterial color="#3e3626"/></mesh>{Array.from({length:9},(_,i)=>{
    const angle=i*2.399, h=.65+(i%3)*.15,x=Math.cos(angle)*.28,z=Math.sin(angle)*.28;
    return <group key={i}><Rod a={[0,.33,0]} b={[x,h,z]} r={.009} c="#586740"/><mesh position={[x,h,z]} scale={[.105,.29,.038]} rotation={[Math.sin(angle)*.65,angle,Math.cos(angle)*.7]} castShadow><sphereGeometry args={[1,12,10]}/><meshStandardMaterial color={i%2?'#71874c':'#4d683d'} roughness={.8}/></mesh></group>;
  })}</group>;
}
function useTextures() {
  const textures=useMemo(()=>{
    const make=(kind:'screen'|'art'|'wood')=>{
      const canvas=document.createElement('canvas');canvas.width=kind==='wood'?256:512;canvas.height=kind==='wood'?256:384;
      const c=canvas.getContext('2d')!;
      if(kind==='screen') {
        c.fillStyle='#17231c';c.fillRect(0,0,512,384);c.fillStyle='#2c3c2e';c.fillRect(0,0,512,35);
        ['#c58971','#b9cb80','#d9c7a1'].forEach((col,i)=>{c.fillStyle=col;c.beginPath();c.arc(20+i*17,17,4,0,7);c.fill();});
        c.font='14px monospace';c.fillStyle='#acc18f';c.fillText('gouri / a world of possibilities',26,66);
        const lines=['class VirtualDevice:', '    def connect(self):', '        self.curiosity = True', '', '    async def explore(self):', '        await self.discover()', '        return something_new', '', '# keep making. keep learning.'];
        lines.forEach((l,i)=>{c.fillStyle=i%3===0?'#d1b7a5':'#9ab889';c.fillText(l,28,105+i*24);});
      } else if(kind==='art') {
        c.fillStyle='#e8dec8';c.fillRect(0,0,512,384);c.fillStyle='#829067';c.fillRect(38,35,436,314);c.fillStyle='#d7c68c';c.beginPath();c.arc(300,120,65,0,7);c.fill();
        c.fillStyle='#465e48';c.beginPath();c.moveTo(38,300);c.bezierCurveTo(140,150,210,160,300,300);c.lineTo(474,349);c.lineTo(38,349);c.fill();c.fillStyle='#b17f5c';c.beginPath();c.moveTo(200,349);c.bezierCurveTo(260,200,390,210,474,280);c.lineTo(474,349);c.fill();
      } else {
        c.fillStyle='#a58861';c.fillRect(0,0,256,256);
        for(let i=0;i<130;i++){c.strokeStyle=`rgba(55,35,17,${.025+(i%7)*.006})`;c.lineWidth=.4+(i%3)*.3;c.beginPath();c.moveTo(0,i*2);c.bezierCurveTo(80,i*2+Math.sin(i)*3,190,i*2-2,256,i*2);c.stroke();}
      }
      const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;
    };
    return {screen:make('screen'),art:make('art'),wood:make('wood')};
  },[]);
  useEffect(()=>()=>Object.values(textures).forEach(t=>t.dispose()),[textures]);
  return textures;
}

function Diorama({hovered,onHover,onSelect}:Pick<SceneProps,'hovered'|'onHover'|'onSelect'>) {
  const textures=useTextures(); const {theme}=useTheme();
  const events=(id:StudioId)=>({onPointerOver:(e:ThreeEvent<PointerEvent>)=>{e.stopPropagation();onHover(id);document.body.style.cursor='pointer';},onPointerOut:()=>{onHover(null);document.body.style.cursor='';},onClick:(e:ThreeEvent<MouseEvent>)=>{e.stopPropagation();document.body.style.cursor='';onSelect(id);}});
  useEffect(()=>()=>{document.body.style.cursor='';},[]);
  return <group position={[0,-.15,0]}>
    {/* A bevelled, floating architectural cutaway. */}
    <Block p={[0,-.18,0]} s={[5.4,.3,4.7]} c="#504f3c" radius={.13}/>
    {Array.from({length:17},(_,i)=><mesh key={i} position={[-2.55+i*.32,0,0]} receiveShadow><boxGeometry args={[.312,.08,4.55]}/><meshStandardMaterial map={textures.wood} color={i%3===0?'#9a805f':'#b39a72'} roughness={.76}/></mesh>)}
    <Block p={[-2.67,1.52,-.06]} s={[.13,3.1,4.6]} c={theme==='dark'?'#7b8067':'#bec3a7'}/>
    {/* Back wall is built around a true recessed window. */}
    <Block p={[-1.58,1.55,-2.3]} s={[2.16,3.18,.15]} c={theme==='dark'?'#777c65':'#c4c8b2'}/>
    <Block p={[2.05,1.55,-2.3]} s={[1.25,3.18,.15]} c={theme==='dark'?'#777c65':'#c4c8b2'}/>
    <Block p={[.49,.46,-2.3]} s={[1.98,.95,.15]} c={theme==='dark'?'#777c65':'#c4c8b2'}/>
    <Block p={[.49,2.94,-2.3]} s={[1.98,.41,.15]} c={theme==='dark'?'#777c65':'#c4c8b2'}/>
    <mesh position={[.49,1.86,-2.35]}><planeGeometry args={[1.9,1.76]}/><meshBasicMaterial color={theme==='dark'?'#263b47':'#c4d7c1'}/></mesh>
    {[[-.48,1.84,-2.18],[1.47,1.84,-2.18],[.49,1.84,-2.18]].map((p,i)=><Block key={i} p={p as V3} s={[.055,1.82,.09]} c="#c9c7ac"/>)}
    {[.94,1.84,2.75].map(y=><Block key={y} p={[.49,y,-2.18]} s={[2.03,.055,.09]} c="#c9c7ac"/>)}
    <Block p={[.49,.94,-2.1]} s={[2.18,.09,.4]} c="#8e7957"/>
    <mesh position={[1.05,2.34,-2.3]}><sphereGeometry args={[.14,24,16]}/><meshBasicMaterial color={theme==='dark'?'#e9dec3':'#f2dd9f'}/></mesh>
    <Block p={[-2.57,.18,0]} s={[.1,.16,4.5]} c="#a49775"/><Block p={[0,.18,-2.17]} s={[5.2,.16,.09]} c="#a49775"/>
    {/* Workstation and detailed laptop. */}
    <group><mesh position={[-.65,1.18,-1.03]} castShadow receiveShadow><boxGeometry args={[2.85,.12,1.1]}/><meshStandardMaterial map={textures.wood} roughness={.55} color="#aa855b"/></mesh>{[-1.91,.62].map(x=>[-1.45,-.65].map(z=><Block key={`${x}${z}`} p={[x,.59,z]} s={[.07,1.15,.07]} c={metal}/>))}<Rod a={[-1.91,.3,-1.45]} b={[.62,.3,-1.45]} c={metal}/></group>
    <group position={[-.6,1.28,-1]} {...events('laptop')}>
      <Block p={[0,0,0]} s={[.98,.045,.64]} c="#acada0" radius={.025}/><Block p={[0,.027,-.08]} s={[.83,.009,.35]} c="#3d4539"/>
      {Array.from({length:7},(_,i)=><Block key={i} p={[-.34+i*.11,.035,-.08]} s={[.006,.006,.31]} c="#999e8c"/>)}<Block p={[0,.028,.19]} s={[.3,.005,.13]} c="#7b8175"/>
      <group position={[0,.04,-.29]} rotation={[-.17,0,0]}><Block p={[0,.34,0]} s={[1.01,.69,.045]} c="#394136"/><mesh position={[0,.34,.026]}><planeGeometry args={[.93,.59]}/><meshStandardMaterial map={textures.screen} emissive="#bcd18e" emissiveMap={textures.screen} emissiveIntensity={theme==='dark'?.75:.3}/></mesh></group>
    </group>
    <group position={[.39,1.28,-.78]}><mesh castShadow><cylinderGeometry args={[.085,.07,.17,20]}/><meshStandardMaterial color="#cec3a3"/></mesh><mesh position={[.09,.01,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.055,.015,8,16]}/><meshStandardMaterial color="#cec3a3"/></mesh></group>
    {/* Brass task lamp. */}
    <group position={[-1.7,1.27,-1.15]}><mesh><cylinderGeometry args={[.18,.2,.035,24]}/><meshStandardMaterial color="#8f9067" metalness={.5} roughness={.35}/></mesh><Rod a={[0,0,0]} b={[-.05,.5,-.04]} r={.025} c="#adad75"/><Rod a={[-.05,.5,-.04]} b={[.32,.72,.05]} r={.025} c="#adad75"/><mesh position={[.32,.67,.05]}><coneGeometry args={[.2,.22,24,1,true]}/><meshStandardMaterial color="#9c9a67" side={THREE.DoubleSide} metalness={.3} roughness={.4}/></mesh><mesh position={[.32,.57,.05]} rotation={[Math.PI/2,0,0]}><circleGeometry args={[.16,24]}/><meshBasicMaterial color={theme==='dark'?'#fff0b6':'#d4d0b5'} side={THREE.DoubleSide}/></mesh></group>
    {/* Electronics bench: a real board silhouette, chip and pins. */}
    <group position={[1.13,0,-.43]} {...events('circuit')}><Block p={[0,.97,0]} s={[.86,.09,.7]} c="#8f7956"/>{[-.32,.32].map(x=>[-.25,.25].map(z=><Block key={`${x}${z}`} p={[x,.48,z]} s={[.05,.96,.05]} c={metal}/>))}<Block p={[0,1.04,0]} s={[.49,.025,.39]} c="#345d45"/><Block p={[0,1.07,0]} s={[.17,.03,.15]} c="#262e28"/>{Array.from({length:7},(_,i)=><group key={i}><Block p={[-.19,1.07,-.14+i*.045]} s={[.025,.035,.018]} c="#d2bc72"/><Block p={[.19,1.07,-.14+i*.045]} s={[.025,.035,.018]} c="#d2bc72"/></group>)}<mesh position={[.15,1.085,.12]}><sphereGeometry args={[.019,8,8]}/><meshBasicMaterial color="#c2f372"/></mesh><Rod a={[-.23,1.06,.08]} b={[-.35,1.08,.28]} r={.01} c="#c09272"/></group>
    {/* Bookshelves built into the side wall. */}
    <group {...events('books')}>
      {[1.2,1.95,2.66].map((y,j)=><group key={y}><Block p={[-2.38,y,-1.22]} s={[.46,.07,1.6]} c="#8f7650"/>{Array.from({length:j===2?6:8},(_,i)=><Block key={i} p={[-2.35,y+.2+(i%3)*.025,-1.84+i*.15]} s={[.29,.33+(i%3)*.05,.09]} c={['#b9b492','#5c6d55','#be9472','#d2c3a0','#7f8973'][i%5]} r={[i%4===0?.08:0,0,0]}/>)}</group>)}
    </group>
    {/* Framed technical print on the left wall. */}
    <group position={[-2.57,1.72,1.12]} rotation={[0,Math.PI/2,0]}><Block p={[0,0,0]} s={[.9,1.16,.035]} c="#877458"/><mesh position={[0,0,.023]}><planeGeometry args={[.79,1.05]}/><meshStandardMaterial color="#d7ceb3"/></mesh>{[0,.14,-.14].map(x=><Rod key={x} a={[x,-.31,.04]} b={[x,.3,.04]} r={.006} c="#737b59"/>)}<mesh position={[0,.1,.045]}><torusGeometry args={[.27,.006,8,48]}/><meshStandardMaterial color="#737b59"/></mesh></group>
    {/* An easel with an original decorative landscape. */}
    <group position={[1.92,0,-1.5]} rotation={[0,-.25,0]} {...events('easel')}>
      <Rod a={[-.43,.06,.16]} b={[-.15,2.1,-.05]} r={.035} c="#a58b60"/><Rod a={[.43,.06,.16]} b={[.15,2.1,-.05]} r={.035} c="#a58b60"/><Rod a={[0,.05,-.55]} b={[0,1.85,-.08]} r={.035} c="#a58b60"/>
      <Block p={[0,1.4,0]} s={[.95,1.04,.055]} c="#cdbb92"/><mesh position={[0,1.4,.035]}><planeGeometry args={[.86,.95]}/><meshStandardMaterial map={textures.art} roughness={1}/></mesh><Block p={[0,.85,.04]} s={[1.07,.065,.16]} c="#9c8157"/>
    </group>
    {/* Low cabinet and compact camera. */}
    <group position={[1.85,0,1.18]}><Block p={[0,.39,0]} s={[1.15,.72,.72]} c="#777b57"/><Block p={[0,.78,0]} s={[1.22,.06,.78]} c="#af9870"/>{[-.28,.28].map(x=><group key={x}><Block p={[x,.42,.37]} s={[.52,.58,.025]} c="#858665"/><Block p={[x,.54,.4]} s={[.15,.025,.025]} c="#b3aa7e"/></group>)}<group position={[-.13,.94,.02]} {...events('camera')}><Block p={[0,0,0]} s={[.42,.25,.19]} c="#353c33"/><Block p={[-.08,.15,0]} s={[.17,.08,.17]} c="#343c35"/><mesh position={[.04,-.015,.15]} rotation={[Math.PI/2,0,0]} castShadow><cylinderGeometry args={[.105,.11,.2,24]}/><meshStandardMaterial color="#313a33" metalness={.45} roughness={.35}/></mesh><mesh position={[.04,-.015,.257]}><circleGeometry args={[.077,24]}/><meshStandardMaterial color="#344f51" metalness={.75} roughness={.1}/></mesh></group><Plant p={[.34,.8,-.1]} scale={.45}/></group>
    {/* Woven rug, desk chair and botanical corner. */}
    <mesh position={[-.2,.055,.55]} rotation={[-Math.PI/2,0,0]} receiveShadow><circleGeometry args={[1.23,64]}/><meshStandardMaterial color="#a69d7a" roughness={1}/></mesh>
    {Array.from({length:6},(_,i)=><mesh key={i} position={[-.2,.058+i*.0001,.55]} rotation={[-Math.PI/2,0,0]}><ringGeometry args={[.43+i*.145,.435+i*.145,64]}/><meshStandardMaterial color="#c0b594" roughness={1}/></mesh>)}
    <group position={[-.52,0,.25]} rotation={[0,-.17,0]}><Block p={[0,.61,0]} s={[.77,.17,.74]} c="#5c694d" radius={.07}/><Block p={[0,1.01,.29]} s={[.78,.69,.12]} c="#637254" radius={.05} r={[-.09,0,0]}/><Rod a={[0,.1,0]} b={[0,.56,0]} r={.06} c={metal}/>{Array.from({length:5},(_,i)=>{const a=i*Math.PI*.4;return <Rod key={i} a={[0,.13,0]} b={[Math.cos(a)*.44,.09,Math.sin(a)*.44]} r={.025} c={metal}/>;})}</group>
    <group {...events('plant')}><Plant p={[-1.94,.07,1.57]} scale={1.32}/></group>
    <Plant p={[-2.15,.07,-.15]} scale={.68}/>
    {/* The hovered object receives a single quiet spatial label. */}
    {hovered && (()=>{const o=studioObjects.find(i=>i.id===hovered)!;return <Html position={[o.position[0],o.position[1]+.45,o.position[2]]} center zIndexRange={[8,0]} style={{pointerEvents:'none'}}><div className="object-tooltip"><span>{o.label}</span><small>{o.detail}</small></div></Html>;})()}
  </group>;
}

function Atmosphere({active,visible}:Pick<SceneProps,'active'|'visible'>) {
  const {theme}=useTheme();const {camera,pointer,invalidate,size,gl}=useThree();
  const ambient=useRef<THREE.AmbientLight>(null),sun=useRef<THREE.DirectionalLight>(null),lamp=useRef<THREE.PointLight>(null);
  const target=useRef(new THREE.Vector3(0,1,0));const reduced=useRef(false);
  useEffect(()=>{reduced.current=matchMedia('(prefers-reduced-motion: reduce)').matches;invalidate();},[theme,active,visible,invalidate]);
  useEffect(()=>{if(camera instanceof THREE.OrthographicCamera){camera.zoom=Math.min(size.width/9.1,size.height/7.1);camera.updateProjectionMatrix();invalidate();}},[size.width,size.height,camera,invalidate]);
  useEffect(()=>{const move=()=>{if(visible)invalidate();};gl.domElement.addEventListener('pointermove',move);gl.domElement.addEventListener('pointerleave',move);return()=>{gl.domElement.removeEventListener('pointermove',move);gl.domElement.removeEventListener('pointerleave',move);};},[gl,invalidate,visible]);
  useFrame((_,delta)=>{
    const dt=Math.min(delta,.05), k=reduced.current?1:1-Math.exp(-dt*3);
    if(ambient.current) ambient.current.intensity=THREE.MathUtils.lerp(ambient.current.intensity,theme==='dark'?.85:1.8,k);
    if(sun.current){sun.current.intensity=THREE.MathUtils.lerp(sun.current.intensity,theme==='dark'?1.4:3.4,k);sun.current.color.lerp(new THREE.Color(theme==='dark'?'#b6c9ad':'#fff0cd'),k);}
    if(lamp.current) lamp.current.intensity=THREE.MathUtils.lerp(lamp.current.intensity,theme==='dark'?6:.3,k);
    const object=studioObjects.find(o=>o.id===active);
    const focus=object?new THREE.Vector3(...object.position):new THREE.Vector3(0,1,0);
    target.current.lerp(focus,k);
    const shift=reduced.current?0:1;
    const destination=object?new THREE.Vector3(focus.x+5,focus.y+4.5,focus.z+6):new THREE.Vector3(8+pointer.x*.35*shift,7.1+pointer.y*.15*shift,9);
    camera.position.lerp(destination,k);camera.lookAt(target.current);
    const lightingMoving=ambient.current && Math.abs(ambient.current.intensity-(theme==='dark'?.85:1.8))>.002;
    if(visible && (camera.position.distanceTo(destination)>.002 || target.current.distanceTo(focus)>.002 || lightingMoving)) invalidate();
  });
  return <><ambientLight ref={ambient} intensity={1}/><directionalLight ref={sun} position={[3,7,2]} intensity={2.2} castShadow shadow-mapSize={[1024,1024]} shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={6} shadow-camera-bottom={-6} shadow-bias={-.0004}/><pointLight ref={lamp} position={[-1.3,1.8,-1.1]} color="#ffc77c" intensity={3} distance={4}/><directionalLight position={[-4,4,4]} intensity={1.1} color="#a7bda9"/></>;
}
class Boundary extends Component<{children:ReactNode;onFailure:()=>void},{failed:boolean}> {
  state={failed:false};static getDerivedStateFromError(){return {failed:true};}componentDidCatch(){this.props.onFailure();}render(){return this.state.failed?null:this.props.children;}
}
export default function StudioScene(props:SceneProps) {
  return <Boundary onFailure={props.onFailure}><Canvas orthographic camera={{position:[8,7.1,9],zoom:75,near:.1,far:70}} dpr={[1,1.5]} shadows frameloop="demand" gl={{antialias:true,alpha:true,powerPreference:'low-power'}} onCreated={({gl})=>{gl.domElement.addEventListener('webglcontextlost',props.onFailure,{once:true});props.onReady();}} resize={{scroll:false}}>
    <Atmosphere active={props.active} visible={props.visible}/><Diorama hovered={props.hovered} onHover={props.onHover} onSelect={props.onSelect}/><ContactShadows position={[0,-.34,0]} opacity={.38} scale={12} blur={2.6} far={7} resolution={256} frames={1}/>
  </Canvas></Boundary>;
}
