"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function GeometricLattice({ reducedMotion }: { reducedMotion: boolean }) {
  const meshRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame((state) => {
    if (reducedMotion || !meshRef.current) return;
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      pointer.x * 0.45 + state.clock.getElapsedTime() * 0.16,
      0.05
    );
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      pointer.y * 0.3 + Math.sin(state.clock.getElapsedTime() * 0.4) * 0.12,
      0.05
    );
  });

  return (
    <group ref={meshRef}>
      <Float speed={reducedMotion ? 0 : 1.4} floatIntensity={reducedMotion ? 0 : 0.4}>
        <mesh>
          <octahedronGeometry args={[1.45, 2]} />
          <meshStandardMaterial
            color="#171B3A"
            emissive="#8B5CF6"
            emissiveIntensity={0.35}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        <mesh scale={1.18}>
          <octahedronGeometry args={[1.45, 2]} />
          <meshBasicMaterial
            color="#3B82F6"
            wireframe
            transparent
            opacity={0.42}
          />
        </mesh>
      </Float>
    </group>
  );
}

export default function AboutOrbScene({
  reducedMotion,
  inView,
}: {
  reducedMotion: boolean;
  inView: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4.4], fov: 45 }}
      frameloop={inView ? "always" : "demand"}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[4, 4, 4]} intensity={2} color="#3B82F6" />
      <pointLight position={[-4, -3, 2]} intensity={1.5} color="#8B5CF6" />
      <GeometricLattice reducedMotion={reducedMotion} />
    </Canvas>
  );
}
