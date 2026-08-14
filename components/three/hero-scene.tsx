'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface SphereDropData {
  x: number;
  z: number;
  scale: number;
  speed: number;
  offset: number;
  opacity: number;
}

function FullCircleDrop({ x, z, scale, speed, offset, opacity }: SphereDropData) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const elapsed = state.clock.elapsedTime * speed + offset;
    const y = ((elapsed % 8) - 4);
    meshRef.current.position.set(x, y, z);
  });

  return (
    <mesh ref={meshRef} scale={scale}>
      <sphereGeometry args={[0.025, 16, 16]} />
      <meshStandardMaterial
        color="#BAE6FD"
        emissive="#60A5FA"
        emissiveIntensity={0.4}
        roughness={0.1}
        transparent
        opacity={opacity}
      />
    </mesh>
  );
}

function SphereRainField() {
  const count = 160;

  const drops = useMemo(() => {
    const list: SphereDropData[] = [];
    for (let i = 0; i < count; i++) {
      list.push({
        x: (Math.random() - 0.5) * 8,
        z: (Math.random() - 0.5) * 5,
        scale: 0.4 + Math.random() * 0.6,
        speed: 0.15 + Math.random() * 0.25,
        offset: Math.random() * 10,
        opacity: 0.3 + Math.random() * 0.5,
      });
    }
    return list;
  }, []);

  return (
    <group>
      {drops.map((d, i) => (
        <FullCircleDrop key={i} {...d} />
      ))}
    </group>
  );
}

export function HeroScene() {
  return (
    <div className="w-full h-screen relative">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={1} />
        <directionalLight position={[0, 5, 2]} intensity={1.5} color="#1E40AF" />
        <SphereRainField />
      </Canvas>
    </div>
  );
}

export default HeroScene;