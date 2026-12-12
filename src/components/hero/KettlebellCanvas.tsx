"use client";

import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function KettlebellMesh({ isReducedMotion }: { isReducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    if (!isReducedMotion) {
      // Slow ambient turn
      groupRef.current.rotation.y += delta * 0.4;
      // Gentle floating oscillation
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.12;
    }

    // Cobalt light sweep across object
    if (lightRef.current) {
      const sweep = Math.sin(state.clock.elapsedTime * 0.8);
      lightRef.current.position.x = sweep * 3.5;
      lightRef.current.position.z = Math.cos(state.clock.elapsedTime * 0.8) * 2.5 + 1.5;
      lightRef.current.intensity = Math.max(8, 25 + Math.sin(state.clock.elapsedTime * 1.5) * 12);
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]}>
      {/* Dynamic Cobalt Light Sweep */}
      <pointLight
        ref={lightRef}
        color="#244BE8"
        intensity={28}
        distance={10}
        decay={2}
        position={[-2, 1, 2]}
      />
      {/* Front Specular Highlight Light */}
      <directionalLight color="#F6F3EC" intensity={1.5} position={[3, 4, 5]} />
      {/* Top Soft Key Light */}
      <directionalLight color="#ffffff" intensity={0.8} position={[-3, 5, -2]} />

      {/* Main Kettlebell Body (Cast Iron Sphere flattened at bottom) */}
      <mesh position={[0, -0.3, 0]} castShadow receiveShadow>
        <sphereGeometry args={[1.15, 64, 64]} />
        <meshStandardMaterial
          color="#161820"
          roughness={0.52}
          metalness={0.78}
          envMapIntensity={1.2}
        />
      </mesh>

      {/* Flat Bottom Ring Base */}
      <mesh position={[0, -1.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.7, 0.7, 0.1, 32]} />
        <meshStandardMaterial color="#12141a" roughness={0.6} metalness={0.7} />
      </mesh>

      {/* Left Horn Attachment */}
      <mesh position={[-0.55, 0.75, 0]} rotation={[0, 0, 0.25]}>
        <cylinderGeometry args={[0.16, 0.22, 0.6, 32]} />
        <meshStandardMaterial color="#161820" roughness={0.5} metalness={0.8} />
      </mesh>

      {/* Right Horn Attachment */}
      <mesh position={[0.55, 0.75, 0]} rotation={[0, 0, -0.25]}>
        <cylinderGeometry args={[0.16, 0.22, 0.6, 32]} />
        <meshStandardMaterial color="#161820" roughness={0.5} metalness={0.8} />
      </mesh>

      {/* Handle Loop (Cast Iron Torus Top) */}
      <mesh position={[0, 1.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.58, 0.16, 32, 64, Math.PI]} />
        <meshStandardMaterial color="#1b1e27" roughness={0.45} metalness={0.85} />
      </mesh>

      {/* Embossed Weight Stamp / Branding Plate */}
      <mesh position={[0, -0.25, 1.13]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 0.04, 32]} />
        <meshStandardMaterial color="#244BE8" roughness={0.3} metalness={0.9} />
      </mesh>
    </group>
  );
}

export default function KettlebellCanvas() {
  const [isMobileOrReduced, setIsMobileOrReduced] = useState(false);

  useEffect(() => {
    const checkMotion = () => {
      const isSmallScreen = window.innerWidth < 768;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setIsMobileOrReduced(isSmallScreen || prefersReduced);
    };

    checkMotion();
    window.addEventListener("resize", checkMotion);
    return () => window.removeEventListener("resize", checkMotion);
  }, []);

  return (
    <div className="relative w-full h-[360px] md:h-[480px] lg:h-[560px] flex items-center justify-center pointer-events-none isolate">
      {isMobileOrReduced ? (
        // Mobile / Reduced Motion Lightweight Fallback
        <div className="relative flex items-center justify-center w-64 h-64 md:w-80 md:h-80">
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#244BE8]/30 via-transparent to-transparent blur-2xl animate-pulse" />
          <img
            src="https://img.b2bpic.net/free-photo/kettlebell-gym-equipment-still-life_23-2151739276.jpg"
            alt="Kettlebell gym equipment still life"
            className="w-full h-full object-contain filter drop-shadow-[0_20px_40px_rgba(36,75,232,0.3)] transition-transform duration-700 hover:scale-105"
          />
        </div>
      ) : (
        // Full 3D Interactive WebGL Stage
        <Canvas
          camera={{ position: [0, 0, 4.2], fov: 45 }}
          className="w-full h-full"
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.4} />
          <KettlebellMesh isReducedMotion={isMobileOrReduced} />
        </Canvas>
      )}
    </div>
  );
}
