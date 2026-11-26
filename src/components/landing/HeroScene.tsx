"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, useTexture } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import { LOGO_PNG } from "@/lib/assets";

function LogoCoin() {
  const map = useTexture(LOGO_PNG);
  map.colorSpace = THREE.SRGBColorSpace;
  const mesh = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (mesh.current) mesh.current.rotation.y += delta * 0.35;
  });

  return (
    <group ref={mesh} position={[0, 0.15, 0]}>
      {/* Rotate so the coin faces the camera; spin around Y. */}
      <group rotation={[Math.PI / 2, 0, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[1.15, 1.15, 0.12, 64]} />
          <meshStandardMaterial color="#E8A010" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.066, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.08, 64]} />
          <meshStandardMaterial map={map} transparent roughness={0.4} metalness={0.1} />
        </mesh>
        <mesh position={[0, -0.066, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.08, 64]} />
          <meshStandardMaterial map={map} transparent roughness={0.4} metalness={0.1} />
        </mesh>
      </group>
    </group>
  );
}

function Cap() {
  const navy = "#12185A";
  const gold = "#E8A010";
  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.6}>
      <group position={[1.7, 1.15, -0.4]} rotation={[0.3, -0.6, 0.2]} scale={0.55}>
        <mesh position={[0, 0.15, 0]} castShadow>
          <cylinderGeometry args={[0.28, 0.38, 0.28, 16]} />
          <meshStandardMaterial color={navy} roughness={0.4} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0.32, 0]} castShadow>
          <boxGeometry args={[1.1, 0.08, 1.1]} />
          <meshStandardMaterial color={navy} roughness={0.35} metalness={0.25} />
        </mesh>
        <mesh position={[0.42, 0.2, 0.42]}>
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshStandardMaterial color={gold} metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0.55, 0.02, 0.55]} rotation={[0.4, 0, -0.3]}>
          <cylinderGeometry args={[0.015, 0.015, 0.45, 8]} />
          <meshStandardMaterial color={gold} metalness={0.8} roughness={0.3} />
        </mesh>
      </group>
    </Float>
  );
}

function Books() {
  return (
    <Float speed={1.1} rotationIntensity={0.25} floatIntensity={0.45}>
      <group position={[-1.7, -0.85, 0.3]} rotation={[0.2, 0.8, -0.2]} scale={0.9}>
        {[
          { y: 0, c: "#12185A", r: 0 },
          { y: 0.12, c: "#1E4DB7", r: 0.05 },
          { y: 0.24, c: "#E8A010", r: -0.04 },
        ].map((b) => (
          <mesh key={b.c} position={[0, b.y, 0]} rotation={[0, b.r, 0]} castShadow>
            <boxGeometry args={[0.9, 0.12, 0.65]} />
            <meshStandardMaterial color={b.c} roughness={0.45} metalness={0.15} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function Globe() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.y += d * 0.25;
  });
  return (
    <Float speed={0.9} rotationIntensity={0.2} floatIntensity={0.35}>
      <mesh ref={ref} position={[1.55, -0.95, 0.2]} scale={0.55}>
        <sphereGeometry args={[0.7, 24, 24]} />
        <meshStandardMaterial
          color="#1A3D9C"
          wireframe
          emissive="#1A3D9C"
          emissiveIntensity={0.25}
          transparent
          opacity={0.85}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <color attach="background" args={["#070B1E"]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 4]} intensity={1.6} color="#FFF4D0" />
      <directionalLight position={[-4, 2, -2]} intensity={0.7} color="#4C6FE0" />
      <pointLight position={[0, 0, 3]} intensity={0.6} color="#E8A010" />
      <LogoCoin />
      <Cap />
      <Books />
      <Globe />
    </>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0.2, 4.4], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      aria-hidden
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  );
}
