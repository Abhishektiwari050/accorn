import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Edges, MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

function BrutalistShape() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} scale={1.5}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#1B0E0D" roughness={0.8} metalness={0.2} />
        <Edges scale={1.05} threshold={15} color="#C72A09" />
      </mesh>
    </Float>
  );
}

export function Canvas3D() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-60 mix-blend-multiply">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={1} />
        <directionalLight position={[10, 10, 5]} intensity={2} />
        <BrutalistShape />
      </Canvas>
    </div>
  );
}
