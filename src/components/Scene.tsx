import { Canvas, useFrame } from '@react-three/fiber';
import { Lightformer, Environment } from '@react-three/drei';
import { Component, useRef, useEffect, useState, type ReactNode } from 'react';
import * as THREE from 'three';
import NeuralBrain, { qualities, type AnnotationRefs } from './NeuralBrain';
import Network from "./Network";
import Processor from './Processor';
import { NeuralFallback } from './NeuralFallback';

class WebGLBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <NeuralFallback/> : this.props.children; }
}
function Core({ progress, reduced, annotations, container, journey }: {
  progress: React.RefObject<number>; reduced: boolean; annotations: AnnotationRefs;
  container: React.RefObject<HTMLDivElement | null>; journey:boolean
}) {
  const group = useRef<THREE.Group>(null!);
  const chip = useRef<THREE.Group>(null!);
  useFrame(({ clock, pointer, size }, delta) => {
    const p = progress.current;
    const t = reduced ? 0 : clock.elapsedTime;
    if (!journey) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.x*.16 + Math.sin(t*.35)*.1, 5, delta);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -pointer.y*.07 + Math.cos(t*.4)*.04, 5, delta);
      return;
    }
    if(container.current) container.current.dataset.phase=p<.1?'network':p<.22?'approach':p<.35?'flight':p<.72?'processor':'hands';
    const enter=THREE.MathUtils.smoothstep(p,.26,.46);
    const exit=THREE.MathUtils.smoothstep(p,.61,.79);
    chip.current.visible = enter>0 && exit<1;
    chip.current.scale.setScalar(enter*1.23*Math.min(1,size.width/size.height));
    chip.current.position.z=-4*(1-enter)+exit*3;
    chip.current.rotation.set(.56+.07*Math.sin(t*.65)+.65*(1-enter), -.38+.16*Math.sin(t*.45)+exit*.5, -.28+.8*(1-enter));
  });
  return <group ref={group}>
    {journey ? <>
      <Network progress={progress}/>
      <group ref={chip} visible={false}><Processor/></group>
    </> : <NeuralBrain progress={progress} reduced={reduced} annotations={annotations} container={container}/>}
  </group>;
}
export default function Scene({ progress, reduced, journey=false }: { journey?:boolean; progress: React.RefObject<number>; reduced: boolean }) {
  const container = useRef<HTMLDivElement>(null);
  const annotations: AnnotationRefs = { paths: useRef([]), labels: useRef([]), dots: useRef([]) };
  const [visible,setVisible] = useState(true);
  useEffect(()=>{const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{rootMargin:'100px'});if(container.current)observer.observe(container.current);return()=>observer.disconnect();},[]);
  return <div ref={container} className="scene-container"><WebGLBoundary><Canvas frameloop={visible ? (reduced ? 'demand' : 'always') : 'never'} dpr={[1,1.5]} camera={{position:[0,0,6.7],fov:45}} gl={{antialias:true,alpha:true,powerPreference:'high-performance'}} fallback={<NeuralFallback/>} aria-hidden="true">
    <ambientLight intensity={.12}/>
    <directionalLight position={[-3,5,6]} intensity={3} color="#f0f3ff"/>
    <directionalLight position={[4,1,-2]} intensity={2.2} color="#a8c4e0"/>
    <Environment resolution={256}>
      <Lightformer intensity={3} position={[-3,4,4]} rotation={[0,.4,0]} scale={[2,5,1]}/>
      <Lightformer intensity={1.3} color="#d7e0e8" position={[4,0,2]} rotation={[0,-Math.PI/3,0]} scale={[1,4,1]}/>
      <Lightformer intensity={2} position={[0,4,-2]} rotation={[Math.PI/2,0,0]} scale={[5,1,1]}/>
    </Environment>
    <Core journey={journey} progress={progress} reduced={reduced} annotations={annotations} container={container}/>
  </Canvas></WebGLBoundary>
    {!journey && <div className="brain-annotations" aria-label="Qualidades da união entre pessoas e tecnologia">
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
        {qualities.map((q,i)=><g key={q.title}><path ref={el=>{annotations.paths.current[i]=el}}/><circle r="4" ref={el=>{annotations.dots.current[i]=el}}/></g>)}
      </svg>
      {qualities.map((q,i)=><div className="brain-quality" key={q.title} ref={el=>{annotations.labels.current[i]=el}} style={{left:`${q.end[0]}%`,top:`${q.end[1]}%`}}><span>0{i+1} / HUMANO × IA</span><strong>{q.title}</strong><small>{q.detail}</small></div>)}
    </div>}
  </div>;
}
