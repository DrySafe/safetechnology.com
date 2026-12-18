import { useMemo, useRef, type RefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Offset rings form a continuous triangulated tunnel along the viewing axis.
export default function Network({progress}:{progress:RefObject<number>}) {
  const root = useRef<THREE.Group>(null!);
  const lines = useRef<THREE.LineBasicMaterial>(null!);
  const dots = useRef<THREE.PointsMaterial>(null!);
  const {nodes,edges} = useMemo(()=>{
    const nodes: THREE.Vector3[] = [], edges:number[] = [];
    const sides=24;
    for(let ring=0;ring<19;ring++) {
      for(let i=0;i<sides;i++){
        const index=nodes.length, next=ring*sides+(i+1)%sides;
        const angle=(i+ring*.46)*Math.PI*2/sides;
        const radius=1.65+.32*Math.sin(index*17)+.25*Math.cos(angle*3+ring);
        nodes.push(new THREE.Vector3(radius*Math.cos(angle),radius*Math.sin(angle),1-ring*.76+.24*Math.sin(index*13)));
        edges.push(index,next);
        if(ring) edges.push(index,index-sides,index,next-sides);
      }
    }
    return {nodes:new THREE.BufferGeometry().setFromPoints(nodes),
      edges:new THREE.BufferGeometry().setFromPoints(nodes).setIndex(edges)};
  },[]);
  useFrame(({clock})=>{
    const p=progress.current;
    root.current.visible=p<.43;
    const travel=THREE.MathUtils.smootherstep(p,.06,.42);
    root.current.position.z=travel*15;
    root.current.rotation.z=clock.elapsedTime*.06+travel*.85;
    const fade=1-THREE.MathUtils.smoothstep(p,.29,.43);
    lines.current.opacity=.26*fade;
    dots.current.opacity=fade;
  });
  return <group ref={root}>
    <lineSegments geometry={edges}><lineBasicMaterial ref={lines} transparent depthWrite={false} color="#97daab" blending={THREE.AdditiveBlending}/></lineSegments>
    <points geometry={nodes}><pointsMaterial ref={dots} transparent depthWrite={false} color="#d9ff87" size={.045}/></points>
  </group>;
}
