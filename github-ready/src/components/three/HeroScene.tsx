"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

const SHADER_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SHADER_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    vec2 center = vec2(0.55 + uMouse.x * 0.08, 0.48 + uMouse.y * 0.08);
    float dist = distance(uv, center);

    float wave1 = sin(uv.x * 4.5 + uTime * 0.35) * cos(uv.y * 3.5 - uTime * 0.25);
    float wave2 = sin((uv.x + uv.y) * 5.0 - uTime * 0.4);
    float field = (wave1 + wave2) * 0.5;

    vec3 jetBlack = vec3(0.031, 0.035, 0.051);       // #08090D
    vec3 blackberry = vec3(0.090, 0.106, 0.227);     // #171B3A
    vec3 royalBlue = vec3(0.231, 0.510, 0.965);      // #3B82F6
    vec3 hyacinth = vec3(0.545, 0.361, 0.965);       // #8B5CF6

    vec3 base = mix(jetBlack, blackberry, smoothstep(0.95, 0.15, dist) * 0.85);
    float glowBlue = smoothstep(0.62, 0.0, dist + field * 0.12) * 0.34;
    float glowPurple = smoothstep(0.72, 0.05, distance(uv, vec2(0.32, 0.65)) - field * 0.1) * 0.28;

    vec3 color = base + royalBlue * glowBlue + hyacinth * glowPurple;
    gl_FragColor = vec4(color, 1.0);
  }
`;

function ShaderBackdrop({ reducedMotion }: { reducedMotion: boolean }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { pointer } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  useFrame((state) => {
    if (!materialRef.current) return;
    if (!reducedMotion) {
      materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
      materialRef.current.uniforms.uMouse.value.lerp(pointer, 0.05);
    }
  });

  return (
    <mesh position={[0, 0, -6]} scale={[24, 14, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={SHADER_VERTEX}
        fragmentShader={SHADER_FRAGMENT}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  );
}

function NeuralCluster({
  isMobile,
  reducedMotion,
}: {
  isMobile: boolean;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    if (reducedMotion || !groupRef.current) return;
    const targetX = (isMobile ? 0 : pointer.y * 0.25);
    const targetY = (isMobile ? 0 : pointer.x * 0.35);

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      0.04
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY + state.clock.getElapsedTime() * 0.09,
      0.04
    );

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.18;
      ring1Ref.current.rotation.x += delta * 0.08;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.22;
      ring2Ref.current.rotation.z -= delta * 0.07;
    }
  });

  const positionX = isMobile ? 0 : 2.15;
  const scale = isMobile ? 0.78 : 1.05;

  return (
    <group ref={groupRef} position={[positionX, 0.05, 0]} scale={scale}>
      <Float
        speed={reducedMotion ? 0 : 1.6}
        rotationIntensity={reducedMotion ? 0 : 0.35}
        floatIntensity={reducedMotion ? 0 : 0.45}
      >
        {/* Inner glowing geometric core */}
        <mesh>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshStandardMaterial
            color="#171B3A"
            emissive="#3B82F6"
            emissiveIntensity={0.42}
            roughness={0.18}
            metalness={0.85}
          />
        </mesh>

        {/* Outer crisp wireframe cage */}
        <mesh scale={1.32}>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshBasicMaterial
            color="#8B5CF6"
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>

        {/* Orbital Ring 1 - Royal Blue */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[2.05, 0.018, 16, 120]} />
          <meshBasicMaterial color="#3B82F6" transparent opacity={0.65} />
        </mesh>

        {/* Orbital Ring 2 - Hyacinth Purple */}
        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, -0.4, 0.5]}>
          <torusGeometry args={[2.45, 0.014, 16, 120]} />
          <meshBasicMaterial color="#8B5CF6" transparent opacity={0.5} />
        </mesh>

        {/* Satellite floating nodes */}
        {!isMobile && (
          <>
            <mesh position={[2.05, 0.35, 0.5]}>
              <octahedronGeometry args={[0.14, 0]} />
              <meshStandardMaterial
                color="#3B82F6"
                emissive="#3B82F6"
                emissiveIntensity={1.4}
              />
            </mesh>
            <mesh position={[-1.85, -0.6, 0.8]}>
              <octahedronGeometry args={[0.11, 0]} />
              <meshStandardMaterial
                color="#8B5CF6"
                emissive="#8B5CF6"
                emissiveIntensity={1.4}
              />
            </mesh>
          </>
        )}
      </Float>
    </group>
  );
}

interface HeroSceneProps {
  isMobile: boolean;
  reducedMotion: boolean;
  inView: boolean;
}

export default function HeroScene({
  isMobile,
  reducedMotion,
  inView,
}: HeroSceneProps) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 0, 6.2], fov: 46 }}
      frameloop={inView ? "always" : "demand"}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: false }}
      className="h-full w-full"
    >
      <color attach="background" args={["#08090D"]} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 5, 5]} intensity={1.8} color="#3B82F6" />
      <pointLight position={[-5, -3, 3]} intensity={1.6} color="#8B5CF6" />

      <ShaderBackdrop reducedMotion={reducedMotion} />
      <NeuralCluster isMobile={isMobile} reducedMotion={reducedMotion} />

      <Sparkles
        count={isMobile ? 45 : 130}
        scale={[12, 7, 4]}
        size={isMobile ? 1.8 : 2.2}
        speed={reducedMotion ? 0 : 0.35}
        opacity={0.55}
        color="#3B82F6"
      />
      <Sparkles
        count={isMobile ? 25 : 70}
        scale={[11, 6, 4]}
        size={isMobile ? 1.5 : 2.0}
        speed={reducedMotion ? 0 : 0.28}
        opacity={0.45}
        color="#8B5CF6"
      />
    </Canvas>
  );
}
