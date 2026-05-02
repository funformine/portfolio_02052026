import { Canvas, useFrame } from '@react-three/fiber';
import { Icosahedron, Float, Sparkles, MeshDistortMaterial } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

const AnimatedGeometry = () => {
  const meshRef = useRef();
  const wireframeRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = time * 0.1;
      meshRef.current.rotation.y = time * 0.15;
    }
    if (wireframeRef.current) {
      wireframeRef.current.rotation.x = time * -0.05;
      wireframeRef.current.rotation.y = time * -0.1;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={1.5} floatIntensity={2}>
      {/* Core Mesh */}
      <Icosahedron ref={meshRef} args={[1.5, 4]} scale={1.8}>
        <MeshDistortMaterial
          color="#050505"
          emissive="#500000"
          emissiveIntensity={0.8}
          attach="material"
          distort={0.3}
          speed={1.5}
          roughness={0.1}
          metalness={0.9}
        />
      </Icosahedron>
      
      {/* Outer Wireframe */}
      <Icosahedron ref={wireframeRef} args={[2, 2]} scale={1.9}>
        <meshStandardMaterial 
          color="#ff003c" 
          wireframe 
          transparent 
          opacity={0.3} 
          emissive="#ff003c"
          emissiveIntensity={1}
        />
      </Icosahedron>

      <Sparkles count={100} scale={10} size={2} speed={0.4} color="#ff003c" opacity={0.5} />
    </Float>
  );
};

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <fog attach="fog" args={['#050505', 5, 15]} />
        <ambientLight intensity={0.2} />
        <directionalLight position={[5, 5, 5]} intensity={2} color="#ff003c" />
        <directionalLight position={[-5, -5, -5]} intensity={1} color="#500000" />
        <AnimatedGeometry />
      </Canvas>
    </div>
  );
}
