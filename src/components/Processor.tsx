import { useLayoutEffect, useRef, useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
// Batch repeated contacts, traces and silicon blocks into a single draw call.
function Details(){
  const mesh=useRef<THREE.InstancedMesh>(null!);
  useLayoutEffect(()=>{
    const part=new THREE.Object3D();
    let count=0;
    function box(x:number,y:number,z:number,w:number,h:number,d:number,color:string,angle=0){
      part.position.set(x,y,z);
      part.rotation.z=angle;
      part.scale.set(w,h,d);
      part.updateMatrix();
      mesh.current.setMatrixAt(count,part.matrix);
      mesh.current.setColorAt(count++,new THREE.Color(color));
    }
    for(let side=0;side<4;side++){
      const a=side*Math.PI/2, c=Math.cos(a), s=Math.sin(a);
      for(let i=0;i<32;i++){
        const offset=(i-15.5)*.072;
        const contact=(r:number,z:number,w:number,h:number,d:number,color:string)=>
          box(offset*c-r*s,offset*s+r*c,z,w,h,d,color,a);
        contact(1.32,-.03,.041,.24,.055,'#dba757');
        contact(1.44,-.1,.041,.05,.17,'#ffce79');
        contact(1.17,.113,.013,.19,.006,'#c09650');
        contact(1.21,.12,.038,.05,.015,'#f5cf83');
        if(i>4&&i<27) contact(.824,.3,.021,.093,.012,'#e4bd79');
      }
    }
    for(let x=0;x<6;x++)for(let y=0;y<4;y++){
      const u=(x-2.5)*.232,v=(y-1.5)*.345;
      box(u,v,.335,.218,.324,.01,(x+y)%3?'#437585':'#527b69');
      for(let i=0;i<9;i++)
        box(u-.088+i*.022,v+.035,.342,.012,.21,.004,i%3?'#214154':'#82ae9f');
      box(u,v-.108,.342,.181,.053,.005,'#102938');
    }
    mesh.current.count=count;
    mesh.current.instanceMatrix.needsUpdate=true;
    mesh.current.instanceColor!.needsUpdate=true;
    mesh.current.computeBoundingSphere();
  },[]);
  return <instancedMesh ref={mesh} args={[undefined,undefined,1024]}>
    <boxGeometry/><meshStandardMaterial metalness={.77} roughness={.27}/>
  </instancedMesh>;
}
export default function Processor(){
  const brushed=useMemo(()=>{const data=new Uint8Array(128*128*4);for(let y=0;y<128;y++)for(let x=0;x<128;x++){const v=155+Math.round(28*Math.sin(y*1.9)+12*Math.sin(x*17+y*3));const i=(y*128+x)*4;data[i]=data[i+1]=data[i+2]=v;data[i+3]=255}const t=new THREE.DataTexture(data,128,128);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,3);t.needsUpdate=true;return t},[]);
  return <group>
    <RoundedBox args={[2.55,2.55,.22]} radius={.09} smoothness={4}><meshStandardMaterial color="#101e24" metalness={.55} roughness={.4}/></RoundedBox>
    <RoundedBox args={[2.14,2.14,.12]} radius={.08} position={[0,0,.16]}><meshPhysicalMaterial color="#b1bdcb" metalness={.8} roughness={.35} envMapIntensity={1.5} bumpMap={brushed} bumpScale={.003} roughnessMap={brushed} clearcoat={.3}/></RoundedBox>
    <RoundedBox args={[1.76,1.76,.08]} radius={.04} position={[0,0,.25]}><meshStandardMaterial color="#080e16" metalness={.8} roughness={.18}/></RoundedBox>
    <RoundedBox args={[1.46,1.46,.06]} radius={.03} position={[0,0,.30]}><meshPhysicalMaterial color="#16343c" metalness={.7} roughness={.15} clearcoat={1} iridescence={.7} iridescenceIOR={1.4}/></RoundedBox>
    <Details/>
    {[-1,1].flatMap(x=>[-1,1].map(y=><group key={`${x}-${y}`} position={[x*.94,y*.94,.235]}><mesh rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.045,.045,.015,16]}/><meshStandardMaterial color="#252d33" metalness={1}/></mesh><mesh position={[0,0,.01]}><boxGeometry args={[.045,.009,.012]}/><meshBasicMaterial color="#060909"/></mesh></group>))}
    {[-1,1].map(side=><mesh key={side} position={[side*.79,0,.31]}><boxGeometry args={[.012,1.55,.012]}/><meshStandardMaterial color="#b7df83" emissive="#9bcc65" emissiveIntensity={1.1}/></mesh>)}
    <rectAreaLight position={[0,1,3]} intensity={6} width={4} height={3} color="#d5e7ff"/>
    <pointLight position={[-1.5,1.5,2]} color="#a9d9ff" intensity={3} distance={6}/>
    <pointLight position={[1,-1,1]} color="#c7ff9a" intensity={1} distance={4}/>
  </group>;
}
